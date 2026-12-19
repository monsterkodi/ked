var _k_ = {clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, assert: function (f,l,c,m,t) { if (!t) {console.log(f + ':' + l + ':' + c + ' ▴ ' + m)}}, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

import kxk from "../../../kxk.js"
let kstr = kxk.kstr
let kseg = kxk.kseg

import belt from "../tool/belt.js"

export default function ()
{
    return {select:(function (from, to)
    {
        var selections

        selections = []
        this.setMainCursor(to[0],to[1])
        if (from[1] > to[1] || from[1] === to[1] && from[0] > to[0])
        {
            ;[from,to] = [to,from]
        }
        to[1] = _k_.clamp(0,this.s.lines.length - 1,to[1])
        from[1] = _k_.clamp(0,this.s.lines.length - 1,from[1])
        to[0] = _k_.clamp(0,this.s.lines[to[1]].length,to[0])
        from[0] = _k_.clamp(0,this.s.lines[from[1]].length,from[0])
        selections.push([from[0],from[1],to[0],to[1]])
        return this.setSelections(selections)
    }).bind(this),allSelections:(function ()
    {
        return this.s.selections.asMutable()
    }).bind(this),allHighlights:(function ()
    {
        return this.s.highlights.asMutable()
    }).bind(this),selectWordAtCursor_highlightSelection_selectAllHighlights:(function ()
    {
        var pos

        if (!_k_.empty(this.s.highlights))
        {
            pos = this.mainCursor()
            if (this.s.selections.length < this.s.highlights.length)
            {
                this.selectAllHighlights()
            }
            else
            {
                this.addNextHighlightToSelection()
            }
            return
        }
        this.selectWordAtCursor_highlightSelection()
        return this.selectAllHighlights()
    }).bind(this),highlightWordAtCursor_deselectCursorHighlight_moveCursorToNextHighlight:(function ()
    {
        if (!_k_.empty(this.s.highlights))
        {
            if (!this.deselectCursorHighlight())
            {
                this.moveCursorToNextHighlight()
            }
            return
        }
        this.selectWordAtCursor_highlightSelection()
        return this.deselectCursorHighlight()
    }).bind(this),selectWordAtCursor_highlightSelection_addNextHighlightToSelection:(function ()
    {
        var lines, text

        if (!_k_.empty(this.s.highlights))
        {
            text = belt.textForSpans(this.s.lines,this.s.highlights)
            lines = belt.linesForText(text)
            lines = lines.filter(function (s)
            {
                return !(_k_.in(s,['"',"'","[","]","{","}","(",")"]))
            })
            if (!_k_.empty(lines))
            {
                return this.addCurrentOrNextHighlightToSelection()
            }
        }
        return this.selectWordAtCursor_highlightSelection()
    }).bind(this),selectWordAtCursor_highlightSelection_selectNextHighlight:(function ()
    {
        if (!_k_.empty(this.s.highlights))
        {
            this.clearCursors()
            this.selectNextHighlight()
        }
        return this.selectWordAtCursor_highlightSelection()
    }).bind(this),highlightWordAtCursor_deselectCursorHighlight_moveCursorToPrevHighlight:(function ()
    {
        if (!_k_.empty(this.s.highlights))
        {
            if (!this.deselectCursorHighlight())
            {
                this.moveCursorToPrevHighlight()
            }
            return
        }
        this.selectWordAtCursor_highlightSelection()
        return this.deselectCursorHighlight()
    }).bind(this),selectWordAtCursor_highlightSelection_addPrevHighlightToSelection:(function ()
    {
        if (!_k_.empty(this.s.highlights))
        {
            return this.addCurrentOrPrevHighlightToSelection()
        }
        return this.selectWordAtCursor_highlightSelection()
    }).bind(this),selectWordAtCursor_highlightSelection_selectPrevHighlight:(function ()
    {
        if (!_k_.empty(this.s.highlights))
        {
            this.clearCursors()
            this.selectPrevHighlight()
        }
        return this.selectWordAtCursor_highlightSelection()
    }).bind(this),selectWordAtCursor_highlightSelection:(function ()
    {
        if (_k_.empty(this.s.selections))
        {
            this.selectWord(this.mainCursor())
        }
        return this.highlightSelection()
    }).bind(this),highlightSelection:(function ()
    {
        var rng, spans, text

        if (_k_.empty(this.s.selections))
        {
            return
        }
        spans = []
        var list = _k_.list(this.allSelections())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rng = list[_a_]
            if (rng[1] !== rng[3])
            {
                continue
            }
            text = belt.textForLineRange(this.s.lines,rng)
            spans = spans.concat(belt.lineSpansForText(this.s.lines,text))
        }
        return this.setHighlights(spans)
    }).bind(this),highlightLinesForPositions:(function (posl)
    {
        var spans

        spans = belt.lineRangesForPositions(this.s.lines,posl)
        return this.setHighlights(spans)
    }).bind(this),highlightText:(function (text)
    {
        if (_k_.empty(text))
        {
            return
        }
        return this.setHighlights(belt.lineSpansForText(this.s.lines,text))
    }).bind(this),deselectCursorHighlight:(function ()
    {
        var prev

        if (_k_.empty(this.s.highlights))
        {
            return
        }
        if (_k_.empty(this.s.selections))
        {
            return
        }
        if (prev = belt.prevSpanBeforePos(this.s.highlights,this.mainCursor()))
        {
            return this.deselectSpan(prev)
        }
    }).bind(this),selectAllHighlights:(function ()
    {
        var cursors, selections, span

        if (_k_.empty(this.s.highlights))
        {
            return
        }
        selections = []
        cursors = []
        var list = _k_.list(this.s.highlights)
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            span = list[_b_]
            selections.push(belt.rangeForSpan(span))
            cursors.push(belt.endOfSpan(span))
        }
        this.addCursors(cursors)
        return this.setSelections(selections)
    }).bind(this),selectNextHighlight:(function ()
    {
        var next

        if (_k_.empty(this.s.highlights))
        {
            return
        }
        if (next = belt.nextSpanAfterPos(this.s.highlights,this.mainCursor()))
        {
            this.selectSpan(next)
            return this.setMainCursor(belt.endOfSpan(next))
        }
    }).bind(this),selectPrevHighlight:(function ()
    {
        var pos, prev

        if (_k_.empty(this.s.highlights))
        {
            return
        }
        pos = this.mainCursor()
        if (prev = belt.prevSpanBeforePos(this.s.highlights,pos))
        {
            if (_k_.eql(belt.endOfSpan(prev), pos))
            {
                prev = belt.prevSpanBeforePos(this.s.highlights,belt.startOfSpan(prev))
            }
            if (prev)
            {
                this.selectSpan(prev)
                return this.setMainCursor(belt.endOfSpan(prev))
            }
        }
    }).bind(this),addCurrentOrNextHighlightToSelection:(function ()
    {
        var prev

        if (prev = belt.prevSpanBeforePos(this.s.highlights,this.mainCursor()))
        {
            if (!belt.rangesContainSpan(this.s.selections,prev))
            {
                this.addSpanToSelection(prev)
                this.addCursor(belt.endOfSpan(prev))
                return
            }
        }
        return this.addNextHighlightToSelection()
    }).bind(this),addCurrentOrPrevHighlightToSelection:(function ()
    {
        var prev

        if (prev = belt.prevSpanBeforePos(this.s.highlights,this.mainCursor()))
        {
            if (!belt.rangesContainSpan(this.s.selections,prev))
            {
                this.addSpanToSelection(prev)
                this.addCursor(belt.endOfSpan(prev))
                return
            }
        }
        return this.addPrevHighlightToSelection()
    }).bind(this),addNextHighlightToSelection:(function ()
    {
        var next

        if (_k_.empty(this.s.highlights))
        {
            return
        }
        if (next = belt.nextSpanAfterPos(this.s.highlights,this.mainCursor()))
        {
            this.addSpanToSelection(next)
            return this.addCursor(belt.endOfSpan(next))
        }
    }).bind(this),addPrevHighlightToSelection:(function ()
    {
        var pos, prev

        if (_k_.empty(this.s.highlights))
        {
            return
        }
        pos = this.mainCursor()
        if (prev = belt.prevSpanBeforePos(this.s.highlights,pos))
        {
            if (_k_.eql(belt.endOfSpan(prev), pos))
            {
                prev = belt.prevSpanBeforePos(this.s.highlights,belt.startOfSpan(prev))
            }
            if (prev)
            {
                this.addSpanToSelection(prev)
                return this.addCursor(belt.endOfSpan(prev))
            }
        }
    }).bind(this),moveCursorToNextHighlight:(function (pos)
    {
        var next

        if (_k_.empty(this.s.highlights))
        {
            return
        }
        pos = (pos != null ? pos : this.mainCursor())
        if (next = belt.nextSpanAfterPos(this.s.highlights,pos))
        {
            return this.moveMainCursor(belt.endOfSpan(next))
        }
    }).bind(this),moveCursorToPrevHighlight:(function (pos)
    {
        var prev

        if (_k_.empty(this.s.highlights))
        {
            return
        }
        pos = (pos != null ? pos : this.mainCursor())
        if (prev = belt.prevSpanBeforePos(this.s.highlights,pos))
        {
            if (_k_.eql(belt.endOfSpan(prev), pos))
            {
                prev = belt.prevSpanBeforePos(this.s.highlights,belt.startOfSpan(prev))
            }
            if (prev)
            {
                return this.moveMainCursor(belt.endOfSpan(prev))
            }
        }
    }).bind(this),selectSpan:(function (span)
    {
        return this.setSelections([belt.rangeForSpan(span)])
    }).bind(this),deselectSpan:(function (span)
    {
        var index, rng, selection, selections

        rng = belt.rangeForSpan(span)
        selections = this.allSelections()
        var list = _k_.list(selections)
        for (index = 0; index < list.length; index++)
        {
            selection = list[index]
            if (belt.isSameRange(selection,rng))
            {
                selections.splice(index,1)
                this.setSelections(selections)
                return true
            }
        }
        return false
    }).bind(this),addRangeToSelectionWithMainCursorAtEnd:(function (rng)
    {
        this.addRangeToSelection(rng)
        return this.delCursorsInRange(rng)
    }).bind(this),addRangeToSelection:(function (rng)
    {
        var selections

        selections = this.allSelections()
        selections.push(rng)
        return this.setSelections(selections)
    }).bind(this),addSpanToSelection:(function (span)
    {
        return this.addRangeToSelection(belt.rangeForSpan(span))
    }).bind(this),selectChunk:(function (x, y)
    {
        var rng

        if (rng = belt.rangeOfClosestChunkToPos(this.s.lines,belt.pos(x,y)))
        {
            this.addRangeToSelectionWithMainCursorAtEnd(rng)
        }
        return this
    }).bind(this),selectWord:(function (x, y)
    {
        var range

        if (range = belt.rangeOfClosestWordToPos(this.s.lines,belt.pos(x,y)))
        {
            this.addRangeToSelectionWithMainCursorAtEnd(range)
        }
        return this
    }).bind(this),selectLine:(function (y, x)
    {
        y = (y != null ? y : this.mainCursor()[1])
        if ((x != null) && this.isWrapped(y))
        {
            return this.selectRowAt(x,y)
        }
        if ((0 <= y && y < this.s.lines.length))
        {
            this.select([0,y],[this.s.lines[y].length,y])
        }
        return this
    }).bind(this),selectPrevLine:(function (y)
    {
        y = (y != null ? y : this.mainCursor()[1])
        return this.selectLine(y - 1)
    }).bind(this),selectNextLine:(function (y)
    {
        y = (y != null ? y : this.mainCursor()[1])
        return this.selectLine(y + 1)
    }).bind(this),selectCursorLines:(function ()
    {
        var selections

        if (this.hasWrap())
        {
            return this.selectCursorRows()
        }
        selections = belt.lineRangesForPositions(this.s.lines,this.s.cursors)
        _k_.assert("kode/ked/edit/act/select.kode", 298, 8, "assert failed!" + " selections.length === this.s.cursors.length", selections.length === this.s.cursors.length)
        return this.setSelections(selections,true)
    }).bind(this),selectAllLines:(function ()
    {
        var allsel

        allsel = [[0,0,belt.lineLength(this.s.lines[this.s.lines.length - 1]),this.s.lines.length - 1]]
        if (_k_.eql(allsel, this.s.selections))
        {
            return this.deselect()
        }
        else
        {
            return this.setSelections(allsel)
        }
    }).bind(this),selectMoreLines:(function ()
    {
        var cursors, selections

        if (this.hasWrap())
        {
            return this.selectMoreRows()
        }
        ;[cursors,selections] = belt.addLinesBelowPositionsToRanges(this.s.lines,this.s.cursors,this.s.selections)
        this.setSelections(selections)
        return this.setCursors(cursors,{main:-1})
    }).bind(this),selectLessLines:(function ()
    {
        var cursors, selections

        if (this.hasWrap())
        {
            return this.selectLessRows()
        }
        ;[cursors,selections] = belt.removeLinesAtPositionsFromRanges(this.s.lines,this.s.cursors,this.s.selections)
        this.setSelections(selections)
        return this.setCursors(cursors,{main:-1})
    }).bind(this),textOfSelection:(function ()
    {
        return belt.textForLineRanges(this.s.lines,this.s.selections)
    }).bind(this),selectedText:(function ()
    {
        return belt.textForLineRanges(this.s.lines,this.s.selections)
    }).bind(this),selectionsOrCursorLineRanges:(function ()
    {
        if (!_k_.empty(this.s.selections))
        {
            return this.s.selections
        }
        return belt.lineRangesForPositions(this.s.lines,this.s.cursors,true)
    }).bind(this),selectionsOrCursorWordRanges:(function ()
    {
        if (!_k_.empty(this.s.selections))
        {
            return this.s.selections
        }
        return this.cursorWordRanges()
    }).bind(this),cursorWordRanges:(function ()
    {
        var pos, ranges, rng

        ranges = []
        var list = _k_.list(this.s.cursors)
        for (var _d_ = 0; _d_ < list.length; _d_++)
        {
            pos = list[_d_]
            if (rng = belt.rangeOfClosestWordToPos(this.s.lines,pos))
            {
                ranges.push(rng)
            }
        }
        return ranges
    }).bind(this),textOfSelectionOrCursorLines:(function ()
    {
        if (this.hasWrap() && _k_.empty(this.s.selections))
        {
            return belt.textForLineRanges(this.s.lines,this.cursorRowRanges())
        }
        return belt.textForLineRanges(this.s.lines,this.selectionsOrCursorLineRanges())
    }).bind(this),isSingleLineSelected:(function ()
    {
        return this.s.selections.length === 1 && this.s.selections[0][1] === this.s.selections[0][3]
    }).bind(this),isSelectedLine:(function (y)
    {
        var selection

        var list = _k_.list(this.s.selections)
        for (var _e_ = 0; _e_ < list.length; _e_++)
        {
            selection = list[_e_]
            if (selection[3] === y && selection[2] === 0)
            {
                continue
            }
            if ((selection[1] <= y && y <= selection[3]))
            {
                return true
            }
        }
        return false
    }).bind(this),isFullySelectedLine:(function (y)
    {
        var selection

        var list = _k_.list(this.s.selections)
        for (var _f_ = 0; _f_ < list.length; _f_++)
        {
            selection = list[_f_]
            if ((selection[1] <= y && y <= selection[3]))
            {
                return belt.isFullLineRange(this.s.lines,selection)
            }
        }
        return false
    }).bind(this),isPartiallySelectedLine:(function (y)
    {
        var selection

        var list = _k_.list(this.s.selections)
        for (var _10_ = 0; _10_ < list.length; _10_++)
        {
            selection = list[_10_]
            if ((selection[1] <= y && y <= selection[3]))
            {
                return !belt.isFullLineRange(this.s.lines,selection)
            }
        }
        return false
    }).bind(this),isSpanSelectedLine:(function (y)
    {
        var selection

        var list = _k_.list(this.s.selections)
        for (var _11_ = 0; _11_ < list.length; _11_++)
        {
            selection = list[_11_]
            if ((selection[1] <= y && y <= selection[3]))
            {
                if (this.isSpanRange(selection))
                {
                    return true
                }
            }
            if (selection[1] > y)
            {
                return false
            }
        }
        return false
    }).bind(this),isHighlightedLine:(function (y)
    {
        var highlight

        var list = _k_.list(this.s.highlights)
        for (var _12_ = 0; _12_ < list.length; _12_++)
        {
            highlight = list[_12_]
            if (highlight[1] === y)
            {
                return true
            }
        }
        return false
    }).bind(this),deselect:(function ()
    {
        if (!_k_.empty(this.s.selections))
        {
            return this.setSelections([])
        }
    }).bind(this),clearHighlights:(function ()
    {
        if (!_k_.empty(this.s.highlights))
        {
            return this.setHighlights([])
        }
    }).bind(this),clearCursors:(function ()
    {
        if (this.s.cursors.length > 1)
        {
            return this.setCursors([this.mainCursor()])
        }
    }).bind(this),hasCursorsHighlightsOrSelections:(function ()
    {
        return !_k_.empty(this.s.selections) || !_k_.empty(this.s.highlights) || this.s.cursors.length > 1
    }).bind(this),clearCursorsHighlightsAndSelections:(function ()
    {
        if (this.s.cursors.length > 1 || !_k_.empty(this.s.selections))
        {
            this.pushState()
        }
        this.clearCursors()
        this.clearHighlights()
        return this.deselect()
    }).bind(this),countSelectionsOrCursorLines:(function (start = 0, step = 1)
    {
        var cursors, i, len, lines, nums, ranges, text

        ranges = this.selectionsOrCursorLineRanges()
        len = `${start + (ranges.length - 1) * step}`.length
        nums = []
        for (i = 0; i < ranges.length; i++)
        {
            nums.push(_k_.lpad(len,`${start + i * step}`,'0'))
        }
        text = nums.join('\n')
        ;[lines,cursors] = belt.insertTextAtPositions(this.s.lines,text,this.s.cursors)
        this.setLines(lines)
        this.setSelections([])
        return this.setCursors(cursors)
    }).bind(this),sortSelectionsOrCursorLines:(function ()
    {
        var cursors, lines, ranges, selections, sorted, texts

        ranges = this.s.selections
        if (_k_.empty(ranges))
        {
            ranges = belt.lineRangesForPositions(this.s.lines,this.s.cursors)
        }
        ranges = belt.splitLineRanges(this.s.lines,ranges)
        texts = ranges.map((function (rng)
        {
            return belt.textForLineRange(this.s.lines,rng)
        }).bind(this))
        sorted = texts.map(function (text)
        {
            return text
        })
        sorted.sort(function (a, b)
        {
            return a.localeCompare(b)
        })
        if (_k_.eql(sorted, texts))
        {
            sorted.reverse()
        }
        ;[lines,selections] = belt.replaceTextsInLineRanges(this.s.lines,ranges,sorted)
        cursors = belt.endPositionsOfRanges(selections)
        this.setLines(lines)
        this.setSelections(selections)
        return this.setCursors(cursors)
    }).bind(this),indentSelectedLines:(function ()
    {
        var indices

        if (_k_.empty(this.s.selections))
        {
            return
        }
        indices = belt.lineIndicesForRangesOrPositions(this.s.selections,this.s.cursors)
        return this.applyIndent(indices,false)
    }).bind(this),deindentSelectedOrCursorLines:(function ()
    {
        var indices

        indices = belt.lineIndicesForRangesOrPositions(this.s.selections,this.s.cursors)
        return this.applyIndent(indices,true)
    }).bind(this),applyIndent:(function (indices, deindent)
    {
        var bases, cursors, lines, selections

        ;[lines,selections,cursors,bases] = this.indentedLines(indices,deindent)
        this.begin()
        this.setLines(lines)
        this.setSelections(selections)
        this.setCursors(cursors)
        this.rememberBases(bases)
        return this.end()
    }).bind(this),indentedLines:(function (indices, deindent)
    {
        var base, bases, cursors, info, lines, plain, selections, targets, y

        plain = []
        targets = []
        bases = []
        var list = _k_.list(indices)
        for (var _13_ = 0; _13_ < list.length; _13_++)
        {
            y = list[_13_]
            info = this.scaledIndentOf(y)
            if (info)
            {
                base = belt.baseStop(info.base,((deindent ? 'deindent' : 'indent')))
                targets.push([y,belt.scaledIndent(base,1,info.scale)])
                bases.push([y,base])
            }
            else
            {
                plain.push(y)
            }
        }
        if (deindent)
        {
            ;[lines,selections,cursors] = belt.deindentLineRangesAndPositionsAtIndices(this.s.lines,this.s.selections,this.s.cursors,plain,this.indentUnit)
        }
        else
        {
            ;[lines,selections,cursors] = belt.indentLineRangesAndPositionsAtIndices(this.s.lines,this.s.selections,this.s.cursors,plain,this.indentUnit)
        }
        ;[lines,selections,cursors] = belt.setIndentAtIndices(lines,selections,cursors,targets)
        return [lines,selections,cursors,bases]
    }).bind(this)}
};

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2VsZWN0LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L2FjdC9zZWxlY3Qua29kZSJdLCJtYXBwaW5ncyI6Ijs7T0FDYSxVQUFBO0lBQU07SUFBSzs7T0FDTCxXQUFaOzs7O1lBSUgsa0JBQVEsTUFBSzs7OztRQUVUO1FBRUEsS0FBQyxjQUFjLEdBQUcsR0FBRyxHQUFHO1lBRXJCLEtBQUssS0FBSyxHQUFHLE1BQU0sS0FBSyxPQUFNLEdBQUcsTUFBTyxLQUFLLEtBQUssR0FBRzs7Y0FDbkQsS0FBSyxPQUFPLEdBQUc7O1FBRXBCLEdBQUcsZUFBYSxFQUFFLEtBQUMsRUFBRSxNQUFNLFNBQU8sRUFBRSxHQUFHO1FBQ3ZDLEtBQUssZUFBVyxFQUFFLEtBQUMsRUFBRSxNQUFNLFNBQU8sRUFBRSxLQUFLO1FBRXpDLEdBQUcsZUFBYSxFQUFFLEtBQUMsRUFBRSxNQUFNLEdBQUcsSUFBSSxPQUFPLEdBQUc7UUFDNUMsS0FBSyxlQUFXLEVBQUUsS0FBQyxFQUFFLE1BQU0sS0FBSyxJQUFJLE9BQU8sS0FBSztRQUVoRCxXQUFXLE1BQU0sS0FBSyxHQUFHLEtBQUssR0FBRyxHQUFHLEdBQUcsR0FBRztlQUUxQyxLQUFDLGNBQWM7a0JBRW5COztlQUFrQixLQUFDLEVBQUUsV0FBVztrQkFDaEM7O2VBQWtCLEtBQUMsRUFBRSxXQUFXO2tCQUVoQzs7Ozt1QkFFYSxLQUFDLEVBQUU7O1lBQ1IsTUFBTSxLQUFDO2dCQUNKLEtBQUMsRUFBRSxXQUFXLFNBQVMsS0FBQyxFQUFFLFdBQVc7O2dCQUNwQyxLQUFDOzs7O2dCQUVELEtBQUM7Ozs7UUFHVCxLQUFDO2VBQ0QsS0FBQztrQkFFTDs7dUJBRWEsS0FBQyxFQUFFOztpQkFDRCxLQUFDOztnQkFDSixLQUFDOzs7O1FBR1QsS0FBQztlQUNELEtBQUM7a0JBRUw7Ozs7dUJBRWEsS0FBQyxFQUFFOztZQUVSLE9BQVEsS0FBSyxhQUFhLEtBQUMsRUFBRSxNQUFNLEtBQUMsRUFBRTtZQUN0QyxRQUFRLEtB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
