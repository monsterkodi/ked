var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function () { var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, min: function () { var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isArr: function (o) {return Array.isArray(o)}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import belt from "../tool/belt.js"
import sue from "../tool/sue.js"

export default function ()
{
    return {isWrapped:(function (li)
    {
        var r, _8_27_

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
        var indices, _48_39_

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
        var all, _60_39_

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
        var n, _106_30_

        n = this.s.lines.length
        return n > 0 && !(this.rectree != null) && _k_.eql(this.wrap.ranges, [[0,n - 1]])
    }).bind(this),lineRuns:(function (li)
    {
        var _110_33_, _110_36_

        if (!((_110_33_=this.cells.screen) != null ? (_110_36_=_110_33_.t) != null ? _110_36_.textSizing : undefined : undefined))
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
        var cached, cells, cols, indent, key, layout, runs, scale, wrapped, _119_31_, _127_21_

        line = (line != null ? line : ((_119_31_=this.s.lines[li]) != null ? _119_31_ : []))
        runs = this.lineRuns(li)
        wrapped = this.isWrapped(li)
        scale = this.lineScale(li)
        cols = _k_.max(1,parseInt(this.cells.cols / scale))
        indent = (wrapped ? this.lineWrapIndent(li,line,cols) : 0)
        key = (wrapped ? `${cols} ${this.wrap.word} ${indent} ${runs.join(' ')}` : `- ${runs.join(' ')}`)
        this.wrapLayouts = ((_127_21_=this.wrapLayouts) != null ? _127_21_ : new WeakMap())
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
        var clss, same, _147_42_

        same = line === this.s.lines[li]
        clss = (function (gi)
        {
            var _146_37_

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
        var _166_28_

        return !(this.rectree != null) && !_k_.empty(this.wrap.ranges)
    }).bind(this),wrapCols:(function (li)
    {
        return _k_.max(1,parseInt(this.cells.cols / this.lineScale(li)))
    }).bind(this),cursorKey:(function (c)
    {
        var _170_44_, _170_56_

        return `${c[0]} ${c[1]} ${((_170_44_=c[2]) != null ? _170_44_ : 0)} ${((_170_56_=c[3]) != null ? _170_56_ : 0)}`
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
        var o, _181_18_

        o = this.cursorOffsets
        if (!(o != null ? o.offs : undefined) || o.cursors !== this.s.cursors)
        {
            return [0,0]
        }
        return ((_181_18_=o.offs[i]) != null ? _181_18_ : [0,0])
    }).bind(this),mainCursorOffset:(function ()
    {
        return this.cursorOffsetAt(this.s.main)
    }).bind(this),cursorAt:(function (i)
    {
        var c, dx, dy, _187_54_

        c = ((_187_54_=this.s.cursors[_k_.clamp(0,this.s.cursors.length - 1,i)]) != null ? _187_54_ : [0,0])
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
        var c, i, key, o, off, pool, _208_26_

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
                pool[key] = ((_208_26_=pool[key]) != null ? _208_26_ : [])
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
            var _227_108_, _227_66_, _227_79_, _227_95_

            return (a[1] - b[1]) || (a[0] - b[0]) || ((((_227_66_=a[3]) != null ? _227_66_ : 0)) - (((_227_79_=b[3]) != null ? _227_79_ : 0))) || ((((_227_95_=a[2]) != null ? _227_95_ : 0)) - (((_227_108_=b[2]) != null ? _227_108_ : 0)))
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
        var apart, c, cursors, dx, dy, line, lines, pads, sep, shifted, x, y, _255_24_, _256_45_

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
                pads[y] = ((_255_24_=pads[y]) != null ? _255_24_ : {})
                pads[y][x] = _k_.max((((_256_45_=pads[y][x]) != null ? _256_45_ : 0)),dx + sep)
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
        var c, ind, line, rk, ry, x, y, _430_48_, _434_42_

        c = this.cursorAt(i)
        ;[x,y] = c
        switch (dir)
        {
            case 'up':
                return this.rowStep(c,-1,((_430_48_=(opt != null ? opt.count : undefined)) != null ? _430_48_ : 1))

            case 'down':
                [ry,rk] = this.rowOfCursor(c)
                if (!this.nextRow(ry,rk))
                {
                    return [this.s.lines[y].length,y,0,0]
                }
                return this.rowStep(c,1,((_434_42_=(opt != null ? opt.count : undefined)) != null ? _434_42_ : 1))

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
        var bl, blocks, c, k, k1, k2, ks, r, rows, y, _547_27_, _555_24_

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
                rows[r[1]] = ((_547_27_=rows[r[1]]) != null ? _547_27_ : [])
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
                rows[y] = ((_555_24_=rows[y]) != null ? _555_24_ : [])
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
        var at, bl, carry, cl, cursors, i, index, items, j, l, line, lines, mapPos, maps, out, p, result, sels, sep, split, tmp, u, units, y, _640_41_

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
                out = out.concat((((_640_41_=p.text) != null ? _640_41_ : line.slice(p.a,p.b))))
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
            var _681_68_

            return [a.y,a.y + _k_.max(1,((_681_68_=a.value[2]) != null ? _681_68_ : 1)) - 1]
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
        var c, n, words, _800_21_, _819_53_

        if (gi >= line.length)
        {
            return 0
        }
        c = ((_800_21_=clss(gi)) != null ? _800_21_ : '')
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
            while (gi + n < line.length && (((_819_53_=clss(gi + n)) != null ? _819_53_ : '')).split(' ').includes('number'))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid3JhcC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9hY3Qvd3JhcC5rb2RlIl0sIm1hcHBpbmdzIjoiOztPQUFhLFVBQUE7SUFBTTs7T0FDTCxXQUFQO09BQVksVUFBWjs7OztZQUlILHFCQUFXOzs7O2FBRUksS0FBQzs7bUJBQVY7OzRCQUVPLEtBQUMsS0FBSzs7O1lBQVg7aUJBQ1UsRUFBRSxNQUFNLE1BQUEsTUFBTSxFQUFFOzt1QkFBeEI7OztlQUNOO2tCQUVKLHlCQUFlOztRQUVYLEtBQUMsS0FBSyxTQUFTLEtBQUMsVUFBVTtRQUMxQixLQUFDLFdBQVc7ZUFDWixLQUFDLEtBQUs7a0JBRVYscUJBQVc7Ozs7UUFFUCxTQUFTLE9BQU8saUJBQVE7O21CQUFNLEVBQUUsTUFBTSxFQUFFO1dBQUksY0FBSzs7b0JBQU8sRUFBRSxHQUFHLEVBQUU7V0FBSyxlQUFNLEdBQUU7O21CQUFNLEVBQUUsS0FBSyxFQUFFOztRQUUzRjs0QkFDUzs7O1lBQUw7Z0JBQ0csT0FBTyxVQUFXLEVBQUUsTUFBTSxvQkFBVyxLQUFLOztnQkFDekMsb0JBQVcsYUFBUyxvQkFBVyxHQUFHLEVBQUU7Ozs7Z0JBRXBDLE9BQU8sS0FBSzs7O2VBQ3BCO2tCQUVKLDZCQUFtQjs7OztRQUVmLFNBQVMsS0FBQyxLQUFLOzRCQUNOOzs7WUFBTDtZQUNBO2lDQUNTOzs7Z0JBQUw7cUJBQ0csRUFBRSxNQUFNLEtBQUEsS0FBSyxFQUFFOzt3QkFDVSxFQUFFLEtBQUs7O3dCQUEvQixLQUFLLE1BQU0sRUFBRSxHQUFHLElBQUU7O3dCQUNNLElBQUksRUFBRTs7d0JBQTlCLEtBQUssTUFBTSxJQUFFLEVBQUUsRUFBRTs7Ozs7b0JBRWpCLEtBQUssS0FBSzs7O1lBQ2xCLFNBQVM7O2VBQ2I7a0JBRUo7Ozs7YUFFYSxLQUFDLGNBQWEsS0FBQzs7OztRQUV4QixVQUFVLEtBQUssZ0NBQWdDLEtBQUMsRUFBRSxXQUFXLEtBQUMsRUFBRTtzQkFDckQ7Ozs7WUFFUixRQUFRLGlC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
//# sourceURL=../../../../kode/ked/edit/act/wrap.kode
