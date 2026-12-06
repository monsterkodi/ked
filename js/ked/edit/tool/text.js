var _k_ = {isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, assert: function (f,l,c,m,t) { if (!t) {console.log(f + ':' + l + ':' + c + ' ▴ ' + m)}}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var text

import kxk from "../../../kxk.js"
let kstr = kxk.kstr
let kseg = kxk.kseg

import color from "../../theme/color.js"


text = (function ()
{
    function text ()
    {}

    text["linesForText"] = function (text)
    {
        return kstr.lines(text)
    }

    text["joinLines"] = function (lines, join = '\n')
    {
        if (_k_.isStr(lines))
        {
            lines = kstr.lines(lines)
        }
        return lines.join(join)
    }

    text["seglsForText"] = function (text)
    {
        return kseg.segls(text.replace(/\x1b/g,'�'))
    }

    text["colorSeglsForText"] = function (text)
    {
        var ansisub, clr, colors, idx, lcl, li, line, noansi, pattern, removed, segls

        colors = []
        segls = []
        pattern = /\x1b\[((?:\d{1,3};?)+)m/gu
        var list = _k_.list(this.linesForText(text))
        for (li = 0; li < list.length; li++)
        {
            line = list[li]
            ansisub = function (m, c, x)
            {
                var cs, l, _35_35_, _41_35_, _47_35_, _50_35_

                cs = c.split(';').map(function (c)
                {
                    return parseInt(c)
                })
                l = m.length
                switch (cs[0])
                {
                    case 38:
                        colors[li] = ((_35_35_=colors[li]) != null ? _35_35_ : [])
                        if (cs.length === 5)
                        {
                            colors[li].push({x:x,l:l,fg:cs.slice(2, 5)})
                        }
                        else
                        {
                            colors[li].push({x:x,l:l,fg:color.ansi256[cs[2]]})
                        }
                        break
                    case 48:
                        colors[li] = ((_41_35_=colors[li]) != null ? _41_35_ : [])
                        if (cs.length === 5)
                        {
                            colors[li].push({x:x,l:l,bg:cs.slice(2, 5)})
                        }
                        else
                        {
                            colors[li].push({x:x,l:l,bg:color.ansi256[cs[2]]})
                        }
                        break
                    case 39:
                        colors[li] = ((_47_35_=colors[li]) != null ? _47_35_ : [])
                        colors[li].push({x:x,l:l,fg:-1})
                        break
                    case 49:
                        colors[li] = ((_50_35_=colors[li]) != null ? _50_35_ : [])
                        colors[li].push({x:x,l:l,bg:-1})
                        break
                }

                return ''
            }
            pattern.lastIndex = 0
            noansi = line.replaceAll(pattern,ansisub)
            if (!_k_.empty(colors[li]))
            {
                lcl = colors[li]
                removed = 0
                idx = 0
                while (idx < lcl.length)
                {
                    clr = lcl[idx]
                    clr.x -= removed
                    removed += clr.l
                    delete clr.l
                    if ((clr.fg != null))
                    {
                        if (idx > 0 && lcl[idx - 1].fg)
                        {
                            lcl[idx - 1].w = clr.x - lcl[idx - 1].x
                        }
                        else if (idx > 1 && lcl[idx - 2].fg)
                        {
                            lcl[idx - 2].w = clr.x - lcl[idx - 2].x
                        }
                        if (clr.fg === -1)
                        {
                            lcl.splice(idx,1)
                            continue
                        }
                    }
                    if ((clr.bg != null))
                    {
                        if (idx > 0 && lcl[idx - 1].bg)
                        {
                            lcl[idx - 1].w = clr.x - lcl[idx - 1].x
                        }
                        else if (idx > 1 && lcl[idx - 2].bg)
                        {
                            lcl[idx - 2].w = clr.x - lcl[idx - 2].x
                        }
                        if (clr.bg === -1)
                        {
                            lcl.splice(idx,1)
                            continue
                        }
                    }
                    idx += 1
                }
            }
            segls.push(kseg(noansi))
        }
        return [colors,segls]
    }

    text["seglsForLineRange"] = function (lines, rng)
    {
        var l, y

        if (_k_.empty(lines) || _k_.empty(rng))
        {
            return ''
        }
        l = []
        for (y = rng[1]; y <= rng[3]; y++)
        {
            if (this.isInvalidLineIndex(lines,y))
            {
                continue
            }
            if (y === rng[1])
            {
                if (y === rng[3])
                {
                    l.push(lines[y].slice(rng[0], typeof rng[2] === 'number' ? rng[2] : -1))
                }
                else
                {
                    l.push(lines[y].slice(rng[0]))
                }
            }
            else if (y === rng[3])
            {
                l.push(lines[y].slice(0, typeof rng[2] === 'number' ? rng[2] : -1))
            }
            else
            {
                l.push(lines[y])
            }
            if (y < rng[3])
            {
                l.push('\n')
            }
        }
        return l
    }

    text["segsForLineSpan"] = function (lines, span)
    {
        var l, y

        l = []
        if (_k_.empty(lines) || _k_.empty(span))
        {
            return l
        }
        y = span[1]
        if (this.isInvalidLineIndex(lines,y))
        {
            return l
        }
        return lines[y].slice(span[0], typeof span[2] === 'number' ? span[2] : -1)
    }

    text["segsForPositions"] = function (lines, posl)
    {
        var l, pos

        l = []
        if (_k_.empty(lines) || _k_.empty(posl))
        {
            return l
        }
        var list = _k_.list(posl)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            pos = list[_a_]
            if (this.isInvalidLineIndex(lines,pos[1]))
            {
                return l
            }
            l.push(lines[pos[1]][pos[0]])
        }
        return l
    }

    text["textForLineRange"] = function (lines, rng)
    {
        var l, s, y

        if (_k_.empty(lines) || _k_.empty(rng))
        {
            return ''
        }
        l = []
        for (y = rng[1]; y <= rng[3]; y++)
        {
            if (this.isInvalidLineIndex(lines,y))
            {
                continue
            }
            if (y === rng[1])
            {
                if (y === rng[3])
                {
                    l.push(lines[y].slice(rng[0], typeof rng[2] === 'number' ? rng[2] : -1))
                }
                else
                {
                    l.push(lines[y].slice(rng[0]))
                }
            }
            else if (y === rng[3])
            {
                l.push(lines[y].slice(0, typeof rng[2] === 'number' ? rng[2] : -1))
            }
            else
            {
                l.push(lines[y])
            }
        }
        s = kseg.str(l)
        return s
    }

    text["textForLineRanges"] = function (lines, rngs)
    {
        var rng, text

        if (_k_.empty(lines))
        {
            return ''
        }
        text = ''
        var list = _k_.list(rngs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rng = list[_a_]
            text += this.textForLineRange(lines,rng)
            text += '\n'
        }
        return text.slice(0, -1)
    }

    text["replaceTextsInLineRanges"] = function (lines, rngs, texts)
    {
        var appendRange, appendSegls, endl, endPos, idx, newLines, newRngs, prev, rng, start

        if (_k_.empty(rngs))
        {
            return [lines,[]]
        }
        lines = kseg.segls(lines)
        newLines = [[]]
        newRngs = []
        endPos = function ()
        {
            return [newLines[newLines.length - 1].length,newLines.length - 1]
        }
        appendSegls = (function (segls)
        {
            var idx, li, segl

            var list = _k_.list(segls)
            for (idx = 0; idx < list.length; idx++)
            {
                segl = list[idx]
                li = newLines.length - 1
                newLines[li] = newLines[li].concat(segl)
                if (idx < segls.length - 1)
                {
                    newLines.push([])
                }
            }
        }).bind(this)
        appendRange = (function (rng)
        {
            if (rng[0] === rng[2] && rng[1] === rng[3])
            {
                return
            }
            return appendSegls(this.seglsForRange(lines,rng))
        }).bind(this)
        prev = [0,0]
        var list = _k_.list(rngs)
        for (idx = 0; idx < list.length; idx++)
        {
            rng = list[idx]
            appendRange([prev[0],prev[1],rng[0],rng[1]])
            start = endPos()
            appendSegls(this.seglsForText(texts[idx]))
            endl = endPos()
            newRngs.push([start[0],start[1],endl[0],endl[1]])
            prev = [rng[2],rng[3]]
        }
        appendRange([prev[0],prev[1],lines[lines.length - 1].length,lines.length - 1])
        return [newLines,newRngs]
    }

    text["textForSpans"] = function (lines, spans)
    {
        return this.textForLineRanges(lines,this.rangesForSpans(spans))
    }

    text["lineSpansForText"] = function (lines, text)
    {
        var line, segi, segl, spans, x1, x2, y

        spans = []
        var list = _k_.list(lines)
        for (y = 0; y < list.length; y++)
        {
            segl = list[y]
            line = kseg.str(segl)
            segi = null
            x2 = 0
            while (true)
            {
                x1 = line.indexOf(text,x2)
                if (x1 < 0)
                {
                    break
                }
                x2 = x1 + text.length
                segi = (segi != null ? segi : this.segiForCodeunits(segl))
                spans.push([segi[x1],y,segi[x2]])
            }
        }
        return spans
    }

    text["segiForCodeunits"] = function (segl)
    {
        var c, g, i, map, n

        segl = kseg(segl)
        map = []
        n = 0
        var list = _k_.list(segl)
        for (i = 0; i < list.length; i++)
        {
            g = list[i]
            for (c = 0; c < g.length; c++)
            {
                map[n + c] = i
            }
            n += g.length
        }
        map[n] = segl.length
        return map
    }

    text["textFromBolToPos"] = function (lines, pos)
    {
        return lines[pos[1]].slice(0, typeof pos[0] === 'number' ? pos[0] : -1)
    }

    text["textFromPosToEol"] = function (lines, pos)
    {
        return lines[pos[1]].slice(pos[0])
    }

    text["isOnlyWhitespace"] = function (text)
    {
        return /^\s+$/.test(kseg.str(text))
    }

    text["numIndent"] = function (segs)
    {
        return kseg.numIndent(segs)
    }

    text["splitLineIndent"] = function (str)
    {
        return kseg.splitAtIndent(str)
    }

    text["reindent"] = function (oldIndent, newIndent, str)
    {
        var indent, rest

        ;[indent,rest] = this.splitLineIndent(str)
        return _k_.lpad(parseInt(indent.length * newIndent / oldIndent)) + rest
    }

    text["indentUnit"] = function (scale)
    {
        return _k_.max(1,Math.round(4 / ((scale != null ? scale : 1))))
    }

    text["scaledIndent"] = function (indent, from, to)
    {
        return Math.round(indent * from / to)
    }

    text["numIndentOfLines"] = function (lines)
    {
        var line

        var list = _k_.list(lines)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            line = list[_a_]
            if (_k_.empty(_k_.trim(line)))
            {
                continue
            }
            return this.numIndent(line)
        }
        return 0
    }

    text["numIndentBelowPos"] = function (lines, pos)
    {
        return this.numIndentOfLines(lines.slice(pos[1] + 1, typeof lines.length === 'number' ? lines.length : -1))
    }

    text["lineIndentAtPos"] = function (lines, pos)
    {
        return this.numIndent(lines[pos[1]])
    }

    text["indentLines"] = function (lines, num = 4)
    {
        return lines.map(function (l)
        {
            return _k_.lpad(num).split('').concat(l)
        })
    }

    text["seglRangeAtPos"] = function (segls, pos)
    {
        return [0,pos[1],segls[pos[1]].length,pos[1]]
    }

    text["lineRangeAtPos"] = function (lines, pos)
    {
        return [0,pos[1],this.lineLength(lines[pos[1]]),pos[1]]
    }

    text["lineRangesForPositions"] = function (lines, posl, append)
    {
        var rngs

        rngs = this.lineIndicesForPositions(posl).map(function (y)
        {
            return [0,y,lines[y].length,y]
        })
        if (!_k_.empty(rngs) && append)
        {
            rngs.slice(-1)[0][2] = 0
            rngs.slice(-1)[0][3] += 1
        }
        return rngs
    }

    text["numFullLinesInRange"] = function (lines, rng)
    {
        var d, n

        d = rng[3] - rng[1]
        if (d === 0)
        {
            return rng[0] === 0 && (rng[2] === lines[rng[1]].length ? 1 : 0)
        }
        n = 0
        if (rng[0] === 0)
        {
            n += 1
        }
        if (d > 1)
        {
            n += d - 2
        }
        if (rng[2] === lines[rng[3]].length)
        {
            n += 1
        }
        return n
    }

    text["numLinesInRange"] = function (rng)
    {
        return rng[3] - rng[1] + 1
    }

    text["isEmptyLineAtPos"] = function (lines, pos)
    {
        return lines[pos[1]].length <= 0
    }

    text["lineRangesInRange"] = function (lines, rng)
    {
        var ln, rngs

        rngs = []
        for (ln = 0; ln < this.numLinesInRange(rng); ln++)
        {
            rngs.push(this.lineRangeAtPos(lines,[0,rng[1] + ln]))
        }
        return rngs
    }

    text["seglsForRange"] = function (lines, rng)
    {
        var firstLineIndex, lastLineIndex, lns, nl

        nl = this.numLinesInRange(rng)
        if (nl === 1)
        {
            return [lines[rng[1]].slice(rng[0], typeof rng[2] === 'number' ? rng[2] : -1)]
        }
        firstLineIndex = _k_.min(rng[1],lines.length - 1)
        lastLineIndex = _k_.min(rng[3],lines.length - 1)
        lns = [lines[firstLineIndex].slice(rng[0])]
        if (nl > 2)
        {
            lns = lns.concat(lines.slice(firstLineIndex + 1, typeof lastLineIndex === 'number' ? lastLineIndex : -1))
        }
        return lns = lns.concat([lines[lastLineIndex].slice(0, typeof rng[2] === 'number' ? rng[2] : -1)])
    }

    text["indexOfLongestLine"] = function (lines)
    {
        var index, line, maxIndex, maxLength, w

        maxIndex = 0
        maxLength = 0
        var list = _k_.list(lines)
        for (index = 0; index < list.length; index++)
        {
            line = list[index]
            w = kseg.width(line)
            if (w > maxLength)
            {
                maxLength = w
                maxIndex = index
            }
        }
        return maxIndex
    }

    text["widthOfLines"] = function (lines)
    {
        return kseg.width(lines[this.indexOfLongestLine(lines)])
    }

    text["widthOfLinesIncludingColorBubbles"] = function (lines)
    {
        var line, maxWidth, w

        maxWidth = 0
        var list = _k_.list(lines)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            line = list[_a_]
            w = kseg.width(line)
            if (line.indexOf('#') >= 0)
            {
                w += 4
            }
            if (w > maxWidth)
            {
                maxWidth = w
            }
        }
        return maxWidth
    }

    text["diffLines"] = function (oldLines, newLines)
    {
        var changes, deletes, inserts, ni, nl, oi, ol

        changes = []
        inserts = []
        deletes = []
        oi = 0
        ni = 0
        if (oldLines !== newLines)
        {
            ol = oldLines[oi]
            nl = newLines[ni]
            while (oi < oldLines.length)
            {
                if (!(nl != null))
                {
                    deletes.push(oi)
                    oi += 1
                }
                else if (ol === nl)
                {
                    oi += 1
                    ni += 1
                    ol = oldLines[oi]
                    nl = newLines[ni]
                }
                else
                {
                    if (nl === oldLines[oi + 1] && ol === newLines[ni + 1])
                    {
                        changes.push(ni)
                        oi += 1
                        ni += 1
                        changes.push(ni)
                        oi += 1
                        ni += 1
                        ol = oldLines[oi]
                        nl = newLines[ni]
                    }
                    else if (nl === oldLines[oi + 1] && oldLines[oi + 1] !== newLines[ni + 1])
                    {
                        deletes.push(oi)
                        oi += 1
                        ol = oldLines[oi]
                    }
                    else if (ol === newLines[ni + 1] && oldLines[oi + 1] !== newLines[ni + 1])
                    {
                        inserts.push(ni)
                        ni += 1
                        nl = newLines[ni]
                    }
                    else
                    {
                        changes.push(ni)
                        oi += 1
                        ol = oldLines[oi]
                        ni += 1
                        nl = newLines[ni]
                    }
                }
            }
            while (ni < newLines.length)
            {
                inserts.push(ni)
                ni += 1
                nl = newLines[ni]
            }
        }
        return {chg:changes,ins:inserts,del:deletes}
    }

    text["lineIndexMap"] = function (oldLines, newLines)
    {
        var anchor, anchors, dp, i, j, k, map, match, matches, newCount, newEnd, newGap, newTexts, ni, nk, nm, nm1, oi, oldCount, oldEnd, oldGap, oldTexts, om, om1, paired, prefix, prevNew, prevOld, row, s, suffix, y

        oldCount = oldLines.length
        newCount = newLines.length
        map = []
        for (i = 0; i < oldCount; i++)
        {
            map.push(-1)
        }
        if (oldCount === 0 || newCount === 0)
        {
            return map
        }
        oldTexts = oldLines.map(function (l)
        {
            return kseg.str(l)
        })
        newTexts = newLines.map(function (l)
        {
            return kseg.str(l)
        })
        prefix = 0
        while (prefix < oldCount && prefix < newCount && oldTexts[prefix] === newTexts[prefix])
        {
            map[prefix] = prefix
            prefix += 1
        }
        suffix = 0
        while (suffix < oldCount - prefix && suffix < newCount - prefix && oldTexts[oldCount - 1 - suffix] === newTexts[newCount - 1 - suffix])
        {
            map[oldCount - 1 - suffix] = newCount - 1 - suffix
            suffix += 1
        }
        oldEnd = oldCount - suffix
        newEnd = newCount - suffix
        om = oldEnd - prefix
        nm = newEnd - prefix
        if (om > 0 && nm > 0 && om * nm > 250000)
        {
            for (k = 0; k < om; k++)
            {
                nk = _k_.min(k,nm - 1)
                map[prefix + k] = prefix + nk
            }
            for (y = 0; y < oldCount; y++)
            {
                map[y] = _k_.clamp(0,newCount - 1,map[y])
            }
            return map
        }
        anchors = []
        for (i = 0; i < prefix; i++)
        {
            anchors.push([i,i])
        }
        if (om > 0 && nm > 0)
        {
            om1 = om + 1
            nm1 = nm + 1
            dp = []
            for (i = 0; i < om1; i++)
            {
                row = []
                for (j = 0; j < nm1; j++)
                {
                    row.push(0)
                }
                dp.push(row)
            }
            for (i = 1; i < om1; i++)
            {
                for (j = 1; j < nm1; j++)
                {
                    if (oldTexts[prefix + i - 1] === newTexts[prefix + j - 1])
                    {
                        dp[i][j] = dp[i - 1][j - 1] + 1
                    }
                    else
                    {
                        dp[i][j] = _k_.max(dp[i - 1][j],dp[i][j - 1])
                    }
                }
            }
            matches = []
            i = om
            j = nm
            while (i > 0 && j > 0)
            {
                if (oldTexts[prefix + i - 1] === newTexts[prefix + j - 1])
                {
                    matches.push([prefix + i - 1,prefix + j - 1])
                    i -= 1
                    j -= 1
                }
                else if (dp[i - 1][j] >= dp[i][j - 1])
                {
                    i -= 1
                }
                else
                {
                    j -= 1
                }
            }
            var list = _k_.list(matches.reverse())
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                match = list[_a_]
                anchors.push(match)
            }
        }
        for (s = 0; s < suffix; s++)
        {
            anchors.push([oldCount - suffix + s,newCount - suffix + s])
        }
        if (_k_.empty(anchors))
        {
            for (y = 0; y < oldCount; y++)
            {
                map[y] = _k_.clamp(0,newCount - 1,y)
            }
            return map
        }
        prevOld = -1
        prevNew = -1
        var list1 = _k_.list(anchors)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            anchor = list1[_b_]
            ;[oi,ni] = anchor
            map[oi] = ni
            oldGap = oi - prevOld - 1
            newGap = ni - prevNew - 1
            paired = _k_.min(oldGap,newGap)
            for (k = 0; k < paired; k++)
            {
                map[prevOld + 1 + k] = prevNew + 1 + k
            }
            for (k = paired; k < oldGap; k++)
            {
                map[prevOld + 1 + k] = ni
            }
            prevOld = oi
            prevNew = ni
        }
        for (k = 0; k < oldCount - prevOld - 1; k++)
        {
            map[prevOld + 1 + k] = newCount - 1
        }
        for (y = 0; y < oldCount; y++)
        {
            map[y] = _k_.clamp(0,newCount - 1,map[y])
        }
        return map
    }

    text["beforeAndAfterForPos"] = function (lines, pos)
    {
        var after, before, line

        line = lines[pos[1]]
        before = line.slice(0, typeof pos[0] === 'number' ? pos[0] : -1)
        after = line.slice(pos[0])
        return [before,after]
    }

    text["joinLineColumns"] = function (lineCols)
    {
        var cidx, i, lidx, line, lines, numCols, numLines

        for (i = 0; i < lineCols.length - 1; i++)
        {
            _k_.assert("kode/ked/edit/tool/text.kode", 550, 8, "assert failed!" + " lineCols[i].length === lineCols[i + 1].length", lineCols[i].length === lineCols[i + 1].length)
        }
        numLines = lineCols[0].length
        numCols = lineCols.length
        lines = []
        for (lidx = 0; lidx < numLines; lidx++)
        {
            line = ''
            for (cidx = 0; cidx < numCols; cidx++)
            {
                line += lineCols[cidx][lidx]
            }
            lines.push(line)
        }
        return lines
    }

    text["splitTextAtCols"] = function (text, cols)
    {
        var col, idx, prv, spans

        spans = []
        var list = _k_.list(cols)
        for (idx = 0; idx < list.length; idx++)
        {
            col = list[idx]
            prv = (idx > 0 ? cols[idx - 1] : 0)
            spans.push(text.slice(prv, typeof col === 'number' ? col : -1))
        }
        spans.push(text.slice(col))
        return spans
    }

    text["splitLinesAtCols"] = function (lines, cols)
    {
        var cls, i, idx, line, span, spans

        cls = []
        for (i = 0; i <= cols.length; i++)
        {
            cls.push([])
        }
        var list = _k_.list(lines)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            line = list[_a_]
            spans = this.splitTextAtCols(line,cols)
            var list1 = _k_.list(spans)
            for (idx = 0; idx < list1.length; idx++)
            {
                span = list1[idx]
                cls[idx].push(span)
            }
        }
        return cls
    }

    text["splitLineRange"] = function (lines, rng, includeEmpty = true)
    {
        var i, nl, split

        nl = this.numLinesInRange(rng)
        if (nl === 1)
        {
            return [rng]
        }
        split = []
        split.push([rng[0],rng[1],this.lineLength(lines[rng[1]]),rng[1]])
        if (nl > 2)
        {
            for (i = 1; i <= nl - 2; i++)
            {
                split.push([0,rng[1] + i,this.lineLength(lines[rng[1] + i]),rng[1] + i])
            }
        }
        if (includeEmpty || rng[2] > 0)
        {
            split.push([0,rng[3],rng[2],rng[3]])
        }
        return split
    }

    text["splitLineRanges"] = function (lines, rngs, includeEmpty = true)
    {
        var rng, split

        split = []
        var list = _k_.list(rngs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rng = list[_a_]
            split = split.concat(this.splitLineRange(lines,rng,includeEmpty))
        }
        return split
    }

    text["isLinesPosInside"] = function (lines, pos)
    {
        return pos[1] < lines.length && (0 <= pos[0] && pos[0] <= this.lineLength(lines[pos[1]]))
    }

    text["lineLength"] = function (line)
    {
        if (!(line != null))
        {
            return 0
        }
        if (_k_.isStr(line))
        {
            return kseg(line).length
        }
        return line.length
    }

    text["isLinesPosOutside"] = function (lines, pos)
    {
        return !this.isLinesPosInside(lines,pos)
    }

    text["isValidLineIndex"] = function (lines, li)
    {
        return (0 <= li && li < lines.length)
    }

    text["isInvalidLineIndex"] = function (lines, li)
    {
        return !this.isValidLineIndex(lines,li)
    }

    text["isMultiLineRange"] = function (lines, rng)
    {
        return rng[1] !== rng[3]
    }

    text["isFullLineRange"] = function (lines, rng)
    {
        return ((0 <= rng[1] && (rng[1] <= rng[3] && rng[3] < lines.length))) && (rng[0] === 0) && (rng[2] >= lines[rng[3]].length || rng[2] === 0 && rng[1] < rng[3])
    }

    text["isSpanLineRange"] = function (lines, rng)
    {
        return ((0 <= rng[1] && (rng[1] === rng[3] && rng[3] < lines.length))) && (rng[0] > 0 || rng[2] < lines[rng[1]].length)
    }

    text["rangeOfLine"] = function (lines, y)
    {
        return [0,y,this.lineLength(lines[y]),y]
    }

    text["rangeOfClosestChunkToPos"] = function (lines, pos)
    {
        var r, x, y

        ;[x,y] = pos
        if (this.isInvalidLineIndex(lines,y))
        {
            return
        }
        if (r = kstr.rangeOfClosestChunk(lines[y],x))
        {
            if ((0 <= r[0] && r[0] < r[1]))
            {
                return [r[0],y,r[1],y]
            }
        }
    }

    text["rangeOfClosestChunkLeftToPos"] = function (lines, pos)
    {
        var r, x, y

        ;[x,y] = pos
        if (this.isInvalidLineIndex(lines,y))
        {
            return
        }
        if (r = kstr.rangeOfClosestChunk(lines[y].slice(0, typeof x === 'number' ? x : -1),x))
        {
            if ((0 <= r[0] && r[0] < r[1]))
            {
                return [r[0],y,r[1],y]
            }
        }
    }

    text["rangeOfClosestChunkRightToPos"] = function (lines, pos)
    {
        var r, x, y

        ;[x,y] = pos
        if (this.isInvalidLineIndex(lines,y))
        {
            return
        }
        if (r = kstr.rangeOfClosestChunk(lines[y].slice(x),x))
        {
            if ((0 <= r[0] && r[0] < r[1]))
            {
                return [r[0],y,r[1],y]
            }
        }
    }

    text["wordAtPos"] = function (lines, pos)
    {
        var rng

        if (rng = this.rangeOfClosestWordToPos(lines,pos))
        {
            return kseg.str(this.segsForLineSpan(lines,rng))
        }
        return ''
    }

    text["chunkBeforePos"] = function (lines, pos)
    {
        var before, tcc

        before = lines[pos[1]].slice(0, typeof pos[0] === 'number' ? pos[0] : -1)
        if (tcc = kseg.tailCountChunk(before))
        {
            return kseg.str(before.slice(before.length - tcc))
        }
        return ''
    }

    text["chunkAfterPos"] = function (lines, pos)
    {
        var after, hcc

        after = lines[pos[1]].slice(pos[0])
        if (hcc = kseg.headCountChunk(after))
        {
            return kseg.str(after.slice(0, typeof hcc === 'number' ? hcc : -1))
        }
        return ''
    }

    text["rangeOfClosestWordToPos"] = function (lines, pos)
    {
        var r, x, y

        ;[x,y] = pos
        if (this.isInvalidLineIndex(lines,y))
        {
            return
        }
        if (r = kseg.spanForClosestWordAtIndex(lines[y],x))
        {
            if ((0 <= r[0] && r[0] < r[1]))
            {
                return [r[0],y,r[1],y]
            }
        }
    }

    text["rangeOfWhitespaceLeftToPos"] = function (lines, pos)
    {
        var left, tc, x, y

        ;[x,y] = pos
        y = _k_.clamp(0,lines.length - 1,y)
        x = _k_.clamp(0,lines[y].length,x)
        if (x <= 0)
        {
            return [x,y,x,y]
        }
        left = lines[y].slice(0, typeof x === 'number' ? x : -1)
        if (tc = kseg.tailCount(left,' '))
        {
            return [x - tc,y,x,y]
        }
        return [x,y,x,y]
    }

    text["rangeOfWordOrWhitespaceLeftToPos"] = function (lines, pos)
    {
        var left, segi, tc, x, y

        ;[x,y] = pos
        if (x <= 0 || this.isInvalidLineIndex(lines,y))
        {
            return
        }
        segi = _k_.min(x,this.lineLength(lines[y]))
        left = lines[y].slice(0, typeof segi === 'number' ? segi : -1)
        if (tc = kseg.tailCount(left,' '))
        {
            return [segi - tc,y,segi,y]
        }
        if (tc = kseg.tailCountWord(left))
        {
            return [segi - tc,y,segi,y]
        }
        return [segi - 1,y,segi,y]
    }

    text["rangeOfWordOrWhitespaceRightToPos"] = function (lines, pos)
    {
        var r, x, y

        ;[x,y] = pos
        if (x < 0 || this.isInvalidLineIndex(lines,y))
        {
            return
        }
        if (r = kstr.rangeOfClosestWord(lines[y].slice(x),0))
        {
            if ((0 === r[0] && r[0] < r[1]))
            {
                return [x,y,r[1] + x,y]
            }
            if (r[0] > 0)
            {
                return [x,y,r[0] + x,y]
            }
        }
        return [x,y,lines[y].length,y]
    }

    text["lineChar"] = function (line, x)
    {
        if ((0 <= x && x < line.length))
        {
            return line[x]
        }
    }

    text["categoryForChar"] = function (char)
    {
        if (_k_.empty(char))
        {
            return 'empty'
        }
        else if (/\s+/.test(char))
        {
            return 'ws'
        }
        else if (/\w+/.test(char))
        {
            return 'word'
        }
        return 'punct'
    }

    text["jumpDelta"] = function (line, px, dx, jump)
    {
        var cat, ci, nc

        if (dx > 0)
        {
            ci = px
            if (nc = cat = this.categoryForChar(this.lineChar(line,ci)))
            {
                if (!(_k_.in(cat,jump)))
                {
                    return dx
                }
                while (true)
                {
                    ci += dx
                    nc = this.categoryForChar(this.lineChar(line,ci))
                    if (nc !== cat)
                    {
                        break
                    }
                    if (ci <= 0)
                    {
                        break
                    }
                    if (nc === 'empty')
                    {
                        return 1
                    }
                }
            }
            return ci - px
        }
        else
        {
            ci = px - 1
            if (ci < 0)
            {
                return 0
            }
            if (ci >= line.length && _k_.in('empty',jump))
            {
                return line.length - ci - 1
            }
            cat = this.categoryForChar(this.lineChar(line,ci))
            if (!(_k_.in(cat,jump)))
            {
                return dx
            }
            while ((0 <= ci && ci < line.length) && this.categoryForChar(this.lineChar(line,ci)) === cat)
            {
                ci += dx
            }
            return _k_.min(dx,ci - px + 1)
        }
    }

    text["numCharsFromPosToWordOrPunctInDirection"] = function (lines, pos, dir, opt)
    {
        var dx

        dx = (dir === 'left' ? -1 : 1)
        if ((opt != null ? opt.jump : undefined))
        {
            return this.jumpDelta(lines[pos[1]],pos[0],dx,opt.jump)
        }
        if (pos[0] + dx < 0)
        {
            return 0
        }
        return dx
    }

    return text
})()

export default text;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGV4dC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC90b29sL3RleHQua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBTTtJQUFLOztPQUNMLFlBQVQ7OztBQUVULFFBQUQ7Ozs7O0lBRUksTUFBQywyQkFBYzs7ZUFBUSxLQUFLLE1BQU07OztJQUVsQyxNQUFDLHdCQUFXLE9BQU0sT0FBSzs7WUFFUCxVQUFUOztZQUNDLFFBQVEsS0FBSyxNQUFNOztlQUN2QixNQUFNLEtBQUs7OztJQUVmLE1BQUMsMkJBQWM7O2VBRVgsS0FBSyxNQUFNLEtBQUssUUFBUSxRQUFROzs7SUFFcEMsTUFBQyxnQ0FBbUI7Ozs7UUFFaEI7UUFDQTtRQUVBLFVBQVU7NEJBRUssS0FBQyxhQUFhO2FBQXBCOztZQUFMO1lBRUEsb0JBQVUsR0FBRSxHQUFFOzs7O2dCQUVWLEtBQUssRUFBRSxNQUFNLEtBQUssY0FBSzs7b0NBQVU7O2dCQUVqQyxJQUFJLEVBQUU7d0JBQ0MsR0FBRzs7eUJBQ047d0JBQ0ksT0FBTyxnQkFBUCxPQUFPOzRCQUNKLEdBQUcsV0FBVTs7NEJBQ1osT0FBTyxJQUFJLE1BQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHLFNBQUc7Ozs7NEJBRTlCLE9BQU8sSUFBSSxNQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRyxNQUFNLFFBQVEsR0FBRzs7O3lCQUNwRDt3QkFDSSxPQUFPLGdCQUFQLE9BQU87NEJBQ0osR0FBRyxXQUFVOzs0QkFDWixPQUFPLElBQUksTUFBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLEdBQUcsU0FBRzs7Ozs0QkFFOUIsT0FBTyxJQUFJLE1BQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHLE1BQU0sUUFBUSxHQUFHOzs7eUJBQ3BEO3dCQUNJLE9BQU8sZ0JBQVAsT0FBTzt3QkFDUCxPQUFPLElBQUksTUFBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLEdBQUc7O3lCQUMvQjt3QkFDSSxPQUFPLGdCQUFQLE9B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
