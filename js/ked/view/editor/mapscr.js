var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, max: function () { var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function () { var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var mapscr

import kxk from "../../../kxk.js"
let post = kxk.post

import theme from "../../theme/theme.js"

import config from "../../util/config.js"

import squares from "../../util/img/squares.js"

import belt from "../../edit/tool/belt.js"
import sue from "../../edit/tool/sue.js"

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
        this["drawKnob"] = this["drawKnob"].bind(this)
        this["pruneImages"] = this["pruneImages"].bind(this)
        this["drawImages"] = this["drawImages"].bind(this)
        this["draw"] = this["draw"].bind(this)
        this["lineOffsetPixels"] = this["lineOffsetPixels"].bind(this)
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
        this.state.on('view.changed',this.drawKnob)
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
            if (_k_.in(name,['differ','searcher','replacer']))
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
        var _56_27_, _56_38_

        return ((_56_27_=config.data) != null ? (_56_38_=_56_27_.mapScroll) != null ? _56_38_.enable : undefined : undefined)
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
        var _61_34_

        if ((this.editor.state.rectree != null))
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
        return this.redraw = true
    }

    mapscr.prototype["scrollToPixel"] = function (pixel)
    {
        var cli, clickOffset, crow, li, mc, row, scrollOffset, view, _136_33_, _136_44_, _136_58_

        view = this.state.s.view.asMutable()
        clickOffset = ((_136_58_=((_136_33_=config.data) != null ? (_136_44_=_136_33_.mapScroll) != null ? _136_44_.clickOffset : undefined : undefined)) != null ? _136_58_ : 0)
        row = this.topRow + parseInt((pixel[1] - clickOffset * this.pixelsPerRow - this.mapY) / this.pixelsPerRow)
        crow = this.topRow + parseInt((pixel[1] + clickOffset * this.pixelsPerRow - this.mapY) / this.pixelsPerRow)
        li = this.state.lineAtAbsoluteRow(row)
        cli = this.state.lineAtAbsoluteRow(crow)
        scrollOffset = row - this.state.rowsBeforeLine(li)
        view[1] = li
        view[1] = _k_.clamp(0,this.state.maxViewLine(),view[1])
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

    mapscr.prototype["lineOffsetPixels"] = function (y)
    {
        return this.lineOffset(y)
    }

    mapscr.prototype["lineOffset"] = function (y)
    {
        return (this.state.rowsBeforeLine(y) - this.topRow) * this.pixelsPerRow
    }

    mapscr.prototype["pixelPos"] = function (pos)
    {
        return [this.mapX + pos[0] * this.pixelsPerCol * this.lineRows(pos[1]),this.mapY + this.lineOffset(pos[1])]
    }

    mapscr.prototype["rowsOfRanges"] = function (li, ranges)
    {
        var sh, sy

        sy = this.mapY + this.lineOffset(li)
        sh = this.lineRows(li) * this.pixelsPerRow
        return [sy,sh]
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
                        else
                        {
                            t.placeLineImage(id,this.cells.x,this.cells.y,y1,(y2 - y1))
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
            ;[sx,sy] = this.pixelPos(pos)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFwc2NyLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2VkaXRvci9tYXBzY3Iua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBUzs7T0FDQSxZQUFaOztPQUNZLGFBQVg7O09BQ1csY0FBQTs7T0FDQSxXQUFQO09BQVksVUFBWjs7T0FDTyxjQUFBOzs7QUFDckIsVUFBRDs7dUJBQVE7YUFHSixRQUFJOztRQUFEOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OytDQUVPLEtBQUMsT0FBTyxPQUFPLEtBQUMsT0FBTztRQUU3QixLQUFDLE1BQU0sR0FBRyxlQUFlLEtBQUM7UUFFMUIsS0FBQyxjQUFjO1FBRWYsS0FBQyxTQUFhLEtBQUMsUUFBTTtRQUVyQixLQUFDLFVBQWE7UUFDZCxLQUFDLFVBQWE7UUFDZCxLQUFDLFNBQWE7UUFDZCxLQUFDLGFBQWE7UUFDZCxLQUFDLFdBQWE7UUFDZCxLQUFDLFlBQWE7UUFDZCxLQUFDLGFBQWE7UUFFZCxLQUFDLFNBQVMsS0FBWSxNQUFNLE9BQU87UUFDbkMsS0FBQyxTQUFTLFlBQVksTUFBTSxVQUFVO1FBQ3RDLEtBQUMsU0FBUyxZQUFZLE1BQU0sVUFBVTtRQUN0QyxLQUFDLFNBQVMsV0FBWSxNQUFNLFVBQVU7UUFFdEMsS0FBQyxPQUFPLEVBQUUsR0FBRyxZQUFZLEtBQUM7UUFFMUIsS0FBSyxHQUFHLGFBQWEsS0FBQztRQUN0QixLQUFLLEdBQUcsYUFBYSxLQUFDO1FBQ3RCLEtBQUssR0FBRyxhQUFhLEtBQUM7UUFDdEIsS0FBSyxHQUFHLHdCQUFjOzt1QkFDUCxNQUFTLFNBQVMsV0FBVzs7Z0JBQXhDLEtBQUM7O3VCQUNtQixNQUFTOzt1QkFBN0IsS0FBQzs7O1FBRUwsS0FBSyxHQUFHLGdCQUFnQixLQUFDO1FBRXpCLEtBQUMsT0FBTyxNQUFNLEdBQUcsZ0JBQWlCLEtBQUM7UUFDbkMsS0FBQyxPQUFPLE1BQU0sR0FBRyxpQkFBaUIsS0FBQztRQUNuQyxLQUFDLE9BQU8sTUFBTSxHQUFHLGNBQWlCLEtBQUM7UUFFbkMsS0FBQzs7O3NCQUVMOztZQUVPLEtBQUM7O21CQUFZLEtBQUM7Ozs7bUJBQ0QsS0FBQzs7OztzQkFFckI7Ozs7eUJBQVksT0FBTyxpQ0FBTSw2QkFBVzs7O3NCQUNwQzs7WUFBNkIsS0FBQzs7bUJBQVosS0FBQzs7OztzQkFFbkI7Ozs7YUFFUyxLQUFDLE9BQU8sTUFBTTs7Ozs7OztzQkFJdkIsNkJBQWdCOzs7O1lBRVAsS0FBQzs7OztZQUVILEtBQUssSUFBSSxVQUFVLEtBQUssSUFBSTs7WUFDM0IsU0FBUyxLQUFDLE1BQU0sRUFBRTtpQkFDZiwrQkFBdUIsT0FBTyxrQkFBZ0IsT0FBTzs7dUJBQ3BELEtBQUM7Ozs7O3NCQUViOzs7O1FBRUksU0FBUyxLQUFDLE1BQU0sRUFBRTtjQUVULDhCQUFrQixPQUFPLGlCQUFhLE9BQU87Ozs7UUFFdEQsS0FBQztlQUNELEtBQUssS0FBSzs7O3NCQUVkOztRQUVJLEtBQUMsV0FBVztlQUNaLEtBQUssS0FBSzs7O3NCQUVkOztlQUFjLEtBQUMsTUFBTSxFQUFFOzs7c0JBQ3ZCOztlQUFjLEtBQUMsTUFBTTs7O3NCQUNyQjs7ZUFBYyxLQUFDLE1BQU0sRUFBRTs7O3NCQUV2QixzQkFBUzs7MkNBRUM7O2dCQUVDLE1BQU07O2lCQUVUO29CQUVPLEtBQUM7O29CQUNBLEtBQUMsU0FBUztvQkFDVixLQUFLLEtBQUssVUFBUzsyQkFDakIsS0FBQyxjQUFjLE1BQU07OztpQkFFL0I7b0JBRU8sS0FBQzs7b0JBQ0EsS0FBSyxLQUFLLFVBQVM7MkJBQ2pCLEtBQUMsY0FBYyxNQUFNOztnQkFFM0IsS0FBQyxRQUFROztpQkFFYjtvQkFFTyxLQUFDOzsyQkFDTyxLQUFDO3dCQUN3QixLQUFDOzt3QkFBakMsS0FBSyxLQUFLLFVBQVM7OzJCQUNqQjs7Ozs7ZUFDZCxLQUFDOzs7c0JBRUw7Ozs7UUFFSSxNQUFNLEtBQUMsTUFBTSxPQUFPLEVBQUU7c0JBRVg7Ozs7UUFFWCxLQUFDLE1BQU07UUFFUCxLQUFDO2VBQ0QsS0FBQyxTQUFTOzs7c0JBRWQsNEJBQWU7Ozs7UUFFWCxPQUFPLEtBQUMsTUFBTSxFQUFFLEtBQUs7UUFFckIsb0NBQWMsT0FBTyxtQ0FBTSw4QkFBVywyREFBYztRQUVwRCxNQUFPLEtBQUMsbUJBQWMsTUFBTSxLQUFLLGNBQWMsS0FBQyxlQUFlLEtBQUMsUUFBUSxLQUFDO1FBQ3pFLE9BQU8sS0FBQyxtQkFBYyxNQUFNLEtBQUssY0FBYyxLQUFDLGVBQWUsS0FBQyxRQUFRLEtBQUM7UUFDekUsS0FBTyxLQUFDLE1BQU0sa0JBQWtCO1FBQ2hDLE1BQU8sS0FBQyxNQUFNLGtCQUFrQjtRQUNoQyxlQUFlLE1BQU0sS0FBQyxNQUFNLGVBQWU7UUFDM0MsS0FBSyxLQUFLO1FBQ1YsS0FBSyxlQUFXLEVBQUUsS0FBQyxNQUFNLGNBQWMsS0FBSztRQUU1QyxLQUFLLEtBQUMsTUFBTTtvQkFFVCxNQUFTLEtBQUMsTUFBTSxFQUFFLFNBQVMsaUJBQWdCLEtBQUMsTUFBTSxFQUFFOztnQkFDaEQsUUFBTyxHQUFHOztnQkFDVCxLQUFDLE1BQU0sYUFBYSxHQUFHLEdBQUcsT0FBTSxLQUFLLEVBQUUsT0FBTzt3QkFDNUMsT0FBTzs7OztRQUdqQixLQUFDLE1BQU0sUUFBUSxLQUFLO1FBQ3BCLEtBQUMsTUFBTSxhQUFhLEdBQUcsR0FBRyxPQUFNLEtBQUssRUFBRSxPQUFPO1FBRTlDLEtBQUM7Z0JBQ0QsT0FBTzs7O3NCQUVYOzs7O1FBRUksS0FBQyxPQUFhLEtBQUMsTUFBTSxJQUFFLEtBQUMsSUFBSTtRQUM1QixLQUFDLE9BQWEsS0FBQyxNQUFNLElBQUUsS0FBQyxJQUFJO1FBRTVCLEtBQUMsWUFBYSxLQUFDLE1BQU0sT0FBTyxLQUFDLElBQUk7UUFDakMsS0FBQyxXQUFhLEtBQUMsTUFBTSxPQUFPLEtBQUMsSUFBSTtRQUVqQyxLQUFDLFNBQWEsS0FBQyxPQUFPLEtBQUMsWUFBWSxLQUFDO1FBRXBDLEtBQUMscUJBQWlCLFdBQU0sS0FBQyxZQUFZLEtBQUM7UUFDdEMsS0FBQyxhQUFhLEtBQUMsTUFBTSxNQUFNLE9BQU8sS0FBQztRQUVuQyxZQUFhLEtBQUMsTUFBTTtRQUNwQixhQUFhLEtBQUMsTUFBTTtZQUVqQixZQUFZLEtBQUMsY0FBZSxhQUFhOztZQUN4QyxvQkFBaUIsRUFBRSxZQUFZLEtBQUM7WUFDaEMsZ0JBQWlCLEVBQUUsWUFBWSxLQUFDLE1BQU0sTUFBTTtZQUM1Qyx1QkFBbUIsRUFBRSxHQUFHLGFBQWE7WUFDckMsS0FBQyxrQkFBZ0IsYUFBYTs7OztZQUU5QixLQUFDLFNBQVM7O1FBRWQsS0FBQyxVQUFVLEtBQUMsTUFBTSxrQkFBa0IsS0FBQztRQUVyQyxTQUFTLEtBQUMsU0FBUyxLQUFDO1FBQ3BCLEtBQVMsS0FBQztRQUNWLE1BQVMsS0FBQyxVQUFRO2VBRVosS0FBSyxLQUFDLE1BQU0sRUFBRSxNQUFNLFVBQVcsS0FBQyxNQUFNLGVBQWUsTUFBTTs7WUFDN0QsTUFBTTtZQUNOLE1BQU07O2VBRVYsS0FBQyxVQUFVOzs7c0JBRWYsdUJBQVc7O2VBQUssS0FBQyxNQUFNLFdBQVc7OztzQkFDbEMsd0JBQVc7O2VBQUssS0FBQyxNQUFNLFVBQVU7OztzQkFFakMsK0JBQWtCOztlQUFLLEtBQUMsV0FBVzs7O3NCQUVuQyx5QkFBWTs7Z0JBQU0sS0FBQyxNQUFNLGVBQWUsS0FBSyxLQUFDLFVBQVUsS0FBQzs7O3NCQUV6RCx1QkFBVTs7Z0JBRUYsS0FBQyxPQUFPLElBQUksS0FBRyxLQUFDLGVBQWEsS0FBQyxTQUFTLElBQUksSUFDM0MsS0FBQyxPQUFPLEtBQUMsV0FBVyxJQUFJOzs7c0JBR2hDLDJCQUFlLElBQUc7Ozs7UUFFZCxLQUFLLEtBQUMsT0FBTyxLQUFDLFdBQVc7UUFDekIsS0FBSyxLQUFDLFNBQVMsTUFBTSxLQUFDO2dCQUNyQixHQUFHOzs7c0JBRVI7O1lBRVMsS0FBQyxZQUFZLEtBQUM7Ozs7O3VCQUlOLEtBQUM7O1lBRVYsS0FBQzttQkFDRCxLQUFDOzs7O3NCQUVUOzs7O1FBRUksSUFBSSxLQUFDLE1BQU0sT0FBTztzQkFFUCxFQUFFLFdBQVUsS0FBQyxZQUFZLEtBQUM7Ozs7c0JBQzFCLEtBQUM7Ozs7UUFFWixLQUFDO1FBRUQ7WUFFRyxLQUFDLFdBQVcsS0FBQzs7WUFFWixNQUFNLEtBQUMsTUFBTSxlQUFlLEtBQUMsV0FBVyxLQUFDLFVBQVUsS0FBQztpQkFFaEQsSUFBSyxLQUFDLGNBQVMsS0FBQzs7Z0JBRWhCLEtBQUssS0FBQyxNQUFNLFdBQVcsS0FBSyxLQUFDO2dCQUM3QixhQUFTLEVBQUU7Z0JBQ1gsYUFBUyxLQUFDLFdBQVcsS0FBRztvQkFFckIsS0FBSzs7d0JBQ0QsS0FBSyxLQUFDLFlBQVk7OzRCQUNkLEtBQUMsU0FBUzs7NEJBQ1QsRUFBRSxnQkFBZ0IsR0FBRyxLQUFDLE1BQU0sRUFBRSxLQUFDLE1BQU0sRUFBRSxJQUFJLEtBQUcsS0FBSyxLQUFHLElBQUksS0FBQzs7Ozs0QkFFM0QsRUFBRSxlQUFlLEdBQUcsS0FBQyxNQUFNLEVBQUUsS0FBQyxNQUFNLEVBQUUsSUFBSSxLQUFHOzt3QkFDakQsT0FBTyxLQUFLOzs7Z0JBRXBCLE1BQU07OztRQUVkLEtBQUMsbUJBQW1CO1FBQ3BCLEtBQUM7ZUFFRCxLQUFDOzs7c0JBRUw7Ozs7UUFFSSxRQUFRLEtBQUM7YUFDQSxTQUFTLE1BQU0sU0FBUTs7OztRQUVoQyxJQUFRLEtBQUMsTUFBTSxPQUFPO1FBQ3RCLFFBQVEsS0FBQztRQUNULFdBQVk7YUFFUixJQUFLLEtBQUMsY0FBUyxLQUFDOztZQUNoQixNQUFNLEtBQUMsU0FBUyxNQUFNLEdBQUcsS0FBQyxZQUFZO1lBQ3RDLEtBQUssSUFBSTs7ZUFFYixNQUFNLGtCQUFTLEtBQUk7O2lCQUNSLEtBQUssSUFBSTs7Z0JBQ1osRUFBRSxZQUFZLElBQUk7dUJBQ2xCLE1BQU0sT0FBTzs7Ozs7c0JBRXpCOzs7O1lBRVMsS0FBQzs7OztzQkFDSyxLQUFDOzs7O1FBRVosS0FBQztZQUVJLEtBQUMsWUFBWSxLQUFDOzs7O1FBRW5CLGdCQUFZLEVBQUUsS0FBQyxZQUFVLEtBQUM7UUFDMUIsYUFBYSxLQUFDLE1BQU0sZUFBZSxLQUFDLFVBQVUsS0FBQztRQUMvQyxlQUFjLEVBQUUsTUFBTTtlQUV0QixLQUFDLE1BQU0sT0FBTyxFQUFFLGtCQUFrQixLQUFDLE9BQU8sS0FBQyxNQUFNLEVBQUUsS0FBQyxNQUFNLEVBQUUsR0FBRyxLQUFDLFNBQVMsS0FBQzs7O3NCQUU5RTs7WUFFUyxLQUFDOzs7O1FBRU4sS0FBQyxNQUFNLE9BQU8sRUFBRSxpQkFBaUIsS0FBQzs7OztzQkFJdEM7Ozs7NEJBRW1CLEtBQUMsTUFBTSxFQUFFO2FBQWhCOztZQUFKO2NBRUMsR0FBRyxNQUFNLEtBQUMsU0FBUztnQkFFUixLQUFLLEtBQUMsUUFBUSxNQUFNLEtBQUM7O2dCQUFqQzs7WUFFQSxTQUFTLFFBQU8sS0FBQyxNQUFNLEVBQUU7Z0JBRXRCOztnQkFDQyxLQUFLLE1BQU0sT0FBTzs7OztnQkFFbEIsS0FBSyxNQUFNLE9BQU87O1lBRXRCLEtBQUssS0FBQyxVQUFVLElBQUksTUFBTSxLQUFDO1lBQzNCLGFBQVMsSUFBSSxLQUFDLE9BQU8sS0FBQyxZQUFZO2dCQUUvQjs7Z0JBQ0MsUUFBUSxNQUFNLEtBQUMsTUFBTSxJQUFFLEtBQUMsSUFBSSxLQUFHLEtBQUMsV0FBUyxLQUFDLGVBQWEsRUFBRSxHQUFHLEtBQUMsZUFBYSxFQUFFLEdBQUcsR0FBRyxLQUFLOztnQkFFL0UsS0FBSyxLQUFDLFFBQVEsTUFBTSxLQUFDLE9BQU8sS0FBQzs7Z0JBQXpDOztnQkFFRzs7Z0JBQ0MsS0FBSyxLQUFDLGVBQWE7Z0JBQ25CLGVBQVUsS0FBQyxlQUFhOzs7O2dCQUV4QixLQUFLLEtBQUM7O1lBRVYsUUFBUSxNQUFNLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxLQUFLOzs7O3NCQUUxQzs7OztRQUVJLEtBQUssS0FBQyxNQUFNO1FBRVosT0FBTyxLQUFDLE9BQU8sS0FBQztRQUNoQixPQUFPLEtBQUMsZUFBYTtRQUNyQixNQUFPLEtBQUMsZUFBYTs0QkFFWCxLQUFLLGlDQUFpQyxLQUFDLE1BQU0sRUFBRTs7O1lBQXJEO2NBRUMsR0FBRyxNQUFNLEtBQUMsYUFBYSxHQUFHLEtBQUMsTUFBTSxFQUFFO2dCQUN4QixLQUFLLEtBQUMsUUFBUSxNQUFNLEtBQUM7O2dCQUFqQzs7WUFFQSxhQUFTLElBQUksS0FBQyxPQUFPLEtBQUMsWUFBWTtnQkFFL0IsS0FBQyxNQUFNLG1CQUFtQjs7Z0JBQ3pCLE1BQU0sS0FBQyxNQUFNOzs7O2dCQUViLE1BQU0sS0FBQyxNQUFNOztZQUVqQixRQUFRLE1BQU0sT0FBSyxLQUFLLEdBQUcsS0FBSyxHQUFHLElBQUksS0FBSzs7NkJBRXRDLEtBQUssb0JBQW9CLEtBQUMsTUFBTSxFQUFFOzs7WUFBeEM7Y0FFQyxHQUFHLE1BQU0sS0FBQyxhQUFhLEdBQUcsS0FBQyxNQUFNLEVBQUU7Z0JBQ3hCLEtBQUssS0FBQyxRQUFRLE1BQU0sS0FBQzs7Z0JBQWpDOztZQUVBLGFBQVMsSUFBSSxLQUFDLE9BQU8sS0FBQyxZQUFZO1lBRWxDLFFBQVEsTUFBTSxPQUFLLElBQUksR0FBRyxJQUFJLEdBQUcsS0FBQyxNQUFNLFVBQVUsS0FBSzs7OztXQW5XbEU7OztlQXFXTSJ9
//# sourceURL=../../../../kode/ked/view/editor/mapscr.kode
