var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var configtext

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let kstr = kxk.kstr

import syntax from "../../util/syntax.js"

import view from "../base/view.js"


configtext = (function ()
{
    _k_.extend(configtext, view)
    function configtext (screen, name, make)
    {
        this.screen = screen
        this.name = name
        this.make = make
    
        this["draw"] = this["draw"].bind(this)
        this["adjustView"] = this["adjustView"].bind(this)
        this["layout"] = this["layout"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["onWheel"] = this["onWheel"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["onFocus"] = this["onFocus"].bind(this)
        this["grabFocus"] = this["grabFocus"].bind(this)
        this["hasFocus"] = this["hasFocus"].bind(this)
        this["changeValue"] = this["changeValue"].bind(this)
        this["set"] = this["set"].bind(this)
        this["current"] = this["current"].bind(this)
        this["edit"] = this["edit"].bind(this)
        this["del"] = this["del"].bind(this)
        configtext.__super__.constructor.call(this,this.screen,this.name)
        this.text = ''
        this.setFocusable()
    }

    configtext.prototype["del"] = function ()
    {
        this.setFocusable(false)
        ;(this.input != null ? this.input.del() : undefined)
        return this.unregister()
    }

    configtext.prototype["edit"] = function ()
    {
        if (this.input)
        {
            return this.input
        }
        this.input = this.make()
        this.input.set(this.text)
        this.input.layout(this.cells.x,this.cells.y,this.cells.cols,this.cells.rows)
        return this.input
    }

    configtext.prototype["current"] = function ()
    {
        return (this.input ? this.input.current() : this.text)
    }

    configtext.prototype["set"] = function (text)
    {
        this.text = text
        return (this.input != null ? this.input.set(text) : undefined)
    }

    configtext.prototype["changeValue"] = function (value)
    {
        return this.edit().changeValue(value)
    }

    configtext.prototype["hasFocus"] = function ()
    {
        return (this.input != null ? this.input.hasFocus() : undefined) === true
    }

    configtext.prototype["grabFocus"] = function ()
    {
        return this.edit().grabFocus()
    }

    configtext.prototype["onFocus"] = function (name)
    {
        if (name === this.name && !this.input)
        {
            return this.edit().onFocus(name)
        }
    }

    configtext.prototype["onKey"] = function (key, event)
    {
        return this.edit().onKey(key,event)
    }

    configtext.prototype["onWheel"] = function (event)
    {
        return (this.input != null ? this.input.onWheel(event) : undefined)
    }

    configtext.prototype["onMouse"] = function (event)
    {
        if (this.hidden() || this.collapsed())
        {
            return
        }
        if (!event.handled && this.cells.isInsideEvent(event))
        {
            this.edit()
        }
        return (this.input != null ? this.input.onMouse(event) : undefined)
    }

    configtext.prototype["layout"] = function (x, y, w, h)
    {
        configtext.__super__.layout.call(this,x,y,w,h)
    
        return (this.input != null ? this.input.layout(x,y,w,h) : undefined)
    }

    configtext.prototype["adjustView"] = function ()
    {
        return (this.input != null ? this.input.state.adjustViewForMainCursor() : undefined)
    }

    configtext.prototype["draw"] = function ()
    {
        var classes, i, seg, segl, w, x, _75_20_

        if (this.hidden() || this.collapsed())
        {
            return
        }
        if (this.input || !_k_.empty(kstr.colorRanges(this.text)))
        {
            return this.edit().draw()
        }
        segl = kseg(this.text)
        if (this.drawn !== this.text)
        {
            this.drawn = this.text
            this.syntax = ((_75_20_=this.syntax) != null ? _75_20_ : new syntax(`${this.name}.syntax`))
            this.syntax.setSegls([segl])
        }
        classes = this.syntax.getClasses(0)
        x = 0
        var list = _k_.list(segl)
        for (i = 0; i < list.length; i++)
        {
            seg = list[i]
            w = _k_.max(1,kseg.segWidth(seg))
            if (x + w > this.cells.cols)
            {
                break
            }
            this.cells.add_scaled(x,0,seg,this.syntax.getColor(i,0,classes[i]),this.color.bg,1,0)
            x += w
        }
        if (x < this.cells.cols)
        {
            return this.cells.bg_fill(x,0,-1,0,this.color.bg)
        }
    }

    return configtext
})()

export default configtext;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlndGV4dC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L2NvbmZpZ3RleHQua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTtJQUFLOztPQUNMLGFBQVI7O09BQ1EsV0FBWjs7O0FBRU4sY0FBRDs7MkJBQVk7YUFRUixZQUFJLFFBQVEsTUFBTTs7UUFBZjtRQUFRO1FBQU07Ozs7Ozs7Ozs7Ozs7Ozs7bURBRVAsS0FBQyxPQUFPLEtBQUM7UUFFZixLQUFDLE9BQU87UUFFUixLQUFDOzs7MEJBRUw7O1FBRUksS0FBQyxhQUFhO1VBQ2QsS0FBQyxnQkFBRCxLQUFDLE1BQU87ZUFDUixLQUFDOzs7MEJBRUw7O1lBRWdCLEtBQUM7O21CQUFYLEtBQUM7O1FBRUgsS0FBQyxRQUFRLEtBQUM7UUFDVixLQUFDLE1BQU0sSUFBSSxLQUFDO1FBQ1osS0FBQyxNQUFNLE9BQU8sS0FBQyxNQUFNLEVBQUUsS0FBQyxNQUFNLEVBQUUsS0FBQyxNQUFNLEtBQUssS0FBQyxNQUFNO2VBQ25ELEtBQUM7OzswQkFFTDs7Z0JBQVksS0FBQyxRQUFRLEtBQUMsTUFBTSxZQUFZLEtBQUM7OzswQkFFekMsa0JBQUs7O1FBRUQsS0FBQyxPQUFPO2dCQUNSLEtBQUMsZ0JBQUQsS0FBQyxNQUFPLElBQUk7OzswQkFFaEIsMEJBQWE7O2VBQVMsS0FBQyxPQUFPLFlBQVk7OzswQkFFMUM7O2dCQUFjLEtBQUMsZ0JBQUQsS0FBQyxNQUFPLDRCQUFjOzs7MEJBQ3BDOztlQUFjLEtBQUMsT0FBTzs7OzBCQUN0QixzQkFBUzs7WUFBZ0MsU0FBUSxLQUFDLFNBQWEsS0FBQzs7bUJBQS9DLEtBQUMsT0FBTyxRQUFROzs7OzBCQUVqQyxvQkFBTyxLQUFJOztlQUFTLEtBQUMsT0FBTyxNQUFNLElBQUk7OzswQkFDdEMsc0JBQVc7O2dCQUFTLEtBQUMsZ0JBQUQsS0FBQyxNQUFPLFFBQVE7OzswQkFFcEMsc0JBQVM7O1lBRUMsS0FBQyxZQUFZLEtBQUM7Ozs7YUFFTCxNQUFNLFdBQVksS0FBQyxNQUFNLGNBQWM7O1lBQXRELEtBQUM7O2dCQUNELEtBQUMsZ0JBQUQsS0FBQyxNQUFPLFFBQVE7OzswQkFFcEIscUJBQVEsR0FBRSxHQUFFLEdBQUU7OzhDQUVKLEVBQUUsRUFBRSxFQUFFOztnQkFDWixLQUFDLGdCQUFELEtBQUMsTUFBTyxPQUFPLEVBQUUsRUFBRSxFQUFFOzs7MEJBRXpCOztnQkFBZSxLQUFDLGdCQUFELEtBQUMsTUFBTyxNQUFNOzs7MEJBRTdCOzs7O1lBRVUsS0FBQyxZQUFZLEtBQUM7Ozs7WUFDQSxLQUFDLG9CQUFlLEtBQUssWUFBWSxLQUFDOzttQkFBcEQsS0FBQyxPQUFPOztRQUVWLE9BQU8sS0FBSyxLQUFDO1lBRVYsS0FBQyxVQUFTLEtBQUM7O1lBQ1YsS0FBQyxRQUFVLEtBQUM7WUFDWixLQUFDLG1CQUFELEtBQUMsZ0NBQWMsVUFBVSxLQUFDO1lBQzFCLEtBQUMsT0FBTyxVQUFVOztRQUV0QixVQUFVLEtBQUMsT0FBTyxXQUFXO1FBQzdCLElBQUk7NEJBQ1M7YUFBTDs7WUFBSjtZQUNBLFlBQVEsRUFBRSxLQUFLLFNBQVM7Z0JBQ2YsSUFBRSxJQUFJLEtBQUMsTUFBTTs7Z0JBQXRCOztZQUNBLEtBQUMsTUFBTSxXQUFXLEVBQUUsRUFBRSxJQUFJLEtBQUMsT0FBTyxTQUFTLEVBQUUsRUFBRSxRQUFRLElBQUksS0FBQyxNQUFNLEdBQUcsRUFBRTtZQUN2RSxLQUFLOztZQUU0QixJQUFJLEtBQUMsTUFBTTs7bUJBQWhELEtBQUMsTUFBTSxRQUFRLEVBQUUsRUFBRSxHQUFHLEVBQUUsS0FBQyxNQUFNOzs7O1dBakZ0Qzs7O2VBbUZNIn0=
