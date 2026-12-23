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
    
        var _23_13_

        this["draw"] = this["draw"].bind(this)
        this["fgColorAtIndex"] = this["fgColorAtIndex"].bind(this)
        this["bgColorAtIndex"] = this["bgColorAtIndex"].bind(this)
        this["isOff"] = this["isOff"].bind(this)
        this["pressKey"] = this["pressKey"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["onMouseLeave"] = this["onMouseLeave"].bind(this)
        this["toggleState"] = this["toggleState"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["itemIndexAt"] = this["itemIndexAt"].bind(this)
        this["select"] = this["select"].bind(this)
        this["setSelectedIndex"] = this["setSelectedIndex"].bind(this)
        this["setItems"] = this["setItems"].bind(this)
        radio.__super__.constructor.call(this,this.screen,this.name)
        this.opt = ((_23_13_=this.opt) != null ? _23_13_ : {})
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
            if (this.opt.press)
            {
                this.emit('press',idx)
            }
            else if (this.opt.radio || this.opt.check)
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
        if (this.opt.press)
        {
            return this.pressKey(event.combo)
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

    radio.prototype["pressKey"] = function (combo)
    {
        var idx, last

        last = this.items.length - 1
        idx = ((function ()
        {
            switch (combo)
            {
                case 'left':
                    return (last > 0 ? 0 : null)

                case 'right':
                    return (last > 0 ? last : null)

                case 'space':
                case 'return':
                    return (last === 0 ? 0 : null)

            }

        }).bind(this))()
        if (!(idx != null))
        {
            return false
        }
        this.emit('press',idx)
        return true
    }

    radio.prototype["isOff"] = function (item)
    {
        return this.opt.offDarkness && (this.opt.radio || this.opt.check || this.opt.press) && !item.state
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
        if (this.isOff(item))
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
        if (this.isOff(item))
        {
            fg = color.darken(fg,this.opt.offDarkness)
        }
        return fg
    }

    radio.prototype["draw"] = function ()
    {
        var bg, candidate, capLeft, capRight, ends, fg, idx, item, k, label, n, pad, seg, segs, segw, starts, sw, text, used, w, x, _183_31_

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
            text = ((_183_31_=item.label) != null ? _183_31_ : '')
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmFkaW8uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvYmFzZS9yYWRpby5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNOztPQUNBLFlBQVQ7T0FBZSxZQUFmOztPQUNTLFdBQUE7OztBQUNsQixTQUFEOztzQkFBTzthQWNILE9BQUksUUFBUSxNQUFNOztRQUFmO1FBQVE7UUFBTTs7Ozs7Ozs7Ozs7Ozs7Ozs7OENBRVAsS0FBQyxPQUFPLEtBQUM7UUFFZixLQUFDLGdCQUFELEtBQUM7UUFFRCxLQUFDLFNBQVMsS0FBSyxNQUFNLFlBQVk7UUFDakMsS0FBQyxTQUFTLEtBQUssTUFBTSxZQUFZO1FBRWpDLEtBQUM7UUFDRCxLQUFDLGdCQUFnQjtRQUNqQixLQUFDLGNBQWM7UUFFZixLQUFDOzs7cUJBRUwsdUJBQVc7O1FBQUQ7O2VBRU4sS0FBQyxpQkFBaUIsS0FBQzs7O3FCQUV2QiwrQkFBa0I7O2VBR2QsS0FBQywwQkFBc0IsR0FBRyxLQUFDLE1BQU0sU0FBTyxZQUFPOzs7cUJBRW5ELHFCQUFROztZQUVELFFBQU8sS0FBQzs7WUFDUCxLQUFDLGlCQUFpQjtZQUNsQixLQUFDLEtBQUssV0FBVyxLQUFDOztlQUN0Qjs7O3FCQUVKLDBCQUFhOzs7O3NCQUVJLEtBQUM7O21CQUFaOztRQUVGLFlBQVEsRUFBRSxLQUFDLE1BQU07UUFDakIsZUFBVSxJQUFJLEtBQUMsTUFBTSxTQUFTO3lCQUV4QixFQUFFLEtBQUMsTUFBTSxTQUFPLEVBQUU7OztxQkFFNUIsc0JBQVM7Ozs7WUFFQyxLQUFDLFlBQVksS0FBQzs7OzswQ0FFZDtZQUVILE1BQU0sU0FBUSxXQUFZLEtBQUMsU0FBVSxLQUFDOztZQUVyQyxNQUFNLEtBQUMsWUFBWSxLQUFDLFVBQVUsT0FBTztnQkFFakMsS0FBQyxJQUFJOztnQkFBcUIsS0FBQyxLQUFLLFFBQVE7O3FCQUN4QyxLQUFDLElBQUksU0FBUyxLQUFDLElBQUk7O2dCQUFRLEtBQUMsWUFBWTs7Oztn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
