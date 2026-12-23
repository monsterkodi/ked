var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var mapscr

import kxk from "../../../kxk.js"
let post = kxk.post

import theme from "../../theme/theme.js"

import config from "../../util/config.js"

import squares from "../../util/img/squares.js"

import belt from "../../edit/tool/belt.js"
import sue from "../../edit/tool/sue.js"

import view from "../base/view.js"

import mapview from "./mapview.js"


mapscr = (function ()
{
    _k_.extend(mapscr, mapview)
    function mapscr (editor)
    {
        this.editor = editor
    
        this["drawHighlights"] = this["drawHighlights"].bind(this)
        this["drawCursors"] = this["drawCursors"].bind(this)
        this["hide"] = this["hide"].bind(this)
        this["hideImages"] = this["hideImages"].bind(this)
        this["drawKnob"] = this["drawKnob"].bind(this)
        this["pruneImages"] = this["pruneImages"].bind(this)
        this["drawImages"] = this["drawImages"].bind(this)
        this["draw"] = this["draw"].bind(this)
        this["lineOffsetPixels"] = this["lineOffsetPixels"].bind(this)
        this["imageRows"] = this["imageRows"].bind(this)
        this["lineScale"] = this["lineScale"].bind(this)
        this["lineRows"] = this["lineRows"].bind(this)
        this["scrollToPixel"] = this["scrollToPixel"].bind(this)
        this["onResize"] = this["onResize"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["getColors"] = this["getColors"].bind(this)
        this["getSyntax"] = this["getSyntax"].bind(this)
        this["getSegls"] = this["getSegls"].bind(this)
        this["onSueChanged"] = this["onSueChanged"].bind(this)
        this["onColorsChanged"] = this["onColorsChanged"].bind(this)
        this["onLinesChanged"] = this["onLinesChanged"].bind(this)
        this["show"] = this["show"].bind(this)
        this["showIfEnabled"] = this["showIfEnabled"].bind(this)
        this["enabled"] = this["enabled"].bind(this)
        this["onConfigLoaded"] = this["onConfigLoaded"].bind(this)
        mapscr.__super__.constructor.call(this,this.editor.screen,this.editor.state)
        this.pointerType = 'pointer'
        this.knobId = this.imgId + 0xeeee
        this.topLine = 0
        this.botLine = 0
        this.topRow = 0
        this.knobHeight = 0
        this.mapWidth = 0
        this.mapHeight = 0
        this.linesInMap = 0
        this.setColor('bg',theme.editor.mapscr)
        this.setColor('highlight',theme.highlight.map)
        this.setColor('selection',theme.selection.map)
        this.setColor('fullysel',theme.selection.mapfully)
        this.screen.t.on('preResize',this.clearImages)
        post.on('greet.show',this.hide)
        post.on('greet.hide',this.showIfEnabled)
        post.on('popup.hide',this.showIfEnabled)
        post.on('popup.show',(function (name)
        {
            if (_k_.in(name,['differ','searcher','replacer','config']))
            {
                this.hide()
            }
            if (_k_.in(name,['finder']))
            {
                return this.showIfEnabled()
            }
        }).bind(this))
        post.on('config.loaded',this.onConfigLoaded)
        this.editor.state.on('lines.changed',this.onLinesChanged)
        this.editor.state.on('colors.changed',this.onColorsChanged)
        this.editor.state.on('sue.changed',this.onSueChanged)
        this.calcView()
    }

    mapscr.prototype["onConfigLoaded"] = function ()
    {
        if ((view.currentPopup != null ? view.currentPopup.name : undefined) === 'config')
        {
            return
        }
        if (this.enabled())
        {
            return this.show()
        }
        else
        {
            return this.hide()
        }
    }

    mapscr.prototype["enabled"] = function ()
    {
        return config.get('mapScroll.enable')
    }

    mapscr.prototype["showIfEnabled"] = function ()
    {
        if (this.enabled())
        {
            return this.show()
        }
    }

    mapscr.prototype["show"] = function ()
    {
        if ((this.editor.state.rectree != null) || this.editor.state.readOnly)
        {
            return
        }
        return mapscr.__super__.show.call(this)
    }

    mapscr.prototype["onLinesChanged"] = function (diff)
    {
        var colors

        if (this.suspended)
        {
            return
        }
        if (diff.ins.length || diff.del.length)
        {
            colors = this.state.s.colors
            if ((colors != null) && (!_k_.empty(colors.fg) || !_k_.empty(colors.bg)))
            {
                return this.clearImages()
            }
        }
    }

    mapscr.prototype["onColorsChanged"] = function ()
    {
        var colors

        colors = this.state.s.colors
        if (!(colors != null) || (_k_.empty(colors.fg) && _k_.empty(colors.bg)))
        {
            return
        }
        this.clearImages()
        return post.emit('redraw')
    }

    mapscr.prototype["onSueChanged"] = function ()
    {
        this.rowCache = null
        return post.emit('redraw')
    }

    mapscr.prototype["getSegls"] = function ()
    {
        return this.state.s.lines
    }

    mapscr.prototype["getSyntax"] = function ()
    {
        return this.state.syntax
    }

    mapscr.prototype["getColors"] = function ()
    {
        return this.state.s.colors
    }

    mapscr.prototype["onMouse"] = function (event)
    {
        mapscr.__super__.onMouse.call(this,event)
    
        switch (event.type)
        {
            case 'press':
                if (this.hover)
                {
                    this.doDrag = true
                    post.emit('pointer','grabbing')
                    return this.scrollToPixel(event.pixel)
                }
                break
            case 'drag':
                if (this.doDrag)
                {
                    post.emit('pointer','grab')
                    return this.scrollToPixel(event.pixel)
                }
                this.hover = false
                break
            case 'release':
                if (this.doDrag)
                {
                    delete this.doDrag
                    if (this.hover)
                    {
                        post.emit('pointer','pointer')
                    }
                    return true
                }
                break
        }

        return this.hover
    }

    mapscr.prototype["onResize"] = function ()
    {
        var csz

        csz = this.cells.screen.t.cellsz
        if (_k_.empty(csz))
        {
            return
        }
        this.csz = csz
        this.calcView()
        return this.imagesDirty = true
    }

    mapscr.prototype["scrollToPixel"] = function (pixel)
    {
        var cli, clickOffset, crow, li, mc, row, scrollOffset, view

        view = this.state.s.view.asMutable()
        clickOffset = config.get('mapScroll.clickOffset',0)
        row = this.topRow + parseInt((pixel[1] - clickOffset * this.pixelsPerRow - this.mapY) / this.pixelsPerRow)
        crow = this.topRow + parseInt((pixel[1] + clickOffset * this.pixelsPerRow - this.mapY) / this.pixelsPerRow)
        row = _k_.clamp(0,this.state.maxTopRow(),row)
        li = this.state.lineAtAbsoluteRow(row)
        cli = this.state.lineAtAbsoluteRow(crow)
        scrollOffset = row - this.state.rowsBeforeLine(li)
        view[1] = li
        mc = this.state.mainCursor()
        if (_k_.eql(view, this.state.s.view) && scrollOffset === this.state.s.scrollOffset)
        {
            if (cli !== mc[1])
            {
                this.state.setCursors([[mc[0],cli]],{main:0,adjust:false})
                return {redraw:true}
            }
            return
        }
        this.state.setView(view,scrollOffset)
        this.state.setCursors([[mc[0],cli]],{main:0,adjust:false})
        this.drawKnob()
        return {redraw:true}
    }

    mapscr.prototype["calcView"] = function ()
    {
        var bot, bottom, denom, li, maxOffset, totalRows, viewFactor, viewTopRow

        this.mapX = this.cells.x * this.csz[0]
        this.mapY = this.cells.y * this.csz[1]
        this.mapHeight = this.cells.rows * this.csz[1]
        this.mapWidth = this.cells.cols * this.csz[0]
        this.mapBot = this.mapY + this.mapHeight - this.pixelsPerRow
        this.linesInMap = _k_.max(1,parseInt(this.mapHeight / this.pixelsPerRow))
        this.knobHeight = this.state.cells.rows * this.pixelsPerRow
        totalRows = this.state.totalRows()
        viewTopRow = this.state.viewTopRow()
        if (totalRows > this.linesInMap && viewTopRow > 0)
        {
            maxOffset = _k_.max(0,totalRows - this.linesInMap)
            denom = _k_.max(1,totalRows - this.state.cells.rows)
            viewFactor = _k_.clamp(0,1,(viewTopRow / denom))
            this.topRow = parseInt(viewFactor * maxOffset)
        }
        else
        {
            this.topRow = 0
        }
        this.topLine = this.state.lineAtAbsoluteRow(this.topRow)
        bottom = this.topRow + this.linesInMap
        li = this.topLine
        bot = this.topLine - 1
        while (li < this.state.s.lines.length && this.state.rowsBeforeLine(li) < bottom)
        {
            bot = li
            li += 1
        }
        return this.botLine = bot
    }

    mapscr.prototype["lineRows"] = function (y)
    {
        return this.state.lineHeight(y)
    }

    mapscr.prototype["lineScale"] = function (y)
    {
        return this.state.lineScale(y)
    }

    mapscr.prototype["imageRows"] = function (y)
    {
        var chunk, chunks, k, layout, line, r, rows, _203_28_

        line = this.state.s.lines[y]
        if (!(line != null) || !this.state.isWrapped(y))
        {
            return [[0,(((_203_28_=(line != null ? line.length : undefined)) != null ? _203_28_ : 0)),0]]
        }
        layout = this.state.lineLayout(y)
        chunks = layout.starts.map((function (s, wrow)
        {
            return [s,this.state.wrapRowEnd(layout,wrow),this.state.wrapRowIndent(layout,wrow)]
        }).bind(this))
        if (!layout.grid)
        {
            return chunks
        }
        rows = []
        var list = _k_.list(chunks)
        for (k = 0; k < list.length; k++)
        {
            chunk = list[k]
            r = layout.grid.row[k]
            if (!rows[r] || chunk[2] < rows[r][2])
            {
                rows[r] = chunk
            }
        }
        return rows
    }

    mapscr.prototype["lineOffsetPixels"] = function (y)
    {
        return this.lineOffset(y)
    }

    mapscr.prototype["lineOffset"] = function (y)
    {
        return (this.state.rowsBeforeLine(y) - this.topRow) * this.pixelsPerRow
    }

    mapscr.prototype["cursorPixel"] = function (idx)
    {
        var col, row, y

        y = this.state.s.cursors[idx][1]
        ;[col,row] = this.state.cursorCell(idx)
        return [this.mapX + col * this.pixelsPerCol,this.mapY + this.lineOffset(y) + row * this.pixelsPerRow]
    }

    mapscr.prototype["rowsOfRanges"] = function (li, ranges)
    {
        var a, b, layout, nrows, r, scale, sh, sy, wrow1, wrow2

        sy = this.mapY + this.lineOffset(li)
        sh = this.lineRows(li) * this.pixelsPerRow
        if (!this.state.isWrapped(li))
        {
            return [sy,sh]
        }
        scale = this.lineScale(li)
        layout = this.state.lineLayout(li)
        if (layout.grid)
        {
            return [sy,sh]
        }
        nrows = layout.starts.length
        wrow1 = nrows
        wrow2 = -1
        var list = _k_.list(ranges)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            r = list[_a_]
            if (r.length === 3)
            {
                r = [r[0],r[1],r[2],r[1]]
            }
            if (r[1] > li || r[3] < li)
            {
                continue
            }
            a = ((r[1] === li) ? this.state.wrapRowOf(layout,r[0]) : 0)
            b = ((r[3] === li) ? this.state.wrapRowOf(layout,r[2],-1) : nrows - 1)
            wrow1 = _k_.min(wrow1,a)
            wrow2 = _k_.max(wrow2,_k_.max(a,b))
        }
        if (wrow2 < 0)
        {
            return [sy,sh]
        }
        return [sy + wrow1 * scale * this.pixelsPerRow,(wrow2 - wrow1 + 1) * scale * this.pixelsPerRow]
    }

    mapscr.prototype["draw"] = function ()
    {
        if (this.hidden() || this.collapsed())
        {
            return
        }
        mapscr.__super__.draw.call(this)
        if (!_k_.empty(this.csz))
        {
            this.drawCursors()
            return this.drawHighlights()
        }
    }

    mapscr.prototype["drawImages"] = function ()
    {
        var id, placed, py, rh, t, y, y1, y2

        t = this.cells.screen.t
        if (_k_.empty(t.pixels) || this.hidden() || this.collapsed())
        {
            return
        }
        if (_k_.empty(this.csz))
        {
            return
        }
        this.calcView()
        placed = []
        if (this.botLine >= this.topLine)
        {
            py = (this.state.rowsBeforeLine(this.topLine) - this.topRow) * this.pixelsPerRow
            for (y = this.topLine; y <= this.botLine; y++)
            {
                rh = this.state.lineHeight(y) * this.pixelsPerRow
                y1 = _k_.max(0,py)
                y2 = _k_.min(this.mapHeight,(py + rh))
                if (y2 > y1)
                {
                    if (id = this.ensureImage(y))
                    {
                        if (this.textLine(y))
                        {
                            t.placeImageSlice(id,this.cells.x,this.cells.y,y1,(y1 - py),(y2 - y1),this.mapWidth)
                        }
                        else if (this.state.isWrapped(y))
                        {
                            t.placeRowsImage(id,this.cells.x,this.cells.y,y1,(y1 - py),(y2 - y1),this.lineScale(y) * this.pixelsPerRow,this.mapWidth)
                        }
                        else
                        {
                            t.placeLineImage(id,this.cells.x,this.cells.y,y1,(y2 - y1),this.mapWidth)
                        }
                        placed.push(id)
                    }
                }
                py += rh
            }
        }
        this.hideUnplacedImages(placed)
        this.pruneImages()
        return this.drawKnob()
    }

    mapscr.prototype["pruneImages"] = function ()
    {
        var cache, keep, key, lines, t, y

        cache = this.imageCache
        if (!cache || cache.size === 0)
        {
            return
        }
        t = this.cells.screen.t
        lines = this.getSegls()
        keep = new Set()
        for (y = this.topLine; y <= this.botLine; y++)
        {
            key = this.imageKey(lines[y],this.imageHeight(y))
            keep.add(key)
        }
        return cache.forEach(function (img, key)
        {
            if (!keep.has(key))
            {
                t.deleteImage(img.id)
                return cache.delete(key)
            }
        })
    }

    mapscr.prototype["drawKnob"] = function ()
    {
        var ky, maxKy, offsetRow

        if (this.suspended)
        {
            return
        }
        if (_k_.empty(this.csz))
        {
            return
        }
        this.calcView()
        if (this.hidden() || this.collapsed())
        {
            return
        }
        maxKy = _k_.max(0,this.mapHeight - this.knobHeight)
        offsetRow = (this.state.viewTopRow() - this.topRow) * this.pixelsPerRow
        ky = _k_.clamp(0,maxKy,offsetRow)
        return this.cells.screen.t.placeImageOverlay(this.knobId,this.cells.x,this.cells.y,ky,this.mapWidth,this.knobHeight)
    }

    mapscr.prototype["hideImages"] = function ()
    {
        mapscr.__super__.hideImages.call(this)
    
        return this.cells.screen.t.hideImageOverlay(this.knobId)
    }

    mapscr.prototype["hide"] = function ()
    {
        if (this.hidden())
        {
            return
        }
        this.cells.screen.t.hideImageOverlay(this.knobId)
        return mapscr.__super__.hide.call(this)
    }

    mapscr.prototype["drawCursors"] = function ()
    {
        var fg, idx, isMain, pos, sh, sw, sx, sy

        var list = _k_.list(this.state.s.cursors)
        for (idx = 0; idx < list.length; idx++)
        {
            pos = list[idx]
            ;[sx,sy] = this.cursorPixel(idx)
            if (sy < this.mapY || sy >= this.mapBot)
            {
                continue
            }
            isMain = idx === this.state.s.main
            if (isMain)
            {
                fg = theme.cursor.main
            }
            else
            {
                fg = theme.cursor.multi
            }
            sh = this.lineScale(pos[1]) * this.pixelsPerRow
            sh = _k_.min(sh,(this.mapY + this.mapHeight - sy))
            if (isMain)
            {
                squares.place(this.cells.x * this.csz[0] + this.mapWidth - this.pixelsPerCol * 4,sy,this.pixelsPerCol * 4,sh,fg,2002,'map.cursor')
            }
            if (sx < this.mapX || sx >= this.mapX + this.mapWidth)
            {
                continue
            }
            if (isMain)
            {
                sw = this.pixelsPerCol * 2
                sx -= parseInt(this.pixelsPerCol / 2)
            }
            else
            {
                sw = this.pixelsPerCol
            }
            squares.place(sx,sy,sw,sh,fg,null,'map.cursor')
        }
    }

    mapscr.prototype["drawHighlights"] = function ()
    {
        var clr, hlw, li, mc, selw, sh, sy, xoff

        mc = this.state.mainCursor()
        xoff = this.mapX + this.mapWidth
        selw = this.pixelsPerCol * 16
        hlw = this.pixelsPerCol * 8
        var list = _k_.list(belt.lineIndicesForRangesAndPositions(this.state.s.selections,[]))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            li = list[_a_]
            ;[sy,sh] = this.rowsOfRanges(li,this.state.s.selections)
            if (sy < this.mapY || sy >= this.mapBot)
            {
                continue
            }
            sh = _k_.min(sh,(this.mapY + this.mapHeight - sy))
            if (this.state.isSpanSelectedLine(li))
            {
                clr = this.color.selection
            }
            else
            {
                clr = this.color.fullysel
            }
            squares.place(xoff - selw,sy,selw,sh,clr,2000,'map.select')
        }
        var list1 = _k_.list(belt.lineIndicesForSpans(this.state.s.highlights))
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            li = list1[_b_]
            ;[sy,sh] = this.rowsOfRanges(li,this.state.s.highlights)
            if (sy < this.mapY || sy >= this.mapBot)
            {
                continue
            }
            sh = _k_.min(sh,(this.mapY + this.mapHeight - sy))
            squares.place(xoff - hlw,sy,hlw,sh,this.color.highlight,2001,'map.highlight')
        }
    }

    return mapscr
})()

export default mapscr;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFwc2NyLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2VkaXRvci9tYXBzY3Iua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBUzs7T0FDQSxZQUFaOztPQUNZLGFBQVg7O09BQ1csY0FBQTs7T0FDQSxXQUFQO09BQVksVUFBWjs7T0FDTyxXQUFmOztPQUNlLGNBQUE7OztBQUNyQixVQUFEOzt1QkFBUTthQUdKLFFBQUk7O1FBQUQ7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OzsrQ0FFTyxLQUFDLE9BQU8sT0FBTyxLQUFDLE9BQU87UUFFN0IsS0FBQyxjQUFjO1FBRWYsS0FBQyxTQUFhLEtBQUMsUUFBTTtRQUVyQixLQUFDLFVBQWE7UUFDZCxLQUFDLFVBQWE7UUFDZCxLQUFDLFNBQWE7UUFDZCxLQUFDLGFBQWE7UUFDZCxLQUFDLFdBQWE7UUFDZCxLQUFDLFlBQWE7UUFDZCxLQUFDLGFBQWE7UUFFZCxLQUFDLFNBQVMsS0FBWSxNQUFNLE9BQU87UUFDbkMsS0FBQyxTQUFTLFlBQVksTUFBTSxVQUFVO1FBQ3RDLEtBQUMsU0FBUyxZQUFZLE1BQU0sVUFBVTtRQUN0QyxLQUFDLFNBQVMsV0FBWSxNQUFNLFVBQVU7UUFFdEMsS0FBQyxPQUFPLEVBQUUsR0FBRyxZQUFZLEtBQUM7UUFFMUIsS0FBSyxHQUFHLGFBQWEsS0FBQztRQUN0QixLQUFLLEdBQUcsYUFBYSxLQUFDO1FBQ3RCLEtBQUssR0FBRyxhQUFhLEtBQUM7UUFDdEIsS0FBSyxHQUFHLHdCQUFjOzt1QkFDUCxNQUFTLFNBQVMsV0FBVyxXQUFXOztnQkFBbkQsS0FBQzs7dUJBQ21CLE1BQVM7O3VCQUE3QixLQUFDOzs7UUFFTCxLQUFLLEdBQUcsZ0JBQWdCLEtBQUM7UUFFekIsS0FBQyxPQUFPLE1BQU0sR0FBRyxnQkFBaUIsS0FBQztRQUNuQyxLQUFDLE9BQU8sTUFBTSxHQUFHLGlCQUFpQixLQUFDO1FBQ25DLEtBQUMsT0FBTyxNQUFNLEdBQUcsY0FBaUIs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
