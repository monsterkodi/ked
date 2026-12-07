var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let kutil = kxk.kutil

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
        ;[lines,cursors] = belt.insertTextAtPositions(lines,text,cursors,this.indentUnit(cursors[0][1]))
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
        if (this.scaledTab())
        {
            return
        }
        return this.insert('\t')
    }).bind(this),scaledTab:(function ()
    {
        var base, bases, c, counts, cursors, i, infos, lines, unit

        if (!_k_.empty(this.s.selections))
        {
            return false
        }
        if (!this.indentScaled())
        {
            return false
        }
        if (mode.insert(this,'\t') !== '\t')
        {
            return false
        }
        ;[lines,cursors] = this.linesAndCursorsWithoutGaps('\t')
        infos = cursors.map((function (c)
        {
            var info

            info = this.scaledIndentOf(c[1])
            return (info && c[0] <= info.n ? info : null)
        }).bind(this))
        if (!infos.some(function (i)
            {
                return i
            }))
        {
            return false
        }
        if (kutil.uniq(cursors.map(function (c)
            {
                return c[1]
            })).length < cursors.length)
        {
            return false
        }
        counts = []
        bases = []
        var list = _k_.list(cursors)
        for (i = 0; i < list.length; i++)
        {
            c = list[i]
            if (infos[i])
            {
                base = belt.baseStop(infos[i].base,'tab')
                counts.push(belt.scaledIndent(base,1,infos[i].scale) - infos[i].n)
                bases.push([c[1],base])
            }
            else
            {
                unit = this.indentUnit(c[1])
                counts.push(unit - c[0] % unit)
            }
        }
        ;[lines,cursors] = belt.insertSpacesAtPositions(lines,cursors,counts)
        this.recordNovimInsert('\t')
        this.clearHighlights()
        this.begin()
        this.setLines(lines)
        this.setCursors(this.cursorsWithAffinity(cursors))
        this.rememberBases(bases)
        this.end()
        mode.postInsert(this)
        return true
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
            for (var _b_ = 0; _b_ < list.length; _b_++)
            {
                start = list[_b_][0]
                count = list[_b_][1]
                segls = list[_b_][2]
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5zZXJ0LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L2FjdC9pbnNlcnQua29kZSJdLCJtYXBwaW5ncyI6Ijs7T0FDYSxVQUFBO0lBQU07SUFBSzs7T0FDTCxXQUFaOztPQUNZLFdBQUE7Ozs7WUFJZixrQkFBUTs7OztRQUVKLE9BQU8sS0FBSyxPQUFPLEtBQUU7YUFFaEIsS0FBQyxvQkFBYSxLQUFDLGdCQUFnQjs7Ozt1QkFFM0IsS0FBQyxFQUFFOztnQkFDb0IsU0FBUTs7dUJBQWxDLEtBQUM7O1lBQ0gsS0FBQzs7VUFFSixNQUFNLFdBQVcsS0FBQywyQkFBMkI7VUFDN0MsTUFBTSxXQUFXLEtBQUssc0JBQXNCLE1BQU0sS0FBSyxRQUFRLEtBQUMsV0FBVyxRQUFRLEdBQUc7UUFFdkYsS0FBQyxrQkFBa0I7UUFFbkIsS0FBQztRQUNELEtBQUMsU0FBVztRQUNaLEtBQUMsV0FBVyxLQUFDLG9CQUFvQjtlQUVqQyxLQUFLLFdBQVc7a0JBRXBCOzthQUVvQixLQUFDOzttQkFBZixLQUFDLFFBQVE7O1lBQ04sS0FBQzs7OztlQUNOLEtBQUMsT0FBTztrQkFFWjs7Ozt1QkFFcUIsS0FBQyxFQUFFOzttQkFBbEI7O2FBQ2EsS0FBQzs7bUJBQWQ7O1lBQ1MsS0FBSyxPQUFPLEtBQUUsVUFBUzs7bUJBQWhDOztVQUVELE1BQU0sV0FBVyxLQUFDLDJCQUEyQjtRQUU5QyxRQUFRLFFBQVEsZUFBSzs7OztZQUNqQixPQUFPLEtBQUMsZUFBZSxFQUFFO29CQUN6QixRQUFTLEVBQUUsTUFBTSxLQUFLLElBQUksT0FBTzs7YUFFdEIsTUFBTSxlQUFNOzt1QkFBTTs7O21CQUEvQjs7WUFDUyxNQUFNLEtBQUssUUFBUSxjQUFLOzt1QkFBTSxFQUFFO2dCQUFLLFNBQVMsUUFBUTs7bUJBQS9EOztRQUVGO1FBQ0E7NEJBRVc7YUFBTDs7WUFBRjtnQkFDRyxNQUFNOztnQkFDTCxPQUFPLEtBQUssU0FBUyxNQUFNLEdBQUcsS0FBSztnQkFDbkMsT0FBTyxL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
