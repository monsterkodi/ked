var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var dropdown

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post

import theme from "../../theme/theme.js"

import view from "./view.js"


dropdown = (function ()
{
    _k_.extend(dropdown, view)
    function dropdown (screen, name, opt = {})
    {
        this.screen = screen
        this.name = name
        this.opt = opt
    
        this["draw"] = this["draw"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["step"] = this["step"].bind(this)
        this["pick"] = this["pick"].bind(this)
        this["open"] = this["open"].bind(this)
        this["current"] = this["current"].bind(this)
        this["showText"] = this["showText"].bind(this)
        this["set"] = this["set"].bind(this)
        this["setValues"] = this["setValues"].bind(this)
        dropdown.__super__.constructor.call(this,this.screen,this.name)
        this.values = []
        this.value = ''
        this.pointerType = 'pointer'
        this.setColor('bg',theme.dropdown.bg)
        this.setColor('fg',theme.dropdown.fg)
        this.setColor('arrow',theme.dropdown.arrow)
        this.setColor('focus_bg',theme.dropdown.focus.bg)
        this.setColor('focus_fg',theme.dropdown.focus.fg)
        this.setColor('focus_arrow',theme.dropdown.focus.arrow)
        this.setFocusable()
    }

    dropdown.prototype["setValues"] = function (values)
    {
        this.values = values
    }

    dropdown.prototype["set"] = function (value)
    {
        return this.value = (value != null ? value : '')
    }

    dropdown.prototype["showText"] = function (text)
    {
        return this.set(text)
    }

    dropdown.prototype["current"] = function ()
    {
        return this.value
    }

    dropdown.prototype["open"] = function ()
    {
        if (_k_.empty(this.values))
        {
            return
        }
        return post.emit('poplist.show',{items:this.values,select:this.value,below:[this.cells.x,this.cells.y,this.cells.cols],focus:this.name,cb:this.pick})
    }

    dropdown.prototype["pick"] = function (value)
    {
        if (value === this.value)
        {
            return
        }
        this.value = value
        this.emit('action','change',value)
        return this.redraw()
    }

    dropdown.prototype["step"] = function (delta)
    {
        var index

        if (_k_.empty(this.values))
        {
            return
        }
        index = this.values.indexOf(this.value)
        index = index < 0 ? 0 : _k_.clamp(0,this.values.length - 1,index + delta)
        return this.pick(this.values[index])
    }

    dropdown.prototype["onKey"] = function (key, event)
    {
        if (this.hidden() || !this.hasFocus())
        {
            return false
        }
        switch (event.combo)
        {
            case 'return':
            case 'space':
            case 'alt+down':
                this.open()
                return true

            case 'left':
                this.step(-1)
                return true

            case 'right':
                this.step(1)
                return true

        }

        return false
    }

    dropdown.prototype["onMouse"] = function (event)
    {
        if (this.hidden() || this.collapsed())
        {
            return
        }
        dropdown.__super__.onMouse.call(this,event)
        if (this.hover && event.type === 'press' && event.button === 'left')
        {
            this.grabFocus()
            this.open()
            return {redraw:true}
        }
        return this.hover
    }

    dropdown.prototype["draw"] = function ()
    {
        var arrow, bg, empty, fg, focus, right, seg, segs, x

        if (this.hidden() || this.collapsed())
        {
            return
        }
        focus = this.hasFocus()
        bg = (focus ? this.color.focus_bg : this.color.bg)
        fg = (focus ? this.color.focus_fg : this.color.fg)
        arrow = (focus ? this.color.focus_arrow : this.color.arrow)
        segs = kseg(this.value)
        right = this.cells.cols - 1
        empty = this.cells.get_bg(0,0)
        this.cells.fill_rect(1,0,right - 1,0,' ',null,bg)
        x = 1
        var list = _k_.list(segs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            seg = list[_a_]
            if (x >= right - 2)
            {
                break
            }
            this.cells.set(x,0,seg,fg,bg)
            x += _k_.max(1,kseg.segWidth(seg))
        }
        this.cells.set(right - 1,0,'▾',arrow,bg)
        this.cells.set(0,0,'',bg,empty)
        return this.cells.set(right,0,'',bg,empty)
    }

    return dropdown
})()

export default dropdown;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZHJvcGRvd24uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvYmFzZS9kcm9wZG93bi5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFNO0lBQUs7O09BQ0wsWUFBVDs7T0FDUyxXQUFBOzs7QUFFbEIsWUFBRDs7eUJBQVU7YUFRTixVQUFJLFFBQVEsTUFBTTs7UUFBZjtRQUFRO1FBQU07Ozs7Ozs7Ozs7OztpREFFUCxLQUFDLE9BQU8sS0FBQztRQUVmLEtBQUM7UUFDRCxLQUFDLFFBQVM7UUFFVixLQUFDLGNBQWM7UUFFZixLQUFDLFNBQVMsS0FBYyxNQUFNLFNBQVM7UUFDdkMsS0FBQyxTQUFTLEtBQWMsTUFBTSxTQUFTO1FBQ3ZDLEtBQUMsU0FBUyxRQUFjLE1BQU0sU0FBUztRQUN2QyxLQUFDLFNBQVMsV0FBYyxNQUFNLFNBQVMsTUFBTTtRQUM3QyxLQUFDLFNBQVMsV0FBYyxNQUFNLFNBQVMsTUFBTTtRQUM3QyxLQUFDLFNBQVMsY0FBYyxNQUFNLFNBQVMsTUFBTTtRQUU3QyxLQUFDOzs7d0JBRUwsd0JBQVk7O1FBQUQ7Ozt3QkFFWCxrQkFBSzs7ZUFBUyxLQUFDLFNBQVEsZ0JBQUEsUUFBUTs7O3dCQUUvQix1QkFBVTs7ZUFBUSxLQUFDLElBQUk7Ozt3QkFFdkI7O2VBQVksS0FBQzs7O3dCQUViOztzQkFFZSxLQUFDOzs7O2VBRVosS0FBSyxLQUFLLGdCQUFlLE1BQU0sS0FBQyxPQUFPLE9BQU8sS0FBQyxNQUFNLE9BQU8sS0FBQyxNQUFNLEVBQUUsS0FBQyxNQUFNLEVBQUUsS0FBQyxNQUFNLE1BQU0sTUFBTSxLQUFDLEtBQUssR0FBRyxLQUFDOzs7d0JBRS9HLG1CQUFNOztZQUVHLFVBQVMsS0FBQzs7OztRQUNmLEtBQUMsUUFBUTtRQUNULEtBQUMsS0FBSyxTQUFTLFNBQVM7ZUFDeEIsS0FBQzs7O3dCQUVMLG1CQUFNOzs7O3NCQUVTLEtBQUM7Ozs7UUFDWixRQUFRLEtBQUMsT0FBTyxRQUFRLEtBQUM7UUFDekIsUUFBVyxRQUFRLElBQUksY0FBVSxFQUFFLEtBQUMsT0FBTyxTQUFPLEVBQUUsUUFBTTtlQUMxRCxLQUFDLEtBQUssS0FBQyxPQUFPOzs7d0JBRWxCLG9CQUFPLEtBQUk7O1lBRUksS0FBQyxhQUFnQixLQUFDOzttQkFBM0I7O2dCQUVLLE1BQU07O2lCQUNUO2lCQUFTO2lCQUFRO2dCQUFhLEtBQUM7dUJBQWE7O2lCQUM1QztnQkFBOEIsS0FBQyxLQUFLO3VCQUFROztpQkFDNUM7Z0JBQThCLEtBQUMsS0FBSzt1QkFBUTs7OztlQUVoRDs7O3dCQUVKLHNCQUFTOztZQUVBLEtBQUMsWUFBWSxLQUFDOzs7OzZDQUViO1lBRUgsS0FBQyxTQUFVLE1BQU0sU0FBUSxXQUFZLE1BQU0sV0FBVTs7WUFDcEQsS0FBQztZQUNELEtBQUM7b0JBQ0MsT0FBTzs7ZUFFYixLQUFDOzs7d0JBRUw7Ozs7WUFFUyxLQUFDLFlBQVksS0FBQzs7OztRQUVuQixRQUFRLEtBQUM7UUFDVCxNQUFRLFFBQVEsS0FBQyxNQUFNLFdBQWMsS0FBQyxNQUFNO1FBQzVDLE1BQVEsUUFBUSxLQUFDLE1BQU0sV0FBYyxLQUFDLE1BQU07UUFDNUMsU0FBUSxRQUFRLEtBQUMsTUFBTSxjQUFjLEtBQUMsTUFBTTtRQUM1QyxPQUFRLEtBQUssS0FBQztRQUNkLFFBQVEsS0FBQyxNQUFNLE9BQUs7UUFDcEIsUUFBUSxLQUFDLE1BQU0sT0FBTyxFQUFFO1FBRXhCLEtBQUMsTUFBTSxVQUFVLEVBQUUsRUFBRSxRQUFNLEVBQUUsRUFBRSxJQUFJLEtBQUs7UUFFeEMsSUFBSTs0QkFDTzs7O1lBQVA7Z0JBQ1MsS0FBSyxRQUFNOztnQkFBcEI7O1lBQ0EsS0FBQyxNQUFNLElBQUksRUFBRSxFQUFFLElBQUksR0FBRztZQUN0QixhQUFTLEVBQUUsS0FBSyxTQUFTOztRQUU3QixLQUFDLE1BQU0sSUFBSSxRQUFNLEVBQUUsRUFBRSxJQUFJLE1BQU07UUFDL0IsS0FBQyxNQUFNLElBQUksRUFBTSxFQUFFLElBQUksR0FBRztlQUMxQixLQUFDLE1BQU0sSUFBSSxNQUFNLEVBQUUsSUFBSSxHQUFHOzs7V0FwR2pDOzs7ZUFzR00ifQ==
