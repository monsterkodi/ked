var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, last: function (o) {return o != null ? o.length ? o[o.length-1] : undefined : o}}

var brckts, clos, opns, pair

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let pepe = kxk.pepe

import belt from "./belt.js"

brckts = new Set(['(',')','[',']','{','}'])
opns = new Set(['(','[','{'])
clos = new Set([')',']','}'])

pair = (function ()
{
    function pair ()
    {}

    pair["uniqSpans"] = function (spans)
    {
        var seen

        seen = new Set
        return spans.filter(function (s)
        {
            var key

            key = s.join(' ')
            if (seen.has(key))
            {
                return false
            }
            seen.add(key)
            return true
        })
    }

    pair["isUnbalancedPosition"] = function (lines, pos, char)
    {
        var p, revs, start

        revs = {']':'[','}':'{',')':'(','"':'"',"'":"'"}
        p = pepe(kseg.str(lines[pos[1]]))
        start = (p.unbalanced != null ? p.unbalanced.slice(1).map(function (s)
        {
            return s.start
        }) : undefined)
        return !_k_.empty(start) && _k_.in(revs[char],start)
    }

    pair["isRangeInString"] = function (lines, rng)
    {
        return (this.rangeOfStringSurroundingRange(lines,rng) != null)
    }

    pair["rangeOfStringSurroundingRange"] = function (lines, rng)
    {
        var ir

        if (ir = this.rangeOfInnerStringSurroundingRange(lines,rng))
        {
            return this.rangeGrownBy(ir,1)
        }
    }

    pair["rangeOfInnerStringSurroundingRange"] = function (lines, rng)
    {
        var r, rgs

        if (this.isInvalidLineIndex(lines,rng[1]))
        {
            return
        }
        rgs = this.rangesOfStringsInText(lines[rng[1]],rng[1])
        rgs = this.rangesShrunkenBy(rgs,1)
        var list = _k_.list(rgs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            r = list[_a_]
            if (this.rangeContainsRange(r,rng))
            {
                return r
            }
        }
    }

    pair["rangesOfStringsInText"] = function (text, li = 0)
    {
        var c, cc, i, rngs, ss

        rngs = []
        ss = -1
        cc = null
        for (i = 0; i < text.length; i++)
        {
            c = text[i]
            if (!cc && _k_.in(c,"'\""))
            {
                cc = c
                ss = i
            }
            else if (c === cc)
            {
                if ((text[i - 1] !== '\\') || (i > 2 && text[i - 2] === '\\'))
                {
                    rngs.push([ss,li,i + 1,li])
                    cc = null
                    ss = -1
                }
            }
        }
        return rngs
    }

    pair["positionsAndRangesOutsideStrings"] = function (lines, rngs, posl)
    {
        var found, pos, rng

        found = []
        var list = _k_.list(rngs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rng = list[_a_]
            if (!belt.isRangeInString(lines,rng))
            {
                found.push(rng)
            }
        }
        var list1 = _k_.list(posl)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            pos = list1[_b_]
            if (!belt.isRangeInString(lines,belt.rangeForPos(pos)))
            {
                found.push(pos)
            }
        }
        return found
    }

    pair["codeunitIndexForSegi"] = function (line, segi)
    {
        return kseg.str(line.slice(0, typeof segi === 'number' ? segi : -1)).length
    }

    pair["segiForCodeunitIndex"] = function (line, cu)
    {
        var g, i, n

        n = 0
        var list = _k_.list(line)
        for (i = 0; i < list.length; i++)
        {
            g = list[i]
            if (n >= cu)
            {
                return i
            }
            n += g.length
        }
        return line.length
    }

    pair["pairsAtPositions"] = function (lines, posl)
    {
        var byLine, cu, found, li, pair, pairs, pos

        byLine = {}
        found = []
        var list = _k_.list(posl)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            pos = list[_a_]
            if (this.isInvalidLineIndex(lines,pos[1]))
            {
                continue
            }
            li = pos[1]
            pairs = byLine[li]
            if (!pairs)
            {
                pairs = byLine[li] = pepe.pairs(kseg.str(lines[li]))
            }
            cu = this.codeunitIndexForSegi(lines[li],pos[0])
            var list1 = _k_.list(pairs)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                pair = list1[_b_]
                if (pair.rng[0] <= cu && pair.rng[1] >= cu)
                {
                    found.push([li,pair])
                }
            }
        }
        return found
    }

    pair["rangesOfNestedPairsAtPositions"] = function (lines, posl)
    {
        var f, li, line, pair, rngs

        rngs = []
        var list = _k_.list(this.pairsAtPositions(lines,posl))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            f = list[_a_]
            li = f[0]
            pair = f[1]
            line = lines[li]
            rngs.push([this.segiForCodeunitIndex(line,pair.rng[0]),li,this.segiForCodeunitIndex(line,pair.rng[1]),li])
        }
        return rngs
    }

    pair["spansOfNestedPairsAtPositions"] = function (lines, posl)
    {
        var brackets, c0, c1, close, f, li, line, open, pair, spans, strings

        spans = []
        brackets = []
        strings = []
        var list = _k_.list(this.pairsAtPositions(lines,posl))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            f = list[_a_]
            li = f[0]
            pair = f[1]
            line = lines[li]
            c0 = this.segiForCodeunitIndex(line,pair.rng[0])
            c1 = this.segiForCodeunitIndex(line,pair.rng[1])
            open = [c0,li,c0 + pair.start.length]
            close = [c1,li,c1 + pair.end.length]
            spans.push(open)
            spans.push(close)
            if (_k_.in(pair.start,'"\''))
            {
                strings.push(open)
                strings.push(close)
            }
            else
            {
                brackets.push(open)
                brackets.push(close)
            }
        }
        return [this.uniqSpans(spans),this.uniqSpans(brackets),this.uniqSpans(strings)]
    }

    pair["rangesOfPairsSurroundingPositions"] = function (lines, pairs, posl)
    {
        var pair, pos, rngs

        rngs = []
        var list = _k_.list(posl)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            pos = list[_a_]
            var list1 = _k_.list(pairs)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                pair = list1[_b_]
                if (this.chunkBeforePos(lines,pos).endsWith(pair[0]) && this.chunkAfterPos(lines,pos).startsWith(pair[1]))
                {
                    rngs.push([pos[0] - pair[0].length,pos[1],pos[0] + pair[1].length,pos[1]])
                }
            }
        }
        return rngs
    }

    pair["stringDelimiterSpansForPositions"] = function (lines, posl)
    {
        var pos, spans, srng

        spans = []
        var list = _k_.list(posl)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            pos = list[_a_]
            if (srng = this.rangeOfStringSurroundingRange(lines,[pos[0],pos[1],pos[0],pos[1]]))
            {
                spans.push([srng[0],srng[1],srng[0] + 1])
                spans.push([srng[2] - 1,srng[3],srng[2]])
            }
            else if (_k_.in(lines[pos[1]][pos[0]],"\"'"))
            {
                if (srng = this.rangeOfStringSurroundingRange(lines,[pos[0] + 1,pos[1],pos[0] + 1,pos[1]]))
                {
                    spans.push([srng[0],srng[1],srng[0] + 1])
                    spans.push([srng[2] - 1,srng[3],srng[2]])
                }
            }
        }
        return this.uniqSpans(spans)
    }

    pair["bracketIndex"] = function (lines)
    {
        var c, idx, l, line, s

        idx = []
        var list = _k_.list(lines)
        for (l = 0; l < list.length; l++)
        {
            line = list[l]
            var list1 = _k_.list(line)
            for (s = 0; s < list1.length; s++)
            {
                c = list1[s]
                if (brckts.has(c))
                {
                    idx.push([l,s,c])
                }
            }
        }
        return idx
    }

    pair["indexOfBracketAtOrAfter"] = function (idx, l, s)
    {
        var e, hi, lo, mid

        lo = 0
        hi = idx.length
        while (lo < hi)
        {
            mid = (lo + hi) >> 1
            e = idx[mid]
            if (e[0] > l || (e[0] === l && e[1] >= s))
            {
                hi = mid
            }
            else
            {
                lo = mid + 1
            }
        }
        return lo
    }

    pair["openCloseSpansForPositions"] = function (lines, posl)
    {
        var idx, pos, spans, sps

        idx = this.bracketIndex(lines)
        spans = []
        var list = _k_.list(posl)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            pos = list[_a_]
            if (sps = this.openCloseSpansForPosition(lines,idx,pos))
            {
                spans = spans.concat(sps)
            }
        }
        return this.uniqSpans(spans)
    }

    pair["openCloseSpansForPosition"] = function (lines, idx, pos, kind)
    {
        var ai, cc, cline, e, firstClose, firstCloseIndex, firstCloseLine, isClose, isOpen, j, lastOpen, lastOpenIndex, lastOpenLine, line, next, oc, oline, open, openEncounters, prev, revs, si, stack

        open = {'[':']','{':'}','(':')'}
        revs = {']':'[','}':'{',')':'('}
        isOpen = function (c)
        {
            return opns.has(c) && (!kind || c === kind)
        }
        isClose = function (c)
        {
            return clos.has(c) && (!kind || c === open[kind])
        }
        if (this.isInvalidLineIndex(lines,pos[1]))
        {
            return
        }
        line = lines[pos[1]]
        si = _k_.min(pos[0],line.length)
        stack = []
        openEncounters = ''
        lastOpen = undefined
        lastOpenLine = pos[1]
        lastOpenIndex = -1
        if (isOpen(line[si]))
        {
            lastOpen = line[si]
            lastOpenLine = pos[1]
            lastOpenIndex = si
            j = -1
        }
        else
        {
            j = this.indexOfBracketAtOrAfter(idx,pos[1],si)
            j -= 1
            while (j >= 0)
            {
                e = idx[j]
                prev = e[2]
                if (isOpen(prev))
                {
                    if (stack.length)
                    {
                        if (open[prev] === _k_.last(stack))
                        {
                            openEncounters += prev
                            stack.pop()
                            j -= 1
                            continue
                        }
                        else
                        {
                            return
                        }
                    }
                    lastOpen = prev
                    lastOpenLine = e[0]
                    lastOpenIndex = e[1]
                    break
                }
                else if (isClose(prev))
                {
                    stack.push(prev)
                }
                j -= 1
            }
        }
        firstClose = undefined
        firstCloseLine = pos[1]
        firstCloseIndex = -1
        stack = []
        ai = si
        if (isOpen(line[si]))
        {
            ai = si + 1
        }
        j = this.indexOfBracketAtOrAfter(idx,pos[1],ai)
        while (j < idx.length)
        {
            e = idx[j]
            next = e[2]
            if (isClose(next))
            {
                if (stack.length)
                {
                    if (open[_k_.last(stack)] === next)
                    {
                        stack.pop()
                    }
                    else
                    {
                        return
                    }
                }
                else
                {
                    firstClose = next
                    firstCloseLine = e[0]
                    firstCloseIndex = e[1]
                    break
                }
            }
            else if (isOpen(next))
            {
                stack.push(next)
            }
            j += 1
        }
        if (!(lastOpen != null) || !(firstClose != null))
        {
            if (si - 1 >= 0 && isClose(line[si - 1]) && _k_.in(revs[line[si - 1]],openEncounters))
            {
                return this.openCloseSpansForPosition(lines,idx,[si - 1,pos[1]],kind)
            }
            return
        }
        if (open[lastOpen] === firstClose)
        {
            oline = lines[lastOpenLine]
            cline = lines[firstCloseLine]
            oc = lastOpenIndex
            cc = firstCloseIndex
            return [[oc,lastOpenLine,oc + 1],[cc,firstCloseLine,cc + 1]]
        }
    }

    pair["pairSpansAtPosition"] = function (lines, pos, kind)
    {
        var c0, c1, chosen, f, idx, li, line, pair

        chosen = null
        var list = _k_.list(this.pairsAtPositions(lines,[pos]))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            f = list[_a_]
            if (f[1].start === kind)
            {
                chosen = f
            }
        }
        if (chosen)
        {
            ;[li,pair] = chosen
            line = lines[li]
            c0 = this.segiForCodeunitIndex(line,pair.rng[0])
            c1 = this.segiForCodeunitIndex(line,pair.rng[1])
            return [[c0,li,c0 + 1],[c1,li,c1 + 1]]
        }
        if (this.isRangeInString(lines,[pos[0],pos[1],pos[0] + 1,pos[1]]))
        {
            return
        }
        idx = this.bracketIndex(lines)
        return this.openCloseSpansForPosition(lines,idx,pos,kind)
    }

    return pair
})()

export default pair;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicGFpci5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC90b29sL3BhaXIua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBTTtJQUFLOztPQUNMLFdBQUE7O0FBRW5CLGFBQWEsS0FBSyxJQUFJLElBQUksSUFBSSxJQUFJLElBQUk7QUFDdEMsV0FBYSxLQUFLLElBQUksSUFBSTtBQUMxQixXQUFhLEtBQUssSUFBSSxJQUFJOztBQUV6QixRQUFEOzs7OztJQUVJLE1BQUMsd0JBQVc7Ozs7UUFFUixXQUFXO2VBQ1gsTUFBTSxpQkFBUTs7OztZQUNWLE1BQU0sRUFBRSxLQUFLO2dCQUNGLEtBQUssSUFBSTs7dUJBQWxCOztZQUNGLEtBQUssSUFBSTttQkFDVDs7OztJQUVSLE1BQUMsbUNBQXNCLE9BQU0sS0FBSTs7OztRQUU3QixRQUNJLElBQUssSUFDTCxJQUFLLElBQ0wsSUFBSyxJQUNMLElBQUssSUFDTCxJQUFLO1FBRVQsSUFBSSxLQUFLLEtBQUssSUFBSSxNQUFNLElBQUk7UUFDNUIsU0FBUSxFQUFFLHFCQUFGLEVBQUUsaUJBQVksR0FBSyxjQUFLOzttQkFBTSxFQUFFOzswQkFDbEMsaUJBQVUsS0FBSyxNQUFTOzs7SUFFbEMsTUFBQyw4QkFBaUIsT0FBTTs7Z0JBQU8sS0FBQyw4QkFBOEIsTUFBTTs7O0lBRXBFLE1BQUMsNENBQStCLE9BQU07Ozs7WUFFL0IsS0FBSyxLQUFDLG1DQUFtQyxNQUFNOzttQkFDOUMsS0FBQyxhQUFhLEdBQUc7Ozs7SUFFekIsTUFBQyxpREFBb0MsT0FBTTs7OztZQUVsQyxLQUFDLG1CQUFtQixNQUFNLElBQUk7Ozs7UUFFbkMsTUFBTSxLQUFDLHNCQUFzQixNQUFNLElBQUksSUFBSSxJQUFJO1FBQy9DLE1BQU0sS0FBQyxpQkFBaUIsSUFBSTs0QkFDbkI7OztZQUFMO2dCQUNPLEtBQUMsbUJBQW1CLEVBQUU7O3VCQUEzQjs7Ozs7SUFFVixNQUFDLG9DQUF1QixNQUFLLEtBQUc7Ozs7UUFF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
//# sourceURL=../../../../kode/ked/edit/tool/pair.kode
