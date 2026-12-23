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
        this.name = name
    
        this["draw"] = this["draw"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["arrange"] = this["arrange"].bind(this)
        this["place"] = this["place"].bind(this)
        this["show"] = this["show"].bind(this)
        poplist.__super__.constructor.call(this,this.screen,this.name,['scrllr'])
        this.setColor('bg',theme.context.bg)
        this.choices.scroll.setColor('bg',this.color.bg)
        this.choices.skipBlank = false
        post.on(`${this.name}.show`,this.show)
    }

    poplist.prototype["show"] = function (opt)
    {
        this.opt = opt
    
        var items, _30_29_, _41_42_

        items = (((_30_29_=this.opt.items) != null ? _30_29_ : [])).map(function (i)
        {
            return ' ' + i
        })
        this.width = belt.widthOfLines(items)
        if (this.opt.below)
        {
            this.width = _k_.max(this.width,this.opt.below[2] - 5)
        }
        this.input.set('')
        this.input.hide()
        this.choices.set(items)
        this.choices.state.setView([0,0])
        poplist.__super__.show.call(this)
        return this.choices.select(_k_.max(0,(((_41_42_=this.opt.items) != null ? _41_42_ : [])).indexOf(this.opt.select)))
    }

    poplist.prototype["place"] = function (w, n, frame)
    {
        var bottom, bx, by, c, over, pos, under, x, _57_24_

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
        pos = ((_57_24_=(this.opt != null ? this.opt.pos : undefined)) != null ? _57_24_ : [0,0])
        c = _k_.max(1,_k_.min(n,bottom - frame))
        return [pos[0],_k_.clamp(0,bottom - c - frame,pos[1]),c]
    }

    poplist.prototype["arrange"] = function ()
    {
        var c, h, ih, iz, n, w, x, y

        n = this.choices.numChoices()
        w = this.width + 4
        ih = (this.inputIsActive() ? 2 : 0)
        iz = _k_.max(0,ih - 1)
        ;[x,y,c] = this.place(w,n,2 + ih)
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

    poplist.prototype["pickedChoice"] = function ()
    {
        var _95_49_

        return ((_95_49_=this.choices.current({trim:false})) != null ? _95_49_.slice(1) : undefined)
    }

    poplist.prototype["applyChoice"] = function ()
    {
        var choice, opt

        opt = this.opt
        choice = this.pickedChoice()
        this.hide()
        if ((opt != null ? opt.focus : undefined))
        {
            post.emit('focus',opt.focus)
        }
        return (opt != null ? typeof opt.cb === "function" ? opt.cb(choice) : undefined : undefined)
    }

    poplist.prototype["onEscape"] = function ()
    {
        var focus, _107_28_

        focus = ((_107_28_=(this.opt != null ? this.opt.focus : undefined)) != null ? _107_28_ : 'editor')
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wbGlzdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L3BvcGxpc3Qua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBUzs7T0FDQSxXQUFQOztPQUNPLFlBQVo7O09BQ1ksa0JBQUE7OztBQUVyQixXQUFEOzt3QkFBUzthQVlMLFNBQUksUUFBUTs7UUFBVDtRQUFROzs7Ozs7OztnREFFRCxLQUFDLE9BQU8sS0FBQyxNQUFNO1FBRXJCLEtBQUMsU0FBUyxLQUFLLE1BQU0sUUFBUTtRQUM3QixLQUFDLFFBQVEsT0FBTyxTQUFTLEtBQUssS0FBQyxNQUFNO1FBQ3JDLEtBQUMsUUFBUSxZQUFZO1FBRXJCLEtBQUssTUFBTSxLQUFDLFlBQVksS0FBQzs7O3VCQUU3QixtQkFBTzs7UUFBRDs7OztRQUVGLG1CQUFVLEtBQUMsSUFBSSxnQ0FBWSxjQUFLOzttQkFBTSxNQUFNOztRQUM1QyxLQUFDLFFBQVEsS0FBSyxhQUFhO1lBQ1ksS0FBQyxJQUFJOztZQUE1QyxLQUFDLGdCQUFZLEtBQUMsTUFBTSxLQUFDLElBQUksTUFBTSxLQUFHOztRQUVsQyxLQUFDLE1BQU0sSUFBSTtRQUNYLEtBQUMsTUFBTTtRQUNQLEtBQUMsUUFBUSxJQUFJO1FBQ2IsS0FBQyxRQUFRLE1BQU0sU0FBUyxFQUFFOztlQUkxQixLQUFDLFFBQVEsZUFBVyxhQUFHLEtBQUMsSUFBSSxnQ0FBWSxRQUFRLEtBQUMsSUFBSTs7O3VCQUV6RCxvQkFBTyxHQUFFLEdBQUU7Ozs7UUFFUCxTQUFTLEtBQUMsT0FBTyxPQUFLO2FBRW5CLEtBQUMsY0FBRCxLQUFDLElBQUs7O2NBQ0osR0FBRyxNQUFNLEtBQUMsSUFBSTtZQUNmLGNBQWMsRUFBRSxLQUFDLE9BQU8sT0FBSyxFQUFFO1lBQy9CLFFBQVEsU0FBTyxLQUFHLElBQUU7WUFDcEIsT0FBUSxLQUFHO2dCQUNSLEtBQUssU0FBUyxTQUFTOzt3QkFDbkIsRUFBRSxLQUFHLFVBQU0sVUFBTSxFQUFFOztZQUMxQixZQUFRLFVBQU0sRUFBRTtvQkFDYixFQUFFLEtBQUcsSUFBRSxNQUFNOztRQUVwQixpQkFBTSxLQUFDLGNBQUQsS0FBQyxJQUFLLHVDQUFPLEVBQUU7UUFDckIsWUFBVSxVQUFNLEVBQUUsU0FBTztnQkFDeEIsSUFBSSxhQUFTLEVBQUUsU0FBTyxJQUFFLE1BQU0sSUFBSSxJQUFJOzs7dUJBRTNDOzs7O1FBRUksSUFBSyxLQUFDLFFBQVE7UUFDZCxJQUFLLEtBQUMsUUFBTTtRQUNaLE1BQUssS0FBQyxrQkFBa0IsSUFBSTtRQUM1QixhQUFTLEVBQUUsS0FBRztVQUNiLEVBQUUsRUFBRSxLQUFLLEtBQUMsTUFBTSxFQUFFLEVBQUUsSUFBRTtRQUN2QixJQUFLLElBQUUsSUFBRTtRQUVULEtBQUMsTUFBTSxPQUFVLElBQUUsRUFBSSxJQUFFLEVBQU8sSUFBRSxFQUFHO1FBQ3JDLEtBQUMsUUFBUSxPQUFRLElBQUUsRUFBSSxJQUFFLElBQUUsR0FBSyxJQUFFLEVBQUc7ZUFDckMsS0FBQyxNQUFNLE9BQVUsRUFBTSxFQUFTLEVBQUs7Ozt1QkFFekMsb0JBQU8sS0FBSTs7WUFFSSxLQUFDOzttQkFBVjs7Y0FFTSxLQUFDLFFBQVEsY0FBYyxLQUFDLE1BQU07O1lBQ2xDLEtBQUM7bUJBQ0M7O2lEQUVBLElBQUk7Ozt1QkFFZCxzQkFBUzs7OztZQUVGLEtBQUMsYUFBYyxNQUFNLFNBQVEsWUFBWSxLQUFDLGNBQUQsS0FBQyxJQUFLOztjQUM3QyxHQUFHLEdBQUcsTUFBTSxLQUFDLElBQUk7Y0FDakIsR0FBRyxNQUFNLE1BQU07Z0JBQ2IsT0FBTSxPQUFPLE1BQU0sTUFBQSxLQUFLLEtBQUc7O2dCQUMxQixLQUFDO3dCQUNDLE9BQU87OzttREFFWDs7O3VCQUVWOzs7O3lCQUFpQixLQUFDLFFBQVEsU0FBUSxLQUFLLDJCQUFRLE1BQU07Ozt1QkFFckQ7Ozs7UUFFSSxNQUFTLEtBQUM7UUFDVixTQUFTLEtBQUM7UUFDVixLQUFDO2FBQzhCLGNBQUEsSUFBSzs7WUFBcEMsS0FBSyxLQUFLLFFBQVEsSUFBSTs7Z0JBQ3RCLHFCQUFBLElBQUssb0JBQUwsSUFBSyxHQUFJOzs7dUJBRWI7Ozs7UUFFSSxvQkFBUSxLQUFDLGNBQUQsS0FBQyxJQUFLLHlDQUFRO1FBQ3RCLEtBQUM7ZUFDRCxLQUFLLEtBQUssUUFBUTs7O3VCQUV0Qjs7WUFFVSxLQUFDOzs7O1FBRVAsS0FBQztRQUNELEtBQUM7UUFDRCxLQUFDO2VBQ0QsS0FBQzs7O3VCQUVMOzs7O1FBRUksS0FBSztZQUVGLEtBQUMsTUFBTTs7WUFDTixLQUFDLE1BQU0sb0JBQW9CLEVBQUUsRUFBRSxHQUFHLEdBQUUsR0FBRyxLQUFDLE1BQU07WUFDOUMsS0FBSzs7ZUFFVCxLQUFDLE1BQU0sb0JBQW9CLEVBQUUsR0FBRyxHQUFHLElBQUcsR0FBRyxLQUFDLE1BQU07OztXQTFIdkQ7OztlQTRITSJ9
