var _k_ = {max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, last: function (o) {return o != null ? o.length ? o[o.length-1] : undefined : o}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var gitblock


gitblock = (function ()
{
    function gitblock ()
    {}

    gitblock["fromDiff"] = function (diff)
    {
        var block, blocks, change, count, firstLine, hunk, lastLine, newLines, oldLines, start, _14_35_, _16_34_, _17_34_

        blocks = []
        var list = ((_14_35_=diff.changes) != null ? _14_35_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            change = list[_a_]
            oldLines = ((_16_34_=change.old) != null ? _16_34_ : [])
            newLines = ((_17_34_=change.new) != null ? _17_34_ : [])
            count = newLines.length
            start = count > 0 ? change.line - 1 : change.line
            firstLine = count > 0 ? start : _k_.max(0,start - 1)
            lastLine = count > 0 ? start + count - 1 : _k_.max(0,start - 1)
            hunk = {start:start,end:start + count,old:oldLines,new:newLines,oldMarks:this.oldMarksFor(oldLines,newLines),newMarks:this.newMarksFor(oldLines,newLines),del:oldLines.length > newLines.length}
            block = _k_.last(blocks)
            if ((block != null) && firstLine <= block.last + 1)
            {
                block.hunks.push(hunk)
                block.end = _k_.max(block.end,hunk.end)
                block.last = _k_.max(block.last,lastLine)
            }
            else
            {
                blocks.push({start:firstLine,end:hunk.end,first:firstLine,last:lastLine,hunks:[hunk]})
            }
        }
        var list1 = _k_.list(blocks)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            block = list1[_b_]
            block.start = block.hunks[0].start
            block.marks = this.marksForBlock(block)
            block.mods = this.modsOfBlock(block)
            delete block.first
            delete block.last
        }
        return blocks
    }

    gitblock["oldMarksFor"] = function (oldLines, newLines)
    {
        var i, marks, n

        n = _k_.min(oldLines.length,newLines.length)
        marks = []
        for (i = 0; i < oldLines.length; i++)
        {
            marks.push(((i < n ? 'mod' : 'del')))
        }
        return marks
    }

    gitblock["newMarksFor"] = function (oldLines, newLines)
    {
        var i, marks, n

        n = _k_.min(oldLines.length,newLines.length)
        marks = []
        for (i = 0; i < newLines.length; i++)
        {
            marks.push(((i < n ? 'mod' : 'add')))
        }
        return marks
    }

    gitblock["marksForBlock"] = function (block)
    {
        var hunk, i, line, marks

        marks = {}
        var list = _k_.list(block.hunks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            hunk = list[_a_]
            for (i = 0; i < hunk.new.length; i++)
            {
                marks[hunk.start + i] = hunk.newMarks[i]
            }
            if (hunk.del)
            {
                line = hunk.new.length ? hunk.start + hunk.new.length - 1 : _k_.max(0,hunk.start - 1)
                if (!marks[line])
                {
                    marks[line] = 'del'
                }
            }
        }
        return marks
    }

    gitblock["modsOfBlock"] = function (block)
    {
        var hunk, mods

        mods = 0
        var list = _k_.list(block.hunks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            hunk = list[_a_]
            mods += _k_.min(hunk.old.length,hunk.new.length)
        }
        return mods
    }

    gitblock["firstLine"] = function (block)
    {
        if (block.end > block.start)
        {
            return block.start
        }
        else
        {
            return _k_.max(0,block.start - 1)
        }
    }

    gitblock["revert"] = function (block, lines)
    {
        var delta, entry, hunk, op, ops

        if (!this.matchesNew(block,lines))
        {
            return
        }
        ops = []
        delta = 0
        var list = _k_.list(block.hunks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            hunk = list[_a_]
            ops.push({start:hunk.start,oldStart:hunk.start + delta,old:hunk.old,new:hunk.new,oldMarks:hunk.oldMarks,newMarks:hunk.newMarks})
            delta += hunk.old.length - hunk.new.length
        }
        entry = {ops:ops,block:block,start:ops[0].oldStart,end:ops[0].oldStart,before:lines[block.start - 1],after:lines[block.end]}
        var list1 = _k_.list(ops)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            op = list1[_b_]
            entry.end = _k_.max(entry.end,(op.oldStart + op.old.length))
        }
        entry.marks = this.marksForEntry(entry)
        return entry
    }

    gitblock["restore"] = function (entry, lines)
    {
        if (!this.matchesOld(entry,lines))
        {
            return
        }
        return entry.block
    }

    gitblock["matchesNew"] = function (block, lines)
    {
        var hunk, i

        var list = _k_.list(block.hunks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            hunk = list[_a_]
            if (hunk.start + hunk.new.length > lines.length)
            {
                return false
            }
            for (i = 0; i < hunk.new.length; i++)
            {
                if (lines[hunk.start + i] !== hunk.new[i])
                {
                    return false
                }
            }
        }
        return true
    }

    gitblock["matchesOld"] = function (entry, lines)
    {
        var i, op

        var list = _k_.list(entry.ops)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            op = list[_a_]
            if (op.oldStart + op.old.length > lines.length)
            {
                return false
            }
            for (i = 0; i < op.old.length; i++)
            {
                if (lines[op.oldStart + i] !== op.old[i])
                {
                    return false
                }
            }
        }
        return true
    }

    gitblock["marksForEntry"] = function (entry)
    {
        var i, line, marks, op

        marks = {}
        var list = _k_.list(entry.ops)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            op = list[_a_]
            if (op.old.length > 0)
            {
                for (i = 0; i < op.old.length; i++)
                {
                    marks[op.oldStart + i] = op.oldMarks[i]
                }
            }
            else
            {
                line = _k_.max(0,op.oldStart - 1)
                if (!marks[line])
                {
                    marks[line] = 'del'
                }
            }
            if (op.new.length === 0)
            {
                line = _k_.max(0,op.oldStart - 1)
                if (!marks[line])
                {
                    marks[line] = 'del'
                }
            }
        }
        return marks
    }

    gitblock["revertEdits"] = function (entry)
    {
        var edits, op

        edits = []
        var list = _k_.list(entry.ops)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            op = list[_a_]
            edits.push([op.start,op.new.length,op.old])
        }
        return edits
    }

    gitblock["restoreEdits"] = function (entry)
    {
        var edits, op

        edits = []
        var list = _k_.list(entry.ops)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            op = list[_a_]
            edits.push([op.oldStart,op.old.length,op.new])
        }
        return edits
    }

    gitblock["applyRevert"] = function (entry, lines)
    {
        var i, op, result

        result = lines.slice()
        for (i = entry.ops.length - 1; i >= 0; i--)
        {
            op = entry.ops[i]
            result = result.slice(0, typeof op.start === 'number' ? op.start : -1).concat(op.old).concat(result.slice(op.start + op.new.length))
        }
        return result
    }

    gitblock["applyRestore"] = function (entry, lines)
    {
        var i, op, result

        result = lines.slice()
        for (i = entry.ops.length - 1; i >= 0; i--)
        {
            op = entry.ops[i]
            result = result.slice(0, typeof op.oldStart === 'number' ? op.oldStart : -1).concat(op.new).concat(result.slice(op.oldStart + op.old.length))
        }
        return result
    }

    gitblock["stashedBlock"] = function (block, lines)
    {
        var d, delta, hunk, idx, os

        delta = 0
        var list = _k_.list(block.hunks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            hunk = list[_a_]
            os = hunk.start + delta
            if (hunk.old.length > 0)
            {
                idx = this.findSequence(lines,hunk.old,os)
                if (!_k_.empty(idx))
                {
                    d = idx - os
                    return this.entryAt(block,lines,d)
                }
            }
            delta += hunk.old.length - hunk.new.length
        }
        d = this.contextShift(block.before,block.after,block.start,lines)
        if (!!_k_.empty(d))
        {
            return
        }
        return this.entryAt(block,lines,d)
    }

    gitblock["entryAt"] = function (block, lines, d)
    {
        var delta, entry, hunk, i, op, ops, shifted

        shifted = this.shiftBlock(block,d)
        delta = 0
        var list = _k_.list(shifted.hunks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            hunk = list[_a_]
            for (i = 0; i < hunk.old.length; i++)
            {
                if (lines[hunk.start + delta + i] !== hunk.old[i])
                {
                    return
                }
            }
            delta += hunk.old.length - hunk.new.length
        }
        ops = []
        delta = 0
        var list1 = _k_.list(shifted.hunks)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            hunk = list1[_b_]
            ops.push({start:hunk.start,oldStart:hunk.start + delta,old:hunk.old,new:hunk.new,oldMarks:hunk.oldMarks,newMarks:hunk.newMarks})
            delta += hunk.old.length - hunk.new.length
        }
        entry = {ops:ops,block:shifted,start:ops[0].oldStart,end:ops[0].oldStart}
        var list2 = _k_.list(ops)
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            op = list2[_c_]
            entry.end = _k_.max(entry.end,(op.oldStart + op.old.length))
        }
        entry.before = lines[entry.start - 1]
        entry.after = lines[entry.end]
        entry.marks = this.marksForEntry(entry)
        return entry
    }

    gitblock["shiftBlock"] = function (block, d)
    {
        var after, before, hunk, hunks, kind, line, marks

        if (d === 0)
        {
            return block
        }
        marks = {}
        for (line in block.marks)
        {
            kind = block.marks[line]
            marks[parseInt(line) + d] = kind
        }
        hunks = []
        var list = _k_.list(block.hunks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            hunk = list[_a_]
            hunks.push({start:hunk.start + d,end:hunk.end + d,old:hunk.old,new:hunk.new,oldMarks:hunk.oldMarks,newMarks:hunk.newMarks,del:hunk.del})
        }
        before = block.before
        after = block.after
        block = {start:block.start + d,end:block.end + d,hunks:hunks,marks:marks,mods:block.mods}
        if (!_k_.empty(before))
        {
            block.before = before
        }
        if (!_k_.empty(after))
        {
            block.after = after
        }
        return block
    }

    gitblock["shiftEntry"] = function (entry, d)
    {
        var op, ops

        if (d === 0)
        {
            return entry
        }
        ops = []
        var list = _k_.list(entry.ops)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            op = list[_a_]
            ops.push({start:op.start + d,oldStart:op.oldStart + d,old:op.old,new:op.new,oldMarks:op.oldMarks,newMarks:op.newMarks})
        }
        entry = {ops:ops,block:this.shiftBlock(entry.block,d),start:entry.start + d,end:entry.end + d,before:entry.before,after:entry.after}
        entry.marks = this.marksForEntry(entry)
        return entry
    }

    gitblock["reanchorEntry"] = function (entry, lines)
    {
        var shift

        shift = this.shiftForEntry(entry,lines)
        if (!!_k_.empty(shift))
        {
            return
        }
        return this.shiftEntry(entry,shift)
    }

    gitblock["undoneBlock"] = function (entry, lines)
    {
        var block, d, hunk, idx

        block = entry.block
        var list = _k_.list(block.hunks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            hunk = list[_a_]
            if (_k_.empty(hunk.new))
            {
                continue
            }
            idx = this.findSequence(lines,hunk.new,hunk.start)
            if (!!_k_.empty(idx))
            {
                continue
            }
            d = idx - hunk.start
            if (this.blockMatchesAt(block,lines,d))
            {
                return this.shiftBlock(block,d)
            }
        }
        d = this.contextShift(entry.before,entry.after,block.start,lines)
        if (!_k_.empty(d) && this.blockMatchesAt(block,lines,d))
        {
            return this.shiftBlock(block,d)
        }
        return null
    }

    gitblock["shiftForEntry"] = function (entry, lines)
    {
        var hasOld, idx, op, shift

        hasOld = false
        var list = _k_.list(entry.ops)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            op = list[_a_]
            if (_k_.empty(op.old))
            {
                continue
            }
            hasOld = true
            idx = this.findSequence(lines,op.old,op.oldStart)
            if (!!_k_.empty(idx))
            {
                continue
            }
            shift = idx - op.oldStart
            if (this.entryMatchesAt(entry,lines,shift))
            {
                return shift
            }
        }
        if (hasOld)
        {
            return
        }
        return this.contextShift(entry.before,entry.after,entry.start,lines)
    }

    gitblock["entryMatchesAt"] = function (entry, lines, shift)
    {
        var i, op

        var list = _k_.list(entry.ops)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            op = list[_a_]
            if (op.oldStart + shift < 0)
            {
                return false
            }
            if (op.oldStart + shift + op.old.length > lines.length)
            {
                return false
            }
            for (i = 0; i < op.old.length; i++)
            {
                if (lines[op.oldStart + shift + i] !== op.old[i])
                {
                    return false
                }
            }
        }
        return true
    }

    gitblock["blockMatchesAt"] = function (block, lines, shift)
    {
        var hunk, i

        var list = _k_.list(block.hunks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            hunk = list[_a_]
            if (hunk.start + shift < 0)
            {
                return false
            }
            if (hunk.start + shift + hunk.new.length > lines.length)
            {
                return false
            }
            for (i = 0; i < hunk.new.length; i++)
            {
                if (lines[hunk.start + shift + i] !== hunk.new[i])
                {
                    return false
                }
            }
        }
        return true
    }

    gitblock["findSequence"] = function (lines, seq, near)
    {
        var best, d, dist, i, j, match

        if (_k_.empty(seq))
        {
            return
        }
        if (seq.length > lines.length)
        {
            return
        }
        near = (near != null ? near : 0)
        best = null
        dist = Infinity
        for (i = 0; i < lines.length - seq.length + 1; i++)
        {
            match = true
            for (j = 0; j < seq.length; j++)
            {
                if (lines[i + j] !== seq[j])
                {
                    match = false
                    break
                }
            }
            if (match)
            {
                d = Math.abs(i - near)
                if (d < dist)
                {
                    dist = d
                    best = i
                }
            }
        }
        return best
    }

    gitblock["contextShift"] = function (before, after, start, lines)
    {
        var best, d, dist, i

        if (!!_k_.empty(before))
        {
            if (!_k_.empty(after) && _k_.empty(lines))
            {
                return
            }
            if (!!_k_.empty(after))
            {
                if (_k_.empty(lines))
                {
                    return -start
                }
                return
            }
            if (lines.length && lines[0] === after)
            {
                return -start
            }
            return
        }
        if (!!_k_.empty(after))
        {
            for (i = 0; i < lines.length; i++)
            {
                if (lines[i] === before)
                {
                    best = i
                }
            }
            if (!_k_.empty(best))
            {
                return best + 1 - start
            }
            return
        }
        dist = Infinity
        for (i = 0; i < lines.length - 1; i++)
        {
            if (lines[i] === before && lines[i + 1] === after)
            {
                d = Math.abs((i + 1) - start)
                if (d < dist)
                {
                    dist = d
                    best = i + 1
                }
            }
        }
        if (!_k_.empty(best))
        {
            return best - start
        }
    }

    gitblock["overlaps"] = function (block, entry)
    {
        return this.intervalOverlap(block.start,block.end,entry.block.start,entry.block.end)
    }

    gitblock["intervalOverlap"] = function (aStart, aEnd, bStart, bEnd)
    {
        if (aStart === aEnd && bStart === bEnd && aStart === bStart)
        {
            return true
        }
        if (aStart === aEnd && (bStart < aStart && aStart < bEnd))
        {
            return true
        }
        if (bStart === bEnd && (aStart < bStart && bStart < aEnd))
        {
            return true
        }
        return aStart < bEnd && bStart < aEnd
    }

    return gitblock
})()

export default gitblock;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ2l0YmxvY2suanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3V0aWwvZ2l0YmxvY2sua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7QUFBQyxZQUFEOzs7OztJQVNJLFVBQUMsdUJBQVU7Ozs7UUFFUDs2QkFFYyxLQUFLOzs7WUFBZjtZQUVBLHFCQUFXLE9BQU87WUFDbEIscUJBQVcsT0FBTztZQUVsQixRQUFRLFNBQVM7WUFDakIsUUFBVyxRQUFRLElBQUksT0FBTyxPQUFLLElBQU8sT0FBTztZQUVqRCxZQUFlLFFBQVEsSUFBSSxnQkFBZSxFQUFFLFFBQU07WUFDbEQsV0FBZSxRQUFRLElBQUksUUFBTSxRQUFNLFlBQVcsRUFBRSxRQUFNO1lBRTFELFFBQ0ksTUFBVSxNQUNWLElBQVUsUUFBTSxNQUNoQixJQUFVLFNBQ1YsSUFBVSxTQUNWLFNBQVUsS0FBQyxZQUFZLFNBQVMsVUFDaEMsU0FBVSxLQUFDLFlBQVksU0FBUyxVQUNoQyxJQUFVLFNBQVMsU0FBUyxTQUFTO1lBRXpDLGlCQUFhO2lCQUVWLGtCQUFXLGFBQWEsTUFBTSxPQUFLOztnQkFDbEMsTUFBTSxNQUFNLEtBQUs7Z0JBQ2pCLE1BQU0sY0FBVyxNQUFNLElBQUksS0FBSztnQkFDaEMsTUFBTSxlQUFXLE1BQU0sS0FBSzs7OztnQkFFNUIsT0FBTyxNQUNILE1BQU8sVUFDUCxJQUFPLEtBQUssSUFDWixNQUFPLFVBQ1AsS0FBTyxTQUNQLE9BQVE7Ozs2QkFFUDs7O1lBQVQ7WUFDQSxNQUFNLFFBQVEsTUFBTSxNQUFNLEdBQUc7WUFDN0IsTUFBTSxRQUFRLEtBQUMsY0FBYztZQUM3QixNQUFNLE9BQVEsS0FBQyxZQUFZO21CQUNwQixNQUFNO21CQUNOLE1BQU07O2VBRWpCOzs7SUFFSixVQUFDLDBCQUFhLFVBQVM7Ozs7UUFFbkIsWUFBUSxTQUFTLE9BQU8sU0FBUztRQUNqQzthQUNJLElBQUssT0FBSSxTQUFTOztZQUNsQixNQUFNLE9BQU0sSUFBSSxJQUFJLFFBQVE7O2VBQ2hDOzs7SUFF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
