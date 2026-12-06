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
    }).bind(this),setSul:(function (areas)
    {
        return this.set('sul',areas)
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
        var areas, _65_23_

        areas = ((_65_23_=this.s.sue) != null ? _65_23_ : [])
        if (_k_.eql(next, areas))
        {
            return
        }
        return this.changeSue(next)
    }).bind(this),clearSueForRanges:(function (ranges)
    {
        var areas, cut, _74_23_

        if ((this.rectree != null))
        {
            return
        }
        areas = ((_74_23_=this.s.sue) != null ? _74_23_ : [])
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
        var next, ranges, _94_56_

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
        next = sue.rangesWithToggledFlag(ranges,(((_94_56_=this.s.sue) != null ? _94_56_ : [])),this.s.lines,flag)
        if (_k_.eql(next, this.s.sue))
        {
            return
        }
        return this.changeSue(next)
    }).bind(this),stepScales:(function (delta)
    {
        var areas, indices, lines, next, piece, runs, _104_25_

        if ((this.rectree != null))
        {
            return
        }
        areas = ((_104_25_=this.s.sue) != null ? _104_25_ : [])
        next = areas
        indices = []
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
            indices = lines
            next = sue.areasWithSteppedLineScales(next,lines,delta,this.lineScale)
            next = sue.areasWithSteppedRunsInLines(next,runs,delta,this.s.lines)
        }
        return this.applyScaledAreas(next,indices)
    }).bind(this),applyScaledAreas:(function (next, indices)
    {
        var bases, olds

        olds = indices.map((function (y)
        {
            return this.lineScale(y)
        }).bind(this))
        bases = indices.map((function (y)
        {
            return this.lineBase(y)
        }).bind(this))
        this.begin()
        this.applySueAreas(next)
        this.reindentScaledLines(indices,olds,bases)
        return this.end()
    }).bind(this),lineBase:(function (li)
    {
        var area

        var list = _k_.list(this.sueOnLine(li))
        for (var _c_ = 0; _c_ < list.length; _c_++)
        {
            area = list[_c_]
            if (area.value[0] === sue.LINE_SCALE)
            {
                return area.value[4]
            }
        }
    }).bind(this),reindentScaledLines:(function (indices, olds, bases)
    {
        var cursors, i, lines, remembered, scale, selections, shifts, y

        if (!this.indentScaled())
        {
            return
        }
        shifts = []
        remembered = []
        var list = _k_.list(indices)
        for (i = 0; i < list.length; i++)
        {
            y = list[i]
            scale = this.lineScale(y)
            if (scale !== olds[i])
            {
                shifts.push([y,olds[i],scale,bases[i]])
            }
            else if ((bases[i] != null))
            {
                remembered.push([y,bases[i]])
            }
        }
        if (!_k_.empty(shifts))
        {
            ;[lines,selections,cursors,bases] = belt.reindentLinesAtIndices(this.s.lines,this.s.selections,this.s.cursors,shifts)
            remembered = remembered.concat(bases)
            this.setLines(lines)
            this.setSelections(selections)
            this.setCursors(cursors,{main:this.s.main})
        }
        if (_k_.empty(remembered))
        {
            return
        }
        return this.applySueAreas(sue.areasWithLineBases(this.s.sue,remembered))
    }).bind(this),clearScales:(function ()
    {
        var areas, indices, next, piece, run, _170_23_

        if ((this.rectree != null))
        {
            return
        }
        areas = ((_170_23_=this.s.sue) != null ? _170_23_ : [])
        indices = belt.lineIndicesForRangesOrPositions(this.s.selections,this.s.cursors)
        next = sue.areasWithoutLineScales(areas,indices)
        var list = _k_.list(belt.splitLineRanges(this.s.lines,this.s.selections,false))
        for (var _e_ = 0; _e_ < list.length; _e_++)
        {
            piece = list[_e_]
            if (belt.isFullLineRange(this.s.lines,piece))
            {
                continue
            }
            var list1 = _k_.list(sue.runsForLine(next,this.s.lines,piece[1]))
            for (var _f_ = 0; _f_ < list1.length; _f_++)
            {
                run = list1[_f_]
                if (run[0] <= piece[0] && piece[2] <= run[1])
                {
                    next = sue.areasWithoutRun(next,piece[1],run[0],run[1])
                    break
                }
            }
        }
        return this.applyScaledAreas(next,indices)
    }).bind(this),lineCells:(function (li, line)
    {
        return this.lineLayout(li,line).cells
    }).bind(this),lineRuns:(function (li)
    {
        var _188_33_, _188_36_

        if (!((_188_33_=this.cells.screen) != null ? (_188_36_=_188_33_.t) != null ? _188_36_.textSizing : undefined : undefined))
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
        for (var _10_ = 0; _10_ < list.length; _10_++)
        {
            rng = list[_10_]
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3VlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L2FjdC9zdWUua29kZSJdLCJtYXBwaW5ncyI6Ijs7T0FDYyxXQUFQO09BQVksVUFBWjs7OztZQVNILGlCQUFPOzs7O1FBRUgsa0JBQVEsS0FBQyxFQUFFO3NCQUNBOzs7O1VBRVYsRUFBRSxLQUFLO2FBRUosSUFBSyxNQUFNLFNBQU8sUUFBRzs7WUFDckIsT0FBTyxNQUFNO2dCQUNWLEtBQUssTUFBSyxLQUFNLEtBQUssS0FBSzs7dUJBQ3ZCOzs7a0JBRWQscUJBQVc7Ozs7UUFFUCxRQUFRLEtBQUMsRUFBRTtjQUNDLGdCQUFBLE1BQU87Ozs7UUFFbkIsS0FBQyxxQkFBRCxLQUFDLGtDQUFnQjtRQUNqQixTQUFTLEtBQUMsU0FBUyxJQUFJO2FBQ2hCOztZQUNIO2dDQUNZOzs7Z0JBQVI7Z0JBQ0EsT0FBTyxLQUFLLGVBQVosT0FBTyxLQUFLO2dCQUNaLE9BQU8sS0FBSyxHQUFHLEtBQUs7O1lBQ3hCLEtBQUMsU0FBUyxJQUFJLE1BQU07O3lCQUN4QixPQUFPO2tCQUVYLGtCQUFRLEdBQUUsR0FBRTs7OztRQUVSLGtCQUFRLEtBQUMsRUFBRTtlQUNYLEtBQUMsVUFBVSxNQUFNLFNBQVMsRUFBRyxFQUFFLEVBQUcsRUFBRSxNQUFPO2tCQUUvQyxxQkFBVzs7UUFFUCxLQUFDLElBQUksS0FBQyxFQUFFLElBQUksTUFBTTtRQUNsQixLQUFDLFdBQVc7UUFDWixLQUFDO1FBQ0QsS0FBQztlQUNELEtBQUMsS0FBSztrQkFFVixrQkFBUTs7ZUFBUyxLQUFDLElBQUksTUFBTTtrQkFFNUIsbUJBQVM7O1FBRUwsU0FBQSxnQkFBQTtRQUVBLEtBQUMsY0FBYyxNQUFNLGlCQUFROzttQkFBTSxFQUFFLE1BQU0sT0FBTSxJQUFJOztRQUNyRCxLQUFDLElBQUksS0FBQyxFQUFFLElBQUksTUFBTSxNQUFNLGlCQUFROzttQkFBTSxFQUFFLE1BQU0sT0FBTSxJQUFJOztRQUN4RCxLQUFDLFdBQVc7UUFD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
