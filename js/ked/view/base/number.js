var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var number

import input from "./input.js"


number = (function ()
{
    _k_.extend(number, input)
    function number ()
    {
        this["onWheel"] = this["onWheel"].bind(this)
        this["setValue"] = this["setValue"].bind(this)
        this["changeValue"] = this["changeValue"].bind(this)
        this["clampValue"] = this["clampValue"].bind(this)
        this["textChanged"] = this["textChanged"].bind(this)
        return number.__super__.constructor.apply(this, arguments)
    }

    number.prototype["textChanged"] = function ()
    {
        return this.changeValue(this.current())
    }

    number.prototype["clampValue"] = function (v)
    {
        var n, p, s, value, _21_22_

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
            return `${((_21_22_=this.opt.min) != null ? _21_22_ : 0)}`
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

    number.prototype["changeValue"] = function (v)
    {
        var n, s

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

    number.prototype["getValue"] = function ()
    {
        return this.current()
    }

    number.prototype["int"] = function ()
    {
        var n

        if (this.opt.scaled && this.current().includes('x'))
        {
            n = this.current().split('x')[0]
            return (!_k_.empty((n)) ? parseInt(n) : 1)
        }
        return parseInt(this.current())
    }

    number.prototype["setValue"] = function (v)
    {
        var value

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

    number.prototype["onWheel"] = function (event)
    {
        var dir, step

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

    return number
})()

export default number;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnVtYmVyLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2Jhc2UvbnVtYmVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDTSxZQUFBOzs7QUFFTCxVQUFEOzt1QkFBUTs7Ozs7Ozs7Ozs7c0JBT0o7O2VBQWdCLEtBQUMsWUFBWSxLQUFDOzs7c0JBRTlCLHlCQUFZOzs7O1lBRUwsS0FBQyxJQUFJLFVBQWdCLFVBQUwsTUFBYSxFQUFFLFNBQVM7O2NBQ3RDLEVBQUUsS0FBSyxFQUFFLE1BQU07MkJBQ1c7O2dCQUEzQixJQUFJLEtBQUMsV0FBVzs7MkJBQ21COztnQkFBbkMsaUJBQWEsRUFBRSxXQUFNOztzQkFDaEIsS0FBSzs7c0JBRWU7O2dDQUF4QixLQUFDLElBQUkseUJBQU07O1FBRWhCLElBQUksS0FBQyxJQUFJLFdBQWlCLFVBQUwsTUFBYSxFQUFFLFNBQVM7UUFDN0MsaUJBQVk7WUFFVDs7WUFDQyxrQkFBYyxFQUFFLElBQUk7Ozs7MkJBRVgsS0FBQyxJQUFJOztnQkFBTSxnQkFBWSxLQUFDLElBQUksSUFBSTs7MkJBQ2hDLEtBQUMsSUFBSTs7Z0JBQU0sZ0JBQVksS0FBQyxJQUFJLElBQUk7OztrQkFFMUMsWUFBVyxJQUFJLE1BQU07OztzQkFFNUIsMEJBQWE7Ozs7WUFFTixPQUFPLE9BQUssWUFBYSxLQUFDLElBQUksVUFBVyxLQUFDLFVBQVUsU0FBUzs7Y0FDM0QsRUFBRSxLQUFLLEtBQUMsVUFBVSxNQUFNO1lBQ3pCLE9BQU8sS0FBSSxFQUFFLFNBQVMsT0FBTyxNQUFNLE9BQU07O2lCQUNyQyxPQUFPLE9BQUssWUFBYSxLQUFDLElBQUksV0FBWSxLQUFDLFVBQVUsU0FBUzs7WUFDbEUsT0FBTzs7UUFFWCxJQUFJLEtBQUMsV0FBVztZQUVELE1BQUssS0FBQzs7WUFBckIsS0FBQyxTQUFTOztlQUNWLEtBQUMsS0FBSyxjQUFjLEtBQUMsVUFBVSxLQUFDOzs7c0JBRXBDOztlQUFhLEtBQUM7OztzQkFFZDs7OztZQUVPLEtBQUMsSUFBSSxVQUFXLEtBQUMsVUFBVSxTQUFTOztZQUNuQyxJQUFJLEtBQUMsVUFBVSxNQUFNLEtBQUs7Z0NBQ2xCLGVBQVMsS0FBSzs7d0JBRXRCLEtBQUM7OztzQkFFVCx1QkFBVTs7OztRQUVOLFFBQVEsS0FBQyxXQUFXO1lBQ2pCLFVBQVMsS0FBQzs7WUFDVCxLQUFDLElBQUk7Z0JBQ0YsS0FBQyxVQUFTOzt1QkFDVCxLQUFDOzs7OztzQkFFYixzQkFBUzs7OztZQUVDLEtBQUMsWUFBWSxLQUFDOzs7O2FBQ1YsS0FBQyxNQUFNLGNBQWM7Ozs7UUFFL0I7O29CQUFhLE1BQU07O3FCQUNmOzJCQUFXOztxQkFDWDsyQkFBVzs7cUJBQ1g7MkJBQVU7O3FCQUNWOzJCQUFVOzs7OztzQkFFRjs7OztRQUVaLE9BQU87WUFDTSxNQUFNOztZQUFuQixPQUFPOztRQUVQLEtBQUMsWUFBWSxLQUFDLFFBQVEsTUFBSTtRQUUxQixLQUFDLE1BQU0sY0FBYSxNQUFNLElBQUksUUFBUTtnQkFFdEMsT0FBTzs7O1dBakZkOzs7ZUFtRk0ifQ==
