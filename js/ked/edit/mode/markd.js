var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var blank, blankLine, BULLET, BULLETS, DELIM, FRAME, HEADING, LANGS, markd, MINWRAP, parseRow, rowLike, SIZES, strip, wid, width

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import theme from "../../theme/theme.js"

import belt from "../tool/belt.js"
import sue from "../tool/sue.js"

import config from "../../util/config.js"
import syntax from "../../util/syntax.js"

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

    markd["visibleText"] = function (text)
    {
        var classes, gi, glyphs, hide, m, out, seg, segl, syn, _41_41_, _49_30_

        segl = kseg(text)
        syn = new syntax('markd')
        syn.setExt('md')
        syn.setSegls([segl])
        classes = syn.getClasses(0)
        m = new markd({})
        hide = ((_41_41_=m.heading(segl,classes)) != null ? _41_41_ : [])
        glyphs = m.glyphs(segl,classes)
        m.emphasis(segl,classes,hide,[])
        m.underline(segl,classes,hide,[])
        out = ''
        var list = _k_.list(segl)
        for (gi = 0; gi < list.length; gi++)
        {
            seg = list[gi]
            if (_k_.in(gi,hide))
            {
                continue
            }
            out += ((_49_30_=glyphs[gi]) != null ? _49_30_ : kseg.str(seg))
        }
        return out
    }

    markd.prototype["start"] = function ()
    {
        return this.attach()
    }

    markd.prototype["attach"] = function ()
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
        if (s.cursors === this.cursors && s.selections === this.selections && this.state.readOnly === this.readOnly)
        {
            return
        }
        this.cursors = s.cursors
        this.selections = s.selections
        this.readOnly = this.state.readOnly
        revealed = {}
        if (!this.state.readOnly)
        {
            var list = _k_.list(belt.lineIndicesForRangesAndPositions(s.selections,s.cursors))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                li = list[_a_]
                revealed[li] = true
            }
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
        var attrs, block, cached, classes, diss, glyphs, hide, line, markup, rule, syntax, _116_41_

        syntax = this.state.syntax
        if ((syntax != null ? syntax.lineExt(li) : undefined) !== 'md')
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
        hide = ((_116_41_=this.heading(line,classes)) != null ? _116_41_ : [])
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
        var fence, gi, li, line, lines, open, rest, _152_35_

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
            if ((this.state.syntax != null ? this.state.syntax.lineExt(li) : undefined) !== 'md')
            {
                open = null
                continue
            }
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
                open = ((_152_35_=LANGS[rest]) != null ? _152_35_ : rest)
                this.blockInfo[li] = {lang:open,fence:'open',at:gi}
            }
        }
        return this.blockInfo
    }

    markd.prototype["codeBg"] = function (li)
    {
        var block, _162_42_

        if ((this.state.syntax != null ? this.state.syntax.lineExt(li) : undefined) !== 'md')
        {
            return
        }
        block = this.blocks()[li]
        if (!block)
        {
            return
        }
        return ((_162_42_=theme.markd[`code ${block.lang}`]) != null ? _162_42_ : theme.markd.code)
    }

    markd.prototype["fence"] = function (line, block)
    {
        return (function() { var r = []; for (var i = block.at; i < line.length; i++){ r.push(i); } return r; }).apply(this)
    }

    markd.prototype["tables"] = function ()
    {
        var blocks, cols, li, lines, md, ranges, ri, table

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
            md = (this.state.syntax != null ? this.state.syntax.lineExt(li) : undefined) === 'md' && this.state.syntax.lineExt(li + 1) === 'md'
            table = md && !blocks[li] && !blocks[li + 1] && this.scanTable(lines,li,cols,blocks)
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
        var cached, diss, key, line, table, _296_20_, _296_72_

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
        cached[key] = ((_296_20_=cached[key]) != null ? _296_20_ : ((_296_72_=this.tableRow(line,li,table.rows[li],table,revealed)) != null ? _296_72_ : false))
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
        var gi, glyphs, m, words, _421_33_

        glyphs = []
        gi = 0
        while (gi < line.length && blank(line[gi]))
        {
            gi += 1
        }
        while (gi < line.length)
        {
            words = (((_421_33_=classes[gi]) != null ? _421_33_ : '')).split(' ')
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
            var words, _442_33_

            if (!(_k_.in(line[gi],['*','_','`','~'])))
            {
                return false
            }
            words = (((_442_33_=classes[gi]) != null ? _442_33_ : '')).split(' ')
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
        var fills, gi, _490_42_

        fills = []
        for (gi = 0; gi < attrs.length; gi++)
        {
            if (attrs[gi] && !classes[gi] && gi > 0)
            {
                fills[gi] = ((_490_42_=classes[gi - 1]) != null ? _490_42_ : fills[gi - 1])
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFya2QuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9tYXJrZC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNOztPQUNBLFlBQVQ7O09BQ1MsV0FBWjtPQUFpQixVQUFqQjs7T0FDWSxhQUFSO09BQWUsYUFBZjs7QUFFWCxVQUFVO0FBQ1YsUUFBVTtBQUNWLFNBQVU7QUFFVixTQUFVLFdBQVcsS0FBSyxhQUFhLFNBQVMsS0FBSyxLQUFLLE1BQU0sS0FBSyxPQUFPLEtBQUssU0FBUztBQUMxRixTQUFXLEVBQUUsR0FBRyxHQUFHLEdBQUcsR0FBRztBQUN6QixVQUFVO0FBQ1YsV0FBVyxJQUFJLElBQUk7QUFDbkIsUUFBVTs7QUFPVCxTQUFEOztJQUNJLE9BQUMsY0FBVzthQUVaLE9BQUk7O1FBQUQ7O1FBRUMsS0FBQyxPQUFXO1FBQ1osS0FBQztRQUNELEtBQUMsWUFBaUI7UUFDbEIsS0FBQyxpQkFBaUI7OztJQUV0QixPQUFDLDBCQUFhOzs7O1FBRVYsT0FBTyxLQUFLO1FBQ1osVUFBVyxPQUFPO1FBQ2xCLElBQUksT0FBTztRQUNYLElBQUksVUFBVTtRQUNkLFVBQVUsSUFBSSxXQUFXO1FBRXpCLFFBQWE7UUFDYixpQkFBUyxFQUFFLFFBQVEsS0FBSztRQUN4QixTQUFTLEVBQUUsT0FBTyxLQUFLO1FBQ3ZCLEVBQUUsU0FBVSxLQUFLLFFBQVE7UUFDekIsRUFBRSxVQUFVLEtBQUssUUFBUTtRQUV6QixNQUFNOzRCQUNRO2FBQU47O1lBQUo7dUJBQ1ksR0FBTTs7Z0JBQWxCOztZQUNBLGlCQUFPLE9BQU8seUJBQU0sS0FBSyxJQUFJOztlQUNqQzs7O3FCQUVKOztlQUFVLEtBQUM7OztxQkFFWDs7UUFFSSxLQUFDLE1BQU0sUUFBVztRQUNsQixLQUFDLE1BQU0sV0FBVztlQUNsQixLQUFDLFVBQWlCOzs7cUJBRXRCOztlQUVXLEtBQUMsTUFBTTtlQUNkLEtBQUMsTUFBTSxXQUFXOzs7cUJBRXRCOzs7O1FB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
