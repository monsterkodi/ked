var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var HEADING, markd

import belt from "../tool/belt.js"

HEADING = /^punct\sh\d$/

markd = (function ()
{
    function markd (state)
    {
        this.state = state
    
        this.name = 'markd'
        this.revealed = {}
        this.cache = new WeakMap()
    }

    markd.prototype["start"] = function ()
    {
        this.state.markd = this
        this.state.rowCache = null
        return this.cursors = null
    }

    markd.prototype["stop"] = function ()
    {
        delete this.state.markd
        return this.state.rowCache = null
    }

    markd.prototype["refresh"] = function ()
    {
        var li, revealed, s

        s = this.state.s
        if (s.cursors === this.cursors && s.selections === this.selections)
        {
            return
        }
        this.cursors = s.cursors
        this.selections = s.selections
        revealed = {}
        var list = _k_.list(belt.lineIndicesForRangesAndPositions(s.selections,s.cursors))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            li = list[_a_]
            revealed[li] = true
        }
        if (!_k_.empty((this.state.wrap.ranges)) && !(_k_.eql(revealed, this.revealed)))
        {
            this.state.rowCache = null
        }
        return this.revealed = revealed
    }

    markd.prototype["hidden"] = function (li)
    {
        var cached, diss, hide, line, syntax

        syntax = this.state.syntax
        if ((syntax != null ? syntax.ext : undefined) !== 'md')
        {
            return
        }
        this.refresh()
        if (this.revealed[li])
        {
            return
        }
        line = this.state.s.lines[li]
        diss = syntax.diss[li]
        if (!line || !diss)
        {
            return
        }
        cached = this.cache.get(line)
        if ((cached != null ? cached.diss : undefined) === diss)
        {
            return cached.hide
        }
        hide = this.heading(line,syntax.getClasses(li))
        if (_k_.empty(hide))
        {
            hide = null
        }
        this.cache.set(line,{diss:diss,hide:hide})
        return hide
    }

    markd.prototype["heading"] = function (line, classes)
    {
        var gi, s

        gi = 0
        while (gi < line.length && _k_.in(line[gi],[' ','\t']))
        {
            gi += 1
        }
        s = gi
        while (gi < line.length && line[gi] === '#' && HEADING.test(classes[gi]))
        {
            gi += 1
        }
        if (gi === s)
        {
            return
        }
        while (gi < line.length && _k_.in(line[gi],[' ','\t']))
        {
            gi += 1
        }
        return (function() { var r = []; for (var i = s; i < gi; i++){ r.push(i); } return r; }).apply(this)
    }

    return markd
})()

export default markd;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFya2QuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9tYXJrZC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2MsV0FBUDs7QUFFUCxVQUFVOztBQUVULFNBQUQ7O2FBRUksT0FBSTs7UUFBRDs7UUFFQyxLQUFDLE9BQVc7UUFDWixLQUFDO1FBQ0QsS0FBQyxZQUFlOzs7cUJBRXBCOztRQUVJLEtBQUMsTUFBTSxRQUFXO1FBQ2xCLEtBQUMsTUFBTSxXQUFXO2VBQ2xCLEtBQUMsVUFBaUI7OztxQkFFdEI7O2VBRVcsS0FBQyxNQUFNO2VBQ2QsS0FBQyxNQUFNLFdBQVc7OztxQkFFdEI7Ozs7UUFFSSxJQUFJLEtBQUMsTUFBTTtZQUNOLEVBQUUsWUFBVyxLQUFDLFdBQVksRUFBRSxlQUFjLEtBQUM7Ozs7UUFFaEQsS0FBQyxVQUFhLEVBQUU7UUFDaEIsS0FBQyxhQUFhLEVBQUU7UUFFaEI7NEJBQ1UsS0FBSyxpQ0FBaUMsRUFBRSxXQUFXLEVBQUU7OztZQUEzRDtZQUNBLFNBQVMsTUFBTTs7d0JBRWEsS0FBQyxNQUFNLEtBQUssc0JBQWlCLFVBQWEsS0FBQzs7WUFBM0UsS0FBQyxNQUFNLFdBQVc7O2VBQ2xCLEtBQUMsV0FBVzs7O3FCQUVoQixxQkFBUTs7OztRQUVKLFNBQVMsS0FBQyxNQUFNO2FBQ1gsaUJBQUEsT0FBUSxxQkFBTzs7OztRQUVwQixLQUFDO1lBQ0ksS0FBQyxTQUFTOzs7O1FBRWYsT0FBTyxLQUFDLE1BQU0sRUFBRSxNQUFNO1FBQ3RCLE9BQU8sT0FBTyxLQUFLO2FBQ1YsU0FBWTs7OztRQUVyQixTQUFTLEtBQUMsTUFBTSxJQUFJO2FBQ0gsaUJBQUEsT0FBUSxzQkFBUTs7bUJBQS9CLE9BQU87O1FBRVQsT0FBTyxLQUFDLFFBQVEsS0FBSyxPQUFPLFdBQVc7c0JBQ2xCOztZQUFyQixPQUFPOztRQUNQLEtBQUMsTUFBTSxJQUFJLE1BQU0sS0FBSyxLQUFLLEtBQUs7ZUFDaEM7OztxQkFFSixzQkFBUyxNQUFLOzs7O1FBRVYsS0FBSztlQUNTLEtBQUssS0FBSyxpQkFBVyxLQUFLLEtBQVEsSUFBSTs7WUFBcEQsTUFBTTs7UUFDTixJQUFLO2VBQ1MsS0FBSyxLQUFLLFVBQVcsS0FBSyxRQUFPLE9BQVEsUUFBUSxLQUFLLFFBQVE7O1lBQTVFLE1BQU07O1lBQ0QsT0FBTTs7OztlQUNHLEtBQUssS0FBSyxpQkFBVyxLQUFLLEtBQVEsSUFBSTs7WUFBcEQsTUFBTTs7c0RBQ0wsT0FBSTs7O1dBOURaOzs7ZUFnRU0ifQ==
