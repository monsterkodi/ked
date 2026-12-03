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

    input.prototype["selectAll"] = function ()
    {
        this.state.selectLine(0)
        return this.state.moveCursors('eol')
    }

    input.prototype["clampValue"] = function (v)
    {
        var n, p, s, value, _55_22_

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
            return `${((_55_22_=this.opt.min) != null ? _55_22_ : 0)}`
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5wdXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvYmFzZS9pbnB1dC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNOztPQUNBLFlBQVQ7O09BQ1MsYUFBVDs7T0FDUyxjQUFSOzs7QUFDVixTQUFEOztzQkFBTzthQVNILE9BQUksUUFBUSxNQUFNOztRQUFmO1FBQVE7UUFBTTs7Ozs7Ozs7Ozs7Ozs4Q0FFUCxLQUFDLE9BQU8sS0FBQyxNQUFNLFNBQVMsU0FBUztRQUV2QyxLQUFDLHVCQUF1QjtRQUV4QixLQUFDLFNBQVMsaUJBQWtCLEtBQUMsTUFBTTtRQUNuQyxLQUFDLFNBQVMsS0FBa0IsTUFBTSxPQUFPO1FBQ3pDLEtBQUMsU0FBUyxVQUFrQixNQUFNLE9BQU87UUFDekMsS0FBQyxTQUFTLFdBQWtCLE1BQU0sT0FBTzs7O3FCQUU3Qzs7WUFFTyxLQUFDLHdCQUF3QixLQUFDOzs7Ozs7cUJBR2pDLDJCQUFjOztRQUVWLEtBQUMsS0FBSyxTQUFTO3NEQUNUOzs7cUJBRVY7O2VBQWEsS0FBSyxJQUFJLEtBQUMsTUFBTSxFQUFFLE1BQU07OztxQkFFckMsa0JBQUs7O2VBRUQsS0FBQyxNQUFNLFdBQVc7OztxQkFFdEI7O1FBRUksS0FBQyxNQUFNLFdBQVc7ZUFDbEIsS0FBQyxNQUFNLFlBQVk7OztxQkFFdkIseUJBQVk7Ozs7WUFFTCxLQUFDLElBQUksVUFBZ0IsVUFBTCxNQUFhLEVBQUUsU0FBUzs7Y0FDdEMsRUFBRSxLQUFLLEVBQUUsTUFBTTsyQkFDVzs7Z0JBQTNCLElBQUksS0FBQyxXQUFXOzsyQkFDbUI7O2dCQUFuQyxpQkFBYSxFQUFFLFdBQU07O3NCQUNoQixLQUFLOztzQkFFZTs7Z0NBQXhCLEtBQUMsSUFBSSx5QkFBTTs7UUFFaEIsSUFBSSxLQUFDLElBQUksV0FBaUIsVUFBTCxNQUFhLEVBQUUsU0FBUztRQUM3QyxpQkFBWTtZQUVUOztZQUNDLGtCQUFjLEVBQUUsSUFBSTs7OzsyQkFFWCxLQUFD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
//# sourceURL=../../../../kode/ked/view/base/input.kode
