var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var poplist

import kxk from "../../../kxk.js"
let post = kxk.post

import belt from "../../edit/tool/belt.js"

import theme from "../../theme/theme.js"

import inputchoice from "./inputchoice.js"


poplist = (function ()
{
    _k_.extend(poplist, inputchoice)
    function poplist (screen, name = 'poplist')
    {
        this.screen = screen
    
        this["draw"] = this["draw"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["arrange"] = this["arrange"].bind(this)
        this["place"] = this["place"].bind(this)
        this["show"] = this["show"].bind(this)
        poplist.__super__.constructor.call(this,this.screen,name,['scrllr'])
        this.setColor('bg',theme.context.bg)
        this.choices.scroll.setColor('bg',this.color.bg)
        post.on(`${this.name}.show`,this.show)
    }

    poplist.prototype["show"] = function (opt)
    {
        this.opt = opt
    
        var items, _29_29_, _40_42_

        items = (((_29_29_=this.opt.items) != null ? _29_29_ : [])).map(function (i)
        {
            return ' ' + i
        })
        this.width = belt.widthOfLines(items)
        if (this.opt.below)
        {
            this.width = _k_.max(this.width,this.opt.below[2] - 4)
        }
        this.input.set('')
        this.input.hide()
        this.choices.set(items)
        this.choices.state.setView([0,0])
        poplist.__super__.show.call(this)
        return this.choices.select(_k_.max(0,(((_40_42_=this.opt.items) != null ? _40_42_ : [])).indexOf(this.opt.select)))
    }

    poplist.prototype["place"] = function (w, n, frame)
    {
        var bottom, bx, by, c, over, pos, under, x, _56_24_

        bottom = this.screen.rows - 1
        if ((this.opt != null ? this.opt.below : undefined))
        {
            ;[bx,by] = this.opt.below
            x = _k_.clamp(0,this.screen.cols - w,bx)
            under = bottom - by - 1 - frame
            over = by - frame
            if (n <= under || under >= over)
            {
                return [x,by + 1,_k_.max(1,_k_.min(n,under))]
            }
            c = _k_.max(1,_k_.min(n,over))
            return [x,by - c - frame,c]
        }
        pos = ((_56_24_=(this.opt != null ? this.opt.pos : undefined)) != null ? _56_24_ : [0,0])
        c = _k_.max(1,_k_.min(n,bottom - frame))
        return [pos[0],_k_.clamp(0,bottom - c - frame,pos[1]),c]
    }

    poplist.prototype["arrange"] = function ()
    {
        var c, h, ih, iz, n, w, x, y

        n = this.choices.numChoices()
        w = this.width + 3
        ih = (this.inputIsActive() ? 2 : 0)
        iz = _k_.max(0,ih - 1)
        ;[x,y,c] = this.place(w,n,2 + ih)
        if (c < n)
        {
            w += 1
        }
        h = c + 2 + ih
        this.input.layout(x + 2,y + 1,w - 4,iz)
        this.choices.layout(x + 1,y + 1 + ih,w - 2,c)
        return this.cells.layout(x,y,w,h)
    }

    poplist.prototype["onKey"] = function (key, event)
    {
        if (this.hidden())
        {
            return false
        }
        if (!(this.choices.hasFocus() || this.input.hasFocus()))
        {
            this.hide()
            return false
        }
        return poplist.__super__.onKey.call(this,key,event)
    }

    poplist.prototype["onMouse"] = function (event)
    {
        var bw, bx, by, ex, ey

        if (this.visible() && event.type === 'press' && (this.opt != null ? this.opt.below : undefined))
        {
            ;[bx,by,bw] = this.opt.below
            ;[ex,ey] = event.cell
            if (ey === by && (bx <= ex && ex < bx + bw))
            {
                this.onEscape()
                return {redraw:true}
            }
        }
        return poplist.__super__.onMouse.call(this,event)
    }

    poplist.prototype["applyChoice"] = function (choice)
    {
        var opt

        opt = this.opt
        this.hide()
        if ((opt != null ? opt.focus : undefined))
        {
            post.emit('focus',opt.focus)
        }
        return (opt != null ? typeof opt.cb === "function" ? opt.cb(choice) : undefined : undefined)
    }

    poplist.prototype["onEscape"] = function ()
    {
        var focus, _104_28_

        focus = ((_104_28_=(this.opt != null ? this.opt.focus : undefined)) != null ? _104_28_ : 'editor')
        this.hide()
        return post.emit('focus',focus)
    }

    poplist.prototype["draw"] = function ()
    {
        if (this.hidden())
        {
            return
        }
        this.arrange()
        this.erase()
        this.drawFrame()
        return this.drawChoices()
    }

    poplist.prototype["drawFrame"] = function ()
    {
        var cy

        cy = 0
        if (this.input.visible())
        {
            this.cells.draw_rounded_border(0,0,-1,2,{fg:this.color.bg})
            cy = 2
        }
        return this.cells.draw_rounded_border(0,cy,-1,-1,{fg:this.color.bg})
    }

    return poplist
})()

export default poplist;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wbGlzdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L3BvcGxpc3Qua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBUzs7T0FDQSxXQUFQOztPQUNPLFlBQVo7O09BQ1ksa0JBQUE7OztBQUVyQixXQUFEOzt3QkFBUzthQVlMLFNBQUksUUFBTyxPQUFLOztRQUFiOzs7Ozs7OztnREFFTyxLQUFDLE9BQU8sTUFBTTtRQUVwQixLQUFDLFNBQVMsS0FBSyxNQUFNLFFBQVE7UUFDN0IsS0FBQyxRQUFRLE9BQU8sU0FBUyxLQUFLLEtBQUMsTUFBTTtRQUVyQyxLQUFLLE1BQU0sS0FBQyxZQUFZLEtBQUM7Ozt1QkFFN0IsbUJBQU87O1FBQUQ7Ozs7UUFFRixtQkFBVSxLQUFDLElBQUksZ0NBQVksY0FBSzs7bUJBQU0sTUFBTTs7UUFDNUMsS0FBQyxRQUFRLEtBQUssYUFBYTtZQUNZLEtBQUMsSUFBSTs7WUFBNUMsS0FBQyxnQkFBWSxLQUFDLE1BQU0sS0FBQyxJQUFJLE1BQU0sS0FBRzs7UUFFbEMsS0FBQyxNQUFNLElBQUk7UUFDWCxLQUFDLE1BQU07UUFDUCxLQUFDLFFBQVEsSUFBSTtRQUNiLEtBQUMsUUFBUSxNQUFNLFNBQVMsRUFBRTs7ZUFJMUIsS0FBQyxRQUFRLGVBQVcsYUFBRyxLQUFDLElBQUksZ0NBQVksUUFBUSxLQUFDLElBQUk7Ozt1QkFFekQsb0JBQU8sR0FBRSxHQUFFOzs7O1FBRVAsU0FBUyxLQUFDLE9BQU8sT0FBSzthQUVuQixLQUFDLGNBQUQsS0FBQyxJQUFLOztjQUNKLEdBQUcsTUFBTSxLQUFDLElBQUk7WUFDZixjQUFjLEVBQUUsS0FBQyxPQUFPLE9BQUssRUFBRTtZQUMvQixRQUFRLFNBQU8sS0FBRyxJQUFFO1lBQ3BCLE9BQVEsS0FBRztnQkFDUixLQUFLLFNBQVMsU0FBUzs7d0JBQ25CLEVBQUUsS0FBRyxVQUFNLFVBQU0sRUFBRTs7WUFDMUIsWUFBUSxVQUFNLEVBQUU7b0JBQ2IsRUFBRSxLQUFHLElBQUUsTUFBTTs7UUFFcEIsaUJBQU0sS0FBQyxjQUFELEtBQUMsSUFBSyx1Q0FBTyxFQUFFO1FBQ3JCLFlBQVUsVUFBTSxFQUFFLFNBQU87Z0JBQ3hCLElBQUksYUFBUyxFQUFFLFNBQU8sSUFBRSxNQUFNLElBQUksSUFBSTs7O3VCQUUzQzs7OztRQUVJLElBQUssS0FBQyxRQUFRO1FBQ2QsSUFBSyxLQUFDLFFBQU07UUFDWixNQUFLLEtBQUMsa0JBQWtCLElBQUk7UUFDNUIsYUFBUyxFQUFFLEtBQUc7VUFDYixFQUFFLEVBQUUsS0FBSyxLQUFDLE1BQU0sRUFBRSxFQUFFLElBQUU7WUFDYixJQUFJOztZQUFkLEtBQUs7O1FBQ0wsSUFBSyxJQUFFLElBQUU7UUFFVCxLQUFDLE1BQU0sT0FBVSxJQUFFLEVBQUksSUFBRSxFQUFPLElBQUUsRUFBRztRQUNyQyxLQUFDLFFBQVEsT0FBUSxJQUFFLEVBQUksSUFBRSxJQUFFLEdBQUssSUFBRSxFQUFHO2VBQ3JDLEtBQUMsTUFBTSxPQUFVLEVBQU0sRUFBUyxFQUFLOzs7dUJBRXpDLG9CQUFPLEtBQUk7O1lBRUksS0FBQzs7bUJBQVY7O2NBRU0sS0FBQyxRQUFRLGNBQWMsS0FBQyxNQUFNOztZQUNsQyxLQUFDO21CQUNDOztpREFFQSxJQUFJOzs7dUJBRWQsc0JBQVM7Ozs7WUFFRixLQUFDLGFBQWMsTUFBTSxTQUFRLFlBQVksS0FBQyxjQUFELEtBQUMsSUFBSzs7Y0FDN0MsR0FBRyxHQUFHLE1BQU0sS0FBQyxJQUFJO2NBQ2pCLEdBQUcsTUFBTSxNQUFNO2dCQUNiLE9BQU0sT0FBTyxNQUFNLE1BQUEsS0FBSyxLQUFHOztnQkFDMUIsS0FBQzt3QkFDQyxPQUFPOzs7bURBRVg7Ozt1QkFFViwwQkFBYTs7OztRQUVULE1BQU0sS0FBQztRQUNQLEtBQUM7YUFDOEIsY0FBQSxJQUFLOztZQUFwQyxLQUFLLEtBQUssUUFBUSxJQUFJOztnQkFDdEIscUJBQUEsSUFBSyxvQkFBTCxJQUFLLEdBQUk7Ozt1QkFFYjs7OztRQUVJLG9CQUFRLEtBQUMsY0FBRCxLQUFDLElBQUsseUNBQVE7UUFDdEIsS0FBQztlQUNELEtBQUssS0FBSyxRQUFROzs7dUJBRXRCOztZQUVTLEtBQUM7Ozs7UUFFTixLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUM7ZUFDRCxLQUFDOzs7dUJBRUw7Ozs7UUFFSSxLQUFLO1lBRUYsS0FBQyxNQUFNOztZQUNOLEtBQUMsTUFBTSxvQkFBb0IsRUFBRSxFQUFFLEdBQUcsR0FBRSxHQUFHLEtBQUMsTUFBTTtZQUM5QyxLQUFLOztlQUVULEtBQUMsTUFBTSxvQkFBb0IsRUFBRSxHQUFHLEdBQUcsSUFBRyxHQUFHLEtBQUMsTUFBTTs7O1dBdkh2RDs7O2VBeUhNIn0=
