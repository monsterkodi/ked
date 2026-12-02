var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function () { var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, min: function () { var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isArr: function (o) {return Array.isArray(o)}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import belt from "../tool/belt.js"
import sue from "../tool/sue.js"

export default function ()
{
    return {isWrapped:(function (li)
    {
        var r, _46_27_

        if ((this.rectree != null))
        {
            return false
        }
        var list = _k_.list(this.wrap.ranges)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            r = list[_a_]
            if ((r[0] <= li && li <= r[1]))
            {
                return true
            }
        }
        return false
    }).bind(this),setWrapRanges:(function (ranges)
    {
        this.wrap.ranges = this.wrapMerge(ranges)
        this.rowCache = null
        return this.emit('wrap.changed')
    }).bind(this),wrapMerge:(function (ranges)
    {
        var merged, r, sorted

        sorted = ranges.filter(function (r)
        {
            return r[0] <= r[1]
        }).map(function (r)
        {
            return [r[0],r[1]]
        }).sort(function (a, b)
        {
            return a[0] - b[0]
        })
        merged = []
        var list = _k_.list(sorted)
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            r = list[_b_]
            if (merged.length && r[0] <= merged.slice(-1)[0][1] + 1)
            {
                merged.slice(-1)[0][1] = _k_.max(merged.slice(-1)[0][1],r[1])
            }
            else
            {
                merged.push(r)
            }
        }
        return merged
    }).bind(this),toggleWrap:(function ()
    {
        var indices, _72_39_

        if (!this.wrappable || (this.rectree != null))
        {
            return
        }
        indices = belt.lineIndicesForRangesOrPositions(this.s.selections,this.s.cursors)
        if (_k_.empty(indices))
        {
            return
        }
        if (indices.every((function (i)
            {
                return this.isWrapped(i)
            }).bind(this)))
        {
            return this.setWrapRanges(belt.lineRangesWithoutIndices(this.wrap.ranges,indices))
        }
        else
        {
            return this.setWrapRanges(this.wrap.ranges.concat(indices.map(function (i)
            {
                return [i,i]
            })))
        }
    }).bind(this),toggleWrapAll:(function ()
    {
        var all, _84_39_

        if (!this.wrappable || (this.rectree != null))
        {
            return
        }
        all = [[0,this.s.lines.length - 1]]
        return this.setWrapRanges(((_k_.eql(this.wrap.ranges, all)) ? [] : all))
    }).bind(this),toggleWrapWord:(function ()
    {
        if (!this.wrappable)
        {
            return
        }
        this.wrap.word = !this.wrap.word
        this.rowCache = null
        return this.emit('wrap.changed')
    }).bind(this),adjustWrap:(function (oldLines, newLines)
    {
        var base, d, newLen, next, oldLen, pre, q, r, suf, wrapped

        if (_k_.empty(this.wrap.ranges))
        {
            return
        }
        if (oldLines === newLines)
        {
            return
        }
        oldLen = oldLines.length
        newLen = newLines.length
        pre = 0
        while (pre < oldLen && pre < newLen && _k_.eql(oldLines[pre], newLines[pre]))
        {
            pre += 1
        }
        suf = 0
        while (suf < oldLen - pre && suf < newLen - pre && _k_.eql(oldLines[oldLen - 1 - suf], newLines[newLen - 1 - suf]))
        {
            suf += 1
        }
        q = oldLen - suf
        d = newLen - oldLen
        base = (q > pre ? pre : _k_.max(0,pre - 1))
        wrapped = this.isWrapped(base)
        next = []
        var list = _k_.list(this.wrap.ranges)
        for (var _c_ = 0; _c_ < list.length; _c_++)
        {
            r = list[_c_]
            if (r[0] < pre)
            {
                next.push([r[0],_k_.min(r[1],pre - 1)])
            }
            if (r[1] >= q)
            {
                next.push([_k_.max(r[0],q) + d,r[1] + d])
            }
        }
        if (wrapped)
        {
            next.push([pre,q + d - 1])
        }
        this.wrap.ranges = this.wrapMerge(next)
        return this.rowCache = null
    }).bind(this),wrapsAll:(function ()
    {
        var n, _130_30_

        n = this.s.lines.length
        return n > 0 && !(this.rectree != null) && _k_.eql(this.wrap.ranges, [[0,n - 1]])
    }).bind(this),lineRuns:(function (li)
    {
        var _134_33_, _134_36_

        if (!((_134_33_=this.cells.screen) != null ? (_134_36_=_134_33_.t) != null ? _134_36_.textSizing : undefined : undefined))
        {
            return []
        }
        if (this.lineScale(li) !== 1)
        {
            return []
        }
        return this.scaleRunsForLine(li)
    }).bind(this),lineCells:(function (li, line)
    {
        return sue.cellPositionsForLine([(line != null ? line : this.s.lines[li])],0,this.lineRuns(li))
    }).bind(this),lineLayout:(function (li, line)
    {
        var cached, cells, cols, indent, key, layout, runs, scale, wrapped, _143_31_, _151_21_

        line = (line != null ? line : ((_143_31_=this.s.lines[li]) != null ? _143_31_ : []))
        runs = this.lineRuns(li)
        wrapped = this.isWrapped(li)
        scale = this.lineScale(li)
        cols = _k_.max(1,parseInt(this.cells.cols / scale))
        indent = (wrapped ? this.lineWrapIndent(li,line,cols) : 0)
        key = (wrapped ? `${cols} ${this.wrap.word} ${indent} ${runs.join(' ')}` : `- ${runs.join(' ')}`)
        this.wrapLayouts = ((_151_21_=this.wrapLayouts) != null ? _151_21_ : new WeakMap())
        if (_k_.isArr(line))
        {
            cached = this.wrapLayouts.get(line)
            if ((cached != null ? cached.key : undefined) === key)
            {
                return cached.layout
            }
        }
        cells = sue.cellPositionsForLine([line],0,runs)
        if (wrapped)
        {
            layout = this.wrapLayout(line,cells,cols,this.wrap.word,indent)
        }
        else
        {
            layout = {starts:[0],cells:cells,indent:0,len:line.length}
        }
        if (_k_.isArr(line))
        {
            this.wrapLayouts.set(line,{key:key,layout:layout})
        }
        return layout
    }).bind(this),lineWrapIndent:(function (li, line, cols)
    {
        var clss, same

        same = line === this.s.lines[li]
        clss = (function (gi)
        {
            var _170_37_

            return (same ? (this.syntax != null ? this.syntax.getClass(gi,li) : undefined) : null)
        }).bind(this)
        return this.wrapIndent(line,cols,clss)
    }).bind(this),lineRows:(function (li)
    {
        return this.lineLayout(li).starts.length
    }).bind(this),lineCell:(function (x, li)
    {
        var cx, scale, wrow

        scale = this.lineScale(li)
        ;[wrow,cx] = this.rowCol(x,li)
        return [cx * scale,wrow * scale]
    }).bind(this),rowCol:(function (x, li)
    {
        var col, wrow

        ;[col,wrow] = this.wrapCell(this.lineLayout(li),x)
        return [wrow,col]
    }).bind(this),posInRow:(function (li, wrow, col)
    {
        return this.wrapPos(this.lineLayout(li),wrow,_k_.max(0,col))[0]
    }).bind(this),hasWrap:(function ()
    {
        var _190_28_

        return !(this.rectree != null) && !_k_.empty(this.wrap.ranges)
    }).bind(this),wrapCols:(function (li)
    {
        return _k_.max(1,parseInt(this.cells.cols / this.lineScale(li)))
    }).bind(this),cursorKey:(function (c)
    {
        var _194_44_, _194_56_

        return `${c[0]} ${c[1]} ${((_194_44_=c[2]) != null ? _194_44_ : 0)} ${((_194_56_=c[3]) != null ? _194_56_ : 0)}`
    }).bind(this),indexOfCursor:(function (pos, cursors)
    {
        var key

        key = this.cursorKey(pos)
        return cursors.findIndex((function (c)
        {
            return this.cursorKey(c) === key
        }).bind(this))
    }).bind(this),cursorOffsetAt:(function (i)
    {
        var o, _205_18_

        o = this.cursorOffsets
        if (!(o != null ? o.offs : undefined) || o.cursors !== this.s.cursors)
        {
            return [0,0]
        }
        return ((_205_18_=o.offs[i]) != null ? _205_18_ : [0,0])
    }).bind(this),mainCursorOffset:(function ()
    {
        return this.cursorOffsetAt(this.s.main)
    }).bind(this),cursorAt:(function (i)
    {
        var c, dx, dy, _211_54_

        c = ((_211_54_=this.s.cursors[_k_.clamp(0,this.s.cursors.length - 1,i)]) != null ? _211_54_ : [0,0])
        ;[dx,dy] = this.cursorOffsetAt(i)
        return [c[0],c[1],dx,dy]
    }).bind(this),allCursorsWithOffsets:(function ()
    {
        return this.s.cursors.map((function (c, i)
        {
            return this.cursorAt(i)
        }).bind(this))
    }).bind(this),offsetsOfCursors:(function (cursors)
    {
        var offs

        offs = cursors.map(function (c)
        {
            return (c.length > 2 ? [c[2],c[3]] : null)
        })
        if (offs.some(function (o)
            {
                return (o != null)
            }))
        {
            return offs
        }
        return null
    }).bind(this),inheritCursorOffsets:(function (cursors)
    {
        var c, i, key, o, off, pool, _232_26_

        o = this.cursorOffsets
        if (!(o != null ? o.offs : undefined) || o.cursors !== this.s.cursors)
        {
            return cursors
        }
        pool = {}
        var list = _k_.list(this.s.cursors)
        for (i = 0; i < list.length; i++)
        {
            c = list[i]
            if (off = o.offs[i])
            {
                key = `${c[0]} ${c[1]}`
                pool[key] = ((_232_26_=pool[key]) != null ? _232_26_ : [])
                pool[key].push(off)
            }
        }
        return cursors.map(function (c)
        {
            var list

            if (c.length > 2)
            {
                return c
            }
            list = pool[`${c[0]} ${c[1]}`]
            if (!(list != null ? list.length : undefined))
            {
                return c
            }
            off = list.shift()
            return [c[0],c[1],off[0],off[1]]
        })
    }).bind(this),normalizeCursors:(function (cursors, maxY)
    {
        var c, cs, out

        if (_k_.empty(cursors))
        {
            return []
        }
        cs = cursors.map(function (a)
        {
            var c

            c = [_k_.max(0,a[0]),_k_.clamp(0,maxY,a[1])]
            if (a.length > 3 && (a[2] !== 0 || a[3] !== 0))
            {
                c.push(a[2],a[3])
            }
            return c
        })
        cs.sort(function (a, b)
        {
            var _251_108_, _251_66_, _251_79_, _251_95_

            return (a[1] - b[1]) || (a[0] - b[0]) || ((((_251_66_=a[3]) != null ? _251_66_ : 0)) - (((_251_79_=b[3]) != null ? _251_79_ : 0))) || ((((_251_95_=a[2]) != null ? _251_95_ : 0)) - (((_251_108_=b[2]) != null ? _251_108_ : 0)))
        })
        out = [cs[0]]
        var list = _k_.list(cs.slice(1))
        for (var _e_ = 0; _e_ < list.length; _e_++)
        {
            c = list[_e_]
            if (!(_k_.eql(c, out.slice(-1)[0])))
            {
                out.push(c)
            }
        }
        return out
    }).bind(this),cursorCell:(function (c)
    {
        var col, dx, dy, scale, wrow, x, y

        if (_k_.isNum(c))
        {
            c = this.cursorAt(c)
        }
        ;[x,y,dx,dy] = c
        dx = (dx != null ? dx : 0)
        dy = (dy != null ? dy : 0)
        scale = this.lineScale(y)
        ;[col,wrow] = this.wrapCell(this.lineLayout(y),x,dx,dy)
        return [col * scale,wrow * scale]
    }).bind(this),linesAndCursorsWithoutGaps:(function (text = '')
    {
        var apart, c, cursors, dx, dy, line, lines, pads, sep, shifted, x, y, _279_24_, _280_45_

        cursors = this.allCursorsWithOffsets()
        apart = !(_k_.in('\n',text)) && !(_k_.in(text.slice(-1)[0],[' ','\t']))
        pads = {}
        var list = _k_.list(cursors)
        for (var _f_ = 0; _f_ < list.length; _f_++)
        {
            c = list[_f_]
            ;[x,y,dx,dy] = c
            if (dy < 0)
            {
                sep = ((apart && (this.s.lines[y][x] != null) && !(_k_.in(this.s.lines[y][x],[' ','\t']))) ? 1 : 0)
                if (dx + sep <= 0)
                {
                    continue
                }
                pads[y] = ((_279_24_=pads[y]) != null ? _279_24_ : {})
                pads[y][x] = _k_.max((((_280_45_=pads[y][x]) != null ? _280_45_ : 0)),dx + sep)
            }
        }
        if (_k_.empty(pads))
        {
            return [this.s.lines,this.allCursors()]
        }
        lines = this.s.lines.asMutable()
        var list1 = _k_.list(Object.keys(pads))
        for (var _10_ = 0; _10_ < list1.length; _10_++)
        {
            y = list1[_10_]
            line = Array.from(lines[y])
            var list2 = _k_.list(Object.keys(pads[y]).map(Number).sort(function (a, b)
            {
                return b - a
            }))
            for (var _11_ = 0; _11_ < list2.length; _11_++)
            {
                x = list2[_11_]
                line.splice(x,0,...Array(pads[y][x]).fill(' '))
            }
            lines[y] = line
        }
        shifted = cursors.map(function (c)
        {
            var gap, p, q, shift

            ;[x,y,dx,dy] = c
            if (!pads[y])
            {
                return [x,y]
            }
            gap = dy < 0 && dx > 0
            shift = 0
            for (q in pads[y])
            {
                p = pads[y][q]
                q = Number(q)
                if (q < x || (q === x && dy >= 0))
                {
                    shift += p
                }
            }
            return [x + shift + ((gap ? dx : 0)),y]
        })
        return [lines,shifted]
    }).bind(this),cursorsWithAffinity:(function (cursors)
    {
        return cursors.map((function (c)
        {
            var layout, wrow

            if (!this.isWrapped(c[1]))
            {
                return [c[0],c[1],0,0]
            }
            layout = this.lineLayout(c[1])
            wrow = this.wrapRowOf(layout,c[0])
            if (wrow > 0 && layout.starts[wrow] === c[0])
            {
                return [c[0],c[1],0,-1]
            }
            return [c[0],c[1],0,0]
        }).bind(this))
    }).bind(this),setMainCursorAtCell:(function (col, row)
    {
        var dx, dy, x, y

        ;[[x,y],[dx,dy]] = this.posAndOffsetForCell(col,row)
        return this.setCursors([[x,y,dx,dy]])
    }).bind(this),rowMove:(function (c, dir)
    {
        var base, bol, col, dx, dy, e, eol, final, ind, layout, s, wrow, x, y

        ;[x,y,dx,dy] = c
        dx = (dx != null ? dx : 0)
        dy = (dy != null ? dy : 0)
        layout = this.lineLayout(y)
        ;[col,wrow] = this.wrapCell(layout,x,dx,dy)
        s = layout.starts[wrow]
        e = this.wrapRowEnd(layout,wrow)
        final = wrow === layout.starts.length - 1
        bol = [s,y,0,0]
        eol = (final ? [layout.len,y,0,0] : [e,y,0,-1])
        ind = _k_.min(e,belt.numIndent(this.s.lines[y]))
        base = this.wrapRowIndent(layout,wrow)
        if (wrow > 0 && base > 0 && col === base)
        {
            bol = [s,y,-base,0]
        }
        switch (dir)
        {
            case 'bol':
                return bol

            case 'eol':
                return eol

            case 'ind_bol':
                if (wrow > 0)
                {
                    return bol
                }
                return (x > ind ? [ind,y,0,0] : bol)

            case 'ind_eol':
                if (wrow > 0)
                {
                    return eol
                }
                return (x < ind ? [ind,y,0,0] : eol)

        }

    }).bind(this),rowStep:(function (c, dir, count = 1)
    {
        var col, dx, dy, i, li, n, ndx, ndy, nx, sc, wrow, x, y

        ;[x,y,dx,dy] = c
        dx = (dx != null ? dx : 0)
        dy = (dy != null ? dy : 0)
        ;[col,wrow] = this.wrapCell(this.lineLayout(y),x,dx,dy)
        sc = col * this.lineScale(y)
        li = y
        n = this.s.lines.length
        for (i = 0; i < count; i++)
        {
            if (dir < 0)
            {
                if (wrow > 0)
                {
                    wrow -= 1
                }
                else if (li > 0)
                {
                    li -= 1
                    wrow = this.lineRows(li) - 1
                }
            }
            else
            {
                if (wrow < this.lineRows(li) - 1)
                {
                    wrow += 1
                }
                else if (li < n - 1)
                {
                    li += 1
                    wrow = 0
                }
            }
        }
        col = parseInt(sc / this.lineScale(li))
        if (this.wrapsAll())
        {
            col = _k_.min(col,this.wrapCols(li))
        }
        ;[nx,ndx,ndy] = this.wrapPos(this.lineLayout(li),wrow,col)
        return [nx,li,ndx,ndy]
    }).bind(this),rowSide:(function (c, dir)
    {
        var atEnd, col, dx, dy, e, final, layout, wrow, x, y

        ;[x,y,dx,dy] = c
        dx = (dx != null ? dx : 0)
        dy = (dy != null ? dy : 0)
        layout = this.lineLayout(y)
        ;[col,wrow] = this.wrapCell(layout,x,dx,dy)
        final = wrow === layout.starts.length - 1
        e = this.wrapRowEnd(layout,wrow)
        atEnd = dy < 0 || (final && x >= layout.len)
        if (dir === 'right')
        {
            if (this.wrapsAll() && col >= this.wrapCols(y))
            {
                return [x,y,dx,dy]
            }
            if (dx < 0)
            {
                return [x,y,dx + 1,dy]
            }
            if (atEnd && final)
            {
                return [x + 1,y,0,0]
            }
            if (atEnd)
            {
                return [x,y,dx + 1,dy]
            }
            if (!final && x + 1 === e)
            {
                return [e,y,0,-1]
            }
            return [x + 1,y,0,0]
        }
        if (col === 0)
        {
            return [x,y,dx,dy]
        }
        if (dy < 0 && dx > 0)
        {
            return [x,y,dx - 1,dy]
        }
        if (wrow > 0 && x === layout.starts[wrow] && dx <= 0)
        {
            return [x,y,dx - 1,0]
        }
        return [x - 1,y,0,0]
    }).bind(this),rowOfCursor:(function (c)
    {
        var col, dx, dy, wrow, x, y

        ;[x,y,dx,dy] = c
        dx = (dx != null ? dx : 0)
        dy = (dy != null ? dy : 0)
        ;[col,wrow] = this.wrapCell(this.lineLayout(y),x,dx,dy)
        return [y,wrow]
    }).bind(this),rowRange:(function (y, wrow)
    {
        var layout

        layout = this.lineLayout(y)
        return [layout.starts[wrow],y,this.wrapRowEnd(layout,wrow),y]
    }).bind(this),rowEndCursor:(function (y, wrow)
    {
        var layout

        layout = this.lineLayout(y)
        if (wrow === layout.starts.length - 1)
        {
            return [layout.len,y,0,0]
        }
        return [this.wrapRowEnd(layout,wrow),y,0,-1]
    }).bind(this),nextRow:(function (y, wrow)
    {
        if (wrow + 1 < this.lineRows(y))
        {
            return [y,wrow + 1]
        }
        if (y + 1 < this.s.lines.length)
        {
            return [y + 1,0]
        }
        return null
    }).bind(this),prevRow:(function (y, wrow)
    {
        if (wrow > 0)
        {
            return [y,wrow - 1]
        }
        if (y > 0)
        {
            return [y - 1,this.lineRows(y - 1) - 1]
        }
        return null
    }).bind(this),rangeContains:(function (rng, sub)
    {
        var before

        before = function (a, b)
        {
            return a[1] < b[1] || (a[1] === b[1] && a[0] <= b[0])
        }
        return before([rng[0],rng[1]],[sub[0],sub[1]]) && before([sub[2],sub[3]],[rng[2],rng[3]])
    }).bind(this),isSpanRange:(function (rng)
    {
        var ends, layout, starts

        if (rng[1] !== rng[3] || !this.isWrapped(rng[1]))
        {
            return belt.isSpanLineRange(this.s.lines,rng)
        }
        layout = this.lineLayout(rng[1])
        starts = _k_.in(rng[0],layout.starts)
        ends = rng[2] >= layout.len || (rng[2] > rng[0] && _k_.in(rng[2],layout.starts))
        return !(starts && ends)
    }).bind(this),rowMovedCursor:(function (i, dir, opt)
    {
        var c, ind, line, ry, wrow, x, y, _454_48_, _458_42_

        c = this.cursorAt(i)
        ;[x,y] = c
        switch (dir)
        {
            case 'up':
                return this.rowStep(c,-1,((_454_48_=(opt != null ? opt.count : undefined)) != null ? _454_48_ : 1))

            case 'down':
                [ry,wrow] = this.rowOfCursor(c)
                if (!this.nextRow(ry,wrow))
                {
                    return [this.s.lines[y].length,y,0,0]
                }
                return this.rowStep(c,1,((_458_42_=(opt != null ? opt.count : undefined)) != null ? _458_42_ : 1))

            case 'left':
            case 'right':
                if (!(opt != null ? opt.jump : undefined) && this.isWrapped(y))
                {
                    return this.rowSide(c,dir)
                }
                return [x + belt.numCharsFromPosToWordOrPunctInDirection(this.s.lines,[x,y],dir,opt),y,0,0]

        }

        if (this.isWrapped(y))
        {
            return this.rowMove(c,dir)
        }
        line = this.s.lines[y]
        ind = belt.numIndent(line)
        switch (dir)
        {
            case 'bol':
                return [0,y,0,0]

            case 'eol':
                return [line.length,y,0,0]

            case 'ind_bol':
                return [((x > ind ? ind : 0)),y,0,0]

            case 'ind_eol':
                return [((x < ind ? ind : line.length)),y,0,0]

        }

    }).bind(this),moveCursorsAndSelectRows:(function (dir, opt)
    {
        var cursors, sels

        if (_k_.empty(this.anchors))
        {
            this.anchors = this.allCursorsWithOffsets()
            this.anchorSelections = this.s.selections.asMutable()
        }
        cursors = this.s.cursors.map((function (c, i)
        {
            return this.rowMovedCursor(i,dir,opt)
        }).bind(this))
        sels = this.anchorSelections.concat(this.anchors.map(function (a, i)
        {
            return belt.rangeFromStartToEnd([a[0],a[1]],[cursors[i][0],cursors[i][1]])
        }))
        this.setSelections(sels)
        return this.setCursors(cursors,{adjust:'topBotDelta',keepAnchors:true})
    }).bind(this),selectMoreRows:(function ()
    {
        var c, cursors, idx, nx, re, rr, sels, wrow, y

        sels = this.s.selections.map(function (r)
        {
            return [r[0],r[1],r[2],r[3]]
        })
        cursors = []
        var list = _k_.list(this.allCursorsWithOffsets())
        for (var _12_ = 0; _12_ < list.length; _12_++)
        {
            c = list[_12_]
            ;[y,wrow] = this.rowOfCursor(c)
            rr = this.rowRange(y,wrow)
            idx = sels.findIndex((function (r)
            {
                return this.rangeContains(r,rr)
            }).bind(this))
            if (idx < 0)
            {
                sels.push(rr)
                cursors.push(this.rowEndCursor(y,wrow))
            }
            else if (nx = this.nextRow(y,wrow))
            {
                re = this.rowRange(nx[0],nx[1])
                sels[idx][2] = re[2]
                sels[idx][3] = re[3]
                cursors.push(this.rowEndCursor(nx[0],nx[1]))
            }
            else
            {
                cursors.push(c)
            }
        }
        this.setSelections(sels)
        return this.setCursors(cursors,{main:-1})
    }).bind(this),selectLessRows:(function ()
    {
        var c, cursors, idx, pe, pv, rr, sel, sels, wrow, y

        sels = this.s.selections.map(function (r)
        {
            return [r[0],r[1],r[2],r[3]]
        })
        cursors = []
        var list = _k_.list(this.allCursorsWithOffsets())
        for (var _13_ = 0; _13_ < list.length; _13_++)
        {
            c = list[_13_]
            ;[y,wrow] = this.rowOfCursor(c)
            rr = this.rowRange(y,wrow)
            idx = sels.findIndex((function (r)
            {
                return this.rangeContains(r,rr)
            }).bind(this))
            if (idx < 0)
            {
                cursors.push(c)
                continue
            }
            sel = sels[idx]
            pv = this.prevRow(y,wrow)
            if (pv && this.rangeContains(sel,this.rowRange(pv[0],pv[1])))
            {
                pe = this.rowRange(pv[0],pv[1])
                sel[2] = pe[2]
                sel[3] = pe[3]
                cursors.push(this.rowEndCursor(pv[0],pv[1]))
            }
            else
            {
                sels.splice(idx,1)
                cursors.push([sel[0],sel[1],0,0])
            }
        }
        this.setSelections(sels)
        return this.setCursors(cursors,{main:-1})
    }).bind(this),selectRowAt:(function (x, y)
    {
        var e, ey, s, sy, wrow

        wrow = this.rowOfCursor([x,y,0,0])[1]
        ;[s,sy,e,ey] = this.rowRange(y,wrow)
        return this.select([s,y],[e,y])
    }).bind(this),cursorRowRanges:(function ()
    {
        var c, rngs, seen, wrow, y

        seen = new Set()
        rngs = []
        var list = _k_.list(this.allCursorsWithOffsets())
        for (var _14_ = 0; _14_ < list.length; _14_++)
        {
            c = list[_14_]
            ;[y,wrow] = this.rowOfCursor(c)
            if (seen.has(`${y} ${wrow}`))
            {
                continue
            }
            seen.add(`${y} ${wrow}`)
            rngs.push(this.rowRange(y,wrow))
        }
        return rngs.sort(function (a, b)
        {
            return (a[1] - b[1]) || (a[0] - b[0])
        })
    }).bind(this),selectCursorRows:(function ()
    {
        return this.setSelections(this.cursorRowRanges(),true)
    }).bind(this),rowBlocks:(function ()
    {
        var bl, blocks, c, r, rows, wrow, wrow1, wrow2, wrows, y, _571_27_, _579_24_

        rows = {}
        if (!_k_.empty(this.s.selections))
        {
            var list = _k_.list(this.s.selections)
            for (var _15_ = 0; _15_ < list.length; _15_++)
            {
                r = list[_15_]
                if (r[1] !== r[3] || !this.isWrapped(r[1]))
                {
                    return null
                }
                wrow1 = this.rowOfCursor([r[0],r[1],0,0])[1]
                wrow2 = this.rowOfCursor([r[2],r[1],0,-1])[1]
                if (wrow1 === 0)
                {
                    return null
                }
                rows[r[1]] = ((_571_27_=rows[r[1]]) != null ? _571_27_ : [])
                for (wrow = wrow1; wrow <= _k_.max(wrow1,wrow2); wrow++)
                {
                    rows[r[1]].push(wrow)
                }
            }
        }
        else
        {
            var list1 = _k_.list(this.allCursorsWithOffsets())
            for (var _16_ = 0; _16_ < list1.length; _16_++)
            {
                c = list1[_16_]
                if (!this.isWrapped(c[1]))
                {
                    return null
                }
                ;[y,wrow] = this.rowOfCursor(c)
                if (wrow === 0)
                {
                    return null
                }
                rows[y] = ((_579_24_=rows[y]) != null ? _579_24_ : [])
                rows[y].push(wrow)
            }
        }
        blocks = {}
        for (y in rows)
        {
            wrows = rows[y]
            wrows = Array.from(new Set(wrows)).sort(function (a, b)
            {
                return a - b
            })
            bl = []
            var list2 = _k_.list(wrows)
            for (var _17_ = 0; _17_ < list2.length; _17_++)
            {
                wrow = list2[_17_]
                if (!_k_.empty((bl)) && bl.slice(-1)[0][1] === wrow - 1)
                {
                    bl.slice(-1)[0][1] = wrow
                }
                else
                {
                    bl.push([wrow,wrow])
                }
            }
            blocks[y] = bl
        }
        return blocks
    }).bind(this),rowUnits:(function (y, blocks)
    {
        var blk, ce, e, layout, line, n, s, units, wrow, wrow2

        layout = this.lineLayout(y)
        line = this.s.lines[y]
        n = layout.starts.length
        units = []
        wrow = 0
        while (wrow < n)
        {
            blk = blocks.find(function (b)
            {
                return b[0] === wrow
            })
            wrow2 = (blk ? blk[1] : wrow)
            s = layout.starts[wrow]
            e = ((wrow2 + 1 < n) ? layout.starts[wrow2 + 1] : line.length)
            ce = e
            while (ce > s && _k_.in(line[ce - 1],[' ','\t']))
            {
                ce -= 1
            }
            units.push({c:[s,ce],t:[ce,e],block:(blk != null)})
            wrow = wrow2 + 1
        }
        return units
    }).bind(this),rowMapX:(function (remap, oldX)
    {
        var i, p

        var list = _k_.list(remap.items)
        for (i = 0; i < list.length; i++)
        {
            p = list[i]
            if (p.content && !p.skip && (p.a <= oldX && oldX < p.b))
            {
                return remap.at[i] + oldX - p.a
            }
        }
        var list1 = _k_.list(remap.items)
        for (i = 0; i < list1.length; i++)
        {
            p = list1[i]
            if (p.content && !p.skip && oldX === p.b)
            {
                return remap.at[i] + oldX - p.a
            }
        }
        var list2 = _k_.list(remap.items)
        for (i = 0; i < list2.length; i++)
        {
            p = list2[i]
            if (!p.text && !p.content && (p.a <= oldX && oldX < p.b))
            {
                return remap.at[i] + oldX - p.a
            }
        }
        return remap.len
    }).bind(this),rebuildRows:(function (blocks, swap, dir)
    {
        var at, bl, carry, cl, cursors, i, index, items, j, l, line, lines, mapPos, maps, out, p, result, sels, sep, split, tmp, u, units, y, _661_41_

        lines = this.s.lines.asMutable()
        maps = {}
        carry = {}
        for (y in blocks)
        {
            bl = blocks[y]
            y = Number(y)
            units = this.rowUnits(y,bl)
            line = Array.from(this.s.lines[y])
            items = []
            if (swap)
            {
                split = dir === 'down' && bl.slice(-1)[0][1] === this.lineRows(y) - 1
                var list = _k_.list(units)
                for (i = 0; i < list.length; i++)
                {
                    u = list[i]
                    if (!u.block || (split && i === units.length - 1))
                    {
                        continue
                    }
                    j = ((dir === 'up') ? i - 1 : i + 1)
                    tmp = units[i].c
                    units[i].c = units[j].c
                    units[j].c = tmp
                }
                if (split)
                {
                    carry[y] = units.pop().c
                    units.slice(-1)[0].t = [units.slice(-1)[0].t[0],units.slice(-1)[0].t[0]]
                }
                var list1 = _k_.list(units)
                for (var _1c_ = 0; _1c_ < list1.length; _1c_++)
                {
                    u = list1[_1c_]
                    items.push({a:u.c[0],b:u.c[1],content:true})
                    items.push({a:u.t[0],b:u.t[1]})
                }
            }
            else
            {
                var list2 = _k_.list(units)
                for (var _1d_ = 0; _1d_ < list2.length; _1d_++)
                {
                    u = list2[_1d_]
                    if (u.block)
                    {
                        sep = ((u.t[1] > u.t[0]) ? line.slice(u.t[0],u.t[1]) : ((this.wrap.word ? [' '] : [])))
                        items.push({a:u.c[0],b:u.c[1],content:true,skip:(dir === 'down')})
                        items.push({text:sep})
                        items.push({a:u.c[0],b:u.c[1],content:true,skip:(dir === 'up')})
                    }
                    else
                    {
                        items.push({a:u.c[0],b:u.c[1],content:true})
                    }
                    items.push({a:u.t[0],b:u.t[1]})
                }
            }
            out = []
            at = []
            var list3 = _k_.list(items)
            for (var _1e_ = 0; _1e_ < list3.length; _1e_++)
            {
                p = list3[_1e_]
                at.push(out.length)
                out = out.concat((((_661_41_=p.text) != null ? _661_41_ : line.slice(p.a,p.b))))
            }
            lines[y] = out
            maps[y] = {items:items,at:at,len:out.length}
            if (carry[y])
            {
                carry[y] = {a:carry[y][0],b:carry[y][1],line:line.slice(carry[y][0],carry[y][1])}
            }
        }
        result = []
        index = []
        var list4 = _k_.list(lines)
        for (y = 0; y < list4.length; y++)
        {
            l = list4[y]
            index[y] = result.length
            result.push(l)
            if (carry[y - 1])
            {
                carry[y - 1].index = result.length
                result.push(carry[y - 1].line)
            }
        }
        if (cl = carry[lines.length - 1])
        {
            cl.index = result.length
            result.push(cl.line)
        }
        lines = result
        mapPos = (function (x, y)
        {
            var cr

            cr = carry[y]
            if (cr && (cr.a <= x && x <= cr.b))
            {
                return [x - cr.a,cr.index]
            }
            return [((maps[y] ? this.rowMapX(maps[y],x) : x)),index[y]]
        }).bind(this)
        cursors = this.allCursors().map(function (c)
        {
            return mapPos(c[0],c[1])
        })
        sels = this.s.selections.map(function (r)
        {
            return mapPos(r[0],r[1]).concat(mapPos(r[2],r[3]))
        })
        this.setLines(lines)
        this.setSelections(sels)
        return this.setCursors(cursors,{main:this.s.main})
    }).bind(this),wrapAreas:(function ()
    {
        return this.wrap.ranges.map(function (r)
        {
            return {x:0,y:r[0],value:[sue.WRAP,-1,r[1] - r[0] + 1]}
        })
    }).bind(this),loadWrapAreas:(function (areas)
    {
        return this.setWrapRanges(areas.map(function (a)
        {
            var _698_68_

            return [a.y,a.y + _k_.max(1,((_698_68_=a.value[2]) != null ? _698_68_ : 1)) - 1]
        }))
    }).bind(this),wrapStarts:(function (line, cells, cols, word, indent = 0)
    {
        var brk, gi, lead, limit, start, starts

        starts = [0]
        brk = -1
        lead = this.skipBlanks(line,0)
        limit = cols
        for (gi = 0; gi < line.length; gi++)
        {
            if (cells[gi + 1] - cells[starts.slice(-1)[0]] > limit && gi > starts.slice(-1)[0])
            {
                limit = _k_.max(1,cols - indent)
                start = gi
                if (word && brk > starts.slice(-1)[0] && brk > lead && !(_k_.in(line[gi],[' ','\t'])))
                {
                    start = brk
                }
                if (cells[gi + 1] - cells[start] > limit)
                {
                    start = gi
                }
                starts.push(start)
                brk = -1
            }
            if (word && _k_.in(line[gi],[' ','\t']))
            {
                brk = gi + 1
            }
        }
        return starts
    }).bind(this),wrapLayout:(function (line, cells, cols, word, indent = 0)
    {
        indent = _k_.min(indent,parseInt(cols / 2))
        return {starts:this.wrapStarts(line,cells,cols,word,indent),cells:cells,indent:indent,len:line.length}
    }).bind(this),wrapRowEnd:(function (layout, wrow)
    {
        if (wrow + 1 < layout.starts.length)
        {
            return layout.starts[wrow + 1]
        }
        return layout.len
    }).bind(this),wrapRowIndent:(function (layout, wrow)
    {
        return (wrow > 0 ? layout.indent : 0)
    }).bind(this),wrapRowOf:(function (layout, x, dy = 0)
    {
        var starts, wrow

        starts = layout.starts
        wrow = starts.length - 1
        while (wrow > 0 && starts[wrow] > x)
        {
            wrow -= 1
        }
        if (dy < 0 && wrow > 0 && starts[wrow] === x)
        {
            wrow -= 1
        }
        return wrow
    }).bind(this),wrapCell:(function (layout, x, dx = 0, dy = 0)
    {
        var cells, col, len, starts, wrow

        ;({starts, cells, len} = layout)
        wrow = this.wrapRowOf(layout,x,dy)
        col = this.wrapRowIndent(layout,wrow) + cells[_k_.min(x,len)] - cells[starts[wrow]] + _k_.max(0,x - len) + dx
        return [col,wrow]
    }).bind(this),wrapPos:(function (layout, wrow, col)
    {
        var base, c, cells, e, gi, len, s, starts

        ;({starts, cells, len} = layout)
        wrow = _k_.clamp(0,starts.length - 1,wrow)
        s = starts[wrow]
        e = this.wrapRowEnd(layout,wrow)
        base = this.wrapRowIndent(layout,wrow)
        if (col < base)
        {
            return [s,col - base,0]
        }
        c = col - base + cells[s]
        gi = s
        while (gi < e && cells[gi + 1] <= c)
        {
            gi += 1
        }
        if (gi < e)
        {
            return [gi,0,0]
        }
        if (wrow === starts.length - 1)
        {
            return [len + c - cells[len],0,0]
        }
        return [e,c - cells[e],-1]
    }).bind(this),wrapIndent:(function (line, cols, clss)
    {
        var gi, i, indent, n

        gi = this.skipBlanks(line,0)
        if (clss)
        {
            while (true)
            {
                n = this.wrapIndentLength(line,gi,clss)
                if (n === 0)
                {
                    break
                }
                gi = this.skipBlanks(line,gi + n)
            }
        }
        indent = 0
        for (i = 0; i < gi; i++)
        {
            indent += _k_.max(1,kseg.segWidth(line[i]))
        }
        if (!(cols != null))
        {
            return indent
        }
        return _k_.min(indent,parseInt(cols / 2))
    }).bind(this),skipBlanks:(function (line, gi)
    {
        while (gi < line.length && _k_.in(line[gi],[' ','\t']))
        {
            gi += 1
        }
        return gi
    }).bind(this),wrapIndentLength:(function (line, gi, clss)
    {
        var c, has, n, words, _807_25_

        if (gi >= line.length)
        {
            return 0
        }
        c = ((_807_25_=clss(gi)) != null ? _807_25_ : '')
        words = c.split(' ')
        has = function (i, word)
        {
            var _809_65_

            return i < line.length && _k_.in(word,(((_809_65_=clss(i)) != null ? _809_65_ : '')).split(' '))
        }
        if (_k_.in('marker',words))
        {
            n = 1
            while (has(gi + n,'marker'))
            {
                n += 1
            }
            return n
        }
        if (_k_.in('punct',words) && words.some(function (w)
            {
                return w === 'comment' || /^h\d$/.test(w)
            }))
        {
            n = 1
            while (gi + n < line.length && clss(gi + n) === c)
            {
                n += 1
            }
            return n
        }
        if (_k_.in('comment',words) && line[gi] === '*')
        {
            return 1
        }
        if (line[gi] === '▸' && has(this.skipBlanks(line,gi + 1),'section'))
        {
            return 1
        }
        return 0
    }).bind(this)}
};

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid3JhcC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9hY3Qvd3JhcC5rb2RlIl0sIm1hcHBpbmdzIjoiOztPQUFhLFVBQUE7SUFBTTs7T0FDTCxXQUFQO09BQVksVUFBWjs7OztZQTBDSCxxQkFBVzs7OzthQUVJLEtBQUM7O21CQUFWOzs0QkFFTyxLQUFDLEtBQUs7OztZQUFYO2lCQUNVLEVBQUUsTUFBTSxNQUFBLE1BQU0sRUFBRTs7dUJBQXhCOzs7ZUFDTjtrQkFFSix5QkFBZTs7UUFFWCxLQUFDLEtBQUssU0FBUyxLQUFDLFVBQVU7UUFDMUIsS0FBQyxXQUFXO2VBQ1osS0FBQyxLQUFLO2tCQUVWLHFCQUFXOzs7O1FBRVAsU0FBUyxPQUFPLGlCQUFROzttQkFBTSxFQUFFLE1BQU0sRUFBRTtXQUFJLGNBQUs7O29CQUFPLEVBQUUsR0FBRyxFQUFFO1dBQUssZUFBTSxHQUFFOzttQkFBTSxFQUFFLEtBQUssRUFBRTs7UUFFM0Y7NEJBQ1M7OztZQUFMO2dCQUNHLE9BQU8sVUFBVyxFQUFFLE1BQU0sb0JBQVcsS0FBSzs7Z0JBQ3pDLG9CQUFXLGFBQVMsb0JBQVcsR0FBRyxFQUFFOzs7O2dCQUVwQyxPQUFPLEtBQUs7OztlQUNwQjtrQkFFSjs7OzthQUVhLEtBQUMsY0FBYSxLQUFDOzs7O1FBRXhCLFVBQVUsS0FBSyxnQ0FBZ0MsS0FBQyxFQUFFLFdBQVcsS0FBQyxFQUFFO3NCQUNyRDs7OztZQUVSLFFBQVEsaUJBQU87O3VCQUFNLEtBQUMsVUFBVTs7O21CQUMvQixLQUFDLGNBQWMsS0FBSyx5QkFBeUIsS0FBQyxLQUFLLE9BQU87Ozs7bUJBRTFELEtBQUMsY0FBYyxLQUFDLEtBQUssT0FBTyxPQUFPLFFBQVEsY0FBSzs7d0JBQU8sRUFBRTs7O2tCQUVqRTs7OzthQUVhLEtBQUMsY0FBYSxLQUFDOzs7O1FBRXhCLFFBQVEsRUFBRSxLQUFDLEVBQUUsTUFBTSxTQUFPO2VBRTFCLEtBQUMsd0JBQWUsS0FBQyxLQUFLLFFBQVcsYUFBWTtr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
//# sourceURL=../../../../kode/ked/edit/act/wrap.kode
