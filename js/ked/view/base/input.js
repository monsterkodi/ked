var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var input

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import theme from "../../theme/theme.js"

import editor from "../../edit/editor.js"

import history from "../../util/history.js"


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
        var n, p, s, value, _61_22_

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
            return `${((_61_22_=this.opt.min) != null ? _61_22_ : 0)}`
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

                default:
                    return
            }

        }).bind(this))()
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
        return input.__super__.draw.call(this)
    }

    return input
})()

export default input;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5wdXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvYmFzZS9pbnB1dC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNOztPQUNBLFlBQVQ7O09BQ1MsYUFBVDs7T0FDUyxjQUFSOzs7QUFDVixTQUFEOztzQkFBTzthQVNILE9BQUksUUFBUSxNQUFNOztRQUFmO1FBQVE7UUFBTTs7Ozs7Ozs7Ozs7Ozs7OENBRVAsS0FBQyxPQUFPLEtBQUMsTUFBTSxTQUFTLFNBQVM7UUFFdkMsS0FBQyx1QkFBdUI7UUFFeEIsS0FBQyxTQUFTLGlCQUFrQixLQUFDLE1BQU07UUFDbkMsS0FBQyxTQUFTLEtBQWtCLE1BQU0sT0FBTztRQUN6QyxLQUFDLFNBQVMsVUFBa0IsTUFBTSxPQUFPO1FBQ3pDLEtBQUMsU0FBUyxXQUFrQixNQUFNLE9BQU87OztxQkFFN0M7O1lBRU8sS0FBQyx3QkFBd0IsS0FBQzs7Ozs7O3FCQUdqQywyQkFBYzs7UUFFVixLQUFDLEtBQUssU0FBUztzREFDVDs7O3FCQUVWOztlQUFhLEtBQUssSUFBSSxLQUFDLE1BQU0sRUFBRSxNQUFNOzs7cUJBRXJDLGtCQUFLOztlQUVELEtBQUMsTUFBTSxXQUFXOzs7cUJBRXRCLHVCQUFVOztZQUVELEtBQUMsTUFBTSxFQUFFLE1BQU0sV0FBVSxLQUFNLEtBQUMsY0FBYTs7OztlQUVsRCxLQUFDLElBQUk7OztxQkFFVDs7UUFFSSxLQUFDLE1BQU0sV0FBVztlQUNsQixLQUFDLE1BQU0sWUFBWTs7O3FCQUV2Qix5QkFBWTs7OztZQUVMLEtBQUMsSUFBSSxVQUFnQixVQUFMLE1BQWEsRUFBRSxTQUFTOztjQUN0QyxFQUFFLEtBQUssRUFBRSxNQUFNOzJCQUNXOztnQkFBM0IsSUFBSSxLQUFDLFdBQVc7OzJCQUNtQjs7Z0JBQW5DLGlCQUFhLEVBQUUsV0FBTTs7c0JBQ2hCLEtBQUs7O3NCQUVlOztnQ0FBeEIsS0FBQyxJQUFJLHlCQUFNOztRQUVoQixJQUFJLEtBQUMsSUFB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
//# sourceURL=../../../../kode/ked/view/base/input.kode
