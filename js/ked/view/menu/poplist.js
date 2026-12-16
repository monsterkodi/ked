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
    
        var items, _28_29_, _35_42_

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
        this.choices.select(_k_.max(0,(((_35_42_=this.opt.items) != null ? _35_42_ : [])).indexOf(this.opt.select)))
        this.choices.state.setView([0,0])
        return poplist.__super__.show.call(this)
    }

    poplist.prototype["place"] = function (w, h)
    {
        var bx, by, pos, x, y, _49_24_

        if ((this.opt != null ? this.opt.below : undefined))
        {
            ;[bx,by] = this.opt.below
            x = _k_.clamp(0,this.screen.cols - w,bx - 2)
            y = by + 1
            if (y + h > this.screen.rows && by - h >= 0)
            {
                y = by - h
            }
            return [x,y]
        }
        pos = ((_49_24_=(this.opt != null ? this.opt.pos : undefined)) != null ? _49_24_ : [0,0])
        return [pos[0],_k_.clamp(0,this.screen.rows - h,pos[1])]
    }

    poplist.prototype["arrange"] = function ()
    {
        var c, h, ih, iz, w, x, y

        w = this.width + 3
        c = _k_.min(this.choices.numChoices(),_k_.max(1,this.screen.rows - 2))
        ih = (this.inputIsActive() ? 2 : 0)
        iz = _k_.max(0,ih - 1)
        h = c + 2 + ih
        ;[x,y] = this.place(w,h)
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
        var focus, _74_28_

        focus = ((_74_28_=(this.opt != null ? this.opt.focus : undefined)) != null ? _74_28_ : 'editor')
        this.hide()
        return post.emit('focus',focus)
    }

    poplist.prototype["onWheel"] = function ()
    {}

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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wbGlzdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L3BvcGxpc3Qua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBUzs7T0FDQSxXQUFQOztPQUNPLFlBQVo7O09BQ1ksa0JBQUE7OztBQUVyQixXQUFEOzt3QkFBUzthQVlMLFNBQUksUUFBTyxPQUFLOztRQUFiOzs7Ozs7Z0RBRU8sS0FBQyxPQUFPO1FBRWQsS0FBQyxTQUFTLEtBQUssTUFBTSxRQUFRO1FBRTdCLEtBQUssTUFBTSxLQUFDLFlBQVksS0FBQzs7O3VCQUU3QixtQkFBTzs7UUFBRDs7OztRQUVGLG1CQUFVLEtBQUMsSUFBSSxnQ0FBWSxjQUFLOzttQkFBTSxNQUFNOztRQUM1QyxLQUFDLFFBQVEsS0FBSyxhQUFhO1lBQ1UsS0FBQyxJQUFJOztZQUExQyxLQUFDLGdCQUFZLEtBQUMsTUFBTSxLQUFDLElBQUksTUFBTTs7UUFFL0IsS0FBQyxNQUFNLElBQUk7UUFDWCxLQUFDLE1BQU07UUFDUCxLQUFDLFFBQVEsSUFBSTtRQUNiLEtBQUMsUUFBUSxlQUFXLGFBQUcsS0FBQyxJQUFJLGdDQUFZLFFBQVEsS0FBQyxJQUFJO1FBQ3JELEtBQUMsUUFBUSxNQUFNLFNBQVMsRUFBRTs7Ozt1QkFJOUIsb0JBQU8sR0FBRTs7OzthQUVGLEtBQUMsY0FBRCxLQUFDLElBQUs7O2NBQ0osR0FBRyxNQUFNLEtBQUMsSUFBSTtZQUNmLGNBQVUsRUFBRSxLQUFDLE9BQU8sT0FBSyxFQUFFLEtBQUc7WUFDOUIsSUFBSSxLQUFHO2dCQUNLLElBQUUsSUFBSSxLQUFDLE9BQU8sUUFBUyxLQUFHLEtBQUs7O2dCQUEzQyxJQUFJLEtBQUc7O29CQUNKLEVBQUU7O1FBRVQsaUJBQU0sS0FBQyxjQUFELEtBQUMsSUFBSyx1Q0FBTyxFQUFFO2dCQUNwQixJQUFJLGFBQVMsRUFBRSxLQUFDLE9BQU8sT0FBSyxFQUFFLElBQUk7Ozt1QkFFdkM7Ozs7UUFFSSxJQUFLLEtBQUMsUUFBTTtRQUNaLFlBQVMsS0FBQyxRQUFRLHFCQUFpQixFQUFFLEtBQUMsT0FBTyxPQUFLO1FBQ2xELE1BQUssS0FBQyxrQkFBa0IsSUFBSTtRQUM1QixhQUFTLEVBQUUsS0FBRztRQUNkLElBQUssSUFBRSxJQUFFO1VBQ1IsRUFBRSxLQUFLLEtBQUMsTUFBTSxFQUFFO1FBRWpCLEtBQUMsTUFBTSxPQUFVLElBQUUsRUFBSSxJQUFFLEVBQU8sSUFBRSxFQUFHO1FBQ3JDLEtBQUMsUUFBUSxPQUFRLElBQUUsRUFBSSxJQUFFLElBQUUsR0FBSyxJQUFFLEVBQUc7ZUFDckMsS0FBQyxNQUFNLE9BQVUsRUFBTSxFQUFTLEVBQUs7Ozt1QkFFekMsMEJBQWE7Ozs7UUFFVCxNQUFNLEtBQUM7UUFDUCxLQUFDO2FBQzhCLGNBQUEsSUFBSzs7WUFBcEMsS0FBSyxLQUFLLFFBQVEsSUFBSTs7Z0JBQ3RCLHFCQUFBLElBQUssb0JBQUwsSUFBSyxHQUFJOzs7dUJBRWI7Ozs7UUFFSSxtQkFBUSxLQUFDLGNBQUQsS0FBQyxJQUFLLHdDQUFRO1FBQ3RCLEtBQUM7ZUFDRCxLQUFLLEtBQUssUUFBUTs7O3VCQUV0Qjs7O3VCQUVBOztZQUVTLEtBQUM7Ozs7UUFFTixLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUM7ZUFDRCxLQUFDOzs7dUJBRUw7Ozs7UUFFSSxLQUFLO1lBRUYsS0FBQyxNQUFNOztZQUNOLEtBQUMsTUFBTSxvQkFBb0IsRUFBRSxFQUFFLEdBQUcsR0FBRSxHQUFHLEtBQUMsTUFBTTtZQUM5QyxLQUFLOztlQUVULEtBQUMsTUFBTSxvQkFBb0IsRUFBRSxHQUFHLEdBQUcsSUFBRyxHQUFHLEtBQUMsTUFBTTs7O1dBM0Z2RDs7O2VBNkZNIn0=
