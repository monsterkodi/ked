var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function () { var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, min: function () { var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isArr: function (o) {return Array.isArray(o)}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import belt from "../tool/belt.js"
import sue from "../tool/sue.js"

export default function ()
{
    return {isWrapped:(function (li)
    {
        var r, _20_27_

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
        var indices, _60_39_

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
        var all, _72_39_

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
        var n, _118_30_

        n = this.s.lines.length
        return n > 0 && !(this.rectree != null) && _k_.eql(this.wrap.ranges, [[0,n - 1]])
    }).bind(this),lineRuns:(function (li)
    {
        var _122_33_, _122_36_

        if (!((_122_33_=this.cells.screen) != null ? (_122_36_=_122_33_.t) != null ? _122_36_.textSizing : undefined : undefined))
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
        var cached, cells, cols, indent, key, layout, runs, scale, wrapped, _131_31_, _139_21_

        line = (line != null ? line : ((_131_31_=this.s.lines[li]) != null ? _131_31_ : []))
        runs = this.lineRuns(li)
        wrapped = this.isWrapped(li)
        scale = this.lineScale(li)
        cols = _k_.max(1,parseInt(this.cells.cols / scale))
        indent = (wrapped ? this.lineWrapIndent(li,line,cols) : 0)
        key = (wrapped ? `${cols} ${this.wrap.word} ${indent} ${runs.join(' ')}` : `- ${runs.join(' ')}`)
        this.wrapLayouts = ((_139_21_=this.wrapLayouts) != null ? _139_21_ : new WeakMap())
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
        var clss, same, _159_42_

        same = line === this.s.lines[li]
        clss = (function (gi)
        {
            var _158_37_

            return (same ? (this.syntax != null ? this.syntax.getClass(gi,li) : undefined) : null)
        }).bind(this)
        return this.wrapIndent(line,cols,clss,(this.syntax != null ? this.syntax.ext : undefined) === 'md')
    }).bind(this),lineRows:(function (li)
    {
        return this.lineLayout(li).starts.length
    }).bind(this),lineCell:(function (x, li)
    {
        var cx, k, scale

        scale = this.lineScale(li)
        ;[k,cx] = this.rowCol(x,li)
        return [cx * scale,k * scale]
    }).bind(this),rowCol:(function (x, li)
    {
        var col, k

        ;[col,k] = this.wrapCell(this.lineLayout(li),x)
        return [k,col]
    }).bind(this),posInRow:(function (li, k, col)
    {
        return this.wrapPos(this.lineLayout(li),k,_k_.max(0,col))[0]
    }).bind(this),hasWrap:(function ()
    {
        var _178_28_

        return !(this.rectree != null) && !_k_.empty(this.wrap.ranges)
    }).bind(this),wrapCols:(function (li)
    {
        return _k_.max(1,parseInt(this.cells.cols / this.lineScale(li)))
    }).bind(this),cursorKey:(function (c)
    {
        var _182_44_, _182_56_

        return `${c[0]} ${c[1]} ${((_182_44_=c[2]) != null ? _182_44_ : 0)} ${((_182_56_=c[3]) != null ? _182_56_ : 0)}`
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
        var o, _193_18_

        o = this.cursorOffsets
        if (!(o != null ? o.offs : undefined) || o.cursors !== this.s.cursors)
        {
            return [0,0]
        }
        return ((_193_18_=o.offs[i]) != null ? _193_18_ : [0,0])
    }).bind(this),mainCursorOffset:(function ()
    {
        return this.cursorOffsetAt(this.s.main)
    }).bind(this),cursorAt:(function (i)
    {
        var c, dx, dy, _199_54_

        c = ((_199_54_=this.s.cursors[_k_.clamp(0,this.s.cursors.length - 1,i)]) != null ? _199_54_ : [0,0])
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
        var c, i, key, o, off, pool, _220_26_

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
                pool[key] = ((_220_26_=pool[key]) != null ? _220_26_ : [])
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
            var _239_108_, _239_66_, _239_79_, _239_95_

            return (a[1] - b[1]) || (a[0] - b[0]) || ((((_239_66_=a[3]) != null ? _239_66_ : 0)) - (((_239_79_=b[3]) != null ? _239_79_ : 0))) || ((((_239_95_=a[2]) != null ? _239_95_ : 0)) - (((_239_108_=b[2]) != null ? _239_108_ : 0)))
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
        var col, dx, dy, k, scale, x, y

        if (_k_.isNum(c))
        {
            c = this.cursorAt(c)
        }
        ;[x,y,dx,dy] = c
        dx = (dx != null ? dx : 0)
        dy = (dy != null ? dy : 0)
        scale = this.lineScale(y)
        ;[col,k] = this.wrapCell(this.lineLayout(y),x,dx,dy)
        return [col * scale,k * scale]
    }).bind(this),linesAndCursorsWithoutGaps:(function (text = '')
    {
        var apart, c, cursors, dx, dy, line, lines, pads, sep, shifted, x, y, _267_24_, _268_45_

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
                pads[y] = ((_267_24_=pads[y]) != null ? _267_24_ : {})
                pads[y][x] = _k_.max((((_268_45_=pads[y][x]) != null ? _268_45_ : 0)),dx + sep)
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
            var k, layout

            if (!this.isWrapped(c[1]))
            {
                return [c[0],c[1],0,0]
            }
            layout = this.lineLayout(c[1])
            k = this.wrapRowOf(layout,c[0])
            if (k > 0 && layout.starts[k] === c[0])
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
        var base, bol, col, dx, dy, e, eol, final, ind, k, layout, s, x, y

        ;[x,y,dx,dy] = c
        dx = (dx != null ? dx : 0)
        dy = (dy != null ? dy : 0)
        layout = this.lineLayout(y)
        ;[col,k] = this.wrapCell(layout,x,dx,dy)
        s = layout.starts[k]
        e = this.wrapRowEnd(layout,k)
        final = k === layout.starts.length - 1
        bol = [s,y,0,0]
        eol = (final ? [layout.len,y,0,0] : [e,y,0,-1])
        ind = _k_.min(e,belt.numIndent(this.s.lines[y]))
        base = this.wrapRowIndent(layout,k)
        if (k > 0 && base > 0 && col === base)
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
                if (k > 0)
                {
                    return bol
                }
                return (x > ind ? [ind,y,0,0] : bol)

            case 'ind_eol':
                if (k > 0)
                {
                    return eol
                }
                return (x < ind ? [ind,y,0,0] : eol)

        }

    }).bind(this),rowStep:(function (c, dir, count = 1)
    {
        var col, dx, dy, i, k, li, n, ndx, ndy, nx, sc, x, y

        ;[x,y,dx,dy] = c
        dx = (dx != null ? dx : 0)
        dy = (dy != null ? dy : 0)
        ;[col,k] = this.wrapCell(this.lineLayout(y),x,dx,dy)
        sc = col * this.lineScale(y)
        li = y
        n = this.s.lines.length
        for (i = 0; i < count; i++)
        {
            if (dir < 0)
            {
                if (k > 0)
                {
                    k -= 1
                }
                else if (li > 0)
                {
                    li -= 1
                    k = this.lineRows(li) - 1
                }
            }
            else
            {
                if (k < this.lineRows(li) - 1)
                {
                    k += 1
                }
                else if (li < n - 1)
                {
                    li += 1
                    k = 0
                }
            }
        }
        col = parseInt(sc / this.lineScale(li))
        if (this.wrapsAll())
        {
            col = _k_.min(col,this.wrapCols(li))
        }
        ;[nx,ndx,ndy] = this.wrapPos(this.lineLayout(li),k,col)
        return [nx,li,ndx,ndy]
    }).bind(this),rowSide:(function (c, dir)
    {
        var atEnd, col, dx, dy, e, final, k, layout, x, y

        ;[x,y,dx,dy] = c
        dx = (dx != null ? dx : 0)
        dy = (dy != null ? dy : 0)
        layout = this.lineLayout(y)
        ;[col,k] = this.wrapCell(layout,x,dx,dy)
        final = k === layout.starts.length - 1
        e = this.wrapRowEnd(layout,k)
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
        if (k > 0 && x === layout.starts[k] && dx <= 0)
        {
            return [x,y,dx - 1,0]
        }
        return [x - 1,y,0,0]
    }).bind(this),rowOfCursor:(function (c)
    {
        var col, dx, dy, k, x, y

        ;[x,y,dx,dy] = c
        dx = (dx != null ? dx : 0)
        dy = (dy != null ? dy : 0)
        ;[col,k] = this.wrapCell(this.lineLayout(y),x,dx,dy)
        return [y,k]
    }).bind(this),rowRange:(function (y, k)
    {
        var layout

        layout = this.lineLayout(y)
        return [layout.starts[k],y,this.wrapRowEnd(layout,k),y]
    }).bind(this),rowEndCursor:(function (y, k)
    {
        var layout

        layout = this.lineLayout(y)
        if (k === layout.starts.length - 1)
        {
            return [layout.len,y,0,0]
        }
        return [this.wrapRowEnd(layout,k),y,0,-1]
    }).bind(this),nextRow:(function (y, k)
    {
        if (k + 1 < this.lineRows(y))
        {
            return [y,k + 1]
        }
        if (y + 1 < this.s.lines.length)
        {
            return [y + 1,0]
        }
        return null
    }).bind(this),prevRow:(function (y, k)
    {
        if (k > 0)
        {
            return [y,k - 1]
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
        var c, ind, line, rk, ry, x, y, _442_48_, _446_42_

        c = this.cursorAt(i)
        ;[x,y] = c
        switch (dir)
        {
            case 'up':
                return this.rowStep(c,-1,((_442_48_=(opt != null ? opt.count : undefined)) != null ? _442_48_ : 1))

            case 'down':
                [ry,rk] = this.rowOfCursor(c)
                if (!this.nextRow(ry,rk))
                {
                    return [this.s.lines[y].length,y,0,0]
                }
                return this.rowStep(c,1,((_446_42_=(opt != null ? opt.count : undefined)) != null ? _446_42_ : 1))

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
        var c, cursors, idx, k, nx, re, rr, sels, y

        sels = this.s.selections.map(function (r)
        {
            return [r[0],r[1],r[2],r[3]]
        })
        cursors = []
        var list = _k_.list(this.allCursorsWithOffsets())
        for (var _14_ = 0; _14_ < list.length; _14_++)
        {
            c = list[_14_]
            ;[y,k] = this.rowOfCursor(c)
            rr = this.rowRange(y,k)
            idx = sels.findIndex((function (r)
            {
                return this.rangeContains(r,rr)
            }).bind(this))
            if (idx < 0)
            {
                sels.push(rr)
                cursors.push(this.rowEndCursor(y,k))
            }
            else if (nx = this.nextRow(y,k))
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
        var c, cursors, idx, k, pe, pv, rr, sel, sels, y

        sels = this.s.selections.map(function (r)
        {
            return [r[0],r[1],r[2],r[3]]
        })
        cursors = []
        var list = _k_.list(this.allCursorsWithOffsets())
        for (var _15_ = 0; _15_ < list.length; _15_++)
        {
            c = list[_15_]
            ;[y,k] = this.rowOfCursor(c)
            rr = this.rowRange(y,k)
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
            pv = this.prevRow(y,k)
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
        var e, ey, k, s, sy

        k = this.rowOfCursor([x,y,0,0])[1]
        ;[s,sy,e,ey] = this.rowRange(y,k)
        return this.select([s,y],[e,y])
    }).bind(this),cursorRowRanges:(function ()
    {
        var c, k, rngs, seen, y

        seen = new Set()
        rngs = []
        var list = _k_.list(this.allCursorsWithOffsets())
        for (var _16_ = 0; _16_ < list.length; _16_++)
        {
            c = list[_16_]
            ;[y,k] = this.rowOfCursor(c)
            if (seen.has(`${y} ${k}`))
            {
                continue
            }
            seen.add(`${y} ${k}`)
            rngs.push(this.rowRange(y,k))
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
        var bl, blocks, c, k, k1, k2, ks, r, rows, y, _559_27_, _567_24_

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
                k1 = this.rowOfCursor([r[0],r[1],0,0])[1]
                k2 = this.rowOfCursor([r[2],r[1],0,-1])[1]
                if (k1 === 0)
                {
                    return null
                }
                rows[r[1]] = ((_559_27_=rows[r[1]]) != null ? _559_27_ : [])
                for (k = k1; k <= _k_.max(k1,k2); k++)
                {
                    rows[r[1]].push(k)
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
                ;[y,k] = this.rowOfCursor(c)
                if (k === 0)
                {
                    return null
                }
                rows[y] = ((_567_24_=rows[y]) != null ? _567_24_ : [])
                rows[y].push(k)
            }
        }
        blocks = {}
        for (y in rows)
        {
            ks = rows[y]
            ks = Array.from(new Set(ks)).sort(function (a, b)
            {
                return a - b
            })
            bl = []
            var list2 = _k_.list(ks)
            for (var _19_ = 0; _19_ < list2.length; _19_++)
            {
                k = list2[_19_]
                if (!_k_.empty((bl)) && bl.slice(-1)[0][1] === k - 1)
                {
                    bl.slice(-1)[0][1] = k
                }
                else
                {
                    bl.push([k,k])
                }
            }
            blocks[y] = bl
        }
        return blocks
    }).bind(this),rowUnits:(function (y, blocks)
    {
        var blk, ce, e, k, k2, layout, line, n, s, units

        layout = this.lineLayout(y)
        line = this.s.lines[y]
        n = layout.starts.length
        units = []
        k = 0
        while (k < n)
        {
            blk = blocks.find(function (b)
            {
                return b[0] === k
            })
            k2 = (blk ? blk[1] : k)
            s = layout.starts[k]
            e = ((k2 + 1 < n) ? layout.starts[k2 + 1] : line.length)
            ce = e
            while (ce > s && _k_.in(line[ce - 1],[' ','\t']))
            {
                ce -= 1
            }
            units.push({c:[s,ce],t:[ce,e],block:(blk != null)})
            k = k2 + 1
        }
        return units
    }).bind(this),rowMapX:(function (m, x)
    {
        var i, p

        var list = _k_.list(m.items)
        for (i = 0; i < list.length; i++)
        {
            p = list[i]
            if (p.content && !p.skip && (p.a <= x && x < p.b))
            {
                return m.at[i] + x - p.a
            }
        }
        var list1 = _k_.list(m.items)
        for (i = 0; i < list1.length; i++)
        {
            p = list1[i]
            if (p.content && !p.skip && x === p.b)
            {
                return m.at[i] + x - p.a
            }
        }
        var list2 = _k_.list(m.items)
        for (i = 0; i < list2.length; i++)
        {
            p = list2[i]
            if (!p.text && !p.content && (p.a <= x && x < p.b))
            {
                return m.at[i] + x - p.a
            }
        }
        return m.len
    }).bind(this),rebuildRows:(function (blocks, swap, dir)
    {
        var at, bl, carry, cl, cursors, i, index, items, j, l, line, lines, mapPos, maps, out, p, result, sels, sep, split, tmp, u, units, y, _652_41_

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
                out = out.concat((((_652_41_=p.text) != null ? _652_41_ : line.slice(p.a,p.b))))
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
            var _693_68_

            return [a.y,a.y + _k_.max(1,((_693_68_=a.value[2]) != null ? _693_68_ : 1)) - 1]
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
    }).bind(this),wrapRowEnd:(function (layout, k)
    {
        if (k + 1 < layout.starts.length)
        {
            return layout.starts[k + 1]
        }
        return layout.len
    }).bind(this),wrapRowIndent:(function (layout, k)
    {
        return (k > 0 ? layout.indent : 0)
    }).bind(this),wrapRowOf:(function (layout, x, dy = 0)
    {
        var k, starts

        starts = layout.starts
        k = starts.length - 1
        while (k > 0 && starts[k] > x)
        {
            k -= 1
        }
        if (dy < 0 && k > 0 && starts[k] === x)
        {
            k -= 1
        }
        return k
    }).bind(this),wrapCell:(function (layout, x, dx = 0, dy = 0)
    {
        var cells, col, k, len, starts

        ;({starts, cells, len} = layout)
        k = this.wrapRowOf(layout,x,dy)
        col = this.wrapRowIndent(layout,k) + cells[_k_.min(x,len)] - cells[starts[k]] + _k_.max(0,x - len) + dx
        return [col,k]
    }).bind(this),wrapPos:(function (layout, k, col)
    {
        var base, c, cells, e, gi, len, s, starts

        ;({starts, cells, len} = layout)
        k = _k_.clamp(0,starts.length - 1,k)
        s = starts[k]
        e = this.wrapRowEnd(layout,k)
        base = this.wrapRowIndent(layout,k)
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
        if (k === starts.length - 1)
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
                n = this.markerLength(line,gi,clss,md)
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
    }).bind(this),markerLength:(function (line, gi, clss, md)
    {
        var c, n, words, _812_21_, _831_53_

        if (gi >= line.length)
        {
            return 0
        }
        c = ((_812_21_=clss(gi)) != null ? _812_21_ : '')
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
            while (gi + n < line.length && (((_831_53_=clss(gi + n)) != null ? _831_53_ : '')).split(' ').includes('number'))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid3JhcC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9hY3Qvd3JhcC5rb2RlIl0sIm1hcHBpbmdzIjoiOztPQUFhLFVBQUE7SUFBTTs7T0FDTCxXQUFQO09BQVksVUFBWjs7OztZQWdCSCxxQkFBVzs7OzthQUVJLEtBQUM7O21CQUFWOzs0QkFFTyxLQUFDLEtBQUs7OztZQUFYO2lCQUNVLEVBQUUsTUFBTSxNQUFBLE1BQU0sRUFBRTs7dUJBQXhCOzs7ZUFDTjtrQkFFSix5QkFBZTs7UUFFWCxLQUFDLEtBQUssU0FBUyxLQUFDLFVBQVU7UUFDMUIsS0FBQyxXQUFXO2VBQ1osS0FBQyxLQUFLO2tCQUVWLHFCQUFXOzs7O1FBRVAsU0FBUyxPQUFPLGlCQUFROzttQkFBTSxFQUFFLE1BQU0sRUFBRTtXQUFJLGNBQUs7O29CQUFPLEVBQUUsR0FBRyxFQUFFO1dBQUssZUFBTSxHQUFFOzttQkFBTSxFQUFFLEtBQUssRUFBRTs7UUFFM0Y7NEJBQ1M7OztZQUFMO2dCQUNHLE9BQU8sVUFBVyxFQUFFLE1BQU0sb0JBQVcsS0FBSzs7Z0JBQ3pDLG9CQUFXLGFBQVMsb0JBQVcsR0FBRyxFQUFFOzs7O2dCQUVwQyxPQUFPLEtBQUs7OztlQUNwQjtrQkFFSiw2QkFBbUI7Ozs7UUFFZixTQUFTLEtBQUMsS0FBSzs0QkFDTjs7O1lBQUw7WUFDQTtpQ0FDUzs7O2dCQUFMO3FCQUNHLEVBQUUsTUFBTSxLQUFBLEtBQUssRUFBRTs7d0JBQ1UsRUFBRSxLQUFLOzt3QkFBL0IsS0FBSyxNQUFNLEVBQUUsR0FBRyxJQUFFOzt3QkFDTSxJQUFJLEVBQUU7O3dCQUE5QixLQUFLLE1BQU0sSUFBRSxFQUFFLEVBQUU7Ozs7O29CQUVqQixLQUFLLEtBQUs7OztZQUNsQixTQUFTOztlQUNiO2tCQUVKOzs7O2FBRWEsS0FBQyxjQUFhLEtBQUM7Ozs7UUFFeEIsVUFBVSxLQUFLLGdDQUFnQyxLQUFDLEVBQUUsV0FBVyxLQUFDLEVBQUU7c0JBQ3JEOzs7O1lBRVIsUUFBUSxpQkFBTzs7dUJBQU0sS0FBQyxVQUFVOzs7bUJBQy9CLEtBQUMsY0FBYyxLQUFDLGtCQUFrQjs7OzttQkFFbEMsS0FBQyxjQUFjLEtBQUMsS0FBSyxPQUFPLE9BQU8sUUFBUSxjQUFLOzt3QkFBTyxFQUFFOzs7a0JBRWpFOzs7O2FBRWEsS0FBQyxjQUFhLEtBQUM7Ozs7UUFFeEIsUUFBUSxFQUFFLEtBQUMsRUFBRSxNQUFNLFNBQU87ZUFFMUIsS0FBQyx3QkFBZSxLQUFDLEtBQUssUUFBVyxhQUFZO2tCQUVqRDs7YUFFYSxLQUFDOzs7O1FBRVYsS0FBQyxLQUFLLFFBQVcsS0FBQyxLQUFLO1FBQ3ZCLEtBQUMsV0FBVztlQUNaLEtBQUMsS0FBSztrQkFFVixzQkFBWSxVQUFTOzs7O3NCQUVOLEtBQUMsS0FBSzs7OztZQUNaLGFBQVk7Ozs7UUFFakIsU0FBUyxTQUFTO1FBQ2xCLFNBQVMsU0FBUztRQUVsQixNQUFNO2VBQ1MsTUFBTSxVQUFXLE1BQU0sa0JBQVcsU0FBUyxNQUFTLFNBQVM7O1lBQTVFLE9BQU87O1FBRVAsTUFBTTtlQUNTLE1BQU0sU0FBTyxPQUFRLE1BQU0sU0FBTyxlQUFRLFNBQVMsU0FBTyxJQUFFLE1BQVMsU0FBUyxTQUFPLElBQUU7O1lBQXRHLE9BQU87O1FBRVAsSUFBSSxTQUFTO1FBQ2IsSUFBSSxTQUFTO1FBRWIsUUFBTyxJQUFJLE1BQU0sY0FBVSxFQUFFLE1BQUk7UUFDakMsVUFBVSxLQUFDLFVBQVU7UUFFckI7NEJBQ1MsS0FBQyxLQUFLOzs7WUFBWDtnQkFDb0MsRUFBRSxLQUFLOztnQkFBM0MsS0FBSyxNQUFNLEVBQUUsV0FBTyxFQUFFLEdBQUcsTUFBSTs7Z0JBQ08sRUFBRSxNQUFNOztnQkFBNUMsS0FBSyxjQUFVLEVBQUUsR0FBRyxLQUFHLEVBQUUsRUFBRSxLQUFHOzs7WUFDVDs7WUFBekIsS0FBSyxNQUFNLElBQUksSUFBRSxJQUFFOztRQUVuQixLQUFDLEtBQUssU0FBUyxLQUFDLFVBQVU7ZUFDMUIsS0FBQyxXQUFXO2tCQUVoQjs7OztRQUVJLElBQUksS0FBQyxFQUFFLE1BQU07ZUFDYixJQUFJLE9BQVUsS0FBQyw0QkFBYSxLQUFDLEtBQUssVUFBYSxFQUFFLElBQUU7a0JBRXZELG9CQUFVOzs7O3dCQUVNLEtBQUMsTUFBTSxxQ0FBUSxzQkFBRzs7OztZQUN0QixLQUFDLFVBQVUsUUFBTzs7OztlQUUxQixLQUFDLGlCQUFpQjtrQkFFdEIscUJBQVcsSUFBRzs7ZUFBUSxJQUFJLHVCQUFzQixlQUFBLE9BQU8sS0FBQyxFQUFFLE1BQU0sTUFBSyxFQUFFLEtBQUMsU0FBUztrQkFFakYsc0JBQVksSUFBRzs7OztRQUVYLFFBQUEsZUFBQSxrQkFBVSxLQUFDLEVBQUUsTUFBTTtRQUNuQixPQUFVLEtBQUMsU0FBUztRQUNwQixVQUFVLEtBQUMsVUFBVTtRQUNyQixRQUFVLEtBQUMsVUFBVTtRQUNyQixlQUFjLFdBQU0sS0FBQyxNQUFNLE9BQU87UUFDbEMsVUFBVSxVQUFVLEtBQUMsZUFBZSxHQUFHLEtBQUssUUFBUTtRQUNwRCxPQUFVLGFBQWEsUUFBUSxLQUFDLEtBQUssUUFBUSxVQUFVLEtBQUssS0FBSyxjQUFhLEtBQUssS0FBSztRQUV4RixLQUFDLHlCQUFELEtBQUMsc0NBQW1CO1lBRVQsVUFBUjs7WUFDQyxTQUFTLEtBQUMsWUFBWSxJQUFJO2lCQUNQLGlCQUFBLE9BQVEscUJBQU87O3VCQUFoQyxPQUFPOzs7UUFFYixRQUFRLElBQUksc0JBQXNCLE1BQU0sRUFBRTtZQUV2Qzs7WUFDQyxTQUFTLEtBQUMsV0FBVyxLQUFLLE1BQU0sS0FBSyxLQUFDLEtBQUssS0FBSzs7OztZQUVoRCxVQUFTLFFBQVEsR0FBRyxNQUFNLE1BQU0sT0FBTyxFQUFFLElBQUksS0FBSzs7WUFFRyxVQUFSOztZQUFqRCxLQUFDLFlBQVksSUFBSSxNQUFNLElBQUksSUFBSSxPQUFPOztlQUN0QztrQkFFSiwwQkFBZ0IsSUFBRyxNQUFLOzs7O1FBRXBCLE9BQU8sU0FBUSxLQUFDLEVBQUUsTUFBTTtRQUN4QixrQkFBUTs7OztvQkFBTyxRQUFPLEtBQUMsaUJBQUQsS0FBQyxPQUFRLFNBQVMsR0FBRyxtQkFBTTs7ZUFDakQsS0FBQyxXQUFXLEtBQUssS0FBSyxNQUFLLEtBQUMsaUJBQUQsS0FBQyxPQUFRLHFCQUFPO2tCQUUvQyxvQkFBVTs7ZUFBTSxLQUFDLFdBQVcsSUFBSSxPQUFPO2tCQUV2QyxvQkFBVSxHQUFFOzs7O1FBRVIsUUFBUyxLQUFDLFVBQVU7VUFDbkIsRUFBRSxNQUFNLEtBQUMsT0FBTyxFQUFFO2dCQUNsQixLQUFHLE1BQU0sSUFBRTtrQkFFaEIsa0JBQVEsR0FBRTs7OztVQUVMLElBQUksS0FBSyxLQUFDLFNBQVMsS0FBQyxXQUFXLElBQUk7Z0JBQ25DLEVBQUU7a0JBRVAsb0JBQVUsSUFBRyxHQUFFOztlQUVYLEtBQUMsUUFBUSxLQUFDLFdBQVcsSUFBSSxVQUFNLEVBQUUsTUFBTTtrQkFFM0M7Ozs7aUJBQWdCLEtBQUMsK0JBQXVCLEtBQUMsS0FBSztrQkFFOUMsb0JBQVU7O3VCQUFVLFdBQU0sS0FBQyxNQUFNLE9BQU8sS0FBQyxVQUFVO2tCQUVuRCxxQkFBVzs7OztrQkFBUSxFQUFFLE1BQU0sRUFBRSxpQkFBTSxFQUFFLHlCQUFLLGlCQUFLLEVBQUUseUJBQUs7a0JBRXRELHlCQUFlLEtBQUk7Ozs7UUFFZixNQUFNLEtBQUMsVUFBVTtlQUNqQixRQUFRLHFCQUFXOzttQkFBTSxLQUFDLFVBQVUsT0FBTTs7a0JBRTlDLDBCQUFnQjs7OztRQUVaLElBQUksS0FBQztjQUNVLFlBQUEsRUFBRyxxQkFBUSxFQUFFLFlBQVcsS0FBQyxFQUFFOztvQkFBdkMsRUFBRTs7MEJBQ0wsRUFBRSxLQUFLLDBCQUFNLEVBQUU7a0JBRW5COztlQUFxQixLQUFDLGVBQWUsS0FBQyxFQUFFO2tCQUV4QyxvQkFBVTs7OztRQUVOLGVBQUksS0FBQyxFQUFFLGtCQUFjLEVBQUUsS0FBQyxFQUFFLFFBQVEsU0FBTyxFQUFFLDJCQUFNLEVBQUU7VUFDbEQsR0FBRyxNQUFNLEtBQUMsZUFBZTtnQkFDekIsRUFBRSxHQUFHLEVBQUUsR0FBRyxHQUFHO2tCQUVsQjs7ZUFBMEIsS0FBQyxFQUFFLFFBQVEsZUFBSyxHQUFFOzttQkFBTSxLQUFDLFNBQVM7O2tCQUU1RCw0QkFBa0I7Ozs7UUFFZCxPQUFPLFFBQVEsY0FBSzs7b0JBQU0sRUFBRSxTQUFTLEtBQUssRUFBRSxHQUFHLEVBQUUsTUFBTTs7WUFDN0MsS0FBSyxlQUFNOzt3QkFBTTs7O21CQUF6Qjs7ZUFDRjtrQkFFSixnQ0FBc0I7Ozs7UUFFbEIsSUFBSSxLQUFDO2NBQ1ksWUFBQSxFQUFHLHFCQUFRLEVBQUUsWUFBVyxLQUFDLEVBQUU7O21CQUExQzs7UUFFRjs0QkFDVyxLQUFDLEVBQUU7YUFBUjs7WUFBRjtnQkFDRyxNQUFNLEVBQUUsS0FBSzs7Z0JBQ1osU0FBUyxFQUFFLE1BQU0sRUFBRTtnQkFDbkIsS0FBSyxrQkFBTCxLQUFLO2dCQUNMLEtBQUssS0FBSyxLQUFLOzs7ZUFFdkIsUUFBUSxjQUFLOzs7O2dCQUNGLEVBQUUsU0FBUzs7dUJBQWhCOztZQUNGLE9BQU8sUUFBUSxFQUFFLE1BQU0sRUFBRTtrQkFDZCxlQUFBLEtBQU07O3VCQUFmOztZQUNGLE1BQU0sS0FBSztvQkFDVixFQUFFLEdBQUcsRUFBRSxHQUFHLElBQUksR0FBRyxJQUFJOztrQkFFOUIsNEJBQWtCLFNBQVE7Ozs7c0JBRVI7Ozs7UUFFZCxLQUFLLFFBQVEsY0FBSzs7OztZQUNkLGFBQVMsRUFBRSxFQUFFLGNBQVUsRUFBRSxLQUFLLEVBQUU7Z0JBQ1osRUFBRSxTQUFTLE1BQU8sRUFBRSxPQUFNLEtBQUssRUFBRSxPQUFNOztnQkFBM0QsRUFBRSxLQUFLLEVBQUUsR0FBRyxFQUFFOzttQkFDZDs7UUFFSixHQUFHLGVBQU0sR0FBRTs7OztvQkFBTyxFQUFFLEtBQUssRUFBRSxRQUFRLEVBQUUsS0FBSyxFQUFFLG9CQUFTLEVBQUUseUJBQUssa0JBQU0sRUFBRSx5QkFBSyxxQkFBUyxFQUFFLHlCQUFLLG1CQUFNLEVBQUUsMEJBQUs7O1FBRXRHLE9BQU8sR0FBRzs0QkFDRCxTQUFHOzs7WUFBUjswQkFDbUIsR0FBTTs7Z0JBQXpCLElBQUksS0FBSzs7O2VBQ2I7a0JBRUosc0JBQVk7Ozs7WUFFZ0IsVUFBTDs7WUFBbkIsSUFBSSxLQUFDLFNBQVM7O1VBQ2IsRUFBRSxFQUFFLEdBQUcsTUFBTTtRQUNkLE1BQUEsYUFBQSxLQUFNO1FBQ04sTUFBQSxhQUFBLEtBQU07UUFDTixRQUFVLEtBQUMsVUFBVTtVQUNwQixJQUFJLEtBQUssS0FBQyxTQUFTLEtBQUMsV0FBVyxHQUFHLEVBQUUsR0FBRztnQkFDdkMsTUFBSSxNQUFNLElBQUU7a0JBRWpCLHNDQUE0QixPQUFLOzs7O1FBRTdCLFVBQVUsS0FBQztRQUNYLGlCQUFVLEtBQVksbUJBQVMsbUJBQWlCLElBQUk7UUFFcEQ7NEJBQ1M7OztZQUFMO2NBQ0MsRUFBRSxFQUFFLEdBQUcsTUFBTTtnQkFDWCxLQUFLOztnQkFDSixRQUFPLFVBQVUsS0FBQyxFQUFFLE1BQU0sR0FBRyx3QkFBUSxLQUFDLEVBQUUsTUFBTSxHQUFHLElBQVcsSUFBSSxXQUFTLElBQUk7b0JBQ2pFLEtBQUssT0FBTzs7b0JBQXhCOztnQkFDQSxLQUFLLGdCQUFMLEtBQUs7Z0JBQ0wsS0FBSyxHQUFHLHlCQUFVLEtBQUssR0FBRyx5QkFBSyxJQUFHLEtBQUc7OztzQkFFVDs7b0JBQWpDLEtBQUMsRUFBRSxNQUFNLEtBQUM7O1FBRWIsUUFBUSxLQUFDLEVBQUUsTUFBTTs2QkFFUixPQUFPLEtBQUs7OztZQUFqQjtZQUNBLE9BQU8sTUFBTSxLQUFLLE1BQU07aUNBQ2YsT0FBTyxLQUFLLEtBQUssSUFBSSxJQUFJLFFBQVEsZUFBTSxHQUFFOzt1QkFBTSxJQUFJOzs7O2dCQUF4RDtnQkFDQSxLQUFLLE9BQU8sRUFBRSxLQUFFLE1BQU0sS0FBSyxHQUFHLElBQUksS0FBSzs7WUFDM0MsTUFBTSxLQUFLOztRQUVmLFVBQVUsUUFBUSxjQUFLOzs7O2NBQ2xCLEVBQUUsRUFBRSxHQUFHLE1BQU07aUJBQ0MsS0FBSzs7d0JBQWpCLEVBQUU7O1lBQ0wsTUFBUSxLQUFLLEtBQU0sS0FBSztZQUN4QixRQUFRO2lCQUNKLEtBQU8sS0FBSzs7Z0JBQVYsSUFBSyxLQUFLO2dCQUNaLElBQUksT0FBTztvQkFDRyxJQUFJLE1BQU0sTUFBSyxLQUFNLE1BQU07O29CQUF6QyxTQUFTOzs7b0JBQ1osSUFBSSxVQUFTLE1BQU0sS0FBSyxJQUFHOztnQkFFL0IsTUFBTTtrQkFFWCwrQkFBcUI7O2VBRWpCLFFBQVEsZUFBSzs7OztpQkFDZ0IsS0FBQyxVQUFVLEVBQUU7O3dCQUFuQyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUU7O1lBQ2YsU0FBUyxLQUFDLFdBQVcsRUFBRTtZQUN2QixJQUFJLEtBQUMsVUFBVSxPQUFPLEVBQUU7Z0JBQ0YsSUFBSSxLQUFNLE9BQU8sT0FBTyxPQUFNLEVBQUU7O3dCQUFuRCxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUU7O29CQUNkLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRTs7a0JBRXJCLCtCQUFxQixLQUFJOzs7O1dBRW5CLEVBQUUsSUFBSSxHQUFHLE9BQU8sS0FBQyxvQkFBb0IsSUFBSTtlQUMzQyxLQUFDLGFBQWEsRUFBRSxFQUFFLEdBQUc7a0JBRXpCLG1CQUFTLEdBQUU7Ozs7VUFFTixFQUFFLEVBQUUsR0FBRyxNQUFNO1FBQ2QsTUFBQSxhQUFBLEtBQU07UUFDTixNQUFBLGFBQUEsS0FBTTtRQUNOLFNBQVUsS0FBQyxXQUFXO1VBQ3JCLElBQUksS0FBSyxLQUFDLFNBQVMsT0FBTyxFQUFFLEdBQUc7UUFFaEMsSUFBUSxPQUFPLE9BQU87UUFDdEIsSUFBUSxLQUFDLFdBQVcsT0FBTztRQUMzQixRQUFRLE1BQUssT0FBTyxPQUFPLFNBQU87UUFDbEMsT0FBUyxFQUFFLEVBQUUsRUFBRTtRQUNmLE9BQVEsU0FBUyxPQUFPLElBQUksRUFBRSxFQUFFLE1BQU0sRUFBRSxFQUFFLEVBQUU7UUFDNUMsY0FBWSxFQUFFLEtBQUssVUFBVSxLQUFDLEVBQUUsTUFBTTtRQUV0QyxPQUFPLEtBQUMsY0FBYyxPQUFPO1lBQzFCLElBQUksS0FBTSxPQUFPLEtBQU0sUUFBTzs7WUFDN0IsT0FBTyxFQUFFLEdBQUcsS0FBSzs7Z0JBRWQ7O2lCQUNIO3VCQUFROztpQkFDUjt1QkFBUTs7aUJBQ1I7b0JBQ2EsSUFBSTs7MkJBQVg7O3dCQUNGLElBQUksT0FBTyxJQUFJLEVBQUUsRUFBRSxLQUFLOztpQkFDNUI7b0JBQ2EsSUFBSTs7MkJBQVg7O3dCQUNGLElBQUksT0FBTyxJQUFJLEVBQUUsRUFBRSxLQUFLOzs7O2tCQUVwQyxtQkFBUyxHQUFFLEtBQUksUUFBTTs7OztVQUVoQixFQUFFLEVBQUUsR0FBRyxNQUFNO1FBQ2QsTUFBQSxhQUFBLEtBQU07UUFDTixNQUFBLGFBQUEsS0FBTTtVQUNMLElBQUksS0FBSyxLQUFDLFNBQVMsS0FBQyxXQUFXLEdBQUcsRUFBRSxHQUFHO1FBRXhDLEtBQUssTUFBTSxLQUFDLFVBQVU7UUFDdEIsS0FBSztRQUNMLElBQUssS0FBQyxFQUFFLE1BQU07YUFFVixJQUFLLE9BQUk7O2dCQUNOLE1BQU07O29CQUNGLElBQUk7O29CQUNILEtBQUs7O3lCQUNELEtBQUs7O29CQUNULE1BQU07b0JBQ04sSUFBSSxLQUFDLFNBQVMsTUFBSTs7Ozs7b0JBRW5CLElBQUksS0FBQyxTQUFTLE1BQUk7O29CQUNqQixLQUFLOzt5QkFDRCxLQUFLLElBQUU7O29CQUNYLE1BQU07b0JBQ04sSUFBSTs7OztRQUVoQixlQUFVLEtBQUssS0FBQyxVQUFVO1lBQ0ssS0FBQzs7WUFBaEMsY0FBVSxJQUFJLEtBQUMsU0FBUzs7VUFFdkIsR0FBRyxJQUFJLE9BQU8sS0FBQyxRQUFRLEtBQUMsV0FBVyxJQUFJLEVBQUU7Z0JBQ3pDLEdBQUcsR0FBRyxJQUFJO2tCQUVmLG1CQUFTLEdBQUU7Ozs7VUFFTixFQUFFLEVBQUUsR0FBRyxNQUFNO1FBQ2QsTUFBQSxhQUFBLEtBQU07UUFDTixNQUFBLGFBQUEsS0FBTTtRQUNOLFNBQVUsS0FBQyxXQUFXO1VBQ3JCLElBQUksS0FBSyxLQUFDLFNBQVMsT0FBTyxFQUFFLEdBQUc7UUFFaEMsUUFBUSxNQUFLLE9BQU8sT0FBTyxTQUFPO1FBQ2xDLElBQVEsS0FBQyxXQUFXLE9BQU87UUFDM0IsUUFBUSxLQUFLLE1BQU0sU0FBVSxLQUFLLE9BQU87WUFFdEMsUUFBTzs7Z0JBQ2UsS0FBQyxjQUFlLE9BQU8sS0FBQyxTQUFTOzt3QkFBbkQsRUFBRSxFQUFFLEdBQUc7O2dCQUNXLEtBQUs7O3dCQUF2QixFQUFFLEVBQUUsS0FBRyxFQUFFOztnQkFDUyxTQUFVOzt3QkFBNUIsSUFBRSxFQUFFLEVBQUUsRUFBRTs7Z0JBQ1U7O3dCQUFsQixFQUFFLEVBQUUsS0FBRyxFQUFFOztpQkFDYSxTQUFVLElBQUUsTUFBSzs7d0JBQXZDLEVBQUUsRUFBRSxFQUFFOztvQkFDTixJQUFFLEVBQUUsRUFBRSxFQUFFOztZQUVJLFFBQU87O29CQUF2QixFQUFFLEVBQUUsR0FBRzs7WUFDUyxLQUFLLEtBQU0sS0FBSzs7b0JBQWhDLEVBQUUsRUFBRSxLQUFHLEVBQUU7O1lBQ08sSUFBSSxLQUFNLE1BQUssT0FBTyxPQUFPLE1BQU8sTUFBTTs7b0JBQTFELEVBQUUsRUFBRSxLQUFHLEVBQUU7O2dCQUNYLElBQUUsRUFBRSxFQUFFLEVBQUU7a0JBRWIsdUJBQWE7Ozs7VUFFUixFQUFFLEVBQUUsR0FBRyxNQUFNO1FBQ2QsTUFBQSxhQUFBLEtBQU07UUFDTixNQUFBLGFBQUEsS0FBTTtVQUNMLElBQUksS0FBSyxLQUFDLFNBQVMsS0FBQyxXQUFXLEdBQUcsRUFBRSxHQUFHO2dCQUN2QyxFQUFFO2tCQUVQLG9CQUFVLEdBQUU7Ozs7UUFFUixTQUFTLEtBQUMsV0FBVztnQkFDcEIsT0FBTyxPQUFPLEdBQUcsRUFBRSxLQUFDLFdBQVcsT0FBTyxHQUFHO2tCQUU5Qyx3QkFBYyxHQUFFOzs7O1FBRVosU0FBUyxLQUFDLFdBQVc7WUFDRyxNQUFLLE9BQU8sT0FBTyxTQUFPOztvQkFBL0MsT0FBTyxJQUFJLEVBQUUsRUFBRTs7Z0JBQ2pCLEtBQUMsV0FBVyxPQUFPLEdBQUcsRUFBRSxFQUFFO2tCQUUvQixtQkFBUyxHQUFFOztZQUVNLElBQUUsSUFBSSxLQUFDLFNBQVM7O29CQUExQixFQUFFLElBQUU7O1lBQ00sSUFBRSxJQUFJLEtBQUMsRUFBRSxNQUFNOztvQkFBekIsSUFBRSxFQUFFOztlQUNQO2tCQUVKLG1CQUFTLEdBQUU7O1lBRU0sSUFBSTs7b0JBQWQsRUFBRSxJQUFFOztZQUNxQixJQUFJOztvQkFBN0IsSUFBRSxFQUFFLEtBQUMsU0FBUyxJQUFFLEtBQUc7O2VBQ3RCO2tCQUVKLHlCQUFlLEtBQUk7Ozs7UUFFZixtQkFBVSxHQUFFOzttQkFBTSxFQUFFLEtBQUssRUFBRSxPQUFPLEVBQUUsT0FBTSxFQUFFLE1BQU8sRUFBRSxNQUFNLEVBQUU7O2VBQzdELFFBQVEsSUFBSSxHQUFHLElBQUksS0FBSyxJQUFJLEdBQUcsSUFBSSxRQUFTLFFBQVEsSUFBSSxHQUFHLElBQUksS0FBSyxJQUFJLEdBQUcsSUFBSTtrQkFFbkYsdUJBQWE7Ozs7WUFFK0IsSUFBSSxPQUFNLElBQUksT0FBVSxLQUFDLFVBQVUsSUFBSTs7bUJBQTdFLEtBQUssZ0JBQWdCLEtBQUMsRUFBRSxNQUFNOztRQUVoQyxTQUFTLEtBQUMsV0FBVyxJQUFJO1FBQ3pCLGdCQUFTLElBQUksR0FBTSxPQUFPO1FBQzFCLE9BQVMsSUFBSSxNQUFNLE9BQU8sUUFBUSxJQUFJLEtBQUssSUFBSSxhQUFPLElBQUksR0FBTSxPQUFPO2lCQUNsRSxVQUFXO2tCQUVwQiwwQkFBZ0IsR0FBRSxLQUFJOzs7O1FBRWxCLElBQUksS0FBQyxTQUFTO1VBQ2IsRUFBRSxLQUFLO2dCQUVEOztpQkFDSDt1QkFBVyxLQUFDLFFBQVEsRUFBRSxlQUFHLGNBQUEsSUFBSyx5Q0FBUTs7aUJBQ3RDO2lCQUNLLEdBQUcsTUFBTSxLQUFDLFlBQVk7cUJBQ2EsS0FBQyxRQUFRLEdBQUk7OzRCQUE5QyxLQUFDLEVBQUUsTUFBTSxHQUFHLE9BQU8sRUFBRSxFQUFFOzt1QkFDeEIsS0FBQyxRQUFRLEVBQUUsY0FBRSxjQUFBLElBQUsseUNBQVE7O2lCQUNoQztpQkFBTztzQkFDcUIsY0FBQSxJQUFLLHFCQUFTLEtBQUMsVUFBVTs7MkJBQS9DLEtBQUMsUUFBUSxFQUFFOzt3QkFDVixJQUFJLEtBQUssd0NBQXdDLEtBQUMsRUFBRSxPQUFPLEVBQUUsR0FBRyxJQUFJLEtBQUssRUFBRSxFQUFFOzs7O1lBRXBFLEtBQUMsVUFBVTs7bUJBQTdCLEtBQUMsUUFBUSxFQUFFOztRQUViLE9BQU8sS0FBQyxFQUFFLE1BQU07UUFDaEIsTUFBTyxLQUFLLFVBQVU7Z0JBRWY7O2lCQUNIO3dCQUFhLEVBQUUsRUFBRSxFQUFFOztpQkFDbkI7d0JBQWEsS0FBSyxPQUFPLEVBQUUsRUFBRTs7aUJBQzdCOzBCQUFjLElBQUksTUFBTSxNQUFNLElBQUcsRUFBRSxFQUFFOztpQkFDckM7MEJBQWMsSUFBSSxNQUFNLE1BQU0sS0FBSyxTQUFRLEVBQUUsRUFBRTs7OztrQkFFdkQsb0NBQTBCLEtBQUk7Ozs7c0JBRWpCLEtBQUM7O1lBQ04sS0FBQyxVQUFVLEtBQUM7WUFDWixLQUFDLG1CQUFtQixLQUFDLEVBQUUsV0FBVzs7UUFFdEMsVUFBVSxLQUFDLEVBQUUsUUFBUSxlQUFLLEdBQUU7O21CQUFNLEtBQUMsZUFBZSxFQUFFLElBQUk7O1FBRXhELE9BQU8sS0FBQyxpQkFBaUIsT0FBTyxLQUFDLFFBQVEsY0FBSyxHQUFFOzttQkFBTSxLQUFLLHFCQUFxQixFQUFFLEdBQUcsRUFBRSxLQUFLLFFBQVEsR0FBRyxHQUFHLFFBQVEsR0FBRzs7UUFFckgsS0FBQyxjQUFjO2VBQ2YsS0FBQyxXQUFXLFNBQVEsT0FBTyxjQUFjLFlBQVk7a0JBRXpEOzs7O1FBRUksT0FBVSxLQUFDLEVBQUUsV0FBVyxjQUFLOztvQkFBTyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFOztRQUNyRDs0QkFFUyxLQUFDOzs7WUFBTjtjQUVDLEVBQUUsS0FBSyxLQUFDLFlBQVk7WUFDckIsS0FBUSxLQUFDLFNBQVMsRUFBRTtZQUNwQixNQUFRLEtBQUsscUJBQVc7O3VCQUFNLEtBQUMsY0FBYyxFQUFFOztnQkFFNUMsTUFBTTs7Z0JBQ0wsS0FBSyxLQUFLO2dCQUNWLFFBQVEsS0FBSyxLQUFDLGFBQWEsRUFBRTs7cUJBQ3pCLEtBQUssS0FBQyxRQUFRLEVBQUc7O2dCQUNyQixLQUFLLEtBQUMsU0FBUyxHQUFHLEdBQUksR0FBRztnQkFDekIsS0FBSyxLQUFLLEtBQUssR0FBRztnQkFDbEIsS0FBSyxLQUFLLEtBQUssR0FBRztnQkFDbEIsUUFBUSxLQUFLLEtBQUMsYUFBYSxHQUFHLEdBQUksR0FBRzs7OztnQkFFckMsUUFBUSxLQUFLOzs7UUFFckIsS0FBQyxjQUFjO2VBQ2YsS0FBQyxXQUFXLFNBQVEsS0FBSztrQkFFN0I7Ozs7UUFFSSxPQUFVLEtBQUMsRUFBRSxXQUFXLGNBQUs7O29CQUFPLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUU7O1FBQ3JEOzRCQUVTLEtBQUM7OztZQUFOO2NBRUMsRUFBRSxLQUFLLEtBQUMsWUFBWTtZQUNyQixLQUFRLEtBQUMsU0FBUyxFQUFFO1lBQ3BCLE1BQVEsS0FBSyxxQkFBVzs7dUJBQU0sS0FBQyxjQUFjLEVBQUU7O2dCQUU1QyxNQUFNOztnQkFDTCxRQUFRLEtBQUs7Z0JBQ2I7O1lBRUosTUFBTSxLQUFLO1lBQ1gsS0FBTSxLQUFDLFFBQVEsRUFBRztnQkFFZixNQUFPLEtBQUMsY0FBYyxJQUFJLEtBQUMsU0FBUyxHQUFHLEdBQUksR0FBRzs7Z0JBQzdDLEtBQUssS0FBQyxTQUFTLEdBQUcsR0FBSSxHQUFHO2dCQUN6QixJQUFJLEtBQUssR0FBRztnQkFDWixJQUFJLEtBQUssR0FBRztnQkFDWixRQUFRLEtBQUssS0FBQyxhQUFhLEdBQUcsR0FBSSxHQUFHOzs7O2dCQUVyQyxLQUFLLE9BQU8sSUFBSTtnQkFDaEIsUUFBUSxNQUFNLElBQUksR0FBRyxJQUFJLEdBQUcsRUFBRTs7O1FBRXRDLEtBQUMsY0FBYztlQUNmLEtBQUMsV0FBVyxTQUFRLEtBQUs7a0JBRTdCLHVCQUFhLEdBQUU7Ozs7UUFFWCxJQUFJLEtBQUMsYUFBYSxFQUFFLEVBQUUsRUFBRSxJQUFJO1VBQzNCLEVBQUUsR0FBRyxFQUFFLE1BQU0sS0FBQyxTQUFTLEVBQUU7ZUFDMUIsS0FBQyxRQUFRLEVBQUUsSUFBSSxFQUFFO2tCQUVyQjs7OztRQUVJLFdBQVc7UUFDWDs0QkFDUyxLQUFDOzs7WUFBTjtjQUNDLEVBQUUsS0FBSyxLQUFDLFlBQVk7Z0JBQ1QsS0FBSyxPQUFPLEtBQUs7O2dCQUE3Qjs7WUFDQSxLQUFLLE9BQU8sS0FBSztZQUNqQixLQUFLLEtBQUssS0FBQyxTQUFTLEVBQUU7O2VBQzFCLEtBQUssZUFBTSxHQUFFOztvQkFBTyxFQUFFLEtBQUssRUFBRSxRQUFRLEVBQUUsS0FBSyxFQUFFOztrQkFFbEQ7O2VBQXFCLEtBQUMsY0FBYyxLQUFDLGtCQUFrQjtrQkFFdkQ7Ozs7UUFFSTt1QkFFUyxLQUFDLEVBQUU7O2dDQUNDLEtBQUMsRUFBRTs7O2dCQUFSO29CQUNVLEVBQUUsT0FBTSxFQUFFLE9BQVUsS0FBQyxVQUFVLEVBQUU7OzJCQUF6Qzs7Z0JBQ0YsS0FBSyxLQUFDLGFBQWEsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLElBQUk7Z0JBQ25DLEtBQUssS0FBQyxhQUFhLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxLQUFLO29CQUMxQixPQUFNOzsyQkFBZDs7Z0JBQ0YsS0FBSyxFQUFFLGlCQUFQLEtBQUssRUFBRTtxQkFDSCxJQUFLLGlCQUFRLEdBQUc7O29CQUNoQixLQUFLLEVBQUUsSUFBSSxLQUFLOzs7Ozs7aUNBRWYsS0FBQzs7O2dCQUFOO3FCQUNjLEtBQUMsVUFBVSxFQUFFOzsyQkFBekI7O2tCQUNELEVBQUUsS0FBSyxLQUFDLFlBQVk7b0JBQ1gsTUFBSzs7MkJBQWI7O2dCQUNGLEtBQUssZ0JBQUwsS0FBSztnQkFDTCxLQUFLLEdBQUcsS0FBSzs7O1FBRXJCO2FBQ0ksS0FBUTs7WUFBTixLQUFNO1lBQ1IsS0FBSyxNQUFNLFNBQVMsSUFBSSxLQUFLLGVBQU0sR0FBRTs7dUJBQU0sSUFBSTs7WUFDL0M7aUNBQ1M7OztnQkFBTDtnQ0FDUyxRQUFRLGdCQUFPLE9BQU0sSUFBRTs7b0JBQzVCLGdCQUFPLEtBQUs7Ozs7b0JBRVosR0FBRyxNQUFNLEVBQUU7OztZQUNuQixPQUFPLEtBQUs7O2VBQ2hCO2tCQUVKLG9CQUFVLEdBQUU7Ozs7UUFFUixTQUFTLEtBQUMsV0FBVztRQUNyQixPQUFTLEtBQUMsRUFBRSxNQUFNO1FBQ2xCLElBQVMsT0FBTyxPQUFPO1FBQ3ZCO1FBQ0EsSUFBUztlQUNILElBQUk7O1lBQ04sTUFBTSxPQUFPLGVBQU07O3VCQUFNLEVBQUUsT0FBTTs7WUFDakMsTUFBTSxNQUFNLElBQUksS0FBSztZQUNyQixJQUFNLE9BQU8sT0FBTztZQUNwQixNQUFPLEtBQUcsSUFBSSxLQUFLLE9BQU8sT0FBTyxLQUFHLEtBQUssS0FBSztZQUM5QyxLQUFNO21CQUNRLEtBQUssWUFBTSxLQUFLLEtBQUcsSUFBTyxJQUFJOztnQkFBNUMsTUFBTTs7WUFDTixNQUFNLE1BQU0sR0FBRyxFQUFFLElBQUksR0FBRyxHQUFHLEdBQUcsT0FBTTtZQUNwQyxJQUFJLEtBQUc7O2VBQ1g7a0JBRUosbUJBQVMsR0FBRTs7Ozs0QkFFSSxFQUFFO2FBQVA7O1lBQUY7Z0JBQ3VCLEVBQUUsWUFBZ0IsRUFBRSxTQUFTLEVBQUUsS0FBSyxLQUFBLElBQUksRUFBRTs7dUJBQS9ELEVBQUUsR0FBRyxLQUFLLElBQUksRUFBRTs7OzZCQUNYLEVBQUU7YUFBUDs7WUFBRjtnQkFDdUIsRUFBRSxZQUFnQixFQUFFLFFBQVMsTUFBSyxFQUFFOzt1QkFBekQsRUFBRSxHQUFHLEtBQUssSUFBSSxFQUFFOzs7NkJBQ1gsRUFBRTthQUFQOztZQUFGO2lCQUMyQixFQUFFLFNBQWEsRUFBRSxZQUFZLEVBQUUsS0FBSyxLQUFBLElBQUksRUFBRTs7dUJBQW5FLEVBQUUsR0FBRyxLQUFLLElBQUksRUFBRTs7O2VBQ3RCLEVBQUU7a0JBRU4sdUJBQWEsUUFBTyxNQUFLOzs7O1FBRXJCLFFBQVEsS0FBQyxFQUFFLE1BQU07UUFDakI7UUFDQTthQUVJLEtBQVE7O1lBQU4sS0FBTTtZQUVSLElBQVEsT0FBTztZQUNmLFFBQVEsS0FBQyxTQUFTLEVBQUU7WUFDcEIsT0FBUSxNQUFNLEtBQUssS0FBQyxFQUFFLE1BQU07WUFDNUI7Z0JBRUc7O2dCQUNDLFFBQVEsUUFBTyxVQUFXLGdCQUFPLE9BQU0sS0FBQyxTQUFTLEtBQUc7b0NBQ3pDO3FCQUFMOztvQkFBRjt5QkFDZ0IsRUFBRSxVQUFVLFNBQVUsTUFBSyxNQUFNLFNBQU87O3dCQUF4RDs7b0JBQ0EsTUFBSyxRQUFPLFFBQVEsSUFBRSxJQUFJLElBQUU7b0JBQzVCLE1BQU0sTUFBTSxHQUFHO29CQUNmLE1BQU0sR0FBRyxJQUFJLE1BQU0sR0FBRztvQkFDdEIsTUFBTSxHQUFHLElBQUk7O29CQUNkOztvQkFDQyxNQUFNLEtBQUssTUFBTSxNQUFNO29CQUN2QixtQkFBVSxLQUFLLG1CQUFVLEVBQUUsR0FBRyxtQkFBVSxFQUFFOztxQ0FDckM7OztvQkFBTDtvQkFDQSxNQUFNLE1BQU0sRUFBRSxFQUFFLEVBQUUsR0FBRyxFQUFFLEVBQUUsRUFBRSxHQUFHLFFBQVE7b0JBQ3RDLE1BQU0sTUFBTSxFQUFFLEVBQUUsRUFBRSxHQUFHLEVBQUUsRUFBRSxFQUFFOzs7OztxQ0FFdEI7OztvQkFBTDt3QkFDRyxFQUFFOzt3QkFDRCxRQUFPLEVBQUUsRUFBRSxLQUFLLEVBQUUsRUFBRSxNQUFNLEtBQUssTUFBTSxFQUFFLEVBQUUsR0FBRyxFQUFFLEVBQUUsUUFBTyxLQUFDLEtBQUssUUFBUTt3QkFDckUsTUFBTSxNQUFNLEVBQUUsRUFBRSxFQUFFLEdBQUcsRUFBRSxFQUFFLEVBQUUsR0FBRyxRQUFRLEtBQUssTUFBTSxRQUFPO3dCQUN4RCxNQUFNLE1BQU0sS0FBSzt3QkFDakIsTUFBTSxNQUFNLEVBQUUsRUFBRSxFQUFFLEdBQUcsRUFBRSxFQUFFLEVBQUUsR0FBRyxRQUFRLEtBQUssTUFBTSxRQUFPOzs7O3dCQUV4RCxNQUFNLE1BQU0sRUFBRSxFQUFFLEVBQUUsR0FBRyxFQUFFLEVBQUUsRUFBRSxHQUFHLFFBQVE7O29CQUMxQyxNQUFNLE1BQU0sRUFBRSxFQUFFLEVBQUUsR0FBRyxFQUFFLEVBQUUsRUFBRTs7O1lBRW5DO1lBQ0E7aUNBQ1M7OztnQkFBTDtnQkFDQSxHQUFHLEtBQUssSUFBSTtnQkFDWixNQUFNLElBQUksbUJBQVEsRUFBRSwyQkFBTyxLQUFLLE1BQU0sRUFBRSxFQUFFLEVBQUU7O1lBRWhELE1BQU0sS0FBSztZQUNYLEtBQUssTUFBTyxNQUFNLE1BQU0sR0FBRyxHQUFHLElBQUksSUFBSTtnQkFDbkMsTUFBTTs7Z0JBQUssTUFBTSxNQUFNLEVBQUUsTUFBTSxHQUFHLEdBQUcsRUFBRSxNQUFNLEdBQUcsR0FBRyxLQUFLLEtBQUssTUFBTSxNQUFNLEdBQUcsR0FBRyxNQUFNLEdBQUc7OztRQUUvRjtRQUNBOzZCQUNXO2FBQUw7O1lBQUY7WUFDQSxNQUFNLEtBQUssT0FBTztZQUNsQixPQUFPLEtBQUs7Z0JBQ1QsTUFBTSxJQUFFOztnQkFDUCxNQUFNLElBQUUsR0FBRyxRQUFRLE9BQU87Z0JBQzFCLE9BQU8sS0FBSyxNQUFNLElBQUUsR0FBRzs7O1lBQzVCLEtBQUssTUFBTSxNQUFNLFNBQU87O1lBQ3ZCLEdBQUcsUUFBUSxPQUFPO1lBQ2xCLE9BQU8sS0FBSyxHQUFHOztRQUNuQixRQUFRO1FBRVIsb0JBQVUsR0FBRTs7OztZQUNSLEtBQUssTUFBTTtnQkFDYyxPQUFPLEdBQUcsS0FBSyxLQUFBLEtBQUssR0FBRzs7d0JBQTdDLElBQUksR0FBRyxFQUFFLEdBQUc7O3NCQUNiLEtBQUssS0FBSyxLQUFDLFFBQVEsS0FBSyxHQUFHLEtBQUssSUFBRyxNQUFNOztRQUUvQyxVQUFVLEtBQUMsYUFBYSxjQUFLOzttQkFBTSxPQUFPLEVBQUUsR0FBRyxFQUFFOztRQUNqRCxPQUFVLEtBQUMsRUFBRSxXQUFXLGNBQUs7O21CQUFNLE9BQU8sRUFBRSxHQUFHLEVBQUUsSUFBSSxPQUFPLE9BQU8sRUFBRSxHQUFHLEVBQUU7O1FBRTFFLEtBQUMsU0FBUztRQUNWLEtBQUMsY0FBYztlQUNmLEtBQUMsV0FBVyxTQUFRLEtBQUssS0FBQyxFQUFFO2tCQUVoQyxpQkFBTzs7ZUFBTSxLQUFDLEVBQUUsS0FBSztrQkFFckIsb0JBQVUsS0FBSTs7ZUFBUztrQkFFdkI7O2VBRUksS0FBQyxLQUFLLE9BQU8sY0FBSzs7b0JBQU8sRUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHLE9BQU8sSUFBSSxLQUFLLEdBQUcsRUFBRSxLQUFHLEVBQUUsS0FBRzs7a0JBRXJFLHlCQUFlOztlQUVYLEtBQUMsY0FBYyxNQUFNLGNBQUs7Ozs7b0JBQU8sRUFBRSxFQUFFLEVBQUUsWUFBUSxhQUFFLEVBQUUsTUFBTSx5QkFBSyxNQUFLOztrQkFPdkUsc0JBQVksTUFBSyxPQUFNLE1BQUssTUFBSyxTQUFPOzs7O1FBRXBDLFVBQVU7UUFDVixNQUFTO1FBQ1QsT0FBUyxLQUFDLFdBQVcsS0FBSztRQUMxQixRQUFTO2FBRUwsS0FBTSxRQUFJLEtBQUs7O2dCQUVaLE1BQU0sS0FBRyxLQUFLLE1BQU0sdUJBQWMsU0FBVSxLQUFLOztnQkFFaEQsZ0JBQVksRUFBRSxPQUFLO2dCQUNuQixRQUFRO29CQUNPLFFBQVMsTUFBTSx1QkFBZSxNQUFNLGlCQUFTLEtBQUssS0FBWSxJQUFJOztvQkFBakYsUUFBUTs7b0JBQ00sTUFBTSxLQUFHLEtBQUssTUFBTSxTQUFTOztvQkFBM0MsUUFBUTs7Z0JBRVIsT0FBTyxLQUFLO2dCQUNaLE1BQU07O2dCQUVJLGVBQVMsS0FBSyxLQUFRLElBQUk7O2dCQUF4QyxNQUFNLEtBQUc7OztlQUViO2tCQUVKLHNCQUFZLE1BQUssT0FBTSxNQUFLLE1BQUssU0FBTzs7UUFFcEMsaUJBQWEsZ0JBQVcsT0FBSztnQkFFN0IsT0FBUSxLQUFDLFdBQVcsS0FBSyxNQUFNLEtBQUssS0FBSyxRQUN6QyxNQUFRLE1BQ1IsT0FBUSxPQUNSLElBQVEsS0FBSztrQkFFakIsc0JBQVksUUFBTzs7WUFFUyxJQUFFLElBQUksT0FBTyxPQUFPOzttQkFBMUMsT0FBTyxPQUFPLElBQUU7O2VBQ2xCLE9BQU87a0JBRVgseUJBQWUsUUFBTzs7Z0JBQUssSUFBSSxJQUFJLE9BQU8sU0FBUztrQkFFbkQscUJBQVcsUUFBTyxHQUFFLEtBQUc7Ozs7UUFFbkIsU0FBUyxPQUFPO1FBQ2hCLElBQUksT0FBTyxTQUFPO2VBQ0wsSUFBSSxLQUFNLE9BQU8sS0FBSzs7WUFBbkMsS0FBSzs7WUFDSyxLQUFLLEtBQU0sSUFBSSxLQUFNLE9BQU8sT0FBTTs7WUFBNUMsS0FBSzs7ZUFDTDtrQkFFSixvQkFBVSxRQUFPLEdBQUUsS0FBRyxHQUFFLEtBQUc7Ozs7V0FFdEIsUUFBTyxPQUFNLE9BQU87UUFFckIsSUFBTSxLQUFDLFVBQVUsT0FBTyxFQUFFO1FBQzFCLE1BQU0sS0FBQyxjQUFjLE9BQU8sS0FBSyxjQUFVLEVBQUUsUUFBUSxNQUFNLE9BQU8sY0FBVSxFQUFFLElBQUUsT0FBTztnQkFFdEYsSUFBSTtrQkFFVCxtQkFBUyxRQUFPLEdBQUU7Ozs7V0FFYixRQUFPLE9BQU0sT0FBTztRQUVyQixjQUFhLEVBQUUsT0FBTyxTQUFPLEVBQUU7UUFDL0IsSUFBTyxPQUFPO1FBQ2QsSUFBTyxLQUFDLFdBQVcsT0FBTztRQUMxQixPQUFPLEtBQUMsY0FBYyxPQUFPO1lBRVQsTUFBTTs7b0JBQXZCLEVBQUUsTUFBSSxLQUFLOztRQUVkLElBQUssTUFBTSxPQUFPLE1BQU07UUFDeEIsS0FBSztlQUNTLEtBQUssS0FBTSxNQUFNLEtBQUcsTUFBTTs7WUFBeEMsTUFBTTs7WUFFUSxLQUFLOztvQkFBaEIsR0FBRyxFQUFFOztZQUN3QixNQUFLLE9BQU8sU0FBTzs7b0JBQWhELE1BQU0sSUFBSSxNQUFNLEtBQUssRUFBRTs7Z0JBRXpCLEVBQUUsSUFBRSxNQUFNLEdBQUc7a0JBT2xCLHNCQUFZLE1BQUssTUFBSyxNQUFLOzs7O1FBRXZCLEtBQUssS0FBQyxXQUFXLEtBQUs7WUFFbkI7O21CQUNPOztnQkFDRixJQUFJLEtBQUMsYUFBYSxLQUFLLEdBQUcsS0FBSztvQkFDdEIsTUFBSzs7b0JBQWQ7O2dCQUNBLEtBQUssS0FBQyxXQUFXLEtBQUssS0FBRzs7O1FBRWpDLFNBQVM7YUFDTCxJQUFLLE9BQUk7O1lBQ1Qsa0JBQWMsRUFBRSxLQUFLLFNBQVMsS0FBSzs7Y0FDdkI7O21CQUFkOzt1QkFDRSxnQkFBVyxPQUFLO2tCQUV4QixzQkFBWSxNQUFLOztlQUVQLEtBQUssS0FBSyxpQkFBVyxLQUFLLEtBQVEsSUFBSTs7WUFDeEMsTUFBTTs7ZUFDVjtrQkFPSix3QkFBYyxNQUFLLElBQUcsTUFBSzs7OztZQUVoQixNQUFNLEtBQUs7O21CQUFoQjs7UUFFRixlQUFJLEtBQUssMEJBQU07UUFDZixRQUFRLEVBQUUsTUFBTTttQkFFYixRQUFXLFVBQVUsTUFBTSxlQUFNOzt1QkFBTSxNQUFLLGFBQWEsYUFBYSxLQUFLOzs7WUFDMUUsSUFBSTttQkFDRSxLQUFHLElBQUksS0FBSyxVQUFXLEtBQUssS0FBRyxPQUFNOztnQkFDdkMsS0FBSzs7bUJBQ1A7O21CQUVDLFVBQWEsVUFBVSxLQUFLLFFBQU87O21CQUF4Qzs7YUFFUzs7bUJBQVQ7O1lBRUssS0FBSyxRQUFPLGNBQVEsUUFBVzs7bUJBQXBDOzttQkFDSyxLQUFLLEtBQVEsSUFBSSxJQUFJLFNBQVMsS0FBSyxLQUFHLE9BQU07O21CQUFqRDs7WUFDSyxLQUFLLFFBQU8sY0FBUSxLQUFLLEtBQUcsSUFBTyxJQUFJLElBQUksU0FBUyxLQUFLLEtBQUcsT0FBTTs7bUJBQXZFOzttQkFFQyxTQUFZOztZQUNYLElBQUk7bUJBQ0UsS0FBRyxJQUFJLEtBQUssc0JBQVksS0FBSyxLQUFHLHlCQUFLLEtBQUksTUFBTSxLQUFLLFNBQVM7O2dCQUMvRCxLQUFLOzt1QkFDQSxLQUFLLEtBQUcsSUFBTyxJQUFJLFNBQVMsS0FBSyxLQUFHLElBQUUsT0FBTTs7dUJBQW5ELElBQUU7OztlQUVSIn0=
//# sourceURL=../../../../kode/ked/edit/act/wrap.kode
