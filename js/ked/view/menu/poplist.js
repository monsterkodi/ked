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
        this["arrange"] = this["arrange"].bind(this)
        this["place"] = this["place"].bind(this)
        this["show"] = this["show"].bind(this)
        poplist.__super__.constructor.call(this,this.screen,name)
        this.setColor('bg',theme.context.bg)
        post.on(`${this.name}.show`,this.show)
    }

    poplist.prototype["show"] = function (opt)
    {
        this.opt = opt
    
        var items, _28_29_, _39_42_

        items = (((_28_29_=this.opt.items) != null ? _28_29_ : [])).map(function (i)
        {
            return ' ' + i
        })
        this.width = belt.widthOfLines(items)
        if (this.opt.below)
        {
            this.width = _k_.max(this.width,this.opt.below[2])
        }
        this.input.set('')
        this.input.hide()
        this.choices.set(items)
        this.choices.state.setView([0,0])
        poplist.__super__.show.call(this)
        return this.choices.select(_k_.max(0,(((_39_42_=this.opt.items) != null ? _39_42_ : [])).indexOf(this.opt.select)))
    }

    poplist.prototype["place"] = function (w, n, frame)
    {
        var bottom, bx, by, c, over, pos, under, x, _55_24_

        bottom = this.screen.rows - 1
        if ((this.opt != null ? this.opt.below : undefined))
        {
            ;[bx,by] = this.opt.below
            x = _k_.clamp(0,this.screen.cols - w,bx - 2)
            under = bottom - by - 1 - frame
            over = by - frame
            if (n <= under || under >= over)
            {
                return [x,by + 1,_k_.max(1,_k_.min(n,under))]
            }
            c = _k_.max(1,_k_.min(n,over))
            return [x,by - c - frame,c]
        }
        pos = ((_55_24_=(this.opt != null ? this.opt.pos : undefined)) != null ? _55_24_ : [0,0])
        c = _k_.max(1,_k_.min(n,bottom - frame))
        return [pos[0],_k_.clamp(0,bottom - c - frame,pos[1]),c]
    }

    poplist.prototype["arrange"] = function ()
    {
        var c, h, ih, iz, w, x, y

        w = this.width + 3
        ih = (this.inputIsActive() ? 2 : 0)
        iz = _k_.max(0,ih - 1)
        ;[x,y,c] = this.place(w,this.choices.numChoices(),2 + ih)
        h = c + 2 + ih
        this.input.layout(x + 2,y + 1,w - 4,iz)
        this.choices.layout(x + 1,y + 1 + ih,w - 2,c)
        return this.cells.layout(x,y,w,h)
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
        var focus, _80_28_

        focus = ((_80_28_=(this.opt != null ? this.opt.focus : undefined)) != null ? _80_28_ : 'editor')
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wbGlzdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L3BvcGxpc3Qua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBUzs7T0FDQSxXQUFQOztPQUNPLFlBQVo7O09BQ1ksa0JBQUE7OztBQUVyQixXQUFEOzt3QkFBUzthQVlMLFNBQUksUUFBTyxPQUFLOztRQUFiOzs7Ozs7Z0RBRU8sS0FBQyxPQUFPO1FBRWQsS0FBQyxTQUFTLEtBQUssTUFBTSxRQUFRO1FBRTdCLEtBQUssTUFBTSxLQUFDLFlBQVksS0FBQzs7O3VCQUU3QixtQkFBTzs7UUFBRDs7OztRQUVGLG1CQUFVLEtBQUMsSUFBSSxnQ0FBWSxjQUFLOzttQkFBTSxNQUFNOztRQUM1QyxLQUFDLFFBQVEsS0FBSyxhQUFhO1lBQ1UsS0FBQyxJQUFJOztZQUExQyxLQUFDLGdCQUFZLEtBQUMsTUFBTSxLQUFDLElBQUksTUFBTTs7UUFFL0IsS0FBQyxNQUFNLElBQUk7UUFDWCxLQUFDLE1BQU07UUFDUCxLQUFDLFFBQVEsSUFBSTtRQUNiLEtBQUMsUUFBUSxNQUFNLFNBQVMsRUFBRTs7ZUFJMUIsS0FBQyxRQUFRLGVBQVcsYUFBRyxLQUFDLElBQUksZ0NBQVksUUFBUSxLQUFDLElBQUk7Ozt1QkFFekQsb0JBQU8sR0FBRSxHQUFFOzs7O1FBRVAsU0FBUyxLQUFDLE9BQU8sT0FBSzthQUVuQixLQUFDLGNBQUQsS0FBQyxJQUFLOztjQUNKLEdBQUcsTUFBTSxLQUFDLElBQUk7WUFDZixjQUFjLEVBQUUsS0FBQyxPQUFPLE9BQUssRUFBRSxLQUFHO1lBQ2xDLFFBQVEsU0FBTyxLQUFHLElBQUU7WUFDcEIsT0FBUSxLQUFHO2dCQUNSLEtBQUssU0FBUyxTQUFTOzt3QkFDbkIsRUFBRSxLQUFHLFVBQU0sVUFBTSxFQUFFOztZQUMxQixZQUFRLFVBQU0sRUFBRTtvQkFDYixFQUFFLEtBQUcsSUFBRSxNQUFNOztRQUVwQixpQkFBTSxLQUFDLGNBQUQsS0FBQyxJQUFLLHVDQUFPLEVBQUU7UUFDckIsWUFBVSxVQUFNLEVBQUUsU0FBTztnQkFDeEIsSUFBSSxhQUFTLEVBQUUsU0FBTyxJQUFFLE1BQU0sSUFBSSxJQUFJOzs7dUJBRTNDOzs7O1FBRUksSUFBSyxLQUFDLFFBQU07UUFDWixNQUFLLEtBQUMsa0JBQWtCLElBQUk7UUFDNUIsYUFBUyxFQUFFLEtBQUc7VUFDYixFQUFFLEVBQUUsS0FBSyxLQUFDLE1BQU0sRUFBRSxLQUFDLFFBQVEsYUFBYSxJQUFFO1FBQzNDLElBQUssSUFBRSxJQUFFO1FBRVQsS0FBQyxNQUFNLE9BQVUsSUFBRSxFQUFJLElBQUUsRUFBTyxJQUFFLEVBQUc7UUFDckMsS0FBQyxRQUFRLE9BQVEsSUFBRSxFQUFJLElBQUUsSUFBRSxHQUFLLElBQUUsRUFBRztlQUNyQyxLQUFDLE1BQU0sT0FBVSxFQUFNLEVBQVMsRUFBSzs7O3VCQUV6QywwQkFBYTs7OztRQUVULE1BQU0sS0FBQztRQUNQLEtBQUM7YUFDOEIsY0FBQSxJQUFLOztZQUFwQyxLQUFLLEtBQUssUUFBUSxJQUFJOztnQkFDdEIscUJBQUEsSUFBSyxvQkFBTCxJQUFLLEdBQUk7Ozt1QkFFYjs7OztRQUVJLG1CQUFRLEtBQUMsY0FBRCxLQUFDLElBQUssd0NBQVE7UUFDdEIsS0FBQztlQUNELEtBQUssS0FBSyxRQUFROzs7dUJBRXRCOztZQUVTLEtBQUM7Ozs7UUFFTixLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUM7ZUFDRCxLQUFDOzs7dUJBRUw7Ozs7UUFFSSxLQUFLO1lBRUYsS0FBQyxNQUFNOztZQUNOLEtBQUMsTUFBTSxvQkFBb0IsRUFBRSxFQUFFLEdBQUcsR0FBRSxHQUFHLEtBQUMsTUFBTTtZQUM5QyxLQUFLOztlQUVULEtBQUMsTUFBTSxvQkFBb0IsRUFBRSxHQUFHLEdBQUcsSUFBRyxHQUFHLEtBQUMsTUFBTTs7O1dBL0Z2RDs7O2VBaUdNIn0=
