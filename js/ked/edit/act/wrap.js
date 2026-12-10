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
        var cached, cells, cols, ext, hide, indent, key, layout, pads, runs, scale, shape, wrapped, _126_31_, _141_21_

        line = (line != null ? line : ((_126_31_=this.s.lines[li]) != null ? _126_31_ : []))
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
        this.wrapLayouts = ((_141_21_=this.wrapLayouts) != null ? _141_21_ : new WeakMap())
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
        var clss, same

        same = line === this.s.lines[li]
        clss = (function (gi)
        {
            return (same ? (this.syntax != null ? this.syntax.getClass(gi,li) : undefined) : null)
        }).bind(this)
        return this.wrapIndent(line,cols,clss,hide)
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
        var _211_44_, _211_56_

        return `${c[0]} ${c[1]} ${((_211_44_=c[2]) != null ? _211_44_ : 0)} ${((_211_56_=c[3]) != null ? _211_56_ : 0)}`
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
        var o, _222_18_

        o = this.cursorOffsets
        if (!(o != null ? o.offs : undefined) || o.cursors !== this.s.cursors)
        {
            return [0,0]
        }
        return ((_222_18_=o.offs[i]) != null ? _222_18_ : [0,0])
    }).bind(this),mainCursorOffset:(function ()
    {
        return this.cursorOffsetAt(this.s.main)
    }).bind(this),cursorAt:(function (i)
    {
        var c, dx, dy, _228_54_

        c = ((_228_54_=this.s.cursors[_k_.clamp(0,this.s.cursors.length - 1,i)]) != null ? _228_54_ : [0,0])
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
        var c, i, key, o, off, pool, _249_26_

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
                pool[key] = ((_249_26_=pool[key]) != null ? _249_26_ : [])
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
        var apart, c, cursors, dx, dy, line, lines, pads, sep, shifted, x, y, _281_24_, _282_45_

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
                pads[y] = ((_281_24_=pads[y]) != null ? _281_24_ : {})
                pads[y][x] = _k_.max((((_282_45_=pads[y][x]) != null ? _282_45_ : 0)),dx + sep)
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
        var c, ind, line, ry, wrow, x, y, _478_48_, _482_42_

        c = this.cursorAt(i)
        ;[x,y] = c
        switch (dir)
        {
            case 'up':
                return this.rowStep(c,-1,((_478_48_=(opt != null ? opt.count : undefined)) != null ? _478_48_ : 1))

            case 'down':
                [ry,wrow] = this.rowOfCursor(c)
                if (!this.nextRow(ry,wrow))
                {
                    return [this.s.lines[y].length,y,0,0]
                }
                return this.rowStep(c,1,((_482_42_=(opt != null ? opt.count : undefined)) != null ? _482_42_ : 1))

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
        var bl, blocks, c, r, rows, wrow, wrow1, wrow2, wrows, y, _598_27_, _606_24_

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
                rows[r[1]] = ((_598_27_=rows[r[1]]) != null ? _598_27_ : [])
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
                rows[y] = ((_606_24_=rows[y]) != null ? _606_24_ : [])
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
        var at, bl, carry, cl, cursors, i, index, items, j, l, line, lines, mapPos, maps, out, p, result, sels, sep, split, tmp, u, units, y, _688_41_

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
                out = out.concat((((_688_41_=p.text) != null ? _688_41_ : line.slice(p.a,p.b))))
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
            var _725_68_

            return [a.y,a.y + _k_.max(1,((_725_68_=a.value[2]) != null ? _725_68_ : 1)) - 1]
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
        var c, has, n, words, _879_25_

        if (gi >= line.length)
        {
            return 0
        }
        c = ((_879_25_=clss(gi)) != null ? _879_25_ : '')
        words = c.split(' ')
        has = function (i, word)
        {
            var _881_65_

            return i < line.length && _k_.in(word,(((_881_65_=clss(i)) != null ? _881_65_ : '')).split(' '))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid3JhcC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9hY3Qvd3JhcC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFNOztPQUNMLFdBQVA7T0FBWSxVQUFaOztBQTBDUCxhQUFhOzs7WUFJVCxxQkFBVzs7OzthQUVJLEtBQUM7O21CQUFWOzs0QkFFTyxLQUFDLEtBQUs7OztZQUFYO2lCQUNVLEVBQUUsTUFBTSxNQUFBLE1BQU0sRUFBRTs7dUJBQXhCOzs7ZUFDTjtrQkFFSix5QkFBZTs7UUFFWCxLQUFDLEtBQUssU0FBUyxLQUFLLGdCQUFnQjtRQUNwQyxLQUFDLFdBQVc7ZUFDWixLQUFDLEtBQUs7a0JBRVY7Ozs7YUFFYSxLQUFDLGNBQWEsS0FBQzs7OztRQUV4QixVQUFVLEtBQUssZ0NBQWdDLEtBQUMsRUFBRSxXQUFXLEtBQUMsRUFBRTtzQkFDckQ7Ozs7WUFFUixRQUFRLGlCQUFPOzt1QkFBTSxLQUFDLFVBQVU7OzttQkFDL0IsS0FBQyxjQUFjLEtBQUsseUJBQXlCLEtBQUMsS0FBSyxPQUFPOzs7O21CQUUxRCxLQUFDLGNBQWMsS0FBQyxLQUFLLE9BQU8sT0FBTyxRQUFRLGNBQUs7O3dCQUFPLEVBQUU7OztrQkFFakU7Ozs7YUFFYSxLQUFDLGNBQWEsS0FBQzs7OztRQUV4QixRQUFRLEVBQUUsS0FBQyxFQUFFLE1BQU0sU0FBTztlQUUxQixLQUFDLHdCQUFlLEtBQUMsS0FBSyxRQUFXLGFBQVk7a0JBRWpEOzthQUVhLEtBQUM7Ozs7UUFFVixLQUFDLEtBQUssUUFBVyxLQUFDLEtBQUs7UUFDdkIsS0FBQyxXQUFXO2VBQ1osS0FBQyxLQUFLO2tCQUVWLHNCQUFZLFVBQVM7Ozs7c0JBRU4sS0FBQyxLQUFLOzs7O1lBQ1osYUFBWTs7OztRQUVqQixTQUFTLFNBQVM7UUFDbEIsU0FBUyxTQUFTO1FBRWxCLE1BQU07ZUFDUyxNQUFNLFVBQVcsTUFBTSxrQkFBVyxTQUFTLE1BQVMsU0FBUzs7WUFBNUUsT0FBTzs7UUFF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
