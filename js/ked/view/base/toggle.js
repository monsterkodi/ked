var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}}

var toggle

import theme from "../../theme/theme.js"

import view from "./view.js"


toggle = (function ()
{
    _k_.extend(toggle, view)
    toggle["WIDTH"] = 6
    function toggle (screen, name)
    {
        this.screen = screen
        this.name = name
    
        var state

        this["draw"] = this["draw"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["change"] = this["change"].bind(this)
        this["current"] = this["current"].bind(this)
        this["set"] = this["set"].bind(this)
        this["del"] = this["del"].bind(this)
        toggle.__super__.constructor.call(this,this.screen,this.name)
        this.value = false
        this.pointerType = 'pointer'
        var list = ['off','on']
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            state = list[_a_]
            this.setColor(`${state}_groove`,theme.toggle[state].groove)
            this.setColor(`${state}_knob`,theme.toggle[state].knob)
            this.setColor(`${state}_focus_groove`,theme.toggle[state].focus.groove)
            this.setColor(`${state}_focus_knob`,theme.toggle[state].focus.knob)
        }
        this.setFocusable()
    }

    toggle.prototype["del"] = function ()
    {
        this.setFocusable(false)
        return this.unregister()
    }

    toggle.prototype["set"] = function (value)
    {
        return this.value = value === true
    }

    toggle.prototype["current"] = function ()
    {
        return this.value
    }

    toggle.prototype["change"] = function (value)
    {
        if (value === this.value)
        {
            return true
        }
        this.value = value
        this.emit('valueChange',this.value,this.name)
        return this.redraw()
    }

    toggle.prototype["onKey"] = function (key, event)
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
            case 'space':
            case 'return':
                return this.change(!(this.value))

            case 'left':
                return this.change(false)

            case 'right':
                return this.change(true)

        }

        return false
    }

    toggle.prototype["onMouse"] = function (event)
    {
        if (this.hidden() || this.collapsed())
        {
            return
        }
        toggle.__super__.onMouse.call(this,event)
        if (this.hover && event.type === 'press' && event.button === 'left')
        {
            this.grabFocus()
            this.change(!(this.value))
            return {redraw:true}
        }
        return this.hover
    }

    toggle.prototype["draw"] = function ()
    {
        var bg, groove, knob, left, right, state, w, x

        if (this.hidden() || this.collapsed())
        {
            return
        }
        w = this.cells.cols
        if (w < 4)
        {
            return
        }
        state = (this.value ? 'on' : 'off')
        if (this.focused)
        {
            state += '_focus'
        }
        groove = this.color[`${state}_groove`]
        knob = this.color[`${state}_knob`]
        bg = this.cells.get_bg(0,0)
        x = (this.value ? w - 3 : 0)
        left = (this.value ? groove : bg)
        right = (this.value ? bg : groove)
        this.cells.fill_rect(1,0,w - 2,0,' ',null,groove)
        this.cells.set(0,0,'\ue0b6',groove,bg)
        this.cells.set(w - 1,0,'\ue0b4',groove,bg)
        this.cells.set(x,0,'\ue0b6',knob,left)
        this.cells.set(x + 1,0,' ',null,knob)
        return this.cells.set(x + 2,0,'\ue0b4',knob,right)
    }

    return toggle
})()

export default toggle;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidG9nZ2xlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2Jhc2UvdG9nZ2xlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBa0IsWUFBUjs7T0FDUSxXQUFBOzs7QUFFakIsVUFBRDs7dUJBQVE7SUFRSixRQUFDLFVBQU87YUFFUixRQUFJLFFBQVE7O1FBQVQ7UUFBUTs7Ozs7Ozs7Ozs7K0NBRUQsS0FBQyxPQUFPLEtBQUM7UUFFZixLQUFDLFFBQWM7UUFDZixLQUFDLGNBQWM7b0JBRUQsTUFBTTs7O1lBQWhCO1lBQ0EsS0FBQyxZQUFZLGVBQXFCLE1BQU0sT0FBTyxPQUFPO1lBQ3RELEtBQUMsWUFBWSxhQUFxQixNQUFNLE9BQU8sT0FBTztZQUN0RCxLQUFDLFlBQVkscUJBQXFCLE1BQU0sT0FBTyxPQUFPLE1BQU07WUFDNUQsS0FBQyxZQUFZLG1CQUFxQixNQUFNLE9BQU8sT0FBTyxNQUFNOztRQUVoRSxLQUFDOzs7c0JBRUw7O1FBRUksS0FBQyxhQUFhO2VBQ2QsS0FBQzs7O3NCQUVMLGtCQUFLOztlQUFTLEtBQUMsUUFBUSxVQUFTOzs7c0JBRWhDOztlQUFZLEtBQUM7OztzQkFFYixxQkFBUTs7WUFFTSxVQUFTLEtBQUM7O21CQUFsQjs7UUFDRixLQUFDLFFBQVE7UUFDVCxLQUFDLEtBQUssY0FBYyxLQUFDLE1BQU0sS0FBQztlQUM1QixLQUFDOzs7c0JBRUwsb0JBQU8sS0FBSTs7YUFFUSxLQUFDOzttQkFBZDs7WUFDUyxLQUFDLFlBQVksS0FBQzs7bUJBQXZCOztnQkFFSyxNQUFNOztpQkFDVDtpQkFBUTt1QkFBYSxLQUFDLFNBQVcsS0FBQzs7aUJBQ2xDO3VCQUFxQixLQUFDLE9BQU87O2lCQUM3Qjt1QkFBcUIsS0FBQyxPQUFPOzs7O2VBRWpDOzs7c0JBRUosc0JBQVM7O1lBRUMsS0FBQyxZQUFZLEtBQUM7Ozs7MkNBRWQ7WUFFSCxLQUFDLFNBQVUsTUFBTSxTQUFRLFdBQVksTUFBTSxXQUFVOztZQUNwRCxLQUFDO1lBQ0QsS0FBQyxTQUFXLEtBQUM7b0JBQ1gsT0FBTzs7ZUFFYixLQUFDOzs7c0JBRUw7Ozs7WUFFVSxLQUFDLFlBQVksS0FBQzs7OztRQUVwQixJQUFJLEtBQUMsTUFBTTtZQUNMLElBQUk7Ozs7UUFFVixTQUFTLEtBQUMsUUFBUSxPQUFPO1lBQ0osS0FBQzs7WUFBdEIsU0FBUzs7UUFDVCxTQUFTLEtBQUMsU0FBUztRQUNuQixPQUFTLEtBQUMsU0FBUztRQUNuQixLQUFTLEtBQUMsTUFBTSxPQUFPLEVBQUU7UUFDekIsS0FBUyxLQUFDLFFBQVEsSUFBRSxJQUFJO1FBQ3hCLFFBQVMsS0FBQyxRQUFRLFNBQVM7UUFDM0IsU0FBUyxLQUFDLFFBQVEsS0FBSztRQUV2QixLQUFDLE1BQU0sVUFBVSxFQUFFLEVBQUUsSUFBRSxFQUFFLEVBQUUsSUFBSSxLQUFLO1FBQ3BDLEtBQUMsTUFBTSxJQUFJLEVBQUksRUFBRSxTQUFTLE9BQU87UUFDakMsS0FBQyxNQUFNLElBQUksSUFBRSxFQUFFLEVBQUUsU0FBUyxPQUFPO1FBQ2pDLEtBQUMsTUFBTSxJQUFJLEVBQUksRUFBRSxTQUFTLEtBQUs7UUFDL0IsS0FBQyxNQUFNLElBQUksSUFBRSxFQUFFLEVBQUUsSUFBUyxLQUFLO2VBQy9CLEtBQUMsTUFBTSxJQUFJLElBQUUsRUFBRSxFQUFFLFNBQVMsS0FBSzs7O1dBdkZ0Qzs7O2VBeUZNIn0=
