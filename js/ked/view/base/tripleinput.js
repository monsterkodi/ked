var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var tripleinput

import kxk from "../../../kxk.js"
let post = kxk.post

import theme from "../../theme/theme.js"

import label from "./label.js"
import input from "./input.js"
import view from "./view.js"
import dropdown from "./dropdown.js"


tripleinput = (function ()
{
    _k_.extend(tripleinput, view)
    function tripleinput (screen, name, fields, opt = {})
    {
        this.screen = screen
        this.name = name
        this.fields = fields
        this.opt = opt
    
        var field, inp, lbl

        this["onKey"] = this["onKey"].bind(this)
        this["grabFocus"] = this["grabFocus"].bind(this)
        this["hasFocus"] = this["hasFocus"].bind(this)
        tripleinput.__super__.constructor.call(this,this.screen,this.name)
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
            if (this.opt.dropdown)
            {
                inp = new dropdown(this.screen,`${this.name}_${field}`,this.opt)
            }
            else
            {
                inp = new input(this.screen,`${this.name}_${field}`,this.opt)
                inp.drawUnfocusedCursors = false
            }
            this.inputs.push(inp)
            this.items.push(inp)
        }
        this.mouseItems = this.inputs
        this.wheelItems = this.inputs
    }

    tripleinput.prototype["layout"] = function (x, y, w, h)
    {
        this.layout_hbox(x,y,w,h,this.items,this.opt)
        return tripleinput.__super__.layout.call(this,x,y,w,h)
    }

    tripleinput.prototype["draw"] = function ()
    {
        var item

        if (this.hidden() || this.collapsed())
        {
            return
        }
        tripleinput.__super__.draw.call(this)
        var list = _k_.list(this.items)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            item.draw()
        }
    }

    tripleinput.prototype["hasFocus"] = function ()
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

    tripleinput.prototype["grabFocus"] = function ()
    {
        return this.inputs[0].grabFocus()
    }

    tripleinput.prototype["onKey"] = function (key, event)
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

    return tripleinput
})()

export default tripleinput;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidHJpcGxlaW5wdXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvYmFzZS90cmlwbGVpbnB1dC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNOztPQUNBLFlBQVQ7O09BQ1MsWUFBQTtPQUFNLFlBQUE7T0FBTSxXQUFBO09BQUssZUFBQTs7O0FBRW5DLGVBQUQ7OzRCQUFhO2FBQ1QsYUFBSSxRQUFRLE1BQU0sUUFBUTs7UUFBdkI7UUFBUTtRQUFNO1FBQVE7Ozs7Ozs7b0RBRWYsS0FBQyxPQUFPLEtBQUM7UUFFZixLQUFDO1FBQ0QsS0FBQzs0QkFFWSxLQUFDOzs7WUFBVjtnQkFFRyxLQUFDLElBQUk7O2dCQUNKLFVBQVUsTUFBTSxLQUFDLFVBQVUsS0FBQyxhQUFhLEtBQUMsSUFBSTtnQkFDOUMsSUFBSSxJQUFJO2dCQUNSLEtBQUMsTUFBTSxLQUFLOztnQkFFYixLQUFDLElBQUk7O2dCQUNKLFVBQVUsU0FBUyxLQUFDLFVBQVUsS0FBQyxRQUFRLFFBQVEsS0FBQzs7OztnQkFFaEQsVUFBVSxNQUFNLEtBQUMsVUFBVSxLQUFDLFFBQVEsUUFBUSxLQUFDO2dCQUM3QyxJQUFJLHVCQUF1Qjs7WUFDL0IsS0FBQyxPQUFPLEtBQUs7WUFDYixLQUFDLE1BQU0sS0FBTTs7UUFFakIsS0FBQyxhQUFhLEtBQUM7UUFDZixLQUFDLGFBQWEsS0FBQzs7OzJCQUVuQixxQkFBUSxHQUFFLEdBQUUsR0FBRTs7UUFFVixLQUFDLFlBQVksRUFBRSxFQUFFLEVBQUUsRUFBRSxLQUFDLE1BQU0sS0FBQztzREFFdkIsRUFBRSxFQUFFLEVBQUU7OzsyQkFFaEI7Ozs7WUFFUyxLQUFDLFlBQVksS0FBQzs7Ozs7NEJBSVAsS0FBQzs7O1lBQVQ7WUFDQSxLQUFLOzs7OzJCQUViOzs7OzRCQUVpQixLQUFDOzs7WUFBVjtnQkFDRyxNQUFNOzt1QkFBZTs7O2VBQzVCOzs7MkJBRUo7O2VBQWMsS0FBQyxPQUFPLEdBQUc7OzsyQkFFekIsb0JBQU8sS0FBSTs7OzthQUVRLEtBQUM7O21CQUFkOztZQUNTLEtBQUMsWUFBWSxLQUFDOzttQkFBdkI7OzRCQUVXLEtBQUM7OztZQUFWO2dCQUNHLE1BQU07O3VCQUFlLE1BQU0sTUFBTSxJQUFJOzs7ZUFFNUM7OztXQXpEUDs7O2VBMkRNIn0=
