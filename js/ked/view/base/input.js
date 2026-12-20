var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var input

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import theme from "../../theme/theme.js"

import editor from "../../edit/editor.js"

import history from "../../util/history.js"

import bubbles from "./bubbles.js"


input = (function ()
{
    _k_.extend(input, editor)
    function input (screen, name, opt = {})
    {
        this.screen = screen
        this.name = name
        this.opt = opt
    
        this["textChanged"] = this["textChanged"].bind(this)
        this["onWheel"] = this["onWheel"].bind(this)
        this["onBlur"] = this["onBlur"].bind(this)
        this["grabFocus"] = this["grabFocus"].bind(this)
        this["selectAll"] = this["selectAll"].bind(this)
        this["showText"] = this["showText"].bind(this)
        this["set"] = this["set"].bind(this)
        this["current"] = this["current"].bind(this)
        this["onMouseLeave"] = this["onMouseLeave"].bind(this)
        this["drawInfo"] = this["drawInfo"].bind(this)
        this["setInfo"] = this["setInfo"].bind(this)
        this["drawCursors"] = this["drawCursors"].bind(this)
        input.__super__.constructor.call(this,this.screen,this.name,['brckts','replex','unype'])
        this.drawUnfocusedCursors = true
        this.setColor('selection_line',this.color.selection)
        this.setColor('bg',theme.quicky.bg)
        this.setColor('bg_blur',theme.quicky.bg)
        this.setColor('bg_focus',theme.editor.bg)
    }

    input.prototype["drawCursors"] = function ()
    {
        if (this.drawUnfocusedCursors || this.hasFocus())
        {
            return input.__super__.drawCursors.call(this)
        }
    }

    input.prototype["setInfo"] = function (items)
    {
        return this.infoItems = (items != null ? items : [])
    }

    input.prototype["drawInfo"] = function ()
    {
        var free, items, w, _47_14_

        items = this.infoItems
        if (_k_.empty(items))
        {
            return
        }
        free = this.cells.cols - kseg.width(this.current()) - 3
        while (items.length && bubbles.width(items) > free)
        {
            items = items.slice(1)
        }
        if (_k_.empty(items))
        {
            return
        }
        this.info = ((_47_14_=this.info) != null ? _47_14_ : new bubbles(this.screen,`${this.name}_info`))
        this.info.pointRight = true
        w = bubbles.width(items)
        this.info.layout(this.cells.x + this.cells.cols - w,this.cells.y,w,1)
        this.info.setColor('empty',this.color.bg)
        this.info.set(items)
        return this.info.draw()
    }

    input.prototype["onMouseLeave"] = function (event)
    {
        this.emit('action','cancel')
        return input.__super__.onMouseLeave.call(this,event)
    }

    input.prototype["current"] = function ()
    {
        return kseg.str(this.state.s.lines[0])
    }

    input.prototype["set"] = function (text)
    {
        return this.state.loadLines([text])
    }

    input.prototype["showText"] = function (text)
    {
        if (this.state.s.lines.length === 1 && this.current() === text)
        {
            return
        }
        return this.set(text)
    }

    input.prototype["selectAll"] = function ()
    {
        this.state.selectLine(0)
        return this.state.moveCursors('eol')
    }

    input.prototype["grabFocus"] = function ()
    {
        input.__super__.grabFocus.call(this)
    
        switch (this.focusAction)
        {
            case 'selectAll':
                return this.selectAll()

            case 'eol':
                return this.state.moveCursors('eol')

        }

    }

    input.prototype["onBlur"] = function ()
    {
        switch (this.blurAction)
        {
            case 'deselect':
                return this.state.deselect()

        }

    }

    input.prototype["onWheel"] = function (event)
    {}

    input.prototype["textChanged"] = function ()
    {}

    input.prototype["onKey"] = function (key, event)
    {
        var before, prev, sr

        if (!this.hasFocus())
        {
            return false
        }
        switch (event.combo)
        {
            case this.opt.history:
                if (prev = history.prev(this.name,this.current()))
                {
                    this.set(prev)
                    this.selectAll()
                    this.emit('action','change',this.current())
                }
                return

            case 'return':
                this.emit('action','submit',this.current())
                return history.add(this.name,this.current())

            case 'up':
            case 'down':
                this.emit('action',event.combo)
                return false

            case 'right':
                if (this.state.mainCursor()[0] >= this.state.s.lines[0].length)
                {
                    this.emit('action','right')
                    return true
                }
                break
            case 'esc':
                if (!_k_.empty(this.state.s.selections))
                {
                    this.state.deselect()
                }
                else
                {
                    this.emit('action','cancel')
                }
                return true

        }

        before = this.current()
        sr = input.__super__.onKey.call(this,key,event)
        if (before !== this.current())
        {
            this.textChanged()
            this.emit('action','change',this.current())
            return true
        }
        return sr
    }

    input.prototype["draw"] = function ()
    {
        if (this.hidden() || this.collapsed())
        {
            return
        }
        this.setColor('bg',(this.hasFocus() ? this.color.bg_focus : this.color.bg_blur))
        this.setColor('empty',this.color.bg)
        input.__super__.draw.call(this)
        return this.drawInfo()
    }

    return input
})()

export default input;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5wdXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvYmFzZS9pbnB1dC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNOztPQUNBLFlBQVQ7O09BQ1MsYUFBVDs7T0FDUyxjQUFSOztPQUNRLGNBQUE7OztBQUNsQixTQUFEOztzQkFBTzthQWFILE9BQUksUUFBUSxNQUFNOztRQUFmO1FBQVE7UUFBTTs7Ozs7Ozs7Ozs7Ozs7OENBRVAsS0FBQyxPQUFPLEtBQUMsTUFBTSxTQUFTLFNBQVM7UUFFdkMsS0FBQyx1QkFBdUI7UUFFeEIsS0FBQyxTQUFTLGlCQUFrQixLQUFDLE1BQU07UUFDbkMsS0FBQyxTQUFTLEtBQWtCLE1BQU0sT0FBTztRQUN6QyxLQUFDLFNBQVMsVUFBa0IsTUFBTSxPQUFPO1FBQ3pDLEtBQUMsU0FBUyxXQUFrQixNQUFNLE9BQU87OztxQkFFN0M7O1lBRU8sS0FBQyx3QkFBd0IsS0FBQzs7Ozs7O3FCQUdqQyxzQkFBUzs7ZUFBUyxLQUFDLGFBQVksZ0JBQUE7OztxQkFFL0I7Ozs7UUFFSSxRQUFRLEtBQUM7c0JBQ0c7Ozs7UUFFWixPQUFRLEtBQUMsTUFBTSxPQUFPLEtBQUssTUFBTSxLQUFDLGFBQWE7ZUFDdEIsTUFBTSxVQUFXLFFBQVEsTUFBTSxTQUFTOztZQUFqRSxRQUFRLFlBQU07O3NCQUNGOzs7O1FBRVosS0FBQyxpQkFBRCxLQUFDLDhCQUFZLFFBQVEsS0FBQyxVQUFVLEtBQUM7UUFDakMsS0FBQyxLQUFLLGFBQWE7UUFFbkIsSUFBSSxRQUFRLE1BQU07UUFDbEIsS0FBQyxLQUFLLE9BQU8sS0FBQyxNQUFNLElBQUUsS0FBQyxNQUFNLE9BQUssRUFBRSxLQUFDLE1BQU0sRUFBRSxFQUFFO1FBQy9DLEtBQUMsS0FBSyxTQUFTLFFBQVEsS0FBQyxNQUFNO1FBQzlCLEtBQUMsS0FBSyxJQUFJO2VBQ1YsS0FBQyxLQUFLOzs7cUJBRVYsMkJBQWM7O1FBRVYsS0FBQyxLQUFLLFNBQVM7c0RBQ1Q7OztxQkFFVjs7ZUFBYSxLQUFLLElBQUksS0FBQyxNQUFNLEVBQUUsTUFBTTs7O3FCQUVyQyxrQkFBSzs7ZUFFRCxLQUFDLE1BQU0sV0FBVzs7O3FCQUV0Qix1QkFBVTs7WUFFQSxLQUFDLE1BQU0sRUFBRSxNQUFNLFdBQVUsS0FBTSxLQUFDLGNBQWE7Ozs7ZUFFbkQsS0FBQyxJQUFJOzs7cUJBRVQ7O1FBRUksS0FBQyxNQUFNLFdBQVc7ZUFDbEIsS0FBQyxNQUFNLFlBQVk7OztxQkFFdkI7Ozs7Z0JBSVcsS0FBQzs7aUJBQ0o7dUJBQWMsS0FBQzs7aUJBQ2Y7dUJBQWMsS0FBQyxNQUFNLFlBQVk7Ozs7OztxQkFFekM7O2dCQUVXLEtBQUM7O2lCQUNKO3VCQUFhLEtBQUMsTUFBTTs7Ozs7O3FCQUU1QixzQkFBUzs7O3FCQUVUOzs7cUJBRUEsb0JBQU8sS0FBSTs7OzthQUVRLEtBQUM7O21CQUFkOztnQkFFSyxNQUFNOztpQkFFVCxLQUFDLElBQUk7b0JBQ0UsT0FBTyxRQUFRLEtBQUssS0FBQyxLQUFLLEtBQUM7O29CQUMxQixLQUFDLElBQUk7b0JBQ0wsS0FBQztvQkFDRCxLQUFDLEtBQUssU0FBUyxTQUFTLEtBQUM7Ozs7aUJBR2pDO2dCQUVJLEtBQUMsS0FBSyxTQUFTLFNBQVMsS0FBQzt1QkFDdkIsUUFBUSxJQUFJLEtBQUMsS0FBSyxLQUFDOztpQkFFekI7aUJBQUs7Z0JBRUQsS0FBQyxLQUFLLFNBQVMsTUFBTTt1QkFDbkI7O2lCQUVOO29CQUVPLEtBQUMsTUFBTSxhQUFhLE1BQU0sS0FBQyxNQUFNLEVBQUUsTUFBTSxHQUFHOztvQkFDM0MsS0FBQyxLQUFLLFNBQVM7MkJBQ2I7OztpQkFFVjsrQkFDYSxLQUFDLE1BQU0sRUFBRTs7b0JBQ2QsS0FBQyxNQUFNOzs7O29CQUVQLEtBQUMsS0FBSyxTQUFTOzt1QkFDakI7Ozs7UUFFVixTQUFTLEtBQUM7UUFFVixxQ0FBVyxJQUFJO1lBRVosV0FBVSxLQUFDOztZQUNWLEtBQUM7WUFDRCxLQUFDLEtBQUssU0FBUyxTQUFTLEtBQUM7bUJBQ3ZCOztlQUVOOzs7cUJBRUo7O1lBRVUsS0FBQyxZQUFZLEtBQUM7Ozs7UUFFcEIsS0FBQyxTQUFTLE1BQUssS0FBQyxhQUFhLEtBQUMsTUFBTSxXQUFXLEtBQUMsTUFBTTtRQUN0RCxLQUFDLFNBQVMsUUFBUSxLQUFDLE1BQU07O2VBSXpCLEtBQUM7OztXQWhKUjs7O2VBa0pNIn0=
