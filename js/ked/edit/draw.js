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
        var bg, bgSpans, cells, ch, checkColor, clss, cw, end, fg, fgSpans, gi, headerClass, indent, ix2, layout, linel, pr, px, r, ri, rs, runs, selbg, si, span, start, stop, syntax, tail, top, view, vx, wrow, x1, x2, _106_26_, _107_68_, _109_68_, _158_41_, _180_33_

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
                            fg = ((_158_41_=this.textFg) != null ? _158_41_ : syntax.getColor(gi,y,clss))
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
                    fg = ((_180_33_=this.textFg) != null ? _180_33_ : syntax.getColor(si,y,clss))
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
        var bg, bgc, cells, cr, cx, highlight, hlc, i, lastIndex, li, pos, r, row, scale, ul, ulc, x, xe, xs, _259_87_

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
            ;[xs,xe] = this.clipToView(li,highlight[0],_k_.min(highlight[2],(((_259_87_=this.state.s.lines[li]) != null ? _259_87_ : [])).length))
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
        var block, cells, cr, cx, i, lastIndex, li, pos, r, scale, start, x, xe, xs, _335_37_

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
            xe = (((_335_37_=this.state.s.lines[li]) != null ? _335_37_ : [])).length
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
        var base, _428_52_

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
        var bgSpans, chunk, chunks, custom, fgSpans, ix0, ix1, r, x, _522_26_, _523_66_, _524_66_

        y = (y != null ? y : row + this.state.s.view[1])
        fgSpans = []
        bgSpans = []
        if ((this.state.s.colors != null))
        {
            fgSpans = colorspans.spansForLine((((_523_66_=this.state.s.colors.fg) != null ? _523_66_ : [])),y)
            bgSpans = colorspans.spansForLine((((_524_66_=this.state.s.colors.bg) != null ? _524_66_ : [])),y)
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
