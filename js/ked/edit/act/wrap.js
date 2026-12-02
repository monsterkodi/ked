var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function () { var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, min: function () { var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isArr: function (o) {return Array.isArray(o)}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import belt from "../tool/belt.js"
import sue from "../tool/sue.js"

export default function ()
{
    return {isWrapped:(function (li)
    {
        var r, _50_27_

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
    }).bind(this),wrapRangesWithout:(function (indices)
    {
        var i, next, r, ranges

        ranges = this.wrap.ranges
        var list = _k_.list(indices)
        for (var _c_ = 0; _c_ < list.length; _c_++)
        {
            i = list[_c_]
            next = []
            var list1 = _k_.list(ranges)
            for (var _d_ = 0; _d_ < list1.length; _d_++)
            {
                r = list1[_d_]
                if ((r[0] <= i && i <= r[1]))
                {
                    if (r[0] < i)
                    {
                        next.push([r[0],i - 1])
                    }
                    if (i < r[1])
                    {
                        next.push([i + 1,r[1]])
                    }
                }
                else
                {
                    next.push(r)
                }
            }
            ranges = next
        }
        return ranges
    }).bind(this),toggleWrap:(function ()
    {
        var indices, _90_39_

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
            return this.setWrapRanges(this.wrapRangesWithout(indices))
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
        var all, _102_39_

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
        for (var _e_ = 0; _e_ < list.length; _e_++)
        {
            r = list[_e_]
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
        var n, _148_30_

        n = this.s.lines.length
        return n > 0 && !(this.rectree != null) && _k_.eql(this.wrap.ranges, [[0,n - 1]])
    }).bind(this),lineRuns:(function (li)
    {
        var _152_33_, _152_36_

        if (!((_152_33_=this.cells.screen) != null ? (_152_36_=_152_33_.t) != null ? _152_36_.textSizing : undefined : undefined))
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
        var cached, cells, cols, indent, key, layout, runs, scale, wrapped, _161_31_, _169_21_

        line = (line != null ? line : ((_161_31_=this.s.lines[li]) != null ? _161_31_ : []))
        runs = this.lineRuns(li)
        wrapped = this.isWrapped(li)
        scale = this.lineScale(li)
        cols = _k_.max(1,parseInt(this.cells.cols / scale))
        indent = (wrapped ? this.lineWrapIndent(li,line,cols) : 0)
        key = (wrapped ? `${cols} ${this.wrap.word} ${indent} ${runs.join(' ')}` : `- ${runs.join(' ')}`)
        this.wrapLayouts = ((_169_21_=this.wrapLayouts) != null ? _169_21_ : new WeakMap())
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
        var clss, same, _189_42_

        same = line === this.s.lines[li]
        clss = (function (gi)
        {
            var _188_37_

            return (same ? (this.syntax != null ? this.syntax.getClass(gi,li) : undefined) : null)
        }).bind(this)
        return this.wrapIndent(line,cols,clss,(this.syntax != null ? this.syntax.ext : undefined) === 'md')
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
        var _208_28_

        return !(this.rectree != null) && !_k_.empty(this.wrap.ranges)
    }).bind(this),wrapCols:(function (li)
    {
        return _k_.max(1,parseInt(this.cells.cols / this.lineScale(li)))
    }).bind(this),cursorKey:(function (c)
    {
        var _212_44_, _212_56_

        return `${c[0]} ${c[1]} ${((_212_44_=c[2]) != null ? _212_44_ : 0)} ${((_212_56_=c[3]) != null ? _212_56_ : 0)}`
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
        var o, _223_18_

        o = this.cursorOffsets
        if (!(o != null ? o.offs : undefined) || o.cursors !== this.s.cursors)
        {
            return [0,0]
        }
        return ((_223_18_=o.offs[i]) != null ? _223_18_ : [0,0])
    }).bind(this),mainCursorOffset:(function ()
    {
        return this.cursorOffsetAt(this.s.main)
    }).bind(this),cursorAt:(function (i)
    {
        var c, dx, dy, _229_54_

        c = ((_229_54_=this.s.cursors[_k_.clamp(0,this.s.cursors.length - 1,i)]) != null ? _229_54_ : [0,0])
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
        var c, i, key, o, off, pool, _250_26_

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
                pool[key] = ((_250_26_=pool[key]) != null ? _250_26_ : [])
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
            var _269_108_, _269_66_, _269_79_, _269_95_

            return (a[1] - b[1]) || (a[0] - b[0]) || ((((_269_66_=a[3]) != null ? _269_66_ : 0)) - (((_269_79_=b[3]) != null ? _269_79_ : 0))) || ((((_269_95_=a[2]) != null ? _269_95_ : 0)) - (((_269_108_=b[2]) != null ? _269_108_ : 0)))
        })
        out = [cs[0]]
        var list = _k_.list(cs.slice(1))
        for (var _10_ = 0; _10_ < list.length; _10_++)
        {
            c = list[_10_]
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
        var apart, c, cursors, dx, dy, line, lines, pads, sep, shifted, x, y, _297_24_, _298_45_

        cursors = this.allCursorsWithOffsets()
        apart = !(_k_.in('\n',text)) && !(_k_.in(text.slice(-1)[0],[' ','\t']))
        pads = {}
        var list = _k_.list(cursors)
        for (var _11_ = 0; _11_ < list.length; _11_++)
        {
            c = list[_11_]
            ;[x,y,dx,dy] = c
            if (dy < 0)
            {
                sep = ((apart && (this.s.lines[y][x] != null) && !(_k_.in(this.s.lines[y][x],[' ','\t']))) ? 1 : 0)
                if (dx + sep <= 0)
                {
                    continue
                }
                pads[y] = ((_297_24_=pads[y]) != null ? _297_24_ : {})
                pads[y][x] = _k_.max((((_298_45_=pads[y][x]) != null ? _298_45_ : 0)),dx + sep)
            }
        }
        if (_k_.empty(pads))
        {
            return [this.s.lines,this.allCursors()]
        }
        lines = this.s.lines.asMutable()
        var list1 = _k_.list(Object.keys(pads))
        for (var _12_ = 0; _12_ < list1.length; _12_++)
        {
            y = list1[_12_]
            line = Array.from(lines[y])
            var list2 = _k_.list(Object.keys(pads[y]).map(Number).sort(function (a, b)
            {
                return b - a
            }))
            for (var _13_ = 0; _13_ < list2.length; _13_++)
            {
                x = list2[_13_]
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
        var c, ind, line, ry, wrow, x, y, _472_48_, _476_42_

        c = this.cursorAt(i)
        ;[x,y] = c
        switch (dir)
        {
            case 'up':
                return this.rowStep(c,-1,((_472_48_=(opt != null ? opt.count : undefined)) != null ? _472_48_ : 1))

            case 'down':
                [ry,wrow] = this.rowOfCursor(c)
                if (!this.nextRow(ry,wrow))
                {
                    return [this.s.lines[y].length,y,0,0]
                }
                return this.rowStep(c,1,((_476_42_=(opt != null ? opt.count : undefined)) != null ? _476_42_ : 1))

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
        for (var _14_ = 0; _14_ < list.length; _14_++)
        {
            c = list[_14_]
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
        for (var _15_ = 0; _15_ < list.length; _15_++)
        {
            c = list[_15_]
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
        for (var _16_ = 0; _16_ < list.length; _16_++)
        {
            c = list[_16_]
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
        var bl, blocks, c, r, rows, wrow, wrow1, wrow2, wrows, y, _589_27_, _597_24_

        rows = {}
        if (!_k_.empty(this.s.selections))
        {
            var list = _k_.list(this.s.selections)
            for (var _17_ = 0; _17_ < list.length; _17_++)
            {
                r = list[_17_]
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
                rows[r[1]] = ((_589_27_=rows[r[1]]) != null ? _589_27_ : [])
                for (wrow = wrow1; wrow <= _k_.max(wrow1,wrow2); wrow++)
                {
                    rows[r[1]].push(wrow)
                }
            }
        }
        else
        {
            var list1 = _k_.list(this.allCursorsWithOffsets())
            for (var _18_ = 0; _18_ < list1.length; _18_++)
            {
                c = list1[_18_]
                if (!this.isWrapped(c[1]))
                {
                    return null
                }
                ;[y,wrow] = this.rowOfCursor(c)
                if (wrow === 0)
                {
                    return null
                }
                rows[y] = ((_597_24_=rows[y]) != null ? _597_24_ : [])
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
            for (var _19_ = 0; _19_ < list2.length; _19_++)
            {
                wrow = list2[_19_]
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
        var at, bl, carry, cl, cursors, i, index, items, j, l, line, lines, mapPos, maps, out, p, result, sels, sep, split, tmp, u, units, y, _679_41_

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
                for (var _1e_ = 0; _1e_ < list1.length; _1e_++)
                {
                    u = list1[_1e_]
                    items.push({a:u.c[0],b:u.c[1],content:true})
                    items.push({a:u.t[0],b:u.t[1]})
                }
            }
            else
            {
                var list2 = _k_.list(units)
                for (var _1f_ = 0; _1f_ < list2.length; _1f_++)
                {
                    u = list2[_1f_]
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
            for (var _20_ = 0; _20_ < list3.length; _20_++)
            {
                p = list3[_20_]
                at.push(out.length)
                out = out.concat((((_679_41_=p.text) != null ? _679_41_ : line.slice(p.a,p.b))))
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
    }).bind(this),viewX:(function (li)
    {
        return this.s.view[0]
    }).bind(this),rowDelta:(function (pos, delta)
    {
        return delta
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
            var _720_68_

            return [a.y,a.y + _k_.max(1,((_720_68_=a.value[2]) != null ? _720_68_ : 1)) - 1]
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
    }).bind(this),wrapIndent:(function (line, cols, clss, md)
    {
        var gi, i, indent, n

        gi = this.skipBlanks(line,0)
        if (clss)
        {
            while (true)
            {
                n = this.wrapIndentLength(line,gi,clss,md)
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
    }).bind(this),wrapIndentLength:(function (line, gi, clss, md)
    {
        var c, n, words, _829_21_, _839_78_, _849_53_

        if (gi >= line.length)
        {
            return 0
        }
        c = ((_829_21_=clss(gi)) != null ? _829_21_ : '')
        words = c.split(' ')
        if (_k_.in('punct',words) && words.some(function (w)
            {
                return w === 'comment' || /^(li|h)\d$/.test(w)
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
        if (line[gi] === '▸' && _k_.in('section',(((_839_78_=clss(this.skipBlanks(line,gi + 1))) != null ? _839_78_ : '')).split(' ')))
        {
            return 1
        }
        if (!md)
        {
            return 0
        }
        if (line[gi] === '>' && _k_.in('punct',words))
        {
            return 1
        }
        if (_k_.in(line[gi],['-','*','+']) && line[gi + 1] === ' ')
        {
            return 1
        }
        if (line[gi] === '[' && _k_.in(line[gi + 1],[' ','x','X']) && line[gi + 2] === ']')
        {
            return 3
        }
        if (_k_.in('number',words))
        {
            n = 1
            while (gi + n < line.length && (((_849_53_=clss(gi + n)) != null ? _849_53_ : '')).split(' ').includes('number'))
            {
                n += 1
            }
            if (_k_.in(line[gi + n],['.',')']) && line[gi + n + 1] === ' ')
            {
                return n + 1
            }
        }
        return 0
    }).bind(this)}
};

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid3JhcC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9hY3Qvd3JhcC5rb2RlIl0sIm1hcHBpbmdzIjoiOztPQUFhLFVBQUE7SUFBTTs7T0FDTCxXQUFQO09BQVksVUFBWjs7OztZQThDSCxxQkFBVzs7OzthQUVJLEtBQUM7O21CQUFWOzs0QkFFTyxLQUFDLEtBQUs7OztZQUFYO2lCQUNVLEVBQUUsTUFBTSxNQUFBLE1BQU0sRUFBRTs7dUJBQXhCOzs7ZUFDTjtrQkFFSix5QkFBZTs7UUFFWCxLQUFDLEtBQUssU0FBUyxLQUFDLFVBQVU7UUFDMUIsS0FBQyxXQUFXO2VBQ1osS0FBQyxLQUFLO2tCQUVWLHFCQUFXOzs7O1FBRVAsU0FBUyxPQUFPLGlCQUFROzttQkFBTSxFQUFFLE1BQU0sRUFBRTtXQUFJLGNBQUs7O29CQUFPLEVBQUUsR0FBRyxFQUFFO1dBQUssZUFBTSxHQUFFOzttQkFBTSxFQUFFLEtBQUssRUFBRTs7UUFFM0Y7NEJBQ1M7OztZQUFMO2dCQUNHLE9BQU8sVUFBVyxFQUFFLE1BQU0sb0JBQVcsS0FBSzs7Z0JBQ3pDLG9CQUFXLGFBQVMsb0JBQVcsR0FBRyxFQUFFOzs7O2dCQUVwQyxPQUFPLEtBQUs7OztlQUNwQjtrQkFFSiw2QkFBbUI7Ozs7UUFFZixTQUFTLEtBQUMsS0FBSzs0QkFDTjs7O1lBQUw7WUFDQTtpQ0FDUzs7O2dCQUFMO3FCQUNHLEVBQUUsTUFBTSxLQUFBLEtBQUssRUFBRTs7d0JBQ1UsRUFBRSxLQUFLOzt3QkFBL0IsS0FBSyxNQUFNLEVBQUUsR0FBRyxJQUFFOzt3QkFDTSxJQUFJLEVBQUU7O3dCQUE5QixLQUFLLE1BQU0sSUFBRSxFQUFFLEVBQUU7Ozs7O29CQUVqQixLQUFLLEtBQUs7OztZQUNsQixTQUFTOztlQUNiO2tCQUVKOzs7O2FBRWEsS0FBQyxjQUFhLEtBQUM7Ozs7UUFFeEIsVUFBVSxLQUFLLGdDQUFnQyxLQUFDLEVBQUUsV0FBVyxLQUFDLEVBQUU7c0JBQ3JEOzs7O1lBRVIsUUFBUSxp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
//# sourceURL=../../../../kode/ked/edit/act/wrap.kode
