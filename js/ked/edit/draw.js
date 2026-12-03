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
        var height, lines, row, view, y, _32_58_, _48_14_, _54_17_, _56_17_, _58_15_, _59_15_, _60_15_

        if (this.hidden())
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
        this.emit('draw',this.name)
        return draw.__super__.draw.call(this)
    }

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

    draw.prototype["drawLine"] = function (line, y, row, scale = 1, classes = null)
    {
        var bg, bgSpans, cells, ch, checkColor, clss, cw, end, fg, fgSpans, gi, headerClass, hi, indent, ix2, layout, linel, lo, mid, pr, px, r, ri, rs, runs, selbg, si, span, start, stop, syntax, tail, top, view, vx, wrow, x1, x2, _106_26_, _107_68_, _109_68_, _166_41_, _188_33_

        row = (row != null ? row : this.state.rowOfLine(y))
        scale = (scale != null ? scale : this.state.lineScale(y))
        bg = this.color.bg
        checkColor = false
        headerClass = null
        syntax = this.state.syntax
        view = this.state.s.view
        fgSpans = []
        bgSpans = []
        if ((this.state.s.colors != null))
        {
            var list = _k_.list(colorspans.spansForLine((((_107_68_=this.state.s.colors.fg) != null ? _107_68_ : [])),y))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                span = list[_a_]
                fgSpans.push([span[0],span[1],color.values(span[2])])
            }
            var list1 = _k_.list(colorspans.spansForLine((((_109_68_=this.state.s.colors.bg) != null ? _109_68_ : [])),y))
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                span = list1[_b_]
                bgSpans.push([span[0],span[1],color.values(span[2])])
            }
        }
        classes = (classes != null ? classes : syntax.getClasses(y))
        vx = this.state.s.view[0]
        runs = this.state.lineRuns(y)
        layout = this.state.lineLayout(y,line)
        cells = layout.cells
        tail = null
        var list2 = _k_.list(layout.starts)
        for (wrow = 0; wrow < list2.length; wrow++)
        {
            start = list2[wrow]
            end = this.state.wrapRowEnd(layout,wrow)
            indent = this.state.wrapRowIndent(layout,wrow)
            pr = row + wrow * scale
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
            if (indent > 0)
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
                        px = indent + cells[gi] - cells[start] - vx
                        if (top >= 0 && px >= 0 && px < this.cells.cols)
                        {
                            clss = classes[gi]
                            clss = (clss != null ? clss : 'text')
                            fg = ((_166_41_=this.textFg) != null ? _166_41_ : syntax.getColor(gi,y,clss))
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
                            ch = syntax.getChar(gi,y,line[gi],clss)
                            selbg = this.selectionBackgroundFor(gi,y)
                            this.cells.add_scaled(px,top,ch,fg,((selbg != null ? selbg : bg)),rs,y)
                        }
                    }
                    si = stop
                    continue
                }
                cw = _k_.max(1,kseg.segWidth(line[si]))
                px = (indent + cells[si] - cells[start]) * scale - vx
                if (px >= this.cells.cols)
                {
                    break
                }
                if (px >= 0 && px + cw * scale <= this.cells.cols)
                {
                    clss = classes[si]
                    clss = (clss != null ? clss : 'text')
                    fg = ((_188_33_=this.textFg) != null ? _188_33_ : syntax.getColor(si,y,clss))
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
                    ch = syntax.getChar(si,y,line[si],clss)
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
                    this.cells.add_scaled(px,pr,ch,fg,bg,scale,y)
                    if (clss === 'invert_bg')
                    {
                        bg = this.color.bg
                    }
                }
                si += 1
            }
            this.drawRowBackground(y,pr,linel,scale)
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
        var cells, cr, cx, len, pos, r, span, x, x1, x2

        if (_k_.empty(spans))
        {
            return
        }
        cells = this.cellsForLine(y)
        len = cells.length - 1
        pos = this.linePosCell(y)
        var list = _k_.list(spans)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            span = list[_a_]
            for (x = span[0]; x < _k_.min(span[1],len); x++)
            {
                ;[cx,cr] = pos(x)
                if (!this.rowFits(cr,scale))
                {
                    continue
                }
                x1 = _k_.max(0,cx)
                x2 = _k_.min(this.cells.cols,cx + (cells[x + 1] - cells[x]) * scale)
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

    draw.prototype["drawRowBackground"] = function (y, row, linel, scale = 1)
    {
        var r

        for (r = row; r < _k_.min(this.cells.rows,row + scale); r++)
        {
            if (linel > 0)
            {
                this.cells.bg_rect(0,r,linel,r,this.color.bg)
            }
            this.cells.bg_fill(_k_.max(0,linel),r,-1,r,this.color.empty)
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
        var bg, bgc, cells, cr, cx, highlight, hlc, i, lastIndex, li, pos, r, row, scale, ul, ulc, x, xe, xs, _267_87_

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
            ;[xs,xe] = this.clipToView(li,highlight[0],_k_.min(highlight[2],(((_267_87_=this.state.s.lines[li]) != null ? _267_87_ : [])).length))
            if (xs >= xe)
            {
                continue
            }
            cells = this.cellsForLine(li)
            lastIndex = cells.length - 1
            pos = this.linePosCell(li)
            for (x = xs; x < xe; x++)
            {
                ;[cx,cr] = pos(_k_.min(x,lastIndex))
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
                hlc = this.cells.get_char(cx,cr)
                if (this.cells.isScaled(cx,cr))
                {
                    continue
                }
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
        var block, cells, cr, cx, i, lastIndex, li, pos, r, scale, start, x, xe, xs, _343_37_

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
            xe = (((_343_37_=this.state.s.lines[li]) != null ? _343_37_ : [])).length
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
            cells = this.cellsForLine(li)
            lastIndex = cells.length - 1
            pos = this.linePosCell(li)
            for (x = xs; x < xe; x++)
            {
                ;[cx,cr] = pos(_k_.min(x,lastIndex))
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
        return this.linePosCell(y)(x)
    }

    draw.prototype["linePosCell"] = function (y)
    {
        var layout, row, scale, vx

        scale = this.state.lineScale(y)
        layout = this.state.lineLayout(y)
        row = this.state.rowOfLine(y)
        vx = this.state.s.view[0]
        return (function (x)
        {
            var col, wrow

            ;[col,wrow] = this.state.wrapCell(layout,x)
            return [col * scale - vx,row + wrow * scale]
        }).bind(this)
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
        var base, _436_52_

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
        var bgSpans, chunk, chunks, custom, fgSpans, ix0, ix1, r, x, _530_26_, _531_66_, _532_66_

        y = (y != null ? y : row + this.state.s.view[1])
        fgSpans = []
        bgSpans = []
        if ((this.state.s.colors != null))
        {
            fgSpans = colorspans.spansForLine((((_531_66_=this.state.s.colors.fg) != null ? _531_66_ : [])),y)
            bgSpans = colorspans.spansForLine((((_532_66_=this.state.s.colors.bg) != null ? _532_66_ : [])),y)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZHJhdy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvZWRpdC9kcmF3LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDVSxVQUFBO0lBQVM7SUFBSzs7T0FDTCxXQUFaOztPQUNZLGNBQUE7O09BQ0EsWUFBWjtPQUFrQixZQUFsQjs7T0FDWSxXQUFQOztPQUNPLFdBQWI7T0FBa0IsaUJBQWxCO09BQTZCLFVBQTdCOztPQUNhLFdBQUE7OztBQUNsQixRQUFEOztxQkFBTTthQUVGLE1BQUksUUFBUSxNQUFLOztRQUFkO1FBQVE7Ozs7Ozs7NkNBRUQsS0FBQyxPQUFPLEtBQUMsS0FBSztRQUVwQixLQUFDLFNBQVMsS0FBWSxNQUFNLE9BQU87UUFDbkMsS0FBQyxTQUFTLFFBQVksTUFBTSxPQUFPO1FBRW5DLEtBQUMsU0FBUyxTQUFZLE1BQU07UUFDNUIsS0FBQyxTQUFTLFlBQVksTUFBTTtRQUM1QixLQUFDLFNBQVMsWUFBWSxNQUFNO1FBQzVCLEtBQUMsU0FBUyxPQUFZLE1BQU0sTUFBTTs7O29CQUV0Qzs7OztZQUVTLEtBQUM7Ozs7UUFLTixPQUFTLEtBQUMsTUFBTSxFQUFFO1FBQ2xCLFFBQVMsS0FBQyxNQUFNLEVBQUU7YUFDdUIsS0FBQzs7WUFBMUMsUUFBUyxLQUFDLFNBQVMsYUFBYTs7UUFFaEMsSUFBTSxLQUFLO1FBQ1gsT0FBTyxLQUFDLE1BQU0sRUFBRTtlQUVWLElBQUksTUFBTSxVQUFXLE1BQU0sS0FBQyxNQUFNOztZQUVwQyxTQUFTLEtBQUMsTUFBTSxXQUFXO2dCQUVxQixNQUFNLFNBQVM7O2dCQUEvRCxLQUFDLFNBQVMsTUFBTSxHQUFHLEVBQUUsSUFBSSxLQUFDLE1BQU0sVUFBVTs7WUFFMUMsT0FBTztZQUNQLEtBQU87O1FBRVgsS0FBQyxpQkFBaUI7VUFFbEIsS0FBQyxnQkFBRCxLQUFDLE1BQU87UUFFUixLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUM7VUFFRCxLQUFDLG1CQUFELEtBQUMsU0FBVTtRQUNYLEtBQUM7VUFDRCxLQUFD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
//# sourceURL=../../../kode/ked/edit/draw.kode
