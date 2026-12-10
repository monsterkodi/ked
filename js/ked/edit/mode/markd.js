var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var blank, blankLine, BULLET, BULLETS, DELIM, FRAME, HEADING, LANGS, markd, MINWRAP, parseRow, rowLike, SIZES, strip, wid, width

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import theme from "../../theme/theme.js"

import belt from "../tool/belt.js"
import sue from "../tool/sue.js"

import config from "../../util/config.js"

HEADING = /^punct\sh\d$/
DELIM = /^:?-+:?$/
BULLET = /^li(\d)$/
LANGS = {javascript:'js',coffeescript:'coffee',bash:'sh',shell:'sh',python:'py',markdown:'md'}
SIZES = [9,17,33,65,97,129]
MINWRAP = 8
BULLETS = ['•','◦','▪']
FRAME = '╭─┬╮│ ││─┼╰─┴╯'

markd = (function ()
{
    markd["autoStart"] = true
    function markd (state)
    {
        this.state = state
    
        this.name = 'markd'
        this.revealed = {}
        this.cache = new WeakMap()
        this.tableCache = new WeakMap()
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

    markd.prototype["shape"] = function (li, raw)
    {
        var markup

        markup = (raw ? this.tableMarkup(li,true) : this.markup(li))
        return markup && {hide:markup.hide,pads:markup.pads,grid:markup.grid}
    }

    markd.prototype["markup"] = function (li)
    {
        var attrs, block, cached, classes, diss, glyphs, hide, line, markup, rule, syntax, _92_41_

        syntax = this.state.syntax
        if ((syntax != null ? syntax.ext : undefined) !== 'md')
        {
            return
        }
        this.refresh()
        if (this.tables()[li])
        {
            return this.tableMarkup(li,this.revealed[li])
        }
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
        hide = ((_92_41_=this.heading(line,classes)) != null ? _92_41_ : [])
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
        var fence, gi, li, line, lines, open, rest, _125_35_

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
                open = ((_125_35_=LANGS[rest]) != null ? _125_35_ : rest)
                this.blockInfo[li] = {lang:open,fence:'open',at:gi}
            }
        }
        return this.blockInfo
    }

    markd.prototype["codeBg"] = function (li)
    {
        var block, _135_42_

        if ((this.state.syntax != null ? this.state.syntax.ext : undefined) !== 'md')
        {
            return
        }
        block = this.blocks()[li]
        if (!block)
        {
            return
        }
        return ((_135_42_=theme.markd[`code ${block.lang}`]) != null ? _135_42_ : theme.markd.code)
    }

    markd.prototype["fence"] = function (line, block)
    {
        return (function() { var r = []; for (var i = block.at; i < line.length; i++){ r.push(i); } return r; }).apply(this)
    }

    markd.prototype["tables"] = function ()
    {
        var blocks, cols, li, lines, ranges, ri, table

        lines = this.state.s.lines
        cols = this.state.cells.cols
        ranges = (this.state.wrap != null ? this.state.wrap.ranges : undefined)
        if (this.tableLines === lines && this.tableCols === cols && this.tableWrap === ranges)
        {
            return this.tableInfo
        }
        this.tableLines = lines
        this.tableCols = cols
        this.tableWrap = ranges
        this.tableInfo = []
        blocks = this.blocks()
        li = 0
        while (li < lines.length - 1)
        {
            table = !blocks[li] && !blocks[li + 1] && this.scanTable(lines,li,cols,blocks)
            if (table)
            {
                for (ri = table.y1; ri <= table.y2; ri++)
                {
                    this.tableInfo[ri] = table
                }
                li = table.y2 + 1
            }
            else
            {
                li += 1
            }
        }
        return this.tableInfo
    }

    markd.prototype["scanTable"] = function (lines, li, cols, blocks)
    {
        var a, aligns, b, c, cell, delim, extra, fit, framed, head, headless, i, indent, line, n, r, ri, rows, size, sum, text, total, w, W, wraps, y1, y2

        if (!rowLike(lines[li]))
        {
            return
        }
        head = parseRow(lines[li])
        delim = parseRow(lines[li + 1])
        if (_k_.empty((delim.pipes)) || delim.cells.length !== head.cells.length)
        {
            return
        }
        aligns = []
        var list = _k_.list(delim.cells)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            cell = list[_a_]
            text = kseg.str(lines[li + 1].slice(cell[0],cell[1])).trim()
            if (!DELIM.test(text))
            {
                return
            }
            aligns.push((text.endsWith(':') ? ((text.startsWith(':') ? 'center' : 'right')) : 'left'))
        }
        rows = {}
        y1 = li
        y2 = li + 1
        headless = head.cells.every(function (cell)
        {
            var a, b

            ;[a,b] = strip(lines[li],cell)
            return a === b
        })
        rows[li] = {kind:((headless ? 'none' : 'head')),row:head}
        rows[li + 1] = {kind:((headless ? 'top' : 'delim')),row:delim}
        framed = head.lead && head.trail
        if (framed && !headless && li > 0 && !this.tableInfo[li - 1] && !blocks[li - 1] && blankLine(lines[li - 1]))
        {
            rows[li - 1] = {kind:'top',row:head}
            y1 = li - 1
        }
        ri = li + 2
        while (ri < lines.length && !blocks[ri] && rowLike(lines[ri]))
        {
            rows[ri] = {kind:'body',row:parseRow(lines[ri])}
            y2 = ri
            ri += 1
        }
        if (framed && ri < lines.length && !blocks[ri] && blankLine(lines[ri]))
        {
            rows[ri] = {kind:'bottom',row:head}
            y2 = ri
        }
        n = head.cells.length
        W = Array(n).fill(1)
        for (ri in rows)
        {
            r = rows[ri]
            if (!(_k_.in(r.kind,['head','body'])))
            {
                continue
            }
            line = lines[ri]
            var list1 = _k_.list(r.row.cells)
            for (c = 0; c < list1.length; c++)
            {
                cell = list1[c]
                if (c >= n)
                {
                    break
                }
                ;[a,b] = strip(line,cell)
                W[c] = _k_.max(W[c],width(line,a,b))
            }
        }
        total = 1
        var list2 = _k_.list(W)
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            w = list2[_c_]
            total += w + 3
        }
        indent = head.indent
        size = SIZES.find(function (s)
        {
            return s >= total
        })
        if (!size || size > cols - indent)
        {
            size = total
        }
        wraps = false
        if (total > cols - indent && this.wrapsLines(y1,y2))
        {
            fit = W.slice()
            sum = total
            while (sum > cols - indent)
            {
                c = 0
                var list3 = _k_.list(fit)
                for (i = 0; i < list3.length; i++)
                {
                    w = list3[i]
                    if (w > fit[c])
                    {
                        c = i
                    }
                }
                if (fit[c] <= MINWRAP)
                {
                    break
                }
                fit[c] -= 1
                sum -= 1
            }
            if (sum === cols - indent)
            {
                W = fit
                total = sum
                size = total
                wraps = true
            }
        }
        extra = size - total
        for (c = 0; c < n; c++)
        {
            W[c] += parseInt(extra / n)
            if (c >= n - (extra % n))
            {
                W[c] += 1
            }
        }
        b = [indent]
        for (c = 0; c < n; c++)
        {
            b.push(b[c] + W[c] + 3)
        }
        return {y1:y1,y2:y2,n:n,aligns:aligns,W:W,b:b,rows:rows,lead:head.lead,trail:head.trail,wraps:wraps}
    }

    markd.prototype["wrapsLines"] = function (y1, y2)
    {
        var li

        for (li = y1; li <= y2; li++)
        {
            if (!this.state.isWrapped(li))
            {
                return false
            }
        }
        return true
    }

    markd.prototype["tableMarkup"] = function (li, revealed)
    {
        var cached, diss, key, line, table, _268_20_, _268_72_

        if ((this.state.syntax != null ? this.state.syntax.ext : undefined) !== 'md')
        {
            return
        }
        table = this.tables()[li]
        if (!table)
        {
            return
        }
        line = this.state.s.lines[li]
        diss = this.state.syntax.diss[li]
        key = (revealed ? 'raw' : 'md')
        cached = this.tableCache.get(line)
        if ((cached != null ? cached.table : undefined) !== table || cached.diss !== diss)
        {
            cached = {table:table,diss:diss}
            this.tableCache.set(line,cached)
        }
        cached[key] = ((_268_20_=cached[key]) != null ? _268_20_ : ((_268_72_=this.tableRow(line,li,table.rows[li],table,revealed)) != null ? _268_72_ : false))
        return cached[key] || null
    }

    markd.prototype["tableRow"] = function (line, li, r, table, revealed)
    {
        var a, attrs, b, c, classes, close, free, fv, g0, grid, hid, hide, i, kept, lf, over, overflow, pad, pads, pending, row, ta, tb, tbl, v, x0

        row = r.row
        tbl = {table:table,kind:r.kind,lead:(row.lead || table.lead),trail:(row.trail || table.trail)}
        if (r.kind === 'none')
        {
            if (revealed)
            {
                return null
            }
            return {hide:(function() { var r = []; for (var i = 0; i < line.length; i++){ r.push(i); } return r; }).apply(this)}
        }
        if (_k_.in(r.kind,['top','delim','bottom']))
        {
            if (revealed)
            {
                return null
            }
            return {hide:(function() { var r = []; for (var i = 0; i < line.length; i++){ r.push(i); } return r; }).apply(this),table:tbl}
        }
        hide = []
        attrs = []
        pads = []
        classes = this.state.syntax.getClasses(li)
        if (!revealed)
        {
            this.emphasis(line,classes,hide,attrs)
            this.underline(line,classes,hide,attrs)
        }
        pending = (row.lead ? 0 : 1)
        pad = (revealed ? 0 : 1)
        kept = _k_.min(table.n,row.cells.length)
        grid = []
        over = false
        overflow = false
        for (c = 0; c < kept; c++)
        {
            ;[a,b] = row.cells[c]
            if (!revealed)
            {
                ;[ta,tb] = strip(line,row.cells[c])
                for (i = a; i < ta; i++)
                {
                    hide.push(i)
                }
                for (i = tb; i < b; i++)
                {
                    hide.push(i)
                }
                for (i = ta; i < tb; i++)
                {
                    if (line[i] === '\\' && line[i + 1] === '|')
                    {
                        hide.push(i)
                    }
                }
                a = ta
                b = tb
            }
            hid = new Set(hide)
            v = 0
            fv = -1
            for (i = a; i < b; i++)
            {
                if (hid.has(i))
                {
                    continue
                }
                if (fv < 0)
                {
                    fv = i
                }
                v += wid(line[i])
            }
            free = ((revealed ? table.W[c] + 2 : table.W[c])) - v
            if (free < 0 && revealed)
            {
                return null
            }
            overflow = free < 0 && table.wraps
            if (overflow)
            {
                over = true
            }
            free = _k_.max(0,free)
            lf = ((function ()
            {
                switch (table.aligns[c])
                {
                    case 'right':
                        return free

                    case 'center':
                        return parseInt(free / 2)

                    default:
                        return 0
                }

            }).bind(this))()
            if (c > 0 || row.lead)
            {
                pads[row.bounds[c]] = [pending,pad + lf]
                pending = 0
            }
            else
            {
                pending += pad + lf
            }
            if (fv >= 0 && pending > 0)
            {
                pads[fv] = [pending,0]
                pending = 0
            }
            g0 = (c > 0 ? row.bounds[c] : 0)
            x0 = (c > 0 ? table.b[c] - pads[g0][0] : 0)
            grid.push({g0:g0,x0:x0,ta:a,tb:b,x1:table.b[c] + 2,w:table.W[c]})
            pending += free - lf + pad
        }
        close = row.bounds[kept]
        if (overflow)
        {
            for (i = close; i < line.length; i++)
            {
                hide.push(i)
            }
        }
        else if (kept < row.cells.length || row.trail)
        {
            pads[close] = [pending,0]
            if (!revealed)
            {
                for (i = close + 1; i < line.length; i++)
                {
                    hide.push(i)
                }
            }
        }
        hide = Array.from(new Set(hide)).sort(function (a, b)
        {
            return a - b
        })
        grid = (over ? grid : undefined)
        return {hide:hide,attrs:attrs,pads:pads,fills:this.fill(classes,attrs),table:tbl,grid:grid}
    }

    markd.prototype["frame"] = function ()
    {
        var chars

        chars = Array.from(config.data && config.get('markd.frame') || FRAME)
        if (chars.length !== 16)
        {
            chars = Array.from(FRAME)
        }
        return chars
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
        var gi, glyphs, m, words, _393_33_

        glyphs = []
        gi = 0
        while (gi < line.length && blank(line[gi]))
        {
            gi += 1
        }
        while (gi < line.length)
        {
            words = (((_393_33_=classes[gi]) != null ? _393_33_ : '')).split(' ')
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
            var words, _414_33_

            if (!(_k_.in(line[gi],['*','_','`','~'])))
            {
                return false
            }
            words = (((_414_33_=classes[gi]) != null ? _414_33_ : '')).split(' ')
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
        var fills, gi, _462_42_

        fills = []
        for (gi = 0; gi < attrs.length; gi++)
        {
            if (attrs[gi] && !classes[gi] && gi > 0)
            {
                fills[gi] = ((_462_42_=classes[gi - 1]) != null ? _462_42_ : fills[gi - 1])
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

blankLine = function (line)
{
    var ch

    var list = _k_.list(line)
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        ch = list[_a_]
        if (!blank(ch))
        {
            return false
        }
    }
    return true
}

wid = function (ch)
{
    var w

    w = kseg.segWidth(ch)
    return (w >= 1 ? w : 1)
}

width = function (line, a, b)
{
    var i, w

    w = 0
    for (i = a; i < b; i++)
    {
        w += wid(line[i])
    }
    return w
}

strip = function (line, cell)
{
    var a, b

    a = cell[0]
    b = cell[1]
    while (a < b && blank(line[a]))
    {
        a += 1
    }
    while (b > a && blank(line[b - 1]))
    {
        b -= 1
    }
    return [a,b]
}

rowLike = function (line)
{
    var gi

    gi = 0
    while (gi < line.length && blank(line[gi]))
    {
        gi += 1
    }
    return gi < line.length && !(_k_.in(line[gi],['>','#']))
}

parseRow = function (line)
{
    var bounds, cells, e, gi, i, indent, k, lead, pipes, trail

    gi = 0
    while (gi < line.length && blank(line[gi]))
    {
        gi += 1
    }
    indent = gi
    e = line.length
    while (e > indent && blank(line[e - 1]))
    {
        e -= 1
    }
    pipes = []
    for (i = indent; i < e; i++)
    {
        if (line[i] === '|' && (i === 0 || line[i - 1] !== '\\'))
        {
            pipes.push(i)
        }
    }
    lead = pipes.length > 0 && pipes[0] === indent
    trail = pipes.length > 0 && pipes[pipes.length - 1] === e - 1 && !(lead && pipes.length === 1)
    bounds = []
    if (!lead)
    {
        bounds.push(indent - 1)
    }
    bounds = bounds.concat(pipes)
    if (!trail)
    {
        bounds.push(e)
    }
    cells = []
    for (k = 0; k < bounds.length - 1; k++)
    {
        cells.push([bounds[k] + 1,bounds[k + 1]])
    }
    return {indent:indent,pipes:pipes,bounds:bounds,cells:cells,lead:lead,trail:trail}
}
export default markd;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFya2QuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9tYXJrZC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNOztPQUNBLFlBQVQ7O09BQ1MsV0FBWjtPQUFpQixVQUFqQjs7T0FDWSxhQUFSOztBQUVYLFVBQVU7QUFDVixRQUFVO0FBQ1YsU0FBVTtBQUVWLFNBQVUsV0FBVyxLQUFLLGFBQWEsU0FBUyxLQUFLLEtBQUssTUFBTSxLQUFLLE9BQU8sS0FBSyxTQUFTO0FBQzFGLFNBQVcsRUFBRSxHQUFHLEdBQUcsR0FBRyxHQUFHO0FBQ3pCLFVBQVU7QUFDVixXQUFXLElBQUksSUFBSTtBQUNuQixRQUFVOztBQU9ULFNBQUQ7O0lBQ0ksT0FBQyxjQUFXO2FBRVosT0FBSTs7UUFBRDs7UUFFQyxLQUFDLE9BQVc7UUFDWixLQUFDO1FBQ0QsS0FBQyxZQUFpQjtRQUNsQixLQUFDLGlCQUFpQjs7O3FCQUV0Qjs7UUFFSSxLQUFDLE1BQU0sUUFBVztRQUNsQixLQUFDLE1BQU0sV0FBVztlQUNsQixLQUFDLFVBQWlCOzs7cUJBRXRCOztlQUVXLEtBQUMsTUFBTTtlQUNkLEtBQUMsTUFBTSxXQUFXOzs7cUJBRXRCOzs7O1FBRUksSUFBSSxLQUFDLE1BQU07WUFDTixFQUFFLFlBQVcsS0FBQyxXQUFZLEVBQUUsZUFBYyxLQUFDOzs7O1FBRWhELEtBQUMsVUFBYSxFQUFFO1FBQ2hCLEtBQUMsYUFBYSxFQUFFO1FBRWhCOzRCQUNVLEtBQUssaUNBQWlDLEVBQUUsV0FBVyxFQUFFOzs7WUFBM0Q7WUFDQSxTQUFTLE1BQU07O3dCQUVhLEtBQUMsTUFBTSxLQUFLLHNCQUFpQixVQUFhLEtBQUM7O1lBQTNFLEtBQUMsTUFBTSxXQUFXOztlQUNsQixLQUFDLFdBQVc7OztxQkFFaEIsb0JBQU8sSUFBRzs7OztRQUVOLFVBQVMsTUFBTSxLQUFDLFlBQVksR0FBRyxRQUFRLEtBQUMsT0FBTztlQUMvQyxXQUFXLEtBQUssT0FBTyxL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
