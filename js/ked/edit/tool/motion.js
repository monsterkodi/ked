var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var motion

import belt from "./belt.js"


motion = (function ()
{
    function motion ()
    {}

    motion["isLinewise"] = function (spec)
    {
        return _k_.in(spec.kind,['line','lineDown','lineUp','lineFirst','lineFirstDown','lineFirstUp','windowTop','windowMiddle','windowBottom'])
    }

    motion["mergeRanges"] = function (rngs)
    {
        var merged, overlaps, rng, sameLine, tail, touches

        if (_k_.empty(rngs))
        {
            return []
        }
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
        merged = []
        var list = _k_.list(rngs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rng = list[_a_]
            if (_k_.empty(merged))
            {
                merged.push(rng)
                continue
            }
            tail = merged.slice(-1)[0]
            sameLine = rng[1] === tail[3]
            overlaps = rng[1] < tail[3] || (sameLine && rng[0] < tail[2])
            touches = sameLine && rng[0] === tail[2]
            if (overlaps || touches)
            {
                if (rng[3] > tail[3] || (rng[3] === tail[3] && rng[2] > tail[2]))
                {
                    tail[2] = rng[2]
                    tail[3] = rng[3]
                }
            }
            else
            {
                merged.push(rng)
            }
        }
        return merged
    }

    motion["range"] = function (lines, pos, spec)
    {
        var count, x, y, _73_34_

        if (_k_.empty(lines))
        {
            return
        }
        ;[x,y] = pos
        y = _k_.clamp(0,lines.length - 1,y)
        x = _k_.clamp(0,lines[y].length,x)
        count = _k_.max(1,(((_73_34_=spec.count) != null ? _73_34_ : 1)))
        switch (spec.kind)
        {
            case 'char':
                return this.rangeForChars(lines,x,y,count)

            case 'charBack':
                return this.rangeForCharsBack(lines,x,y,count)

            case 'word':
                return this.rangeForWord(lines,x,y,count,false,spec.cursors)

            case 'wend':
                return this.rangeForWordEnd(lines,x,y,count)

            case 'drow':
                return this.rangeForWordBack(lines,x,y,count)

            case 'WORD':
                return this.rangeForWord(lines,x,y,count,true,spec.cursors)

            case 'WEND':
                return this.rangeForWordEnd(lines,x,y,count,true)

            case 'DROW':
                return this.rangeForWordBack(lines,x,y,count,true)

            case 'charFind':
                return this.rangeForCharFind(lines,x,y,spec)

            case 'sentence':
                return this.rangeForSentence(lines,x,y,count)

            case 'sentenceBack':
                return this.rangeForSentenceBack(lines,x,y,count)

            case 'paragraph':
                return this.rangeForParagraph(lines,x,y,count)

            case 'paragraphBack':
                return this.rangeForParagraphBack(lines,x,y,count)

            case 'lineFirstDown':
                return this.rangeForLineFirstDown(lines,y,count)

            case 'lineFirstUp':
                return this.rangeForLineFirstUp(lines,y,count)

            case 'lineFirst':
                return this.rangeForLineFirst(lines,y,count)

            case 'bol':
                return this.rangeForBol(lines,x,y)

            case 'eol':
                return this.rangeForEol(lines,x,y)

            case 'line':
                return this.rangeForLines(lines,y,y + count - 1)

            case 'lineDown':
                return this.rangeForLines(lines,y,y + count)

            case 'lineUp':
                return this.rangeForLines(lines,y - count,y)

            case 'textObject':
                return this.rangeForTextObject(lines,x,y,spec)

        }

    }

    motion["rangeForChars"] = function (lines, x, y, count)
    {
        var len

        len = lines[y].length
        x = _k_.min(x,len)
        return [x,y,_k_.min(x + count,len),y]
    }

    motion["rangeForCharsBack"] = function (lines, x, y, count)
    {
        x = _k_.min(x,lines[y].length)
        return [_k_.max(0,x - count),y,x,y]
    }

    motion["rangeForBol"] = function (lines, x, y)
    {
        return [0,y,_k_.min(x,lines[y].length),y]
    }

    motion["rangeForEol"] = function (lines, x, y)
    {
        var len

        len = lines[y].length
        return [_k_.min(x,len),y,len,y]
    }

    motion["rangeForLines"] = function (lines, startLine, endLine)
    {
        startLine = _k_.clamp(0,lines.length - 1,startLine)
        endLine = _k_.clamp(0,lines.length - 1,endLine)
        return [0,startLine,lines[endLine].length,endLine]
    }

    motion["rangeForLineFirstDown"] = function (lines, y, count)
    {
        return this.rangeForLines(lines,y,y + count)
    }

    motion["rangeForLineFirstUp"] = function (lines, y, count)
    {
        return this.rangeForLines(lines,y - count,y)
    }

    motion["rangeForLineFirst"] = function (lines, y, count)
    {
        return this.rangeForLines(lines,y,y + count - 1)
    }

    motion["eofPosition"] = function (lines)
    {
        return [lines[lines.length - 1].length,lines.length - 1]
    }

    motion["isSpaceSeg"] = function (seg)
    {
        return /\s+/.test(seg)
    }

    motion["firstNonBlankIndex"] = function (segs)
    {
        var i

        i = 0
        while (i < segs.length && this.isSpaceSeg(segs[i]))
        {
            i += 1
        }
        return i
    }

    motion["sentenceClosers"] = [')',']','"',"'"]
    motion["isSentenceEnd"] = function (segs, i)
    {
        var j

        if (!(_k_.in(segs[i],['.','!','?'])))
        {
            return false
        }
        j = i + 1
        while (j < segs.length && _k_.in(segs[j],this.sentenceClosers))
        {
            j += 1
        }
        if (j >= segs.length)
        {
            return true
        }
        return this.isSpaceSeg(segs[j])
    }

    motion["uniqueStarts"] = function (starts)
    {
        var pos, uniq

        starts.sort(function (a, b)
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
        uniq = []
        var list = _k_.list(starts)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            pos = list[_a_]
            if (uniq.length && pos[0] === uniq.slice(-1)[0][0] && pos[1] === uniq.slice(-1)[0][1])
            {
                continue
            }
            uniq.push(pos)
        }
        return uniq
    }

    motion["sentenceStarts"] = function (lines)
    {
        var i, j, next, segs, starts, y

        starts = []
        var list = _k_.list(lines)
        for (y = 0; y < list.length; y++)
        {
            segs = list[y]
            if (_k_.empty(segs))
            {
                starts.push([0,y])
                continue
            }
            if (y === 0)
            {
                starts.push([0,0])
            }
            else if (_k_.empty(lines[y - 1]))
            {
                starts.push([this.firstNonBlankIndex(segs),y])
            }
            for (i = 0; i < segs.length; i++)
            {
                if (!this.isSentenceEnd(segs,i))
                {
                    continue
                }
                j = i + 1
                while (j < segs.length && _k_.in(segs[j],this.sentenceClosers))
                {
                    j += 1
                }
                if (j < segs.length)
                {
                    while (j < segs.length && this.isSpaceSeg(segs[j]))
                    {
                        j += 1
                    }
                    if (j < segs.length)
                    {
                        starts.push([j,y])
                        continue
                    }
                }
                if (y + 1 < lines.length)
                {
                    next = lines[y + 1]
                    if (_k_.empty(next))
                    {
                        starts.push([0,y + 1])
                    }
                    else
                    {
                        starts.push([this.firstNonBlankIndex(next),y + 1])
                    }
                }
            }
        }
        return this.uniqueStarts(starts)
    }

    motion["startAfter"] = function (starts, pos)
    {
        var i, start

        var list = _k_.list(starts)
        for (i = 0; i < list.length; i++)
        {
            start = list[i]
            if (start[1] > pos[1] || (start[1] === pos[1] && start[0] > pos[0]))
            {
                return i
            }
        }
        return -1
    }

    motion["startBefore"] = function (starts, pos)
    {
        var i, idx, start

        idx = -1
        var list = _k_.list(starts)
        for (i = 0; i < list.length; i++)
        {
            start = list[i]
            if (start[1] > pos[1] || (start[1] === pos[1] && start[0] >= pos[0]))
            {
                break
            }
            idx = i
        }
        return idx
    }

    motion["sentencePositionAfter"] = function (lines, pos, count)
    {
        var idx, starts

        starts = this.sentenceStarts(lines)
        idx = this.startAfter(starts,pos)
        if (idx < 0)
        {
            return this.eofPosition(lines)
        }
        return starts[_k_.min(starts.length - 1,idx + count - 1)]
    }

    motion["sentencePositionBefore"] = function (lines, pos, count)
    {
        var idx, starts

        starts = this.sentenceStarts(lines)
        idx = this.startBefore(starts,pos)
        if (idx < 0)
        {
            return [0,0]
        }
        return starts[_k_.max(0,idx - count + 1)]
    }

    motion["rangeForSentence"] = function (lines, x, y, count)
    {
        var target

        target = this.sentencePositionAfter(lines,[x,y],count)
        return [x,y,target[0],target[1]]
    }

    motion["rangeForSentenceBack"] = function (lines, x, y, count)
    {
        var target

        target = this.sentencePositionBefore(lines,[x,y],count)
        return [target[0],target[1],x,y]
    }

    motion["paragraphEndAfter"] = function (lines, y)
    {
        var yy, z

        if (_k_.empty(lines[y]))
        {
            yy = y + 1
            while (yy < lines.length && _k_.empty(lines[yy]))
            {
                yy += 1
            }
            if (yy >= lines.length)
            {
                return this.eofPosition(lines)
            }
            for (z = yy; z < lines.length; z++)
            {
                if (_k_.empty(lines[z]))
                {
                    return [0,z]
                }
            }
            return this.eofPosition(lines)
        }
        for (z = (y + 1); z < lines.length; z++)
        {
            if (_k_.empty(lines[z]))
            {
                return [0,z]
            }
        }
        return this.eofPosition(lines)
    }

    motion["paragraphPositionAfter"] = function (lines, pos, count)
    {
        var n, p, x, y

        ;[x,y] = pos
        for (n = 0; n < count; n++)
        {
            p = this.paragraphEndAfter(lines,y)
            x = p[0]
            y = p[1]
        }
        return [x,y]
    }

    motion["paragraphStartBefore"] = function (lines, y)
    {
        var yy, z

        if (_k_.empty(lines[y]))
        {
            yy = y - 1
            while (yy >= 0 && _k_.empty(lines[yy]))
            {
                yy -= 1
            }
            if (yy < 0)
            {
                return [0,0]
            }
            z = yy
            while (z > 0 && !_k_.empty(lines[z - 1]))
            {
                z -= 1
            }
            return [0,z]
        }
        z = y - 1
        while (z >= 0 && !_k_.empty(lines[z]))
        {
            z -= 1
        }
        if (z < 0)
        {
            return [0,0]
        }
        return [0,z]
    }

    motion["paragraphPositionBefore"] = function (lines, pos, count)
    {
        var n, p, x, y

        ;[x,y] = pos
        for (n = 0; n < count; n++)
        {
            p = this.paragraphStartBefore(lines,y)
            x = p[0]
            y = p[1]
        }
        return [x,y]
    }

    motion["rangeForParagraph"] = function (lines, x, y, count)
    {
        var target

        target = this.paragraphPositionAfter(lines,[x,y],count)
        if (x > 0 && target[1] > 0 && _k_.empty(lines[target[1]]))
        {
            return [x,y,lines[target[1] - 1].length,target[1] - 1]
        }
        return [x,y,target[0],target[1]]
    }

    motion["rangeForParagraphBack"] = function (lines, x, y, count)
    {
        var target

        target = this.paragraphPositionBefore(lines,[x,y],count)
        return [target[0],target[1],x,y]
    }

    motion["rangeForWord"] = function (lines, x, y, count, big, cursors)
    {
        var eol, n, pos

        pos = [x,y]
        for (n = 0; n < count; n++)
        {
            eol = cursors > 1
            pos = this.wordStartAfter(lines,pos,eol,big)
        }
        return [x,y,pos[0],pos[1]]
    }

    motion["rangeForWordEnd"] = function (lines, x, y, count, big = false)
    {
        var n, pos

        pos = [x,y]
        for (n = 0; n < count; n++)
        {
            pos = this.wordEndAfter(lines,pos,big)
        }
        return [x,y,pos[0],pos[1]]
    }

    motion["rangeForWordBack"] = function (lines, x, y, count, big = false)
    {
        var n, pos

        pos = [x,y]
        for (n = 0; n < count; n++)
        {
            pos = this.wordStartBefore(lines,pos,big)
        }
        return [pos[0],pos[1],x,y]
    }

    motion["charFindMatches"] = function (lines, target)
    {
        var i, matches, seg, segs, y

        matches = []
        var list = _k_.list(lines)
        for (y = 0; y < list.length; y++)
        {
            segs = list[y]
            var list1 = _k_.list(segs)
            for (i = 0; i < list1.length; i++)
            {
                seg = list1[i]
                if (seg === target)
                {
                    matches.push([i,y])
                }
            }
        }
        return matches
    }

    motion["charFindLanding"] = function (lines, pos, till, forward)
    {
        var x, y

        ;[x,y] = pos
        if (!till)
        {
            return [x,y]
        }
        if (forward)
        {
            if (x <= 0)
            {
                return
            }
            return [x - 1,y]
        }
        else
        {
            return [x + 1,y]
        }
    }

    motion["charFindLandings"] = function (lines, target, till, forward)
    {
        var landings, m, p

        landings = []
        var list = _k_.list(this.charFindMatches(lines,target))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            m = list[_a_]
            p = this.charFindLanding(lines,m,till,forward)
            if (p)
            {
                landings.push(p)
            }
        }
        return landings
    }

    motion["charFindPosition"] = function (lines, pos, target, count, till, forward = true)
    {
        var found, m, p, x, y

        ;[x,y] = pos
        found = []
        var list = _k_.list(this.charFindMatches(lines,target))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            m = list[_a_]
            if (forward)
            {
                if (m[1] < y || (m[1] === y && m[0] <= x))
                {
                    continue
                }
            }
            else
            {
                if (m[1] > y || (m[1] === y && m[0] >= x))
                {
                    continue
                }
            }
            p = this.charFindLanding(lines,m,till,forward)
            if (p)
            {
                found.push(p)
            }
        }
        if (found.length < count)
        {
            return
        }
        if (forward)
        {
            return found[count - 1]
        }
        else
        {
            return found[found.length - count]
        }
    }

    motion["rangeForCharFind"] = function (lines, x, y, spec)
    {
        var count, forward, mi, pos, target, till, _388_36_

        target = spec.target
        count = _k_.max(1,(((_388_36_=spec.count) != null ? _388_36_ : 1)))
        till = spec.till
        forward = spec.forward !== false
        pos = this.charFindPosition(lines,[x,y],target,count,till,forward)
        if (pos === null)
        {
            return
        }
        mi = pos[0]
        if (forward && till)
        {
            mi += 1
        }
        if (!forward && till)
        {
            mi -= 1
        }
        if (forward)
        {
            if (till)
            {
                return [x,y,mi,pos[1]]
            }
            else
            {
                return [x,y,mi + 1,pos[1]]
            }
        }
        else
        {
            if (till)
            {
                return [mi + 1,pos[1],x,y]
            }
            else
            {
                return [mi,pos[1],x,y]
            }
        }
    }

    motion["wordCategory"] = function (seg, big)
    {
        if (_k_.empty(seg))
        {
            return 'empty'
        }
        if (/\s+/.test(seg))
        {
            return 'ws'
        }
        if (big)
        {
            return 'word'
        }
        if (/\w+/.test(seg))
        {
            return 'word'
        }
        return 'punct'
    }

    motion["wordStartAfter"] = function (lines, pos, eol = false, big = false)
    {
        var cat, i, j, line, segs, x, y, yy

        ;[x,y] = pos
        segs = lines[y]
        i = _k_.min(x,segs.length)
        if (i < segs.length)
        {
            cat = this.wordCategory(segs[i],big)
            if (cat !== 'ws')
            {
                while (i < segs.length && this.wordCategory(segs[i],big) === cat)
                {
                    i += 1
                }
            }
            while (i < segs.length && this.wordCategory(segs[i],big) === 'ws')
            {
                i += 1
            }
            if (i < segs.length)
            {
                return [i,y]
            }
        }
        if (eol)
        {
            return [segs.length,y]
        }
        for (yy = (y + 1); yy < lines.length; yy++)
        {
            line = lines[yy]
            j = 0
            while (j < line.length && this.wordCategory(line[j],big) === 'ws')
            {
                j += 1
            }
            if (j < line.length)
            {
                return [j,yy]
            }
        }
        return [segs.length,y]
    }

    motion["wordEndAfter"] = function (lines, pos, big = false)
    {
        var cat, i, j, segs, x, y

        ;[x,y] = pos
        segs = lines[y]
        i = _k_.min(x,segs.length)
        while (true)
        {
            if (i >= segs.length)
            {
                if (y + 1 >= lines.length)
                {
                    return [segs.length,y]
                }
                y += 1
                segs = lines[y]
                i = 0
                continue
            }
            cat = this.wordCategory(segs[i],big)
            if (cat === 'ws')
            {
                i += 1
                continue
            }
            j = i
            while (j + 1 < segs.length && this.wordCategory(segs[j + 1],big) === cat)
            {
                j += 1
            }
            if (j > i)
            {
                return [j + 1,y]
            }
            i = j + 1
        }
    }

    motion["wordStartBefore"] = function (lines, pos, big = false)
    {
        var cat, i, segs, x, y

        ;[x,y] = pos
        segs = lines[y]
        i = _k_.min(x,segs.length)
        while (true)
        {
            if (i <= 0)
            {
                if (y <= 0)
                {
                    return [0,0]
                }
                y -= 1
                segs = lines[y]
                i = segs.length
                continue
            }
            i -= 1
            cat = this.wordCategory(segs[i],big)
            if (cat === 'ws')
            {
                continue
            }
            while (i > 0 && this.wordCategory(segs[i - 1],big) === cat)
            {
                i -= 1
            }
            return [i,y]
        }
    }

    motion["objectX"] = function (lines, y, x)
    {
        var len

        len = lines[y].length
        if (len > 0 && x >= len)
        {
            return len - 1
        }
        return _k_.clamp(0,len,x)
    }

    motion["isEscaped"] = function (segs, i)
    {
        var j, n

        n = 0
        j = i - 1
        while (j >= 0 && segs[j] === '\\')
        {
            n += 1
            j -= 1
        }
        return n % 2 === 1
    }

    motion["rangeForTextObject"] = function (lines, x, y, spec)
    {
        var area, count, _529_34_, _530_26_

        count = _k_.max(1,(((_529_34_=spec.count) != null ? _529_34_ : 1)))
        area = ((_530_26_=spec.area) != null ? _530_26_ : 'inner')
        x = this.objectX(lines,y,x)
        switch (spec.target)
        {
            case 'word':
                return this.rangeForWordObject(lines,x,y,count,(area === 'inner'),false)

            case 'WORD':
                return this.rangeForWordObject(lines,x,y,count,(area === 'inner'),true)

            default:
                return this.rangeForPairObject(lines,x,y,spec.target,(area === 'inner'))
        }

    }

    motion["wordBoundsAt"] = function (segs, i, big = false)
    {
        var cat, e, s

        cat = this.wordCategory(segs[i],big)
        s = i
        e = i
        while (s > 0 && this.wordCategory(segs[s - 1],big) === cat)
        {
            s -= 1
        }
        while (e + 1 < segs.length && this.wordCategory(segs[e + 1],big) === cat)
        {
            e += 1
        }
        return [s,e + 1]
    }

    motion["trailingWsEnd"] = function (segs, i)
    {
        var e

        e = i
        while (e < segs.length && belt.categoryForChar(segs[e]) === 'ws')
        {
            e += 1
        }
        return e
    }

    motion["leadingWsStart"] = function (segs, i)
    {
        var s

        s = i
        while (s > 0 && belt.categoryForChar(segs[s - 1]) === 'ws')
        {
            s -= 1
        }
        return s
    }

    motion["nextWordAfterIndex"] = function (lines, y, i, big = false)
    {
        var e, s, segs

        while (true)
        {
            segs = lines[y]
            while (i < segs.length && this.wordCategory(segs[i],big) === 'ws')
            {
                i += 1
            }
            if (i < segs.length)
            {
                ;[s,e] = this.wordBoundsAt(segs,i,big)
                return [y,s,e]
            }
            if (y + 1 >= lines.length)
            {
                return null
            }
            y += 1
            i = 0
        }
    }

    motion["rangeForWordObject"] = function (lines, x, y, count, inner, big = false)
    {
        var e, i, next, s, segs, we, ws, wy

        segs = lines[y]
        if (_k_.empty(segs))
        {
            return
        }
        i = _k_.min(x,segs.length - 1)
        if (this.wordCategory(segs[i],big) === 'ws')
        {
            if (inner)
            {
                s = this.leadingWsStart(segs,i)
                e = this.trailingWsEnd(segs,i)
                return [s,y,e,y]
            }
            next = this.nextWordAfterIndex(lines,y,i,big)
            if (!next)
            {
                s = this.leadingWsStart(segs,i)
                e = this.trailingWsEnd(segs,i)
                return [s,y,e,y]
            }
            ;[wy,ws,we] = next
            return this.rangeForWords(lines,wy,ws,we,count,true,big)
        }
        ;[s,e] = this.wordBoundsAt(segs,i,big)
        return this.rangeForWords(lines,y,s,e,count,(!inner),big)
    }

    motion["rangeForWords"] = function (lines, y, s, e, count, around, big = false)
    {
        var firstLine, firstStart, lastEnd, lastLine, lStart, n, ne, next, nl, ns, tEnd

        firstLine = y
        firstStart = s
        lastLine = y
        lastEnd = e
        for (n = 1; n < count; n++)
        {
            next = this.nextWordAfterIndex(lines,lastLine,lastEnd,big)
            if (!next)
            {
                break
            }
            ;[nl,ns,ne] = next
            lastLine = nl
            lastEnd = ne
        }
        if (!around)
        {
            return [firstStart,firstLine,lastEnd,lastLine]
        }
        tEnd = this.trailingWsEnd(lines[lastLine],lastEnd)
        if (tEnd > lastEnd)
        {
            return [firstStart,firstLine,tEnd,lastLine]
        }
        lStart = this.leadingWsStart(lines[firstLine],firstStart)
        return [lStart,firstLine,lastEnd,lastLine]
    }

    motion["rangeForPairObject"] = function (lines, x, y, target, inner)
    {
        var closes, open, opens, _652_30_

        opens = {')':'(',']':'[','}':'{','b':'(','B':'{'}
        closes = {'(':')','[':']','{':'}'}
        open = ((_652_30_=opens[target]) != null ? _652_30_ : target)
        if (open === '"' || open === "'")
        {
            return this.rangeForQuoteObject(lines,x,y,open,inner)
        }
        if (!closes[open])
        {
            return
        }
        return this.rangeForBracketObject(lines,x,y,open,inner)
    }

    motion["rangeForQuoteObject"] = function (lines, x, y, quote, inner)
    {
        var c, chosen, i, lStart, o, open, pair, pairs, seg, segs, tEnd, xi

        segs = lines[y]
        if (_k_.empty(segs))
        {
            return
        }
        xi = _k_.min(x,segs.length - 1)
        pairs = []
        open = -1
        var list = _k_.list(segs)
        for (i = 0; i < list.length; i++)
        {
            seg = list[i]
            if (seg !== quote)
            {
                continue
            }
            if (this.isEscaped(segs,i))
            {
                continue
            }
            if (open < 0)
            {
                open = i
            }
            else
            {
                pairs.push([open,i])
                open = -1
            }
        }
        if (_k_.empty(pairs))
        {
            return
        }
        chosen = null
        var list1 = _k_.list(pairs)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            pair = list1[_b_]
            if (pair[0] <= xi && xi <= pair[1])
            {
                chosen = pair
                break
            }
        }
        if (!chosen)
        {
            var list2 = _k_.list(pairs)
            for (var _c_ = 0; _c_ < list2.length; _c_++)
            {
                pair = list2[_c_]
                if (pair[0] > xi)
                {
                    chosen = pair
                    break
                }
            }
        }
        if (!chosen)
        {
            return
        }
        ;[o,c] = chosen
        if (inner)
        {
            return [o + 1,y,c,y]
        }
        tEnd = this.trailingWsEnd(segs,c + 1)
        if (tEnd > c + 1)
        {
            return [o,y,tEnd,y]
        }
        lStart = this.leadingWsStart(segs,o)
        return [lStart,y,c + 1,y]
    }

    motion["flatChars"] = function (lines)
    {
        var chars, i, li, line, seg

        chars = []
        var list = _k_.list(lines)
        for (li = 0; li < list.length; li++)
        {
            line = list[li]
            var list1 = _k_.list(line)
            for (i = 0; i < list1.length; i++)
            {
                seg = list1[i]
                chars.push([seg,li,i])
            }
        }
        return chars
    }

    motion["pairSpansForPosition"] = function (lines, x, y, open)
    {
        var c, ch, li, spans, w

        spans = belt.pairSpansAtPosition(lines,[x,y],open)
        if (spans)
        {
            return spans
        }
        var list = _k_.list(this.flatChars(lines))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            ch = list[_a_]
            ;[c,li,w] = ch
            if (li < y || (li === y && w < x))
            {
                continue
            }
            if (c !== open)
            {
                continue
            }
            if (belt.isRangeInString(lines,[w,li,w + 1,li]))
            {
                continue
            }
            spans = belt.pairSpansAtPosition(lines,[w,li],open)
            if (spans && spans[0][0] === w && spans[0][1] === li)
            {
                return spans
            }
        }
        return null
    }

    motion["rangeForBracketObject"] = function (lines, x, y, open, inner)
    {
        var csp, osp, spans

        spans = this.pairSpansForPosition(lines,x,y,open)
        if (!spans)
        {
            return
        }
        ;[osp,csp] = spans
        if (inner)
        {
            return [osp[2],osp[1],csp[0],csp[1]]
        }
        else
        {
            return [osp[0],osp[1],csp[2],csp[1]]
        }
    }

    return motion
})()

export default motion;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibW90aW9uLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L3Rvb2wvbW90aW9uLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDTSxXQUFBOzs7QUFFTCxVQUFEOzs7OztJQThCSSxRQUFDLHlCQUFZOztzQkFBUSxLQUFLLE1BQVMsT0FBTyxXQUFXLFNBQVMsWUFBWSxnQkFBZ0IsY0FBYyxZQUFZLGVBQWU7OztJQUVuSSxRQUFDLDBCQUFhOzs7O3NCQUVJOzs7O1FBRWQsS0FBSyxlQUFNLEdBQUU7O2dCQUFTLEVBQUUsT0FBTSxFQUFFOzt1QkFBUSxFQUFFLEtBQUcsRUFBRTs7Ozt1QkFBUSxFQUFFLEtBQUcsRUFBRTs7O1FBRTlEOzRCQUVXOzs7WUFBUDswQkFFUzs7Z0JBQ0wsT0FBTyxLQUFLO2dCQUNaOztZQUVKLE9BQU87WUFFUCxXQUFXLElBQUksT0FBTSxLQUFLO1lBQzFCLFdBQVcsSUFBSSxLQUFLLEtBQUssT0FBTyxZQUFhLElBQUksS0FBSyxLQUFLO1lBQzNELFVBQVcsWUFBYSxJQUFJLE9BQU0sS0FBSztnQkFFcEMsWUFBWTs7b0JBQ1IsSUFBSSxLQUFLLEtBQUssT0FBTyxJQUFJLE9BQU0sS0FBSyxNQUFPLElBQUksS0FBSyxLQUFLOztvQkFDeEQsS0FBSyxLQUFLLElBQUk7b0JBQ2QsS0FBSyxLQUFLLElBQUk7Ozs7O2dCQUVsQixPQUFPLEtBQUs7OztlQUVwQjs7O0lBRUosUUFBQyxvQkFBTyxPQUFNLEtBQUk7Ozs7c0JBRUg7Ozs7VUFFVixFQUFFLEtBQUs7UUFFUixjQUFjLEVBQUUsTUFBTSxTQUFPLEVBQUU7UUFDL0IsY0FBYyxFQUFFLE1BQU0sR0FBRyxPQUFPO1FBQ2hDLGdCQUFZLGFBQUcsS0FBSywyQkFBUTtnQkFFckIsS0FBSzs7aUJBQ1I7dUJBQWtCLEtBQUMsY0FBcUIsTUFBTSxFQUFFLEVBQUU7O2lCQUNsRDt1QkFBa0IsS0FBQyxrQkFBcUIsTUFBTSxFQUFFLEVBQUU7O2lCQUNsRDt1QkFBa0IsS0FBQyxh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
//# sourceURL=../../../../kode/ked/edit/tool/motion.kode
