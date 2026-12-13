var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var radio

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
    
        var _13_13_

        this["draw"] = this["draw"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["itemIndexAt"] = this["itemIndexAt"].bind(this)
        this["select"] = this["select"].bind(this)
        this["setSelectedIndex"] = this["setSelectedIndex"].bind(this)
        this["setItems"] = this["setItems"].bind(this)
        radio.__super__.constructor.call(this,this.screen,this.name)
        this.opt = ((_13_13_=this.opt) != null ? _13_13_ : {})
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
        var candidate, capLeft, capRight, ch, ends, fg, hex, i, idx, label, n, pad, segw, starts, used, w, x, _95_44_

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
        hex = ((_95_44_=this.items[this.selectedIndex].label) != null ? _95_44_ : '')
        segw = ends[this.selectedIndex] - starts[this.selectedIndex]
        label = hex
        if (this.focused && this.opt.focusWrap)
        {
            var list = [this.opt.focusWrap + ' ' + hex + ' ' + this.opt.focusWrap,this.opt.focusWrap + hex + this.opt.focusWrap]
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                candidate = list[_a_]
                if (candidate.length <= segw)
                {
                    label = candidate
                    break
                }
            }
        }
        label = label.slice(0, typeof _k_.min(segw,label.length) === 'number' ? _k_.min(segw,label.length) : -1)
        pad = _k_.max(0,parseInt((segw - label.length) / 2))
        x = starts[this.selectedIndex] + pad
        fg = color.adjustForBackground(this.color.fg,this.items[this.selectedIndex].color)
        var list1 = _k_.list(label)
        for (i = 0; i < list1.length; i++)
        {
            ch = list1[i]
            this.cells.set(x + i,0,ch,fg,this.items[this.selectedIndex].color)
            used[x + i] = true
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmFkaW8uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvYmFzZS9yYWRpby5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2tCLFlBQVI7T0FBYyxZQUFkOztPQUNRLFdBQUE7OztBQUNqQixTQUFEOztzQkFBTzthQUtILE9BQUksUUFBUSxNQUFNOztRQUFmO1FBQVE7UUFBTTs7Ozs7Ozs7Ozs7OENBRVAsS0FBQyxPQUFPLEtBQUM7UUFFZixLQUFDLGdCQUFELEtBQUM7UUFFRCxLQUFDLFNBQVMsS0FBSyxNQUFNLFlBQVk7UUFDakMsS0FBQyxTQUFTLEtBQUssTUFBTSxZQUFZO1FBRWpDLEtBQUM7UUFDRCxLQUFDLGdCQUFnQjtRQUNqQixLQUFDLGNBQWM7UUFFZixLQUFDOzs7cUJBRUwsdUJBQVc7O1FBQUQ7O2VBRU4sS0FBQyxpQkFBaUIsS0FBQzs7O3FCQUV2QiwrQkFBa0I7O2VBR2QsS0FBQywwQkFBc0IsR0FBRyxLQUFDLE1BQU0sU0FBTyxZQUFPOzs7cUJBRW5ELHFCQUFROztZQUVELFFBQU8sS0FBQzs7WUFDUCxLQUFDLGlCQUFpQjtZQUNsQixLQUFDLEtBQUssV0FBVyxLQUFDOztlQUN0Qjs7O3FCQUVKLDBCQUFhOzs7O3NCQUVJLEtBQUM7O21CQUFaOztRQUVGLFlBQVEsRUFBRSxLQUFDLE1BQU07UUFDakIsZUFBVSxJQUFJLEtBQUMsTUFBTSxTQUFTO3lCQUV4QixFQUFFLEtBQUMsTUFBTSxTQUFPLEVBQUU7OztxQkFFNUIsc0JBQVM7O1lBRUEsS0FBQyxZQUFZLEtBQUM7Ozs7MENBRWI7WUFFSCxNQUFNLFNBQVEsV0FBWSxLQUFDLFNBQVUsS0FBQzs7WUFFckMsS0FBQyxPQUFPLEtBQUMsWUFBWSxLQUFDLFVBQVUsT0FBTztvQkFDckMsT0FBTzs7ZUFFYixLQUFDOzs7cUJBRUwsb0JBQU8sS0FBSTs7YUFFUSxLQUFDOzttQkFBZDs7WUFDUyxLQUFDLFlBQVksS0FBQzs7bUJBQXZCOztnQkFFSyxNQUFNOztpQkFDVDt1QkFBWSxLQUFDLE9BQU8sS0FBSyxJQUFJLEtBQUMsZ0JBQWMsRUFBRzs7aUJBQy9DO3VCQUFZLEtBQUMsT0FBTyxLQUFLLElBQUksS0FBQyxnQkFBYyxFQUFHLEtBQUMsTUFBTSxTQUFPOzs7O2VBRWpFOzs7cUJBRUo7Ozs7WUFFUyxLQUFDLFlBQVksS0FBQzs7OztRQUVuQixJQUFJLEtBQUMsTUFBTTtZQUNOLElBQUk7Ozs7UUFFVCxLQUFDLE1BQU0sVUFBVSxFQUFFLEVBQUUsR0FBRyxHQUFHLElBQUksS0FBSyxLQUFDLE1BQU07UUFFM0MsSUFBSSxLQUFDLE1BQU07WUFDTixJQUFJOzs7O1FBRVQ7UUFDQTthQUVJLE1BQU8sU0FBSTs7WUFDWCxPQUFPLGNBQVMsTUFBSSxJQUFFO1lBQ3RCLEtBQUssZUFBWSxNQUFJLEtBQUcsSUFBRTtpQkFDdEIsSUFBSyxPQUFPLFVBQU8sS0FBSzs7Z0JBQ3hCLEtBQUMsTUFBTSxPQUFPLEVBQUUsRUFBRSxLQUFDLE1BQU0sS0FBSzs7O1FBRXRDO1FBQ0EsZ0JBQU8sS0FBQyxNQUFNLEtBQUMsZUFBZSwyQkFBUTtRQUN0QyxPQUFPLEtBQUssS0FBQyxpQkFBZSxPQUFPLEtBQUM7UUFFcEMsUUFBUTtZQUVMLEtBQUMsV0FBWSxLQUFDLElBQUk7O3dCQUNDLEtBQUMsSUFBSSxZQUFVLE1BQUksTUFBSSxNQUFJLEtBQUMsSUFBSSxVQUFVLEtBQUMsSUFBSSxZQUFVLE1BQUksS0FBQyxJQUFJOzs7Z0JBQWhGO29CQUNHLFVBQVUsVUFBVTs7b0JBQ25CLFFBQVE7b0JBQ1I7Ozs7UUFFWixRQUFRLFlBQU0sa0JBQVEsS0FBSyxNQUFNLCtCQUFYLEtBQUssTUFBTTtRQUVqQyxjQUFVLFlBQU8sT0FBTyxNQUFNLFVBQVE7UUFDdEMsSUFBSSxPQUFPLEtBQUMsaUJBQWlCO1FBQzdCLEtBQUssTUFBTSxvQkFBb0IsS0FBQyxNQUFNLEdBQUcsS0FBQyxNQUFNLEtBQUMsZUFBZTs2QkFFbkQ7YUFBTDs7WUFBSjtZQUNBLEtBQUMsTUFBTSxJQUFJLElBQUUsRUFBRSxFQUFFLEdBQUcsR0FBRyxLQUFDLE1BQU0sS0FBQyxlQUFlO1lBQzlDLEtBQUssSUFBRSxLQUFLOztZQUViLElBQUk7O1lBRUgsV0FBZSxLQUFLO1lBQ3BCLFlBQWUsS0FBSyxJQUFFO2dCQUVuQixXQUFZOztnQkFDWCxLQUFDLE1BQU0sSUFBSSxFQUFFLEVBQUUsSUFBSSxLQUFDLE1BQU0sR0FBRyxNQUFNLEtBQUMsTUFBTTt1QkFDMUMsS0FBQyxNQUFNLElBQUksSUFBRSxFQUFFLEVBQUUsSUFBSSxLQUFDLG1CQUFVLE1BQU0sS0FBQyxNQUFNOzs7OztXQXZINUQ7OztlQXlITSJ9
