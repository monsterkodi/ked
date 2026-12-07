var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, last: function (o) {return o != null ? o.length ? o[o.length-1] : undefined : o}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, copy: function (o) { return Array.isArray(o) ? o.slice() : typeof o == 'object' && o.constructor.name == 'Object' ? Object.assign({}, o) : typeof o == 'string' ? ''+o : o }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var edit

import kxk from "../../../kxk.js"
let kstr = kxk.kstr
let kseg = kxk.kseg

import prof from "../../util/prof.js"


edit = (function ()
{
    function edit ()
    {}

    edit["insertTextAtPositions"] = function (lines, text, posl, unit = 4)
    {
        var after, before, idx, indent, insertLineIndex, insl, lidx, line, newls, newpl, nextLineIndent, pos, posLineIndent, rng, rngs, txtls, x, y

        if (_k_.empty(text))
        {
            return [lines,posl]
        }
        if (text === '\t')
        {
            pos = posl[0]
            text = _k_.lpad(unit - pos[0] % unit,' ')
        }
        text = kstr.detab(text)
        txtls = this.seglsForText(text)
        newls = []
        newpl = []
        rngs = this.rangesForLinesSplitAtPositions(lines,posl)
        before = []
        var list = _k_.list(rngs)
        for (idx = 0; idx < list.length; idx++)
        {
            rng = list[idx]
            after = this.seglsForRange(lines,rng)
            if (_k_.empty(after) || _k_.empty(after[0]))
            {
                if (posl.slice(-1)[0][1] >= lines.length)
                {
                    before.push([])
                }
            }
            if (idx > 0)
            {
                ;[x,y] = posl[idx - 1]
                if (!_k_.empty(before))
                {
                    line = before.pop()
                }
                else
                {
                    line = newls.pop()
                }
                if (x > line.length && text !== '\n')
                {
                    line = line.concat(_k_.lpad(x - line.length).split(''))
                }
                if (txtls.length > 1)
                {
                    if (posl.length > 1 && text !== '\n')
                    {
                        insertLineIndex = (idx - 1) % txtls.length
                        before.push(line.concat(txtls[insertLineIndex]))
                        newpl.push([_k_.last(before).length,newls.length + before.length - 1])
                        before.push(before.pop().concat(after.shift()))
                    }
                    else
                    {
                        posLineIndent = this.numIndent(line)
                        if (posl.length === 1 && text === '\n' && posl[0][0] > posLineIndent)
                        {
                            nextLineIndent = this.numIndentBelowPos(lines,posl[0])
                            if (nextLineIndent > posLineIndent)
                            {
                                posLineIndent = nextLineIndent
                            }
                        }
                        indent = kseg(_k_.lpad(posLineIndent))
                        before.push(line.concat(txtls[0]))
                        var list1 = _k_.list(txtls.slice(1))
                        for (lidx = 0; lidx < list1.length; lidx++)
                        {
                            insl = list1[lidx]
                            if (lidx < txtls.length - 2 || !_k_.empty(insl) || text === '\n')
                            {
                                before.push(indent.concat(insl))
                            }
                        }
                        if (x > posLineIndent)
                        {
                            newpl.push([_k_.last(before).length,newls.length + before.length - 1])
                            before.push(before.pop().concat(after.shift()))
                        }
                        else
                        {
                            after.unshift(indent.concat(after.shift()))
                            if (text === '\n')
                            {
                                before.pop()
                            }
                            newpl.push([indent.length,newls.length + before.length])
                        }
                    }
                    newls = newls.concat(before)
                }
                else
                {
                    newpl.push([line.length + txtls[0].length,newls.length + before.length])
                    line = line.concat(txtls[0])
                    line = line.concat(after.shift())
                    newls = newls.concat(before)
                    newls.push(line)
                }
            }
            before = after
        }
        if (posl.slice(-1)[0][1] < lines.length)
        {
            newls = newls.concat(before)
        }
        return [newls,newpl]
    }

    edit["insertSurroundAtRanges"] = function (lines, rngs, trigger, pair)
    {
        var begl, endl, idx, pos

        begl = this.startPositionsOfRanges(rngs)
        ;[lines,begl] = this.insertTextAtPositions(lines,pair[0],begl)
        endl = []
        var list = _k_.list(begl)
        for (idx = 0; idx < list.length; idx++)
        {
            pos = list[idx]
            endl.push([pos[0] + rngs[idx][2] - rngs[idx][0],pos[1]])
        }
        ;[lines,endl] = this.insertTextAtPositions(lines,pair[1],endl)
        if (pair[0][0] === trigger && pair[0] !== pair[1])
        {
            return [lines,begl]
        }
        else
        {
            return [lines,endl]
        }
    }

    edit["deleteLineRangesAndAdjustPositions"] = function (lines, rngs, posl, linewise = true)
    {
        var partialLast, ri, rng

        lines = lines.map(function (l)
        {
            return l
        })
        posl = _k_.clone(posl)
        if (_k_.empty(rngs))
        {
            return [lines,posl]
        }
        for (ri = rngs.length - 1; ri >= 0; ri--)
        {
            rng = rngs[ri]
            if (rng[1] >= lines.length || rng[3] >= lines.length)
            {
                console.warn("range out of bounds?",rng)
                continue
            }
            posl = this.adjustPositionsForDeletedLineRange(posl,lines,rng)
            if (rng[1] === rng[3])
            {
                if (linewise && rng[0] === 0 && rng[2] === lines[rng[1]].length)
                {
                    lines.splice(rng[1],1)
                }
                else
                {
                    lines.splice(rng[1],1,lines[rng[1]].slice(0, typeof rng[0] === 'number' ? rng[0] : -1).concat(lines[rng[1]].slice(rng[2])))
                }
            }
            else
            {
                if (rng[2] === lines[rng[3]].length)
                {
                    lines.splice(rng[3],1)
                }
                else
                {
                    lines.splice(rng[3],1,lines[rng[3]].slice(rng[2]))
                    partialLast = true
                }
                if (rng[3] - rng[1] >= 2)
                {
                    lines.splice(rng[1] + 1,rng[3] - rng[1] - 1)
                }
                if (rng[0] === 0)
                {
                    lines.splice(rng[1],1)
                }
                else
                {
                    lines.splice(rng[1],1,lines[rng[1]].slice(0, typeof rng[0] === 'number' ? rng[0] : -1))
                    if (partialLast)
                    {
                        lines.splice(rng[1],2,lines[rng[1]].concat(lines[rng[1] + 1]))
                    }
                }
            }
        }
        return [lines,posl]
    }

    edit["adjustPositionsForDeletedLineRange"] = function (posl, lines, rng)
    {
        var pi, pos

        if (_k_.empty(posl))
        {
            return posl
        }
        for (pi = posl.length - 1; pi >= 0; pi--)
        {
            pos = posl[pi]
            if (this.isPosTouchingRange(pos,rng))
            {
                pos[0] = rng[0]
                pos[1] = rng[1]
            }
            else if (this.isPosAfterRange(pos,rng))
            {
                if (pos[1] === rng[3])
                {
                    pos[0] -= rng[2] - rng[0]
                    if (rng[1] < rng[3])
                    {
                        pos[1] -= rng[3] - rng[1]
                    }
                }
                else
                {
                    pos[1] -= this.numFullLinesInRange(lines,rng)
                }
            }
            else
            {
                break
            }
        }
        return this.removeDuplicatePositions(posl)
    }

    edit["moveCursorsInSameLineBy"] = function (cursors, cursor, delta)
    {
        var ci

        ci = cursors.indexOf(cursor)
        while (true)
        {
            cursors[ci][0] += delta
            ci++
            if (ci >= cursors.length)
            {
                return
            }
            if (cursors[ci][1] > cursor[1])
            {
                return
            }
        }
    }

    edit["addLinesBelowPositionsToRanges"] = function (lines, posl, rngs)
    {
        var addLineAtIndex, c, newp, newr

        newp = []
        newr = rngs.asMutable()
        addLineAtIndex = (function (c, i)
        {
            var range

            range = this.rangeOfLine(lines,i)
            if (this.isEmptyRange(range))
            {
                range[1] += 1
            }
            newr.push(range)
            return newp.push(this.endOfRange(range))
        }).bind(this)
        var list = _k_.list(posl)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            c = list[_a_]
            if (!this.rangesContainLine(rngs,c[1]))
            {
                addLineAtIndex(c,c[1])
            }
            else if (c[1] < lines.length - 1)
            {
                addLineAtIndex(c,c[1] + 1)
            }
        }
        if (_k_.empty(newp))
        {
            return [posl,rngs]
        }
        return [newp,newr]
    }

    edit["removeLinesAtPositionsFromRanges"] = function (lines, posl, rngs)
    {
        var idx, newp, newr, pos, rng

        newp = []
        newr = this.splitLineRanges(lines,rngs)
        var list = _k_.list(posl)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            pos = list[_a_]
            if (rng = this.rangeInRangesTouchingPos(newr,pos))
            {
                idx = newr.indexOf(rng)
                if (idx > 0)
                {
                    newp.push(this.endOfRange(newr[idx - 1]))
                }
                else
                {
                    newp.push(this.endOfRange(newr[idx]))
                }
                newr.splice(idx,1)
            }
            else
            {
                newp.push(pos)
            }
        }
        return [newp,newr]
    }

    edit["rangeForJoiningLine"] = function (lines, idx)
    {
        return [lines[idx].length,idx,0,idx + 1]
    }

    edit["rangesForJoiningLines"] = function (lines, idxs)
    {
        return idxs.map((function (idx)
        {
            return this.rangeForJoiningLine(lines,idx)
        }).bind(this))
    }

    edit["moveLineRangesAndPositionsAtIndicesInDirection"] = function (lines, rngs, posl, indices, dir)
    {
        var d, ii, index, newLines, newPosl, newRngs, pos, re, rng, rs

        indices = Array.from(new Set(indices)).sort(function (a, b)
        {
            return a - b
        })
        if (_k_.empty(indices) || dir === 'down' && indices.slice(-1)[0] >= lines.length - 1 || dir === 'up' && indices[0] <= 0)
        {
            return [lines,rngs,posl]
        }
        newLines = lines.map(function (l)
        {
            return l
        })
        newRngs = rngs.asMutable()
        newPosl = posl.asMutable()
        ;[rs,re] = ((function ()
        {
            switch (dir)
            {
                case 'down':
                    return [indices.length - 1,0]

                case 'up':
                    return [0,indices.length - 1]

            }

        }).bind(this))()
        d = ((function ()
        {
            switch (dir)
            {
                case 'down':
                    return 1

                case 'up':
                    return -1

            }

        }).bind(this))()
        for (var _a_ = -d, ii = rs; (_a_ > 0 ? ii <= re : ii >= re); ii += _a_)
        {
            index = indices[ii]
            switch (dir)
            {
                case 'down':
                    newLines.splice(index,2,newLines[index + 1],newLines[index])
                    break
                case 'up':
                    newLines.splice(index - 1,2,newLines[index],newLines[index - 1])
                    break
            }

            var list = _k_.list(newPosl)
            for (var _b_ = 0; _b_ < list.length; _b_++)
            {
                pos = list[_b_]
                if (pos[1] === index)
                {
                    pos[1] += d
                }
            }
            var list1 = _k_.list(newRngs)
            for (var _c_ = 0; _c_ < list1.length; _c_++)
            {
                rng = list1[_c_]
                if (rng[1] === index)
                {
                    rng[1] += d
                    rng[3] += d
                }
            }
        }
        return [newLines,newRngs,newPosl]
    }

    edit["cloneLineBlockRangesAndMoveRangesAndPositionsInDirection"] = function (lines, blocks, rngs, posl, dir)
    {
        var bi, block, d, insidx, newLines, newPosl, newRngs, pos, re, rng, rs, text

        if (_k_.empty(blocks) || dir === 'down' && blocks.slice(-1)[0][3] > lines.length - 1 || dir === 'up' && blocks[0][1] < 0)
        {
            return [lines,rngs,posl]
        }
        newLines = lines.asMutable()
        newRngs = rngs.asMutable()
        newPosl = posl.asMutable()
        ;[rs,re] = ((function ()
        {
            switch (dir)
            {
                case 'down':
                    return [blocks.length - 1,0]

                case 'up':
                    return [0,blocks.length - 1]

            }

        }).bind(this))()
        d = ((function ()
        {
            switch (dir)
            {
                case 'down':
                    return 1

                case 'up':
                    return -1

            }

        }).bind(this))()
        for (var _a_ = -d, bi = rs; (_a_ > 0 ? bi <= re : bi >= re); bi += _a_)
        {
            block = blocks[bi]
            text = this.textForLineRange(newLines,block)
            text += '\n'
            insidx = (dir === 'up' ? block[1] : block[3] + 1)
            ;[newLines,posl] = this.insertTextAtPositions(newLines,text,[[0,insidx]])
            if (dir === 'down')
            {
                d = block[3] - block[1] + 1
                var list = _k_.list(newPosl)
                for (var _b_ = 0; _b_ < list.length; _b_++)
                {
                    pos = list[_b_]
                    if (this.rangeContainsPos(block,pos))
                    {
                        pos[1] += d
                    }
                }
                var list1 = _k_.list(newRngs)
                for (var _c_ = 0; _c_ < list1.length; _c_++)
                {
                    rng = list1[_c_]
                    if (this.rangeContainsRange(block,rng))
                    {
                        rng[1] += d
                        rng[3] += d
                    }
                }
            }
        }
        return [newLines,newRngs,newPosl]
    }

    edit["toggleCommentsInLineRangesAtIndices"] = function (lines, rngs, posl, indices)
    {
        var comIndent, comment, comStart, d, indent, index, line, minIndent, newLine, newLines, newPosl, newRngs

        if (_k_.empty(indices))
        {
            return [lines,rngs,posl]
        }
        newLines = lines.asMutable()
        newRngs = rngs.asMutable()
        newPosl = posl.asMutable()
        comStart = '#'
        minIndent = Infinity
        var list = _k_.list(indices)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            index = list[_a_]
            ;[indent,line] = this.splitLineIndent(newLines[index])
            if (!kseg.startsWith(line,comStart))
            {
                comment = comStart
                minIndent = _k_.min(indent.length,minIndent)
            }
        }
        if (comment)
        {
            comIndent = kseg.repeat(minIndent)
        }
        var list1 = _k_.list(indices)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            index = list1[_b_]
            ;[indent,line] = this.splitLineIndent(newLines[index])
            if (comment)
            {
                indent = kseg.repeat(indent.length - minIndent)
                newLine = kseg.join(comIndent,comment,indent,' ',line)
            }
            else
            {
                d = (line[comStart.length] === ' ' ? 1 : 0)
                newLine = kseg.join(indent,line.slice(comStart.length + d))
            }
            newLines.splice(index,1,newLine)
        }
        return [newLines,newRngs,newPosl]
    }

    edit["toggleCommentTypesInLineRangesAtIndices"] = function (lines, rngs, posl, indices)
    {
        var newLines, newPosl, newRngs

        if (_k_.empty(indices))
        {
            return [lines,rngs,posl]
        }
        newLines = lines.map(function (l)
        {
            return l
        })
        newRngs = rngs.asMutable()
        newPosl = posl.asMutable()
        console.log(`todo: toggleCommentTypes ${indices}`)
        return [newLines,newRngs,newPosl]
    }

    edit["deindentLineRangesAndPositionsAtIndices"] = function (lines, rngs, posl, indices, unitOf)
    {
        var indent, index, line, newLines, newPosl, newRngs, pos, rng, sc, _393_41_

        if (_k_.empty(indices))
        {
            return [lines,rngs,posl]
        }
        newLines = lines.map(function (l)
        {
            return l
        })
        newRngs = rngs.asMutable()
        newPosl = posl.asMutable()
        var list = _k_.list(indices)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            index = list[_a_]
            ;[indent,line] = this.splitLineIndent(newLines[index])
            if (indent.length)
            {
                sc = _k_.min((((_393_41_=(typeof unitOf === "function" ? unitOf(index) : undefined)) != null ? _393_41_ : 4)),indent.length)
                newLines.splice(index,1,kseg.join(indent.slice(sc),line))
                var list1 = _k_.list(newPosl)
                for (var _b_ = 0; _b_ < list1.length; _b_++)
                {
                    pos = list1[_b_]
                    if (pos[1] === index)
                    {
                        pos[0] = _k_.max(0,pos[0] - sc)
                    }
                }
                var list2 = _k_.list(newRngs)
                for (var _c_ = 0; _c_ < list2.length; _c_++)
                {
                    rng = list2[_c_]
                    if (rng[1] === index)
                    {
                        rng[0] = _k_.max(0,rng[0] - sc)
                        rng[2] = _k_.max(0,rng[2] - sc)
                    }
                }
            }
        }
        return [newLines,newRngs,newPosl]
    }

    edit["indentLineRangesAndPositionsAtIndices"] = function (lines, rngs, posl, indices, unitOf)
    {
        var index, newLines, newPosl, newRngs, pos, rng, unit, _419_34_

        if (_k_.empty(indices))
        {
            return [lines,rngs,posl]
        }
        newLines = lines.map(function (l)
        {
            return l
        })
        newRngs = rngs.asMutable()
        newPosl = posl.asMutable()
        var list = _k_.list(indices)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            index = list[_a_]
            unit = ((_419_34_=(typeof unitOf === "function" ? unitOf(index) : undefined)) != null ? _419_34_ : 4)
            newLines[index] = kseg.join(kseg.repeat(unit),newLines[index])
            var list1 = _k_.list(newPosl)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                pos = list1[_b_]
                if (pos[1] === index)
                {
                    pos[0] += unit
                }
            }
            var list2 = _k_.list(newRngs)
            for (var _c_ = 0; _c_ < list2.length; _c_++)
            {
                rng = list2[_c_]
                if (rng[1] === index)
                {
                    rng[0] += unit
                    rng[2] += unit
                }
            }
        }
        return [newLines,newRngs,newPosl]
    }

    edit["setIndentAtIndices"] = function (lines, rngs, posl, targets)
    {
        var indent, line, m, n, newLines, newPosl, newRngs, pos, rng, shift, y

        newLines = lines.map(function (l)
        {
            return l
        })
        newRngs = Array.from(rngs,function (r)
        {
            return Array.from(r)
        })
        newPosl = Array.from(posl,function (p)
        {
            return Array.from(p)
        })
        var list = _k_.list(targets)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            y = list[_a_][0]
            m = list[_a_][1]
            ;[indent,line] = this.splitLineIndent(newLines[y])
            n = indent.length
            if (m === n)
            {
                continue
            }
            newLines[y] = kseg.join(kseg.repeat(m),line)
            shift = function (x)
            {
                return (x >= n ? x + m - n : _k_.min(x,m))
            }
            var list1 = _k_.list(newPosl)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                pos = list1[_b_]
                if (pos[1] === y)
                {
                    pos[0] = shift(pos[0])
                }
            }
            var list2 = _k_.list(newRngs)
            for (var _c_ = 0; _c_ < list2.length; _c_++)
            {
                rng = list2[_c_]
                if (rng[1] === y)
                {
                    rng[0] = shift(rng[0])
                }
                if (rng[3] === y)
                {
                    rng[2] = shift(rng[2])
                }
            }
        }
        return [newLines,newRngs,newPosl]
    }

    edit["reindentLinesAtIndices"] = function (lines, rngs, posl, shifts)
    {
        var a, b, base, bases, n, newLines, newPosl, newRngs, stored, targets, y

        targets = []
        bases = []
        var list = _k_.list(shifts)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            y = list[_a_][0]
            a = list[_a_][1]
            b = list[_a_][2]
            stored = list[_a_][3]
            n = this.numIndent(lines[y])
            base = ((stored != null) && this.scaledIndent(stored,1,a) === n ? stored : n * a)
            bases.push([y,base])
            targets.push([y,this.scaledIndent(base,1,b)])
        }
        ;[newLines,newRngs,newPosl] = this.setIndentAtIndices(lines,rngs,posl,targets)
        return [newLines,newRngs,newPosl,bases]
    }

    edit["insertSpacesAtPositions"] = function (lines, posl, counts)
    {
        var at, i, line, newLines, newPosl, off, order, shifted, x, y, _490_29_

        newLines = lines.map(function (l)
        {
            return l
        })
        newPosl = Array.from(posl,function (p)
        {
            return Array.from(p)
        })
        order = (function () { var r_a_ = []; for (i = 0; i < posl.length; i++)  { r_a_.push(i)  } return r_a_ }).bind(this)()
        order.sort(function (a, b)
        {
            return (posl[a][1] - posl[b][1]) || (posl[a][0] - posl[b][0])
        })
        shifted = {}
        var list = _k_.list(order)
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            i = list[_b_]
            ;[x,y] = posl[i]
            off = ((_490_29_=shifted[y]) != null ? _490_29_ : 0)
            at = x + off
            if (counts[i] > 0)
            {
                line = newLines[y]
                newLines[y] = kseg.join(line.slice(0, typeof at === 'number' ? at : -1),kseg.repeat(counts[i]),line.slice(at))
            }
            newPosl[i] = [at + counts[i],y]
            shifted[y] = off + counts[i]
        }
        return [newLines,newPosl]
    }

    edit["extendLineRangesFromPositionToPosition"] = function (lines, rngs, start, pos)
    {
        var newRngs, rng

        if (_k_.empty(rngs))
        {
            return [this.rangeFromStartToEnd(start,pos)]
        }
        newRngs = Array.from(rngs).map(function (rng)
        {
            return [rng[0],rng[1],rng[2],rng[3]]
        })
        if (rng = this.rangeInRangesTouchingPos(newRngs,start))
        {
            if (this.isPosAfterRange(pos,rng))
            {
                rng[2] = pos[0]
                rng[3] = pos[1]
            }
            else if (this.isPosBeforeRange(pos,rng))
            {
                rng[0] = pos[0]
                rng[1] = pos[1]
            }
        }
        else
        {
            newRngs.push(this.rangeFromStartToEnd(start,pos))
        }
        return newRngs
    }

    edit["extendLineRangesByMovingPositionsInDirection"] = function (lines, rngs, posl, dir, opt, anchors)
    {
        var anch, backtrack, idx, ind, line, nc, newPosl, newRngs, pos, rng

        newRngs = rngs.asMutable()
        newPosl = posl.asMutable()
        var list = _k_.list(newPosl)
        for (idx = 0; idx < list.length; idx++)
        {
            pos = list[idx]
            anch = anchors[idx]
            if (_k_.in(dir,['left','ind_bol','bol','bof']) && (pos[0] > anch[0] || pos[1] > anch[1]))
            {
                backtrack = _k_.copy(pos)
            }
            else if (_k_.in(dir,['right','ind_eol','eol','eof']) && (pos[0] < anch[0] || pos[1] < anch[1]))
            {
                backtrack = _k_.copy(pos)
            }
            else if (_k_.in(dir,['up','bof']) && pos[1] > anch[1])
            {
                backtrack = _k_.copy(pos)
            }
            else if (_k_.in(dir,['down','eof']) && pos[1] < anch[1])
            {
                backtrack = _k_.copy(pos)
            }
            line = lines[pos[1]]
            rng = [pos[0],pos[1],pos[0],pos[1]]
            newRngs.push(rng)
            switch (dir)
            {
                case 'left':
                case 'right':
                    nc = this.numCharsFromPosToWordOrPunctInDirection(lines,pos,dir,opt)
                    pos[0] += nc
                    break
                case 'up':
                    pos[1] -= 1
                    break
                case 'down':
                    if (pos[1] >= lines.length - 1)
                    {
                        pos[0] = line.length
                    }
                    else
                    {
                        pos[1] += 1
                    }
                    break
                case 'eol':
                    pos[0] = line.length
                    break
                case 'bol':
                    pos[0] = 0
                    break
                case 'bof':
                    pos[0] = 0
                    pos[1] = 0
                    break
                case 'eof':
                    pos[1] = lines.length - 1
                    pos[0] = lines[lines.length - 1].length
                    break
                case 'ind_bol':
                    ind = this.numIndent(line)
                    pos[0] = (pos[0] > ind ? ind : 0)
                    break
                case 'ind_eol':
                    ind = this.numIndent(line)
                    pos[0] = (pos[0] < ind ? ind : line.length)
                    break
            }

            if (backtrack)
            {
                newRngs = this.removeFromLineRangesBetweenPositions(newRngs,backtrack,pos)
                rng[0] = anch[0]
                rng[1] = anch[1]
                rng[2] = pos[0]
                rng[3] = pos[1]
                this.normalizeRanges([rng])
            }
            else
            {
                switch (dir)
                {
                    case 'left':
                        rng[0] = rng[0] + nc
                        break
                    case 'right':
                        rng[2] = rng[2] + nc
                        break
                    case 'up':
                        if (rngs.length === 0 && rng[0] === 0 && rng[1] > 0)
                        {
                            rng[2] = line.length
                        }
                        rng[1] = _k_.max(0,rng[1] - 1)
                        break
                    case 'down':
                        if (rng[3] >= lines.length - 1)
                        {
                            rng[2] = lines[lines.length - 1].length
                        }
                        else
                        {
                            rng[3] += 1
                        }
                        break
                    case 'eol':
                        rng[2] = Infinity
                        break
                    case 'bol':
                        rng[0] = 0
                        break
                    case 'bof':
                        rng[1] = rng[0] = 0
                        break
                    case 'eof':
                        rng[3] = lines.length - 1
                        rng[2] = lines[lines.length - 1].length
                        break
                    case 'ind_bol':
                        ind = this.numIndent(line)
                        rng[0] = (rng[0] > ind ? ind : 0)
                        break
                    case 'ind_eol':
                        ind = this.numIndent(line)
                        rng[2] = (rng[2] < ind ? ind : line.length)
                        break
                }

            }
        }
        newRngs = this.clampLineRanges(lines,newRngs)
        return [newRngs,newPosl]
    }

    edit["clampLineRanges"] = function (lines, rngs)
    {
        var rng

        var list = _k_.list(rngs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rng = list[_a_]
            rng[1] = _k_.clamp(0,lines.length - 1,rng[1])
            rng[3] = _k_.clamp(0,lines.length - 1,rng[3])
            rng[0] = _k_.clamp(0,lines[rng[1]].length,rng[0])
            rng[2] = _k_.clamp(0,lines[rng[3]].length,rng[2])
        }
        return rngs
    }

    edit["removeFromLineRangesBetweenPositions"] = function (rngs, pos1, pos2)
    {
        var end, newRanges, rng, start

        if (_k_.empty(rngs) || this.samePos(pos1,pos2))
        {
            return rngs
        }
        if (pos1[1] > pos2[1] || pos1[1] === pos2[1] && pos1[0] > pos2[0])
        {
            ;[pos1,pos2] = [pos2,pos1]
        }
        newRanges = []
        var list = _k_.list(rngs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rng = list[_a_]
            start = this.startOfRange(rng)
            end = this.endOfRange(rng)
            if (end[1] < pos1[1] || end[1] === pos1[1] && end[0] <= pos1[0])
            {
                newRanges.push(rng)
            }
            else if (start[1] > pos2[1] || start[1] === pos2[1] && start[0] >= pos2[0])
            {
                newRanges.push(rng)
            }
            else
            {
                if (start[1] < pos1[1] || start[1] === pos1[1] && start[0] < pos1[0])
                {
                    newRanges.push([start[0],start[1],pos1[0],pos1[1]])
                }
                if (end[1] > pos2[1] || end[1] === pos2[1] && end[0] > pos2[0])
                {
                    newRanges.push([pos2[0],pos2[1],end[0],end[1]])
                }
            }
        }
        return newRanges
    }

    return edit
})()

export default edit;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZWRpdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC90b29sL2VkaXQua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBTTtJQUFLOztPQUNMLFdBQVI7OztBQUVWLFFBQUQ7Ozs7O0lBSUksTUFBQyxvQ0FBdUIsT0FBTSxNQUFLLE1BQUssT0FBSzs7OztzQkFJakI7O29CQUFyQixNQUFNOztZQUVOLFNBQVE7O1lBQ1AsTUFBTyxLQUFLO1lBQ1osZ0JBQVksT0FBSyxJQUFJLEtBQUcsS0FBSzs7UUFJakMsT0FBUyxLQUFLLE1BQU07UUFDcEIsUUFBUyxLQUFDLGFBQWE7UUFDdkI7UUFDQTtRQUNBLE9BQVMsS0FBQywrQkFBK0IsTUFBTTtRQUMvQzs0QkFJZTthQUFQOztZQUFKO1lBRUEsUUFBUSxLQUFDLGNBQWMsTUFBTTswQkFJcEIsb0JBQWUsTUFBTTs7b0JBQ1Isa0JBQVMsTUFBTSxNQUFNOztvQkFBdkMsT0FBTzs7O2dCQUVSLE1BQU07O2tCQUVKLEVBQUUsS0FBSyxLQUFLLE1BQUk7K0JBRVI7O29CQUFTLE9BQU8sT0FBTzs7OztvQkFDZCxPQUFPLE1BQU07O29CQUU1QixJQUFJLEtBQUssVUFBVyxTQUFROztvQkFDM0IsT0FBTyxLQUFLLGdCQUFZLElBQUUsS0FBSyxRQUFRLE1BQU07O29CQUk5QyxNQUFNLFNBQVM7O3dCQUVYLEtBQUssU0FBUyxLQUFNLFNBQVE7O3dCQUUzQixtQkFBbUIsTUFBSSxLQUFLLE1BQU07d0JBQ2xDLE9BQU8sS0FBSyxLQUFLLE9BQU8sTUFBTTt3QkFDOUIsTUFBTSxlQUFXLFFBQVEsT0FBTyxNQUFNLFNBQU8sT0FBTyxTQUFPO3dCQUMzRCxPQUFPLEtBQUssT0FBTyxNQUFNLE9BQU8sTUFBTTs7Ozt3QkFHdEMsZ0JBQWdCLEtBQUMsVUFBVTs0QkFFeEIsS0FBSyxXQUFVLEtBQU0sU0FBUSxRQUFTLEtBQUssR0FBRyxLQUFLOzs0QkFDbEQsaUJBQWlCLEtBQUMsa0JBQWtCLE1BQU0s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
