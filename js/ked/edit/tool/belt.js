var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isArr: function (o) {return Array.isArray(o)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var belt, key, mod, val

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import text from "./text.js"
import cell from "./cell.js"
import edit from "./edit.js"
import misc from "./misc.js"
import pair from "./pair.js"
import salt from "./salt.js"
import ex from "./ex.js"
import fill from "./fill.js"
import sue from "./sue.js"
import diff from "./diff.js"


belt = (function ()
{
    function belt ()
    {}

    belt["sum"] = function (arrays)
    {
        var array, i, n, sum

        sum = []
        for (n = 0; n < arrays[0].length; n++)
        {
            sum.push(0)
        }
        var list = _k_.list(arrays)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            array = list[_a_]
            var list1 = _k_.list(array)
            for (i = 0; i < list1.length; i++)
            {
                n = list1[i]
                sum[i] += n
            }
        }
        return sum
    }

    belt["pos"] = function (x, y)
    {
        return ((_k_.isArr(x) && _k_.empty(y)) ? x : [x,y])
    }

    belt["samePos"] = function (a, b)
    {
        return a[0] === b[0] && a[1] === b[1]
    }

    belt["normalizePositions"] = function (posl, maxY)
    {
        if (_k_.empty(posl))
        {
            return []
        }
        posl = posl.map(function (a)
        {
            return [_k_.max(0,a[0]),_k_.clamp(0,maxY,a[1])]
        })
        posl = this.sortPositions(posl)
        return posl = this.removeDuplicatePositions(posl)
    }

    belt["normalizeCursors"] = function (cursors, maxY)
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
            var _50_108_, _50_66_, _50_79_, _50_95_

            return (a[1] - b[1]) || (a[0] - b[0]) || ((((_50_66_=a[3]) != null ? _50_66_ : 0)) - (((_50_79_=b[3]) != null ? _50_79_ : 0))) || ((((_50_95_=a[2]) != null ? _50_95_ : 0)) - (((_50_108_=b[2]) != null ? _50_108_ : 0)))
        })
        out = [cs[0]]
        var list = _k_.list(cs.slice(1))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            c = list[_a_]
            if (!(_k_.eql(c, out.slice(-1)[0])))
            {
                out.push(c)
            }
        }
        return out
    }

    belt["sortPositions"] = function (posl)
    {
        return posl.sort(function (a, b)
        {
            return (a[1] === b[1] ? a[0] - b[0] : a[1] - b[1])
        })
    }

    belt["removeDuplicatePositions"] = function (posl)
    {
        var i

        if (posl.length <= 1)
        {
            return posl
        }
        for (i = posl.length - 1; i >= 1; i--)
        {
            if (this.samePos(posl[i],posl[i - 1]))
            {
                posl.splice(i,1)
            }
        }
        return posl
    }

    belt["indexOfPosInPositions"] = function (pos, posl)
    {
        if (_k_.empty(posl))
        {
            return -1
        }
        return posl.findIndex(function (p)
        {
            return _k_.eql(pos, p)
        })
    }

    belt["lineIndicesForPositions"] = function (posl)
    {
        var pos, set

        set = new Set()
        var list = _k_.list(posl)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            pos = list[_a_]
            set.add(pos[1])
        }
        return Array.from(set)
    }

    belt["positionInDirection"] = function (pos, dir)
    {
        var x, y

        ;[x,y] = pos
        switch (dir)
        {
            case 'up':
                return [x,y - 1]

            case 'down':
                return [x,y + 1]

            case 'left':
                return [x - 1,y]

            case 'right':
                return [x + 1,y]

        }

    }

    belt["movePositionsInDirection"] = function (posl, dir)
    {
        return posl.map((function (p)
        {
            return this.positionInDirection(p,dir)
        }).bind(this))
    }

    belt["traversePositionsInDirection"] = function (posl, pos, dir)
    {
        var next

        while (next = this.neighborPositionInDirection(posl,pos,dir))
        {
            pos = next
        }
        return pos
    }

    belt["neighborPositionInDirection"] = function (posl, pos, dir)
    {
        var nbp

        nbp = this.positionInDirection(pos,dir)
        if (this.positionsContain(posl,nbp))
        {
            return posl[this.indexOfPosInPositions(nbp,posl)]
        }
    }

    belt["positionsContain"] = function (posl, pos)
    {
        var p

        var list = _k_.list(posl)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            p = list[_a_]
            if (_k_.eql(p, pos))
            {
                return true
            }
        }
        return false
    }

    belt["positionsOutsideRange"] = function (posl, rng)
    {
        return posl.filter((function (p)
        {
            return this.isPosOutsideRange(p,rng)
        }).bind(this))
    }

    belt["deltaOfPosToRect"] = function (p, r)
    {
        var dx, dy

        dx = p[0] < r[0] ? r[0] - p[0] : p[0] > r[2] ? p[0] - r[2] : _k_.max(r[0] - p[0],p[0] - r[2])
        dy = p[1] < r[1] ? r[1] - p[1] : p[1] > r[3] ? p[1] - r[3] : _k_.max(r[1] - p[1],p[1] - r[3])
        return [dx,dy]
    }

    belt["columnPositionsMap"] = function (posl)
    {
        var map, p, _133_22_

        map = {}
        var list = _k_.list(posl)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            p = list[_a_]
            map[p[0]] = ((_133_22_=map[p[0]]) != null ? _133_22_ : [])
            map[p[0]].push(p)
        }
        return map
    }

    belt["neighborPositionGroups"] = function (posl)
    {
        var groups, p

        groups = []
        var list = _k_.list(posl)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            p = list[_a_]
            if ((groups.slice(-1)[0] != null ? groups.slice(-1)[0].slice(-1)[0][1] : undefined) === p[1] - 1)
            {
                groups.slice(-1)[0].push(p)
            }
            else
            {
                groups.push([p])
            }
        }
        return groups
    }

    belt["positionColumns"] = function (posl)
    {
        var columns, key, pl

        columns = []
        for (key in this.columnPositionsMap(posl))
        {
            pl = this.columnPositionsMap(posl)[key]
            columns = columns.concat(this.neighborPositionGroups(pl))
        }
        return columns
    }

    belt["isPosInsideRange"] = function (pos, rng)
    {
        if (this.isPosBeforeRange(pos,rng))
        {
            return false
        }
        if (this.isPosAfterRange(pos,rng))
        {
            return false
        }
        return true
    }

    belt["isPosOutsideRange"] = function (pos, rng)
    {
        return !this.isPosInsideRange(pos,rng)
    }

    belt["isPosBeforeRange"] = function (pos, rng)
    {
        return pos[1] < rng[1] || (pos[1] === rng[1] && pos[0] < rng[0])
    }

    belt["isPosBeforePos"] = function (pos, end)
    {
        return pos[0] < end[0] || (pos[0] === end[0] && pos[1] < end[1])
    }

    belt["isPosAfterRange"] = function (pos, rng)
    {
        return pos[1] > rng[3] || (pos[1] === rng[3] && pos[0] > rng[2])
    }

    belt["isPosTouchingRange"] = function (pos, rng)
    {
        if (this.isPosInsideRange(pos,rng))
        {
            return true
        }
        if (_k_.eql(pos, this.endOfRange(rng)))
        {
            return true
        }
        if (_k_.eql(pos, this.startOfRange(rng)))
        {
            return true
        }
        return false
    }

    belt["rangeTouchesPos"] = function (rng, pos)
    {
        return this.isPosTouchingRange(pos,rng)
    }

    belt["rangeContainsPos"] = function (rng, pos)
    {
        return this.isPosInsideRange(pos,rng)
    }

    belt["rangeContainsRange"] = function (rng, ins)
    {
        return (rng[1] < ins[1] || (rng[1] === ins[1] && rng[0] <= ins[0])) && (ins[3] < rng[3] || (ins[3] === rng[3] && ins[2] <= rng[2]))
    }

    belt["rangeForPos"] = function (pos)
    {
        return [pos[0],pos[1],pos[0],pos[1]]
    }

    belt["rangeForSpan"] = function (span)
    {
        return [span[0],span[1],span[2],span[1]]
    }

    belt["rangeFromStartToEnd"] = function (start, end)
    {
        return [start[0],start[1],end[0],end[1]]
    }

    belt["rangesForSpans"] = function (spans)
    {
        return spans.map(this.rangeForSpan)
    }

    belt["isEmptyRange"] = function (rng)
    {
        return rng[0] === rng[2] && rng[1] === rng[3]
    }

    belt["isRangeEmpty"] = function (rng)
    {
        return rng[0] === rng[2] && rng[1] === rng[3]
    }

    belt["startOfRange"] = function (rng)
    {
        return [rng[0],rng[1]]
    }

    belt["endOfRange"] = function (rng)
    {
        return [rng[2],rng[3]]
    }

    belt["rangeGrownBy"] = function (rng, delta)
    {
        return [rng[0] - delta,rng[1],rng[2] + delta,rng[3]]
    }

    belt["rangeShrunkenBy"] = function (rng, delta)
    {
        return [rng[0] + delta,rng[1],rng[2] - delta,rng[3]]
    }

    belt["rangesShrunkenBy"] = function (rngs, delta)
    {
        return rngs.filter(function (r)
        {
            return r[2] - r[0] >= 2 * delta
        }).map((function (r)
        {
            return this.rangeShrunkenBy(r,delta)
        }).bind(this))
    }

    belt["rangesGrownBy"] = function (rngs, delta)
    {
        return rngs.map((function (r)
        {
            return this.rangeGrownBy(r,delta)
        }).bind(this))
    }

    belt["isSameSpan"] = function (a, b)
    {
        return _k_.eql(a, b)
    }

    belt["isSameRange"] = function (a, b)
    {
        return _k_.eql(a, b)
    }

    belt["isPosInsideSpan"] = function (pos, span)
    {
        if (this.isPosBeforeSpan(pos,span))
        {
            return false
        }
        if (this.isPosAfterSpan(pos,span))
        {
            return false
        }
        return true
    }

    belt["isPosBeforeSpan"] = function (pos, span)
    {
        return pos[1] < span[1] || (pos[1] === span[1] && pos[0] < span[0])
    }

    belt["isPosAfterSpan"] = function (pos, span)
    {
        return pos[1] > span[1] || (pos[1] === span[1] && pos[0] >= span[2])
    }

    belt["isPosBeforeOrInsideSpan"] = function (pos, span)
    {
        return this.isPosBeforeSpan(pos,span) || this.isPosInsideSpan(pos,span)
    }

    belt["startOfSpan"] = function (s)
    {
        return [s[0],s[1]]
    }

    belt["endOfSpan"] = function (s)
    {
        return [s[2],s[1]]
    }

    belt["nextSpanAfterPos"] = function (spans, pos)
    {
        var index, span

        if (_k_.empty(spans))
        {
            return
        }
        if (this.isPosAfterSpan(pos,spans.slice(-1)[0]))
        {
            pos = [0,0]
        }
        if (this.isPosBeforeSpan(pos,spans[0]))
        {
            return spans[0]
        }
        var list = _k_.list(spans)
        for (index = 0; index < list.length; index++)
        {
            span = list[index]
            if (this.isPosAfterSpan(pos,span))
            {
                if (index + 1 < spans.length && this.isPosBeforeOrInsideSpan(pos,spans[index + 1]))
                {
                    return spans[index + 1]
                }
            }
        }
    }

    belt["prevSpanBeforePos"] = function (spans, pos)
    {
        var index, span

        if (_k_.empty(spans))
        {
            return
        }
        if (this.isPosBeforeSpan(pos,spans[0]))
        {
            return spans.slice(-1)[0]
        }
        if (this.isPosInsideSpan(pos,spans[0]))
        {
            return spans.slice(-1)[0]
        }
        for (index = spans.length - 1; index >= 0; index--)
        {
            span = spans[index]
            if (this.isPosAfterSpan(pos,span))
            {
                return span
            }
        }
    }

    belt["normalizeSpans"] = function (spans)
    {
        if (_k_.empty(spans))
        {
            return []
        }
        spans = spans.map(function (a)
        {
            if (a[0] > a[2])
            {
                return [a[2],a[1],a[0]]
            }
            else
            {
                return a
            }
        })
        spans.sort(function (a, b)
        {
            if (a[1] === b[1])
            {
                return a[0] - b[0]
            }
            else
            {
                return a[1] - b[1]
            }
        })
        return spans = spans.filter(function (a)
        {
            return a[0] !== a[2]
        })
    }

    belt["rangesContainLine"] = function (rngs, lineIndex)
    {
        var rng

        var list = _k_.list(rngs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rng = list[_a_]
            if ((rng[1] <= lineIndex && lineIndex <= rng[3]))
            {
                return true
            }
        }
        return false
    }

    belt["rangesContainSpan"] = function (rngs, span)
    {
        return this.rangesContainRange(rngs,this.rangeForSpan(span))
    }

    belt["rangesContainRange"] = function (rngs, range)
    {
        var rng

        var list = _k_.list(rngs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rng = list[_a_]
            if (_k_.eql(rng, range))
            {
                return true
            }
        }
        return false
    }

    belt["normalizeRanges"] = function (rngs, keepEmpty)
    {
        if (_k_.empty(rngs) || !(_k_.isArr(rngs)))
        {
            return []
        }
        rngs = rngs.map(function (a)
        {
            if (a[1] > a[3])
            {
                return [a[2],a[3],a[0],a[1]]
            }
            else
            {
                return a
            }
        })
        rngs = rngs.map(function (a)
        {
            if (a[1] === a[3] && a[0] > a[2])
            {
                return [a[2],a[1],a[0],a[3]]
            }
            else
            {
                return a
            }
        })
        rngs.sort(function (a, b)
        {
            if (a[1] === b[1])
            {
                return a[0] - b[0]
            }
            else
            {
                return a[1] - b[1]
            }
        })
        return rngs.filter(function (a)
        {
            return a[1] !== a[3] || a[0] !== a[2] || (keepEmpty && a[0] === 0 && a[2] === 0)
        })
    }

    belt["startPositionsOfRanges"] = function (rngs)
    {
        return rngs.map((function (r)
        {
            return this.startOfRange(r)
        }).bind(this))
    }

    belt["endPositionsOfRanges"] = function (rngs)
    {
        return rngs.map((function (r)
        {
            return this.endOfRange(r)
        }).bind(this))
    }

    belt["removeTrailingEmptyRange"] = function (rngs)
    {
        if (this.isEmptyRange(rngs.slice(-1)[0]))
        {
            return rngs.slice(0, -1)
        }
        else
        {
            return rngs
        }
    }

    belt["rangesForLinesSplitAtPositions"] = function (lines, posl)
    {
        var end, idx, pos, rngs

        if (_k_.empty(posl))
        {
            return []
        }
        end = this.lineLength(lines.slice(-1)[0])
        if (posl[0][1] >= lines.length)
        {
            return [[0,0,end,lines.length - 1],[end,lines.length - 1,end,lines.length - 1]]
        }
        rngs = [[0,0,posl[0][0],posl[0][1]]]
        var list = _k_.list(posl)
        for (idx = 0; idx < list.length; idx++)
        {
            pos = list[idx]
            if (idx > 0)
            {
                rngs.push([posl[idx - 1][0],posl[idx - 1][1],pos[0],pos[1]])
            }
        }
        rngs.push([pos[0],pos[1],end,lines.length - 1])
        return rngs
    }

    belt["rangeInRangesContainingPos"] = function (rngs, pos)
    {
        var rng

        var list = _k_.list(rngs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rng = list[_a_]
            if (this.rangeContainsPos(rng,pos))
            {
                return rng
            }
        }
    }

    belt["rangeInRangesTouchingPos"] = function (rngs, pos)
    {
        var rng

        var list = _k_.list(rngs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rng = list[_a_]
            if (this.rangeTouchesPos(rng,pos))
            {
                return rng
            }
        }
    }

    belt["lineRangesWithoutIndices"] = function (lineRanges, indices)
    {
        var i, next, r

        var list = _k_.list(indices)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            i = list[_a_]
            next = []
            var list1 = _k_.list(lineRanges)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                r = list1[_b_]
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
            lineRanges = next
        }
        return lineRanges
    }

    belt["lineIndicesForRangesOrPositions"] = function (rngs, posl)
    {
        var indices

        indices = this.lineIndicesForRanges(rngs)
        if (_k_.empty(indices))
        {
            indices = this.lineIndicesForPositions(posl)
        }
        return indices
    }

    belt["lineIndicesForRangesAndPositions"] = function (rngs, posl)
    {
        var indices

        indices = kxk.util.uniq(this.lineIndicesForRanges(rngs).concat(this.lineIndicesForPositions(posl)))
        indices.sort()
        return indices
    }

    belt["lineIndicesForSpans"] = function (spans)
    {
        return kxk.util.uniq(spans.map(function (s)
        {
            return s[1]
        }))
    }

    belt["frontmostSpans"] = function (spans)
    {
        var fms, span

        fms = {}
        var list = _k_.list(spans)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            span = list[_a_]
            if (!fms[span[1]])
            {
                fms[span[1]] = span
            }
        }
        return Object.values(fms)
    }

    belt["lineIndicesForRange"] = function (rng)
    {
        var indices, li

        indices = []
        for (li = rng[1]; li <= rng[3]; li++)
        {
            if (li !== rng[3] || rng[2] > 0)
            {
                indices.push(li)
            }
        }
        return indices
    }

    belt["lineIndicesForRanges"] = function (rngs)
    {
        var indices, rng

        indices = []
        var list = _k_.list(rngs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rng = list[_a_]
            indices = indices.concat(this.lineIndicesForRange(rng))
        }
        return indices
    }

    belt["blockRangesForRangesAndPositions"] = function (lines, rngs, posl)
    {
        var block, blocks, ii, index, indices

        blocks = []
        indices = this.lineIndicesForRangesAndPositions(rngs,posl)
        if (_k_.empty(indices))
        {
            return blocks
        }
        block = [0,indices[0],-1,-1]
        var list = _k_.list(indices)
        for (ii = 0; ii < list.length; ii++)
        {
            index = list[ii]
            block[3] = index
            if (indices[ii + 1] === index + 1)
            {
                continue
            }
            block[2] = lines[index].length
            blocks.push(block)
            block = [0,indices[ii + 1],-1,-1]
        }
        return blocks
    }

    belt["mergeLineSelections"] = function (lines, rngs, keepEmpty)
    {
        var i, mrgd, s, tail

        if (_k_.empty(rngs) || !(_k_.isArr(rngs)))
        {
            return []
        }
        rngs = this.normalizeRanges(rngs,keepEmpty)
        mrgd = []
        var list = _k_.list(rngs)
        for (i = 0; i < list.length; i++)
        {
            s = list[i]
            if (_k_.empty(mrgd) || s[1] > tail[3] + 1 || s[1] === tail[3] && s[0] > tail[2] || s[1] === tail[3] + 1 && (s[0] > 0 || tail[2] < lines[tail[3]].length))
            {
                mrgd.push(s)
                tail = s
            }
            else if (s[3] > tail[3] || s[3] === tail[3] && s[2] > tail[2])
            {
                tail[2] = s[2]
                tail[3] = s[3]
            }
        }
        return mrgd
    }

    belt["mergeLineRanges"] = function (lineRanges)
    {
        var merged, r, sorted

        sorted = lineRanges.filter(function (r)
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
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            r = list[_a_]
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
    }

    return belt
})()

var list = [text,cell,edit,misc,pair,salt,ex,fill,sue,diff]
for (var _a_ = 0; _a_ < list.length; _a_++)
{
    mod = list[_a_]
    for (key in mod)
    {
        val = mod[key]
        belt[key] = val
    }
}
export default belt;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYmVsdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC90b29sL2JlbHQua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBTTs7T0FDYixXQUFBO09BQUssV0FBQTtPQUFLLFdBQUE7T0FBSyxXQUFBO09BQUssV0FBQTtPQUFLLFdBQUE7T0FBSyxTQUFBO09BQUcsV0FBQTtPQUFLLFVBQUE7T0FBSSxXQUFBOzs7QUFFL0MsUUFBRDs7Ozs7SUFjSSxNQUFDLGtCQUFLOzs7O1FBRUY7YUFDSSxJQUFLLE9BQUksT0FBTyxHQUFHOztZQUFTLElBQUksS0FBSzs7NEJBQzVCOzs7WUFBVDtpQ0FDVztpQkFBTDs7Z0JBQUY7Z0JBQ0EsSUFBSSxNQUFNOzs7ZUFDbEI7OztJQUdKLE1BQUMsa0JBQUssR0FBRTs7aUJBQVcsVUFBTCxnQkFBbUIsTUFBSyxLQUFLLEVBQUU7OztJQUU3QyxNQUFDLHNCQUFTLEdBQUU7O2VBQUssRUFBRSxPQUFNLEVBQUUsTUFBTyxFQUFFLE9BQU0sRUFBRTs7O0lBRTVDLE1BQUMsaUNBQW9CLE1BQUs7O3NCQUVSOzs7O1FBRWQsT0FBTyxLQUFLLGNBQUs7OzRCQUFXLEVBQUUsRUFBRSxjQUFVLEVBQUUsS0FBSyxFQUFFOztRQUNuRCxPQUFPLEtBQUMsY0FBYztlQUN0QixPQUFPLEtBQUMseUJBQXlCOzs7SUFFckMsTUFBQywrQkFBa0IsU0FBUTs7OztzQkFFVDs7OztRQUVkLEtBQUssUUFBUSxjQUFLOzs7O1lBQ2QsYUFBUyxFQUFFLEVBQUUsY0FBVSxFQUFFLEtBQUssRUFBRTtnQkFDWixFQUFFLFNBQVMsTUFBTyxFQUFFLE9BQU0sS0FBSyxFQUFFLE9BQU07O2dCQUEzRCxFQUFFLEtBQUssRUFBRSxHQUFHLEVBQUU7O21CQUNkOztRQUVKLEdBQUcsZUFBTSxHQUFFOzs7O29CQUFPLEVBQUUsS0FBSyxFQUFFLFFBQVEsRUFBRSxLQUFLLEVBQUUsbUJBQVMsRUFBRSx3QkFBSyxpQkFBTSxFQUFFLHdCQUFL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
