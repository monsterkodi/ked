var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}}

var grip

import kxk from "../../../kxk.js"
let post = kxk.post

import theme from "../../theme/theme.js"

import view from "../base/view.js"


grip = (function ()
{
    _k_.extend(grip, view)
    function grip (screen, name)
    {
        this["draw"] = this["draw"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        grip.__super__.constructor.call(this,screen,name)
        this.pointerType = 'ns-resize'
        this.setColor('fg',theme.knob.fg)
        this.setColor('bg',theme.knob.bg)
    }

    grip.prototype["onMouse"] = function (event)
    {
        if (this.hidden() || this.collapsed())
        {
            return
        }
        grip.__super__.onMouse.call(this,event)
        switch (event.type)
        {
            case 'press':
                if (this.hover)
                {
                    post.emit('pointer','grabbing')
                    this.doDrag = true
                    return {redraw:true}
                }
                break
            case 'drag':
                if (this.doDrag)
                {
                    this.hover = true
                    post.emit('pointer','grabbing')
                    post.emit('nutshell.resize',this.cells.screen.t.rows() - event.cell[1])
                    return {redraw:true}
                }
                this.hover = false
                break
            case 'release':
                if (this.doDrag)
                {
                    if (this.hover)
                    {
                        post.emit('pointer',this.pointerType)
                    }
                    delete this.doDrag
                    post.emit('nutshell.resized')
                    return {redraw:true}
                }
                break
        }

        return this.hover
    }

    grip.prototype["draw"] = function ()
    {
        if (this.hidden() || this.collapsed())
        {
            return
        }
        if (!this.hover && !this.doDrag)
        {
            return
        }
        return this.cells.fill_row(0,0,this.cells.cols - 1,'─ ',this.color.fg,this.color.bg)
    }

    return grip
})()

export default grip;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ3JpcC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9udXRzaGVsbC9ncmlwLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU07O09BQ0EsWUFBVDs7T0FDUyxXQUFaOzs7QUFFTixRQUFEOztxQkFBTTthQVFGLE1BQUcsUUFBTzs7Ozs2Q0FFQSxPQUFPO1FBRWIsS0FBQyxjQUFjO1FBRWYsS0FBQyxTQUFTLEtBQUssTUFBTSxLQUFLO1FBQzFCLEtBQUMsU0FBUyxLQUFLLE1BQU0sS0FBSzs7O29CQUU5QixzQkFBUzs7WUFFQSxLQUFDLFlBQVksS0FBQzs7Ozt5Q0FFYjtnQkFFQyxNQUFNOztpQkFFVDtvQkFFTyxLQUFDOztvQkFDQSxLQUFLLEtBQUssVUFBVTtvQkFDcEIsS0FBQyxTQUFTOzRCQUNSLE9BQU87OztpQkFFakI7b0JBRU8sS0FBQzs7b0JBQ0EsS0FBQyxRQUFRO29CQUNULEtBQUssS0FBSyxVQUFVO29CQUNwQixLQUFLLEtBQUssa0JBQWtCLEtBQUMsTUFBTSxPQUFPLEVBQUUsU0FBTyxNQUFNLEtBQUs7NEJBQzVELE9BQU87O2dCQUViLEtBQUMsUUFBUTs7aUJBRWI7b0JBRU8sS0FBQzs7d0JBQ29DLEtBQUM7O3dCQUFyQyxLQUFLLEtBQUssVUFBVSxLQUFDOzsyQkFDZCxLQUFDO29CQUNSLEtBQUssS0FBSzs0QkFDUixPQUFPOzs7OztlQUVyQixLQUFDOzs7b0JBRUw7O1lBRVMsS0FBQyxZQUFZLEtBQUM7Ozs7YUFDVixLQUFDLFVBQWMsS0FBQzs7OztlQUV6QixLQUFDLE1BQU0sU0FBUyxFQUFFLEVBQUUsS0FBQyxNQUFNLE9BQUssRUFBRSxLQUFLLEtBQUMsTUFBTSxHQUFHLEtBQUMsTUFBTTs7O1dBekQvRDs7O2VBMkRNIn0=
