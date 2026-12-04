var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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
    
        this["onWheel"] = this["onWheel"].bind(this)
        this["onBlur"] = this["onBlur"].bind(this)
        this["grabFocus"] = this["grabFocus"].bind(this)
        this["setValue"] = this["setValue"].bind(this)
        this["changeValue"] = this["changeValue"].bind(this)
        this["clampValue"] = this["clampValue"].bind(this)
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
        var free, items, w, _43_14_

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
        this.info = ((_43_14_=this.info) != null ? _43_14_ : new bubbles(this.screen,`${this.name}_info`))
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

    input.prototype["clampValue"] = function (v)
    {
        var n, p, s, value, _82_22_

        if (this.opt.scaled && _k_.isStr(v) && v.includes('x'))
        {
            ;[n,s] = v.split('x')
            if (!_k_.empty(n))
            {
                n = this.clampValue(n)
            }
            if (!_k_.empty(s))
            {
                s = `${_k_.clamp(1,7,parseInt(s))}`
            }
            return `${n}x${s}`
        }
        if (_k_.empty(v))
        {
            return `${((_82_22_=this.opt.min) != null ? _82_22_ : 0)}`
        }
        p = this.opt.percent && _k_.isStr(v) && v.endsWith('%')
        value = parseInt(v)
        if (p)
        {
            value = _k_.clamp(0,100,value)
        }
        else
        {
            if (!_k_.empty(this.opt.min))
            {
                value = _k_.max(this.opt.min,value)
            }
            if (!_k_.empty(this.opt.max))
            {
                value = _k_.min(this.opt.max,value)
            }
        }
        return `${value}` + ((p ? '%' : ''))
    }

    input.prototype["changeValue"] = function (v)
    {
        var n, s

        if (!this.opt.number)
        {
            return
        }
        if (typeof(v) === 'number' && this.opt.scaled && this.current().includes('x'))
        {
            ;[n,s] = this.current().split('x')
            v = `${v}${(n.endsWith('%') ? '%' : '')}x${s}`
        }
        else if (typeof(v) === 'number' && this.opt.percent && this.current().endsWith('%'))
        {
            v = `${v}%`
        }
        v = this.clampValue(v)
        if (v !== this.getValue())
        {
            this.setValue(v)
        }
        return this.emit('valueChange',this.current(),this.name)
    }

    input.prototype["getValue"] = function ()
    {
        return this.current()
    }

    input.prototype["int"] = function ()
    {
        var n

        if (this.opt.scaled && this.current().includes('x'))
        {
            n = this.current().split('x')[0]
            return (!_k_.empty((n)) ? parseInt(n) : 1)
        }
        return parseInt(this.current())
    }

    input.prototype["setValue"] = function (v)
    {
        var value

        if (!this.opt.number)
        {
            return
        }
        value = this.clampValue(v)
        if (value !== this.getValue())
        {
            this.set(value)
            if (this.int() === 0)
            {
                return this.selectAll()
            }
        }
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
    {
        var dir, step

        if (!this.opt.number)
        {
            return
        }
        if (this.hidden() || this.collapsed())
        {
            return
        }
        if (!this.cells.isInsideEvent(event))
        {
            return
        }
        dir = ((function ()
        {
            switch (event.dir)
            {
                case 'up':
                    return 1

                case 'right':
                    return 1

                case 'down':
                    return -1

                case 'left':
                    return -1

            }

        }).bind(this))()
        if (_k_.empty(dir))
        {
            return
        }
        step = 1
        if (event.shift)
        {
            step = 10
        }
        this.changeValue(this.int() + dir * step)
        this.state.moveCursors(((dir > 0 ? 'eol' : 'bol')))
        return {redraw:true}
    }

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
                else
                {
                    this.set('')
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
                if (this.state.mainCursor()[0] >= this.current().length)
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
            if (this.opt.number)
            {
                this.changeValue(this.current())
            }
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5wdXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvYmFzZS9pbnB1dC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNOztPQUNBLFlBQVQ7O09BQ1MsYUFBVDs7T0FDUyxjQUFSOztPQUNRLGNBQUE7OztBQUNsQixTQUFEOztzQkFBTzthQVNILE9BQUksUUFBUSxNQUFNOztRQUFmO1FBQVE7UUFBTTs7Ozs7Ozs7Ozs7Ozs7Ozs4Q0FFUCxLQUFDLE9BQU8sS0FBQyxNQUFNLFNBQVMsU0FBUztRQUV2QyxLQUFDLHVCQUF1QjtRQUV4QixLQUFDLFNBQVMsaUJBQWtCLEtBQUMsTUFBTTtRQUNuQyxLQUFDLFNBQVMsS0FBa0IsTUFBTSxPQUFPO1FBQ3pDLEtBQUMsU0FBUyxVQUFrQixNQUFNLE9BQU87UUFDekMsS0FBQyxTQUFTLFdBQWtCLE1BQU0sT0FBTzs7O3FCQUU3Qzs7WUFFTyxLQUFDLHdCQUF3QixLQUFDOzs7Ozs7cUJBR2pDLHNCQUFTOztlQUFTLEtBQUMsYUFBWSxnQkFBQTs7O3FCQUUvQjs7OztRQUVJLFFBQVEsS0FBQztzQkFDRTs7OztRQUVYLE9BQVEsS0FBQyxNQUFNLE9BQU8sS0FBSyxNQUFNLEtBQUMsYUFBYTtlQUN0QixNQUFNLFVBQVcsUUFBUSxNQUFNLFNBQVM7O1lBQWpFLFFBQVEsWUFBTTs7c0JBQ0g7Ozs7UUFFWCxLQUFDLGlCQUFELEtBQUMsOEJBQVksUUFBUSxLQUFDLFVBQVUsS0FBQztRQUNqQyxLQUFDLEtBQUssYUFBYTtRQUVuQixJQUFJLFFBQVEsTUFBTTtRQUNsQixLQUFDLEtBQUssT0FBTyxLQUFDLE1BQU0sSUFBRSxLQUFDLE1BQU0sT0FBSyxFQUFFLEtBQUMsTUFBTSxFQUFFLEVBQUU7UUFDL0MsS0FBQyxLQUFLLFNBQVMsUUFBUSxLQUFDLE1BQU07UUFDOUIsS0FBQyxLQUFLLElBQUk7ZUFDVixLQUFDLEtBQUs7OztxQkFFViwyQkFBYzs7UUFFVixLQUFDLEtBQUssU0FBUztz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
//# sourceURL=../../../../kode/ked/view/base/input.kode
