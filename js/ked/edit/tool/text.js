var _k_ = {isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, assert: function (f,l,c,m,t) { if (!t) {console.log(f + ':' + l + ':' + c + ' ▴ ' + m)}}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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
        var ansisub, clr, colors, idx, lcl, li, line, noansi, pattern, removed, segls, _67_29_, _77_29_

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
            _k_.assert("kode/ked/edit/tool/text.kode", 546, 8, "assert failed!" + " lineCols[i].length === lineCols[i + 1].length", lineCols[i].length === lineCols[i + 1].length)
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
//# sourceURL=../../../../kode/ked/edit/tool/text.kode
