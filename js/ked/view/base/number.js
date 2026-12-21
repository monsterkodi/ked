var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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
        var p, value, _15_22_

        if (_k_.empty(v))
        {
            return `${((_15_22_=this.opt.min) != null ? _15_22_ : 0)}`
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
        if (typeof(v) === 'number' && this.opt.percent && this.current().endsWith('%'))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnVtYmVyLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2Jhc2UvbnVtYmVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDTSxZQUFBOzs7QUFFTCxVQUFEOzt1QkFBUTs7Ozs7Ozs7Ozs7c0JBT0o7O2VBQWdCLEtBQUMsWUFBWSxLQUFDOzs7c0JBRTlCLHlCQUFZOzs7O3NCQUVxQjs7Z0NBQXhCLEtBQUMsSUFBSSx5QkFBTTs7UUFFaEIsSUFBSSxLQUFDLElBQUksV0FBaUIsVUFBTCxNQUFhLEVBQUUsU0FBUztRQUM3QyxpQkFBWTtZQUVUOztZQUNDLGtCQUFjLEVBQUUsSUFBSTs7OzsyQkFFWCxLQUFDLElBQUk7O2dCQUFNLGdCQUFZLEtBQUMsSUFBSSxJQUFJOzsyQkFDaEMsS0FBQyxJQUFJOztnQkFBTSxnQkFBWSxLQUFDLElBQUksSUFBSTs7O2tCQUUxQyxZQUFXLElBQUksTUFBTTs7O3NCQUU1QiwwQkFBYTs7WUFFTixPQUFPLE9BQUssWUFBYSxLQUFDLElBQUksV0FBWSxLQUFDLFVBQVUsU0FBUzs7WUFDN0QsT0FBTzs7UUFFWCxJQUFJLEtBQUMsV0FBVztZQUVELE1BQUssS0FBQzs7WUFBckIsS0FBQyxTQUFTOztlQUNWLEtBQUMsS0FBSyxjQUFjLEtBQUMsVUFBVSxLQUFDOzs7c0JBRXBDOztlQUFhLEtBQUM7OztzQkFFZDs7d0JBQVksS0FBQzs7O3NCQUViLHVCQUFVOzs7O1FBRU4sUUFBUSxLQUFDLFdBQVc7WUFDakIsVUFBUyxLQUFDOztZQUNULEtBQUMsSUFBSTtnQkFDRixLQUFDLFVBQVM7O3VCQUNULEtBQUM7Ozs7O3NCQUViLHNCQUFTOzs7O1lBRUMsS0FBQyxZQUFZLEtBQUM7Ozs7YUFDVixLQUFDLE1BQU0sY0FBYzs7OztRQUUvQjs7b0JBQWEsTUFBTTs7cUJBQ2Y7MkJBQVc7O3FCQUNYOzJCQUFXOztxQkFDWDsyQkFBVTs7cUJBQ1Y7MkJBQVU7Ozs7O3NCQUVGOzs7O1FBRVosT0FBTztZQUNNLE1BQU07O1lBQW5CLE9BQU87O1FBRVAsS0FBQyxZQUFZLEtBQUMsUUFBUSxNQUFJO1FBRTFCLEtBQUMsTUFBTSxjQUFhLE1BQU0sSUFBSSxRQUFRO2dCQUV0QyxPQUFPOzs7V0FsRWQ7OztlQW9FTSJ9
