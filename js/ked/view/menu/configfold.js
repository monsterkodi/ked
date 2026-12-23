var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var configfold

import theme from "../../theme/theme.js"

import view from "../base/view.js"


configfold = (function ()
{
    _k_.extend(configfold, view)
    function configfold (screen, name)
    {
        this.screen = screen
        this.name = name
    
        this["draw"] = this["draw"].bind(this)
        this["text"] = this["text"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["change"] = this["change"].bind(this)
        this["del"] = this["del"].bind(this)
        configfold.__super__.constructor.call(this,this.screen,this.name)
        this.closed = false
        this.count = 0
        this.pointerType = 'ns-resize'
        this.setColor('fg',theme.config.fold.fg)
        this.setColor('focus',theme.config.fold.focus)
        this.setColor('hover',theme.config.fold.hover)
        this.setFocusable()
    }

    configfold.prototype["del"] = function ()
    {
        this.setFocusable(false)
        return this.unregister()
    }

    configfold.prototype["change"] = function (closed)
    {
        if (closed === this.closed)
        {
            return true
        }
        this.closed = closed
        this.emit('fold',closed)
        return this.redraw()
    }

    configfold.prototype["onKey"] = function (key, event)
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
                return this.change(!(this.closed))

            case 'left':
                return this.change(true)

            case 'right':
                return this.change(false)

        }

        return false
    }

    configfold.prototype["onMouse"] = function (event)
    {
        if (this.hidden() || this.collapsed())
        {
            return
        }
        configfold.__super__.onMouse.call(this,event)
        if (this.hover && event.type === 'press' && event.button === 'left')
        {
            this.grabFocus()
            this.change(!(this.closed))
            return {redraw:true}
        }
        return this.hover
    }

    configfold.prototype["text"] = function ()
    {
        if (!this.closed)
        {
            return ''
        }
        return (this.plain ? `${this.count}` : `▸ ${this.count}`)
    }

    configfold.prototype["draw"] = function ()
    {
        var ch, x

        if (this.hidden() || this.collapsed())
        {
            return
        }
        var list = _k_.list(this.text())
        for (x = 0; x < list.length; x++)
        {
            ch = list[x]
            if (x >= this.cells.cols)
            {
                break
            }
            this.cells.set_ch_fg(x,0,ch,((this.focused ? this.color.focus : (this.over ? this.color.hover : this.color.fg))))
        }
    }

    return configfold
})()

export default configfold;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnZm9sZC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L2NvbmZpZ2ZvbGQua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFrQixZQUFSOztPQUNRLFdBQVg7OztBQUVOLGNBQUQ7OzJCQUFZO2FBU1IsWUFBSSxRQUFROztRQUFUO1FBQVE7Ozs7Ozs7O21EQUVELEtBQUMsT0FBTyxLQUFDO1FBRWYsS0FBQyxTQUFjO1FBQ2YsS0FBQyxRQUFjO1FBQ2YsS0FBQyxjQUFjO1FBRWYsS0FBQyxTQUFTLEtBQVEsTUFBTSxPQUFPLEtBQUs7UUFDcEMsS0FBQyxTQUFTLFFBQVEsTUFBTSxPQUFPLEtBQUs7UUFDcEMsS0FBQyxTQUFTLFFBQVEsTUFBTSxPQUFPLEtBQUs7UUFFcEMsS0FBQzs7OzBCQUVMOztRQUVJLEtBQUMsYUFBYTtlQUNkLEtBQUM7OzswQkFFTCxxQkFBUTs7WUFFTSxXQUFVLEtBQUM7O21CQUFuQjs7UUFDRixLQUFDLFNBQVM7UUFDVixLQUFDLEtBQUssT0FBTztlQUNiLEtBQUM7OzswQkFFTCxvQkFBTyxLQUFJOzthQUVRLEtBQUM7O21CQUFkOztZQUNTLEtBQUMsWUFBWSxLQUFDOzttQkFBdkI7O2dCQUVLLE1BQU07O2lCQUNUO2lCQUFRO3VCQUFhLEtBQUMsU0FBVyxLQUFDOztpQkFDbEM7dUJBQXFCLEtBQUMsT0FBTzs7aUJBQzdCO3VCQUFxQixLQUFDLE9BQU87Ozs7ZUFFakM7OzswQkFFSixzQkFBUzs7WUFFQyxLQUFDLFlBQVksS0FBQzs7OzsrQ0FFZDtZQUVILEtBQUMsU0FBVSxNQUFNLFNBQVEsV0FBWSxNQUFNLFdBQVU7O1lBQ3BELEtBQUM7WUFDRCxLQUFDLFNBQVcsS0FBQztvQkFDWCxPQUFPOztlQUViLEtBQUM7OzswQkFFTDs7YUFFZ0IsS0FBQzs7bUJBQVg7O2dCQUNGLEtBQUMsV0FBVyxLQUFDLGVBQWUsS0FBQzs7OzBCQUVqQzs7OztZQUVVLEtBQUMsWUFBWSxLQUFDOzs7OzRCQUVSLEtBQUM7YUFBTjs7WUFBSDtnQkFDUyxLQUFLLEtBQUMsTUFBTTs7Z0JBQXJCOztZQUNBLEtBQUMsTUFBTSxVQUFVLEVBQUUsRUFBRSxLQUFJLEtBQUMsVUFBVSxLQUFDLE1BQU0sU0FBUSxLQUFDLE9BQU8sS0FBQyxNQUFNLFFBQVEsS0FBQyxNQUFNOzs7O1dBdkU1Rjs7O2VBeUVNIn0=
