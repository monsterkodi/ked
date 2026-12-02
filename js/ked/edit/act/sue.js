var _k_ = {empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, max: function () { var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

import belt from "../tool/belt.js"
import sue from "../tool/sue.js"

export default function ()
{
    return {sueAt:(function (pos)
    {
        var area, areas, i, x, y, _8_23_

        areas = ((_8_23_=this.s.sue) != null ? _8_23_ : [])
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
    }).bind(this),setSue:(function (x, y, value)
    {
        var areas, _20_23_

        areas = ((_20_23_=this.s.sue) != null ? _20_23_ : [])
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
        var areas, _43_23_

        areas = ((_43_23_=this.s.sue) != null ? _43_23_ : [])
        if (_k_.eql(next, areas))
        {
            return
        }
        return this.changeSue(next)
    }).bind(this),clearSueForRanges:(function (ranges)
    {
        var areas, cut, _50_21_, _52_23_

        if ((this.rectree != null))
        {
            return
        }
        areas = ((_52_23_=this.s.sue) != null ? _52_23_ : [])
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
        var next, ranges, _65_21_, _72_56_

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
        next = sue.rangesWithToggledFlag(ranges,(((_72_56_=this.s.sue) != null ? _72_56_ : [])),this.s.lines,flag)
        if (_k_.eql(next, this.s.sue))
        {
            return
        }
        return this.changeSue(next)
    }).bind(this),stepScales:(function (delta)
    {
        var areas, indices, lines, next, piece, runs, _80_21_, _82_23_

        if ((this.rectree != null))
        {
            return
        }
        areas = ((_82_23_=this.s.sue) != null ? _82_23_ : [])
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
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                piece = list[_a_]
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
        var areas, indices, next, piece, run, _105_21_, _107_23_

        if ((this.rectree != null))
        {
            return
        }
        areas = ((_107_23_=this.s.sue) != null ? _107_23_ : [])
        indices = belt.lineIndicesForRangesOrPositions(this.s.selections,this.s.cursors)
        next = sue.areasWithoutLineScales(areas,indices)
        var list = _k_.list(belt.splitLineRanges(this.s.lines,this.s.selections,false))
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            piece = list[_b_]
            if (belt.isFullLineRange(this.s.lines,piece))
            {
                continue
            }
            var list1 = _k_.list(sue.runsForLine(next,this.s.lines,piece[1]))
            for (var _c_ = 0; _c_ < list1.length; _c_++)
            {
                run = list1[_c_]
                if (run[0] <= piece[0] && piece[2] <= run[1])
                {
                    next = sue.areasWithoutRun(next,piece[1],run[0],run[1])
                    break
                }
            }
        }
        return this.applySueAreas(next)
    }).bind(this),lineCell:(function (x, li, cells)
    {
        var cx, k, scale

        scale = this.lineScale(li)
        ;[k,cx] = this.rowCol(x,li,cells)
        return [cx * scale,k * scale]
    }).bind(this),rowCol:(function (x, li, cells)
    {
        var cx, lastIndex

        cells = (cells != null ? cells : sue.cellPositionsForLine(this.s.lines,li,[]))
        lastIndex = cells.length - 1
        cx = (x <= lastIndex ? cells[x] : cells[lastIndex] + x - lastIndex)
        return [0,cx]
    }).bind(this),posInRow:(function (li, k, col)
    {
        var c, cells, end, gi, stop

        cells = sue.cellPositionsForLine(this.s.lines,li,[])
        end = this.s.lines[li].length
        c = _k_.max(0,col)
        stop = end
        gi = 0
        while (gi < stop && cells[gi + 1] <= c)
        {
            gi += 1
        }
        if (gi === end)
        {
            gi += c - cells[gi]
        }
        return gi
    }).bind(this),viewX:(function (li)
    {
        return this.s.view[0]
    }).bind(this),rowDelta:(function (pos, delta)
    {
        return delta
    }).bind(this),scaleRunsForLine:(function (y)
    {
        var areas, _158_23_

        areas = ((_158_23_=this.s.sue) != null ? _158_23_ : [])
        if (_k_.empty(areas))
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
        for (var _d_ = 0; _d_ < list.length; _d_++)
        {
            rng = list[_d_]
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3VlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L2FjdC9zdWUua29kZSJdLCJtYXBwaW5ncyI6Ijs7T0FDYyxXQUFQO09BQVksVUFBWjs7OztZQUlILGlCQUFPOzs7O1FBRUgsaUJBQVEsS0FBQyxFQUFFO3NCQUNBOzs7O1VBRVYsRUFBRSxLQUFLO2FBRUosSUFBSyxNQUFNLFNBQU8sUUFBRzs7WUFDckIsT0FBTyxNQUFNO2dCQUNWLEtBQUssTUFBSyxLQUFNLEtBQUssS0FBSzs7dUJBQ3ZCOzs7a0JBRWQsa0JBQVEsR0FBRSxHQUFFOzs7O1FBRVIsa0JBQVEsS0FBQyxFQUFFO2VBQ1gsS0FBQyxVQUFVLE1BQU0sU0FBUyxFQUFHLEVBQUUsRUFBRyxFQUFFLE1BQU87a0JBRS9DLHFCQUFXOztRQUVQLEtBQUMsSUFBSSxLQUFDLEVBQUUsSUFBSSxNQUFNO1FBQ2xCLEtBQUMsV0FBVztRQUNaLEtBQUM7UUFDRCxLQUFDO2VBQ0QsS0FBQyxLQUFLO2tCQUVWLG1CQUFTOztRQUVMLFNBQUEsZ0JBQUE7UUFFQSxLQUFDLGNBQWMsTUFBTSxpQkFBUTs7bUJBQU0sRUFBRSxNQUFNLE9BQU0sSUFBSTs7UUFDckQsS0FBQyxJQUFJLEtBQUMsRUFBRSxJQUFJLE1BQU0sTUFBTSxpQkFBUTs7bUJBQU0sRUFBRSxNQUFNLE9BQU0sSUFBSTs7UUFDeEQsS0FBQyxXQUFXO1FBQ1osS0FBQztlQUNELEtBQUMsS0FBSztrQkFFVix5QkFBZTs7OztRQUVYLGtCQUFRLEtBQUMsRUFBRTtvQkFDTixNQUFTOzs7O2VBRWQsS0FBQyxVQUFVO2tCQUVmLDZCQUFtQjs7OzthQUVWLEtBQUM7Ozs7UUFFTixrQkFBUSxLQUFDLEVBQUU7c0JBQ0Esb0JBQWU7Ozs7UUFFMUIsU0FBUyxLQUFLLGdCQUFnQixLQUFDLEVBQUUsTUFBTSxPQUFPO1FBRTlDLE1BQU0sSUFBSSwwQkFBMEIsT0FBTyxNQUFNLEtBQUMsRUFBRTtvQkFFL0MsS0FBUTs7OztlQUViLEtBQUMsVUFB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
//# sourceURL=../../../../kode/ked/edit/act/sue.kode
