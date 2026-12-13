var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var radio

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import color from "../../theme/color.js"
import theme from "../../theme/theme.js"

import view from "./view.js"


radio = (function ()
{
    _k_.extend(radio, view)
    function radio (screen, name, opt)
    {
        this.screen = screen
        this.name = name
        this.opt = opt
    
        var _14_13_

        this["draw"] = this["draw"].bind(this)
        this["fgColorAtIndex"] = this["fgColorAtIndex"].bind(this)
        this["bgColorAtIndex"] = this["bgColorAtIndex"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["itemIndexAt"] = this["itemIndexAt"].bind(this)
        this["select"] = this["select"].bind(this)
        this["setSelectedIndex"] = this["setSelectedIndex"].bind(this)
        this["setItems"] = this["setItems"].bind(this)
        radio.__super__.constructor.call(this,this.screen,this.name)
        this.opt = ((_14_13_=this.opt) != null ? _14_13_ : {})
        this.setColor('bg',theme.colorpicker.bg)
        this.setColor('fg',theme.colorpicker.fg)
        this.items = []
        this.selectedIndex = 0
        this.pointerType = 'pointer'
        this.setFocusable()
    }

    radio.prototype["setItems"] = function (items)
    {
        this.items = items
    
        return this.setSelectedIndex(this.selectedIndex)
    }

    radio.prototype["setSelectedIndex"] = function (idx)
    {
        return this.selectedIndex = _k_.clamp(0,(this.items.length - 1),parseInt(idx))
    }

    radio.prototype["select"] = function (idx)
    {
        if (idx !== this.selectedIndex)
        {
            this.setSelectedIndex(idx)
            this.emit('selected',this.selectedIndex)
        }
        return true
    }

    radio.prototype["itemIndexAt"] = function (x)
    {
        var idx, w

        if (_k_.empty(this.items))
        {
            return 0
        }
        w = _k_.max(1,this.cells.cols)
        idx = parseInt(x * this.items.length / w)
        return _k_.clamp(0,this.items.length - 1,idx)
    }

    radio.prototype["onMouse"] = function (event)
    {
        if (this.hidden() || this.collapsed())
        {
            return
        }
        radio.__super__.onMouse.call(this,event)
        if (event.type === 'press' && this.hover && this.focusable)
        {
            this.select(this.itemIndexAt(this.eventCell(event)[0]))
            return {redraw:true}
        }
        return this.hover
    }

    radio.prototype["onKey"] = function (key, event)
    {
        if (!this.hasFocus())
        {
            return false
        }
        if (this.hidden() || this.collapsed())
        {
            return false
        }
        switch (event.combo)
        {
            case 'left':
                return this.select(Math.max(this.selectedIndex - 1,0))

            case 'right':
                return this.select(Math.min(this.selectedIndex + 1,this.items.length - 1))

        }

        return false
    }

    radio.prototype["bgColorAtIndex"] = function (idx)
    {
        return this.items[idx].color
    }

    radio.prototype["fgColorAtIndex"] = function (idx)
    {
        var bg

        if (this.items[idx].fg)
        {
            return this.items[idx].fg
        }
        else
        {
            bg = this.bgColorAtIndex(idx)
            return color.adjustForBackground(bg,bg)
        }
    }

    radio.prototype["draw"] = function ()
    {
        var bg, candidate, capLeft, capRight, ends, fg, idx, item, k, label, n, pad, seg, segs, segw, starts, sw, text, used, w, x, _111_31_

        if (this.hidden() || this.collapsed())
        {
            return
        }
        w = this.cells.cols
        if (w < 1)
        {
            return
        }
        this.cells.fill_rect(0,0,-1,-1,' ',null,this.color.bg)
        n = this.items.length
        if (n < 1)
        {
            return
        }
        starts = []
        ends = []
        for (idx = 0; idx < n; idx++)
        {
            starts.push(parseInt(idx * w / n))
            ends.push(parseInt((idx + 1) * w / n))
            for (x = starts[idx]; x < ends[idx]; x++)
            {
                this.cells.set_bg(x,0,this.bgColorAtIndex(idx))
            }
        }
        used = []
        for (idx = 0; idx < n; idx++)
        {
            if (this.opt.hideUnfocused && idx !== this.selectedIndex)
            {
                continue
            }
            item = this.items[idx]
            text = ((_111_31_=item.label) != null ? _111_31_ : '')
            segw = ends[idx] - starts[idx]
            label = text
            if (idx === this.selectedIndex && this.focused && this.opt.focusWrap)
            {
                var list = [this.opt.focusWrap + ' ' + text + ' ' + this.opt.focusWrap,this.opt.focusWrap + text + this.opt.focusWrap]
                for (var _a_ = 0; _a_ < list.length; _a_++)
                {
                    candidate = list[_a_]
                    if (kseg.width(candidate) <= segw)
                    {
                        label = candidate
                        break
                    }
                }
            }
            segs = kseg(label)
            segs = segs.slice(0, typeof kseg.segiAtWidth(segs,segw) === 'number' ? kseg.segiAtWidth(segs,segw) : -1)
            pad = _k_.max(0,parseInt((segw - kseg.width(segs)) / 2))
            x = starts[idx] + pad
            fg = this.fgColorAtIndex(idx)
            bg = this.bgColorAtIndex(idx)
            var list1 = _k_.list(segs)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                seg = list1[_b_]
                sw = kseg.segWidth(seg)
                this.cells.set(x,0,seg,fg,bg)
                for (k = 0; k < sw; k++)
                {
                    used[x + k] = true
                }
                x += sw
            }
        }
        if (w > 1)
        {
            capLeft = !used[0]
            capRight = !used[w - 1]
            if (capLeft && capRight)
            {
                this.cells.set(0,0,'◖',this.bgColorAtIndex(0),this.color.bg)
                return this.cells.set(w - 1,0,'◗',this.bgColorAtIndex(n - 1),this.color.bg)
            }
        }
    }

    return radio
})()

export default radio;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmFkaW8uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvYmFzZS9yYWRpby5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNOztPQUNBLFlBQVQ7T0FBZSxZQUFmOztPQUNTLFdBQUE7OztBQUNsQixTQUFEOztzQkFBTzthQUtILE9BQUksUUFBUSxNQUFNOztRQUFmO1FBQVE7UUFBTTs7Ozs7Ozs7Ozs7Ozs4Q0FFUCxLQUFDLE9BQU8sS0FBQztRQUVmLEtBQUMsZ0JBQUQsS0FBQztRQUVELEtBQUMsU0FBUyxLQUFLLE1BQU0sWUFBWTtRQUNqQyxLQUFDLFNBQVMsS0FBSyxNQUFNLFlBQVk7UUFFakMsS0FBQztRQUNELEtBQUMsZ0JBQWdCO1FBQ2pCLEtBQUMsY0FBYztRQUVmLEtBQUM7OztxQkFFTCx1QkFBVzs7UUFBRDs7ZUFFTixLQUFDLGlCQUFpQixLQUFDOzs7cUJBRXZCLCtCQUFrQjs7ZUFHZCxLQUFDLDBCQUFzQixHQUFHLEtBQUMsTUFBTSxTQUFPLFlBQU87OztxQkFFbkQscUJBQVE7O1lBRUQsUUFBTyxLQUFDOztZQUNQLEtBQUMsaUJBQWlCO1lBQ2xCLEtBQUMsS0FBSyxXQUFXLEtBQUM7O2VBQ3RCOzs7cUJBRUosMEJBQWE7Ozs7c0JBRUksS0FBQzs7bUJBQVo7O1FBRUYsWUFBUSxFQUFFLEtBQUMsTUFBTTtRQUNqQixlQUFVLElBQUksS0FBQyxNQUFNLFNBQVM7eUJBRXhCLEVBQUUsS0FBQyxNQUFNLFNBQU8sRUFBRTs7O3FCQUU1QixzQkFBUzs7WUFFQSxLQUFDLFlBQVksS0FBQzs7OzswQ0FFYjtZQUVILE1BQU0sU0FBUSxXQUFZLEtBQUMsU0FBVSxLQUFDOztZQUVyQyxLQUFDLE9BQU8sS0FBQyxZQUFZLEtBQUMsVUFBVSxPQUFPO29CQUNyQyxPQUFPOztlQUViLEtBQUM7OztxQkFFTCxvQkFBTyxLQUFJOzthQUVRLEtBQUM7O21CQUFkOztZQUNTLEtBQUMsWUFBWSxLQUFDOzttQkFBdkI7O2dCQUVLLE1BQU07O2lCQUNUO3VCQUFZLEtBQUMsT0FBTyxLQUFLLElBQUksS0FBQyxnQkFBYyxFQUFHOztpQkFDL0M7dUJBQVksS0FBQyxPQUFPLEtBQUssSUFBSSxLQUFDLGdCQUFjLEVBQUcsS0FBQyxNQUFNLFNBQU87Ozs7ZUFFakU7OztxQkFFSiw2QkFBZ0I7O2VBQU8sS0FBQyxNQUFNLEtBQUs7OztxQkFFbkMsNkJBQWdCOzs7O1lBRVQsS0FBQyxNQUFNLEtBQUs7O21CQUNYLEtBQUMsTUFBTSxLQUFLOzs7O1lBRVosS0FBSyxLQUFDLGVBQWU7bUJBQ3JCLE1BQU0sb0JBQW9CLEdBQUc7Ozs7cUJBRXJDOzs7O1lBRVMsS0FBQyxZQUFZLEtBQUM7Ozs7UUFFbkIsSUFBSSxLQUFDLE1BQU07WUFDTixJQUFJOzs7O1FBRVQsS0FBQyxNQUFNLFVBQVUsRUFBRSxFQUFFLEdBQUcsR0FBRyxJQUFJLEtBQUssS0FBQyxNQUFNO1FBRTNDLElBQUksS0FBQyxNQUFNO1lBQ04sSUFBSTs7OztRQUVUO1FBQ0E7YUFFSSxNQUFPLFNBQUk7O1lBQ1gsT0FBTyxjQUFTLE1BQUksSUFBRTtZQUN0QixLQUFLLGVBQVksTUFBSSxLQUFHLElBQUU7aUJBQ3RCLElBQUssT0FBTyxVQUFPLEtBQUs7O2dCQUN4QixLQUFDLE1BQU0sT0FBTyxFQUFFLEVBQUUsS0FBQyxlQUFlOzs7UUFFMUM7YUFFSSxNQUFPLFNBQUk7O2dCQUNDLEtBQUMsSUFBSSxpQkFBa0IsUUFBTyxLQUFDOztnQkFBM0M7O1lBRUEsT0FBUSxLQUFDLE1BQU07WUFDZixrQkFBUSxLQUFLLDRCQUFRO1lBQ3JCLE9BQVEsS0FBSyxPQUFLLE9BQU87WUFDekIsUUFBUTtnQkFFTCxRQUFPLEtBQUMsaUJBQWtCLEtBQUMsV0FBWSxLQUFDLElBQUk7OzRCQUN6QixLQUFDLElBQUksWUFBVSxNQUFJLE9BQUssTUFBSSxLQUFDLElBQUksVUFBVSxLQUFDLElBQUksWUFBVSxPQUFLLEtBQUMsSUFBSTs7O29CQUFsRjt3QkFDRyxLQUFLLE1BQU0sY0FBYzs7d0JBQ3hCLFFBQVE7d0JBQ1I7Ozs7WUFFWixPQUFPLEtBQUs7WUFDWixPQUFPLFdBQUssVUFBSSxLQUFLLFlBQVksS0FBSyxxQkFBdEIsS0FBSyxZQUFZLEtBQUs7WUFFdEMsY0FBVSxZQUFPLE9BQU8sS0FBSyxNQUFNLFNBQU87WUFDMUMsSUFBTSxPQUFPLE9BQU87WUFDcEIsS0FBTSxLQUFDLGVBQWU7WUFDdEIsS0FBTSxLQUFDLGVBQWU7aUNBRVg7OztnQkFBUDtnQkFDQSxLQUFLLEtBQUssU0FBUztnQkFDbkIsS0FBQyxNQUFNLElBQUksRUFBRSxFQUFFLElBQUksR0FBRztxQkFDbEIsSUFBSyxPQUFJOztvQkFDVCxLQUFLLElBQUUsS0FBSzs7Z0JBQ2hCLEtBQUs7OztZQUVWLElBQUk7O1lBRUgsV0FBZSxLQUFLO1lBQ3BCLFlBQWUsS0FBSyxJQUFFO2dCQUVuQixXQUFZOztnQkFDWCxLQUFDLE1BQU0sSUFBSSxFQUFFLEVBQUUsSUFBSSxLQUFDLGVBQWUsR0FBRyxLQUFDLE1BQU07dUJBQzdDLEtBQUMsTUFBTSxJQUFJLElBQUUsRUFBRSxFQUFFLElBQUksS0FBQyxlQUFlLElBQUUsR0FBRyxLQUFDLE1BQU07Ozs7O1dBMUloRTs7O2VBNElNIn0=
