var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}}

var resizer

import kxk from "../../../kxk.js"
let post = kxk.post

import theme from "../../theme/theme.js"

import view from "./view.js"


resizer = (function ()
{
    _k_.extend(resizer, view)
    function resizer (screen, name, orientation)
    {
        this.orientation = orientation
    
        var _16_21_

        this["draw"] = this["draw"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        resizer.__super__.constructor.call(this,screen,name)
        this.orientation = ((_16_21_=this.orientation) != null ? _16_21_ : 'vertical')
        this.pointerType = (this.orientation === 'vertical' ? 'ew-resize' : 'ns-resize')
        this.setColor('fg',theme.resizer.fg)
        this.setColor('bg',theme.resizer.bg)
    }

    resizer.prototype["onMouse"] = function (event)
    {
        if (this.hidden() || this.collapsed())
        {
            return
        }
        resizer.__super__.onMouse.call(this,event)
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
                    this.emit('resize',this.eventCell(event))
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
                    return {redraw:true}
                }
                break
        }

        return this.hover
    }

    resizer.prototype["draw"] = function ()
    {
        if (this.hidden() || this.collapsed())
        {
            return
        }
        if (!this.hover && !this.doDrag)
        {
            return
        }
        if (this.orientation === 'vertical')
        {
            return this.cells.fill_col(0,0,this.cells.rows - 1,'|',this.color.fg,this.color.bg)
        }
        else
        {
            return this.cells.fill_row(0,0,this.cells.cols - 1,'─ ',this.color.fg,this.color.bg)
        }
    }

    return resizer
})()

export default resizer;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmVzaXplci5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9iYXNlL3Jlc2l6ZXIua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTs7T0FDQSxZQUFUOztPQUNTLFdBQUE7OztBQUVsQixXQUFEOzt3QkFBUzthQU9MLFNBQUcsUUFBTyxNQUFNOztRQUFEOzs7Ozs7Z0RBRUwsT0FBTztRQUViLEtBQUMsd0JBQUQsS0FBQyxpQ0FBZTtRQUNoQixLQUFDLGVBQWMsS0FBQyxnQkFBZSxhQUFhLGNBQWM7UUFFMUQsS0FBQyxTQUFTLEtBQUssTUFBTSxRQUFRO1FBQzdCLEtBQUMsU0FBUyxLQUFLLE1BQU0sUUFBUTs7O3VCQUVqQyxzQkFBUzs7WUFFQyxLQUFDLFlBQVksS0FBQzs7Ozs0Q0FFZDtnQkFFQyxNQUFNOztpQkFFVDtvQkFFTyxLQUFDOztvQkFDQSxLQUFLLEtBQUssVUFBVTtvQkFDcEIsS0FBQyxTQUFTOzRCQUNSLE9BQU87OztpQkFFakI7b0JBRU8sS0FBQzs7b0JBQ0EsS0FBQyxRQUFRO29CQUNULEtBQUssS0FBSyxVQUFVO29CQUNwQixLQUFDLEtBQUssU0FBUyxLQUFDLFVBQVU7NEJBQ3hCLE9BQU87O2dCQUViLEtBQUMsUUFBUTs7aUJBRWI7b0JBRU8sS0FBQzs7d0JBQ29DLEtBQUM7O3dCQUFyQyxLQUFLLEtBQUssVUFBVSxLQUFDOzsyQkFDZCxLQUFDOzRCQUNOLE9BQU87Ozs7O2VBRXJCLEtBQUM7Ozt1QkFFTDs7WUFFVSxLQUFDLFlBQVksS0FBQzs7OzthQUNWLEtBQUMsVUFBYyxLQUFDOzs7O1lBRXZCLEtBQUMsZ0JBQWU7O21CQUNmLEtBQUMsTUFBTSxTQUFTLEVBQUUsRUFBRSxLQUFDLE1BQU0sT0FBSyxFQUFFLElBQUksS0FBQyxNQUFNLEdBQUcsS0FBQyxNQUFNOzs7O21CQUV2RCxLQUFDLE1BQU0sU0FBUyxFQUFFLEVBQUUsS0FBQyxNQUFNLE9BQUssRUFBRSxLQUFLLEtBQUMsTUFBTSxHQUFHLEtBQUMsTUFBTTs7OztXQTNEbkU7OztlQTZETSJ9
