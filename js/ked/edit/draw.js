var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function () { var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function () { var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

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
            if (belt.isSpanLineRange(this.state.s.lines,rng))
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
        var bg, bgSpans, cells, ch, checkColor, clss, cw, end, fg, fgSpans, gi, headerClass, indent, k, layout, linel, pr, px, r, ri, rs, runs, selbg, si, span, start, stop, syntax, tail, top, view, vx, x1, x2, _113_26_, _114_68_, _116_68_, _161_41_, _183_33_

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
            var list = _k_.list(colorspans.spansForLine((((_114_68_=this.state.s.colors.fg) != null ? _114_68_ : [])),y))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                span = list[_a_]
                fgSpans.push([span[0],span[1],color.values(span[2])])
            }
            var list1 = _k_.list(colorspans.spansForLine((((_116_68_=this.state.s.colors.bg) != null ? _116_68_ : [])),y))
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                span = list1[_b_]
                bgSpans.push([span[0],span[1],color.values(span[2])])
            }
        }
        classes = (classes != null ? classes : syntax.getClasses(y))
        vx = this.state.viewX(y)
        runs = this.state.lineRuns(y)
        layout = this.state.lineLayout(y,line)
        cells = layout.cells
        tail = null
        var list2 = _k_.list(layout.starts)
        for (k = 0; k < list2.length; k++)
        {
            start = list2[k]
            end = this.state.wrapRowEnd(layout,k)
            indent = this.state.wrapRowIndent(layout,k)
            pr = row + k * scale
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
                            fg = ((_161_41_=this.textFg) != null ? _161_41_ : syntax.getColor(gi,y,clss))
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
                    fg = ((_183_33_=this.textFg) != null ? _183_33_ : syntax.getColor(si,y,clss))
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
        var cells, cr, cx, len, r, span, x, x1, x2

        if (_k_.empty(spans))
        {
            return
        }
        cells = this.cellsForLine(y)
        len = cells.length - 1
        var list = _k_.list(spans)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            span = list[_a_]
            for (x = span[0]; x < _k_.min(span[1],len); x++)
            {
                ;[cx,cr] = this.posCell(x,y)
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
        var bg, bgc, cells, cr, cx, highlight, hlc, i, lastIndex, li, r, row, scale, ul, ulc, x, xe, xs, _260_87_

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
            ;[xs,xe] = this.clipToView(li,highlight[0],_k_.min(highlight[2],(((_260_87_=this.state.s.lines[li]) != null ? _260_87_ : [])).length))
            if (xs >= xe)
            {
                continue
            }
            cells = this.cellsForLine(li)
            lastIndex = cells.length - 1
            for (x = xs; x < xe; x++)
            {
                ;[cx,cr] = this.posCell(_k_.min(x,lastIndex),li,cells)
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
            bg = (belt.isSpanLineRange(this.state.s.lines,selection) ? spanbg : linebg)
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
        var block, cells, cr, cx, i, lastIndex, li, r, scale, start, x, xe, xs, _335_37_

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
            for (x = xs; x < xe; x++)
            {
                ;[cx,cr] = this.posCell(_k_.min(x,lastIndex),li,cells)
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
        row = this.posCell(pos[0],pos[1])[1]
        if (runscale > 1 && linescale === 1)
        {
            return [row - (runscale - 1),runscale]
        }
        else
        {
            return [row,linescale]
        }
    }

    draw.prototype["posCell"] = function (x, y, cells)
    {
        var cx, dr

        cells = (cells != null ? cells : this.cellsForLine(y))
        ;[cx,dr] = this.state.lineCell(x,y,cells)
        return [cx - this.state.viewX(y),this.state.rowOfLine(y) + dr]
    }

    draw.prototype["mainCursorColor"] = function ()
    {
        var base, _414_52_

        base = this.color.cursor.main
        if ((this.state.rectree != null))
        {
            base = this.color.cursor.sheet
        }
        return mode.themeColor(this.state,'cursor.main',base)
    }

    draw.prototype["drawCursors"] = function ()
    {
        var bg, cursor, cx, fg, idx, mainCursor, row, s, scale, x, y

        if (this.feats.focusCursor && !this.hasFocus())
        {
            this.cursorIds = {}
            return
        }
        s = this.state.s
        mainCursor = this.state.mainCursor()
        this.cells.screen.t.hideStaleImgs(666)
        fg = this.color.cursor.fg
        bg = mode.themeColor(this.state,'cursor.multi',this.color.cursor.multi)
        if (!this.cells.screen.t.hasFocus)
        {
            bg = color.darken(bg)
        }
        this.cursorIds = {}
        var list = _k_.list(s.cursors)
        for (idx = 0; idx < list.length; idx++)
        {
            cursor = list[idx]
            if (_k_.eql(cursor, mainCursor))
            {
                continue
            }
            if (this.isCursorVisible(cursor))
            {
                ;[row,scale] = this.cursorRowAndScale(cursor)
                cx = this.posCell(cursor[0],cursor[1])[0]
                this.cursorIds[idx] = this.cells.draw_rounded_multi_cursor(cx,row,bg,scale)
            }
        }
        if (this.isCursorVisible(mainCursor))
        {
            fg = this.color.cursor.fg
            bg = this.mainCursorColor()
            if (!this.hasFocus())
            {
                bg = color.darken(bg)
            }
            ;[y,scale] = this.cursorRowAndScale(mainCursor)
            x = this.posCell(mainCursor[0],mainCursor[1])[0]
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
        var list = _k_.list(this.state.s.cursors)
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
        var bgSpans, chunk, chunks, custom, fgSpans, ix0, ix1, r, x, _507_26_, _508_66_, _509_66_

        y = (y != null ? y : row + this.state.s.view[1])
        fgSpans = []
        bgSpans = []
        if ((this.state.s.colors != null))
        {
            fgSpans = colorspans.spansForLine((((_508_66_=this.state.s.colors.fg) != null ? _508_66_ : [])),y)
            bgSpans = colorspans.spansForLine((((_509_66_=this.state.s.colors.bg) != null ? _509_66_ : [])),y)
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
