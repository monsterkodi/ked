var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isArr: function (o) {return Array.isArray(o)}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var BREAKCLASS

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import belt from "../tool/belt.js"
import sue from "../tool/sue.js"

BREAKCLASS = 'number index'
export default function ()
{
    return {isWrapped:(function (li)
    {
        var r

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
        this.wrap.ranges = belt.mergeLineRanges(ranges)
        this.rowCache = null
        return this.emit('wrap.changed')
    }).bind(this),toggleWrap:(function ()
    {
        var indices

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
        var all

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
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            r = list[_b_]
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
        this.wrap.ranges = belt.mergeLineRanges(next)
        return this.rowCache = null
    }).bind(this),wrapsAll:(function ()
    {
        var n

        n = this.s.lines.length
        return n > 0 && !(this.rectree != null) && _k_.eql(this.wrap.ranges, [[0,n - 1]])
    }).bind(this),lineLayout:(function (li, line, raw)
    {
        var cached, cells, cols, ext, hide, indent, key, layout, pads, runs, scale, shape, wrapped, _127_31_, _142_21_

        line = (line != null ? line : ((_127_31_=this.s.lines[li]) != null ? _127_31_ : []))
        shape = ((line === this.s.lines[li]) ? (this.markd != null ? this.markd.shape(li,raw) : undefined) : null)
        hide = (shape != null ? shape.hide : undefined)
        pads = (shape != null ? shape.pads : undefined)
        runs = this.lineRuns(li)
        wrapped = this.isWrapped(li)
        scale = this.lineScale(li)
        cols = _k_.max(1,parseInt(this.cells.cols / scale))
        indent = (wrapped ? this.lineWrapIndent(li,line,cols,hide) : 0)
        ext = (this.syntax != null ? this.syntax.ext : undefined)
        key = (wrapped ? `${cols} ${this.wrap.word} ${indent} ${ext} ${runs.join(' ')}` : `- ${runs.join(' ')}`)
        if (hide)
        {
            key += ` ▪ ${hide.join(' ')}`
        }
        if (pads)
        {
            key += ` ▫ ${JSON.stringify(pads)}`
        }
        if ((shape != null ? shape.grid : undefined))
        {
            key += ` ▴ ${JSON.stringify(shape.grid)}`
        }
        this.wrapLayouts = ((_142_21_=this.wrapLayouts) != null ? _142_21_ : new WeakMap())
        if (_k_.isArr(line))
        {
            cached = this.wrapLayouts.get(line)
            if ((cached != null ? cached.key : undefined) === key)
            {
                return cached.layout
            }
        }
        cells = sue.cellPositionsForLine([line],0,runs,hide,pads)
        if (wrapped && (shape != null ? shape.grid : undefined))
        {
            layout = this.gridLayout(line,cells,shape.grid)
        }
        else if (wrapped)
        {
            layout = this.wrapLayout(line,cells,cols,this.wrap.word,indent,this.lineBreaks(li,line))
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
    }).bind(this),gridLayout:(function (line, cells, grid)
    {
        var col, g, j, r, row, rows, s, starts, sub

        starts = []
        row = []
        col = []
        var list = _k_.list(grid)
        for (var _c_ = 0; _c_ < list.length; _c_++)
        {
            g = list[_c_]
            starts.push(g.g0)
            row.push(0)
            col.push(g.x0)
            sub = this.wrapStarts(line.slice(g.ta,g.tb),cells.slice(g.ta,g.tb + 1),g.w,this.wrap.word)
            var list1 = _k_.list(sub)
            for (j = 0; j < list1.length; j++)
            {
                s = list1[j]
                if (j === 0)
                {
                    continue
                }
                starts.push(g.ta + s)
                row.push(j)
                col.push(g.x1)
            }
        }
        rows = 1
        var list2 = _k_.list(row)
        for (var _e_ = 0; _e_ < list2.length; _e_++)
        {
            r = list2[_e_]
            rows = _k_.max(rows,r + 1)
        }
        return {starts:starts,cells:cells,indent:0,len:line.length,grid:{row:row,col:col,rows:rows}}
    }).bind(this),lineWrapIndent:(function (li, line, cols, hide)
    {
        var clss, indent, same

        same = line === this.s.lines[li]
        clss = (function (gi)
        {
            return (same ? (this.syntax != null ? this.syntax.getClass(gi,li) : undefined) : null)
        }).bind(this)
        indent = this.wrapIndent(line,cols,clss,hide)
        if (!this.wrapGutter)
        {
            return indent
        }
        return _k_.min(_k_.max(indent,this.wrapGutter),parseInt(cols / 2))
    }).bind(this),lineBreaks:(function (li, line)
    {
        var breaks, gi, hit, prev

        if (line !== this.s.lines[li] || !(this.syntax != null))
        {
            return []
        }
        breaks = []
        prev = false
        for (gi = 0; gi < line.length; gi++)
        {
            hit = this.syntax.getClass(gi,li) === BREAKCLASS
            if (hit && !prev)
            {
                breaks.push(gi)
            }
            prev = hit
        }
        return breaks
    }).bind(this),lineRows:(function (li)
    {
        return this.wrapRows(this.lineLayout(li))
    }).bind(this),lineChunks:(function (li)
    {
        return this.lineLayout(li).starts.length
    }).bind(this),posInRow:(function (li, wrow, col)
    {
        return this.wrapPos(this.lineLayout(li),wrow,_k_.max(0,col))[0]
    }).bind(this),hasWrap:(function ()
    {
        return !(this.rectree != null) && !_k_.empty(this.wrap.ranges)
    }).bind(this),wrapCols:(function (li)
    {
        return _k_.max(1,parseInt(this.cells.cols / this.lineScale(li)))
    }).bind(this),cursorKey:(function (c)
    {
        var _214_44_, _214_56_

        return `${c[0]} ${c[1]} ${((_214_44_=c[2]) != null ? _214_44_ : 0)} ${((_214_56_=c[3]) != null ? _214_56_ : 0)}`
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
        var o, _225_18_

        o = this.cursorOffsets
        if (!(o != null ? o.offs : undefined) || o.cursors !== this.s.cursors)
        {
            return [0,0]
        }
        return ((_225_18_=o.offs[i]) != null ? _225_18_ : [0,0])
    }).bind(this),mainCursorOffset:(function ()
    {
        return this.cursorOffsetAt(this.s.main)
    }).bind(this),cursorAt:(function (i)
    {
        var c, dx, dy, _231_54_

        c = ((_231_54_=this.s.cursors[_k_.clamp(0,this.s.cursors.length - 1,i)]) != null ? _231_54_ : [0,0])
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
        var c, i, key, o, off, pool, _252_26_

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
                pool[key] = ((_252_26_=pool[key]) != null ? _252_26_ : [])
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
        if (this.wrapsAll())
        {
            col = _k_.min(col,this.wrapCols(y))
        }
        return [col * scale,wrow * scale]
    }).bind(this),linesAndCursorsWithoutGaps:(function (text = '')
    {
        var apart, c, cursors, dx, dy, line, lines, pads, sep, shifted, x, y, _284_24_, _285_45_

        cursors = this.allCursorsWithOffsets()
        apart = !(_k_.in('\n',text)) && !(_k_.in(text.slice(-1)[0],[' ','\t']))
        pads = {}
        var list = _k_.list(cursors)
        for (var _10_ = 0; _10_ < list.length; _10_++)
        {
            c = list[_10_]
            ;[x,y,dx,dy] = c
            if (dy < 0)
            {
                sep = ((apart && (this.s.lines[y][x] != null) && !(_k_.in(this.s.lines[y][x],[' ','\t']))) ? 1 : 0)
                if (dx + sep <= 0)
                {
                    continue
                }
                pads[y] = ((_284_24_=pads[y]) != null ? _284_24_ : {})
                pads[y][x] = _k_.max((((_285_45_=pads[y][x]) != null ? _285_45_ : 0)),dx + sep)
            }
        }
        if (_k_.empty(pads))
        {
            return [this.s.lines,this.allCursors()]
        }
        lines = this.s.lines.asMutable()
        var list1 = _k_.list(Object.keys(pads))
        for (var _11_ = 0; _11_ < list1.length; _11_++)
        {
            y = list1[_11_]
            line = Array.from(lines[y])
            var list2 = _k_.list(Object.keys(pads[y]).map(Number).sort(function (a, b)
            {
                return b - a
            }))
            for (var _12_ = 0; _12_ < list2.length; _12_++)
            {
                x = list2[_12_]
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
        ;[col,wrow] = this.wrapChunkCell(layout,x,dx,dy)
        s = layout.starts[wrow]
        e = this.wrapRowEnd(layout,wrow)
        final = wrow === layout.starts.length - 1
        bol = [s,y,0,0]
        eol = (final ? [layout.len,y,0,0] : [e,y,0,-1])
        ind = _k_.min(e,belt.numIndent(this.s.lines[y]))
        base = this.wrapRowIndent(layout,wrow)
        if (wrow > 0 && base > 0 && col === base && !layout.grid)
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
                    wrow = this.wrapRows(this.lineLayout(li,null,i === count - 1)) - 1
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
        ;[nx,ndx,ndy] = this.wrapPos(this.lineLayout(li,null,true),wrow,col)
        return [nx,li,ndx,ndy]
    }).bind(this),rowSide:(function (c, dir)
    {
        var atEnd, col, dx, dy, e, final, layout, single, wrow, x, y

        ;[x,y,dx,dy] = c
        dx = (dx != null ? dx : 0)
        dy = (dy != null ? dy : 0)
        layout = this.lineLayout(y)
        ;[col,wrow] = this.wrapChunkCell(layout,x,dx,dy)
        final = wrow === layout.starts.length - 1
        e = this.wrapRowEnd(layout,wrow)
        atEnd = dy < 0 || (final && x >= layout.len)
        single = this.s.cursors.length === 1
        if (single && dir === 'right' && !final)
        {
            if (dy < 0)
            {
                return [e,y,0,0]
            }
            if (dx < 0)
            {
                return [x,y,dx + 1,dy]
            }
            if (x + 1 === e)
            {
                return [e,y,0,-1]
            }
            return [x + 1,y,0,0]
        }
        if (single && dir === 'left')
        {
            if (dy < 0 && dx > 0)
            {
                return [x,y,0,-1]
            }
            if (wrow > 0 && x === layout.starts[wrow] && dx <= 0)
            {
                return [x,y,0,-1]
            }
        }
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
    }).bind(this),indexOfExtremeCursorInDirection:(function (cursors, dir, main)
    {
        var best, i, less, v, vals, vert

        vert = _k_.in(dir,['up','down'])
        less = _k_.in(dir,['up','left'])
        vals = cursors.map((function (c)
        {
            var col, row

            ;[col,row] = this.cursorCell(c)
            return (vert ? this.rowsBeforeLine(c[1]) + row : col)
        }).bind(this))
        best = 0
        var list = _k_.list(vals)
        for (i = 0; i < list.length; i++)
        {
            v = list[i]
            if ((less && v < vals[best]) || (!less && v > vals[best]))
            {
                best = i
            }
        }
        if ((vals[main] != null) && vals[main] === vals[best])
        {
            return main
        }
        return best
    }).bind(this),rowOfCursor:(function (c)
    {
        var col, dx, dy, wrow, x, y

        ;[x,y,dx,dy] = c
        dx = (dx != null ? dx : 0)
        dy = (dy != null ? dy : 0)
        ;[col,wrow] = this.wrapChunkCell(this.lineLayout(y),x,dx,dy)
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
        if (wrow + 1 < this.lineChunks(y))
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
            return [y - 1,this.lineChunks(y - 1) - 1]
        }
        return null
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
        var c, ind, line, ry, wrow, x, y, _481_48_, _485_42_

        c = this.cursorAt(i)
        ;[x,y] = c
        switch (dir)
        {
            case 'up':
                return this.rowStep(c,-1,((_481_48_=(opt != null ? opt.count : undefined)) != null ? _481_48_ : 1))

            case 'down':
                [ry,wrow] = this.rowOfCursor(c)
                if (!this.nextRow(ry,wrow))
                {
                    return [this.s.lines[y].length,y,0,0]
                }
                return this.rowStep(c,1,((_485_42_=(opt != null ? opt.count : undefined)) != null ? _485_42_ : 1))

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
        return this.setCursors(cursors,{adjust:'jump',keepAnchors:true})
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
            idx = sels.findIndex(function (r)
            {
                return belt.rangeContainsRange(r,rr)
            })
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
            idx = sels.findIndex(function (r)
            {
                return belt.rangeContainsRange(r,rr)
            })
            if (idx < 0)
            {
                cursors.push(c)
                continue
            }
            sel = sels[idx]
            pv = this.prevRow(y,wrow)
            if (pv && belt.rangeContainsRange(sel,this.rowRange(pv[0],pv[1])))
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
        var bl, blocks, c, r, rows, wrow, wrow1, wrow2, wrows, y, _601_27_, _609_24_

        rows = {}
        var list = _k_.list(belt.lineIndicesForRangesAndPositions(this.s.selections,this.s.cursors))
        for (var _17_ = 0; _17_ < list.length; _17_++)
        {
            y = list[_17_]
            if (this.lineLayout(y).grid)
            {
                return null
            }
        }
        if (!_k_.empty(this.s.selections))
        {
            var list1 = _k_.list(this.s.selections)
            for (var _18_ = 0; _18_ < list1.length; _18_++)
            {
                r = list1[_18_]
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
                rows[r[1]] = ((_601_27_=rows[r[1]]) != null ? _601_27_ : [])
                for (wrow = wrow1; wrow <= _k_.max(wrow1,wrow2); wrow++)
                {
                    rows[r[1]].push(wrow)
                }
            }
        }
        else
        {
            var list2 = _k_.list(this.allCursorsWithOffsets())
            for (var _19_ = 0; _19_ < list2.length; _19_++)
            {
                c = list2[_19_]
                if (!this.isWrapped(c[1]))
                {
                    return null
                }
                ;[y,wrow] = this.rowOfCursor(c)
                if (wrow === 0)
                {
                    return null
                }
                rows[y] = ((_609_24_=rows[y]) != null ? _609_24_ : [])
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
            var list3 = _k_.list(wrows)
            for (var _1a_ = 0; _1a_ < list3.length; _1a_++)
            {
                wrow = list3[_1a_]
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
        var at, bl, carry, cl, cursors, i, index, items, j, l, line, lines, mapPos, maps, out, p, result, sels, sep, split, tmp, u, units, y, _691_41_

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
                for (var _1f_ = 0; _1f_ < list1.length; _1f_++)
                {
                    u = list1[_1f_]
                    items.push({a:u.c[0],b:u.c[1],content:true})
                    items.push({a:u.t[0],b:u.t[1]})
                }
            }
            else
            {
                var list2 = _k_.list(units)
                for (var _20_ = 0; _20_ < list2.length; _20_++)
                {
                    u = list2[_20_]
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
            for (var _21_ = 0; _21_ < list3.length; _21_++)
            {
                p = list3[_21_]
                at.push(out.length)
                out = out.concat((((_691_41_=p.text) != null ? _691_41_ : line.slice(p.a,p.b))))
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
            var _728_68_

            return [a.y,a.y + _k_.max(1,((_728_68_=a.value[2]) != null ? _728_68_ : 1)) - 1]
        }))
    }).bind(this),wrapStarts:(function (line, cells, cols, word, indent = 0, breaks = [])
    {
        var brk, gi, hang, lead, limit, start, starts

        starts = [0]
        brk = -1
        lead = this.skipBlanks(line,0)
        limit = cols
        for (gi = 0; gi < line.length; gi++)
        {
            hang = word && _k_.in(line[gi],[' ','\t'])
            if (gi > lead && gi > starts.slice(-1)[0] && _k_.in(gi,breaks))
            {
                limit = _k_.max(1,cols - indent)
                starts.push(gi)
                brk = -1
            }
            if (!hang && cells[gi + 1] - cells[starts.slice(-1)[0]] > limit && gi > starts.slice(-1)[0])
            {
                limit = _k_.max(1,cols - indent)
                start = gi
                if (word && brk > starts.slice(-1)[0] && brk > lead)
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
            if (hang)
            {
                brk = gi + 1
            }
        }
        return starts
    }).bind(this),wrapLayout:(function (line, cells, cols, word, indent = 0, breaks = [])
    {
        indent = _k_.min(indent,parseInt(cols / 2))
        return {starts:this.wrapStarts(line,cells,cols,word,indent,breaks),cells:cells,indent:indent,len:line.length}
    }).bind(this),wrapRowEnd:(function (layout, wrow)
    {
        if (wrow + 1 < layout.starts.length)
        {
            return layout.starts[wrow + 1]
        }
        return layout.len
    }).bind(this),wrapRowIndent:(function (layout, wrow)
    {
        if (layout.grid)
        {
            return layout.grid.col[wrow]
        }
        return (wrow > 0 ? layout.indent : 0)
    }).bind(this),wrapChunkRow:(function (layout, wrow)
    {
        return (layout.grid ? layout.grid.row[wrow] : wrow)
    }).bind(this),wrapRows:(function (layout)
    {
        return (layout.grid ? layout.grid.rows : layout.starts.length)
    }).bind(this),wrapChunkCell:(function (layout, x, dx = 0, dy = 0)
    {
        var cells, col, len, starts, wrow

        ;({starts, cells, len} = layout)
        wrow = this.wrapRowOf(layout,x,dy)
        col = this.wrapRowIndent(layout,wrow) + cells[_k_.min(x,len)] - cells[starts[wrow]] + _k_.max(0,x - len) + dx
        return [col,wrow]
    }).bind(this),wrapChunkAt:(function (layout, row, col)
    {
        var best, cells, grid, k, r, starts

        ;({grid, starts, cells} = layout)
        best = -1
        var list = _k_.list(grid.row)
        for (k = 0; k < list.length; k++)
        {
            r = list[k]
            if (r !== row)
            {
                continue
            }
            if (best < 0 || grid.col[k] <= col)
            {
                best = k
            }
        }
        return best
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
        var col, wrow

        ;[col,wrow] = this.wrapChunkCell(layout,x,dx,dy)
        return [col,this.wrapChunkRow(layout,wrow)]
    }).bind(this),wrapPos:(function (layout, wrow, col)
    {
        var base, c, cells, e, gi, len, s, starts

        ;({starts, cells, len} = layout)
        if (layout.grid)
        {
            return this.gridPos(layout,wrow,col)
        }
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
    }).bind(this),gridPos:(function (layout, row, col)
    {
        var base, c, cells, e, gi, k, len, s, starts

        ;({starts, cells, len} = layout)
        k = this.wrapChunkAt(layout,_k_.clamp(0,layout.grid.rows - 1,row),col)
        s = starts[k]
        e = this.wrapRowEnd(layout,k)
        base = this.wrapRowIndent(layout,k)
        if (col < base)
        {
            return [s,0,0]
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
        if (e >= len)
        {
            return [len,0,0]
        }
        return [e,0,-1]
    }).bind(this),wrapIndent:(function (line, cols, clss, hide)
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
            if ((hide != null ? hide.includes(i) : undefined))
            {
                continue
            }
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
        var c, has, n, words, _882_25_

        if (gi >= line.length)
        {
            return 0
        }
        c = ((_882_25_=clss(gi)) != null ? _882_25_ : '')
        words = c.split(' ')
        has = function (i, word)
        {
            var _884_65_

            return i < line.length && _k_.in(word,(((_884_65_=clss(i)) != null ? _884_65_ : '')).split(' '))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid3JhcC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9hY3Qvd3JhcC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFNOztPQUNMLFdBQVA7T0FBWSxVQUFaOztBQTJDUCxhQUFhOzs7WUFJVCxxQkFBVzs7OzthQUVJLEtBQUM7O21CQUFWOzs0QkFFTyxLQUFDLEtBQUs7OztZQUFYO2lCQUNVLEVBQUUsTUFBTSxNQUFBLE1BQU0sRUFBRTs7dUJBQXhCOzs7ZUFDTjtrQkFFSix5QkFBZTs7UUFFWCxLQUFDLEtBQUssU0FBUyxLQUFLLGdCQUFnQjtRQUNwQyxLQUFDLFdBQVc7ZUFDWixLQUFDLEtBQUs7a0JBRVY7Ozs7YUFFYyxLQUFDLGNBQWEsS0FBQzs7OztRQUV6QixVQUFVLEtBQUssZ0NBQWdDLEtBQUMsRUFBRSxXQUFXLEtBQUMsRUFBRTtzQkFDcEQ7Ozs7WUFFVCxRQUFRLGlCQUFPOzt1QkFBTSxLQUFDLFVBQVU7OzttQkFDL0IsS0FBQyxjQUFjLEtBQUsseUJBQXlCLEtBQUMsS0FBSyxPQUFPOzs7O21CQUUxRCxLQUFDLGNBQWMsS0FBQyxLQUFLLE9BQU8sT0FBTyxRQUFRLGNBQUs7O3dCQUFPLEVBQUU7OztrQkFFakU7Ozs7YUFFYyxLQUFDLGNBQWEsS0FBQzs7OztRQUV6QixRQUFRLEVBQUUsS0FBQyxFQUFFLE1BQU0sU0FBTztlQUUxQixLQUFDLHdCQUFlLEtBQUMsS0FBSyxRQUFXLGFBQVk7a0JBRWpEOzthQUVjLEtBQUM7Ozs7UUFFWCxLQUFDLEtBQUssUUFBVyxLQUFDLEtBQUs7UUFDdkIsS0FBQyxXQUFXO2VBQ1osS0FBQyxLQUFLO2tCQUVWLHNCQUFZLFVBQVM7Ozs7c0JBRUwsS0FBQyxLQUFLOzs7O1lBQ1osYUFBWTs7OztRQUVsQixTQUFTLFNBQVM7UUFDbEIsU0FBUyxTQUFTO1FBRWxCLE1BQU07ZUFDUyxNQUFNLFVBQVcsTUFBTSxrQkFBVyxTQUFTLE1BQVMsU0FBUzs7WUFBNUUsT0FBTzs7UUFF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
