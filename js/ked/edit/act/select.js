var _k_ = {clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, assert: function (f,l,c,m,t) { if (!t) {console.log(f + ':' + l + ':' + c + ' ▴ ' + m)}}, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

import kxk from "../../../kxk.js"
let kstr = kxk.kstr
let kseg = kxk.kseg

import belt from "../tool/belt.js"

export default {
    select:function (from, to)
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
    },
    allSelections:function ()
    {
        return this.s.selections.asMutable()
    },
    allHighlights:function ()
    {
        return this.s.highlights.asMutable()
    },
    selectWordAtCursor_highlightSelection_selectAllHighlights:function ()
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
    },
    highlightWordAtCursor_deselectCursorHighlight_moveCursorToNextHighlight:function ()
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
    },
    selectWordAtCursor_highlightSelection_addNextHighlightToSelection:function ()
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
    },
    selectWordAtCursor_highlightSelection_selectNextHighlight:function ()
    {
        if (!_k_.empty(this.s.highlights))
        {
            this.clearCursors()
            this.selectNextHighlight()
        }
        return this.selectWordAtCursor_highlightSelection()
    },
    highlightWordAtCursor_deselectCursorHighlight_moveCursorToPrevHighlight:function ()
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
    },
    selectWordAtCursor_highlightSelection_addPrevHighlightToSelection:function ()
    {
        if (!_k_.empty(this.s.highlights))
        {
            return this.addCurrentOrPrevHighlightToSelection()
        }
        return this.selectWordAtCursor_highlightSelection()
    },
    selectWordAtCursor_highlightSelection_selectPrevHighlight:function ()
    {
        if (!_k_.empty(this.s.highlights))
        {
            this.clearCursors()
            this.selectPrevHighlight()
        }
        return this.selectWordAtCursor_highlightSelection()
    },
    selectWordAtCursor_highlightSelection:function ()
    {
        if (_k_.empty(this.s.selections))
        {
            this.selectWord(this.mainCursor())
        }
        return this.highlightSelection()
    },
    highlightSelection:function ()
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
    },
    highlightText:function (text)
    {
        if (_k_.empty(text))
        {
            return
        }
        return this.setHighlights(belt.lineSpansForText(this.s.lines,text))
    },
    deselectCursorHighlight:function ()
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
    },
    selectAllHighlights:function ()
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
    },
    selectNextHighlight:function ()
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
    },
    selectPrevHighlight:function ()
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
    },
    addCurrentOrNextHighlightToSelection:function ()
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
    },
    addCurrentOrPrevHighlightToSelection:function ()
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
    },
    addNextHighlightToSelection:function ()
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
    },
    addPrevHighlightToSelection:function ()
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
    },
    moveCursorToNextHighlight:function (pos)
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
    },
    moveCursorToPrevHighlight:function (pos)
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
    },
    selectSpan:function (span)
    {
        return this.setSelections([belt.rangeForSpan(span)])
    },
    deselectSpan:function (span)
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
    },
    addRangeToSelectionWithMainCursorAtEnd:function (rng)
    {
        this.addRangeToSelection(rng)
        return this.delCursorsInRange(rng)
    },
    addRangeToSelection:function (rng)
    {
        var selections
    
        selections = this.allSelections()
        selections.push(rng)
        return this.setSelections(selections)
    },
    addSpanToSelection:function (span)
    {
        return this.addRangeToSelection(belt.rangeForSpan(span))
    },
    selectChunk:function (x, y)
    {
        var rng
    
        if (rng = belt.rangeOfClosestChunkToPos(this.s.lines,belt.pos(x,y)))
        {
            this.addRangeToSelectionWithMainCursorAtEnd(rng)
        }
        return this
    },
    selectWord:function (x, y)
    {
        var range
    
        if (range = belt.rangeOfClosestWordToPos(this.s.lines,belt.pos(x,y)))
        {
            this.addRangeToSelectionWithMainCursorAtEnd(range)
        }
        return this
    },
    selectLine:function (y)
    {
        y = (y != null ? y : this.mainCursor()[1])
        if ((0 <= y && y < this.s.lines.length))
        {
            this.select([0,y],[this.s.lines[y].length,y])
        }
        return this
    },
    selectPrevLine:function (y)
    {
        y = (y != null ? y : this.mainCursor()[1])
        return this.selectLine(y - 1)
    },
    selectNextLine:function (y)
    {
        y = (y != null ? y : this.mainCursor()[1])
        return this.selectLine(y + 1)
    },
    selectCursorLines:function ()
    {
        var selections
    
        selections = belt.lineRangesForPositions(this.s.lines,this.s.cursors)
        _k_.assert("kode/ked/edit/act/select.kode", 290, 8, "assert failed!" + " selections.length === this.s.cursors.length", selections.length === this.s.cursors.length)
        return this.setSelections(selections,true)
    },
    selectAllLines:function ()
    {
        var allsel
    
        allsel = [[0,0,kseg.width(this.s.lines[this.s.lines.length - 1]),this.s.lines.length - 1]]
        if (_k_.eql(allsel, this.s.selections))
        {
            return this.deselect()
        }
        else
        {
            return this.setSelections(allsel)
        }
    },
    selectMoreLines:function ()
    {
        var cursors, selections
    
        ;[cursors,selections] = belt.addLinesBelowPositionsToRanges(this.s.lines,this.s.cursors,this.s.selections)
        this.setSelections(selections)
        return this.setCursors(cursors,{main:-1})
    },
    selectLessLines:function ()
    {
        var cursors, selections
    
        ;[cursors,selections] = belt.removeLinesAtPositionsFromRanges(this.s.lines,this.s.cursors,this.s.selections)
        this.setSelections(selections)
        return this.setCursors(cursors,{main:-1})
    },
    textOfSelection:function ()
    {
        return belt.textForLineRanges(this.s.lines,this.s.selections)
    },
    selectedText:function ()
    {
        return belt.textForLineRanges(this.s.lines,this.s.selections)
    },
    selectionsOrCursorLineRanges:function ()
    {
        if (!_k_.empty(this.s.selections))
        {
            return this.s.selections
        }
        return belt.lineRangesForPositions(this.s.lines,this.s.cursors,true)
    },
    selectionsOrCursorWordRanges:function ()
    {
        if (!_k_.empty(this.s.selections))
        {
            return this.s.selections
        }
        return this.cursorWordRanges()
    },
    cursorWordRanges:function ()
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
    },
    textOfSelectionOrCursorLines:function ()
    {
        return belt.textForLineRanges(this.s.lines,this.selectionsOrCursorLineRanges())
    },
    isSingleLineSelected:function ()
    {
        return this.s.selections.length === 1 && this.s.selections[0][1] === this.s.selections[0][3]
    },
    isSelectedLine:function (y)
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
    },
    isFullySelectedLine:function (y)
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
    },
    isPartiallySelectedLine:function (y)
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
    },
    isSpanSelectedLine:function (y)
    {
        var selection, span
    
        var list = _k_.list(this.s.selections)
        for (var _11_ = 0; _11_ < list.length; _11_++)
        {
            selection = list[_11_]
            if ((selection[1] <= y && y <= selection[3]))
            {
                span = belt.isSpanLineRange(this.s.lines,selection)
                if (span)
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
    },
    isHighlightedLine:function (y)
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
    },
    deselect:function ()
    {
        if (!_k_.empty(this.s.selections))
        {
            return this.setSelections([])
        }
    },
    clearHighlights:function ()
    {
        if (!_k_.empty(this.s.highlights))
        {
            return this.setHighlights([])
        }
    },
    clearCursors:function ()
    {
        if (this.s.cursors.length > 1)
        {
            return this.setCursors([this.mainCursor()])
        }
    },
    hasCursorsHighlightsOrSelections:function ()
    {
        return !_k_.empty(this.s.selections) || !_k_.empty(this.s.highlights) || this.s.cursors.length > 1
    },
    clearCursorsHighlightsAndSelections:function ()
    {
        if (this.s.cursors.length > 1 || !_k_.empty(this.s.selections))
        {
            this.pushState()
        }
        this.clearCursors()
        this.clearHighlights()
        return this.deselect()
    },
    countSelectionsOrCursorLines:function (start = 0, step = 1)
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
    },
    sortSelectionsOrCursorLines:function ()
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
    },
    indentSelectedLines:function ()
    {
        var cursors, indices, lines, selections
    
        if (_k_.empty(this.s.selections))
        {
            return
        }
        indices = belt.lineIndicesForRangesOrPositions(this.s.selections,this.s.cursors)
        ;[lines,selections,cursors] = belt.indentLineRangesAndPositionsAtIndices(this.s.lines,this.s.selections,this.s.cursors,indices)
        this.setLines(lines)
        this.setSelections(selections)
        return this.setCursors(cursors)
    },
    deindentSelectedOrCursorLines:function ()
    {
        var cursors, indices, lines, selections
    
        indices = belt.lineIndicesForRangesOrPositions(this.s.selections,this.s.cursors)
        ;[lines,selections,cursors] = belt.deindentLineRangesAndPositionsAtIndices(this.s.lines,this.s.selections,this.s.cursors,indices)
        this.setLines(lines)
        this.setSelections(selections)
        return this.setCursors(cursors)
    }
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2VsZWN0LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L2FjdC9zZWxlY3Qua29kZSJdLCJtYXBwaW5ncyI6Ijs7T0FDYSxVQUFBO0lBQU07SUFBSzs7T0FDTCxXQUFaOzs7SUFJSCxpQkFBUSxNQUFLOzs7O1FBRVQ7UUFFQSxLQUFDLGNBQWMsR0FBRyxHQUFHLEdBQUc7WUFFckIsS0FBSyxLQUFLLEdBQUcsTUFBTSxLQUFLLE9BQU0sR0FBRyxNQUFPLEtBQUssS0FBSyxHQUFHOztjQUNuRCxLQUFLLE9BQU8sR0FBRzs7UUFFcEIsR0FBRyxlQUFhLEVBQUUsS0FBQyxFQUFFLE1BQU0sU0FBTyxFQUFFLEdBQUc7UUFDdkMsS0FBSyxlQUFXLEVBQUUsS0FBQyxFQUFFLE1BQU0sU0FBTyxFQUFFLEtBQUs7UUFFekMsR0FBRyxlQUFhLEVBQUUsS0FBQyxFQUFFLE1BQU0sR0FBRyxJQUFJLE9BQU8sR0FBRztRQUM1QyxLQUFLLGVBQVcsRUFBRSxLQUFDLEVBQUUsTUFBTSxLQUFLLElBQUksT0FBTyxLQUFLO1FBRWhELFdBQVcsTUFBTSxLQUFLLEdBQUcsS0FBSyxHQUFHLEdBQUcsR0FBRyxHQUFHO2VBRTFDLEtBQUMsY0FBYzs7SUFFbkI7O2VBQWtCLEtBQUMsRUFBRSxXQUFXOztJQUNoQzs7ZUFBa0IsS0FBQyxFQUFFLFdBQVc7O0lBRWhDOzs7O3VCQUVhLEtBQUMsRUFBRTs7WUFDUixNQUFNLEtBQUM7Z0JBQ0osS0FBQyxFQUFFLFdBQVcsU0FBUyxLQUFDLEVBQUUsV0FBVzs7Z0JBQ3BDLEtBQUM7Ozs7Z0JBRUQsS0FBQzs7OztRQUdULEtBQUM7ZUFDRCxLQUFDOztJQUVMOzt1QkFFYSxLQUFDLEVBQUU7O2lCQUNELEtBQUM7O2dCQUNKLEtBQUM7Ozs7UUFHVCxLQUFDO2VBQ0QsS0FBQzs7SUFFTDs7Ozt1QkFFYSxLQUFDLEVBQUU7O1lBRVIsT0FBUSxLQUFLLGFBQWEsS0FBQyxFQUFFLE1BQU0sS0FBQyxFQUFFO1lBQ3RDLFFBQVEsS0FBSyxhQUFhO1lBQzFCLFFBQVEsTUFBTSxpQkFBUTs7Z0NBQU0sR0FBVSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJOzsyQkFDekQ7O3VCQUNILEtBQUM7OztlQUVYLEtBQUM7O0lBRUw7O3VCQUVhLEtBQUMsRUFBRTs7WUFDUixLQUFDO1lBQ0QsS0FBQzs7ZUFFTCxLQUFDOztJQUVMOzt1QkFFYSxLQUFDLEVBQUU7O2lCQUNELEtBQUM7O2dCQUNKLEtBQUM7Ozs7UUFHVCxLQUFDO2VBQ0QsS0FBQzs7SUFFTDs7dUJBRWEsS0FBQyxFQUFFOzttQkFBZSxLQUFDOztlQUU1QixLQUFDOztJQUVMOzt1QkFFYSxLQUFDLEVBQUU7O1lBQ1IsS0FBQztZQUNELEtBQUM7O2VBRUwsS0FBQzs7SUFFTDs7c0JBRXVDLEtBQUMsRUFBRTs7WUFBdEMsS0FBQyxXQUFXLEtBQUM7O2VBRWIsS0FBQzs7SUFFTDs7OztzQkFFZSxLQUFDLEVBQUU7Ozs7UUFFZDs0QkFDVyxLQUFDOzs7WUFBUjtnQkFDWSxJQUFJLE9BQU0sSUFBSTs7Z0JBQTFCOztZQUNBLE9BQVEsS0FBSyxpQkFBaUIsS0FBQyxFQUFFLE1BQU07WUFDdkMsUUFBUSxNQUFNLE9BQU8sS0FBSyxpQkFBaUIsS0FBQyxFQUFFLE1BQU07O2VBRXhELEtBQUMsY0FBYzs7SUFFbkIsd0JBQWU7O3NCQUVBOzs7O2VBRVgsS0FBQyxjQUFjLEtBQUssaUJBQWlCLEtBQUMsRUFBRSxNQUFNOztJQUVsRDs7OztzQkFFZSxLQUFDLEVBQUU7Ozs7c0JBQ0gsS0FBQyxFQUFFOzs7O1lBRVgsT0FBTyxLQUFLLGtCQUFrQixLQUFDLEVBQUUsV0FBVyxLQUFDOzttQkFDNUMsS0FBQyxhQUFhOzs7SUFFdEI7Ozs7c0JBRWUsS0FBQyxFQUFFOzs7O1FBRWQ7UUFDQTs0QkFDWSxLQUFDLEVBQUU7OztZQUFYO1lBQ0EsV0FBVyxLQUFLLEtBQUssYUFBYTtZQUNsQyxRQUFRLEtBQUssS0FBSyxVQUFVOztRQUVoQyxLQUFDLFdBQVc7ZUFDWixLQUFDLGNBQWM7O0lBRW5COzs7O3NCQUVlLEtBQUMsRUFBRTs7OztZQUVYLE9BQU8sS0FBSyxpQkFBaUIsS0FBQyxFQUFFLFdBQVcsS0FBQzs7WUFDM0MsS0FBQyxXQUFXO21CQUNaLEtBQUMsY0FBYyxLQUFLLFVBQVU7OztJQUV0Qzs7OztzQkFFZSxLQUFDLEVBQUU7Ozs7UUFFZCxNQUFNLEtBQUM7WUFFSixPQUFPLEtBQUssa0JBQWtCLEtBQUMsRUFBRSxXQUFXOzt3QkFFeEMsS0FBSyxVQUFVLE9BQVU7O2dCQUN4QixPQUFPLEtBQUssa0JBQWtCLEtBQUMsRUFBRSxXQUFXLEtBQUssWUFBWTs7Z0JBQzlEOztnQkFDQyxLQUFDLFdBQVc7dUJBQ1osS0FBQyxjQUFjLEtBQUssVUFBVTs7OztJQUUxQzs7OztZQUVPLE9BQU8sS0FBSyxrQkFBa0IsS0FBQyxFQUFFLFdBQVcsS0FBQzs7aUJBQ3JDLEtBQUssa0JBQWtCLEtBQUMsRUFBRSxXQUFXOztnQkFDeEMsS0FBQyxtQkFBbUI7Z0JBQ3BCLEtBQUMsVUFBVSxLQUFLLFVBQVU7Ozs7ZUFHbEMsS0FBQzs7SUFFTDs7OztZQUVPLE9BQU8sS0FBSyxrQkFBa0IsS0FBQyxFQUFFLFdBQVcsS0FBQzs7aUJBQ3JDLEtBQUssa0JBQWtCLEtBQUMsRUFBRSxXQUFXOztnQkFDeEMsS0FBQyxtQkFBbUI7Z0JBQ3BCLEtBQUMsVUFBVSxLQUFLLFVBQVU7Ozs7ZUFHbEMsS0FBQzs7SUFFTDs7OztzQkFFZSxLQUFDLEVBQUU7Ozs7WUFFWCxPQUFPLEtBQUssaUJBQWlCLEtBQUMsRUFBRSxXQUFXLEtBQUM7O1lBQzNDLEtBQUMsbUJBQW1CO21CQUNwQixLQUFDLFVBQVUsS0FBSyxVQUFVOzs7SUFFbEM7Ozs7c0JBRWUsS0FBQyxFQUFFOzs7O1FBRWQsTUFBTSxLQUFDO1lBRUosT0FBTyxLQUFLLGtCQUFrQixLQUFDLEVBQUUsV0FBVzs7d0JBRXhDLEtBQUssVUFBVSxPQUFVOztnQkFDeEIsT0FBTyxLQUFLLGtCQUFrQixLQUFDLEVBQUUsV0FBVyxLQUFLLFlBQVk7O2dCQUM5RDs7Z0JBQ0MsS0FBQyxtQkFBbUI7dUJBQ3BCLEtBQUMsVUFBVSxLQUFLLFVBQVU7Ozs7SUFFdEMsb0NBQTJCOzs7O3NCQUVaLEtBQUMsRUFBRTs7OztRQUVkLE9BQUEsY0FBQSxNQUFPLEtBQUM7WUFFTCxPQUFPLEtBQUssaUJBQWlCLEtBQUMsRUFBRSxXQUFXOzttQkFDMUMsS0FBQyxlQUFlLEtBQUssVUFBVTs7O0lBRXZDLG9DQUEyQjs7OztzQkFFWixLQUFDLEVBQUU7Ozs7UUFFZCxPQUFBLGNBQUEsTUFBTyxLQUFDO1lBRUwsT0FBTyxLQUFLLGtCQUFrQixLQUFDLEVBQUUsV0FBVzs7d0JBQ3hDLEtBQUssVUFBVSxPQUFVOztnQkFDeEIsT0FBTyxLQUFLLGtCQUFrQixLQUFDLEVBQUUsV0FBVyxLQUFLLFlBQVk7O2dCQUM5RDs7dUJBQ0MsS0FBQyxlQUFlLEtBQUssVUFBVTs7OztJQUUzQyxxQkFBWTs7ZUFFUixLQUFDLGVBQWUsS0FBSyxhQUFhOztJQUV0Qyx1QkFBYzs7OztRQUVWLE1BQU0sS0FBSyxhQUFhO1FBRXhCLGFBQWEsS0FBQzs0QkFDUzthQUFUOztZQUFWO2dCQUNHLEtBQUssWUFBWSxVQUFVOztnQkFDMUIsV0FBVyxPQUFPLE1BQU07Z0JBQ3hCLEtBQUMsY0FBYzt1QkFDYjs7O2VBQ1Y7O0lBRUosaURBQXdDOztRQUVwQyxLQUFDLG9CQUFvQjtlQUNyQixLQUFDLGtCQUFrQjs7SUFFdkIsOEJBQXFCOzs7O1FBRWpCLGFBQWEsS0FBQztRQUVkLFdBQVcsS0FBSztlQUVoQixLQUFDLGNBQWM7O0lBRW5CLDZCQUFvQjs7ZUFBUSxLQUFDLG9CQUFvQixLQUFLLGFBQWE7O0lBRW5FLHNCQUFhLEdBQUU7Ozs7WUFFUixNQUFNLEtBQUsseUJBQXlCLEtBQUMsRUFBRSxNQUFNLEtBQUssSUFBSSxFQUFFOztZQUN2RCxLQUFDLHVDQUF1Qzs7ZUFDNUM7O0lBRUoscUJBQVksR0FBRTs7OztZQUVQLFFBQVEsS0FBSyx3QkFBd0IsS0FBQyxFQUFFLE1BQU0sS0FBSyxJQUFJLEVBQUU7O1lBQ3hELEtBQUMsdUNBQXVDOztlQUM1Qzs7SUFFSixxQkFBWTs7UUFFUixLQUFBLFlBQUEsSUFBSyxLQUFDLGFBQWE7YUFDaEIsS0FBSyxLQUFBLElBQUksS0FBQyxFQUFFLE1BQU07O1lBQ2pCLEtBQUMsUUFBUSxFQUFFLElBQUksS0FBQyxFQUFFLE1BQU0sR0FBRyxPQUFPOztlQUN0Qzs7SUFFSix5QkFBZ0I7O1FBRVosS0FBQSxZQUFBLElBQUssS0FBQyxhQUFhO2VBQ25CLEtBQUMsV0FBVyxJQUFFOztJQUVsQix5QkFBZ0I7O1FBRVosS0FBQSxZQUFBLElBQUssS0FBQyxhQUFhO2VBQ25CLEtBQUMsV0FBVyxJQUFFOztJQUVsQjs7OztRQUVJLGFBQWEsS0FBSyx1QkFBdUIsS0FBQyxFQUFFLE1BQU0sS0FBQyxFQUFFO2lGQUVuRCxXQUFXLFdBQVUsS0FBQyxFQUFFLFFBQVEsU0FBaEMsV0FBVyxXQUFVLEtBQUMsRUFBRSxRQUFRO2VBRWxDLEtBQUMsY0FBYyxXQUFXOztJQUU5Qjs7OztRQUVJLFdBQVcsRUFBRSxFQUFFLEtBQUssTUFBTSxLQUFDLEVBQUUsTUFBTSxLQUFDLEVBQUUsTUFBTSxTQUFPLElBQUksS0FBQyxFQUFFLE1BQU0sU0FBTztvQkFFcEUsUUFBVyxLQUFDLEVBQUU7O21CQUNiLEtBQUM7Ozs7bUJBRUQsS0FBQyxjQUFjOzs7SUFFdkI7Ozs7VUFFSyxRQUFRLGNBQWMsS0FBSywrQkFBK0IsS0FBQyxFQUFFLE1BQU0sS0FBQyxFQUFFLFFBQVEsS0FBQyxFQUFFO1FBRWxGLEtBQUMsY0FBYztlQUNmLEtBQUMsV0FBVyxTQUFRLEtBQUs7O0lBRTdCOzs7O1VBRUssUUFBUSxjQUFjLEtBQUssaUNBQWlDLEtBQUMsRUFBRSxNQUFNLEtBQUMsRUFBRSxRQUFRLEtBQUMsRUFBRTtRQUVwRixLQUFDLGNBQWM7ZUFDZixLQUFDLFdBQVcsU0FBUSxLQUFLOztJQUU3Qjs7ZUFBb0IsS0FBSyxrQkFBa0IsS0FBQyxFQUFFLE1BQU0sS0FBQyxFQUFFOztJQUN2RDs7ZUFBb0IsS0FBSyxrQkFBa0IsS0FBQyxFQUFFLE1BQU0sS0FBQyxFQUFFOztJQUV2RDs7dUJBRTZCLEtBQUMsRUFBRTs7bUJBQTFCLEtBQUMsRUFBRTs7ZUFFTCxLQUFLLHVCQUF1QixLQUFDLEVBQUUsTUFBTSxLQUFDLEVBQUUsUUFBUTs7SUFFcEQ7O3VCQUU2QixLQUFDLEVBQUU7O21CQUExQixLQUFDLEVBQUU7O2VBQ0wsS0FBQzs7SUFFTDs7OztRQUVJOzRCQUNXLEtBQUMsRUFBRTs7O1lBQVY7Z0JBQ0csTUFBTSxLQUFLLHdCQUF3QixLQUFDLEVBQUUsTUFBTTs7Z0JBQzNDLE9BQU8sS0FBSzs7O2VBQ3BCOztJQUVKOztlQUVJLEtBQUssa0JBQWtCLEtBQUMsRUFBRSxNQUFNLEtBQUM7O0lBRXJDOztlQUVJLEtBQUMsRUFBRSxXQUFXLFdBQVUsS0FBTSxLQUFDLEVBQUUsV0FBVyxHQUFHLE9BQU0sS0FBQyxFQUFFLFdBQVcsR0FBRzs7SUFFMUUseUJBQWdCOzs7OzRCQUVLLEtBQUMsRUFBRTs7O1lBQWhCO2dCQUNHLFVBQVUsT0FBTSxLQUFNLFVBQVUsT0FBTTs7Z0JBQ3JDOztpQkFDRCxVQUFVLE1BQU0sS0FBQSxLQUFLLFVBQVU7O3VCQUM1Qjs7O2VBQ1Y7O0lBRUosOEJBQXFCOzs7OzRCQUVBLEtBQUMsRUFBRTs7O1lBQWhCO2lCQUNHLFVBQVUsTUFBTSxLQUFBLEtBQUssVUFBVTs7dUJBQzVCLEtBQUssZ0JBQWdCLEtBQUMsRUFBRSxNQUFNOzs7ZUFDeEM7O0lBRUosa0NBQXlCOzs7OzRCQUVKLEtBQUMsRUFBRTs7O1lBQWhCO2lCQUNHLFVBQVUsTUFBTSxLQUFBLEtBQUssVUFBVTs7d0JBQ3hCLEtBQUssZ0JBQWdCLEtBQUMsRUFBRSxNQUFNOzs7ZUFDNUM7O0lBRUosNkJBQW9COzs7OzRCQUVDLEtBQUMsRUFBRTs7O1lBQWhCO2lCQUNHLFVBQVUsTUFBTSxLQUFBLEtBQUssVUFBVTs7Z0JBQzlCLE9BQU8sS0FBSyxnQkFBZ0IsS0FBQyxFQUFFLE1BQU07b0JBQzNCOzsyQkFBUjs7O2dCQUNLLFVBQVUsS0FBSzs7dUJBQXhCOzs7ZUFDTjs7SUFFSiw0QkFBbUI7Ozs7NEJBRUUsS0FBQyxFQUFFOzs7WUFBaEI7Z0JBQ1UsVUFBVSxPQUFNOzt1QkFBeEI7OztlQUVOOztJQUVKOzt1QkFFYSxLQUFDLEVBQUU7O21CQUNSLEtBQUM7OztJQUVUOzt1QkFFYSxLQUFDLEVBQUU7O21CQUNSLEtBQUM7OztJQUVUOztZQUVPLEtBQUMsRUFBRSxRQUFRLFNBQVM7O21CQUNuQixLQUFDLFlBQVksS0FBQzs7O0lBRXRCOzswQkFFVSxLQUFDLEVBQUUsMEJBQW9CLEtBQUMsRUFBRSxlQUFjLEtBQUMsRUFBRSxRQUFRLFNBQVM7O0lBRXRFOztZQUVvQixLQUFDLEVBQUUsUUFBUSxTQUFPLGdCQUFXLEtBQUMsRUFBRTs7WUFBaEQsS0FBQzs7UUFDRCxLQUFDO1FBQ0QsS0FBQztlQUNELEtBQUM7O0lBRUwsdUNBQThCLFFBQU0sR0FBRSxPQUFLOzs7O1FBRXZDLFNBQVMsS0FBQztRQUVWLFNBQVMsU0FBUyxPQUFPLFNBQU8sS0FBSyxPQUFPO1FBQzVDO2FBQ0ksSUFBSyxPQUFJLE9BQU87O1lBQ2hCLEtBQUssY0FBVSxPQUFPLFFBQVEsSUFBSSxPQUFPOztRQUU3QyxPQUFPLEtBQUssS0FBSztVQUVoQixNQUFNLFdBQVcsS0FBSyxzQkFBc0IsS0FBQyxFQUFFLE1BQU0sS0FBSyxLQUFDLEVBQUU7UUFFOUQsS0FBQyxTQUFTO1FBQ1YsS0FBQztlQUNELEtBQUMsV0FBVzs7SUFFaEI7Ozs7UUFFSSxTQUFTLEtBQUMsRUFBRTtzQkFFSDs7WUFDTCxTQUFTLEtBQUssdUJBQXVCLEtBQUMsRUFBRSxNQUFNLEtBQUMsRUFBRTs7UUFFckQsU0FBUyxLQUFLLGdCQUFnQixLQUFDLEVBQUUsTUFBTTtRQUV2QyxRQUFRLE9BQU8sZUFBSzs7bUJBQVEsS0FBSyxpQkFBaUIsS0FBQyxFQUFFLE1BQU07O1FBRTNELFNBQVMsTUFBTSxjQUFLOzttQkFBUzs7UUFFN0IsT0FBTyxlQUFNLEdBQUU7O21CQUFNLEVBQUUsY0FBYzs7b0JBRWpCLFFBQVc7O1lBQS9CLE9BQU87O1VBRU4sTUFBTSxjQUFjLEtBQUsseUJBQXlCLEtBQUMsRUFBRSxNQUFNLE9BQU87UUFFbkUsVUFBVSxLQUFLLHFCQUFxQjtRQUVwQyxLQUFDLFNBQVM7UUFDVixLQUFDLGNBQWM7ZUFDZixLQUFDLFdBQVc7O0lBRWhCOzs7O3NCQUVlLEtBQUMsRUFBRTs7OztRQUVkLFVBQVUsS0FBSyxnQ0FBZ0MsS0FBQyxFQUFFLFdBQVcsS0FBQyxFQUFFO1VBRS9ELE1BQU0sV0FBVyxXQUFXLEtBQUssc0NBQXNDLEtBQUMsRUFBRSxNQUFNLEtBQUMsRUFBRSxXQUFXLEtBQUMsRUFBRSxRQUFRO1FBRTFHLEtBQUMsU0FBUztRQUNWLEtBQUMsY0FBYztlQUNmLEtBQUMsV0FBVzs7SUFFaEI7Ozs7UUFFSSxVQUFVLEtBQUssZ0NBQWdDLEtBQUMsRUFBRSxXQUFXLEtBQUMsRUFBRTtVQUUvRCxNQUFNLFdBQVcsV0FBVyxLQUFLLHdDQUF3QyxLQUFDLEVBQUUsTUFBTSxLQUFDLEVBQUUsV0FBVyxLQUFDLEVBQUUsUUFBUTtRQUU1RyxLQUFDLFNBQVM7UUFDVixLQUFDLGNBQWM7ZUFDZixLQUFDLFdBQVcifQ==
//# sourceURL=../../../../kode/ked/edit/act/select.kode
