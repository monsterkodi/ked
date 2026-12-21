var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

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
    
        var field, inp, lbl, name, opt, _28_36_

        this["onKey"] = this["onKey"].bind(this)
        this["grabFocus"] = this["grabFocus"].bind(this)
        this["hasFocus"] = this["hasFocus"].bind(this)
        this["showField"] = this["showField"].bind(this)
        multival.__super__.constructor.call(this,this.screen,this.name)
        this.inputs = []
        this.items = []
        this.views = {}
        var list = _k_.list(this.fields)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            field = list[_a_]
            if (_k_.isStr(field))
            {
                field = {name:field}
            }
            lbl = null
            if (this.opt.label)
            {
                lbl = new label(this.screen,`${this.name}_label`,this.opt.label)
                lbl.set(((_28_36_=field.label) != null ? _28_36_ : field.name))
                this.items.push(lbl)
            }
            name = `${this.name}_${field.name}`
            opt = Object.assign({},this.opt,field,{label:this.opt.label})
            delete opt.name
            if (this.opt.dropdown)
            {
                inp = new dropdown(this.screen,name,opt)
            }
            else if (this.opt.number)
            {
                inp = new number(this.screen,name,opt)
            }
            else
            {
                inp = new input(this.screen,name,opt)
            }
            if (!this.opt.dropdown)
            {
                inp.drawUnfocusedCursors = false
            }
            this.inputs.push(inp)
            this.items.push(inp)
            this.views[field.name] = [lbl,inp].filter(function (v)
            {
                return (v != null)
            })
        }
        this.mouseItems = this.inputs
        this.wheelItems = this.inputs
    }

    multival.prototype["showField"] = function (name, show)
    {
        var v, _48_30_

        var list = ((_48_30_=this.views[name]) != null ? _48_30_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            v = list[_a_]
            show ? v.show() : v.hide()
        }
        this.mouseItems = this.inputs.filter(function (i)
        {
            return i.visible()
        })
        return this.wheelItems = this.mouseItems
    }

    multival.prototype["layout"] = function (x, y, w, h)
    {
        this.layout_hbox(x,y,w,h,this.items.filter(function (i)
        {
            return i.visible()
        }),this.opt)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXVsdGl2YWwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvYmFzZS9tdWx0aXZhbC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNOztPQUNBLFlBQVQ7O09BQ1MsWUFBQTtPQUFNLFlBQUE7T0FBTSxhQUFBO09BQU8sV0FBQTtPQUFLLGVBQUE7OztBQUUxQyxZQUFEOzt5QkFBVTthQU9OLFVBQUksUUFBUSxNQUFNLFFBQVE7O1FBQXZCO1FBQVE7UUFBTTtRQUFROzs7Ozs7OztpREFFZixLQUFDLE9BQU8sS0FBQztRQUVmLEtBQUM7UUFDRCxLQUFDO1FBQ0QsS0FBQzs0QkFFWSxLQUFDOzs7WUFBVjtnQkFFK0IsVUFBVDs7Z0JBQXRCLFNBQVEsS0FBSzs7WUFDYixNQUFRO2dCQUVMLEtBQUMsSUFBSTs7Z0JBQ0osVUFBVSxNQUFNLEtBQUMsVUFBVSxLQUFDLGFBQWEsS0FBQyxJQUFJO2dCQUM5QyxJQUFJLGNBQUksTUFBTSwyQkFBUSxNQUFNO2dCQUM1QixLQUFDLE1BQU0sS0FBSzs7WUFFaEIsVUFBVSxLQUFDLFFBQVEsTUFBTTtZQUN6QixNQUFPLE9BQU8sVUFBVSxLQUFDLElBQUssT0FBTyxNQUFNLEtBQUMsSUFBSTttQkFDekMsSUFBSTtnQkFFUCxLQUFDLElBQUk7O2dCQUFXLFVBQVUsU0FBUyxLQUFDLE9BQU8sS0FBSzs7cUJBQ2hELEtBQUMsSUFBSTs7Z0JBQVcsVUFBVSxPQUFTLEtBQUMsT0FBTyxLQUFLOzs7O2dCQUNoQyxVQUFVLE1BQVMsS0FBQyxPQUFPLEtBQUs7O2lCQUNaLEtBQUMsSUFBSTs7Z0JBQTdDLElBQUksdUJBQXVCOztZQUMzQixLQUFDLE9BQU8sS0FBSztZQUNiLEtBQUMsTUFBTSxLQUFNO1lBQ2IsS0FBQyxNQUFNLE1BQU0sU0FBUyxJQUFJLEtBQUssaUJBQVE7O3dCQUFNOzs7UUFFakQsS0FBQyxhQUFhLEtBQUM7UUFDZixLQUFDLGFBQWEsS0FBQzs7O3dCQUVuQix3QkFBVyxNQUFLOzs7OzZCQUVILEtBQUMsTUFBTTs7O1lBQVo7WUFDRyxPQUFPLEVBQUUsU0FBWSxFQUFFOztRQUU5QixLQUFDLGFBQWEsS0FBQyxPQUFPLGlCQUFROzttQkFBTSxFQUFFOztlQUN0QyxLQUFDLGFBQWEsS0FBQzs7O3dCQUVuQixxQkFBUSxHQUFFLEdBQUUsR0FBRTs7UUFFVixLQUFDLFlBQVksRUFBRSxFQUFFLEVBQUUsRUFBRSxLQUFDLE1BQU0saUJBQVE7O21CQUFNLEVBQUU7V0FBVyxLQUFDO21EQUVsRCxFQUFFLEVBQUUsRUFBRTs7O3dCQUVoQjs7OztZQUVVLEtBQUMsWUFBWSxLQUFDOzs7Ozs0QkFJUixLQUFDOzs7WUFBVDtZQUNBLEtBQUs7Ozs7d0JBRWI7Ozs7NEJBRWlCLEtBQUM7OztZQUFWO2dCQUNHLE1BQU07O3VCQUFlOzs7ZUFDNUI7Ozt3QkFFSjs7ZUFBYyxLQUFDLE9BQU8sR0FBRzs7O3dCQUV6QixvQkFBTyxLQUFJOzs7O2FBRVEsS0FBQzs7bUJBQWQ7O1lBQ1MsS0FBQyxZQUFZLEtBQUM7O21CQUF2Qjs7NEJBRVcsS0FBQzs7O1lBQVY7Z0JBQ0csTUFBTTs7dUJBQWUsTUFBTSxNQUFNLElBQUk7OztlQUU1Qzs7O1dBL0VQOzs7ZUFpRk0ifQ==
