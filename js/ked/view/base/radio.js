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

    radio.prototype["draw"] = function ()
    {
        var candidate, capLeft, capRight, ends, fg, idx, item, k, label, n, pad, seg, segs, segw, starts, sw, text, used, w, x, _101_31_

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
                this.cells.set_bg(x,0,this.items[idx].color)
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
            text = ((_101_31_=item.label) != null ? _101_31_ : '')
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
            fg = color.adjustForBackground(this.color.fg,item.color)
            var list1 = _k_.list(segs)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                seg = list1[_b_]
                sw = kseg.segWidth(seg)
                this.cells.set(x,0,seg,fg,item.color)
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
                this.cells.set(0,0,'◖',this.items[0].color,this.color.bg)
                return this.cells.set(w - 1,0,'◗',this.items.slice(-1)[0].color,this.color.bg)
            }
        }
    }

    return radio
})()

export default radio;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmFkaW8uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvYmFzZS9yYWRpby5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNOztPQUNBLFlBQVQ7T0FBZSxZQUFmOztPQUNTLFdBQUE7OztBQUNsQixTQUFEOztzQkFBTzthQUtILE9BQUksUUFBUSxNQUFNOztRQUFmO1FBQVE7UUFBTTs7Ozs7Ozs7Ozs7OENBRVAsS0FBQyxPQUFPLEtBQUM7UUFFZixLQUFDLGdCQUFELEtBQUM7UUFFRCxLQUFDLFNBQVMsS0FBSyxNQUFNLFlBQVk7UUFDakMsS0FBQyxTQUFTLEtBQUssTUFBTSxZQUFZO1FBRWpDLEtBQUM7UUFDRCxLQUFDLGdCQUFnQjtRQUNqQixLQUFDLGNBQWM7UUFFZixLQUFDOzs7cUJBRUwsdUJBQVc7O1FBQUQ7O2VBRU4sS0FBQyxpQkFBaUIsS0FBQzs7O3FCQUV2QiwrQkFBa0I7O2VBR2QsS0FBQywwQkFBc0IsR0FBRyxLQUFDLE1BQU0sU0FBTyxZQUFPOzs7cUJBRW5ELHFCQUFROztZQUVELFFBQU8sS0FBQzs7WUFDUCxLQUFDLGlCQUFpQjtZQUNsQixLQUFDLEtBQUssV0FBVyxLQUFDOztlQUN0Qjs7O3FCQUVKLDBCQUFhOzs7O3NCQUVJLEtBQUM7O21CQUFaOztRQUVGLFlBQVEsRUFBRSxLQUFDLE1BQU07UUFDakIsZUFBVSxJQUFJLEtBQUMsTUFBTSxTQUFTO3lCQUV4QixFQUFFLEtBQUMsTUFBTSxTQUFPLEVBQUU7OztxQkFFNUIsc0JBQVM7O1lBRUEsS0FBQyxZQUFZLEtBQUM7Ozs7MENBRWI7WUFFSCxNQUFNLFNBQVEsV0FBWSxLQUFDLFNBQVUsS0FBQzs7WUFFckMsS0FBQyxPQUFPLEtBQUMsWUFBWSxLQUFDLFVBQVUsT0FBTztvQkFDckMsT0FBTzs7ZUFFYixLQUFDOzs7cUJBRUwsb0JBQU8sS0FBSTs7YUFFUSxLQUFDOzttQkFBZDs7WUFDUyxLQUFDLFlBQVksS0FBQzs7bUJBQXZCOztnQkFFSyxNQUFNOztpQkFDVDt1QkFBWSxLQUFDLE9BQU8sS0FBSyxJQUFJLEtBQUMsZ0JBQWMsRUFBRzs7aUJBQy9DO3VCQUFZLEtBQUMsT0FBTyxLQUFLLElBQUksS0FBQyxnQkFBYyxFQUFHLEtBQUMsTUFBTSxTQUFPOzs7O2VBRWpFOzs7cUJBRUo7Ozs7WUFFUyxLQUFDLFlBQVksS0FBQzs7OztRQUVuQixJQUFJLEtBQUMsTUFBTTtZQUNOLElBQUk7Ozs7UUFFVCxLQUFDLE1BQU0sVUFBVSxFQUFFLEVBQUUsR0FBRyxHQUFHLElBQUksS0FBSyxLQUFDLE1BQU07UUFFM0MsSUFBSSxLQUFDLE1BQU07WUFDTixJQUFJOzs7O1FBRVQ7UUFDQTthQUVJLE1BQU8sU0FBSTs7WUFDWCxPQUFPLGNBQVMsTUFBSSxJQUFFO1lBQ3RCLEtBQUssZUFBWSxNQUFJLEtBQUcsSUFBRTtpQkFDdEIsSUFBSyxPQUFPLFVBQU8sS0FBSzs7Z0JBQ3hCLEtBQUMsTUFBTSxPQUFPLEVBQUUsRUFBRSxLQUFDLE1BQU0sS0FBSzs7O1FBRXRDO2FBRUksTUFBTyxTQUFJOztnQkFDQyxLQUFDLElBQUksaUJBQWtCLFFBQU8sS0FBQzs7Z0JBQTNDOztZQUVBLE9BQVEsS0FBQyxNQUFNO1lBQ2Ysa0JBQVEsS0FBSyw0QkFBUTtZQUNyQixPQUFRLEtBQUssT0FBSyxPQUFPO1lBQ3pCLFFBQVE7Z0JBRUwsUUFBTyxLQUFDLGlCQUFrQixLQUFDLFdBQVksS0FBQyxJQUFJOzs0QkFDekIsS0FBQyxJQUFJLFlBQVUsTUFBSSxPQUFLLE1BQUksS0FBQyxJQUFJLFVBQVUsS0FBQyxJQUFJLFlBQVUsT0FBSyxLQUFDLElBQUk7OztvQkFBbEY7d0JBQ0csS0FBSyxNQUFNLGNBQWM7O3dCQUN4QixRQUFRO3dCQUNSOzs7O1lBRVosT0FBTyxLQUFLO1lBQ1osT0FBTyxXQUFLLFVBQUksS0FBSyxZQUFZLEtBQUsscUJBQXRCLEtBQUssWUFBWSxLQUFLO1lBRXRDLGNBQVUsWUFBTyxPQUFPLEtBQUssTUFBTSxTQUFPO1lBQzFDLElBQU0sT0FBTyxPQUFPO1lBQ3BCLEtBQU0sTUFBTSxvQkFBb0IsS0FBQyxNQUFNLEdBQUcsS0FBSztpQ0FFcEM7OztnQkFBUDtnQkFDQSxLQUFLLEtBQUssU0FBUztnQkFDbkIsS0FBQyxNQUFNLElBQUksRUFBRSxFQUFFLElBQUksR0FBRyxLQUFLO3FCQUN2QixJQUFLLE9BQUk7O29CQUNULEtBQUssSUFBRSxLQUFLOztnQkFDaEIsS0FBSzs7O1lBRVYsSUFBSTs7WUFFSCxXQUFlLEtBQUs7WUFDcEIsWUFBZSxLQUFLLElBQUU7Z0JBRW5CLFdBQVk7O2dCQUNYLEtBQUMsTUFBTSxJQUFJLEVBQUUsRUFBRSxJQUFJLEtBQUMsTUFBTSxHQUFHLE1BQU0sS0FBQyxNQUFNO3VCQUMxQyxLQUFDLE1BQU0sSUFBSSxJQUFFLEVBQUUsRUFBRSxJQUFJLEtBQUMsbUJBQVUsTUFBTSxLQUFDLE1BQU07Ozs7O1dBL0g1RDs7O2VBaUlNIn0=
