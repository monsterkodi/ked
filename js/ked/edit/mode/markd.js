var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var blank, blankLine, BULLET, BULLETS, DELIM, FRAME, HEADING, LANGS, markd, parseRow, rowLike, SIZES, strip, wid, width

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
        return markup && {hide:markup.hide,pads:markup.pads}
    }

    markd.prototype["markup"] = function (li)
    {
        var attrs, block, cached, classes, diss, glyphs, hide, line, markup, rule, syntax, _91_41_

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
        hide = ((_91_41_=this.heading(line,classes)) != null ? _91_41_ : [])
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
        var fence, gi, li, line, lines, open, rest, _124_35_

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
                open = ((_124_35_=LANGS[rest]) != null ? _124_35_ : rest)
                this.blockInfo[li] = {lang:open,fence:'open',at:gi}
            }
        }
        return this.blockInfo
    }

    markd.prototype["codeBg"] = function (li)
    {
        var block, _134_42_

        if ((this.state.syntax != null ? this.state.syntax.ext : undefined) !== 'md')
        {
            return
        }
        block = this.blocks()[li]
        if (!block)
        {
            return
        }
        return ((_134_42_=theme.markd[`code ${block.lang}`]) != null ? _134_42_ : theme.markd.code)
    }

    markd.prototype["fence"] = function (line, block)
    {
        return (function() { var r = []; for (var i = block.at; i < line.length; i++){ r.push(i); } return r; }).apply(this)
    }

    markd.prototype["tables"] = function ()
    {
        var blocks, cols, li, lines, ri, table

        lines = this.state.s.lines
        cols = this.state.cells.cols
        if (this.tableLines === lines && this.tableCols === cols)
        {
            return this.tableInfo
        }
        this.tableLines = lines
        this.tableCols = cols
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
        var a, aligns, b, c, cell, delim, extra, framed, head, headless, indent, line, n, r, ri, rows, size, text, total, w, W, y1, y2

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
        return {y1:y1,y2:y2,n:n,aligns:aligns,W:W,b:b,rows:rows,lead:head.lead,trail:head.trail}
    }

    markd.prototype["tableMarkup"] = function (li, revealed)
    {
        var cached, diss, key, line, table, _241_20_, _241_72_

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
        cached[key] = ((_241_20_=cached[key]) != null ? _241_20_ : ((_241_72_=this.tableRow(line,li,table.rows[li],table,revealed)) != null ? _241_72_ : false))
        return cached[key] || null
    }

    markd.prototype["tableRow"] = function (line, li, r, table, revealed)
    {
        var a, attrs, b, c, classes, close, free, fv, hid, hide, i, kept, lf, pad, pads, pending, row, ta, tb, tbl, v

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
            pending += free - lf + pad
        }
        close = row.bounds[kept]
        if (kept < row.cells.length || row.trail)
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
        return {hide:hide,attrs:attrs,pads:pads,fills:this.fill(classes,attrs),table:tbl}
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
        var gi, glyphs, m, words, _353_33_

        glyphs = []
        gi = 0
        while (gi < line.length && blank(line[gi]))
        {
            gi += 1
        }
        while (gi < line.length)
        {
            words = (((_353_33_=classes[gi]) != null ? _353_33_ : '')).split(' ')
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
            var words, _374_33_

            if (!(_k_.in(line[gi],['*','_','`','~'])))
            {
                return false
            }
            words = (((_374_33_=classes[gi]) != null ? _374_33_ : '')).split(' ')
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
        var fills, gi, _422_42_

        fills = []
        for (gi = 0; gi < attrs.length; gi++)
        {
            if (attrs[gi] && !classes[gi] && gi > 0)
            {
                fills[gi] = ((_422_42_=classes[gi - 1]) != null ? _422_42_ : fills[gi - 1])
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFya2QuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9tYXJrZC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNOztPQUNBLFlBQVQ7O09BQ1MsV0FBWjtPQUFpQixVQUFqQjs7T0FDWSxhQUFSOztBQUVYLFVBQVU7QUFDVixRQUFVO0FBQ1YsU0FBVTtBQUVWLFNBQVUsV0FBVyxLQUFLLGFBQWEsU0FBUyxLQUFLLEtBQUssTUFBTSxLQUFLLE9BQU8sS0FBSyxTQUFTO0FBQzFGLFNBQVcsRUFBRSxHQUFHLEdBQUcsR0FBRyxHQUFHO0FBQ3pCLFdBQVcsSUFBSSxJQUFJO0FBQ25CLFFBQVU7O0FBT1QsU0FBRDs7SUFDSSxPQUFDLGNBQVc7YUFFWixPQUFJOztRQUFEOztRQUVDLEtBQUMsT0FBVztRQUNaLEtBQUM7UUFDRCxLQUFDLFlBQWlCO1FBQ2xCLEtBQUMsaUJBQWlCOzs7cUJBRXRCOztRQUVJLEtBQUMsTUFBTSxRQUFXO1FBQ2xCLEtBQUMsTUFBTSxXQUFXO2VBQ2xCLEtBQUMsVUFBaUI7OztxQkFFdEI7O2VBRVcsS0FBQyxNQUFNO2VBQ2QsS0FBQyxNQUFNLFdBQVc7OztxQkFFdEI7Ozs7UUFFSSxJQUFJLEtBQUMsTUFBTTtZQUNOLEVBQUUsWUFBVyxLQUFDLFdBQVksRUFBRSxlQUFjLEtBQUM7Ozs7UUFFaEQsS0FBQyxVQUFhLEVBQUU7UUFDaEIsS0FBQyxhQUFhLEVBQUU7UUFFaEI7NEJBQ1UsS0FBSyxpQ0FBaUMsRUFBRSxXQUFXLEVBQUU7OztZQUEzRDtZQUNBLFNBQVMsTUFBTTs7d0JBRWEsS0FBQyxNQUFNLEtBQUssc0JBQWlCLFVBQWEsS0FBQzs7WUFBM0UsS0FBQyxNQUFNLFdBQVc7O2VBQ2xCLEtBQUMsV0FBVzs7O3FCQUVoQixvQkFBTyxJQUFHOzs7O1FBRU4sVUFBUyxNQUFNLEtBQUMsWUFBWSxHQUFHLFFBQVEsS0FBQyxPQUFPO2VBQy9DLFdBQVcsS0FBSyxPQUFPLEtBQUssS0FBSyxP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
