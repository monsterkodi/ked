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
    
        var _20_13_

        this["draw"] = this["draw"].bind(this)
        this["fgColorAtIndex"] = this["fgColorAtIndex"].bind(this)
        this["bgColorAtIndex"] = this["bgColorAtIndex"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["onMouseLeave"] = this["onMouseLeave"].bind(this)
        this["toggleState"] = this["toggleState"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["itemIndexAt"] = this["itemIndexAt"].bind(this)
        this["select"] = this["select"].bind(this)
        this["setSelectedIndex"] = this["setSelectedIndex"].bind(this)
        this["setItems"] = this["setItems"].bind(this)
        radio.__super__.constructor.call(this,this.screen,this.name)
        this.opt = ((_20_13_=this.opt) != null ? _20_13_ : {})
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
        var idx

        if (this.hidden() || this.collapsed())
        {
            return
        }
        radio.__super__.onMouse.call(this,event)
        if (event.type === 'press' && this.hover && this.focusable)
        {
            idx = this.itemIndexAt(this.eventCell(event)[0])
            if (this.opt.radio || this.opt.check)
            {
                this.toggleState(idx)
            }
            else
            {
                this.select(idx)
            }
            return {redraw:true}
        }
        if (this.hover && this.opt.hoverBrightness)
        {
            idx = this.itemIndexAt(this.eventCell(event)[0])
            if (idx !== this.hoverIndex)
            {
                this.hoverIndex = idx
                return {redraw:true}
            }
        }
        return this.hover
    }

    radio.prototype["toggleState"] = function (idx)
    {
        var item, other

        item = this.items[idx]
        if (!item)
        {
            return
        }
        if (this.opt.radio)
        {
            if (item.state)
            {
                return
            }
            var list = _k_.list(this.items)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                other = list[_a_]
                if (other !== item && other.state)
                {
                    other.state = false
                    this.emit('state.change',other)
                }
            }
            item.state = true
        }
        else
        {
            item.state = !item.state
        }
        return this.emit('state.change',item)
    }

    radio.prototype["onMouseLeave"] = function (event)
    {
        this.hoverIndex = undefined
        return radio.__super__.onMouseLeave.call(this,event)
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
        var bg, item

        item = this.items[idx]
        bg = item.color
        if (this.opt.hoverBrightness && idx === this.hoverIndex)
        {
            bg = color.brighten(bg,this.opt.hoverBrightness)
        }
        if (this.opt.offDarkness && (this.opt.radio || this.opt.check) && !item.state)
        {
            bg = color.darken(bg,this.opt.offDarkness)
        }
        return bg
    }

    radio.prototype["fgColorAtIndex"] = function (idx)
    {
        var bg, fg, item

        item = this.items[idx]
        if (item.fg)
        {
            fg = item.fg
        }
        else
        {
            bg = this.bgColorAtIndex(idx)
            fg = color.adjustForBackground(bg,bg)
        }
        if (this.opt.offDarkness && (this.opt.radio || this.opt.check) && !item.state)
        {
            fg = color.darken(fg,this.opt.offDarkness)
        }
        return fg
    }

    radio.prototype["draw"] = function ()
    {
        var bg, candidate, capLeft, capRight, ends, fg, idx, item, k, label, n, pad, seg, segs, segw, starts, sw, text, used, w, x, _163_31_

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
            text = ((_163_31_=item.label) != null ? _163_31_ : '')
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmFkaW8uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvYmFzZS9yYWRpby5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNOztPQUNBLFlBQVQ7T0FBZSxZQUFmOztPQUNTLFdBQUE7OztBQUNsQixTQUFEOztzQkFBTzthQVdILE9BQUksUUFBUSxNQUFNOztRQUFmO1FBQVE7UUFBTTs7Ozs7Ozs7Ozs7Ozs7OzhDQUVQLEtBQUMsT0FBTyxLQUFDO1FBRWYsS0FBQyxnQkFBRCxLQUFDO1FBRUQsS0FBQyxTQUFTLEtBQUssTUFBTSxZQUFZO1FBQ2pDLEtBQUMsU0FBUyxLQUFLLE1BQU0sWUFBWTtRQUVqQyxLQUFDO1FBQ0QsS0FBQyxnQkFBZ0I7UUFDakIsS0FBQyxjQUFjO1FBRWYsS0FBQzs7O3FCQUVMLHVCQUFXOztRQUFEOztlQUVOLEtBQUMsaUJBQWlCLEtBQUM7OztxQkFFdkIsK0JBQWtCOztlQUdkLEtBQUMsMEJBQXNCLEdBQUcsS0FBQyxNQUFNLFNBQU8sWUFBTzs7O3FCQUVuRCxxQkFBUTs7WUFFRCxRQUFPLEtBQUM7O1lBQ1AsS0FBQyxpQkFBaUI7WUFDbEIsS0FBQyxLQUFLLFdBQVcsS0FBQzs7ZUFDdEI7OztxQkFFSiwwQkFBYTs7OztzQkFFSSxLQUFDOzttQkFBWjs7UUFFRixZQUFRLEVBQUUsS0FBQyxNQUFNO1FBQ2pCLGVBQVUsSUFBSSxLQUFDLE1BQU0sU0FBUzt5QkFFeEIsRUFBRSxLQUFDLE1BQU0sU0FBTyxFQUFFOzs7cUJBRTVCLHNCQUFTOzs7O1lBRUMsS0FBQyxZQUFZLEtBQUM7Ozs7MENBRWQ7WUFFSCxNQUFNLFNBQVEsV0FBWSxLQUFDLFNBQVUsS0FBQzs7WUFFckMsTUFBTSxLQUFDLFlBQVksS0FBQyxVQUFVLE9BQU87Z0JBQ2xDLEtBQUMsSUFBSSxTQUFTLEtBQUMsSUFBSTs7Z0JBQ2xCLEtBQUMsWUFBWTs7OztnQkFFYixLQUFDLE9BQU87O29CQUNWLE9BQU87O1lBRVYsS0FBQyxTQUFVLEtBQUMsSUFBSTs7WUFDZixNQUFNLEtBQUMsWUFBWSxLQUFDLFVBQVUsT0FBTztnQkFDbEMsUUFBTyxLQUFDOztnQkFDUCxLQUFDLGFBQWE7d0JBQ1osT0FBTzs7O2VBRWpCLEtBQUM7OztxQkFFTCwwQkFBYTs7OztRQUVULE9BQU8sS0FBQyxNQUFNO2FBQ0o7Ozs7WUFFUCxLQUFDLElBQUk7O2dCQUNFLEtBQUs7Ozs7Z0NBQ0UsS0FBQzs7O2dCQUFWO29CQUNHLFVBQVMsUUFBUyxNQUFNOztvQkFDdkIsTUFBTSxRQUFRO29CQUNkLEtBQUMsS0FBSyxlQUFlOzs7WUFDN0IsS0FBSyxRQUFROzs7O1lBRWIsS0FBSyxTQUFZLEtBQUs7O2VBRTFCLEtBQUMsS0FBSyxlQUFlOzs7cUJBRXpCLDJCQUFjOztRQUVWLEtBQUMsYUFBYTtzREFDUjs7O3FCQUVWLG9CQUFPLEtBQUk7O2FBRVEsS0FBQzs7bUJBQWQ7O1lBQ1MsS0FBQyxZQUFZLEtBQUM7O21CQUF2Qjs7Z0JBRUssTUFBTTs7aUJBQ1Q7dUJBQVksS0FBQyxPQUFPLEtBQUssSUFBSSxLQUFDLGdCQUFjLEVBQUc7O2lCQUMvQzt1QkFBWSxLQUFDLE9BQU8sS0FBSyxJQUFJLEtBQUMsZ0JBQWMsRUFBRyxLQUFDLE1BQU0sU0FBTzs7OztlQUVqRTs7O3FCQUVKLDZCQUFnQjs7OztRQUVaLE9BQU8sS0FBQyxNQUFNO1FBQ2QsS0FBSyxLQUFLO1lBQ1AsS0FBQyxJQUFJLG1CQUFvQixRQUFPLEtBQUM7O1lBQ2hDLEtBQUssTUFBTSxTQUFTLEdBQUcsS0FBQyxJQUFJOztZQUU3QixLQUFDLElBQUksZ0JBQWlCLEtBQUMsSUFBSSxTQUFTLEtBQUMsSUFBSSxXQUFlLEtBQUs7O1lBQzVELEtBQUssTUFBTSxPQUFPLEdBQUcsS0FBQyxJQUFJOztlQUM5Qjs7O3FCQUVKLDZCQUFnQjs7OztRQUVaLE9BQU8sS0FBQyxNQUFNO1lBQ1gsS0FBSzs7WUFDSixLQUFLLEtBQUs7Ozs7WUFFVixLQUFLLEtBQUMsZUFBZTtZQUNyQixLQUFLLE1BQU0sb0JBQW9CLEdBQUc7O1lBRW5DLEtBQUMsSUFBSSxnQkFBaUIsS0FBQyxJQUFJLFNBQVMsS0FBQyxJQUFJLFdBQWUsS0FBSzs7WUFDNUQsS0FBSyxNQUFNLE9BQU8sR0FBRyxLQUFDLElBQUk7O2VBQzlCOzs7cUJBRUo7Ozs7WUFFVSxLQUFDLFlBQVksS0FBQzs7OztRQUVwQixJQUFJLEtBQUMsTUFBTTtZQUNMLElBQUk7Ozs7UUFFVixLQUFDLE1BQU0sVUFBVSxFQUFFLEVBQUUsR0FBRyxHQUFHLElBQUksS0FBSyxLQUFDLE1BQU07UUFFM0MsSUFBSSxLQUFDLE1BQU07WUFDTCxJQUFJOzs7O1FBRVY7UUFDQTthQUVJLE1BQU8sU0FBSTs7WUFDWCxPQUFPLGNBQVMsTUFBSSxJQUFFO1lBQ3RCLEtBQUssZUFBWSxNQUFJLEtBQUcsSUFBRTtpQkFDdEIsSUFBSyxPQUFPLFVBQU8sS0FBSzs7Z0JBQ3hCLEtBQUMsTUFBTSxPQUFPLEVBQUUsRUFBRSxLQUFDLGVBQWU7OztRQUUxQzthQUVJLE1BQU8sU0FBSTs7Z0JBQ0MsS0FBQyxJQUFJLGlCQUFrQixRQUFPLEtBQUM7O2dCQUEzQzs7WUFFQSxPQUFRLEtBQUMsTUFBTTtZQUNmLGtCQUFRLEtBQUssNEJBQVE7WUFDckIsT0FBUSxLQUFLLE9BQUssT0FBTztZQUN6QixRQUFRO2dCQUVMLFFBQU8sS0FBQyxpQkFBa0IsS0FBQyxXQUFZLEtBQUMsSUFBSTs7NEJBQ3pCLEtBQUMsSUFBSSxZQUFVLE1BQUksT0FBSyxNQUFJLEtBQUMsSUFBSSxVQUFVLEtBQUMsSUFBSSxZQUFVLE9BQUssS0FBQyxJQUFJOzs7b0JBQWxGO3dCQUNHLEtBQUssTUFBTSxjQUFjOzt3QkFDeEIsUUFBUTt3QkFDUjs7OztZQUVaLE9BQU8sS0FBSztZQUNaLE9BQU8sV0FBSyxVQUFJLEtBQUssWUFBWSxLQUFLLHFCQUF0QixLQUFLLFlBQVksS0FBSztZQUV0QyxjQUFVLFlBQU8sT0FBTyxLQUFLLE1BQU0sU0FBTztZQUMxQyxJQUFNLE9BQU8sT0FBTztZQUNwQixLQUFNLEtBQUMsZUFBZTtZQUN0QixLQUFNLEtBQUMsZUFBZTtpQ0FFWDs7O2dCQUFQO2dCQUNBLEtBQUssS0FBSyxTQUFTO2dCQUNuQixLQUFDLE1BQU0sSUFBSSxFQUFFLEVBQUUsSUFBSSxHQUFHO3FCQUNsQixJQUFLLE9BQUk7O29CQUNULEtBQUssSUFBRSxLQUFLOztnQkFDaEIsS0FBSzs7O1lBRVYsSUFBSTs7WUFFSCxXQUFlLEtBQUs7WUFDcEIsWUFBZSxLQUFLLElBQUU7Z0JBRW5CLFdBQVk7O2dCQUNYLEtBQUMsTUFBTSxJQUFJLEVBQUUsRUFBRSxJQUFJLEtBQUMsZUFBZSxHQUFHLEtBQUMsTUFBTTt1QkFDN0MsS0FBQyxNQUFNLElBQUksSUFBRSxFQUFFLEVBQUUsSUFBSSxLQUFDLGVBQWUsSUFBRSxHQUFHLEtBQUMsTUFBTTs7Ozs7V0E5TGhFOzs7ZUFnTU0ifQ==
