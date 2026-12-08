var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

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
        this["drawLinkDecor"] = this["drawLinkDecor"].bind(this)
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
        this.drawLinkDecor()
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

    draw.prototype["drawLinkDecor"] = function ()
    {
        var found, link

        link = (mode.get(this.state,'links') != null ? mode.get(this.state,'links').decorated : undefined)
        if (!(link != null))
        {
            return
        }
        found = this.state.linkAt([link.x,link.y])
        if (!(found != null) || !(_k_.eql(found, link)))
        {
            return
        }
        return (this.susan != null ? this.susan.drawArea({x:link.x,y:link.y,value:[sue.STYLE,link.w,link.h,theme.link.ul,'~']}) : undefined)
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
        var attrs, bg, bgSpans, block, cells, ch, checkColor, clss, cw, end, fg, fgSpans, fills, gi, glyphs, headerClass, hi, indent, ix2, layout, linel, lo, markup, mid, pads, pr, px, r, ri, rs, runs, selbg, si, span, start, stop, syntax, tail, top, view, vx, wrow, x1, x2, _121_68_, _123_68_, _182_80_, _186_47_, _187_41_, _192_45_, _205_73_, _212_39_, _214_33_, _221_37_

        row = (row != null ? row : this.state.rowOfLine(y))
        scale = (scale != null ? scale : this.state.lineScale(y))
        block = (this.state.markd != null ? this.state.markd.codeBg(y) : undefined)
        bg = (block != null ? block : this.color.bg)
        checkColor = false
        headerClass = null
        syntax = this.state.syntax
        view = this.state.s.view
        fgSpans = []
        bgSpans = []
        if ((this.state.s.colors != null))
        {
            var list = _k_.list(colorspans.spansForLine((((_121_68_=this.state.s.colors.fg) != null ? _121_68_ : [])),y))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                span = list[_a_]
                fgSpans.push([span[0],span[1],color.values(span[2])])
            }
            var list1 = _k_.list(colorspans.spansForLine((((_123_68_=this.state.s.colors.bg) != null ? _123_68_ : [])),y))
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
        markup = ((line === this.state.s.lines[y]) ? (this.state.markd != null ? this.state.markd.markup(y) : undefined) : null)
        attrs = (markup != null ? markup.attrs : undefined)
        glyphs = (markup != null ? markup.glyphs : undefined)
        fills = (markup != null ? markup.fills : undefined)
        pads = (markup != null ? markup.pads : undefined)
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
                        if (cells[gi + 1] === cells[gi])
                        {
                            continue
                        }
                        px = indent + cells[gi] - cells[start] + (((_182_80_=(pads != null ? pads[gi] != null ? pads[gi][0] : undefined : undefined)) != null ? _182_80_ : 0)) - vx
                        if (top >= 0 && px >= 0 && px < this.cells.cols)
                        {
                            clss = classes[gi]
                            clss = (clss != null ? clss : ((_186_47_=(fills != null ? fills[gi] : undefined)) != null ? _186_47_ : 'text'))
                            fg = ((_187_41_=this.textFg) != null ? _187_41_ : syntax.getColor(gi,y,clss))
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
                            ch = ((_192_45_=(glyphs != null ? glyphs[gi] : undefined)) != null ? _192_45_ : syntax.getChar(gi,y,line[gi],clss))
                            selbg = this.selectionBackgroundFor(gi,y)
                            this.cells.add_scaled(px,top,ch,fg,((selbg != null ? selbg : bg)),rs,y)
                            if ((attrs != null ? attrs[gi] : undefined))
                            {
                                this.cells.set_attr(px,top,attrs[gi],null)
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
                cw = _k_.max(1,kseg.segWidth(line[si]))
                px = (indent + cells[si] - cells[start] + (((_205_73_=(pads != null ? pads[si] != null ? pads[si][0] : undefined : undefined)) != null ? _205_73_ : 0))) * scale - vx
                if (px >= this.cells.cols)
                {
                    break
                }
                if (px >= 0 && px + cw * scale <= this.cells.cols)
                {
                    clss = classes[si]
                    clss = (clss != null ? clss : ((_212_39_=(fills != null ? fills[si] : undefined)) != null ? _212_39_ : 'text'))
                    fg = ((_214_33_=this.textFg) != null ? _214_33_ : syntax.getColor(si,y,clss))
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
                    ch = ((_221_37_=(glyphs != null ? glyphs[si] : undefined)) != null ? _221_37_ : syntax.getChar(si,y,line[si],clss))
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
                    if ((attrs != null ? attrs[si] : undefined))
                    {
                        this.cells.set_attr(px,pr,attrs[si],null)
                    }
                    if (clss === 'invert_bg')
                    {
                        bg = (block != null ? block : this.color.bg)
                    }
                }
                si += 1
            }
            this.drawRowBackground(y,pr,linel,scale,block)
            if ((markup != null ? markup.rule : undefined))
            {
                this.drawRule(y,pr,markup.rule)
            }
            if ((markup != null ? markup.table : undefined))
            {
                this.drawTable(pr,markup.table)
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
        var b, c, cbg, ch, cx, fbg, fg, fill, frame, inner, k, left, n, right, vx, x, _276_43_, _277_91_

        frame = this.state.markd.frame()
        k = {top:0,head:1,body:1,delim:2,bottom:3}[tbl.kind]
        ;[left,fill,inner,right] = frame.slice(k * 4, k * 4 + 4)
        b = tbl.table.b
        n = tbl.table.n
        vx = this.state.s.view[0]
        fg = theme.markd['table line']
        fbg = ((_276_43_=theme.markd['table frame']) != null ? _276_43_ : this.color.bg)
        cbg = ((_277_91_={head:theme.markd['table header'],body:theme.markd['table row']}[tbl.kind]) != null ? _277_91_ : fbg)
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
        var bg, bgc, cells, cr, cx, highlight, hlc, i, lastIndex, li, pos, r, row, scale, ul, ulc, x, xe, xs, _324_87_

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
            ;[xs,xe] = this.clipToView(li,highlight[0],_k_.min(highlight[2],(((_324_87_=this.state.s.lines[li]) != null ? _324_87_ : [])).length))
            if (xs >= xe)
            {
                continue
            }
            cells = this.cellsForLine(li)
            lastIndex = cells.length - 1
            pos = this.linePosCell(li)
            for (x = xs; x < xe; x++)
            {
                if (cells[x + 1] === cells[x])
                {
                    continue
                }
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
        var block, cells, cr, cx, i, lastIndex, li, pos, r, scale, start, x, xe, xs, _402_37_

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
            xe = (((_402_37_=this.state.s.lines[li]) != null ? _402_37_ : [])).length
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
                if (cells[x + 1] === cells[x])
                {
                    continue
                }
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
        var bgSpans, chunk, chunks, custom, fgSpans, ix0, ix1, r, x, _592_66_, _593_66_

        y = (y != null ? y : row + this.state.s.view[1])
        fgSpans = []
        bgSpans = []
        if ((this.state.s.colors != null))
        {
            fgSpans = colorspans.spansForLine((((_592_66_=this.state.s.colors.fg) != null ? _592_66_ : [])),y)
            bgSpans = colorspans.spansForLine((((_593_66_=this.state.s.colors.bg) != null ? _593_66_ : [])),y)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZHJhdy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvZWRpdC9kcmF3LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDVSxVQUFBO0lBQVM7SUFBSzs7T0FDTCxXQUFaOztPQUNZLGNBQUE7O09BQ0EsWUFBWjtPQUFrQixZQUFsQjs7T0FDWSxXQUFQOztPQUNPLFdBQWI7T0FBa0IsaUJBQWxCO09BQTZCLFVBQTdCOztPQUNhLFdBQUE7OztBQUNsQixRQUFEOztxQkFBTTthQU1GLE1BQUksUUFBUSxNQUFLOztRQUFkO1FBQVE7Ozs7Ozs7OzZDQUVELEtBQUMsT0FBTyxLQUFDLEtBQUs7UUFFcEIsS0FBQyxTQUFTLEtBQVksTUFBTSxPQUFPO1FBQ25DLEtBQUMsU0FBUyxRQUFZLE1BQU0sT0FBTztRQUVuQyxLQUFDLFNBQVMsU0FBWSxNQUFNO1FBQzVCLEtBQUMsU0FBUyxZQUFZLE1BQU07UUFDNUIsS0FBQyxTQUFTLFlBQVksTUFBTTtRQUM1QixLQUFDLFNBQVMsT0FBWSxNQUFNLE1BQU07OztvQkFFdEM7Ozs7WUFFUyxLQUFDOzs7O1FBS04sT0FBUyxLQUFDLE1BQU0sRUFBRTtRQUNsQixRQUFTLEtBQUMsTUFBTSxFQUFFO2FBQ3VCLEtBQUM7O1lBQTFDLFFBQVMsS0FBQyxTQUFTLGFBQWE7O1FBRWhDLElBQU0sS0FBSztRQUNYLE9BQU8sS0FBQyxNQUFNLEVBQUU7ZUFFVixJQUFJLE1BQU0sVUFBVyxNQUFNLEtBQUMsTUFBTTs7WUFFcEMsU0FBUyxLQUFDLE1BQU0sV0FBVztnQkFFcUIsTUFBTSxTQUFTOztnQkFBL0QsS0FBQyxTQUFTLE1BQU0sR0FBRyxFQUFFLElBQUksS0FBQyxNQUFNLFVBQVU7O1lBRTFDLE9BQU87WUFDUCxLQUFPOztRQUVYLEtBQUMsaUJBQWlCO1VBRWxCLEtBQUMsZ0JBQUQsS0FBQyxNQUFPO1FBQ1IsS0FBQztRQUVELEtBQUM7UUFDRCxLQUFDO1FBQ0QsS0FBQztVQUVELEtBQUMsbUJBQUQsS0FBQyxTQUFVO1FBQ1gsS0FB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
