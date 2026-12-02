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
        var indices, _86_39_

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
        var all, _98_39_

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
        var n, _144_30_

        n = this.s.lines.length
        return n > 0 && !(this.rectree != null) && _k_.eql(this.wrap.ranges, [[0,n - 1]])
    }).bind(this),lineRuns:(function (li)
    {
        var _148_33_, _148_36_

        if (!((_148_33_=this.cells.screen) != null ? (_148_36_=_148_33_.t) != null ? _148_36_.textSizing : undefined : undefined))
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
        var cached, cells, cols, indent, key, layout, runs, scale, wrapped, _157_31_, _165_21_

        line = (line != null ? line : ((_157_31_=this.s.lines[li]) != null ? _157_31_ : []))
        runs = this.lineRuns(li)
        wrapped = this.isWrapped(li)
        scale = this.lineScale(li)
        cols = _k_.max(1,parseInt(this.cells.cols / scale))
        indent = (wrapped ? this.lineWrapIndent(li,line,cols) : 0)
        key = (wrapped ? `${cols} ${this.wrap.word} ${indent} ${runs.join(' ')}` : `- ${runs.join(' ')}`)
        this.wrapLayouts = ((_165_21_=this.wrapLayouts) != null ? _165_21_ : new WeakMap())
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
            var _184_37_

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
        var _204_28_

        return !(this.rectree != null) && !_k_.empty(this.wrap.ranges)
    }).bind(this),wrapCols:(function (li)
    {
        return _k_.max(1,parseInt(this.cells.cols / this.lineScale(li)))
    }).bind(this),cursorKey:(function (c)
    {
        var _208_44_, _208_56_

        return `${c[0]} ${c[1]} ${((_208_44_=c[2]) != null ? _208_44_ : 0)} ${((_208_56_=c[3]) != null ? _208_56_ : 0)}`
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
        var o, _219_18_

        o = this.cursorOffsets
        if (!(o != null ? o.offs : undefined) || o.cursors !== this.s.cursors)
        {
            return [0,0]
        }
        return ((_219_18_=o.offs[i]) != null ? _219_18_ : [0,0])
    }).bind(this),mainCursorOffset:(function ()
    {
        return this.cursorOffsetAt(this.s.main)
    }).bind(this),cursorAt:(function (i)
    {
        var c, dx, dy, _225_54_

        c = ((_225_54_=this.s.cursors[_k_.clamp(0,this.s.cursors.length - 1,i)]) != null ? _225_54_ : [0,0])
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
        var c, i, key, o, off, pool, _246_26_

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
                pool[key] = ((_246_26_=pool[key]) != null ? _246_26_ : [])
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
            var _265_108_, _265_66_, _265_79_, _265_95_

            return (a[1] - b[1]) || (a[0] - b[0]) || ((((_265_66_=a[3]) != null ? _265_66_ : 0)) - (((_265_79_=b[3]) != null ? _265_79_ : 0))) || ((((_265_95_=a[2]) != null ? _265_95_ : 0)) - (((_265_108_=b[2]) != null ? _265_108_ : 0)))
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
        var apart, c, cursors, dx, dy, line, lines, pads, sep, shifted, x, y, _293_24_, _294_45_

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
                pads[y] = ((_293_24_=pads[y]) != null ? _293_24_ : {})
                pads[y][x] = _k_.max((((_294_45_=pads[y][x]) != null ? _294_45_ : 0)),dx + sep)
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
        var c, ind, line, ry, wrow, x, y, _468_48_, _472_42_

        c = this.cursorAt(i)
        ;[x,y] = c
        switch (dir)
        {
            case 'up':
                return this.rowStep(c,-1,((_468_48_=(opt != null ? opt.count : undefined)) != null ? _468_48_ : 1))

            case 'down':
                [ry,wrow] = this.rowOfCursor(c)
                if (!this.nextRow(ry,wrow))
                {
                    return [this.s.lines[y].length,y,0,0]
                }
                return this.rowStep(c,1,((_472_42_=(opt != null ? opt.count : undefined)) != null ? _472_42_ : 1))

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
        var bl, blocks, c, r, rows, wrow, wrow1, wrow2, wrows, y, _585_27_, _593_24_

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
                rows[r[1]] = ((_585_27_=rows[r[1]]) != null ? _585_27_ : [])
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
                rows[y] = ((_593_24_=rows[y]) != null ? _593_24_ : [])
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
        var at, bl, carry, cl, cursors, i, index, items, j, l, line, lines, mapPos, maps, out, p, result, sels, sep, split, tmp, u, units, y, _675_41_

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
                out = out.concat((((_675_41_=p.text) != null ? _675_41_ : line.slice(p.a,p.b))))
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
            var _716_68_

            return [a.y,a.y + _k_.max(1,((_716_68_=a.value[2]) != null ? _716_68_ : 1)) - 1]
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
        var c, has, n, words, _825_25_

        if (gi >= line.length)
        {
            return 0
        }
        c = ((_825_25_=clss(gi)) != null ? _825_25_ : '')
        words = c.split(' ')
        has = function (i, word)
        {
            var _827_65_

            return i < line.length && _k_.in(word,(((_827_65_=clss(i)) != null ? _827_65_ : '')).split(' '))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid3JhcC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9hY3Qvd3JhcC5rb2RlIl0sIm1hcHBpbmdzIjoiOztPQUFhLFVBQUE7SUFBTTs7T0FDTCxXQUFQO09BQVksVUFBWjs7OztZQTBDSCxxQkFBVzs7OzthQUVJLEtBQUM7O21CQUFWOzs0QkFFTyxLQUFDLEtBQUs7OztZQUFYO2lCQUNVLEVBQUUsTUFBTSxNQUFBLE1BQU0sRUFBRTs7dUJBQXhCOzs7ZUFDTjtrQkFFSix5QkFBZTs7UUFFWCxLQUFDLEtBQUssU0FBUyxLQUFDLFVBQVU7UUFDMUIsS0FBQyxXQUFXO2VBQ1osS0FBQyxLQUFLO2tCQUVWLHFCQUFXOzs7O1FBRVAsU0FBUyxPQUFPLGlCQUFROzttQkFBTSxFQUFFLE1BQU0sRUFBRTtXQUFJLGNBQUs7O29CQUFPLEVBQUUsR0FBRyxFQUFFO1dBQUssZUFBTSxHQUFFOzttQkFBTSxFQUFFLEtBQUssRUFBRTs7UUFFM0Y7NEJBQ1M7OztZQUFMO2dCQUNHLE9BQU8sVUFBVyxFQUFFLE1BQU0sb0JBQVcsS0FBSzs7Z0JBQ3pDLG9CQUFXLGFBQVMsb0JBQVcsR0FBRyxFQUFFOzs7O2dCQUVwQyxPQUFPLEtBQUs7OztlQUNwQjtrQkFFSiw2QkFBbUI7Ozs7UUFFZixTQUFTLEtBQUMsS0FBSzs0QkFDTjs7O1lBQUw7WUFDQTtpQ0FDUzs7O2dCQUFMO3FCQUNHLEVBQUUsTUFBTSxLQUFBLEtBQUssRUFBRTs7d0JBQ1UsRUFBRSxLQUFLOzt3QkFBL0IsS0FBSyxNQUFNLEVBQUUsR0FBRyxJQUFFOzt3QkFDTSxJQUFJLEVBQUU7O3dCQUE5QixLQUFLLE1BQU0sSUFBRSxFQUFFLEVBQUU7Ozs7O29CQUVqQixLQUFLLEtBQUs7OztZQUNsQixTQUFTOztlQUNiO2tCQUVKOzs7O2FBRWEsS0FBQyxjQUFhLEtBQUM7Ozs7UUFFeEIsVUFBVSxLQUFLLGdDQUFnQyxLQUFDLEVBQUUsV0FBVyxLQUFDLEVBQUU7c0JBQ3JEOzs7O1lBRVIsUUFBUSxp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
//# sourceURL=../../../../kode/ked/edit/act/wrap.kode
