var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var multival

import kxk from "../../../kxk.js"
let post = kxk.post

import theme from "../../theme/theme.js"

import label from "./label.js"
import input from "./input.js"
import number from "./number.js"
import view from "./view.js"
import dropdown from "./dropdown.js"


multival = (function ()
{
    _k_.extend(multival, view)
    function multival (screen, name, fields, opt = {})
    {
        this.screen = screen
        this.name = name
        this.fields = fields
        this.opt = opt
    
        var field, inp, lbl, name

        this["onKey"] = this["onKey"].bind(this)
        this["grabFocus"] = this["grabFocus"].bind(this)
        this["hasFocus"] = this["hasFocus"].bind(this)
        multival.__super__.constructor.call(this,this.screen,this.name)
        this.inputs = []
        this.items = []
        var list = _k_.list(this.fields)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            field = list[_a_]
            if (this.opt.label)
            {
                lbl = new label(this.screen,`${this.name}_label`,this.opt.label)
                lbl.set(field)
                this.items.push(lbl)
            }
            name = `${this.name}_${field}`
            if (this.opt.dropdown)
            {
                inp = new dropdown(this.screen,name,this.opt)
            }
            else if (this.opt.number)
            {
                inp = new number(this.screen,name,this.opt)
            }
            else
            {
                inp = new input(this.screen,name,this.opt)
            }
            if (!this.opt.dropdown)
            {
                inp.drawUnfocusedCursors = false
            }
            this.inputs.push(inp)
            this.items.push(inp)
        }
        this.mouseItems = this.inputs
        this.wheelItems = this.inputs
    }

    multival.prototype["layout"] = function (x, y, w, h)
    {
        this.layout_hbox(x,y,w,h,this.items,this.opt)
        return multival.__super__.layout.call(this,x,y,w,h)
    }

    multival.prototype["draw"] = function ()
    {
        var item

        if (this.hidden() || this.collapsed())
        {
            return
        }
        multival.__super__.draw.call(this)
        var list = _k_.list(this.items)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            item.draw()
        }
    }

    multival.prototype["hasFocus"] = function ()
    {
        var input

        var list = _k_.list(this.inputs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            input = list[_a_]
            if (input.hasFocus())
            {
                return true
            }
        }
        return false
    }

    multival.prototype["grabFocus"] = function ()
    {
        return this.inputs[0].grabFocus()
    }

    multival.prototype["onKey"] = function (key, event)
    {
        var input

        if (!this.hasFocus())
        {
            return false
        }
        if (this.hidden() || this.collapsed())
        {
            return false
        }
        var list = _k_.list(this.inputs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            input = list[_a_]
            if (input.hasFocus())
            {
                return input.onKey(key,event)
            }
        }
        return false
    }

    return multival
})()

export default multival;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXVsdGl2YWwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvYmFzZS9tdWx0aXZhbC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNOztPQUNBLFlBQVQ7O09BQ1MsWUFBQTtPQUFNLFlBQUE7T0FBTSxhQUFBO09BQU8sV0FBQTtPQUFLLGVBQUE7OztBQUUxQyxZQUFEOzt5QkFBVTthQU9OLFVBQUksUUFBUSxNQUFNLFFBQVE7O1FBQXZCO1FBQVE7UUFBTTtRQUFROzs7Ozs7O2lEQUVmLEtBQUMsT0FBTyxLQUFDO1FBRWYsS0FBQztRQUNELEtBQUM7NEJBRVksS0FBQzs7O1lBQVY7Z0JBRUcsS0FBQyxJQUFJOztnQkFDSixVQUFVLE1BQU0sS0FBQyxVQUFVLEtBQUMsYUFBYSxLQUFDLElBQUk7Z0JBQzlDLElBQUksSUFBSTtnQkFDUixLQUFDLE1BQU0sS0FBSzs7WUFFaEIsVUFBVSxLQUFDLFFBQVE7Z0JBRWYsS0FBQyxJQUFJOztnQkFBVyxVQUFVLFNBQVMsS0FBQyxPQUFPLEtBQUssS0FBQzs7cUJBQ2pELEtBQUMsSUFBSTs7Z0JBQVcsVUFBVSxPQUFTLEtBQUMsT0FBTyxLQUFLLEtBQUM7Ozs7Z0JBQ2pDLFVBQVUsTUFBUyxLQUFDLE9BQU8sS0FBSyxLQUFDOztpQkFDYixLQUFDLElBQUk7O2dCQUE3QyxJQUFJLHVCQUF1Qjs7WUFDM0IsS0FBQyxPQUFPLEtBQUs7WUFDYixLQUFDLE1BQU0sS0FBTTs7UUFFakIsS0FBQyxhQUFhLEtBQUM7UUFDZixLQUFDLGFBQWEsS0FBQzs7O3dCQUVuQixxQkFBUSxHQUFFLEdBQUUsR0FBRTs7UUFFVixLQUFDLFlBQVksRUFBRSxFQUFFLEVBQUUsRUFBRSxLQUFDLE1BQU0sS0FBQzttREFFdkIsRUFBRSxFQUFFLEVBQUU7Ozt3QkFFaEI7Ozs7WUFFVSxLQUFDLFlBQVksS0FBQzs7Ozs7NEJBSVIsS0FBQzs7O1lBQVQ7WUFDQSxLQUFLOzs7O3dCQUViOzs7OzRCQUVpQixLQUFDOzs7WUFBVjtnQkFDRyxNQUFNOzt1QkFBZTs7O2VBQzVCOzs7d0JBRUo7O2VBQWMsS0FBQyxPQUFPLEdBQUc7Ozt3QkFFekIsb0JBQU8sS0FBSTs7OzthQUVRLEtBQUM7O21CQUFkOztZQUNTLEtBQUMsWUFBWSxLQUFDOzttQkFBdkI7OzRCQUVXLEtBQUM7OztZQUFWO2dCQUNHLE1BQU07O3VCQUFlLE1BQU0sTUFBTSxJQUFJOzs7ZUFFNUM7OztXQWhFUDs7O2VBa0VNIn0=
