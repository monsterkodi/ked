var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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
        while (y < lines.length && row < this.cells.rows)
        {
            height = this.state.lineHeight(y)
            if (row + height > 0)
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
        var attrs, bg, bgSpans, block, cells, ch, checkColor, clss, cw, end, fg, fgSpans, fills, gi, gl, glyphs, gr, grid, headerClass, hi, indent, ix2, layout, linel, lo, markup, mid, pads, pr, px, r, ri, rs, runs, selbg, si, span, start, stop, syntax, t, tab, tail, top, view, vx, wrow, x1, x2, _119_68_, _121_68_, _188_80_, _192_47_, _193_41_, _198_45_, _216_74_, _223_39_, _225_33_, _232_37_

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
            var list = _k_.list(colorspans.spansForLine((((_119_68_=this.state.s.colors.fg) != null ? _119_68_ : [])),y))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                span = list[_a_]
                fgSpans.push([span[0],span[1],color.values(span[2])])
            }
            var list1 = _k_.list(colorspans.spansForLine((((_121_68_=this.state.s.colors.bg) != null ? _121_68_ : [])),y))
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
            if (!this.rowFits(pr,scale))
            {
                for (r = _k_.max(0,pr); r < _k_.min(this.cells.rows,pr + scale); r++)
                {
                    this.cells.bg_fill(0,r,-1,r,this.color.empty)
                }
                continue
            }
            tail = [pr,linel]
            si = start
            if (indent > 0 && !grid)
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
                        px = indent + cells[gi] - cells[start] + (((_188_80_=(pads != null ? pads[gi] != null ? pads[gi][0] : undefined : undefined)) != null ? _188_80_ : 0)) - vx
                        if (top >= 0 && px >= 0 && px < this.cells.cols)
                        {
                            clss = classes[gi]
                            clss = (clss != null ? clss : ((_192_47_=(fills != null ? fills[gi] : undefined)) != null ? _192_47_ : 'text'))
                            fg = ((_193_41_=this.textFg) != null ? _193_41_ : syntax.getColor(gi,y,clss))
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
                            ch = ((_198_45_=(glyphs != null ? glyphs[gi] : undefined)) != null ? _198_45_ : syntax.getChar(gi,y,line[gi],clss))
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
                                this.cells.add_scaled(px,top,ch,fg,((selbg != null ? selbg : bg)),rs,y)
                                if ((attrs != null ? attrs[gi] : undefined))
                                {
                                    this.cells.set_attr(px,top,attrs[gi],null)
                                }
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
                px = (indent + cells[si] - cells[start] + (((_216_74_=(pads != null ? pads[si] != null ? pads[si][0] : undefined : undefined)) != null ? _216_74_ : 0))) * scale - vx
                if (px >= this.cells.cols)
                {
                    break
                }
                if (px >= 0 && px + cw * scale <= this.cells.cols)
                {
                    clss = classes[si]
                    clss = (clss != null ? clss : ((_223_39_=(fills != null ? fills[si] : undefined)) != null ? _223_39_ : 'text'))
                    fg = ((_225_33_=this.textFg) != null ? _225_33_ : syntax.getColor(si,y,clss))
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
                    ch = ((_232_37_=(glyphs != null ? glyphs[si] : undefined)) != null ? _232_37_ : syntax.getChar(si,y,line[si],clss))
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
                        this.cells.add_scaled(px,pr,ch,fg,bg,scale,y)
                        if ((attrs != null ? attrs[si] : undefined))
                        {
                            this.cells.set_attr(px,pr,attrs[si],null)
                        }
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

        for (r = row; r < _k_.min(this.cells.rows,row + scale); r++)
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
        var b, c, cbg, ch, cx, fbg, fg, fill, frame, inner, k, left, n, right, vx, x, _292_43_, _293_91_

        frame = this.state.markd.frame()
        k = {top:0,head:1,body:1,delim:2,bottom:3}[tbl.kind]
        ;[left,fill,inner,right] = frame.slice(k * 4, k * 4 + 4)
        b = tbl.table.b
        n = tbl.table.n
        vx = this.state.s.view[0]
        fg = theme.markd['table line']
        fbg = ((_292_43_=theme.markd['table frame']) != null ? _292_43_ : this.color.bg)
        cbg = ((_293_91_={head:theme.markd['table header'],body:theme.markd['table row']}[tbl.kind]) != null ? _293_91_ : fbg)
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
        var bg, bgc, block, cr, cx, highlight, hlc, i, li, r, row, scale, ul, ulc, xe, xs, _340_87_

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
            ;[xs,xe] = this.clipToView(li,highlight[0],_k_.min(highlight[2],(((_340_87_=this.state.s.lines[li]) != null ? _340_87_ : [])).length))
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
        var block, cr, cx, i, li, r, scale, start, xe, xs, _418_37_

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
            xe = (((_418_37_=this.state.s.lines[li]) != null ? _418_37_ : [])).length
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
        var bgSpans, chunk, chunks, custom, fgSpans, ix0, ix1, r, x, _607_66_, _608_66_

        y = (y != null ? y : row + this.state.s.view[1])
        fgSpans = []
        bgSpans = []
        if ((this.state.s.colors != null))
        {
            fgSpans = colorspans.spansForLine((((_607_66_=this.state.s.colors.fg) != null ? _607_66_ : [])),y)
            bgSpans = colorspans.spansForLine((((_608_66_=this.state.s.colors.bg) != null ? _608_66_ : [])),y)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZHJhdy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvZWRpdC9kcmF3LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDVSxVQUFBO0lBQVM7SUFBSzs7T0FDTCxXQUFaOztPQUNZLGNBQUE7O09BQ0EsWUFBWjtPQUFrQixZQUFsQjs7T0FDWSxXQUFQOztPQUNPLFdBQWI7T0FBa0IsaUJBQWxCO09BQTZCLFVBQTdCOztPQUNhLFdBQUE7OztBQUNsQixRQUFEOztxQkFBTTthQU1GLE1BQUksUUFBUSxNQUFLOztRQUFkO1FBQVE7Ozs7Ozs7OzZDQUVELEtBQUMsT0FBTyxLQUFDLEtBQUs7UUFFcEIsS0FBQyxTQUFTLEtBQVksTUFBTSxPQUFPO1FBQ25DLEtBQUMsU0FBUyxRQUFZLE1BQU0sT0FBTztRQUVuQyxLQUFDLFNBQVMsU0FBWSxNQUFNO1FBQzVCLEtBQUMsU0FBUyxZQUFZLE1BQU07UUFDNUIsS0FBQyxTQUFTLFlBQVksTUFBTTtRQUM1QixLQUFDLFNBQVMsT0FBWSxNQUFNLE1BQU07OztvQkFFdEM7Ozs7WUFFVSxLQUFDLFlBQVksS0FBQyxNQUFNLE9BQU87Ozs7UUFLakMsT0FBUyxLQUFDLE1BQU0sRUFBRTtRQUNsQixRQUFTLEtBQUMsTUFBTSxFQUFFO2FBQ3VCLEtBQUM7O1lBQTFDLFFBQVMsS0FBQyxTQUFTLGFBQWE7O1FBRWhDLElBQU0sS0FBSztRQUNYLE9BQU8sS0FBQyxNQUFNLEVBQUU7ZUFFVixJQUFJLE1BQU0sVUFBVyxNQUFNLEtBQUMsTUFBTTs7WUFFcEMsU0FBUyxLQUFDLE1BQU0sV0FBVztnQkFFcUIsTUFBTSxTQUFTOztnQkFBL0QsS0FBQyxTQUFTLE1BQU0sR0FBRyxFQUFFLElBQUksS0FBQyxNQUFNLFVBQVU7O1lBRTFDLE9BQU87WUFDUCxLQUFPOztRQUVYLEtBQUMsaUJBQWlCO1VBRWxCLEtBQUMsZ0JBQUQsS0FBQyxNQUFPO1FBRVIsS0FBQztRQUNELEtBQUM7UUFDRCxLQUFDO1VBRUQsS0FBQyxtQkFBRCxLQUFDLFNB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
