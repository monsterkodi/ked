var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isArr: function (o) {return Array.isArray(o)}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }}

var colorspans

import kxk from "../../../kxk.js"
let kseg = kxk.kseg


colorspans = (function ()
{
    function colorspans ()
    {}

    colorspans["normalize"] = function (spans)
    {
        var color, lastSpan, merged, result, span, x1, x2, y

        result = []
        var list = _k_.list(spans)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            span = list[_a_]
            if (!(_k_.isArr(span)) || span.length !== 4)
            {
                continue
            }
            ;[x1,y,x2,color] = span
            if (!(_k_.isNum(x1)) || !(_k_.isNum(y)) || !(_k_.isNum(x2)))
            {
                continue
            }
            if (!(_k_.isStr(color)) || _k_.empty(color))
            {
                continue
            }
            if (x1 >= x2 || y < 0)
            {
                continue
            }
            result.push([x1,y,x2,color])
        }
        result.sort(function (a, b)
        {
            return (a[1] === b[1] ? a[0] - b[0] : a[1] - b[1])
        })
        merged = []
        var list1 = _k_.list(result)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            span = list1[_b_]
            lastSpan = merged.slice(-1)[0]
            if ((lastSpan != null) && lastSpan[1] === span[1] && lastSpan[3] === span[3] && span[0] <= lastSpan[2])
            {
                lastSpan[2] = _k_.max(lastSpan[2],span[2])
            }
            else
            {
                merged.push(span)
            }
        }
        return merged
    }

    colorspans["spansForLine"] = function (spans, y)
    {
        var result, span

        result = []
        var list = _k_.list(spans)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            span = list[_a_]
            if (span[1] === y)
            {
                result.push([span[0],span[2],span[3]])
            }
        }
        return result
    }

    colorspans["colorAtPos"] = function (spans, pos)
    {
        var span, x, y

        ;[x,y] = pos
        var list = _k_.list(spans)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            span = list[_a_]
            if (span[1] === y && (span[0] <= x && x < span[2]))
            {
                return span[3]
            }
        }
        return null
    }

    colorspans["segmentsForRange"] = function (lines, rng)
    {
        var a, b, len, segs, x1, x2, y, y1, y2, _76_28_

        ;[x1,y1,x2,y2] = rng
        segs = []
        y1 = _k_.max(0,y1)
        y2 = _k_.min(lines.length - 1,y2)
        if (y1 > y2)
        {
            return segs
        }
        for (y = y1; y <= y2; y++)
        {
            len = (((_76_28_=lines[y]) != null ? _76_28_ : [])).length
            a = (y === y1 ? x1 : 0)
            b = (y === y2 ? x2 : len)
            a = _k_.clamp(0,len,a)
            b = _k_.clamp(0,len,b)
            if (a < b)
            {
                segs.push([a,y,b])
            }
        }
        return segs
    }

    colorspans["removeSegment"] = function (spans, x1, y, x2)
    {
        var result, span

        result = []
        var list = _k_.list(spans)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            span = list[_a_]
            if (span[1] !== y || span[2] <= x1 || span[0] >= x2)
            {
                result.push(span)
            }
            else
            {
                if (span[0] < x1)
                {
                    result.push([span[0],y,x1,span[3]])
                }
                if (x2 < span[2])
                {
                    result.push([x2,y,span[2],span[3]])
                }
            }
        }
        return result
    }

    colorspans["overlay"] = function (spans, ranges, color, lines)
    {
        var out, rng, seg, x1, x2, y

        out = this.normalize(spans)
        if (_k_.empty(color))
        {
            return out
        }
        var list = _k_.list(ranges)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rng = list[_a_]
            var list1 = _k_.list(this.segmentsForRange(lines,rng))
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                seg = list1[_b_]
                ;[x1,y,x2] = seg
                out = this.removeSegment(out,x1,y,x2)
                out.push([x1,y,x2,color])
                out = this.normalize(out)
            }
        }
        return out
    }

    colorspans["clear"] = function (spans, ranges)
    {
        var a, b, out, rng, x1, x2, y, y1, y2

        out = this.normalize(spans)
        var list = _k_.list(ranges)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rng = list[_a_]
            ;[x1,y1,x2,y2] = rng
            for (y = y1; y <= y2; y++)
            {
                a = (y === y1 ? x1 : 0)
                b = (y === y2 ? x2 : 1000000000)
                out = this.removeSegment(out,a,y,b)
            }
        }
        return this.normalize(out)
    }

    colorspans["lineMap"] = function (oldLines, newLines)
    {
        var cursor, idxs, key, map, newLen, newMidLen, ni, oldLen, oldMidLen, positions, pre, suf, y, _168_31_, _176_38_

        oldLen = oldLines.length
        newLen = newLines.length
        map = []
        pre = 0
        while (pre < oldLen && pre < newLen && _k_.eql(oldLines[pre], newLines[pre]))
        {
            map[pre] = pre
            pre += 1
        }
        suf = 0
        while (suf < oldLen - pre && suf < newLen - pre && _k_.eql(oldLines[oldLen - 1 - suf], newLines[newLen - 1 - suf]))
        {
            map[oldLen - 1 - suf] = newLen - 1 - suf
            suf += 1
        }
        oldMidLen = oldLen - pre - suf
        newMidLen = newLen - pre - suf
        if (oldMidLen === newMidLen)
        {
            for (y = pre; y < oldLen - suf; y++)
            {
                map[y] = y
            }
        }
        else
        {
            positions = Object.create(null)
            for (y = pre; y < newLen - suf; y++)
            {
                key = kseg.str(newLines[y])
                positions[key] = ((_168_31_=positions[key]) != null ? _168_31_ : [])
                positions[key].push(y)
            }
            cursor = pre
            for (y = pre; y < oldLen - suf; y++)
            {
                key = kseg.str(oldLines[y])
                idxs = ((_176_38_=positions[key]) != null ? _176_38_ : [])
                while (idxs.length && idxs[0] < cursor)
                {
                    idxs.shift()
                }
                if (idxs.length)
                {
                    ni = idxs.shift()
                    map[y] = ni
                    cursor = ni + 1
                }
                else
                {
                    map[y] = -1
                }
            }
        }
        return map
    }

    colorspans["adjustSegment"] = function (span, oldLine, newLine)
    {
        var color, delta, newChangeEnd, newLen, oldChangeEnd, oldChangeStart, oldLen, p, s, x1, x2, y

        ;[x1,y,x2,color] = span
        oldLen = oldLine.length
        newLen = newLine.length
        p = 0
        while (p < oldLen && p < newLen && oldLine[p] === newLine[p])
        {
            p += 1
        }
        s = 0
        while (s < oldLen - p && s < newLen - p && oldLine[oldLen - 1 - s] === newLine[newLen - 1 - s])
        {
            s += 1
        }
        oldChangeStart = p
        oldChangeEnd = oldLen - s
        newChangeEnd = newLen - s
        delta = newLen - oldLen
        if (oldChangeStart === oldChangeEnd)
        {
            if (x1 < p && p <= x2)
            {
                return [x1,y,x2 + delta,color]
            }
            if (x1 >= p)
            {
                return [x1 + delta,y,x2 + delta,color]
            }
            return [x1,y,x2,color]
        }
        if (x2 <= oldChangeStart)
        {
            return [x1,y,x2,color]
        }
        if (x1 >= oldChangeEnd)
        {
            return [x1 + delta,y,x2 + delta,color]
        }
        if (x1 <= oldChangeStart && x2 >= oldChangeEnd)
        {
            return [x1,y,x2 + delta,color]
        }
        if (x1 <= oldChangeStart)
        {
            return [x1,y,oldChangeStart,color]
        }
        if (x2 >= oldChangeEnd)
        {
            return [newChangeEnd,y,x2 + delta,color]
        }
        return null
    }

    colorspans["adjust"] = function (spans, oldLines, newLines)
    {
        var adj, color, map, newLine, ny, oldLine, result, span, x1, x2, y, _254_34_, _255_35_

        if (_k_.empty(spans))
        {
            return []
        }
        map = this.lineMap(oldLines,newLines)
        result = []
        var list = _k_.list(spans)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            span = list[_a_]
            ;[x1,y,x2,color] = span
            ny = map[y]
            if (!(ny != null) || ny < 0)
            {
                continue
            }
            oldLine = ((_254_34_=oldLines[y]) != null ? _254_34_ : [])
            newLine = ((_255_35_=newLines[ny]) != null ? _255_35_ : [])
            if (_k_.eql(oldLine, newLine))
            {
                result.push([x1,ny,x2,color])
            }
            else
            {
                adj = this.adjustSegment(span,oldLine,newLine)
                if ((adj != null))
                {
                    adj[1] = ny
                    result.push(adj)
                }
            }
        }
        return this.normalize(result)
    }

    return colorspans
})()

export default colorspans;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29sb3JzcGFucy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC90b29sL2NvbG9yc3BhbnMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBTTs7O0FBQ2xCLGNBQUQ7Ozs7O0lBU0ksWUFBQyx3QkFBVzs7OztRQUVSOzRCQUVZOzs7WUFBUjtrQkFFeUIsVUFBUixVQUFnQixLQUFLLFdBQVU7O2dCQUFoRDs7Y0FFQyxHQUFHLEVBQUUsR0FBRyxTQUFTO2tCQUVLLFVBQU4sVUFBd0IsVUFBTCxTQUF3QixVQUFOOztnQkFBdEQ7O2tCQUMwQixVQUFULHFCQUF1Qjs7Z0JBQXhDOztnQkFDWSxNQUFNLE1BQU0sSUFBSTs7Z0JBQTVCOztZQUVBLE9BQU8sTUFBTSxHQUFHLEVBQUUsR0FBRzs7UUFFekIsT0FBTyxlQUFNLEdBQUU7O29CQUFNLEVBQUUsT0FBTSxFQUFFLEtBQUssRUFBRSxLQUFHLEVBQUUsS0FBSyxFQUFFLEtBQUcsRUFBRTs7UUFFdkQ7NkJBRVk7OztZQUFSO1lBRUEsV0FBVztpQkFFUixxQkFBYyxTQUFTLE9BQU0sS0FBSyxNQUFPLFNBQVMsT0FBTSxLQUFLLE1BQU8sS0FBSyxNQUFNLFNBQVM7O2dCQUN2RixTQUFTLGFBQVMsU0FBUyxHQUFHLEtBQUs7Ozs7Z0JBRW5DLE9BQU8sS0FBSzs7O2VBRXBCOzs7SUFFSixZQUFDLDJCQUFjLE9BQU07Ozs7UUFFakI7NEJBRVk7OztZQUFSO2dCQUNHLEtBQUssT0FBTTs7Z0JBQ1YsT0FBTyxNQUFNLEtBQUssR0FBRyxLQUFLLEdBQUcsS0FBSzs7O2VBRTFDOzs7SUFFSixZQUFDLHlCQUFZLE9BQU07Ozs7VUFFZCxFQUFFLEtBQUs7NEJBRUk7OztZQUFSO2dCQUNHLEtBQUssT0FBTSxNQUFNLEtBQUssTUFBTSxLQUFBLElBQUksS0FBSzs7dUJBQ2xDLEtBQUs7OztlQUVmOzs7SUFFSixZQUFDLCtCQUFrQixPQUFNOzs7O1VBRXBCLEdBQUcsR0FBRyxHQUFHLE1BQU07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
