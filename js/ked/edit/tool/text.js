var _k_ = {isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, assert: function (f,l,c,m,t) { if (!t) {console.log(f + ':' + l + ':' + c + ' ▴ ' + m)}}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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

    text["baseStop"] = function (base, kind)
    {
        var rest

        if (kind === 'tab')
        {
            return (Math.floor(base / 4) + 1) * 4
        }
        if (kind === 'indent')
        {
            return base + 4
        }
        if (kind === 'deindent')
        {
            return base - _k_.min(4,base)
        }
        if (kind === 'back')
        {
            rest = base % 4
            if (rest === 0)
            {
                return _k_.max(0,base - 4)
            }
            return base - rest
        }
        return base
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
            return (rng[0] === 0 && rng[2] === lines[rng[1]].length ? 1 : 0)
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
            _k_.assert("kode/ked/edit/tool/text.kode", 563, 8, "assert failed!" + " lineCols[i].length === lineCols[i + 1].length", lineCols[i].length === lineCols[i + 1].length)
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

    text["fileRefAtPos"] = function (lines, pos)
    {
        var chars, e, isRef, m, ref, s, text, x, y

        ;[x,y] = pos
        if (this.isInvalidLineIndex(lines,y))
        {
            return
        }
        chars = lines[y].map(function (s)
        {
            return kseg.str(s)
        })
        isRef = function (c)
        {
            return (c != null) && /^[\w.\/~@+:-]$/.test(c)
        }
        s = x
        while (isRef(chars[s - 1]))
        {
            s--
        }
        e = x
        while (isRef(chars[e]))
        {
            e++
        }
        text = chars.slice(s, typeof e === 'number' ? e : -1).join('')
        text = text.replace(/[.:]+$/,'')
        if (x > s + text.length)
        {
            return
        }
        m = /^([\w.\/~@+-]*\w\.\w+)(?::(\d+))?(?::\d+)?$/.exec(text)
        if (!m)
        {
            return
        }
        ref = {file:m[1]}
        if (m[2])
        {
            ref.line = parseInt(m[2])
        }
        return ref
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
