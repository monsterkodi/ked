var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import belt from "../tool/belt.js"

import mode from "../mode.js"

export default function ()
{
    return {insert:(function (text)
    {
        var cursors, lines, _12_21_

        text = mode.insert(this,text)
        if ((this.rectree != null) && this.insertIntoSheet(text))
        {
            return
        }
        if (!_k_.empty(this.s.selections))
        {
            if (text === '\t')
            {
                return this.indentSelectedLines()
            }
            this.deleteSelection()
        }
        ;[lines,cursors] = this.linesAndCursorsWithoutGaps(text)
        ;[lines,cursors] = belt.insertTextAtPositions(lines,text,cursors)
        this.recordNovimInsert(text)
        this.clearHighlights()
        this.setLines(lines)
        this.setCursors(this.cursorsWithAffinity(cursors))
        return mode.postInsert(this)
    }).bind(this),insertTab:(function ()
    {
        var _31_32_

        if ((this.rectree != null))
        {
            return this.popoTab(1)
        }
        return this.insert('\t')
    }).bind(this),shiftTab:(function ()
    {
        var _36_33_

        if ((this.rectree != null))
        {
            return this.popoTab(-1)
        }
        return this.deindentSelectedOrCursorLines()
    }).bind(this),insertAsciiHeaderForSelectionOrWordAtCursor:(function ()
    {
        var cursors, lines, selections

        ;[lines,cursors,selections] = belt.insertAsciiHeaderForPositionsAndRanges(this.s.lines,this.s.cursors,this.s.selections)
        this.clearHighlights()
        this.setLines(lines)
        this.setSelections(selections)
        return this.setCursors(cursors)
    }).bind(this),surroundSelection:(function (trigger, pair)
    {
        var lines, posl

        ;[lines,posl] = belt.insertSurroundAtRanges(this.s.lines,this.s.selections,trigger,pair)
        this.setLines(lines)
        this.setSelections([])
        return this.setCursors(posl)
    }).bind(this),replaceLineRanges:(function (edits)
    {
        var adjust, clampPos, clampRange, count, cursors, highlights, i, lines, maxY, segls, selections, sorted, start

        if (_k_.empty(edits))
        {
            return this
        }
        sorted = edits.slice().sort(function (a, b)
        {
            return a[0] - b[0]
        })
        lines = this.s.lines.map(function (l)
        {
            return l
        })
        for (i = sorted.length - 1; i >= 0; i--)
        {
            ;[start,count,segls] = sorted[i]
            lines = lines.slice(0, typeof start === 'number' ? start : -1).concat(segls).concat(lines.slice(start + count))
        }
        adjust = function (y)
        {
            var list = _k_.list(sorted)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                start = list[_a_][0]
                count = list[_a_][1]
                segls = list[_a_][2]
                if (y < start)
                {
                    continue
                }
                if (y >= start + count)
                {
                    y += segls.length - count
                }
                else
                {
                    y = start + _k_.min(y - start,_k_.max(0,segls.length - 1))
                }
            }
            return y
        }
        maxY = lines.length - 1
        clampPos = function (pos)
        {
            var y

            y = _k_.clamp(0,maxY,(adjust(pos[1])))
            return [_k_.clamp(0,belt.lineLength(lines[y]),pos[0]),y]
        }
        clampRange = function (rng)
        {
            var p1, p2

            p1 = clampPos([rng[0],rng[1]])
            p2 = clampPos([rng[2],rng[3]])
            if (p1[1] > p2[1] || (p1[1] === p2[1] && p1[0] > p2[0]))
            {
                return [p2[0],p2[1],p1[0],p1[1]]
            }
            else
            {
                return [p1[0],p1[1],p2[0],p2[1]]
            }
        }
        cursors = this.s.cursors.map(function (pos)
        {
            return clampPos(pos)
        })
        selections = this.s.selections.map(function (rng)
        {
            return clampRange(rng)
        })
        highlights = this.s.highlights.map(function (rng)
        {
            return clampRange(rng)
        })
        this.pushState()
        this.setSegls(lines)
        this.setCursors(cursors)
        this.setSelections(selections)
        return this.setHighlights(highlights)
    }).bind(this)}
};

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5zZXJ0LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L2FjdC9pbnNlcnQua29kZSJdLCJtYXBwaW5ncyI6Ijs7T0FDYSxVQUFBO0lBQU07O09BQ0EsV0FBWjs7T0FDWSxXQUFBOzs7O1lBSWYsa0JBQVE7Ozs7UUFFSixPQUFPLEtBQUssT0FBTyxLQUFFO2FBRWhCLEtBQUMsb0JBQWEsS0FBQyxnQkFBZ0I7Ozs7dUJBRTNCLEtBQUMsRUFBRTs7Z0JBQ29CLFNBQVE7O3VCQUFsQyxLQUFDOztZQUNILEtBQUM7O1VBRUosTUFBTSxXQUFXLEtBQUMsMkJBQTJCO1VBQzdDLE1BQU0sV0FBVyxLQUFLLHNCQUFzQixNQUFNLEtBQUs7UUFFeEQsS0FBQyxrQkFBa0I7UUFFbkIsS0FBQztRQUNELEtBQUMsU0FBVztRQUNaLEtBQUMsV0FBVyxLQUFDLG9CQUFvQjtlQUVqQyxLQUFLLFdBQVc7a0JBRXBCOzs7O2FBRW9CLEtBQUM7O21CQUFmLEtBQUMsUUFBUTs7ZUFDWCxLQUFDLE9BQU87a0JBRVo7Ozs7YUFFcUIsS0FBQzs7bUJBQWhCLEtBQUMsUUFBUTs7ZUFDWCxLQUFDO2tCQUVMOzs7O1VBRUssTUFBTSxRQUFRLGNBQWMsS0FBSyx1Q0FBdUMsS0FBQyxFQUFFLE1BQU0sS0FBQyxFQUFFLFFBQVEsS0FBQyxFQUFFO1FBRWhHLEtBQUM7UUFDRCxLQUFDLFNBQWM7UUFDZixLQUFDLGNBQWM7ZUFDZixLQUFDLFdBQWM7a0JBRW5CLDZCQUFtQixTQUFROzs7O1VBRXRCLE1BQU0sUUFBUSxLQUFLLHVCQUF1QixLQUFDLEVBQUUsTUFBTSxLQUFDLEVBQUUsV0FBVyxRQUFRO1FBRTFFLEtBQUMsU0FBYztRQUNmLEtBQUM7ZUFDRCxLQUFDLFdBQWM7a0JBRW5CLDZCQUFtQjs7OztzQkFFRjs7bUJBQVg7O1FBRUYsU0FBUyxNQUFNLFFBQVEsZUFBTSxHQUFFOzttQkFBTSxFQUFFLEtBQUcsRUFBRTs7UUFFNUMsUUFBUSxLQUFDLEVBQUUsTUFBTSxjQUFLOzttQkFBTTs7YUFFeEIsSUFBSyxPQUFPLFNBQU8sUUFBRzs7Y0FDckIsTUFBTSxNQUFNLFNBQVMsT0FBTztZQUM3QixRQUFRLFlBQU0sVUFBSSxxQkFBQSxZQUFPLE9BQU8sT0FBTyxPQUFPLFlBQU0sUUFBTTs7UUFFOUQsbUJBQVU7O2dDQUVxQjs7O2dCQUF0QjtnQkFBTTtnQkFBTTtvQkFDRCxJQUFJOztvQkFBaEI7O29CQUNHLEtBQUssUUFBTTs7b0JBQ1YsS0FBSyxNQUFNLFNBQU87Ozs7b0JBRWxCLElBQUksZ0JBQVksSUFBRSxjQUFVLEVBQUUsTUFBTSxTQUFPOzs7bUJBRW5EOztRQUVKLE9BQU8sTUFBTSxTQUFPO1FBRXBCLHFCQUFZOzs7O1lBQ1IsY0FBVSxFQUFFLE1BQU0sT0FBTyxJQUFJOzhCQUN0QixFQUFFLEtBQUssV0FBVyxNQUFNLElBQUksSUFBSSxJQUFJOztRQUUvQyx1QkFBYzs7OztZQUVWLEtBQUssVUFBVSxJQUFJLEdBQUcsSUFBSTtZQUMxQixLQUFLLFVBQVUsSUFBSSxHQUFHLElBQUk7Z0JBRXZCLEdBQUcsS0FBSyxHQUFHLE9BQU8sR0FBRyxPQUFNLEdBQUcsTUFBTyxHQUFHLEtBQUssR0FBRzs7d0JBQzlDLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUc7Ozs7d0JBRXJCLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUc7OztRQUU5QixVQUFhLEtBQUMsRUFBRSxRQUFRLGNBQVE7O21CQUFRLFNBQVc7O1FBQ25ELGFBQWEsS0FBQyxFQUFFLFdBQVcsY0FBSzs7bUJBQVEsV0FBVzs7UUFDbkQsYUFBYSxLQUFDLEVBQUUsV0FBVyxjQUFLOzttQkFBUSxXQUFXOztRQUVuRCxLQUFDO1FBQ0QsS0FBQyxTQUFTO1FBQ1YsS0FBQyxXQUFXO1FBQ1osS0FBQyxjQUFjO2VBQ2YsS0FBQyxjQUFjIn0=
//# sourceURL=../../../../kode/ked/edit/act/insert.kode
