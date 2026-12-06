var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isArr: function (o) {return Array.isArray(o)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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

var list = [text,cell,edit,misc,pair,salt,ex,fill,sue]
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYmVsdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC90b29sL2JlbHQua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBTTs7T0FDYixXQUFBO09BQUssV0FBQTtPQUFLLFdBQUE7T0FBSyxXQUFBO09BQUssV0FBQTtPQUFLLFdBQUE7T0FBSyxTQUFBO09BQUcsV0FBQTtPQUFLLFVBQUE7OztBQUUzQyxRQUFEOzs7OztJQWNJLE1BQUMsa0JBQUs7Ozs7UUFFRjthQUNJLElBQUssT0FBSSxPQUFPLEdBQUc7O1lBQVMsSUFBSSxLQUFLOzs0QkFDNUI7OztZQUFUO2lDQUNXO2lCQUFMOztnQkFBRjtnQkFDQSxJQUFJLE1BQU07OztlQUNsQjs7O0lBR0osTUFBQyxrQkFBSyxHQUFFOztpQkFBVyxVQUFMLGdCQUFtQixNQUFLLEtBQUssRUFBRTs7O0lBRTdDLE1BQUMsc0JBQVMsR0FBRTs7ZUFBSyxFQUFFLE9BQU0sRUFBRSxNQUFPLEVBQUUsT0FBTSxFQUFFOzs7SUFFNUMsTUFBQyxpQ0FBb0IsTUFBSzs7c0JBRVI7Ozs7UUFFZCxPQUFPLEtBQUssY0FBSzs7NEJBQVcsRUFBRSxFQUFFLGNBQVUsRUFBRSxLQUFLLEVBQUU7O1FBQ25ELE9BQU8sS0FBQyxjQUFjO2VBQ3RCLE9BQU8sS0FBQyx5QkFBeUI7OztJQUVyQyxNQUFDLCtCQUFrQixTQUFROzs7O3NCQUVUOzs7O1FBRWQsS0FBSyxRQUFRLGNBQUs7Ozs7WUFDZCxhQUFTLEVBQUUsRUFBRSxjQUFVLEVBQUUsS0FBSyxFQUFFO2dCQUNaLEVBQUUsU0FBUyxNQUFPLEVBQUUsT0FBTSxLQUFLLEVBQUUsT0FBTTs7Z0JBQTNELEVBQUUsS0FBSyxFQUFFLEdBQUcsRUFBRTs7bUJBQ2Q7O1FBRUosR0FBRyxlQUFNLEdBQUU7Ozs7b0JBQU8sRUFBRSxLQUFLLEVBQUUsUUFBUSxFQUFFLEtBQUssRUFBRSxtQkFBUyxFQUFFLHdCQUFLLGlCQUFNLEVBQUUsd0JBQUssb0JBQVMsRUFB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
