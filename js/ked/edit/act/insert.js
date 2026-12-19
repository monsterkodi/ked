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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5zZXJ0LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L2FjdC9pbnNlcnQua29kZSJdLCJtYXBwaW5ncyI6Ijs7T0FDYSxVQUFBO0lBQU07SUFBSzs7T0FDTCxXQUFaOztPQUNZLFdBQUE7Ozs7WUFJZixrQkFBUTs7OztRQUVKLE9BQU8sS0FBSyxPQUFPLEtBQUU7YUFFZixLQUFDLG9CQUFhLEtBQUMsZ0JBQWdCOzs7O3VCQUU1QixLQUFDLEVBQUU7O2dCQUNvQixTQUFROzt1QkFBbEMsS0FBQzs7WUFDSCxLQUFDOztVQUVKLE1BQU0sV0FBVyxLQUFDLDJCQUEyQjtVQUM3QyxNQUFNLFdBQVcsS0FBSyxzQkFBc0IsTUFBTSxLQUFLLFFBQVEsS0FBQyxXQUFXLFFBQVEsR0FBRztRQUV2RixLQUFDLGtCQUFrQjtRQUVuQixLQUFDO1FBQ0QsS0FBQyxTQUFXO1FBQ1osS0FBQyxXQUFXLEtBQUMsb0JBQW9CO2VBRWpDLEtBQUssV0FBVztrQkFFcEI7O2FBRW9CLEtBQUM7O21CQUFmLEtBQUMsUUFBUTs7WUFDTCxLQUFDOzs7O2VBQ1AsS0FBQyxPQUFPO2tCQUVaOzs7O3VCQUVxQixLQUFDLEVBQUU7O21CQUFsQjs7YUFDYSxLQUFDOzttQkFBZDs7WUFDUyxLQUFLLE9BQU8sS0FBRSxVQUFTOzttQkFBaEM7O1VBRUQsTUFBTSxXQUFXLEtBQUMsMkJBQTJCO1FBRTlDLFFBQVEsUUFBUSxlQUFLOzs7O1lBQ2pCLE9BQU8sS0FBQyxlQUFlLEVBQUU7b0JBQ3pCLFFBQVMsRUFBRSxNQUFNLEtBQUssSUFBSSxPQUFPOzthQUV0QixNQUFNLGVBQU07O3VCQUFNOzs7bUJBQS9COztZQUNTLE1BQU0sS0FBSyxRQUFRLGNBQUs7O3VCQUFNLEVBQUU7Z0JBQUssU0FBUyxRQUFROzttQkFBL0Q7O1FBRUY7UUFDQTs0QkFFVzthQUFMOztZQUFGO2dCQUNHLE1BQU07O2dCQUNMLE9BQU8sS0FBSyxTQUFTLE1BQU0sR0FBRyxLQUFLO2dCQUNuQyxPQUFPLEtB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
