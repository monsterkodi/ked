var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isArr: function (o) {return Array.isArray(o)}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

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
        var cached, cells, cols, ext, hide, indent, key, layout, pads, runs, scale, shape, wrapped, _126_31_, _140_21_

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
        this.wrapLayouts = ((_140_21_=this.wrapLayouts) != null ? _140_21_ : new WeakMap())
        if (_k_.isArr(line))
        {
            cached = this.wrapLayouts.get(line)
            if ((cached != null ? cached.key : undefined) === key)
            {
                return cached.layout
            }
        }
        cells = sue.cellPositionsForLine([line],0,runs,hide,pads)
        if (wrapped)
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
        var _183_44_, _183_56_

        return `${c[0]} ${c[1]} ${((_183_44_=c[2]) != null ? _183_44_ : 0)} ${((_183_56_=c[3]) != null ? _183_56_ : 0)}`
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
        var o, _194_18_

        o = this.cursorOffsets
        if (!(o != null ? o.offs : undefined) || o.cursors !== this.s.cursors)
        {
            return [0,0]
        }
        return ((_194_18_=o.offs[i]) != null ? _194_18_ : [0,0])
    }).bind(this),mainCursorOffset:(function ()
    {
        return this.cursorOffsetAt(this.s.main)
    }).bind(this),cursorAt:(function (i)
    {
        var c, dx, dy, _200_54_

        c = ((_200_54_=this.s.cursors[_k_.clamp(0,this.s.cursors.length - 1,i)]) != null ? _200_54_ : [0,0])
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
        var c, i, key, o, off, pool, _221_26_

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
                pool[key] = ((_221_26_=pool[key]) != null ? _221_26_ : [])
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
        var apart, c, cursors, dx, dy, line, lines, pads, sep, shifted, x, y, _253_24_, _254_45_

        cursors = this.allCursorsWithOffsets()
        apart = !(_k_.in('\n',text)) && !(_k_.in(text.slice(-1)[0],[' ','\t']))
        pads = {}
        var list = _k_.list(cursors)
        for (var _d_ = 0; _d_ < list.length; _d_++)
        {
            c = list[_d_]
            ;[x,y,dx,dy] = c
            if (dy < 0)
            {
                sep = ((apart && (this.s.lines[y][x] != null) && !(_k_.in(this.s.lines[y][x],[' ','\t']))) ? 1 : 0)
                if (dx + sep <= 0)
                {
                    continue
                }
                pads[y] = ((_253_24_=pads[y]) != null ? _253_24_ : {})
                pads[y][x] = _k_.max((((_254_45_=pads[y][x]) != null ? _254_45_ : 0)),dx + sep)
            }
        }
        if (_k_.empty(pads))
        {
            return [this.s.lines,this.allCursors()]
        }
        lines = this.s.lines.asMutable()
        var list1 = _k_.list(Object.keys(pads))
        for (var _e_ = 0; _e_ < list1.length; _e_++)
        {
            y = list1[_e_]
            line = Array.from(lines[y])
            var list2 = _k_.list(Object.keys(pads[y]).map(Number).sort(function (a, b)
            {
                return b - a
            }))
            for (var _f_ = 0; _f_ < list2.length; _f_++)
            {
                x = list2[_f_]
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
                    wrow = this.lineLayout(li,null,i === count - 1).starts.length - 1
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
        ;[col,wrow] = this.wrapCell(layout,x,dx,dy)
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
        var c, ind, line, ry, wrow, x, y, _450_48_, _454_42_

        c = this.cursorAt(i)
        ;[x,y] = c
        switch (dir)
        {
            case 'up':
                return this.rowStep(c,-1,((_450_48_=(opt != null ? opt.count : undefined)) != null ? _450_48_ : 1))

            case 'down':
                [ry,wrow] = this.rowOfCursor(c)
                if (!this.nextRow(ry,wrow))
                {
                    return [this.s.lines[y].length,y,0,0]
                }
                return this.rowStep(c,1,((_454_42_=(opt != null ? opt.count : undefined)) != null ? _454_42_ : 1))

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
        for (var _11_ = 0; _11_ < list.length; _11_++)
        {
            c = list[_11_]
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
        for (var _12_ = 0; _12_ < list.length; _12_++)
        {
            c = list[_12_]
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
        for (var _13_ = 0; _13_ < list.length; _13_++)
        {
            c = list[_13_]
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
        var bl, blocks, c, r, rows, wrow, wrow1, wrow2, wrows, y, _567_27_, _575_24_

        rows = {}
        if (!_k_.empty(this.s.selections))
        {
            var list = _k_.list(this.s.selections)
            for (var _14_ = 0; _14_ < list.length; _14_++)
            {
                r = list[_14_]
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
                rows[r[1]] = ((_567_27_=rows[r[1]]) != null ? _567_27_ : [])
                for (wrow = wrow1; wrow <= _k_.max(wrow1,wrow2); wrow++)
                {
                    rows[r[1]].push(wrow)
                }
            }
        }
        else
        {
            var list1 = _k_.list(this.allCursorsWithOffsets())
            for (var _15_ = 0; _15_ < list1.length; _15_++)
            {
                c = list1[_15_]
                if (!this.isWrapped(c[1]))
                {
                    return null
                }
                ;[y,wrow] = this.rowOfCursor(c)
                if (wrow === 0)
                {
                    return null
                }
                rows[y] = ((_575_24_=rows[y]) != null ? _575_24_ : [])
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
            for (var _16_ = 0; _16_ < list2.length; _16_++)
            {
                wrow = list2[_16_]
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
        var at, bl, carry, cl, cursors, i, index, items, j, l, line, lines, mapPos, maps, out, p, result, sels, sep, split, tmp, u, units, y, _657_41_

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
                for (var _1b_ = 0; _1b_ < list1.length; _1b_++)
                {
                    u = list1[_1b_]
                    items.push({a:u.c[0],b:u.c[1],content:true})
                    items.push({a:u.t[0],b:u.t[1]})
                }
            }
            else
            {
                var list2 = _k_.list(units)
                for (var _1c_ = 0; _1c_ < list2.length; _1c_++)
                {
                    u = list2[_1c_]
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
            for (var _1d_ = 0; _1d_ < list3.length; _1d_++)
            {
                p = list3[_1d_]
                at.push(out.length)
                out = out.concat((((_657_41_=p.text) != null ? _657_41_ : line.slice(p.a,p.b))))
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
            var _694_68_

            return [a.y,a.y + _k_.max(1,((_694_68_=a.value[2]) != null ? _694_68_ : 1)) - 1]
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
        var c, has, n, words, _806_25_

        if (gi >= line.length)
        {
            return 0
        }
        c = ((_806_25_=clss(gi)) != null ? _806_25_ : '')
        words = c.split(' ')
        has = function (i, word)
        {
            var _808_65_

            return i < line.length && _k_.in(word,(((_808_65_=clss(i)) != null ? _808_65_ : '')).split(' '))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid3JhcC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9hY3Qvd3JhcC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFNOztPQUNMLFdBQVA7T0FBWSxVQUFaOztBQTBDUCxhQUFhOzs7WUFJVCxxQkFBVzs7OzthQUVJLEtBQUM7O21CQUFWOzs0QkFFTyxLQUFDLEtBQUs7OztZQUFYO2lCQUNVLEVBQUUsTUFBTSxNQUFBLE1BQU0sRUFBRTs7dUJBQXhCOzs7ZUFDTjtrQkFFSix5QkFBZTs7UUFFWCxLQUFDLEtBQUssU0FBUyxLQUFLLGdCQUFnQjtRQUNwQyxLQUFDLFdBQVc7ZUFDWixLQUFDLEtBQUs7a0JBRVY7Ozs7YUFFYSxLQUFDLGNBQWEsS0FBQzs7OztRQUV4QixVQUFVLEtBQUssZ0NBQWdDLEtBQUMsRUFBRSxXQUFXLEtBQUMsRUFBRTtzQkFDckQ7Ozs7WUFFUixRQUFRLGlCQUFPOzt1QkFBTSxLQUFDLFVBQVU7OzttQkFDL0IsS0FBQyxjQUFjLEtBQUsseUJBQXlCLEtBQUMsS0FBSyxPQUFPOzs7O21CQUUxRCxLQUFDLGNBQWMsS0FBQyxLQUFLLE9BQU8sT0FBTyxRQUFRLGNBQUs7O3dCQUFPLEVBQUU7OztrQkFFakU7Ozs7YUFFYSxLQUFDLGNBQWEsS0FBQzs7OztRQUV4QixRQUFRLEVBQUUsS0FBQyxFQUFFLE1BQU0sU0FBTztlQUUxQixLQUFDLHdCQUFlLEtBQUMsS0FBSyxRQUFXLGFBQVk7a0JBRWpEOzthQUVhLEtBQUM7Ozs7UUFFVixLQUFDLEtBQUssUUFBVyxLQUFDLEtBQUs7UUFDdkIsS0FBQyxXQUFXO2VBQ1osS0FBQyxLQUFLO2tCQUVWLHNCQUFZLFVBQVM7Ozs7c0JBRU4sS0FBQyxLQUFLOzs7O1lBQ1osYUFBWTs7OztRQUVqQixTQUFTLFNBQVM7UUFDbEIsU0FBUyxTQUFTO1FBRWxCLE1BQU07ZUFDUyxNQUFNLFVBQVcsTUFBTSxrQkFBVyxTQUFTLE1BQVMsU0FBUzs7WUFBNUUsT0FBTzs7UUFFUCxNQUFNO2VBQ1MsTUFBTSxTQUFPLE9BQVEsTUFBTSxTQUFPLGVBQVEsU0FBUyxTQUFPLElBQUUsTUFBUyxTQUFTLFNBQU8sSUFBRTs7WUFBdEcsT0FBTzs7UUFFUCxJQUFJLFNBQVM7UUFDYixJQUFJLFNBQVM7UUFFYixRQUFPLElBQUksTUFBTSxjQUFVLEVBQUUsTUFBSTtRQUNqQyxVQUFVLEtBQUMsVUFBVTtRQUVyQjs0QkFDUyxLQUFDLEtBQUs7OztZQUFYO2dCQUNvQyxFQUFFLEtBQUs7O2dCQUEzQyxLQUFLLE1BQU0sRUFBRSxXQUFPLEVBQUUsR0FBRyxNQUFJOztnQkFDTyxFQUFFLE1BQU07O2dCQUE1QyxLQUFLLGNBQVUsRUFBRSxHQUFHLEtBQUcsRUFBRSxFQUFFLEtBQUc7OztZQUNUOztZQUF6QixLQUFLLE1BQU0sSUFBSSxJQUFFLElBQUU7O1FBRW5CLEtBQUMsS0FBSyxTQUFTLEtBQUssZ0JBQWdCO2VBQ3BDLEtBQUMsV0FBVztrQkFFaEI7Ozs7UUFFSSxJQUFJLEtBQUMsRUFBRSxNQUFNO2VBQ2IsSUFBSSxPQUFVLEtBQUMsNEJBQWEsS0FBQyxLQUFLLFVBQWEsRUFBRSxJQUFFO2tCQUV2RCxzQkFBWSxJQUFHLE1BQUs7Ozs7UUFFaEIsUUFBQSxlQUFBLGtCQUFVLEtBQUMsRUFBRSxNQUFNO1FBQ25CLFVBQVcsU0FBUSxLQUFDLEVBQUUsTUFBTSxRQUFPLEtBQUMsZ0JBQUQsS0FBQyxNQUFPLE1BQU0sR0FBRyxvQkFBTztRQUMzRCxRQUFVLGdCQUFBLE1BQU87UUFDakIsUUFBVSxnQkFBQSxNQUFPO1FBQ2pCLE9BQVUsS0FBQyxTQUFTO1FBQ3BCLFVBQVUsS0FBQyxVQUFVO1FBQ3JCLFFBQVUsS0FBQyxVQUFVO1FBQ3JCLGVBQWMsV0FBTSxLQUFDLE1BQU0sT0FBTztRQUNsQyxVQUFVLFVBQVUsS0FBQyxlQUFlLEdBQUcsS0FBSyxLQUFLLFFBQVE7UUFDekQsT0FBVSxLQUFDLGlCQUFELEtBQUMsT0FBUTtRQUNuQixPQUFVLGFBQWEsUUFBUSxLQUFDLEtBQUssUUFBUSxVQUFVLE9BQU8sS0FBSyxLQUFLLGNBQWEsS0FBSyxLQUFLO1lBQzVEOztZQUFuQyxhQUFnQixLQUFLLEtBQUs7O1lBQ2U7O1lBQXpDLGFBQWdCLEtBQUssVUFBVTs7UUFFL0IsS0FBQyx5QkFBRCxLQUFDLHNDQUFtQjtZQUVULFVBQVI7O1lBQ0MsU0FBUyxLQUFDLFlBQVksSUFBSTtpQkFDUCxpQkFBQSxPQUFRLHFCQUFPOzt1QkFBaEMsT0FBTzs7O1FBRWIsUUFBUSxJQUFJLHNCQUFzQixNQUFNLEVBQUUsS0FBSyxLQUFLO1lBRWpEOztZQUNDLFNBQVMsS0FBQyxXQUFXLEtBQUssTUFBTSxLQUFLLEtBQUMsS0FBSyxLQUFLLE9BQU8sS0FBQyxXQUFXLEdBQUc7Ozs7WUFFdEUsVUFBUyxRQUFRLEdBQUcsTUFBTSxNQUFNLE9BQU8sRUFBRSxJQUFJLEtBQUs7O1lBRUcsVUFBUjs7WUFBakQsS0FBQyxZQUFZLElBQUksTUFBTSxJQUFJLElBQUksT0FBTzs7ZUFDdEM7a0JBRUosMEJBQWdCLElBQUcsTUFBSyxNQUFLOzs7O1FBRXpCLE9BQU8sU0FBUSxLQUFDLEVBQUUsTUFBTTtRQUN4QixrQkFBUTs7b0JBQU8sUUFBTyxLQUFDLGlCQUFELEtBQUMsT0FBUSxTQUFTLEdBQUcsbUJBQU07O2VBQ2pELEtBQUMsV0FBVyxLQUFLLEtBQUssS0FBSztrQkFFL0Isc0JBQVksSUFBRzs7OztZQUVILFNBQVEsS0FBQyxFQUFFLE1BQU0sU0FBVyxLQUFDOzs7O1FBQ3JDO1FBQ0EsT0FBUzthQUNMLEtBQU0sUUFBSSxLQUFLOztZQUNmLE1BQU0sS0FBQyxPQUFPLFNBQVMsR0FBRyxRQUFPO2dCQUNmLFFBQVk7O2dCQUE5QixPQUFPLEtBQUs7O1lBQ1osT0FBTzs7ZUFDWDtrQkFFSixvQkFBVTs7ZUFBTSxLQUFDLFdBQVcsSUFBSSxPQUFPO2tCQUV2QyxvQkFBVSxJQUFHLE1BQUs7O2VBRWQsS0FBQyxRQUFRLEtBQUMsV0FBVyxJQUFJLGFBQVMsRUFBRSxNQUFNO2tCQUU5Qzs7aUJBQWdCLEtBQUMsK0JBQXVCLEtBQUMsS0FBSztrQkFFOUMsb0JBQVU7O3VCQUFVLFdBQU0sS0FBQyxNQUFNLE9BQU8sS0FBQyxVQUFVO2tCQUVuRCxxQkFBVzs7OztrQkFBUSxFQUFFLE1BQU0sRUFBRSxpQkFBTSxFQUFFLHlCQUFLLGlCQUFLLEVBQUUseUJBQUs7a0JBRXRELHlCQUFlLEtBQUk7Ozs7UUFFZixNQUFNLEtBQUMsVUFBVTtlQUNqQixRQUFRLHFCQUFXOzttQkFBTSxLQUFDLFVBQVUsT0FBTTs7a0JBRTlDLDBCQUFnQjs7OztRQUVaLElBQUksS0FBQztjQUNVLFlBQUEsRUFBRyxxQkFBUSxFQUFFLFlBQVcsS0FBQyxFQUFFOztvQkFBdkMsRUFBRTs7MEJBQ0wsRUFBRSxLQUFLLDBCQUFNLEVBQUU7a0JBRW5COztlQUFxQixLQUFDLGVBQWUsS0FBQyxFQUFFO2tCQUV4QyxvQkFBVTs7OztRQUVOLGVBQUksS0FBQyxFQUFFLGtCQUFjLEVBQUUsS0FBQyxFQUFFLFFBQVEsU0FBTyxFQUFFLDJCQUFNLEVBQUU7VUFDbEQsR0FBRyxNQUFNLEtBQUMsZUFBZTtnQkFDekIsRUFBRSxHQUFHLEVBQUUsR0FBRyxHQUFHO2tCQUVsQjs7ZUFBMEIsS0FBQyxFQUFFLFFBQVEsZUFBSyxHQUFFOzttQkFBTSxLQUFDLFNBQVM7O2tCQUU1RCw0QkFBa0I7Ozs7UUFFZCxPQUFPLFFBQVEsY0FBSzs7b0JBQU0sRUFBRSxTQUFTLEtBQUssRUFBRSxHQUFHLEVBQUUsTUFBTTs7WUFDN0MsS0FBSyxlQUFNOzt3QkFBTTs7O21CQUF6Qjs7ZUFDRjtrQkFFSixnQ0FBc0I7Ozs7UUFFbEIsSUFBSSxLQUFDO2NBQ1ksWUFBQSxFQUFHLHFCQUFRLEVBQUUsWUFBVyxLQUFDLEVBQUU7O21CQUExQzs7UUFFRjs0QkFDVyxLQUFDLEVBQUU7YUFBUjs7WUFBRjtnQkFDRyxNQUFNLEVBQUUsS0FBSzs7Z0JBQ1osU0FBUyxFQUFFLE1BQU0sRUFBRTtnQkFDbkIsS0FBSyxrQkFBTCxLQUFLO2dCQUNMLEtBQUssS0FBSyxLQUFLOzs7ZUFFdkIsUUFBUSxjQUFLOzs7O2dCQUNGLEVBQUUsU0FBUzs7dUJBQWhCOztZQUNGLE9BQU8sUUFBUSxFQUFFLE1BQU0sRUFBRTtrQkFDZCxlQUFBLEtBQU07O3VCQUFmOztZQUNGLE1BQU0sS0FBSztvQkFDVixFQUFFLEdBQUcsRUFBRSxHQUFHLElBQUksR0FBRyxJQUFJOztrQkFFOUIsc0JBQVk7Ozs7WUFFZ0IsVUFBTDs7WUFBbkIsSUFBSSxLQUFDLFNBQVM7O1VBQ2IsRUFBRSxFQUFFLEdBQUcsTUFBTTtRQUNkLE1BQUEsYUFBQSxLQUFNO1FBQ04sTUFBQSxhQUFBLEtBQU07UUFDTixRQUFRLEtBQUMsVUFBVTtVQUNsQixJQUFJLFFBQVEsS0FBQyxTQUFTLEtBQUMsV0FBVyxHQUFHLEVBQUUsR0FBRztZQUNiLEtBQUM7O1lBQS9CLGNBQVUsSUFBSSxLQUFDLFNBQVM7O2dCQUN2QixNQUFJLE1BQU0sT0FBSztrQkFFcEIsc0NBQTRCLE9BQUs7Ozs7UUFFN0IsVUFBVSxLQUFDO1FBQ1gsaUJBQVUsS0FBWSxtQkFBUyxtQkFBaUIsSUFBSTtRQUVwRDs0QkFDUzs7O1lBQUw7Y0FDQyxFQUFFLEVBQUUsR0FBRyxNQUFNO2dCQUNYLEtBQUs7O2dCQUNKLFFBQU8sVUFBVSxLQUFDLEVBQUUsTUFBTSxHQUFHLHdCQUFRLEtBQUMsRUFBRSxNQUFNLEdBQUcsSUFBVyxJQUFJLFdBQVMsSUFBSTtvQkFDakUsS0FBSyxPQUFPOztvQkFBeEI7O2dCQUNBLEtBQUssZ0JBQUwsS0FBSztnQkFDTCxLQUFLLEdBQUcseUJBQVUsS0FBSyxHQUFHLHlCQUFLLElBQUcsS0FBRzs7O3NCQUVUOztvQkFBakMsS0FBQyxFQUFFLE1BQU0sS0FBQzs7UUFFYixRQUFRLEtBQUMsRUFBRSxNQUFNOzZCQUVSLE9BQU8sS0FBSzs7O1lBQWpCO1lBQ0EsT0FBTyxNQUFNLEtBQUssTUFBTTtpQ0FDZixPQUFPLEtBQUssS0FBSyxJQUFJLElBQUksUUFBUSxlQUFNLEdBQUU7O3VCQUFNLElBQUk7Ozs7Z0JBQXhEO2dCQUNBLEtBQUssT0FBTyxFQUFFLEtBQUUsTUFBTSxLQUFLLEdBQUcsSUFBSSxLQUFLOztZQUMzQyxNQUFNLEtBQUs7O1FBRWYsVUFBVSxRQUFRLGNBQUs7Ozs7Y0FDbEIsRUFBRSxFQUFFLEdBQUcsTUFBTTtpQkFDQyxLQUFLOzt3QkFBakIsRUFBRTs7WUFDTCxNQUFRLEtBQUssS0FBTSxLQUFLO1lBQ3hCLFFBQVE7aUJBQ0osS0FBTyxLQUFLOztnQkFBVixJQUFLLEtBQUs7Z0JBQ1osSUFBSSxPQUFPO29CQUNHLElBQUksTUFBTSxNQUFLLEtBQU0sTUFBTTs7b0JBQXpDLFNBQVM7OztvQkFDWixJQUFJLFVBQVMsTUFBTSxLQUFLLElBQUc7O2dCQUUvQixNQUFNO2tCQUVYLCtCQUFxQjs7ZUFFakIsUUFBUSxlQUFLOzs7O2lCQUNnQixLQUFDLFVBQVUsRUFBRTs7d0JBQW5DLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRTs7WUFDZixTQUFTLEtBQUMsV0FBVyxFQUFFO1lBQ3ZCLE9BQU8sS0FBQyxVQUFVLE9BQU8sRUFBRTtnQkFDTCxPQUFPLEtBQU0sT0FBTyxPQUFPLFVBQVMsRUFBRTs7d0JBQXpELEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRTs7b0JBQ2QsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFOztrQkFFckIsK0JBQXFCLEtBQUk7Ozs7V0FFbkIsRUFBRSxJQUFJLEdBQUcsT0FBTyxLQUFDLG9CQUFvQixJQUFJO2VBQzNDLEtBQUMsYUFBYSxFQUFFLEVBQUUsR0FBRztrQkFFekIsbUJBQVMsR0FBRTs7OztVQUVOLEVBQUUsRUFBRSxHQUFHLE1BQU07UUFDZCxNQUFBLGFBQUEsS0FBTTtRQUNOLE1BQUEsYUFBQSxLQUFNO1FBQ04sU0FBUyxLQUFDLFdBQVc7VUFDcEIsSUFBSSxRQUFRLEtBQUMsU0FBUyxPQUFPLEVBQUUsR0FBRztRQUVuQyxJQUFRLE9BQU8sT0FBTztRQUN0QixJQUFRLEtBQUMsV0FBVyxPQUFPO1FBQzNCLFFBQVEsU0FBUSxPQUFPLE9BQU8sU0FBTztRQUNyQyxPQUFTLEVBQUUsRUFBRSxFQUFFO1FBQ2YsT0FBUSxTQUFTLE9BQU8sSUFBSSxFQUFFLEVBQUUsTUFBTSxFQUFFLEVBQUUsRUFBRTtRQUM1QyxjQUFZLEVBQUUsS0FBSyxVQUFVLEtBQUMsRUFBRSxNQUFNO1FBRXRDLE9BQU8sS0FBQyxjQUFjLE9BQU87WUFDMUIsT0FBTyxLQUFNLE9BQU8sS0FBTSxRQUFPOztZQUNoQyxPQUFPLEVBQUUsR0FBRyxLQUFLOztnQkFFZDs7aUJBQ0g7dUJBQVE7O2lCQUNSO3VCQUFROztpQkFDUjtvQkFDYSxPQUFPOzsyQkFBZDs7d0JBQ0YsSUFBSSxPQUFPLElBQUksRUFBRSxFQUFFLEtBQUs7O2lCQUM1QjtvQkFDYSxPQUFPOzsyQkFBZDs7d0JBQ0YsSUFBSSxPQUFPLElBQUksRUFBRSxFQUFFLEtBQUs7Ozs7a0JBRXBDLG1CQUFTLEdBQUUsS0FBSSxRQUFNOzs7O1VBRWhCLEVBQUUsRUFBRSxHQUFHLE1BQU07UUFDZCxNQUFBLGFBQUEsS0FBTTtRQUNOLE1BQUEsYUFBQSxLQUFNO1VBQ0wsSUFBSSxRQUFRLEtBQUMsU0FBUyxLQUFDLFdBQVcsR0FBRyxFQUFFLEdBQUc7UUFFM0MsS0FBSyxNQUFNLEtBQUMsVUFBVTtRQUN0QixLQUFLO1FBQ0wsSUFBSyxLQUFDLEVBQUUsTUFBTTthQUVWLElBQUssT0FBSTs7Z0JBQ04sTUFBTTs7b0JBQ0YsT0FBTzs7b0JBQ04sUUFBUTs7eUJBQ0osS0FBSzs7b0JBQ1QsTUFBTTtvQkFDTixPQUFPLEtBQUMsV0FBVyxHQUFHLEtBQUssTUFBSyxRQUFNLEdBQUcsT0FBTyxTQUFPOzs7OztvQkFFeEQsT0FBTyxLQUFDLFNBQVMsTUFBSTs7b0JBQ3BCLFFBQVE7O3lCQUNKLEtBQUssSUFBRTs7b0JBQ1gsTUFBTTtvQkFDTixPQUFPOzs7O1FBRW5CLGVBQVUsS0FBSyxLQUFDLFVBQVU7WUFDSyxLQUFDOztZQUFoQyxjQUFVLElBQUksS0FBQyxTQUFTOztVQUV2QixHQUFHLElBQUksT0FBTyxLQUFDLFFBQVEsS0FBQyxXQUFXLEdBQUcsS0FBSyxNQUFNLEtBQUs7Z0JBQ3RELEdBQUcsR0FBRyxJQUFJO2tCQUVmLG1CQUFTLEdBQUU7Ozs7VUFFTixFQUFFLEVBQUUsR0FBRyxNQUFNO1FBQ2QsTUFBQSxhQUFBLEtBQU07UUFDTixNQUFBLGFBQUEsS0FBTTtRQUNOLFNBQVMsS0FBQyxXQUFXO1VBQ3BCLElBQUksUUFBUSxLQUFDLFNBQVMsT0FBTyxFQUFFLEdBQUc7UUFFbkMsUUFBUyxTQUFRLE9BQU8sT0FBTyxTQUFPO1FBQ3RDLElBQVMsS0FBQyxXQUFXLE9BQU87UUFDNUIsUUFBUyxLQUFLLE1BQU0sU0FBVSxLQUFLLE9BQU87UUFDMUMsU0FBUyxLQUFDLEVBQUUsUUFBUSxXQUFVO1lBRTNCLFVBQVcsUUFBTyxZQUFnQjs7Z0JBQ1osS0FBSzs7d0JBQXZCLEVBQUUsRUFBRSxFQUFFOztnQkFDWSxLQUFLOzt3QkFBdkIsRUFBRSxFQUFFLEtBQUcsRUFBRTs7Z0JBQ1MsSUFBRSxNQUFLOzt3QkFBekIsRUFBRSxFQUFFLEVBQUU7O29CQUNOLElBQUUsRUFBRSxFQUFFLEVBQUU7O1lBRVosVUFBVyxRQUFPOztnQkFDSSxLQUFLLEtBQU0sS0FBSzs7d0JBQWxDLEVBQUUsRUFBRSxFQUFFOztnQkFDWSxPQUFPLEtBQU0sTUFBSyxPQUFPLE9BQU8sU0FBVSxNQUFNOzt3QkFBbEUsRUFBRSxFQUFFLEVBQUU7OztZQUVWLFFBQU87O2dCQUNlLEtBQUMsY0FBZSxPQUFPLEtBQUMsU0FBUzs7d0JBQW5ELEVBQUUsRUFBRSxHQUFHOztnQkFDVyxLQUFLOzt3QkFBdkIsRUFBRSxFQUFFLEtBQUcsRUFBRTs7Z0JBQ1MsU0FBVTs7d0JBQTVCLElBQUUsRUFBRSxFQUFFLEVBQUU7O2dCQUNVOzt3QkFBbEIsRUFBRSxFQUFFLEtBQUcsRUFBRTs7aUJBQ2EsU0FBVSxJQUFFLE1BQUs7O3dCQUF2QyxFQUFFLEVBQUUsRUFBRTs7b0JBQ04sSUFBRSxFQUFFLEVBQUUsRUFBRTs7WUFFSSxRQUFPOztvQkFBdkIsRUFBRSxFQUFFLEdBQUc7O1lBQ1MsS0FBSyxLQUFNLEtBQUs7O29CQUFoQyxFQUFFLEVBQUUsS0FBRyxFQUFFOztZQUNPLE9BQU8sS0FBTSxNQUFLLE9BQU8sT0FBTyxTQUFVLE1BQU07O29CQUFoRSxFQUFFLEVBQUUsS0FBRyxFQUFFOztnQkFDWCxJQUFFLEVBQUUsRUFBRSxFQUFFO2tCQUViLDJDQUFpQyxTQUFRLEtBQUk7Ozs7UUFFekMsY0FBTyxLQUFRLEtBQUs7UUFDcEIsY0FBTyxLQUFRLEtBQUs7UUFFcEIsT0FBTyxRQUFRLGVBQUs7Ozs7Y0FDZixJQUFJLE9BQU8sS0FBQyxXQUFXO29CQUN4QixPQUFPLEtBQUMsZUFBZSxFQUFFLE1BQU0sTUFBTTs7UUFFekMsT0FBTzs0QkFDSTthQUFMOztZQUFGO2lCQUNhLFFBQVMsSUFBSSxLQUFLLFlBQWUsUUFBUyxJQUFJLEtBQUs7O2dCQUFoRSxPQUFPOzs7YUFFRCxLQUFLLGtCQUFXLEtBQUssVUFBUyxLQUFLOzttQkFBM0M7O2VBQ0Y7a0JBRUosdUJBQWE7Ozs7VUFFUixFQUFFLEVBQUUsR0FBRyxNQUFNO1FBQ2QsTUFBQSxhQUFBLEtBQU07UUFDTixNQUFBLGFBQUEsS0FBTTtVQUNMLElBQUksUUFBUSxLQUFDLFNBQVMsS0FBQyxXQUFXLEdBQUcsRUFBRSxHQUFHO2dCQUMxQyxFQUFFO2tCQUVQLG9CQUFVLEdBQUU7Ozs7UUFFUixTQUFTLEtBQUMsV0FBVztnQkFDcEIsT0FBTyxPQUFPLE1BQU0sRUFBRSxLQUFDLFdBQVcsT0FBTyxNQUFNO2tCQUVwRCx3QkFBYyxHQUFFOzs7O1FBRVosU0FBUyxLQUFDLFdBQVc7WUFDRyxTQUFRLE9BQU8sT0FBTyxTQUFPOztvQkFBbEQsT0FBTyxJQUFJLEVBQUUsRUFBRTs7Z0JBQ2pCLEtBQUMsV0FBVyxPQUFPLE1BQU0sRUFBRSxFQUFFO2tCQUVsQyxtQkFBUyxHQUFFOztZQUVTLE9BQUssSUFBSSxLQUFDLFNBQVM7O29CQUFoQyxFQUFFLE9BQUs7O1lBQ0csSUFBRSxJQUFJLEtBQUMsRUFBRSxNQUFNOztvQkFBekIsSUFBRSxFQUFFOztlQUNQO2tCQUVKLG1CQUFTLEdBQUU7O1lBRVMsT0FBTzs7b0JBQXBCLEVBQUUsT0FBSzs7WUFDa0IsSUFBSTs7b0JBQTdCLElBQUUsRUFBRSxLQUFDLFNBQVMsSUFBRSxLQUFHOztlQUN0QjtrQkFFSix1QkFBYTs7OztZQUUrQixJQUFJLE9BQU0sSUFBSSxPQUFVLEtBQUMsVUFBVSxJQUFJOzttQkFBN0UsS0FBSyxnQkFBZ0IsS0FBQyxFQUFFLE1BQU07O1FBRWhDLFNBQVMsS0FBQyxXQUFXLElBQUk7UUFDekIsZ0JBQVMsSUFBSSxHQUFNLE9BQU87UUFDMUIsT0FBUyxJQUFJLE1BQU0sT0FBTyxRQUFRLElBQUksS0FBSyxJQUFJLGFBQU8sSUFBSSxHQUFNLE9BQU87aUJBQ2xFLFVBQVc7a0JBRXBCLDBCQUFnQixHQUFFLEtBQUk7Ozs7UUFFbEIsSUFBSSxLQUFDLFNBQVM7VUFDYixFQUFFLEtBQUs7Z0JBRUQ7O2lCQUNIO3VCQUFXLEtBQUMsUUFBUSxFQUFFLGVBQUcsY0FBQSxJQUFLLHlDQUFROztpQkFDdEM7aUJBQ0ssR0FBRyxRQUFRLEtBQUMsWUFBWTtxQkFDVyxLQUFDLFFBQVEsR0FBSTs7NEJBQTlDLEtBQUMsRUFBRSxNQUFNLEdBQUcsT0FBTyxFQUFFLEVBQUU7O3VCQUN4QixLQUFDLFFBQVEsRUFBRSxjQUFFLGNBQUEsSUFBSyx5Q0FBUTs7aUJBQ2hDO2lCQUFPO3NCQUNxQixjQUFBLElBQUsscUJBQVMsS0FBQyxVQUFVOzsyQkFBL0MsS0FBQyxRQUFRLEVBQUU7O3dCQUNWLElBQUksS0FBSyx3Q0FBd0MsS0FBQyxFQUFFLE9BQU8sRUFBRSxHQUFHLElBQUksS0FBSyxFQUFFLEVBQUU7Ozs7WUFFcEUsS0FBQyxVQUFVOzttQkFBN0IsS0FBQyxRQUFRLEVBQUU7O1FBRWIsT0FBTyxLQUFDLEVBQUUsTUFBTTtRQUNoQixNQUFPLEtBQUssVUFBVTtnQkFFZjs7aUJBQ0g7d0JBQWEsRUFBRSxFQUFFLEVBQUU7O2lCQUNuQjt3QkFBYSxLQUFLLE9BQU8sRUFBRSxFQUFFOztpQkFDN0I7MEJBQWMsSUFBSSxNQUFNLE1BQU0sSUFBRyxFQUFFLEVBQUU7O2lCQUNyQzswQkFBYyxJQUFJLE1BQU0sTUFBTSxLQUFLLFNBQVEsRUFBRSxFQUFFOzs7O2tCQUV2RCxvQ0FBMEIsS0FBSTs7OztzQkFFakIsS0FBQzs7WUFDTixLQUFDLFVBQVUsS0FBQztZQUNaLEtBQUMsbUJBQW1CLEtBQUMsRUFBRSxXQUFXOztRQUV0QyxVQUFVLEtBQUMsRUFBRSxRQUFRLGVBQUssR0FBRTs7bUJBQU0sS0FBQyxlQUFlLEVBQUUsSUFBSTs7UUFFeEQsT0FBTyxLQUFDLGlCQUFpQixPQUFPLEtBQUMsUUFBUSxjQUFLLEdBQUU7O21CQUFNLEtBQUsscUJBQXFCLEVBQUUsR0FBRyxFQUFFLEtBQUssUUFBUSxHQUFHLEdBQUcsUUFBUSxHQUFHOztRQUVySCxLQUFDLGNBQWM7ZUFDZixLQUFDLFdBQVcsU0FBUSxPQUFPLE9BQU8sWUFBWTtrQkFFbEQ7Ozs7UUFFSSxPQUFVLEtBQUMsRUFBRSxXQUFXLGNBQUs7O29CQUFPLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUU7O1FBQ3JEOzRCQUVTLEtBQUM7OztZQUFOO2NBRUMsRUFBRSxRQUFRLEtBQUMsWUFBWTtZQUN4QixLQUFNLEtBQUMsU0FBUyxFQUFFO1lBQ2xCLE1BQU0sS0FBSyxvQkFBVzs7dUJBQU0sS0FBSyxtQkFBbUIsRUFBRTs7Z0JBRW5ELE1BQU07O2dCQUNMLEtBQUssS0FBSztnQkFDVixRQUFRLEtBQUssS0FBQyxhQUFhLEVBQUU7O3FCQUN6QixLQUFLLEtBQUMsUUFBUSxFQUFHOztnQkFDckIsS0FBSyxLQUFDLFNBQVMsR0FBRyxHQUFJLEdBQUc7Z0JBQ3pCLEtBQUssS0FBSyxLQUFLLEdBQUc7Z0JBQ2xCLEtBQUssS0FBSyxLQUFLLEdBQUc7Z0JBQ2xCLFFBQVEsS0FBSyxLQUFDLGFBQWEsR0FBRyxHQUFJLEdBQUc7Ozs7Z0JBRXJDLFFBQVEsS0FBSzs7O1FBRXJCLEtBQUMsY0FBYztlQUNmLEtBQUMsV0FBVyxTQUFRLEtBQUs7a0JBRTdCOzs7O1FBRUksT0FBVSxLQUFDLEVBQUUsV0FBVyxjQUFLOztvQkFBTyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFOztRQUNyRDs0QkFFUyxLQUFDOzs7WUFBTjtjQUVDLEVBQUUsUUFBUSxLQUFDLFlBQVk7WUFDeEIsS0FBTSxLQUFDLFNBQVMsRUFBRTtZQUNsQixNQUFNLEtBQUssb0JBQVc7O3VCQUFNLEtBQUssbUJBQW1CLEVBQUU7O2dCQUVuRCxNQUFNOztnQkFDTCxRQUFRLEtBQUs7Z0JBQ2I7O1lBRUosTUFBTSxLQUFLO1lBQ1gsS0FBTSxLQUFDLFFBQVEsRUFBRztnQkFFZixNQUFPLEtBQUssbUJBQW1CLElBQUksS0FBQyxTQUFTLEdBQUcsR0FBSSxHQUFHOztnQkFDdEQsS0FBSyxLQUFDLFNBQVMsR0FBRyxHQUFJLEdBQUc7Z0JBQ3pCLElBQUksS0FBSyxHQUFHO2dCQUNaLElBQUksS0FBSyxHQUFHO2dCQUNaLFFBQVEsS0FBSyxLQUFDLGFBQWEsR0FBRyxHQUFJLEdBQUc7Ozs7Z0JBRXJDLEtBQUssT0FBTyxJQUFJO2dCQUNoQixRQUFRLE1BQU0sSUFBSSxHQUFHLElBQUksR0FBRyxFQUFFOzs7UUFFdEMsS0FBQyxjQUFjO2VBQ2YsS0FBQyxXQUFXLFNBQVEsS0FBSztrQkFFN0IsdUJBQWEsR0FBRTs7OztRQUVYLE9BQU8sS0FBQyxhQUFhLEVBQUUsRUFBRSxFQUFFLElBQUk7VUFDOUIsRUFBRSxHQUFHLEVBQUUsTUFBTSxLQUFDLFNBQVMsRUFBRTtlQUMxQixLQUFDLFFBQVEsRUFBRSxJQUFJLEVBQUU7a0JBRXJCOzs7O1FBRUksV0FBVztRQUNYOzRCQUNTLEtBQUM7OztZQUFOO2NBQ0MsRUFBRSxRQUFRLEtBQUMsWUFBWTtnQkFDWixLQUFLLE9BQU8sS0FBSzs7Z0JBQTdCOztZQUNBLEtBQUssT0FBTyxLQUFLO1lBQ2pCLEtBQUssS0FBSyxLQUFDLFNBQVMsRUFBRTs7ZUFDMUIsS0FBSyxlQUFNLEdBQUU7O29CQUFPLEVBQUUsS0FBSyxFQUFFLFFBQVEsRUFBRSxLQUFLLEVBQUU7O2tCQUVsRDs7ZUFBcUIsS0FBQyxjQUFjLEtBQUMsa0JBQWtCO2tCQUV2RDs7OztRQUVJO3VCQUVTLEtBQUMsRUFBRTs7Z0NBQ0MsS0FBQyxFQUFFOzs7Z0JBQVI7b0JBQ1UsRUFBRSxPQUFNLEVBQUUsT0FBVSxLQUFDLFVBQVUsRUFBRTs7MkJBQXpDOztnQkFDRixRQUFRLEtBQUMsYUFBYSxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsSUFBSTtnQkFDdEMsUUFBUSxLQUFDLGFBQWEsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEtBQUs7b0JBQzdCLFVBQVM7OzJCQUFqQjs7Z0JBQ0YsS0FBSyxFQUFFLGlCQUFQLEtBQUssRUFBRTtxQkFDSCxPQUFRLHVCQUFXLE1BQU07O29CQUN6QixLQUFLLEVBQUUsSUFBSSxLQUFLOzs7Ozs7aUNBRWYsS0FBQzs7O2dCQUFOO3FCQUNjLEtBQUMsVUFBVSxFQUFFOzsyQkFBekI7O2tCQUNELEVBQUUsUUFBUSxLQUFDLFlBQVk7b0JBQ2QsU0FBUTs7MkJBQWhCOztnQkFDRixLQUFLLGdCQUFMLEtBQUs7Z0JBQ0wsS0FBSyxHQUFHLEtBQUs7OztRQUVyQjthQUNJLEtBQVc7O1lBQVQsUUFBUztZQUNYLFFBQVEsTUFBTSxTQUFTLElBQUksUUFBUSxlQUFNLEdBQUU7O3VCQUFNLElBQUk7O1lBQ3JEO2lDQUNZOzs7Z0JBQVI7Z0NBQ1MsUUFBUSxnQkFBTyxPQUFNLE9BQUs7O29CQUMvQixnQkFBTyxLQUFLOzs7O29CQUVaLEdBQUcsTUFBTSxLQUFLOzs7WUFDdEIsT0FBTyxLQUFLOztlQUNoQjtrQkFFSixvQkFBVSxHQUFFOzs7O1FBRVIsU0FBUyxLQUFDLFdBQVc7UUFDckIsT0FBUyxLQUFDLEVBQUUsTUFBTTtRQUNsQixJQUFTLE9BQU8sT0FBTztRQUN2QjtRQUNBLE9BQVM7ZUFDSCxPQUFPOztZQUNULE1BQVEsT0FBTyxlQUFNOzt1QkFBTSxFQUFFLE9BQU07O1lBQ25DLFNBQVEsTUFBTSxJQUFJLEtBQUs7WUFDdkIsSUFBUSxPQUFPLE9BQU87WUFDdEIsTUFBUyxRQUFNLElBQUksS0FBSyxPQUFPLE9BQU8sUUFBTSxLQUFLLEtBQUs7WUFDdEQsS0FBUTttQkFDUSxLQUFLLFlBQU0sS0FBSyxLQUFHLElBQU8sSUFBSTs7Z0JBQTlDLE1BQVE7O1lBQ1IsTUFBTSxNQUFNLEdBQUcsRUFBRSxJQUFJLEdBQUcsR0FBRyxHQUFHLE9BQU07WUFDcEMsT0FBTyxRQUFNOztlQUNqQjtrQkFFSixtQkFBUyxPQUFNOzs7OzRCQUVBLE1BQU07YUFBWDs7WUFBRjtnQkFBbUQsRUFBRSxZQUFpQixFQUFFLFNBQVksRUFBRSxLQUFLLFFBQUEsT0FBTyxFQUFFOzt1QkFBN0UsTUFBTSxHQUFHLEtBQUssT0FBTyxFQUFFOzs7NkJBQ3ZDLE1BQU07YUFBWDs7WUFBRjtnQkFBbUQsRUFBRSxZQUFpQixFQUFFLFFBQVksU0FBUSxFQUFFOzt1QkFBdkUsTUFBTSxHQUFHLEtBQUssT0FBTyxFQUFFOzs7NkJBQ3ZDLE1BQU07YUFBWDs7WUFBRjtpQkFBdUQsRUFBRSxTQUFhLEVBQUUsWUFBWSxFQUFFLEtBQUssUUFBQSxPQUFPLEVBQUU7O3VCQUE3RSxNQUFNLEdBQUcsS0FBSyxPQUFPLEVBQUU7OztlQUNsRCxNQUFNO2tCQUVWLHVCQUFhLFFBQU8sTUFBSzs7OztRQUVyQixRQUFRLEtBQUMsRUFBRSxNQUFNO1FBQ2pCO1FBQ0E7YUFFSSxLQUFROztZQUFOLEtBQU07WUFFUixJQUFRLE9BQU87WUFDZixRQUFRLEtBQUMsU0FBUyxFQUFFO1lBQ3BCLE9BQVEsTUFBTSxLQUFLLEtBQUMsRUFBRSxNQUFNO1lBQzVCO2dCQUVHOztnQkFDQyxRQUFRLFFBQU8sVUFBVyxnQkFBTyxPQUFNLEtBQUMsU0FBUyxLQUFHO29DQUN6QztxQkFBTDs7b0JBQUY7eUJBQ2dCLEVBQUUsVUFBVSxTQUFVLE1BQUssTUFBTSxTQUFPOzt3QkFBeEQ7O29CQUNBLE1BQUssUUFBTyxRQUFRLElBQUUsSUFBSSxJQUFFO29CQUM1QixNQUFNLE1BQU0sR0FBRztvQkFDZixNQUFNLEdBQUcsSUFBSSxNQUFNLEdBQUc7b0JBQ3RCLE1BQU0sR0FBRyxJQUFJOztvQkFDZDs7b0JBQ0MsTUFBTSxLQUFLLE1BQU0sTUFBTTtvQkFDdkIsbUJBQVUsS0FBSyxtQkFBVSxFQUFFLEdBQUcsbUJBQVUsRUFBRTs7cUNBQ3JDOzs7b0JBQUw7b0JBQ0EsTUFBTSxNQUFNLEVBQUUsRUFBRSxFQUFFLEdBQUcsRUFBRSxFQUFFLEVBQUUsR0FBRyxRQUFRO29CQUN0QyxNQUFNLE1BQU0sRUFBRSxFQUFFLEVBQUUsR0FBRyxFQUFFLEVBQUUsRUFBRTs7Ozs7cUNBRXRCOzs7b0JBQUw7d0JBQ0csRUFBRTs7d0JBQ0QsUUFBTyxFQUFFLEVBQUUsS0FBSyxFQUFFLEVBQUUsTUFBTSxLQUFLLE1BQU0sRUFBRSxFQUFFLEdBQUcsRUFBRSxFQUFFLFFBQU8sS0FBQyxLQUFLLFFBQVE7d0JBQ3JFLE1BQU0sTUFBTSxFQUFFLEVBQUUsRUFBRSxHQUFHLEVBQUUsRUFBRSxFQUFFLEdBQUcsUUFBUSxLQUFLLE1BQU0sUUFBTzt3QkFDeEQsTUFBTSxNQUFNLEtBQUs7d0JBQ2pCLE1BQU0sTUFBTSxFQUFFLEVBQUUsRUFBRSxHQUFHLEVBQUUsRUFBRSxFQUFFLEdBQUcsUUFBUSxLQUFLLE1BQU0sUUFBTzs7Ozt3QkFFeEQsTUFBTSxNQUFNLEVBQUUsRUFBRSxFQUFFLEdBQUcsRUFBRSxFQUFFLEVBQUUsR0FBRyxRQUFROztvQkFDMUMsTUFBTSxNQUFNLEVBQUUsRUFBRSxFQUFFLEdBQUcsRUFBRSxFQUFFLEVBQUU7OztZQUVuQztZQUNBO2lDQUNTOzs7Z0JBQUw7Z0JBQ0EsR0FBRyxLQUFLLElBQUk7Z0JBQ1osTUFBTSxJQUFJLG1CQUFRLEVBQUUsMkJBQU8sS0FBSyxNQUFNLEVBQUUsRUFBRSxFQUFFOztZQUVoRCxNQUFNLEtBQUs7WUFDWCxLQUFLLE1BQU8sTUFBTSxNQUFNLEdBQUcsR0FBRyxJQUFJLElBQUk7Z0JBQ25DLE1BQU07O2dCQUFLLE1BQU0sTUFBTSxFQUFFLE1BQU0sR0FBRyxHQUFHLEVBQUUsTUFBTSxHQUFHLEdBQUcsS0FBSyxLQUFLLE1BQU0sTUFBTSxHQUFHLEdBQUcsTUFBTSxHQUFHOzs7UUFFL0Y7UUFDQTs2QkFDVzthQUFMOztZQUFGO1lBQ0EsTUFBTSxLQUFLLE9BQU87WUFDbEIsT0FBTyxLQUFLO2dCQUNULE1BQU0sSUFBRTs7Z0JBQ1AsTUFBTSxJQUFFLEdBQUcsUUFBUSxPQUFPO2dCQUMxQixPQUFPLEtBQUssTUFBTSxJQUFFLEdBQUc7OztZQUM1QixLQUFLLE1BQU0sTUFBTSxTQUFPOztZQUN2QixHQUFHLFFBQVEsT0FBTztZQUNsQixPQUFPLEtBQUssR0FBRzs7UUFDbkIsUUFBUTtRQUVSLG9CQUFVLEdBQUU7Ozs7WUFDUixLQUFLLE1BQU07Z0JBQ2MsT0FBTyxHQUFHLEtBQUssS0FBQSxLQUFLLEdBQUc7O3dCQUE3QyxJQUFJLEdBQUcsRUFBRSxHQUFHOztzQkFDYixLQUFLLEtBQUssS0FBQyxRQUFRLEtBQUssR0FBRyxLQUFLLElBQUcsTUFBTTs7UUFFL0MsVUFBVSxLQUFDLGFBQWEsY0FBSzs7bUJBQU0sT0FBTyxFQUFFLEdBQUcsRUFBRTs7UUFDakQsT0FBVSxLQUFDLEVBQUUsV0FBVyxjQUFLOzttQkFBTSxPQUFPLEVBQUUsR0FBRyxFQUFFLElBQUksT0FBTyxPQUFPLEVBQUUsR0FBRyxFQUFFOztRQUUxRSxLQUFDLFNBQVM7UUFDVixLQUFDLGNBQWM7ZUFDZixLQUFDLFdBQVcsU0FBUSxLQUFLLEtBQUMsRUFBRTtrQkFFaEM7O2VBRUksS0FBQyxLQUFLLE9BQU8sY0FBSzs7b0JBQU8sRUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHLE9BQU8sSUFBSSxLQUFLLEdBQUcsRUFBRSxLQUFHLEVBQUUsS0FBRzs7a0JBRXJFLHlCQUFlOztlQUVYLEtBQUMsY0FBYyxNQUFNLGNBQUs7Ozs7b0JBQU8sRUFBRSxFQUFFLEVBQUUsWUFBUSxhQUFFLEVBQUUsTUFBTSx5QkFBSyxNQUFLOztrQkFFdkUsc0JBQVksTUFBSyxPQUFNLE1BQUssTUFBSyxTQUFPLEdBQUU7Ozs7UUFFdEMsVUFBVTtRQUNWLE1BQVM7UUFDVCxPQUFTLEtBQUMsV0FBVyxLQUFLO1FBQzFCLFFBQVM7YUFFTCxLQUFNLFFBQUksS0FBSzs7WUFFZixPQUFPLGVBQVMsS0FBSyxLQUFRLElBQUk7Z0JBRTlCLEtBQUssUUFBUyxLQUFLLDhCQUFlLEdBQU07O2dCQUN2QyxnQkFBWSxFQUFFLE9BQUs7Z0JBQ25CLE9BQU8sS0FBSztnQkFDWixNQUFNOztpQkFFSCxRQUFTLE1BQU0sS0FBRyxLQUFLLE1BQU0sdUJBQWMsU0FBVSxLQUFLOztnQkFFN0QsZ0JBQVksRUFBRSxPQUFLO2dCQUNuQixRQUFRO29CQUNPLFFBQVMsTUFBTSx1QkFBZSxNQUFNOztvQkFBbkQsUUFBUTs7b0JBQ00sTUFBTSxLQUFHLEtBQUssTUFBTSxTQUFTOztvQkFBM0MsUUFBUTs7Z0JBRVIsT0FBTyxLQUFLO2dCQUNaLE1BQU07O2dCQUVJOztnQkFBZCxNQUFNLEtBQUc7OztlQUViO2tCQUVKLHNCQUFZLE1BQUssT0FBTSxNQUFLLE1BQUssU0FBTyxHQUFFOztRQUV0QyxpQkFBYSxnQkFBVyxPQUFLO2dCQUU3QixPQUFRLEtBQUMsV0FBVyxLQUFLLE1BQU0sS0FBSyxLQUFLLE9BQU8sUUFDaEQsTUFBUSxNQUNSLE9BQVEsT0FDUixJQUFRLEtBQUs7a0JBRWpCLHNCQUFZLFFBQU87O1lBRVksT0FBSyxJQUFJLE9BQU8sT0FBTzs7bUJBQWhELE9BQU8sT0FBTyxPQUFLOztlQUNyQixPQUFPO2tCQUVYLHlCQUFlLFFBQU87O2dCQUFRLE9BQU8sSUFBSSxPQUFPLFNBQVM7a0JBRXpELHFCQUFXLFFBQU8sR0FBRSxLQUFHOzs7O1FBRW5CLFNBQVMsT0FBTztRQUNoQixPQUFPLE9BQU8sU0FBTztlQUNMLE9BQU8sS0FBTSxPQUFPLFFBQVE7O1lBQTVDLFFBQVE7O1lBQ0ssS0FBSyxLQUFNLE9BQU8sS0FBTSxPQUFPLFVBQVM7O1lBQXJELFFBQVE7O2VBQ1I7a0JBRUosb0JBQVUsUUFBTyxHQUFFLEtBQUcsR0FBRSxLQUFHOzs7O1dBRXRCLFFBQU8sT0FBTSxPQUFPO1FBRXJCLE9BQU8sS0FBQyxVQUFVLE9BQU8sRUFBRTtRQUMzQixNQUFPLEtBQUMsY0FBYyxPQUFPLFFBQVEsY0FBVSxFQUFFLFFBQVEsTUFBTSxPQUFPLGlCQUFhLEVBQUUsSUFBRSxPQUFPO2dCQUU3RixJQUFJO2tCQUVULG1CQUFTLFFBQU8sTUFBSzs7OztXQUVoQixRQUFPLE9BQU0sT0FBTztRQUVyQixpQkFBYSxFQUFFLE9BQU8sU0FBTyxFQUFFO1FBQy9CLElBQU8sT0FBTztRQUNkLElBQU8sS0FBQyxXQUFXLE9BQU87UUFDMUIsT0FBTyxLQUFDLGNBQWMsT0FBTztZQUVULE1BQU07O29CQUF2QixFQUFFLE1BQUksS0FBSzs7UUFFZCxJQUFLLE1BQU0sT0FBTyxNQUFNO1FBQ3hCLEtBQUs7ZUFDUyxLQUFLLEtBQU0sTUFBTSxLQUFHLE1BQU07O1lBQXhDLE1BQU07O1lBRVEsS0FBSzs7b0JBQWhCLEdBQUcsRUFBRTs7WUFDd0IsU0FBUSxPQUFPLFNBQU87O29CQUFuRCxNQUFNLElBQUksTUFBTSxLQUFLLEVBQUU7O2dCQUV6QixFQUFFLElBQUUsTUFBTSxHQUFHO2tCQUVsQixzQkFBWSxNQUFLLE1BQUssTUFBSzs7OztRQUV2QixLQUFLLEtBQUMsV0FBVyxLQUFLO1lBRW5COzttQkFDTzs7Z0JBQ0YsSUFBSSxLQUFDLGlCQUFpQixLQUFLLEdBQUc7b0JBQ3JCLE1BQUs7O29CQUFkOztnQkFDQSxLQUFLLEtBQUMsV0FBVyxLQUFLLEtBQUc7OztRQUVqQyxTQUFTO2FBQ0wsSUFBSyxPQUFJOztpQkFDRyxlQUFBLEtBQU0sU0FBUzs7Z0JBQTNCOztZQUNBLGtCQUFjLEVBQUUsS0FBSyxTQUFTLEtBQUs7O2NBQ3ZCOzttQkFBZDs7dUJBQ0UsZ0JBQVcsT0FBSztrQkFFeEIsc0JBQVksTUFBSzs7ZUFFUCxLQUFLLEtBQUssaUJBQVcsS0FBSyxLQUFRLElBQUk7O1lBQ3hDLE1BQU07O2VBQ1Y7a0JBRUosNEJBQWtCLE1BQUssSUFBRzs7OztZQUVmLE1BQU0sS0FBSzs7bUJBQWhCOztRQUVGLGVBQVEsS0FBSywwQkFBTTtRQUNuQixRQUFRLEVBQUUsTUFBTTtRQUNoQixnQkFBUyxHQUFFOzs7O21CQUFTLElBQUksS0FBSyxpQkFBVyxpQkFBUyxLQUFLLHlCQUFLLEtBQUksTUFBTTs7bUJBRWxFLFNBQVk7O1lBQ1gsSUFBSTttQkFDUyxJQUFJLEtBQUcsRUFBRzs7Z0JBQXZCLEtBQUs7O21CQUNIOzttQkFFSCxRQUFXLFVBQVUsTUFBTSxlQUFNOzt1QkFBTSxNQUFLLGFBQWEsUUFBUSxLQUFLOzs7WUFDckUsSUFBSTttQkFDUyxLQUFHLElBQUksS0FBSyxVQUFXLEtBQUssS0FBRyxPQUFNOztnQkFBbEQsS0FBSzs7bUJBQ0g7O21CQUVDLFVBQWEsVUFBVSxLQUFLLFFBQU87O21CQUF4Qzs7WUFDSyxLQUFLLFFBQU8sT0FBUSxJQUFJLEtBQUMsV0FBVyxLQUFLLEtBQUcsR0FBRzs7bUJBQXBEOztlQUVGIn0=
