var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function () { var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, min: function () { var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isArr: function (o) {return Array.isArray(o)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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
        var cached, cells, cols, key, layout, runs, scale, wrapped, _119_31_, _126_21_

        line = (line != null ? line : ((_119_31_=this.s.lines[li]) != null ? _119_31_ : []))
        runs = this.lineRuns(li)
        wrapped = this.isWrapped(li)
        scale = this.lineScale(li)
        cols = _k_.max(1,parseInt(this.cells.cols / scale))
        key = (wrapped ? `${cols} ${this.wrap.word} ${runs.join(' ')}` : `- ${runs.join(' ')}`)
        this.wrapLayouts = ((_126_21_=this.wrapLayouts) != null ? _126_21_ : new WeakMap())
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
            layout = this.wrapLayout(line,cells,cols,this.wrap.word)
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
            var _169_68_

            return [a.y,a.y + _k_.max(1,((_169_68_=a.value[2]) != null ? _169_68_ : 1)) - 1]
        }))
    }).bind(this),wrapStarts:(function (line, cells, cols, word, indent = 0)
    {
        var brk, gi, limit, start, starts

        starts = [0]
        brk = -1
        limit = cols
        for (gi = 0; gi < line.length; gi++)
        {
            if (cells[gi + 1] - cells[starts.slice(-1)[0]] > limit && gi > starts.slice(-1)[0])
            {
                limit = _k_.max(1,cols - indent)
                start = gi
                if (word && brk > starts.slice(-1)[0])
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
        var c, n, words, _287_21_, _306_53_

        if (gi >= line.length)
        {
            return 0
        }
        c = ((_287_21_=clss(gi)) != null ? _287_21_ : '')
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
            while (gi + n < line.length && (((_306_53_=clss(gi + n)) != null ? _306_53_ : '')).split(' ').includes('number'))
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
