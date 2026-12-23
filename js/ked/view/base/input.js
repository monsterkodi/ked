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
        this["enableMouse"] = this["enableMouse"].bind(this)
        input.__super__.constructor.call(this,this.screen,this.name,['brckts','replex','unype'])
        this.drawUnfocusedCursors = true
        this.setColor('selection_line',this.color.selection)
        this.setColor('bg',theme.quicky.bg)
        this.setColor('bg_blur',theme.quicky.bg)
        this.setColor('bg_focus',theme.editor.bg)
    }

    input.prototype["enableMouse"] = function ()
    {
        this.feats.mouse = true
        return this.pointerType = 'text'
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
        var free, items, w, _52_14_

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
        this.info = ((_52_14_=this.info) != null ? _52_14_ : new bubbles(this.screen,`${this.name}_info`))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5wdXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvYmFzZS9pbnB1dC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNOztPQUNBLFlBQVQ7O09BQ1MsYUFBVDs7T0FDUyxjQUFSOztPQUNRLGNBQUE7OztBQUNsQixTQUFEOztzQkFBTzthQWFILE9BQUksUUFBUSxNQUFNOztRQUFmO1FBQVE7UUFBTTs7Ozs7Ozs7Ozs7Ozs7OzhDQUVQLEtBQUMsT0FBTyxLQUFDLE1BQU0sU0FBUyxTQUFTO1FBRXZDLEtBQUMsdUJBQXVCO1FBRXhCLEtBQUMsU0FBUyxpQkFBa0IsS0FBQyxNQUFNO1FBQ25DLEtBQUMsU0FBUyxLQUFrQixNQUFNLE9BQU87UUFDekMsS0FBQyxTQUFTLFVBQWtCLE1BQU0sT0FBTztRQUN6QyxLQUFDLFNBQVMsV0FBa0IsTUFBTSxPQUFPOzs7cUJBRTdDOztRQUVJLEtBQUMsTUFBTSxRQUFRO2VBQ2YsS0FBQyxjQUFjOzs7cUJBRW5COztZQUVPLEtBQUMsd0JBQXdCLEtBQUM7Ozs7OztxQkFHakMsc0JBQVM7O2VBQVMsS0FBQyxhQUFZLGdCQUFBOzs7cUJBRS9COzs7O1FBRUksUUFBUSxLQUFDO3NCQUNHOzs7O1FBRVosT0FBUSxLQUFDLE1BQU0sT0FBTyxLQUFLLE1BQU0sS0FBQyxhQUFhO2VBQ3RCLE1BQU0sVUFBVyxRQUFRLE1BQU0sU0FBUzs7WUFBakUsUUFBUSxZQUFNOztzQkFDRjs7OztRQUVaLEtBQUMsaUJBQUQsS0FBQyw4QkFBWSxRQUFRLEtBQUMsVUFBVSxLQUFDO1FBQ2pDLEtBQUMsS0FBSyxhQUFhO1FBRW5CLElBQUksUUFBUSxNQUFNO1FBQ2xCLEtBQUMsS0FBSyxPQUFPLEtBQUMsTUFBTSxJQUFFLEtBQUMsTUFBTSxPQUFLLEVBQUUsS0FBQyxNQUFNLEVBQUUsRUFBRTtRQUMvQyxLQUFDLEtBQUssU0FBUyxRQUFRLEtBQUMsTUFBTTtRQUM5QixLQUFDLEtBQUssSUFBSTtlQUNWLEtBQUMsS0FBSzs7O3FCQUVWLDJCQUFjOztRQUVWLEtBQUMsS0FBSyxTQUFTO3NEQUNUOzs7cUJBRVY7O2VBQWEsS0FBSyxJQUFJLEtBQUMsTUFBTSxFQUFFLE1BQU07OztxQkFFckMsa0JBQUs7O2VBRUQsS0FBQyxNQUFNLFdBQVc7OztxQkFFdEIsdUJBQVU7O1lBRUEsS0FBQyxNQUFNLEVBQUUsTUFBTSxXQUFVLEtBQU0sS0FBQyxjQUFhOzs7O2VBRW5ELEtBQUMsSUFBSTs7O3FCQUVUOztRQUVJLEtBQUMsTUFBTSxXQUFXO2VBQ2xCLEtBQUMsTUFBTSxZQUFZOzs7cUJBRXZCOzs7O2dCQUlXLEtBQUM7O2lCQUNKO3VCQUFjLEtBQUM7O2lCQUNmO3VCQUFjLEtBQUMsTUFBTSxZQUFZOzs7Ozs7cUJBRXpDOztnQkFFVyxLQUFDOztpQkFDSjt1QkFBYSxLQUFDLE1BQU07Ozs7OztxQkFFNUIsc0JBQVM7OztxQkFFVDs7O3FCQUVBLG9CQUFPLEtBQUk7Ozs7YUFFUSxLQUFDOzttQkFBZDs7Z0JBRUssTUFBTTs7aUJBRVQsS0FBQyxJQUFJO29CQUNFLE9BQU8sUUFBUSxLQUFLLEtBQUMsS0FBSyxLQUFDOztvQkFDMUIsS0FBQyxJQUFJO29CQUNMLEtBQUM7b0JBQ0QsS0FBQyxLQUFLLFNBQVMsU0FBUyxLQUFDOzs7O2lCQUdqQztnQkFFSSxLQUFDLEtBQUssU0FBUyxTQUFTLEtBQUM7dUJBQ3ZCLFFBQVEsSUFBSSxLQUFDLEtBQUssS0FBQzs7aUJBRXpCO2lCQUFLO2dCQUVELEtBQUMsS0FBSyxTQUFTLE1BQU07dUJBQ25COztpQkFFTjtvQkFFTyxLQUFDLE1BQU0sYUFBYSxNQUFNLEtBQUMsTUFBTSxFQUFFLE1BQU0sR0FBRzs7b0JBQzNDLEtBQUMsS0FBSyxTQUFTOzJCQUNiOzs7aUJBRVY7K0JBQ2EsS0FBQyxNQUFNLEVBQUU7O29CQUNkLEtBQUMsTUFBTTs7OztvQkFFUCxLQUFDLEtBQUssU0FBUzs7dUJBQ2pCOzs7O1FBRVYsU0FBUyxLQUFDO1FBRVYscUNBQVcsSUFBSTtZQUVaLFdBQVUsS0FBQzs7WUFDVixLQUFDO1lBQ0QsS0FBQyxLQUFLLFNBQVMsU0FBUyxLQUFDO21CQUN2Qjs7ZUFFTjs7O3FCQUVKOztZQUVVLEtBQUMsWUFBWSxLQUFDOzs7O1FBRXBCLEtBQUMsU0FBUyxNQUFLLEtBQUMsYUFBYSxLQUFDLE1BQU0sV0FBVyxLQUFDLE1BQU07UUFDdEQsS0FBQyxTQUFTLFFBQVEsS0FBQyxNQUFNOztlQUl6QixLQUFDOzs7V0FySlI7OztlQXVKTSJ9
