var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var mapview

import kxk from "../../../kxk.js"
let kstr = kxk.kstr
let post = kxk.post

import prof from "../../util/prof.js"
import syntax from "../../util/syntax.js"
import config from "../../util/config.js"

import glyphs from "../../util/img/glyphs.js"

import color from "../../theme/color.js"
import theme from "../../theme/theme.js"

import colorspans from "../../edit/tool/colorspans.js"

import view from "../base/view.js"


mapview = (function ()
{
    _k_.extend(mapview, view)
    mapview["COLS"] = 12
    function mapview (screen, state)
    {
        this.screen = screen
        this.state = state
    
        this["draw"] = this["draw"].bind(this)
        this["drawImages"] = this["drawImages"].bind(this)
        this["lineScale"] = this["lineScale"].bind(this)
        this["rowOfLine"] = this["rowOfLine"].bind(this)
        this["rowPrefix"] = this["rowPrefix"].bind(this)
        this["lineRows"] = this["lineRows"].bind(this)
        this["lineData"] = this["lineData"].bind(this)
        this["hideUnplacedImages"] = this["hideUnplacedImages"].bind(this)
        this["ensureImage"] = this["ensureImage"].bind(this)
        this["createImages"] = this["createImages"].bind(this)
        this["nextImageId"] = this["nextImageId"].bind(this)
        this["imageRowsKey"] = this["imageRowsKey"].bind(this)
        this["imageRows"] = this["imageRows"].bind(this)
        this["imageWidth"] = this["imageWidth"].bind(this)
        this["setScales"] = this["setScales"].bind(this)
        this["setSyntaxSegls"] = this["setSyntaxSegls"].bind(this)
        this["setColors"] = this["setColors"].bind(this)
        this["getColors"] = this["getColors"].bind(this)
        this["getSyntax"] = this["getSyntax"].bind(this)
        this["getSegls"] = this["getSegls"].bind(this)
        this["layout"] = this["layout"].bind(this)
        this["clearImages"] = this["clearImages"].bind(this)
        this["hideImages"] = this["hideImages"].bind(this)
        this["hide"] = this["hide"].bind(this)
        this["show"] = this["show"].bind(this)
        this["resume"] = this["resume"].bind(this)
        this["suspend"] = this["suspend"].bind(this)
        this["reload"] = this["reload"].bind(this)
        mapview.__super__.constructor.call(this,this.screen,this.state.owner() + '.mapview')
        this.setColor('bg',theme.quicky.bg)
        this.imgId = kstr.hash(this.state.name) & ~0xffff
        this.rowOffset = 0
        this.imageCache = new Map()
        this.imgSeq = 0
        this.placedImgs = []
        this.cells.cols = mapview.COLS
        this.colors = null
        this.csz = []
        this.pixelsPerRow = 4
        this.pixelsPerCol = 2
        this.textScale = 4
        this.rowCache = null
        this.rowCacheExt = null
        this.suspended = false
        this.setScales(config.get('scale',{}))
        post.on('config.loaded',(function ()
        {
            return this.setScales(config.get('scale',{}))
        }).bind(this))
    }

    mapview.prototype["reload"] = function ()
    {
        if (this.suspended)
        {
            this.imagesDirty = true
            return
        }
        this.clearImages()
        this.imagesDirty = true
        return post.emit('redraw')
    }

    mapview.prototype["suspend"] = function ()
    {
        return this.suspended = true
    }

    mapview.prototype["resume"] = function ()
    {
        if (!this.suspended)
        {
            return
        }
        this.suspended = false
        return this.imagesDirty = true
    }

    mapview.prototype["show"] = function ()
    {
        return mapview.__super__.show.call(this)
    }

    mapview.prototype["hide"] = function ()
    {
        if (this.hidden())
        {
            return
        }
        this.hideUnplacedImages([])
        return mapview.__super__.hide.call(this)
    }

    mapview.prototype["hideImages"] = function ()
    {
        return this.hideUnplacedImages([])
    }

    mapview.prototype["clearImages"] = function ()
    {
        var t, _82_18_, _82_26_

        if (!this.imgSeq)
        {
            return
        }
        t = ((_82_18_=this.cells) != null ? (_82_26_=_82_18_.screen) != null ? _82_26_.t : undefined : undefined)
        if (!t)
        {
            return
        }
        t.deleteImagesInRange(this.imgId,this.imgId + this.imgSeq)
        this.imageCache.clear()
        this.placedImgs = []
        return this.imgSeq = 0
    }

    mapview.prototype["layout"] = function (x, y, w, h)
    {
        var resized

        resized = x !== this.cells.x || y !== this.cells.y || w !== this.cells.cols || h !== this.cells.rows
        mapview.__super__.layout.call(this,x,y,w,h)
        if (this.hidden())
        {
            return
        }
        if (this.cells.rows < 1)
        {
            return this.hideImages()
        }
        if (this.imagesDirty || resized)
        {
            this.createImages()
            return delete this.imagesDirty
        }
    }

    mapview.prototype["getSegls"] = function ()
    {
        return this.segls
    }

    mapview.prototype["getSyntax"] = function ()
    {
        return this.syntax
    }

    mapview.prototype["getColors"] = function ()
    {
        var _105_26_

        return ((_105_26_=this.colors) != null ? _105_26_ : this.state.s.colors)
    }

    mapview.prototype["setColors"] = function (colors)
    {
        this.colors = colors
        this.clearImages()
        return this.imagesDirty = true
    }

    mapview.prototype["setSyntaxSegls"] = function (ext, segls)
    {
        this.segls = segls
    
        this.syntax = new syntax
        this.syntax.setExt(ext)
        this.syntax.setSegls(this.segls)
        this.rowCache = null
        this.clearImages()
        return this.imagesDirty = true
    }

    mapview.prototype["setScales"] = function (conf)
    {
        this.scaling = (conf != null ? conf.enable : undefined) !== false
        this.scales = (conf != null ? conf : {})
        this.rowCache = null
        this.clearImages()
        return this.imagesDirty = true
    }

    mapview.prototype["imageWidth"] = function ()
    {
        return mapview.COLS * this.csz[0]
    }

    mapview.prototype["imageKey"] = function (line, h)
    {
        return ((_k_.isStr(line)) ? `${h}:${line}` : line)
    }

    mapview.prototype["imageRows"] = function (y)
    {
        var _140_48_

        return [[0,(((_140_48_=(this.getSegls()[y] != null ? this.getSegls()[y].length : undefined)) != null ? _140_48_ : 0)),0]]
    }

    mapview.prototype["imageRowsKey"] = function (y)
    {
        return this.imageRows(y).map(function (r)
        {
            return r.join(' ')
        }).join(',')
    }

    mapview.prototype["nextImageId"] = function ()
    {
        this.imgSeq += 1
        if (this.imgSeq > 60000)
        {
            this.clearImages()
            this.imgSeq = 1
        }
        return this.imgId + this.imgSeq
    }

    mapview.prototype["createImages"] = function ()
    {
        var t

        t = this.cells.screen.t
        if (_k_.empty(t.cellsz))
        {
            return
        }
        if (!_k_.empty(this.csz) && !(_k_.eql(this.csz, t.cellsz)))
        {
            this.clearImages()
        }
        this.rowCache = null
        return this.csz = t.cellsz
    }

    mapview.prototype["ensureImage"] = function (y)
    {
        var data, h, id, img, key, line, rk, t, w

        t = this.cells.screen.t
        line = this.getSegls()[y]
        if (!(line != null))
        {
            return
        }
        h = this.imageHeight(y)
        w = this.imageWidth()
        rk = this.imageRowsKey(y)
        key = this.imageKey(line,h)
        img = this.imageCache.get(key)
        if (img && img.h === h && img.w === w && img.rk === rk)
        {
            img.y = y
            return img.id
        }
        if (img)
        {
            this.imageCache.delete(key)
            t.deleteImage(img.id)
        }
        data = this.lineData(y)
        if (!(data != null ? data.length : undefined))
        {
            return
        }
        this.imageForLine(data,line,y,h)
        id = this.nextImageId()
        t.sendImageData(data,id,w,h)
        this.imageCache.set(key,{id:id,h:h,w:w,y:y,rk:rk})
        return id
    }

    mapview.prototype["hideUnplacedImages"] = function (placed)
    {
        var id, keep, _207_30_

        keep = {}
        var list = _k_.list(placed)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            id = list[_a_]
            keep[id] = true
        }
        var list1 = ((_207_30_=this.placedImgs) != null ? _207_30_ : [])
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            id = list1[_b_]
            if (!keep[id])
            {
                this.cells.screen.t.hideImage(id)
            }
        }
        return this.placedImgs = placed
    }

    mapview.prototype["lineData"] = function (y)
    {
        var bytes, csz, w

        csz = this.cells.screen.t.cellsz
        if (_k_.empty(csz))
        {
            return
        }
        w = mapview.COLS * csz[0]
        bytes = w * this.imageHeight(y) * 3
        if (bytes <= 0)
        {
            return
        }
        return Buffer.alloc(bytes)
    }

    mapview.prototype["lineRows"] = function (y)
    {
        return this.syntax.scaleOfLine(this.scales,this.scaling,y)
    }

    mapview.prototype["rowPrefix"] = function ()
    {
        var li, lines, rows, _233_28_

        if (this.rowCache && this.rowCacheExt === (this.syntax != null ? this.syntax.ext : undefined))
        {
            return this.rowCache
        }
        lines = ((_233_28_=this.getSegls()) != null ? _233_28_ : [])
        rows = [0]
        for (li = 0; li < lines.length; li++)
        {
            rows.push(rows[li] + this.lineRows(li))
        }
        rows
        this.rowCacheExt = (this.syntax != null ? this.syntax.ext : undefined)
        return this.rowCache = rows
    }

    mapview.prototype["rowOfLine"] = function (li)
    {
        var rows

        rows = this.rowPrefix()
        li = _k_.clamp(0,rows.length - 1,li)
        return rows[li]
    }

    mapview.prototype["lineScale"] = function (y)
    {
        return this.lineRows(y)
    }

    mapview.prototype["textLine"] = function (y)
    {
        return this.lineScale(y) >= this.textScale && glyphs.hasScale(this.lineScale(y))
    }

    mapview.prototype["imageHeight"] = function (y)
    {
        return (this.textLine(y) ? this.lineRows(y) * this.pixelsPerRow : this.imageRows(y).length)
    }

    mapview.prototype["lineOffsetPixels"] = function (y)
    {
        return this.rowOfLine(y) * this.pixelsPerRow
    }

    mapview.prototype["imageForLine"] = function (data, line, y, h)
    {
        var a, base, bg, bgSpans, ch, classes, clss, colors, cov, customColor, cx, f, fg, fgSpans, gh, hgt, i, ind, ins, mask, masks, maxX, ox, oy, px, py, re, rows, rs, scale, stride, syntax, w, wrow, x, _275_57_, _276_57_

        scale = this.lineScale(y)
        stride = this.pixelsPerCol * scale
        hgt = (h != null ? h : this.imageHeight(y))
        w = parseInt(data.length / (3 * hgt))
        rows = this.imageRows(y)
        gh = _k_.max(1,parseInt(hgt / rows.length))
        maxX = parseInt(w / stride)
        syntax = this.getSyntax()
        classes = syntax.getClasses(y)
        fgSpans = []
        bgSpans = []
        colors = this.getColors()
        if ((colors != null))
        {
            fgSpans = colorspans.spansForLine((((_275_57_=colors.fg) != null ? _275_57_ : [])),y)
            bgSpans = colorspans.spansForLine((((_276_57_=colors.bg) != null ? _276_57_ : [])),y)
        }
        customColor = function (spans, x, fallback)
        {
            var span

            var list = _k_.list(spans)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                span = list[_a_]
                if ((span[0] <= x && x < span[1]))
                {
                    return color.values(span[2])
                }
            }
            return fallback
        }
        base = this.color.bg
        for (i = 0; i < (w * hgt); i++)
        {
            data[i * 3 + 0] = base[0]
            data[i * 3 + 1] = base[1]
            data[i * 3 + 2] = base[2]
        }
        masks = (this.textLine(y) ? glyphs.forScale(scale) : null)
        for (cx = 0; cx < maxX * rows.length; cx++)
        {
            wrow = parseInt(cx / maxX)
            ;[rs,re,ind] = rows[wrow]
            ox = (cx % maxX) * stride
            oy = wrow * gh
            x = rs + (cx % maxX) - ind
            ins = x >= rs && x < re
            ch = (ins ? line[x] : null)
            bg = ((ins || (x >= re && wrow === rows.length - 1)) ? customColor(bgSpans,x,base) : base)
            for (py = 0; py < gh; py++)
            {
                for (px = 0; px < stride; px++)
                {
                    i = (((oy + py) * w) + (ox + px)) * 3
                    data[i + 0] = bg[0]
                    data[i + 1] = bg[1]
                    data[i + 2] = bg[2]
                }
            }
            if (!!_k_.empty(ch) || ch === ' ')
            {
                continue
            }
            f = 0.7
            if (scale >= this.textScale)
            {
                f = 1
            }
            clss = classes[x]
            clss = (clss != null ? clss : 'text')
            if (_k_.in('bang',clss))
            {
                f = 2
            }
            if (_k_.in(ch,'0█'))
            {
                if (_k_.in('header',clss))
                {
                    f = 2.0
                }
            }
            fg = syntax.getColor(x,y,clss)
            fg = fg.map(function (v)
            {
                return _k_.clamp(0,255,parseInt(f * v))
            })
            fg = customColor(fgSpans,x,fg)
            mask = (masks != null ? masks[ch] : undefined)
            if ((mask != null))
            {
                for (py = 0; py < gh; py++)
                {
                    for (px = 0; px < stride; px++)
                    {
                        cov = mask[py * stride + px]
                        if (cov === 0)
                        {
                            continue
                        }
                        i = (((oy + py) * w) + (ox + px)) * 3
                        if (cov === 255)
                        {
                            data[i + 0] = fg[0]
                            data[i + 1] = fg[1]
                            data[i + 2] = fg[2]
                        }
                        else
                        {
                            a = cov / 255
                            data[i + 0] = parseInt(fg[0] * a + bg[0] * (1 - a))
                            data[i + 1] = parseInt(fg[1] * a + bg[1] * (1 - a))
                            data[i + 2] = parseInt(fg[2] * a + bg[2] * (1 - a))
                        }
                    }
                }
            }
            else
            {
                for (py = 0; py < gh; py++)
                {
                    for (px = 0; px < stride; px++)
                    {
                        i = (((oy + py) * w) + (ox + px)) * 3
                        data[i + 0] = fg[0]
                        data[i + 1] = fg[1]
                        data[i + 2] = fg[2]
                    }
                }
            }
        }
    }

    mapview.prototype["drawImages"] = function ()
    {
        var id, mapH, placed, py, rh, t, w, y, y1, y2

        t = this.cells.screen.t
        if (_k_.empty(t.pixels) || this.hidden() || this.collapsed())
        {
            return
        }
        if (_k_.empty(this.csz))
        {
            return
        }
        w = this.cells.cols * this.csz[0]
        mapH = (this.cells.rows - this.rowOffset) * this.csz[1]
        placed = []
        for (y = 0; y < this.getSegls().length; y++)
        {
            py = this.lineOffsetPixels(y)
            if (py >= mapH)
            {
                break
            }
            rh = this.lineRows(y) * this.pixelsPerRow
            y1 = _k_.max(0,py)
            y2 = _k_.min(mapH,(py + rh))
            if (y2 <= y1)
            {
                continue
            }
            id = this.ensureImage(y)
            if (!id)
            {
                continue
            }
            if (this.textLine(y))
            {
                t.placeImageSlice(id,this.cells.x,this.cells.y + this.rowOffset,y1,(y1 - py),(y2 - y1),w)
            }
            else
            {
                t.placeLineImage(id,this.cells.x,this.cells.y + this.rowOffset,y1,(y2 - y1),w)
            }
            placed.push(id)
        }
        return this.hideUnplacedImages(placed)
    }

    mapview.prototype["draw"] = function ()
    {
        if (this.hidden() || this.collapsed())
        {
            return
        }
        this.cells.fill_rect(0,0,this.cells.cols - 1,this.cells.rows - 1,' ',null,this.color.bg)
        return this.drawImages()
    }

    return mapview
})()

export default mapview;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFwdmlldy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9lZGl0b3IvbWFwdmlldy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFTO0lBQUs7O09BQ0wsV0FBWDtPQUFnQixhQUFoQjtPQUF1QixhQUF2Qjs7T0FDVyxhQUFBOztPQUNBLFlBQVo7T0FBa0IsWUFBbEI7O09BQ1ksaUJBQVA7O09BQ08sV0FBZjs7O0FBQ04sV0FBRDs7d0JBQVM7SUFNTCxTQUFDLFNBQU07YUFFUCxTQUFJLFFBQVE7O1FBQVQ7UUFBUTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O2dEQUVELEtBQUMsT0FBTyxLQUFDLE1BQU0sVUFBVTtRQUUvQixLQUFDLFNBQVMsS0FBSyxNQUFNLE9BQU87UUFFNUIsS0FBQyxRQUFlLEtBQUssS0FBSyxLQUFDLE1BQU0sU0FBUztRQUMxQyxLQUFDLFlBQWU7UUFDaEIsS0FBQyxpQkFBbUI7UUFDcEIsS0FBQyxTQUFlO1FBQ2hCLEtBQUM7UUFDRCxLQUFDLE1BQU0sT0FBUyxRQUFRO1FBQ3hCLEtBQUMsU0FBZTtRQUVoQixLQUFDO1FBQ0QsS0FBQyxlQUFlO1FBQ2hCLEtBQUMsZUFBZTtRQUNoQixLQUFDLFlBQWU7UUFFaEIsS0FBQyxXQUFlO1FBQ2hCLEtBQUMsY0FBZTtRQUNoQixLQUFDLFlBQWU7UUFFaEIsS0FBQyxVQUFVLE9BQU8sSUFBSTtRQUV0QixLQUFLLEdBQUc7O21CQUFtQixLQUFDLFVBQVUsT0FBTyxJQUFJOzs7O3VCQUdyRDs7WUFFTyxLQUFDOztZQUNBLEtBQUMsY0FBYzs7O1FBR25CLEtBQUM7UUFDRCxLQUFDLGNBQWM7ZUFFZixLQUFLLEtBQUs7Ozt1QkFFZDs7ZUFBWSxLQUFDLFlBQVk7Ozt1QkFFekI7O2FBRWMsS0FBQzs7OztRQUVYLEtBQUMsWUFBWTtlQUNiLEtBQUMsY0FBYzs7O3VCQUVuQjs7Ozs7dUJBSUE7O1lBRVUsS0FBQzs7OztRQUVQLEtBQUM7Ozs7dUJBSUw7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
