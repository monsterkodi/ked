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
