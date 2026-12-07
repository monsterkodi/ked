var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var blank, HEADING, markd

import belt from "../tool/belt.js"
import sue from "../tool/sue.js"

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
        return (this.markup(li) != null ? this.markup(li).hide : undefined)
    }

    markd.prototype["markup"] = function (li)
    {
        var attrs, cached, classes, diss, hide, line, markup, syntax, _58_41_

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
            return cached.markup
        }
        classes = syntax.getClasses(li)
        hide = ((_58_41_=this.heading(line,classes)) != null ? _58_41_ : [])
        attrs = []
        this.emphasis(line,classes,hide,attrs)
        hide.sort(function (a, b)
        {
            return a - b
        })
        markup = ((!_k_.empty(hide) || !_k_.empty(attrs)) ? {hide:hide,attrs:attrs} : null)
        this.cache.set(line,{diss:diss,markup:markup})
        return markup
    }

    markd.prototype["heading"] = function (line, classes)
    {
        var gi, s

        gi = 0
        while (gi < line.length && blank(line[gi]))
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
        while (gi < line.length && blank(line[gi]))
        {
            gi += 1
        }
        return (function() { var r = []; for (var i = s; i < gi; i++){ r.push(i); } return r; }).apply(this)
    }

    markd.prototype["emphasis"] = function (line, classes, hide, attrs)
    {
        var gi, isDelim, k, run, s, stack

        isDelim = function (gi)
        {
            var words, _82_33_

            if (!(_k_.in(line[gi],['*','`'])))
            {
                return false
            }
            words = (((_82_33_=classes[gi]) != null ? _82_33_ : '')).split(' ')
            return words[0] === 'punct' && !(_k_.in('triple',words)) && words.some(function (w)
            {
                return _k_.in(w,['bold','italic','code'])
            })
        }
        stack = []
        gi = 0
        while (gi < line.length)
        {
            if (!isDelim(gi))
            {
                gi += 1
                continue
            }
            s = gi
            while (gi < line.length && line[gi] === line[s] && isDelim(gi))
            {
                gi += 1
            }
            run = [s,gi,line[s]]
            if (s > 0 && !blank(line[s - 1]))
            {
                k = stack.length - 1
                while (k >= 0 && !(stack[k][2] === run[2] && stack[k][1] - stack[k][0] === gi - s))
                {
                    k -= 1
                }
                if (k >= 0)
                {
                    this.pair(stack[k],run,hide,attrs)
                    stack.splice(k)
                    continue
                }
            }
            if (gi < line.length && !blank(line[gi]))
            {
                stack.push(run)
            }
        }
    }

    markd.prototype["pair"] = function (open, close, hide, attrs)
    {
        var flag, gi, i

        for (i = open[0]; i < open[1]; i++)
        {
            hide.push(i)
        }
        for (i = close[0]; i < close[1]; i++)
        {
            hide.push(i)
        }
        if (open[2] === '`')
        {
            return
        }
        flag = ['','i','b','bi'][_k_.min(3,open[1] - open[0])]
        for (gi = open[1]; gi < close[0]; gi++)
        {
            attrs[gi] = sue.addFlags(attrs[gi],flag)
        }
    }

    return markd
})()


blank = function (ch)
{
    return _k_.in(ch,[' ','\t'])
}
export default markd;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFya2QuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9tYXJrZC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2MsV0FBUDtPQUFZLFVBQVo7O0FBRVAsVUFBVTs7QUFFVCxTQUFEOzthQUVJLE9BQUk7O1FBQUQ7O1FBRUMsS0FBQyxPQUFXO1FBQ1osS0FBQztRQUNELEtBQUMsWUFBZTs7O3FCQUVwQjs7UUFFSSxLQUFDLE1BQU0sUUFBVztRQUNsQixLQUFDLE1BQU0sV0FBVztlQUNsQixLQUFDLFVBQWlCOzs7cUJBRXRCOztlQUVXLEtBQUMsTUFBTTtlQUNkLEtBQUMsTUFBTSxXQUFXOzs7cUJBRXRCOzs7O1FBRUksSUFBSSxLQUFDLE1BQU07WUFDTixFQUFFLFlBQVcsS0FBQyxXQUFZLEVBQUUsZUFBYyxLQUFDOzs7O1FBRWhELEtBQUMsVUFBYSxFQUFFO1FBQ2hCLEtBQUMsYUFBYSxFQUFFO1FBRWhCOzRCQUNVLEtBQUssaUNBQWlDLEVBQUUsV0FBVyxFQUFFOzs7WUFBM0Q7WUFDQSxTQUFTLE1BQU07O3dCQUVhLEtBQUMsTUFBTSxLQUFLLHNCQUFpQixVQUFhLEtBQUM7O1lBQTNFLEtBQUMsTUFBTSxXQUFXOztlQUNsQixLQUFDLFdBQVc7OztxQkFFaEIscUJBQVE7O2dCQUFNLEtBQUMsT0FBTyxjQUFSLEtBQUMsT0FBTyxJQUFLOzs7cUJBRTNCLHFCQUFROzs7O1FBRUosU0FBUyxLQUFDLE1BQU07YUFDWCxpQkFBQSxPQUFRLHFCQUFPOzs7O1FBRXBCLEtBQUM7WUFDSSxLQUFDLFNBQVM7Ozs7UUFFZixPQUFPLEtBQUMsTUFBTSxFQUFFLE1BQU07UUFDdEIsT0FBTyxPQUFPLEtBQUs7YUFDVixTQUFZOzs7O1FBRXJCLFNBQVMsS0FBQyxNQUFNLElBQUk7YUFDRCxpQkFBQSxPQUFRLHNCQUFROzttQkFBakMsT0FBTzs7UUFFVCxVQUFVLE9BQU8sV0FBVztRQUM1QixpQkFBVSxLQUFDLFFBQVEsS0FBSztRQUN4QjtRQUVBLEtBQUMsU0FBUyxLQUFLLFFBQVEsS0FBSztRQUU1QixLQUFLLGVBQU0sR0FBRTs7bUJBQU0sSUFBSTs7UUFDdkIsc0JBQWdCLG9CQUFjLFdBQVUsS0FBSyxLQUFLLE1BQU0sU0FBUztRQUNqRSxLQUFDLE1BQU0sSUFBSSxNQUFNLEtBQUssS0FBSyxPQUFPO2VBQ2xDOzs7cUJBRUosc0JBQVMsTUFBSzs7OztRQUVWLEtBQUs7ZUFDUyxLQUFLLEtBQUssVUFBVyxNQUFNLEtBQUs7O1lBQTlDLE1BQU07O1FBQ04sSUFBSztlQUNTLEtBQUssS0FBSyxVQUFXLEtBQUssUUFBTyxPQUFRLFFBQVEsS0FBSyxRQUFROztZQUE1RSxNQUFNOztZQUNELE9BQU07Ozs7ZUFDRyxLQUFLLEtBQUssVUFBVyxNQUFNLEtBQUs7O1lBQTlDLE1BQU07O3NEQUNMLE9BQUk7OztxQkFFVCx1QkFBVSxNQUFLLFNBQVEsTUFBSzs7OztRQUV4QixvQkFBVTs7Ozt5QkFDSyxLQUFLLEtBQVksSUFBSTs7dUJBQTlCOztZQUNGLG1CQUFTLFFBQVEseUJBQU0sS0FBSSxNQUFNO21CQUNqQyxNQUFNLE9BQU0sb0JBQVksU0FBZ0IsV0FBVSxNQUFNLGVBQU07OzhCQUFNLEdBQU0sT0FBTyxTQUFTOzs7UUFFOUY7UUFDQSxLQUFRO2VBRUYsS0FBSyxLQUFLOztpQkFFTCxRQUFROztnQkFDWCxNQUFNO2dCQUNOOztZQUVKLElBQUs7bUJBQ1MsS0FBSyxLQUFLLFVBQVcsS0FBSyxRQUFPLEtBQUssTUFBTyxRQUFROztnQkFBbkUsTUFBTTs7WUFDTixPQUFPLEVBQUUsR0FBRyxLQUFLO2dCQUVkLElBQUksTUFBVSxNQUFNLEtBQUssSUFBRTs7Z0JBQzFCLElBQUksTUFBTSxTQUFTO3VCQUNOLEtBQUssT0FBVyxNQUFNLEdBQUcsT0FBTSxJQUFJLE1BQU8sTUFBTSxHQUFHLEtBQUcsTUFBTSxHQUFHLE9BQU0sS0FBRzs7b0JBQXJGLEtBQUs7O29CQUNGLEtBQUs7O29CQUNKLEtBQUMsS0FBSyxNQUFNLEdBQUcsSUFBSSxLQUFLO29CQUN4QixNQUFNLE9BQU87b0JBQ2I7OztnQkFFVSxLQUFLLEtBQUssV0FBZSxNQUFNLEtBQUs7O2dCQUF0RCxNQUFNLEtBQUs7Ozs7O3FCQUVuQixtQkFBTSxNQUFLLE9BQU0sTUFBSzs7OzthQUVkLElBQUssS0FBSyxRQUFLLEtBQUs7O1lBQ3BCLEtBQUssS0FBSzs7YUFDVixJQUFLLE1BQU0sUUFBSyxNQUFNOztZQUN0QixLQUFLLEtBQUs7O1lBRVQsS0FBSyxPQUFNOzs7O1FBRWhCLFFBQVEsR0FBRyxJQUFJLElBQUksY0FBVSxFQUFFLEtBQUssS0FBRyxLQUFLO2FBQ3hDLEtBQU0sS0FBSyxTQUFLLE1BQU07O1lBQ3RCLE1BQU0sTUFBTSxJQUFJLFNBQVMsTUFBTSxJQUFJOzs7O1dBakg5Qzs7OztBQW1IRCxrQkFBUTs7a0JBQU0sSUFBTyxJQUFJOztlQUVsQiJ9
