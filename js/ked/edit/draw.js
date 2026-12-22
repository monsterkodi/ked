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
                        if (top + rs > 0 && top < this.cells.rows && px >= 0 && px + cells[gi + 1] - cells[gi] <= this.cells.cols)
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
