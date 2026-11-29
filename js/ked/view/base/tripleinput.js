var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var tripleinput

import kxk from "../../../kxk.js"
let post = kxk.post

import theme from "../../theme/theme.js"

import label from "./label.js"
import input from "./input.js"
import view from "./view.js"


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
            inp = new input(this.screen,`${this.name}_${field}`,this.opt)
            inp.drawUnfocusedCursors = false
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidHJpcGxlaW5wdXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvYmFzZS90cmlwbGVpbnB1dC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNOztPQUNBLFlBQVQ7O09BQ1MsWUFBQTtPQUFNLFlBQUE7T0FBTSxXQUFBOzs7QUFFOUIsZUFBRDs7NEJBQWE7YUFDVCxhQUFJLFFBQVEsTUFBTSxRQUFROztRQUF2QjtRQUFRO1FBQU07UUFBUTs7Ozs7OztvREFFZixLQUFDLE9BQU8sS0FBQztRQUVmLEtBQUM7UUFDRCxLQUFDOzRCQUVZLEtBQUM7OztZQUFWO2dCQUVHLEtBQUMsSUFBSTs7Z0JBQ0osVUFBVSxNQUFNLEtBQUMsVUFBVSxLQUFDLGFBQWEsS0FBQyxJQUFJO2dCQUM5QyxJQUFJLElBQUk7Z0JBQ1IsS0FBQyxNQUFNLEtBQUs7O1lBRWhCLFVBQVUsTUFBTSxLQUFDLFVBQVUsS0FBQyxRQUFRLFFBQVEsS0FBQztZQUM3QyxJQUFJLHVCQUF1QjtZQUMzQixLQUFDLE9BQU8sS0FBSztZQUNiLEtBQUMsTUFBTSxLQUFNOztRQUVqQixLQUFDLGFBQWEsS0FBQztRQUNmLEtBQUMsYUFBYSxLQUFDOzs7MkJBRW5CLHFCQUFRLEdBQUUsR0FBRSxHQUFFOztRQUVWLEtBQUMsWUFBWSxFQUFFLEVBQUUsRUFBRSxFQUFFLEtBQUMsTUFBTSxLQUFDO3NEQUV2QixFQUFFLEVBQUUsRUFBRTs7OzJCQUVoQjs7OztZQUVTLEtBQUMsWUFBWSxLQUFDOzs7Ozs0QkFJUCxLQUFDOzs7WUFBVDtZQUNBLEtBQUs7Ozs7MkJBRWI7Ozs7NEJBRWlCLEtBQUM7OztZQUFWO2dCQUNHLE1BQU07O3VCQUFlOzs7ZUFDNUI7OzsyQkFFSjs7ZUFBYyxLQUFDLE9BQU8sR0FBRzs7OzJCQUV6QixvQkFBTyxLQUFJOzs7O2FBRVEsS0FBQzs7bUJBQWQ7O1lBQ1MsS0FBQyxZQUFZLEtBQUM7O21CQUF2Qjs7NEJBRVcsS0FBQzs7O1lBQVY7Z0JBQ0csTUFBTTs7dUJBQWUsTUFBTSxNQUFNLElBQUk7OztlQUU1Qzs7O1dBdERQOzs7ZUF3RE0ifQ==
//# sourceURL=../../../../kode/ked/view/base/tripleinput.kode
