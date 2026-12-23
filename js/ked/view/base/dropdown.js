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
        this["onWheel"] = this["onWheel"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["step"] = this["step"].bind(this)
        this["pick"] = this["pick"].bind(this)
        this["isOpen"] = this["isOpen"].bind(this)
        this["open"] = this["open"].bind(this)
        this["current"] = this["current"].bind(this)
        this["showText"] = this["showText"].bind(this)
        this["set"] = this["set"].bind(this)
        this["valueOf"] = this["valueOf"].bind(this)
        this["labelOf"] = this["labelOf"].bind(this)
        this["setLabel"] = this["setLabel"].bind(this)
        this["setValues"] = this["setValues"].bind(this)
        this["del"] = this["del"].bind(this)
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

    dropdown.prototype["del"] = function ()
    {
        this.setFocusable(false)
        return this.unregister()
    }

    dropdown.prototype["setValues"] = function (values, labels = null)
    {
        this.values = values
        this.labels = labels
    }

    dropdown.prototype["setLabel"] = function (label)
    {
        this.label = label
    }

    dropdown.prototype["labelOf"] = function (value)
    {
        var index

        index = this.values.indexOf(value)
        return ((this.labels && index >= 0) ? this.labels[index] : value)
    }

    dropdown.prototype["valueOf"] = function (label)
    {
        var index

        if (!this.labels)
        {
            return label
        }
        index = this.labels.indexOf(label)
        return (index >= 0 ? this.values[index] : label)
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
        var items, _67_125_

        this.emit('open')
        if (_k_.empty(this.values))
        {
            return
        }
        items = this.values.map(this.labelOf)
        return post.emit('poplist.show',{items:items,select:this.labelOf(this.value),below:[this.cells.x,this.cells.y,this.cells.cols],focus:(((_67_125_=this.opt.focus) != null ? _67_125_ : this.name)),cb:((function (label)
        {
            return this.pick(this.valueOf(label))
        }).bind(this)),owner:this})
    }

    dropdown.prototype["isOpen"] = function ()
    {
        var _69_32_, _69_37_

        return ((_69_32_=view.currentPopup) != null ? (_69_37_=_69_32_.opt) != null ? _69_37_.owner : undefined : undefined) === this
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

    dropdown.prototype["onWheel"] = function (event)
    {
        var delta

        if (this.hidden() || this.collapsed())
        {
            return
        }
        if (!this.cells.isInsideEvent(event))
        {
            return
        }
        delta = ((function ()
        {
            switch (event.dir)
            {
                case 'down':
                case 'right':
                    return 1

                case 'up':
                case 'left':
                    return -1

            }

        }).bind(this))()
        if (_k_.empty(delta))
        {
            return
        }
        this.step(delta)
        return {redraw:true}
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
        var arrow, bg, empty, fg, focus, right, seg, segs, x, _132_29_

        if (this.hidden() || this.collapsed())
        {
            return
        }
        focus = this.hasFocus() || this.isOpen()
        bg = (focus ? this.color.focus_bg : this.color.bg)
        fg = (focus ? this.color.focus_fg : this.color.fg)
        arrow = (focus ? this.color.focus_arrow : this.color.arrow)
        segs = kseg((((_132_29_=this.label) != null ? _132_29_ : this.labelOf(this.value))))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZHJvcGRvd24uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvYmFzZS9kcm9wZG93bi5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFNO0lBQUs7O09BQ0wsWUFBVDs7T0FDUyxXQUFBOzs7QUFFbEIsWUFBRDs7eUJBQVU7YUFZTixVQUFJLFFBQVEsTUFBTTs7UUFBZjtRQUFRO1FBQU07Ozs7Ozs7Ozs7Ozs7Ozs7OztpREFFUCxLQUFDLE9BQU8sS0FBQztRQUVmLEtBQUM7UUFDRCxLQUFDLFFBQVM7UUFFVixLQUFDLGNBQWM7UUFFZixLQUFDLFNBQVMsS0FBYyxNQUFNLFNBQVM7UUFDdkMsS0FBQyxTQUFTLEtBQWMsTUFBTSxTQUFTO1FBQ3ZDLEtBQUMsU0FBUyxRQUFjLE1BQU0sU0FBUztRQUN2QyxLQUFDLFNBQVMsV0FBYyxNQUFNLFNBQVMsTUFBTTtRQUM3QyxLQUFDLFNBQVMsV0FBYyxNQUFNLFNBQVMsTUFBTTtRQUM3QyxLQUFDLFNBQVMsY0FBYyxNQUFNLFNBQVMsTUFBTTtRQUU3QyxLQUFDOzs7d0JBRUw7O1FBRUksS0FBQyxhQUFhO2VBQ2QsS0FBQzs7O3dCQUVMLHdCQUFZLFFBQVE7O1FBQVQ7UUFBUTs7O3dCQUVuQix1QkFBVzs7UUFBRDs7O3dCQUVWLHNCQUFTOzs7O1FBRUwsUUFBUSxLQUFDLE9BQU8sUUFBUTtpQkFDdkIsS0FBQyxVQUFXLFNBQVMsS0FBSyxLQUFDLE9BQU8sU0FBUzs7O3dCQUVoRCxzQkFBUzs7OzthQUVVLEtBQUM7O21CQUFkOztRQUNGLFFBQVEsS0FBQyxPQUFPLFFBQVE7Z0JBQ3hCLFNBQVMsSUFBSSxLQUFDLE9BQU8sU0FBUzs7O3dCQUVsQyxrQkFBSzs7ZUFBUyxLQUFDLFNBQVEsZ0JBQUEsUUFBUTs7O3dCQUUvQix1QkFBVTs7ZUFBUSxLQUFDLElBQUk7Ozt3QkFFdkI7O2VBQVksS0FBQzs7O3dCQUViOzs7O1FBRUksS0FBQyxLQUFLO3NCQUNNLEtBQUM7Ozs7UUFFYixRQUFRLEtBQUMsT0FBTyxJQUFJLEtBQUM7ZUFDckIsS0FBSyxLQUFLLGdCQUFlLE1BQU0sTUFBTSxPQUFPLEtBQUMsUUFBUSxLQUFDLE9BQU8sT0FBTyxLQUFDLE1BQU0sRUFBRSxLQUFDLE1BQU0sRUFBRSxLQUFDLE1BQU0sTUFBTSxrQkFBTyxLQUFDLElBQUksNEJBQVEsS0FBQyxPQUFNLGVBQUs7O21CQUFVLEtBQUMsS0FBSyxLQUFDLFFBQVE7dUJBQVEsTUFBTTs7O3dCQUU5Szs7Ozt5QkFBVyxLQUFLLHlDQUFjLHVCQUFLLG1DQUFTOzs7d0JBRTVDLG1CQUFNOztZQUVJLFVBQVMsS0FBQzs7OztRQUNoQixLQUFDLFFBQVE7UUFDVCxLQUFDLEtBQUssU0FBUyxTQUFTO2VBQ3hCLEtBQUM7Ozt3QkFFTCxtQkFBTTs7OztzQkFFVSxLQUFDOzs7O1FBQ2IsUUFBUSxLQUFDLE9BQU8sUUFBUSxLQUFDO1FBQ3pCLFFBQVcsUUFBUSxJQUFJLGNBQVUsRUFBRSxLQUFDLE9BQU8sU0FBTyxFQUFFLFFBQU07ZUFDMUQsS0FBQyxLQUFLLEtBQUMsT0FBTzs7O3dCQUVsQixvQkFBTyxLQUFJOztZQUVJLEtBQUMsYUFBZ0IsS0FBQzs7bUJBQTNCOztnQkFFSyxNQUFNOztpQkFDVDtpQkFBUztpQkFBUTtnQkFBYSxLQUFDO3VCQUFhOztpQkFDNUM7Z0JBQThCLEtBQUMsS0FBSzt1QkFBUTs7aUJBQzVDO2dCQUE4QixLQUFDLEtBQUs7dUJBQVE7Ozs7ZUFFaEQ7Ozt3QkFFSixzQkFBUzs7OztZQUVDLEtBQUMsWUFBWSxLQUFDOzs7O2FBQ1YsS0FBQyxNQUFNLGNBQWM7Ozs7UUFFL0I7O29CQUFlLE1BQU07O3FCQUNqQjtxQkFBTzsyQkFBVzs7cUJBQ2xCO3FCQUFPOzJCQUFVOzs7OztzQkFFVDs7OztRQUVaLEtBQUMsS0FBSztnQkFFTixPQUFPOzs7d0JBRVgsc0JBQVM7O1lBRUMsS0FBQyxZQUFZLEtBQUM7Ozs7NkNBRWQ7WUFFSCxLQUFDLFNBQVUsTUFBTSxTQUFRLFdBQVksTUFBTSxXQUFVOztZQUNwRCxLQUFDO1lBQ0QsS0FBQztvQkFDQyxPQUFPOztlQUViLEtBQUM7Ozt3QkFFTDs7OztZQUVVLEtBQUMsWUFBWSxLQUFDOzs7O1FBRXBCLFFBQVEsS0FBQyxjQUFjLEtBQUM7UUFDeEIsTUFBUSxRQUFRLEtBQUMsTUFBTSxXQUFjLEtBQUMsTUFBTTtRQUM1QyxNQUFRLFFBQVEsS0FBQyxNQUFNLFdBQWMsS0FBQyxNQUFNO1FBQzVDLFNBQVEsUUFBUSxLQUFDLE1BQU0sY0FBYyxLQUFDLE1BQU07UUFDNUMsT0FBUSxpQkFBTSxLQUFDLDRCQUFRLEtBQUMsUUFBUSxLQUFDO1FBQ2pDLFFBQVEsS0FBQyxNQUFNLE9BQUs7UUFDcEIsUUFBUSxLQUFDLE1BQU0sT0FBTyxFQUFFO1FBRXhCLEtBQUMsTUFBTSxVQUFVLEVBQUUsRUFBRSxRQUFNLEVBQUUsRUFBRSxJQUFJLEtBQUs7UUFFeEMsSUFBSTs0QkFDTzs7O1lBQVA7Z0JBQ1MsS0FBSyxRQUFNOztnQkFBcEI7O1lBQ0EsS0FBQyxNQUFNLElBQUksRUFBRSxFQUFFLElBQUksR0FBRztZQUN0QixhQUFTLEVBQUUsS0FBSyxTQUFTOztRQUU3QixLQUFDLE1BQU0sSUFBSSxRQUFNLEVBQUUsRUFBRSxJQUFJLE1BQU07UUFDL0IsS0FBQyxNQUFNLElBQUksRUFBTSxFQUFFLElBQUksR0FBRztlQUMxQixLQUFDLE1BQU0sSUFBSSxNQUFNLEVBQUUsSUFBSSxHQUFHOzs7V0E3SWpDOzs7ZUErSU0ifQ==
