var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, min: function () { var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function () { var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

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
        var blankRows, height, lines, r, row, view, y, _32_58_, _55_14_, _61_17_, _63_17_, _65_15_, _66_15_, _67_15_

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
            if (row < 0)
            {
                blankRows = _k_.min(this.cells.rows,(row + height))
                for (r = 0; r < blankRows; r++)
                {
                    this.cells.bg_fill(0,r,-1,r,this.color.empty)
                }
            }
            if (row >= 0)
            {
                if (row + height > this.cells.rows)
                {
                    break
                }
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
        if (!this.cells.screen.t.textSizing)
        {
            return []
        }
        if (this.state.lineScale(y) !== 1)
        {
            return []
        }
        return this.state.scaleRunsForLine(y)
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
        var lines, runs

        lines = this.state.s.lines
        runs = this.runsForLine(y)
        return sue.cellPositionsForLine(lines,y,runs)
    }

    draw.prototype["drawLine"] = function (line, y, row, scale = 1, classes = null)
    {
        var bg, bgSpans, ch, checkColor, ci, clss, cw, fg, fgSpans, gi, headerClass, linel, px, ri, rs, run, runs, selbg, si, span, stop, sw, syntax, top, view, vx, widths, x1, x2, _128_26_, _129_68_, _131_68_, _171_37_, _197_29_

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
            var list = _k_.list(colorspans.spansForLine((((_129_68_=this.state.s.colors.fg) != null ? _129_68_ : [])),y))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                span = list[_a_]
                fgSpans.push([span[0],span[1],color.values(span[2])])
            }
            var list1 = _k_.list(colorspans.spansForLine((((_131_68_=this.state.s.colors.bg) != null ? _131_68_ : [])),y))
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                span = list1[_b_]
                bgSpans.push([span[0],span[1],color.values(span[2])])
            }
        }
        classes = (classes != null ? classes : syntax.getClasses(y))
        vx = this.state.viewX(y)
        runs = []
        if (scale === 1 && this.cells.screen.t.textSizing)
        {
            runs = this.state.scaleRunsForLine(y)
        }
        linel = kseg.width(line) * scale - vx
        var list2 = _k_.list(runs)
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            run = list2[_c_]
            x2 = _k_.min(run[1],line.length)
            linel += kseg.width(line.slice(run[0], typeof x2 === 'number' ? x2 : -1)) * (run[2] - 1)
        }
        si = 0
        sw = 0
        ri = 0
        widths = []
        while (si < line.length)
        {
            if (ri < runs.length && si >= runs[ri][0])
            {
                ;[x1,x2,rs] = runs[ri]
                ri += 1
                top = row - (rs - 1)
                stop = _k_.min(x2,line.length)
                for (gi = si; gi < stop; gi++)
                {
                    cw = kseg.segWidth(line[gi])
                    cw = _k_.max(1,cw)
                    px = sw - view[0]
                    if (top >= 0 && px >= 0 && px < this.cells.cols)
                    {
                        clss = classes[gi]
                        clss = (clss != null ? clss : 'text')
                        fg = ((_171_37_=this.textFg) != null ? _171_37_ : syntax.getColor(gi,y,clss))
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
                    sw += cw * rs
                }
                si = stop
                continue
            }
            cw = kseg.segWidth(line[si])
            cw = _k_.max(1,cw)
            px = sw * scale - vx
            if (px >= this.cells.cols)
            {
                break
            }
            if (px >= 0 && px + cw * scale <= this.cells.cols && this.rowFits(row,scale))
            {
                ci = si
                clss = classes[ci]
                clss = (clss != null ? clss : 'text')
                fg = ((_197_29_=this.textFg) != null ? _197_29_ : syntax.getColor(ci,y,clss))
                var list4 = _k_.list(fgSpans)
                for (var _e_ = 0; _e_ < list4.length; _e_++)
                {
                    span = list4[_e_]
                    if ((span[0] <= ci && ci < span[1]))
                    {
                        fg = span[2]
                        break
                    }
                }
                ch = syntax.getChar(ci,y,line[si],clss)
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
                this.cells.add_scaled(px,row,ch,fg,bg,scale,y)
                if (clss === 'invert_bg')
                {
                    bg = this.color.bg
                }
            }
            sw += cw
            si += 1
        }
        this.drawRowBackground(y,row,linel,scale)
        if (checkColor)
        {
            this.drawColorPills(line,row,linel,scale)
        }
        if (headerClass)
        {
            this.drawAsciiHeader(line,row,headerClass,y,scale)
        }
        return this.drawColorBackgrounds(y,row,bgSpans,scale)
    }

    draw.prototype["drawColorBackgrounds"] = function (y, row, spans, scale = 1)
    {
        var cells, lastIndex, r, span, view, x1, x2

        view = this.state.s.view
        cells = this.cellsForLine(y)
        lastIndex = cells.length - 1
        var list = _k_.list(spans)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            span = list[_a_]
            x1 = _k_.max(0,(cells[_k_.min(span[0],lastIndex)] * scale - view[0]))
            x2 = _k_.min(this.cells.cols,(cells[_k_.min(span[1],lastIndex)] * scale - view[0]))
            if (x1 >= x2)
            {
                continue
            }
            for (r = row; r < row + scale; r++)
            {
                this.cells.bg_rect(x1,r,(x2 - 1),r,span[2])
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
        var height, row

        row = this.state.rowOfLine(li)
        height = this.state.lineHeight(li)
        return row >= 0 && row + height <= this.cells.rows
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
        var bg, bgc, cells, cr, cx, highlight, hlc, i, lastIndex, li, r, row, scale, ul, ulc, x, xe, xs, _275_87_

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
            ;[xs,xe] = this.clipToView(li,highlight[0],_k_.min(highlight[2],(((_275_87_=this.state.s.lines[li]) != null ? _275_87_ : [])).length))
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
        var block, cells, cr, cx, i, lastIndex, li, r, scale, start, x, xe, xs, _350_37_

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
            xe = (((_350_37_=this.state.s.lines[li]) != null ? _350_37_ : [])).length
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
        var scale, vx

        vx = this.state.s.view[0]
        scale = this.state.lineScale(y)
        return [_k_.max(xs,parseInt(vx / scale)),_k_.min(xe,parseInt((vx + this.cells.cols - 1) / scale) + 1)]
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
                    global.ked.t.showImg(imgId[0],imgId[1])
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
        var bgSpans, chunk, chunks, custom, fgSpans, ix0, ix1, x, _521_26_, _522_66_, _523_66_

        y = (y != null ? y : row + this.state.s.view[1])
        fgSpans = []
        bgSpans = []
        if ((this.state.s.colors != null))
        {
            fgSpans = colorspans.spansForLine((((_522_66_=this.state.s.colors.fg) != null ? _522_66_ : [])),y)
            bgSpans = colorspans.spansForLine((((_523_66_=this.state.s.colors.bg) != null ? _523_66_ : [])),y)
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
                x = ix0 * scale - this.state.s.view[0]
                this.cells.set(x,row,'▎',theme.syntax[clss + ' highlight'],theme.syntax[clss])
            }
            if (chunk.segl.length <= 1)
            {
                continue
            }
            ix1 = chunk.index + chunk.segl.length - 1
            if (!custom(ix1))
            {
                x = ix1 * scale - this.state.s.view[0]
                this.cells.set(x,row,'▋',theme.syntax[clss],theme.syntax[clss + ' shadow'])
            }
        }
    }

    return draw
})()

export default draw;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZHJhdy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvZWRpdC9kcmF3LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDVSxVQUFBO0lBQVM7SUFBSzs7T0FDTCxXQUFaOztPQUNZLGNBQUE7O09BQ0EsWUFBWjtPQUFrQixZQUFsQjs7T0FDWSxXQUFQOztPQUNPLFdBQWI7T0FBa0IsaUJBQWxCO09BQTZCLFVBQTdCOztPQUNhLFdBQUE7OztBQUNsQixRQUFEOztxQkFBTTthQUVGLE1BQUksUUFBUSxNQUFLOztRQUFkO1FBQVE7Ozs7Ozs7NkNBRUQsS0FBQyxPQUFPLEtBQUMsS0FBSztRQUVwQixLQUFDLFNBQVMsS0FBWSxNQUFNLE9BQU87UUFDbkMsS0FBQyxTQUFTLFFBQVksTUFBTSxPQUFPO1FBRW5DLEtBQUMsU0FBUyxTQUFZLE1BQU07UUFDNUIsS0FBQyxTQUFTLFlBQVksTUFBTTtRQUM1QixLQUFDLFNBQVMsWUFBWSxNQUFNO1FBQzVCLEtBQUMsU0FBUyxPQUFZLE1BQU0sTUFBTTs7O29CQUV0Qzs7OztZQUVTLEtBQUM7Ozs7UUFLTixPQUFTLEtBQUMsTUFBTSxFQUFFO1FBQ2xCLFFBQVMsS0FBQyxNQUFNLEVBQUU7YUFDdUIsS0FBQzs7WUFBMUMsUUFBUyxLQUFDLFNBQVMsYUFBYTs7UUFFaEMsSUFBTSxLQUFLO1FBQ1gsT0FBTyxLQUFDLE1BQU0sRUFBRTtlQUVWLElBQUksTUFBTSxVQUFXLE1BQU0sS0FBQyxNQUFNOztZQUVwQyxTQUFVLEtBQUMsTUFBTSxXQUFXO2dCQUV6QixNQUFNOztnQkFDTCxvQkFBZ0IsS0FBQyxNQUFNLE1BQU0sTUFBSTtxQkFDN0IsSUFBSyxPQUFJOztvQkFDVCxLQUFDLE1BQU0sUUFBUSxFQUFFLEVBQUUsR0FBRyxFQUFFLEtBQUMsTUFBTTs7O2dCQUVwQyxPQUFPOztvQkFDRyxNQUFNLFNBQVMsS0FBQyxNQUFNOztvQkFBL0I7O2dCQUNBLEtBQUMsU0FBUyxNQUFNLEdBQUcsRUFBRSxJQUFJLEtBQUMsTUFBTSxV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
//# sourceURL=../../../kode/ked/edit/draw.kode
