var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

import belt from "../tool/belt.js"
import sue from "../tool/sue.js"

export default function ()
{
    return {sueAt:(function (pos)
    {
        var area, areas, i, x, y, _13_23_

        areas = ((_13_23_=this.s.sue) != null ? _13_23_ : [])
        if (_k_.empty(areas))
        {
            return
        }
        ;[x,y] = pos
        for (i = areas.length - 1; i >= 0; i--)
        {
            area = areas[i]
            if (area.y === y && area.x <= x)
            {
                return area
            }
        }
    }).bind(this),sueOnLine:(function (li)
    {
        var area, areas, byLine, _28_18_, _33_31_, _36_19_

        areas = this.s.sue
        if (!(areas != null ? areas.length : undefined))
        {
            return []
        }
        this.sueLines = ((_28_18_=this.sueLines) != null ? _28_18_ : new WeakMap)
        byLine = this.sueLines.get(areas)
        if (!byLine)
        {
            byLine = []
            var list = _k_.list(areas)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                area = list[_a_]
                byLine[area.y] = ((_33_31_=byLine[area.y]) != null ? _33_31_ : [])
                byLine[area.y].push(area)
            }
            this.sueLines.set(areas,byLine)
        }
        return ((_36_19_=byLine[li]) != null ? _36_19_ : [])
    }).bind(this),setSue:(function (x, y, value)
    {
        var areas, _40_23_

        areas = ((_40_23_=this.s.sue) != null ? _40_23_ : [])
        return this.changeSue(areas.concat([{x:x,y:y,value:value}]))
    }).bind(this),changeSue:(function (areas)
    {
        this.s = this.s.set('sue',areas)
        this.rowCache = null
        this.r = []
        this.pushState()
        return this.emit('sue.changed')
    }).bind(this),loadSue:(function (areas)
    {
        areas = (areas != null ? areas : [])
        this.loadWrapAreas(areas.filter(function (a)
        {
            return a.value[0] === sue.WRAP
        }))
        this.s = this.s.set('sue',areas.filter(function (a)
        {
            return a.value[0] !== sue.WRAP
        }))
        this.rowCache = null
        this.clearHistory()
        return this.emit('sue.changed')
    }).bind(this),applySueAreas:(function (next)
    {
        var areas, _63_23_

        areas = ((_63_23_=this.s.sue) != null ? _63_23_ : [])
        if (_k_.eql(next, areas))
        {
            return
        }
        return this.changeSue(next)
    }).bind(this),clearSueForRanges:(function (ranges)
    {
        var areas, cut, _70_21_, _72_23_

        if ((this.rectree != null))
        {
            return
        }
        areas = ((_72_23_=this.s.sue) != null ? _72_23_ : [])
        if (_k_.empty(areas) || _k_.empty(ranges))
        {
            return
        }
        ranges = belt.splitLineRanges(this.s.lines,ranges,false)
        cut = sue.rangesCutFromAreasInLines(ranges,areas,this.s.lines)
        if (_k_.eql(cut, areas))
        {
            return
        }
        return this.changeSue(cut)
    }).bind(this),toggleSueFlag:(function (flag)
    {
        var next, ranges, _85_21_, _92_56_

        if ((this.rectree != null))
        {
            return
        }
        ranges = this.selectionsOrCursorWordRanges()
        if (_k_.empty(ranges))
        {
            return
        }
        ranges = belt.splitLineRanges(this.s.lines,ranges,false)
        next = sue.rangesWithToggledFlag(ranges,(((_92_56_=this.s.sue) != null ? _92_56_ : [])),this.s.lines,flag)
        if (_k_.eql(next, this.s.sue))
        {
            return
        }
        return this.changeSue(next)
    }).bind(this),stepScales:(function (delta)
    {
        var areas, indices, lines, next, piece, runs, _100_21_, _102_23_

        if ((this.rectree != null))
        {
            return
        }
        areas = ((_102_23_=this.s.sue) != null ? _102_23_ : [])
        next = areas
        if (_k_.empty(this.s.selections))
        {
            indices = belt.lineIndicesForPositions(this.s.cursors)
            next = sue.areasWithSteppedLineScales(areas,indices,delta,this.lineScale)
        }
        else
        {
            lines = []
            runs = []
            var list = _k_.list(belt.splitLineRanges(this.s.lines,this.s.selections,false))
            for (var _b_ = 0; _b_ < list.length; _b_++)
            {
                piece = list[_b_]
                if (belt.isFullLineRange(this.s.lines,piece))
                {
                    if (!(_k_.in(piece[1],lines)))
                    {
                        lines.push(piece[1])
                    }
                }
                else
                {
                    runs.push(piece)
                }
            }
            next = sue.areasWithSteppedLineScales(next,lines,delta,this.lineScale)
            next = sue.areasWithSteppedRunsInLines(next,runs,delta,this.s.lines)
        }
        return this.applySueAreas(next)
    }).bind(this),clearScales:(function ()
    {
        var areas, indices, next, piece, run, _125_21_, _127_23_

        if ((this.rectree != null))
        {
            return
        }
        areas = ((_127_23_=this.s.sue) != null ? _127_23_ : [])
        indices = belt.lineIndicesForRangesOrPositions(this.s.selections,this.s.cursors)
        next = sue.areasWithoutLineScales(areas,indices)
        var list = _k_.list(belt.splitLineRanges(this.s.lines,this.s.selections,false))
        for (var _c_ = 0; _c_ < list.length; _c_++)
        {
            piece = list[_c_]
            if (belt.isFullLineRange(this.s.lines,piece))
            {
                continue
            }
            var list1 = _k_.list(sue.runsForLine(next,this.s.lines,piece[1]))
            for (var _d_ = 0; _d_ < list1.length; _d_++)
            {
                run = list1[_d_]
                if (run[0] <= piece[0] && piece[2] <= run[1])
                {
                    next = sue.areasWithoutRun(next,piece[1],run[0],run[1])
                    break
                }
            }
        }
        return this.applySueAreas(next)
    }).bind(this),lineCells:(function (li, line)
    {
        return sue.cellPositionsForLine([(line != null ? line : this.s.lines[li])],0,this.lineRuns(li))
    }).bind(this),lineRuns:(function (li)
    {
        var _145_33_, _145_36_

        if (!((_145_33_=this.cells.screen) != null ? (_145_36_=_145_33_.t) != null ? _145_36_.textSizing : undefined : undefined))
        {
            return []
        }
        if (this.lineScale(li) !== 1)
        {
            return []
        }
        return this.scaleRunsForLine(li)
    }).bind(this),scaleRunsForLine:(function (y)
    {
        var areas

        areas = this.sueOnLine(y)
        if (!areas.length)
        {
            return []
        }
        return sue.runsForLine(areas,this.s.lines,y)
    }).bind(this),clearSueAtCursorOrSelection:(function ()
    {
        var ranges

        if (ranges = this.selectionsOrCursorWordRanges())
        {
            return this.clearSueForRanges(ranges)
        }
    }).bind(this),sueColorAtSelection:(function (layer)
    {
        var area, code, fg, rng

        fg = layer === 'fg'
        var list = _k_.list(this.s.selections)
        for (var _e_ = 0; _e_ < list.length; _e_++)
        {
            rng = list[_e_]
            if (area = this.sueAt([rng[0],rng[1]]))
            {
                ;[code] = area.value
                if (code === sue.FG_BG_COLOR)
                {
                    return area.value[(fg ? 3 : 4)]
                }
                if (fg && code === sue.FG_COLOR)
                {
                    return area.value[3]
                }
                if (!fg && code === sue.BG_COLOR)
                {
                    return area.value[3]
                }
            }
        }
        return null
    }).bind(this)}
};

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3VlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L2FjdC9zdWUua29kZSJdLCJtYXBwaW5ncyI6Ijs7T0FDYyxXQUFQO09BQVksVUFBWjs7OztZQVNILGlCQUFPOzs7O1FBRUgsa0JBQVEsS0FBQyxFQUFFO3NCQUNBOzs7O1VBRVYsRUFBRSxLQUFLO2FBRUosSUFBSyxNQUFNLFNBQU8sUUFBRzs7WUFDckIsT0FBTyxNQUFNO2dCQUNWLEtBQUssTUFBSyxLQUFNLEtBQUssS0FBSzs7dUJBQ3ZCOzs7a0JBRWQscUJBQVc7Ozs7UUFFUCxRQUFRLEtBQUMsRUFBRTtjQUNDLGdCQUFBLE1BQU87Ozs7UUFFbkIsS0FBQyxxQkFBRCxLQUFDLGtDQUFnQjtRQUNqQixTQUFTLEtBQUMsU0FBUyxJQUFJO2FBQ2hCOztZQUNIO2dDQUNZOzs7Z0JBQVI7Z0JBQ0EsT0FBTyxLQUFLLGVBQVosT0FBTyxLQUFLO2dCQUNaLE9BQU8sS0FBSyxHQUFHLEtBQUs7O1lBQ3hCLEtBQUMsU0FBUyxJQUFJLE1BQU07O3lCQUN4QixPQUFPO2tCQUVYLGtCQUFRLEdBQUUsR0FBRTs7OztRQUVSLGtCQUFRLEtBQUMsRUFBRTtlQUNYLEtBQUMsVUFBVSxNQUFNLFNBQVMsRUFBRyxFQUFFLEVBQUcsRUFBRSxNQUFPO2tCQUUvQyxxQkFBVzs7UUFFUCxLQUFDLElBQUksS0FBQyxFQUFFLElBQUksTUFBTTtRQUNsQixLQUFDLFdBQVc7UUFDWixLQUFDO1FBQ0QsS0FBQztlQUNELEtBQUMsS0FBSztrQkFFVixtQkFBUzs7UUFFTCxTQUFBLGdCQUFBO1FBRUEsS0FBQyxjQUFjLE1BQU0saUJBQVE7O21CQUFNLEVBQUUsTUFBTSxPQUFNLElBQUk7O1FBQ3JELEtBQUMsSUFBSSxLQUFDLEVBQUUsSUFBSSxNQUFNLE1BQU0saUJBQVE7O21CQUFNLEVBQUUsTUFBTSxPQUFNLElBQUk7O1FBQ3hELEtBQUMsV0FBVztRQUNaLEtBQUM7ZUFDRCxLQUFDLEtBQUs7a0JBRVYseUJBQWU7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
//# sourceURL=../../../../kode/ked/edit/act/sue.kode
