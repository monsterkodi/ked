var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function () { var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, min: function () { var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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
            var _109_68_

            return [a.y,a.y + _k_.max(1,((_109_68_=a.value[2]) != null ? _109_68_ : 1)) - 1]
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
        var c, n, words, _227_21_, _246_53_

        if (gi >= line.length)
        {
            return 0
        }
        c = ((_227_21_=clss(gi)) != null ? _227_21_ : '')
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
            while (gi + n < line.length && (((_246_53_=clss(gi + n)) != null ? _246_53_ : '')).split(' ').includes('number'))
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
