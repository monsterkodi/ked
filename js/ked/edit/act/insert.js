var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import belt from "../tool/belt.js"

import mode from "../mode.js"

export default function ()
{
    return {insert:(function (text)
    {
        var cursors, lines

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
        if ((this.rectree != null))
        {
            return this.popoTab(1)
        }
        return this.insert('\t')
    }).bind(this),shiftTab:(function ()
    {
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5zZXJ0LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L2FjdC9pbnNlcnQua29kZSJdLCJtYXBwaW5ncyI6Ijs7T0FDYSxVQUFBO0lBQU07O09BQ0EsV0FBWjs7T0FDWSxXQUFBOzs7O1lBSWYsa0JBQVE7Ozs7UUFFSixPQUFPLEtBQUssT0FBTyxLQUFFO2FBRWhCLEtBQUMsb0JBQWEsS0FBQyxnQkFBZ0I7Ozs7dUJBRTNCLEtBQUMsRUFBRTs7Z0JBQ29CLFNBQVE7O3VCQUFsQyxLQUFDOztZQUNILEtBQUM7O1VBRUosTUFBTSxXQUFXLEtBQUMsMkJBQTJCO1VBQzdDLE1BQU0sV0FBVyxLQUFLLHNCQUFzQixNQUFNLEtBQUs7UUFFeEQsS0FBQyxrQkFBa0I7UUFFbkIsS0FBQztRQUNELEtBQUMsU0FBVztRQUNaLEtBQUMsV0FBVyxLQUFDLG9CQUFvQjtlQUVqQyxLQUFLLFdBQVc7a0JBRXBCOzthQUVvQixLQUFDOzttQkFBZixLQUFDLFFBQVE7O2VBQ1gsS0FBQyxPQUFPO2tCQUVaOzthQUVxQixLQUFDOzttQkFBaEIsS0FBQyxRQUFROztlQUNYLEtBQUM7a0JBRUw7Ozs7VUFFSyxNQUFNLFFBQVEsY0FBYyxLQUFLLHVDQUF1QyxLQUFDLEVBQUUsTUFBTSxLQUFDLEVBQUUsUUFBUSxLQUFDLEVBQUU7UUFFaEcsS0FBQztRQUNELEtBQUMsU0FBYztRQUNmLEtBQUMsY0FBYztlQUNmLEtBQUMsV0FBYztrQkFFbkIsNkJBQW1CLFNBQVE7Ozs7VUFFdEIsTUFBTSxRQUFRLEtBQUssdUJBQXVCLEtBQUMsRUFBRSxNQUFNLEtBQUMsRUFBRSxXQUFXLFFBQVE7UUFFMUUsS0FBQyxTQUFjO1FBQ2YsS0FBQztlQUNELEtBQUMsV0FBYztrQkFFbkIsNkJBQW1COzs7O3NCQUVGOzttQkFBWDs7UUFFRixTQUFTLE1BQU0sUUFBUSxlQUFNLEdBQUU7O21CQUFNLEVBQUUsS0FBRyxFQUFFOztRQUU1QyxRQUFRLEtBQUMsRUFBRSxNQUFNLGNBQUs7O21CQUFNOzthQUV4QixJQUFLLE9BQU8sU0FBTyxRQUFHOztjQUNyQixNQUFNLE1BQU0sU0FBUyxPQUFPO1lBQzdCLFFBQVEsWUFBTSxVQUFJLHFCQUFBLFlBQU8sT0FBTyxPQUFPLE9BQU8sWUFBTSxRQUFNOztRQUU5RCxtQkFBVTs7Z0NBRXFCOzs7Z0JBQXRCO2dCQUFNO2dCQUFNO29CQUNELElBQUk7O29CQUFoQjs7b0JBQ0csS0FBSyxRQUFNOztvQkFDVixLQUFLLE1BQU0sU0FBTzs7OztvQkFFbEIsSUFBSSxnQkFBWSxJQUFFLGNBQVUsRUFBRSxNQUFNLFNBQU87OzttQkFFbkQ7O1FBRUosT0FBTyxNQUFNLFNBQU87UUFFcEIscUJBQVk7Ozs7WUFDUixjQUFVLEVBQUUsTUFBTSxPQUFPLElBQUk7OEJBQ3RCLEVBQUUsS0FBSyxXQUFXLE1BQU0sSUFBSSxJQUFJLElBQUk7O1FBRS9DLHVCQUFjOzs7O1lBRVYsS0FBSyxVQUFVLElBQUksR0FBRyxJQUFJO1lBQzFCLEtBQUssVUFBVSxJQUFJLEdBQUcsSUFBSTtnQkFFdkIsR0FBRyxLQUFLLEdBQUcsT0FBTyxHQUFHLE9BQU0sR0FBRyxNQUFPLEdBQUcsS0FBSyxHQUFHOzt3QkFDOUMsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRzs7Ozt3QkFFckIsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRzs7O1FBRTlCLFVBQWEsS0FBQyxFQUFFLFFBQVEsY0FBUTs7bUJBQVEsU0FBVzs7UUFDbkQsYUFBYSxLQUFDLEVBQUUsV0FBVyxjQUFLOzttQkFBUSxXQUFXOztRQUNuRCxhQUFhLEtBQUMsRUFBRSxXQUFXLGNBQUs7O21CQUFRLFdBQVc7O1FBRW5ELEtBQUM7UUFDRCxLQUFDLFNBQVM7UUFDVixLQUFDLFdBQVc7UUFDWixLQUFDLGNBQWM7ZUFDZixLQUFDLGNBQWMifQ==
//# sourceURL=../../../../kode/ked/edit/act/insert.kode
