var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

import kxk from "../../../kxk.js"
let kstr = kxk.kstr
let kseg = kxk.kseg
let immutable = kxk.immutable

import belt from "../tool/belt.js"

import mode from "../mode.js"

export default function ()
{
    return {delete:(function (type, jump)
    {
        var base, ci, cursor, cursors, dc, info, line, lines, minBeforeWs, remembered, remove, rng, seenLines, unit, x, y

        if (_k_.in(type,['back','next']) && !_k_.empty(this.s.selections))
        {
            return this.deleteSelection()
        }
        if (type === 'back' && !jump)
        {
            this.recordNovimBackspace()
        }
        lines = this.s.lines.map(function (l)
        {
            return l
        })
        cursors = this.allCursors()
        if (cursors.length === 1 && _k_.in(type,['back','next']) && belt.isLinesPosOutside(lines,cursors[0]))
        {
            return this.setMainCursor(belt.lineLength(lines[cursors[0][1]]),cursors[0][1])
        }
        if (type === 'back')
        {
            minBeforeWs = Infinity
            var list = _k_.list(cursors)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                cursor = list[_a_]
                rng = belt.rangeOfWhitespaceLeftToPos(lines,cursor)
                minBeforeWs = _k_.min(minBeforeWs,rng[2] - rng[0])
            }
        }
        seenLines = {}
        remembered = []
        for (ci = cursors.length - 1; ci >= 0; ci--)
        {
            cursor = cursors[ci]
            ;[x,y] = cursor
            line = lines[y]
            remove = 1
            dc = 0
            switch (type)
            {
                case 'eol':
                    line = line.slice(0, typeof x === 'number' ? x : -1)
                    break
                case 'back':
                    if (x === 0)
                    {
                        if (cursors.length === 1)
                        {
                            if (y <= 0)
                            {
                                return
                            }
                            y -= 1
                            x = lines[y].length
                            remove = 2
                            line = kseg.join(lines[y],line)
                            cursor[0] = x
                            cursor[1] = y
                        }
                    }
                    else
                    {
                        if (jump)
                        {
                            if (rng = belt.rangeOfWordOrWhitespaceLeftToPos(lines,cursor))
                            {
                                dc = rng[2] - rng[0]
                            }
                            else
                            {
                                dc = 1
                            }
                        }
                        else
                        {
                            info = null
                            if (!seenLines[y])
                            {
                                info = this.scaledIndentOf(y)
                            }
                            if (info && x <= info.n)
                            {
                                seenLines[y] = true
                                base = belt.baseStop(info.base,'back')
                                dc = _k_.min(x,_k_.max(0,info.n - belt.scaledIndent(base,1,info.scale)))
                                if (dc === info.n - belt.scaledIndent(base,1,info.scale))
                                {
                                    remembered.push([y,base])
                                }
                            }
                            else if (minBeforeWs > 1)
                            {
                                unit = this.indentUnit(y)
                                dc = x % unit
                                if (dc === 0)
                                {
                                    dc = unit
                                }
                                dc = _k_.min(minBeforeWs,dc)
                            }
                            else
                            {
                                dc = 1
                            }
                        }
                        if (x <= line.length)
                        {
                            line = kseg.join(line.slice(0, x - dc),line.slice(x))
                        }
                    }
                    break
                case 'next':
                    if (x === lines[y].length)
                    {
                        if (cursors.length === 1)
                        {
                            if (y >= lines.length - 1)
                            {
                                return
                            }
                            x = lines[y].length
                            remove = 2
                            line = kseg.join(line,lines[y + 1])
                            cursor[0] = x
                            cursor[1] = y
                        }
                    }
                    else
                    {
                        if (jump)
                        {
                            if (rng = belt.rangeOfWordOrWhitespaceRightToPos(lines,cursor))
                            {
                                dc = rng[2] - rng[0]
                                line = kseg.join(line.slice(0, typeof x === 'number' ? x : -1),line.slice(x + dc))
                            }
                        }
                        else
                        {
                            dc = 1
                            line = kseg.join(line.slice(0, typeof x === 'number' ? x : -1),line.slice(x + dc))
                        }
                        cursor[0] += dc
                    }
                    break
            }

            belt.moveCursorsInSameLineBy(cursors,cursor,-dc)
            lines.splice(y,remove,line)
        }
        this.clearHighlights()
        if (!_k_.empty(remembered))
        {
            this.begin()
        }
        this.setLines(lines)
        this.setCursors(cursors)
        if (!_k_.empty(remembered))
        {
            this.rememberBases(remembered)
            return this.end()
        }
    }).bind(this),deleteSelection:(function ()
    {
        if (mode.deleteSelection(this))
        {
            return
        }
        return this.deleteRanges(this.allSelections(),this.allCursors())
    }).bind(this),deleteRanges:(function (rngs, posl, linewise = true)
    {
        var cursors, lines

        if (_k_.empty(rngs))
        {
            return
        }
        posl = (posl != null ? posl : this.allCursors())
        if (!this.beginIndex)
        {
            this.pushState()
        }
        ;[lines,cursors] = belt.deleteLineRangesAndAdjustPositions(this.s.lines,rngs,posl,linewise)
        this.deselect()
        this.clearHighlights()
        this.setLines(lines)
        return this.setCursors(cursors)
    }).bind(this)}
};

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGVsLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L2FjdC9kZWwua29kZSJdLCJtYXBwaW5ncyI6Ijs7T0FDYSxVQUFBO0lBQU07SUFBSztJQUFLOztPQUNWLFdBQVo7O09BQ1ksV0FBQTs7OztZQUlqQixrQkFBUSxNQUFLOzs7O21CQUVpQixNQUFTLE9BQU8sdUJBQWtCLEtBQUMsRUFBRTs7bUJBQTNELEtBQUM7O1lBRXdCLFNBQVEsV0FBZTs7WUFBbEQsS0FBQzs7UUFFRCxRQUFRLEtBQUMsRUFBRSxNQUFNLGNBQUs7O21CQUFNOztRQUU1QixVQUFVLEtBQUM7WUFFUixRQUFRLFdBQVUsWUFBTSxNQUFTLE9BQU8sWUFBWSxLQUFLLGtCQUFrQixNQUFNLFFBQVE7O21CQUN0RixLQUFDLGNBQWMsS0FBSyxXQUFXLE1BQU0sUUFBUSxHQUFHLEtBQUssUUFBUSxHQUFHOztZQUVuRSxTQUFROztZQUNQLGNBQWM7Z0NBQ0E7OztnQkFBVjtnQkFDQSxNQUFNLEtBQUssMkJBQTJCLE1BQU07Z0JBQzVDLHNCQUFrQixZQUFZLElBQUksS0FBRyxJQUFJOzs7UUFFakQ7UUFDQTthQUVJLEtBQU0sUUFBUSxTQUFPLFNBQUc7O1lBRXhCLFNBQVMsUUFBUTtjQUVoQixFQUFFLEtBQUs7WUFFUixPQUFPLE1BQU07WUFFYixTQUFTO1lBQ1QsS0FBSztvQkFFRTs7cUJBRUg7b0JBQVMsT0FBTyxXQUFLLFVBQUksaUJBQUE7O3FCQUV6Qjt3QkFDTyxNQUFLOzs0QkFDRCxRQUFRLFdBQVU7O2dDQUNaLEtBQUs7Ozs7NEJBQ1YsS0FBSzs0QkFDTCxJQUFJLE1BQU0sR0FBRzs0QkFDYixTQUFTOzRCQUNULE9BQU8sS0FBSyxLQUFLLE1BQU0sR0FBRzs0QkFDMUIsT0FBTyxLQUFLOzRCQUNaLE9BQU8sS0FBSzs7Ozs7NEJBRWI7O2dDQUNJLE1BQU0sS0FBSyxpQ0FBaUMsTUFBTTs7Z0NBQ2pELEtBQUssSUFBSSxLQUFLLElBQUk7Ozs7Z0NBRWxCLEtBQUs7Ozs7OzRCQUVULE9BQU87aUNBQzBCLFVBQVU7O2dDQUEzQyxPQUFPLEtBQUMsZUFBZTs7Z0NBQ3BCLFFBQVMsS0FBSyxLQUFLOztnQ0FDbEIsVUFBVSxLQUFLO2dDQUNmLE9BQU8sS0FBSyxTQUFTLEtBQUssS0FBSztnQ0FDL0IsYUFBVyxVQUFNLEVBQUUsS0FBSyxJQUFFLEtBQUssYUFBYSxLQUFLLEVBQUUsS0FBSztvQ0FDNUIsT0FBTSxLQUFLLElBQUUsS0FBSyxhQUFhLEtBQUssRUFBRSxLQUFLOztvQ0FBdkUsV0FBVyxNQUFNLEVBQUU7OztxQ0FDZixjQUFjOztnQ0FDbEIsT0FBTyxLQUFDLFdBQVc7Z0NBQ25CLEtBQUssSUFBSTtvQ0FDSSxPQUFNOztvQ0FBbkIsS0FBSzs7Z0NBQ0wsYUFBUyxZQUFZOzs7O2dDQUVyQixLQUFLOzs7NEJBRVYsS0FBSyxLQUFLOzs0QkFDVCxPQUFPLEtBQUssS0FBSyxXQUFLLEdBQUksSUFBRSxJQUFJLFdBQUs7Ozs7cUJBRWpEO3dCQUNPLE1BQUssTUFBTSxHQUFHOzs0QkFDVixRQUFRLFdBQVU7O2dDQUNaLEtBQUssTUFBTSxTQUFPOzs7OzRCQUN2QixJQUFJLE1BQU0sR0FBRzs0QkFDYixTQUFTOzRCQUNULE9BQU8sS0FBSyxLQUFLLEtBQUssTUFBTSxJQUFFOzRCQUM5QixPQUFPLEtBQUs7NEJBQ1osT0FBTyxLQUFLOzs7Ozs0QkFFYjs7Z0NBQ0ksTUFBTSxLQUFLLGtDQUFrQyxNQUFNOztnQ0FDbEQsS0FBSyxJQUFJLEtBQUssSUFBSTtnQ0FDbEIsT0FBTyxLQUFLLEtBQUssV0FBSyxVQUFJLGlCQUFBLFFBQUcsV0FBSyxJQUFFOzs7Ozs0QkFFeEMsS0FBSzs0QkFDTCxPQUFPLEtBQUssS0FBSyxXQUFLLFVBQUksaUJBQUEsUUFBRyxXQUFLLElBQUU7O3dCQUN4QyxPQUFPLE1BQU07Ozs7O1lBRXpCLEtBQUssd0JBQXdCLFFBQVEsUUFBUTtZQUU3QyxNQUFNLE9BQU8sRUFBRSxPQUFPOztRQUUxQixLQUFDO3VCQUNpQjs7WUFBbEIsS0FBQzs7UUFDRCxLQUFDLFNBQVc7UUFDWixLQUFDLFdBQVc7dUJBQ0g7O1lBQ0wsS0FBQyxjQUFjO21CQUNmLEtBQUM7O2tCQUVYOztZQUVXLEtBQUssZ0JBQWdCOzs7O2VBRTFCLEtBQUMsYUFBYSxLQUFDLGdCQUFnQixLQUFDO2tCQUV0Qyx3QkFBYyxNQUFLLE1BQUssV0FBUzs7OztzQkFFaEI7Ozs7UUFFWCxRQUFBLGVBQUEsT0FBUSxLQUFDO2FBRVcsS0FBQzs7WUFBckIsS0FBQzs7VUFFQSxNQUFNLFdBQVcsS0FBSyxtQ0FBbUMsS0FBQyxFQUFFLE1BQU0sS0FBSyxLQUFLO1FBRTdFLEtBQUM7UUFDRCxLQUFDO1FBQ0QsS0FBQyxTQUFXO2VBQ1osS0FBQyxXQUFXIn0=
