var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var draw

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let kstr = kxk.kstr

import prof from "../util/prof.js"

import rounded from "../util/img/rounded.js"

import color from "../theme/color.js"
import theme from "../theme/theme.js"

import view from "../view/base/view.js"

import belt from "./tool/belt.js"
import colorspans from "./tool/colorspans.js"
import sue from "./tool/sue.js"

import mode from "./mode.js"


draw = (function ()
{
    _k_.extend(draw, view)
    function draw (screen, name, features)
    {
        this.screen = screen
        this.name = name
    
        this["isCursorInAnyRect"] = this["isCursorInAnyRect"].bind(this)
        this["showCursorsOutsideRects"] = this["showCursorsOutsideRects"].bind(this)
        this["cellsForLine"] = this["cellsForLine"].bind(this)
        this["runsForLine"] = this["runsForLine"].bind(this)
        this["postDraw"] = this["postDraw"].bind(this)
        this["draw"] = this["draw"].bind(this)
        draw.__super__.constructor.call(this,this.screen,this.name,features)
        this.setColor('bg',theme.editor.bg)
        this.setColor('empty',theme.editor.empty)
        this.setColor('cursor',theme.cursor)
        this.setColor('selection',theme.selection)
        this.setColor('highlight',theme.highlight)
        this.setColor('yank',theme.novim.yank)
    }

    draw.prototype["draw"] = function ()
    {
        var height, lines, row, view, y

        if (this.hidden() || this.cells.rows < 1)
        {
            return
        }
        view = this.state.s.view
        lines = this.state.s.lines
        if ((this.complete != null))
        {
            lines = this.complete.preDrawLines(lines)
        }
        y = view[1]
        row = -this.state.s.scrollOffset
        while (y < lines.length && row < this.cells.rows + 6)
        {
            height = this.state.lineHeight(y)
            if (row + height > 0 && (row < this.cells.rows || !_k_.empty(this.state.lineRuns(y))))
            {
                this.drawLine(lines[y],y,row,this.state.lineScale(y))
            }
            row += height
            y += 1
        }
        this.drawTrailingRows(row)
        ;(this.susan != null ? this.susan.draw() : undefined)
        this.drawHighlights()
        this.drawSelections()
        this.drawYank()
        ;(this.complete != null ? this.complete.drawCompletion() : undefined)
        this.drawCursors()
        ;(this.complete != null ? this.complete.drawPopup() : undefined)
        ;(this.gutter != null ? this.gutter.draw() : undefined)
        ;(this.mapscr != null ? this.mapscr.draw() : undefined)
        ;(this.scroll != null ? this.scroll.draw() : undefined)
        mode.postDraw(this.state)
        this.postDraw()
        this.emit('draw',this.name)
        return draw.__super__.draw.call(this)
    }

    draw.prototype["postDraw"] = function ()
    {}

    draw.prototype["runsForLine"] = function (y)
    {
        return this.state.lineRuns(y)
    }

    draw.prototype["selectionBackgroundFor"] = function (x, y)
    {
        var bg, rng

        if (_k_.empty(this.state.s.selections))
        {
            return
        }
        var list = _k_.list(this.state.s.selections)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rng = list[_a_]
            if (y < rng[1] || y > rng[3])
            {
                continue
            }
            if (y === rng[1] && x < rng[0])
            {
                continue
            }
            if (y === rng[3] && x >= rng[2])
            {
                continue
            }
            bg = this.color.selection.line
            if (this.state.isSpanRange(rng))
            {
                bg = this.color.selection.span
            }
            if (!this.cells.screen.t.hasFocus)
            {
                bg = color.darken(bg)
            }
            return color.values(bg)
        }
    }

    draw.prototype["cellsForLine"] = function (y)
    {
        return this.state.lineCells(y)
    }

    draw.prototype["rowBg"] = function (y)
    {
        return mode.rowBg(this.state,y)
    }

    draw.prototype["bgSpans"] = function (y)
    {
        return mode.bgSpans(this.state,y)
    }

    draw.prototype["drawLine"] = function (line, y, row, scale = 1, classes = null)
    {
        var attrs, bg, bgSpans, block, cells, ch, checkColor, clss, cw, end, fg, fgSpans, fills, gi, gl, glyphs, gr, grid, headerClass, hi, indent, ix2, layout, linel, lo, markup, mid, pads, pr, px, ri, rs, runs, selbg, si, span, start, stop, syntax, t, tab, tail, top, view, vx, wrow, x1, x2, _120_68_, _122_68_, _187_80_, _191_47_, _192_41_, _197_45_, _214_74_, _221_39_, _223_33_, _230_37_

        row = (row != null ? row : this.state.rowOfLine(y))
        scale = (scale != null ? scale : this.state.lineScale(y))
        block = (this.state.markd != null ? this.state.markd.codeBg(y) : undefined)
        block = (block != null ? block : this.rowBg(y))
        bg = (block != null ? block : this.color.bg)
        checkColor = false
        headerClass = null
        syntax = this.state.syntax
        view = this.state.s.view
        fgSpans = []
        bgSpans = []
        if ((this.state.s.colors != null))
        {
            var list = _k_.list(colorspans.spansForLine((((_120_68_=this.state.s.colors.fg) != null ? _120_68_ : [])),y))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                span = list[_a_]
                fgSpans.push([span[0],span[1],color.values(span[2])])
            }
            var list1 = _k_.list(colorspans.spansForLine((((_122_68_=this.state.s.colors.bg) != null ? _122_68_ : [])),y))
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                span = list1[_b_]
                bgSpans.push([span[0],span[1],color.values(span[2])])
            }
        }
        bgSpans = bgSpans.concat(this.bgSpans(y))
        classes = (classes != null ? classes : syntax.getClasses(y))
        vx = this.state.s.view[0]
        runs = this.state.lineRuns(y)
        layout = this.state.lineLayout(y,line)
        cells = layout.cells
        tail = null
        markup = ((line === this.state.s.lines[y]) ? (this.state.markd != null ? this.state.markd.markup(y) : undefined) : null)
        attrs = (markup != null ? markup.attrs : undefined)
        glyphs = (markup != null ? markup.glyphs : undefined)
        fills = (markup != null ? markup.fills : undefined)
        pads = (markup != null ? markup.pads : undefined)
        grid = layout.grid
        if (grid)
        {
            gl = ((markup != null ? markup.table : undefined) ? markup.table.table.b.slice(-1)[0] + 1 - vx : this.cells.cols)
            for (gr = 0; gr < grid.rows; gr++)
            {
                if (this.rowFits(row + gr * scale,scale))
                {
                    this.drawRowBackground(y,row + gr * scale,gl,scale,block)
                }
            }
        }
        var list2 = _k_.list(layout.starts)
        for (wrow = 0; wrow < list2.length; wrow++)
        {
            start = list2[wrow]
            end = this.state.wrapRowEnd(layout,wrow)
            indent = this.state.wrapRowIndent(layout,wrow)
            pr = row + this.state.wrapChunkRow(layout,wrow) * scale
            linel = (indent + cells[end] - cells[start]) * scale - vx
            if (pr + scale <= 0)
            {
                continue
            }
            if (pr >= this.cells.rows && !runs.some((function (run)
                {
                    return pr - run[2] + 1 < this.cells.rows
                }).bind(this)))
            {
                continue
            }
            if ((0 <= pr && pr < this.cells.rows))
            {
                tail = [pr,linel]
            }
            si = start
            if (indent > 0 && !grid && pr < this.cells.rows)
            {
                ix2 = _k_.min(this.cells.cols,indent * scale - vx) - 1
                if (ix2 >= 0)
                {
                    this.cells.fill_rect(_k_.max(0,-vx),_k_.max(0,pr),ix2,pr + scale - 1,' ',null,bg)
                }
            }
            if (vx > 0 && runs.length === 0)
            {
                lo = start
                hi = end
                while (lo < hi)
                {
                    mid = (lo + hi) >> 1
                    ;(indent + cells[mid] - cells[start]) * scale - vx < 0 ? lo = mid + 1 : hi = mid
                }
                si = lo
            }
            ri = 0
            while (ri < runs.length && runs[ri][1] <= start)
            {
                ri += 1
            }
            while (si < end)
            {
                if (ri < runs.length && si >= runs[ri][0])
                {
                    ;[x1,x2,rs] = runs[ri]
                    ri += 1
                    top = pr - (rs - 1)
                    stop = _k_.min(x2,end)
                    for (gi = si; gi < stop; gi++)
                    {
                        if (cells[gi + 1] === cells[gi])
                        {
                            continue
                        }
                        px = indent + cells[gi] - cells[start] + (((_187_80_=(pads != null ? pads[gi] != null ? pads[gi][0] : undefined : undefined)) != null ? _187_80_ : 0)) - vx
                        if (top + rs > 0 && top < this.cells.rows && px >= 0 && px < this.cells.cols)
                        {
                            clss = classes[gi]
                            clss = (clss != null ? clss : ((_191_47_=(fills != null ? fills[gi] : undefined)) != null ? _191_47_ : 'text'))
                            fg = ((_192_41_=this.textFg) != null ? _192_41_ : syntax.getColor(gi,y,clss))
                            var list3 = _k_.list(fgSpans)
                            for (var _d_ = 0; _d_ < list3.length; _d_++)
                            {
                                span = list3[_d_]
                                if ((span[0] <= gi && gi < span[1]))
                                {
                                    fg = span[2]
                                    break
                                }
                            }
                            ch = ((_197_45_=(glyphs != null ? glyphs[gi] : undefined)) != null ? _197_45_ : syntax.getChar(gi,y,line[gi],clss))
                            selbg = this.selectionBackgroundFor(gi,y)
                            if (line[gi] === '\t')
                            {
                                for (t = 0; t < (cells[gi + 1] - cells[gi]) / rs; t++)
                                {
                                    this.cells.add_scaled(px + t * rs,top,' ',fg,((selbg != null ? selbg : bg)),rs,y)
                                }
                            }
                            else
                            {
                                this.cells.add_scaled(px,top,ch,fg,((selbg != null ? selbg : bg)),rs,y,(attrs != null ? attrs[gi] : undefined))
                            }
                        }
                    }
                    si = stop
                    continue
                }
                if (cells[si + 1] === cells[si])
                {
                    si += 1
                    continue
                }
                tab = line[si] === '\t'
                cw = (tab ? cells[si + 1] - cells[si] : _k_.max(1,kseg.segWidth(line[si])))
                px = (indent + cells[si] - cells[start] + (((_214_74_=(pads != null ? pads[si] != null ? pads[si][0] : undefined : undefined)) != null ? _214_74_ : 0))) * scale - vx
                if (px >= this.cells.cols)
                {
                    break
                }
                if (px >= 0 && px + cw * scale <= this.cells.cols)
                {
                    clss = classes[si]
                    clss = (clss != null ? clss : ((_221_39_=(fills != null ? fills[si] : undefined)) != null ? _221_39_ : 'text'))
                    fg = ((_223_33_=this.textFg) != null ? _223_33_ : syntax.getColor(si,y,clss))
                    var list4 = _k_.list(fgSpans)
                    for (var _e_ = 0; _e_ < list4.length; _e_++)
                    {
                        span = list4[_e_]
                        if ((span[0] <= si && si < span[1]))
                        {
                            fg = span[2]
                            break
                        }
                    }
                    ch = ((_230_37_=(glyphs != null ? glyphs[si] : undefined)) != null ? _230_37_ : syntax.getChar(si,y,line[si],clss))
                    if (ch === "#")
                    {
                        checkColor = true
                    }
                    else if (_k_.in(ch,'0█'))
                    {
                        if (clss.endsWith('header'))
                        {
                            headerClass = clss
                        }
                    }
                    if (tab)
                    {
                        for (t = 0; t < cw; t++)
                        {
                            this.cells.add_scaled(px + t * scale,pr,' ',fg,bg,scale,y)
                        }
                    }
                    else
                    {
                        this.cells.add_scaled(px,pr,ch,fg,bg,scale,y,(attrs != null ? attrs[si] : undefined))
                    }
                    if (clss === 'invert_bg')
                    {
                        bg = (block != null ? block : this.color.bg)
                    }
                }
                si += 1
            }
            if (grid)
            {
                continue
            }
            this.drawRowBackground(y,pr,linel,scale,block)
            if (wrow > 0 && this.state.wrapGutter && indent * scale - vx > 0)
            {
                ;(typeof this.drawWrapGutter === "function" ? this.drawWrapGutter(pr,indent * scale - vx,scale) : undefined)
            }
            if ((markup != null ? markup.rule : undefined))
            {
                this.drawRule(y,pr,markup.rule)
            }
            if ((markup != null ? markup.table : undefined))
            {
                this.drawTable(pr,markup.table)
            }
        }
        if (grid && (markup != null ? markup.table : undefined))
        {
            for (gr = 0; gr < grid.rows; gr++)
            {
                if (this.rowFits(row + gr * scale,scale))
                {
                    this.drawTable(row + gr * scale,markup.table)
                }
            }
        }
        if (checkColor && tail)
        {
            this.drawColorPills(line,tail[0],tail[1],scale)
        }
        if (headerClass)
        {
            this.drawAsciiHeader(line,row,headerClass,y,scale)
        }
        return this.drawColorBackgrounds(y,row,bgSpans,scale)
    }

    draw.prototype["drawColorBackgrounds"] = function (y, row, spans, scale = 1)
    {
        var cr, cw, cx, r, span, x1, x2

        if (_k_.empty(spans))
        {
            return
        }
        var list = _k_.list(spans)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            span = list[_a_]
            var list1 = _k_.list(this.screenCells(y,span[0],span[1]))
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                cx = list1[_b_][0]
                cr = list1[_b_][1]
                cw = list1[_b_][2]
                if (!this.rowFits(cr,scale))
                {
                    continue
                }
                x1 = _k_.max(0,cx)
                x2 = _k_.min(this.cells.cols,cx + cw)
                if (x1 >= x2)
                {
                    continue
                }
                for (r = cr; r < cr + scale; r++)
                {
                    this.cells.bg_rect(x1,r,(x2 - 1),r,span[2])
                }
            }
        }
    }

    draw.prototype["drawRowBackground"] = function (y, row, linel, scale = 1, block = null)
    {
        var r

        for (r = _k_.max(0,row); r < _k_.min(this.cells.rows,row + scale); r++)
        {
            if (linel > 0)
            {
                this.cells.bg_rect(0,r,linel,r,((block != null ? block : this.color.bg)))
            }
            this.cells.bg_fill(_k_.max(0,linel),r,-1,r,((block != null ? block : this.color.empty)))
        }
    }

    draw.prototype["drawTable"] = function (row, tbl)
    {
        var b, c, cbg, ch, cx, fbg, fg, fill, frame, inner, k, left, n, right, vx, x, _289_43_, _290_91_

        frame = this.state.markd.frame()
        k = {top:0,head:1,body:1,delim:2,bottom:3}[tbl.kind]
        ;[left,fill,inner,right] = frame.slice(k * 4, k * 4 + 4)
        b = tbl.table.b
        n = tbl.table.n
        vx = this.state.s.view[0]
        fg = theme.markd['table line']
        fbg = ((_289_43_=theme.markd['table frame']) != null ? _289_43_ : this.color.bg)
        cbg = ((_290_91_={head:theme.markd['table header'],body:theme.markd['table row']}[tbl.kind]) != null ? _290_91_ : fbg)
        for (c = 0; c <= n; c++)
        {
            x = b[c] - vx
            ch = (c === 0 ? ((tbl.lead ? left : ' ')) : ((c === n ? ((tbl.trail ? right : ' ')) : inner)))
            this.cells.set_ch_fg(x,row,ch,fg)
            this.cells.set_bg(x,row,fbg)
            if (c === n)
            {
                continue
            }
            for (cx = b[c] + 1; cx < b[c + 1]; cx++)
            {
                if (k !== 1)
                {
                    this.cells.set_ch_fg(cx - vx,row,fill,fg)
                }
                this.cells.set_bg(cx - vx,row,cbg)
            }
        }
    }

    draw.prototype["drawRule"] = function (y, row, clss)
    {
        var fg, x

        fg = this.state.syntax.getColor(0,y,clss)
        for (x = 0; x < this.cells.cols; x++)
        {
            this.cells.set_ch_fg(x,row,'─',fg)
        }
    }

    draw.prototype["rowFits"] = function (row, scale)
    {
        return row >= 0 && row + scale <= this.cells.rows
    }

    draw.prototype["lineFits"] = function (li)
    {
        var row

        row = this.state.rowOfLine(li)
        return row < this.cells.rows && row + this.state.lineHeight(li) > 0
    }

    draw.prototype["drawTrailingRows"] = function (row = 0)
    {
        var r

        for (r = row; r < this.cells.rows; r++)
        {
            this.cells.bg_fill(0,r,-1,r,this.color.empty)
        }
    }

    draw.prototype["drawHighlights"] = function ()
    {
        var bg, bgc, block, cr, cx, highlight, hlc, i, li, r, row, scale, ul, ulc, xe, xs, _337_87_

        bg = this.color.highlight.bg
        ul = this.color.highlight.ul
        if (!this.cells.screen.t.hasFocus)
        {
            bg = color.darken(bg)
        }
        var list = _k_.list(this.state.s.highlights)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            highlight = list[_a_]
            li = highlight[1]
            row = this.state.rowOfLine(li)
            scale = this.state.lineScale(li)
            if (row >= this.cells.rows)
            {
                break
            }
            if (!this.lineFits(li))
            {
                continue
            }
            ;[xs,xe] = this.clipToView(li,highlight[0],_k_.min(highlight[2],(((_337_87_=this.state.s.lines[li]) != null ? _337_87_ : [])).length))
            if (xs >= xe)
            {
                continue
            }
            var list1 = _k_.list(this.screenCells(li,xs,xe))
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                cx = list1[_b_][0]
                cr = list1[_b_][1]
                if (cx < 0)
                {
                    continue
                }
                if (cx + scale > this.cells.cols)
                {
                    continue
                }
                if (!this.rowFits(cr,scale))
                {
                    continue
                }
                block = this.cells.blockAt(cx,cr)
                if ((block != null))
                {
                    if (block[4] !== li)
                    {
                        continue
                    }
                    this.cells.bg_block(block,bg)
                    this.cells.adjustContrastForHighlight(block[0],block[1],bg)
                    this.cells.set_mark(block[0],block[1],'highlight')
                    continue
                }
                hlc = this.cells.get_char(cx,cr)
                switch (hlc)
                {
                    case '{':
                    case '[':
                    case '(':
                    case ')':
                    case ']':
                    case '}':
                        ulc = this.color.highlight.bracket_ul
                        bgc = this.color.highlight.bracket
                        break
                    case "'":
                    case '"':
                        ulc = this.color.highlight.string_ul
                        bgc = this.color.highlight.string
                        break
                    default:
                        ulc = ul
                        bgc = bg
                }

                for (r = cr; r < _k_.min(this.cells.rows,cr + scale); r++)
                {
                    for (i = 0; i < scale; i++)
                    {
                        this.cells.set_bg(cx + i,r,bgc)
                    }
                }
                this.cells.set_char(cx,cr,color.ul_rgb(ulc) + '\x1b[4:1m' + hlc + '\x1b[4:0m')
                this.cells.set_mark(cx,cr,'highlight')
                this.cells.adjustContrastForHighlight(cx,cr,bgc)
            }
        }
    }

    draw.prototype["drawSelections"] = function ()
    {
        var bg, linebg, selection, spanbg

        spanbg = this.color.selection.span
        linebg = this.color.selection.line
        if (!this.cells.screen.t.hasFocus)
        {
            spanbg = color.darken(spanbg)
            linebg = color.darken(linebg)
        }
        var list = _k_.list(this.state.s.selections)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            selection = list[_a_]
            bg = (this.state.isSpanRange(selection) ? spanbg : linebg)
            this.drawRange(selection,bg,'selection')
        }
    }

    draw.prototype["drawYank"] = function ()
    {
        var rng

        if (_k_.empty(this.state.novim.yankFlash))
        {
            return
        }
        var list = _k_.list(this.state.novim.yankFlash)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rng = list[_a_]
            this.drawRange(rng,this.color.yank)
        }
    }

    draw.prototype["drawRange"] = function (rng, bg, mark)
    {
        var block, cr, cx, i, li, r, scale, start, xe, xs, _415_37_

        start = _k_.max(rng[1],this.state.s.view[1])
        if (start > rng[3])
        {
            return
        }
        for (li = start; li <= rng[3]; li++)
        {
            if (this.state.rowOfLine(li) >= this.cells.rows)
            {
                break
            }
            if (!this.lineFits(li))
            {
                continue
            }
            xs = 0
            if (li === rng[1])
            {
                xs = rng[0]
            }
            xe = (((_415_37_=this.state.s.lines[li]) != null ? _415_37_ : [])).length
            if (li === rng[3])
            {
                xe = rng[2]
            }
            ;[xs,xe] = this.clipToView(li,xs,xe)
            if (xs >= xe)
            {
                continue
            }
            scale = this.state.lineScale(li)
            var list = _k_.list(this.screenCells(li,xs,xe))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                cx = list[_a_][0]
                cr = list[_a_][1]
                if (cx < 0)
                {
                    continue
                }
                if (cx + scale > this.cells.cols)
                {
                    continue
                }
                if (!this.rowFits(cr,scale))
                {
                    continue
                }
                block = this.cells.blockAt(cx,cr)
                if ((block != null))
                {
                    if (block[4] !== li)
                    {
                        continue
                    }
                    this.cells.bg_block(block,bg)
                    this.cells.adjustContrastForHighlight(block[0],block[1],bg)
                    if (mark)
                    {
                        this.cells.set_mark(block[0],block[1],mark)
                    }
                    continue
                }
                for (r = cr; r < _k_.min(this.cells.rows,cr + scale); r++)
                {
                    for (i = 0; i < scale; i++)
                    {
                        this.cells.set_bg(cx + i,r,bg)
                        this.cells.adjustContrastForHighlight(cx + i,r,bg)
                    }
                }
                if (mark)
                {
                    this.cells.set_mark(cx,cr,mark)
                }
            }
        }
    }

    draw.prototype["clipToView"] = function (y, xs, xe)
    {
        var rows, scale, vx

        vx = this.state.s.view[0]
        scale = this.state.lineScale(y)
        rows = this.state.lineRows(y)
        return [_k_.max(xs,this.state.posInRow(y,0,parseInt(vx / scale))),_k_.min(xe,this.state.posInRow(y,rows - 1,parseInt((vx + this.cells.cols - 1) / scale)) + 1)]
    }

    draw.prototype["cursorRunScale"] = function (pos)
    {
        var run, x, y

        ;[x,y] = pos
        var list = _k_.list(this.runsForLine(y))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            run = list[_a_]
            if (run[0] <= x && x <= run[1])
            {
                return run[2]
            }
        }
        return 1
    }

    draw.prototype["cursorRowAndScale"] = function (pos)
    {
        var linescale, row, runscale

        linescale = this.state.lineScale(pos[1])
        runscale = this.cursorRunScale(pos)
        row = this.cursorCell(pos)[1]
        if (runscale > 1 && linescale === 1)
        {
            return [row - (runscale - 1),runscale]
        }
        else
        {
            return [row,linescale]
        }
    }

    draw.prototype["posCell"] = function (x, y)
    {
        return this.cursorCell([x,y])
    }

    draw.prototype["screenCells"] = function (y, xs, xe)
    {
        var cells, col, cw, layout, list, row, scale, vx, wrow, x

        scale = this.state.lineScale(y)
        layout = this.state.lineLayout(y)
        cells = layout.cells
        row = this.state.rowOfLine(y)
        vx = this.state.s.view[0]
        list = []
        for (x = _k_.max(0,xs); x < _k_.min(xe,layout.len); x++)
        {
            cw = (cells[x + 1] - cells[x]) * scale
            if (cw === 0)
            {
                continue
            }
            ;[col,wrow] = this.state.wrapCell(layout,x)
            list.push([col * scale - vx,row + wrow * scale,cw])
        }
        return list
    }

    draw.prototype["cursorCell"] = function (c)
    {
        var cx, dr

        if (_k_.isNum(c))
        {
            c = this.state.cursorAt(c)
        }
        ;[cx,dr] = this.state.cursorCell(c)
        return [cx - this.state.s.view[0],this.state.rowOfLine(c[1]) + dr]
    }

    draw.prototype["mainCursorColor"] = function ()
    {
        var base

        base = this.color.cursor.main
        if ((this.state.rectree != null))
        {
            base = this.color.cursor.sheet
        }
        return mode.themeColor(this.state,'cursor.main',base)
    }

    draw.prototype["drawCursors"] = function ()
    {
        var bg, cursor, cursors, cx, fg, idx, mainCursor, row, s, scale, x, y

        if (this.feats.focusCursor && !this.hasFocus())
        {
            this.cursorIds = {}
            return
        }
        s = this.state.s
        cursors = this.state.allCursorsWithOffsets()
        mainCursor = cursors[s.main]
        this.cells.screen.t.hideStaleImgs(666)
        fg = this.color.cursor.fg
        bg = mode.themeColor(this.state,'cursor.multi',this.color.cursor.multi)
        if (!this.cells.screen.t.hasFocus)
        {
            bg = color.darken(bg)
        }
        this.cursorIds = {}
        var list = _k_.list(cursors)
        for (idx = 0; idx < list.length; idx++)
        {
            cursor = list[idx]
            if (idx === s.main)
            {
                continue
            }
            if (this.isCursorVisible(cursor))
            {
                ;[row,scale] = this.cursorRowAndScale(cursor)
                cx = this.cursorCell(cursor)[0]
                this.cursorIds[idx] = this.cells.draw_rounded_multi_cursor(cx,row,bg,scale)
            }
        }
        if ((mainCursor != null) && this.isCursorVisible(mainCursor))
        {
            fg = this.color.cursor.fg
            bg = this.mainCursorColor()
            if (!this.hasFocus())
            {
                bg = color.darken(bg)
            }
            ;[y,scale] = this.cursorRowAndScale(mainCursor)
            x = this.cursorCell(mainCursor)[0]
            if (s.cursors.length <= 1)
            {
                if (this.isCursorInEmpty())
                {
                    bg = color.darken(bg,0.8)
                }
                else if (' ' === this.cells.get_char(x,y))
                {
                    bg = color.darken(bg,0.8)
                }
            }
            if (!this.cells.screen.t.hasFocus)
            {
                bg = color.darken(bg)
            }
            return this.cursorIds[s.main] = this.cells.draw_rounded_cursor(x,y,bg,scale)
        }
    }

    draw.prototype["showCursorsOutsideRects"] = function (rects)
    {
        var cursor, idx, imgId

        rects = rects.map((function (rect)
        {
            return this.cells.rectForScreen(rect)
        }).bind(this))
        var list = _k_.list(this.state.allCursorsWithOffsets())
        for (idx = 0; idx < list.length; idx++)
        {
            cursor = list[idx]
            if (imgId = this.cursorIds[idx])
            {
                if (this.isCursorVisible(cursor) && !this.isCursorInAnyRect(cursor,rects))
                {
                    ked.t.showImg(imgId[0],imgId[1])
                }
            }
        }
    }

    draw.prototype["isCursorInAnyRect"] = function (cursor, rects)
    {
        var rect

        var list = _k_.list(rects)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rect = list[_a_]
            if (this.isCursorInRect(cursor,rect))
            {
                return true
            }
        }
        return false
    }

    draw.prototype["drawColorPills"] = function (line, row, linel, scale = 1)
    {
        var cx, dta, idx, rng, rngs

        if (rngs = kstr.colorRanges(kseg.str(line)))
        {
            cx = _k_.max(0,linel) + 1
            var list = _k_.list(rngs)
            for (idx = 0; idx < list.length; idx++)
            {
                rng = list[idx]
                dta = 4
                if (idx === 0)
                {
                    this.cells.set(cx,row,'',rng.color,this.color.empty)
                    cx += 1
                    dta--
                }
                if (idx === rngs.length - 1)
                {
                    dta--
                }
                this.cells.bg_rect(cx,row,cx + dta,row,rng.color)
                cx += dta
                if (idx === rngs.length - 1)
                {
                    this.cells.set(cx,row,'',rng.color,this.color.empty)
                }
            }
        }
    }

    draw.prototype["drawAsciiHeader"] = function (line, row, clss, y = null, scale = 1)
    {
        var bgSpans, chunk, chunks, custom, fgSpans, ix0, ix1, r, x, _604_66_, _605_66_

        y = (y != null ? y : row + this.state.s.view[1])
        fgSpans = []
        bgSpans = []
        if ((this.state.s.colors != null))
        {
            fgSpans = colorspans.spansForLine((((_604_66_=this.state.s.colors.fg) != null ? _604_66_ : [])),y)
            bgSpans = colorspans.spansForLine((((_605_66_=this.state.s.colors.bg) != null ? _605_66_ : [])),y)
        }
        custom = function (x)
        {
            var span

            var list = _k_.list(fgSpans)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                span = list[_a_]
                if ((span[0] <= x && x < span[1]))
                {
                    return true
                }
            }
            var list1 = _k_.list(bgSpans)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                span = list1[_b_]
                if ((span[0] <= x && x < span[1]))
                {
                    return true
                }
            }
            return false
        }
        chunks = kseg.chunks(line)
        var list = _k_.list(chunks)
        for (var _c_ = 0; _c_ < list.length; _c_++)
        {
            chunk = list[_c_]
            if (!(_k_.in(chunk.segl[0],'0█')))
            {
                continue
            }
            ix0 = chunk.index
            if (!custom(ix0))
            {
                ;[x,r] = this.posCell(ix0,y)
                if (this.rowFits(r,scale))
                {
                    this.cells.set(x,r,'▎',theme.syntax[clss + ' highlight'],theme.syntax[clss])
                }
            }
            if (chunk.segl.length <= 1)
            {
                continue
            }
            ix1 = chunk.index + chunk.segl.length - 1
            if (!custom(ix1))
            {
                ;[x,r] = this.posCell(ix1,y)
                if (this.rowFits(r,scale))
                {
                    this.cells.set(x,r,'▋',theme.syntax[clss],theme.syntax[clss + ' shadow'])
                }
            }
        }
    }

    return draw
})()

export default draw;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZHJhdy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvZWRpdC9kcmF3LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDVSxVQUFBO0lBQVM7SUFBSzs7T0FDTCxXQUFaOztPQUNZLGNBQUE7O09BQ0EsWUFBWjtPQUFrQixZQUFsQjs7T0FDWSxXQUFQOztPQUNPLFdBQWI7T0FBa0IsaUJBQWxCO09BQTZCLFVBQTdCOztPQUNhLFdBQUE7OztBQUNsQixRQUFEOztxQkFBTTthQU1GLE1BQUksUUFBUSxNQUFLOztRQUFkO1FBQVE7Ozs7Ozs7OzZDQUVELEtBQUMsT0FBTyxLQUFDLEtBQUs7UUFFcEIsS0FBQyxTQUFTLEtBQVksTUFBTSxPQUFPO1FBQ25DLEtBQUMsU0FBUyxRQUFZLE1BQU0sT0FBTztRQUVuQyxLQUFDLFNBQVMsU0FBWSxNQUFNO1FBQzVCLEtBQUMsU0FBUyxZQUFZLE1BQU07UUFDNUIsS0FBQyxTQUFTLFlBQVksTUFBTTtRQUM1QixLQUFDLFNBQVMsT0FBWSxNQUFNLE1BQU07OztvQkFFdEM7Ozs7WUFFVSxLQUFDLFlBQVksS0FBQyxNQUFNLE9BQU87Ozs7UUFLakMsT0FBUyxLQUFDLE1BQU0sRUFBRTtRQUNsQixRQUFTLEtBQUMsTUFBTSxFQUFFO2FBQ3VCLEtBQUM7O1lBQTFDLFFBQVMsS0FBQyxTQUFTLGFBQWE7O1FBRWhDLElBQU0sS0FBSztRQUNYLE9BQU8sS0FBQyxNQUFNLEVBQUU7ZUFFVixJQUFJLE1BQU0sVUFBVyxNQUFNLEtBQUMsTUFBTSxPQUFPOztZQUUzQyxTQUFTLEtBQUMsTUFBTSxXQUFXO2dCQUV4QixNQUFNLFNBQVMsTUFBTyxNQUFNLEtBQUMsTUFBTSxtQkFBYyxLQUFDLE1BQU0sU0FBUzs7Z0JBQ2hFLEtBQUMsU0FBUyxNQUFNLEdBQUcsRUFBRSxJQUFJLEtBQUMsTUFBTSxVQUFVOztZQUU5QyxPQUFPO1lBQ1AsS0FBTzs7UUFFWCxLQUFDLGlCQUFpQjtVQUVsQixLQUFDLGdCQUFELEtBQUMsTUFBTztRQUVSLEtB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
