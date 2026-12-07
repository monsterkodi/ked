var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var blank, BULLET, BULLETS, HEADING, LANGS, markd

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import theme from "../../theme/theme.js"

import belt from "../tool/belt.js"
import sue from "../tool/sue.js"

HEADING = /^punct\sh\d$/
LANGS = {javascript:'js',coffeescript:'coffee',bash:'sh',shell:'sh',python:'py',markdown:'md'}
BULLET = /^li(\d)$/
BULLETS = ['•','◦','▪']

markd = (function ()
{
    markd["autoStart"] = true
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
        var attrs, block, cached, classes, diss, glyphs, hide, line, markup, rule, syntax, _76_41_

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
        block = this.blocks()[li]
        cached = this.cache.get(line)
        if ((cached != null ? cached.diss : undefined) === diss && cached.block === block)
        {
            return cached.markup
        }
        classes = syntax.getClasses(li)
        if (block)
        {
            markup = (block.fence ? {hide:this.fence(line,block)} : null)
            this.cache.set(line,{diss:diss,block:block,markup:markup})
            return markup
        }
        if (rule = this.rule(line,classes))
        {
            markup = {rule:rule}
            this.cache.set(line,{diss:diss,markup:markup})
            return markup
        }
        hide = ((_76_41_=this.heading(line,classes)) != null ? _76_41_ : [])
        attrs = []
        glyphs = this.glyphs(line,classes)
        this.emphasis(line,classes,hide,attrs)
        this.underline(line,classes,hide,attrs)
        hide.sort(function (a, b)
        {
            return a - b
        })
        markup = ((!_k_.empty(hide) || !_k_.empty(attrs) || !_k_.empty(glyphs)) ? {hide:hide,attrs:attrs,glyphs:glyphs,fills:this.fill(classes,attrs)} : null)
        this.cache.set(line,{diss:diss,markup:markup})
        return markup
    }

    markd.prototype["blocks"] = function ()
    {
        var fence, gi, li, line, lines, open, rest, _109_35_

        lines = this.state.s.lines
        if (this.blockLines === lines)
        {
            return this.blockInfo
        }
        this.blockLines = lines
        this.blockInfo = []
        open = null
        var list = _k_.list(lines)
        for (li = 0; li < list.length; li++)
        {
            line = list[li]
            gi = 0
            while (gi < line.length && blank(line[gi]))
            {
                gi += 1
            }
            fence = line[gi] === '`' && line[gi + 1] === '`' && line[gi + 2] === '`'
            rest = (fence ? kseg.str(line.slice(gi + 3)).trim() : '')
            if ((open != null))
            {
                if (fence && _k_.empty(rest))
                {
                    this.blockInfo[li] = {lang:open,fence:'close',at:gi}
                    open = null
                }
                else
                {
                    this.blockInfo[li] = {lang:open}
                }
            }
            else if (fence)
            {
                open = ((_109_35_=LANGS[rest]) != null ? _109_35_ : rest)
                this.blockInfo[li] = {lang:open,fence:'open',at:gi}
            }
        }
        return this.blockInfo
    }

    markd.prototype["codeBg"] = function (li)
    {
        var block, _119_42_

        if ((this.state.syntax != null ? this.state.syntax.ext : undefined) !== 'md')
        {
            return
        }
        block = this.blocks()[li]
        if (!block)
        {
            return
        }
        return ((_119_42_=theme.markd[`code ${block.lang}`]) != null ? _119_42_ : theme.markd.code)
    }

    markd.prototype["fence"] = function (line, block)
    {
        return (function() { var r = []; for (var i = block.at; i < line.length; i++){ r.push(i); } return r; }).apply(this)
    }

    markd.prototype["rule"] = function (line, classes)
    {
        var gi

        gi = 0
        while (gi < line.length && blank(line[gi]))
        {
            gi += 1
        }
        if ((classes[gi] != null ? classes[gi].startsWith('punct rule ') : undefined))
        {
            return classes[gi]
        }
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

    markd.prototype["glyphs"] = function (line, classes)
    {
        var gi, glyphs, m, words, _147_33_

        glyphs = []
        gi = 0
        while (gi < line.length && blank(line[gi]))
        {
            gi += 1
        }
        while (gi < line.length)
        {
            words = (((_147_33_=classes[gi]) != null ? _147_33_ : '')).split(' ')
            if (words[0] !== 'punct' || words[2] !== 'marker')
            {
                break
            }
            if (words[1] === 'quote')
            {
                glyphs[gi] = '▎'
            }
            else if (line[gi] === '*' && BULLET.test(words[1]))
            {
                glyphs[gi] = '★'
            }
            else if (m = BULLET.exec(words[1]))
            {
                glyphs[gi] = BULLETS[(parseInt(m[1]) - 1) % BULLETS.length]
            }
            else
            {
                break
            }
            gi += 1
            while (gi < line.length && blank(line[gi]))
            {
                gi += 1
            }
        }
        return glyphs
    }

    markd.prototype["emphasis"] = function (line, classes, hide, attrs)
    {
        var gi, isDelim, k, run, s, stack

        isDelim = function (gi)
        {
            var words, _168_33_

            if (!(_k_.in(line[gi],['*','_','`','~'])))
            {
                return false
            }
            words = (((_168_33_=classes[gi]) != null ? _168_33_ : '')).split(' ')
            return words[0] === 'punct' && !(_k_.in('triple',words)) && words.some(function (w)
            {
                return _k_.in(w,['bold','italic','code','strike'])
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
        var flag, i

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
        flag = (open[2] === '~' ? 's' : ['','i','b','bi'][_k_.min(3,open[1] - open[0])])
        return this.style(open[1],close[0],flag,attrs)
    }

    markd.prototype["style"] = function (x1, x2, flag, attrs)
    {
        var gi

        for (gi = x1; gi < x2; gi++)
        {
            attrs[gi] = sue.addFlags(attrs[gi],flag)
        }
    }

    markd.prototype["fill"] = function (classes, attrs)
    {
        var fills, gi, _216_42_

        fills = []
        for (gi = 0; gi < attrs.length; gi++)
        {
            if (attrs[gi] && !classes[gi] && gi > 0)
            {
                fills[gi] = ((_216_42_=classes[gi - 1]) != null ? _216_42_ : fills[gi - 1])
            }
        }
        return fills
    }

    markd.prototype["underline"] = function (line, classes, hide, attrs)
    {
        var gi, i, o, opens, tag

        tag = function (gi, close)
        {
            var i, p, parts

            parts = (close ? ['<','/','u','>'] : ['<','u','>'])
            var list = _k_.list(parts)
            for (i = 0; i < list.length; i++)
            {
                p = list[i]
                if (line[gi + i] !== p)
                {
                    return false
                }
            }
            return classes[gi + parts.length - 2] === 'keyword'
        }
        opens = []
        for (gi = 0; gi < line.length; gi++)
        {
            if (tag(gi,false))
            {
                opens.push(gi)
            }
            else if (!_k_.empty((opens)) && tag(gi,true))
            {
                o = opens.pop()
                for (i = o; i < o + 3; i++)
                {
                    hide.push(i)
                }
                for (i = gi; i < gi + 4; i++)
                {
                    hide.push(i)
                }
                this.style(o + 3,gi,'u',attrs)
            }
        }
    }

    return markd
})()


blank = function (ch)
{
    return _k_.in(ch,[' ','\t'])
}
export default markd;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFya2QuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9tYXJrZC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNOztPQUNBLFlBQVQ7O09BQ1MsV0FBWjtPQUFpQixVQUFqQjs7QUFFUCxVQUFVO0FBQ1YsU0FBVSxXQUFXLEtBQUssYUFBYSxTQUFTLEtBQUssS0FBSyxNQUFNLEtBQUssT0FBTyxLQUFLLFNBQVM7QUFDMUYsU0FBVTtBQUNWLFdBQVcsSUFBSSxJQUFJOztBQUVsQixTQUFEOztJQUNJLE9BQUMsY0FBVzthQUVaLE9BQUk7O1FBQUQ7O1FBRUMsS0FBQyxPQUFXO1FBQ1osS0FBQztRQUNELEtBQUMsWUFBZTs7O3FCQUVwQjs7UUFFSSxLQUFDLE1BQU0sUUFBVztRQUNsQixLQUFDLE1BQU0sV0FBVztlQUNsQixLQUFDLFVBQWlCOzs7cUJBRXRCOztlQUVXLEtBQUMsTUFBTTtlQUNkLEtBQUMsTUFBTSxXQUFXOzs7cUJBRXRCOzs7O1FBRUksSUFBSSxLQUFDLE1BQU07WUFDTixFQUFFLFlBQVcsS0FBQyxXQUFZLEVBQUUsZUFBYyxLQUFDOzs7O1FBRWhELEtBQUMsVUFBYSxFQUFFO1FBQ2hCLEtBQUMsYUFBYSxFQUFFO1FBRWhCOzRCQUNVLEtBQUssaUNBQWlDLEVBQUUsV0FBVyxFQUFFOzs7WUFBM0Q7WUFDQSxTQUFTLE1BQU07O3dCQUVhLEtBQUMsTUFBTSxLQUFLLHNCQUFpQixVQUFhLEtBQUM7O1lBQTNFLEtBQUMsTUFBTSxXQUFXOztlQUNsQixLQUFDLFdBQVc7OztxQkFFaEIscUJBQVE7O2dCQUFNLEtBQUMsT0FBTyxjQUFSLEtBQUMsT0FBTyxJQUFLOzs7cUJBRTNCLHFCQUFROzs7O1FBRUosU0FBUyxLQUFDLE1BQU07YUFDWCxpQkFBQSxPQUFRLHFCQUFPOzs7O1FBRXBCLEtBQUM7WUFDSSxLQUFDLFNBQVM7Ozs7UUFFZixPQUFPLEtBQUMsTUFBTSxFQUFFLE1BQU07UUFDdEIsT0FBTyxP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
