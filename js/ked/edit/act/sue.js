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
    }).bind(this),linkAt:(function (pos)
    {
        var area, box, x, y

        if (_k_.empty(pos))
        {
            return
        }
        ;[x,y] = pos
        var list = _k_.list(this.sueOnLine(y).concat(this.areasOnLine(this.s.sul,y)))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
            if (area.value[0] !== sue.LINK)
            {
                continue
            }
            box = sue.boxForAreaAndLines(area,this.s.lines)
            if (!(box != null) || x < box.x || x >= box.x + box.w)
            {
                continue
            }
            return {x:box.x,y:box.y,w:box.w,h:box.h,target:box.values[0]}
        }
    }).bind(this),isLinkPaste:(function (text)
    {
        if ((this.rectree != null) || _k_.empty((this.s.selections)) || !sue.linkTarget(text))
        {
            return false
        }
        return !sue.linkTarget(this.textOfSelection())
    }).bind(this),linkSelections:(function (text)
    {
        var next, ranges, _45_51_

        ranges = belt.splitLineRanges(this.s.lines,this.s.selections,false)
        next = sue.rangesWithLink(ranges,(((_45_51_=this.s.sue) != null ? _45_51_ : [])),this.s.lines,sue.linkTarget(text))
        if (!(_k_.eql(next, this.s.sue)))
        {
            return this.changeSue(next)
        }
    }).bind(this),sueOnLine:(function (li)
    {
        return this.areasOnLine(this.s.sue,li)
    }).bind(this),areasOnLine:(function (areas, li)
    {
        var area, byLine, _54_18_, _59_31_, _62_19_

        if (!(areas != null ? areas.length : undefined))
        {
            return []
        }
        this.sueLines = ((_54_18_=this.sueLines) != null ? _54_18_ : new WeakMap)
        byLine = this.sueLines.get(areas)
        if (!byLine)
        {
            byLine = []
            var list = _k_.list(areas)
            for (var _b_ = 0; _b_ < list.length; _b_++)
            {
                area = list[_b_]
                byLine[area.y] = ((_59_31_=byLine[area.y]) != null ? _59_31_ : [])
                byLine[area.y].push(area)
            }
            this.sueLines.set(areas,byLine)
        }
        return ((_62_19_=byLine[li]) != null ? _62_19_ : [])
    }).bind(this),setSue:(function (x, y, value)
    {
        var areas, _66_23_

        areas = ((_66_23_=this.s.sue) != null ? _66_23_ : [])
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
        var areas, _93_23_

        areas = ((_93_23_=this.s.sue) != null ? _93_23_ : [])
        if (_k_.eql(next, areas))
        {
            return
        }
        return this.changeSue(next)
    }).bind(this),clearSueForRanges:(function (ranges)
    {
        var areas, cut, _102_23_

        if ((this.rectree != null))
        {
            return
        }
        areas = ((_102_23_=this.s.sue) != null ? _102_23_ : [])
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
        var next, ranges, _122_56_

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
        next = sue.rangesWithToggledFlag(ranges,(((_122_56_=this.s.sue) != null ? _122_56_ : [])),this.s.lines,flag)
        if (_k_.eql(next, this.s.sue))
        {
            return
        }
        return this.changeSue(next)
    }).bind(this),stepScales:(function (delta)
    {
        var areas, indices, lines, next, piece, runs, _132_25_

        if ((this.rectree != null))
        {
            return
        }
        areas = ((_132_25_=this.s.sue) != null ? _132_25_ : [])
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
            for (var _c_ = 0; _c_ < list.length; _c_++)
            {
                piece = list[_c_]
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
        for (var _d_ = 0; _d_ < list.length; _d_++)
        {
            area = list[_d_]
            if (area.value[0] === sue.LINE_SCALE)
            {
                return area.value[4]
            }
        }
    }).bind(this),scaledIndentOf:(function (y)
    {
        var area, base, explicit, n, scale, stored

        if (!this.indentScaled() || (this.rectree != null))
        {
            return
        }
        explicit = false
        var list = _k_.list(this.sueOnLine(y))
        for (var _e_ = 0; _e_ < list.length; _e_++)
        {
            area = list[_e_]
            if (area.value[0] === sue.LINE_SCALE)
            {
                explicit = true
            }
        }
        if (!explicit)
        {
            return
        }
        scale = this.lineScale(y)
        n = belt.numIndent(this.s.lines[y])
        stored = this.lineBase(y)
        base = ((stored != null) && belt.scaledIndent(stored,1,scale) === n ? stored : n * scale)
        return {scale:scale,n:n,base:base}
    }).bind(this),rememberBases:(function (bases)
    {
        if (_k_.empty(bases))
        {
            return
        }
        return this.applySueAreas(sue.areasWithLineBases(this.s.sue,bases))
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
        var areas, indices, next, piece, run, _221_23_

        if ((this.rectree != null))
        {
            return
        }
        areas = ((_221_23_=this.s.sue) != null ? _221_23_ : [])
        indices = belt.lineIndicesForRangesOrPositions(this.s.selections,this.s.cursors)
        next = sue.areasWithoutLineScales(areas,indices)
        var list = _k_.list(belt.splitLineRanges(this.s.lines,this.s.selections,false))
        for (var _10_ = 0; _10_ < list.length; _10_++)
        {
            piece = list[_10_]
            if (belt.isFullLineRange(this.s.lines,piece))
            {
                continue
            }
            var list1 = _k_.list(sue.runsForLine(next,this.s.lines,piece[1]))
            for (var _11_ = 0; _11_ < list1.length; _11_++)
            {
                run = list1[_11_]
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
        var _239_33_, _239_36_

        if (!((_239_33_=this.cells.screen) != null ? (_239_36_=_239_33_.t) != null ? _239_36_.textSizing : undefined : undefined))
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
        var cursor, link, ranges, _253_49_

        ranges = ((_253_49_=this.selectionsOrCursorWordRanges()) != null ? _253_49_ : [])
        if (_k_.empty(this.s.selections))
        {
            var list = _k_.list(this.allCursors())
            for (var _12_ = 0; _12_ < list.length; _12_++)
            {
                cursor = list[_12_]
                if (link = this.linkAt(cursor))
                {
                    ranges = ranges.concat([[link.x,link.y,link.x + link.w,link.y]])
                }
            }
        }
        return this.clearSueForRanges(ranges)
    }).bind(this),sueColorAtSelection:(function (layer)
    {
        var area, code, fg, rng

        fg = layer === 'fg'
        var list = _k_.list(this.s.selections)
        for (var _13_ = 0; _13_ < list.length; _13_++)
        {
            rng = list[_13_]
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3VlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L2FjdC9zdWUua29kZSJdLCJtYXBwaW5ncyI6Ijs7T0FDYyxXQUFQO09BQVksVUFBWjs7OztZQVNILGlCQUFPOzs7O1FBRUgsa0JBQVEsS0FBQyxFQUFFO3NCQUNBOzs7O1VBRVYsRUFBRSxLQUFLO2FBRUosSUFBSyxNQUFNLFNBQU8sUUFBRzs7WUFDckIsT0FBTyxNQUFNO2dCQUNWLEtBQUssTUFBSyxLQUFNLEtBQUssS0FBSzs7dUJBQ3ZCOzs7a0JBRWQsa0JBQVE7Ozs7c0JBRU87Ozs7VUFFVixFQUFFLEtBQUs7NEJBRUksS0FBQyxVQUFVLEdBQUcsT0FBTyxLQUFDLFlBQVksS0FBQyxFQUFFLElBQUk7OztZQUFqRDtnQkFDWSxLQUFLLE1BQU0sT0FBTSxJQUFJOztnQkFBakM7O1lBQ0EsTUFBTSxJQUFJLG1CQUFtQixLQUFLLEtBQUMsRUFBRTtrQkFDckIsZ0JBQVEsSUFBSSxJQUFJLEtBQUssS0FBSyxJQUFJLElBQUUsSUFBSTs7Z0JBQXBEOztvQkFDRSxFQUFFLElBQUksRUFBRSxFQUFFLElBQUksRUFBRSxFQUFFLElBQUksRUFBRSxFQUFFLElBQUksRUFBRSxPQUFPLElBQUksT0FBTzs7a0JBSTVELHVCQUFhOzthQUVFLEtBQUMsK0JBQWtCLEtBQUMsRUFBRSxpQkFBbUIsSUFBSSxXQUFXOzttQkFBakU7O2dCQUNFLElBQUksV0FBVyxLQUFDO2tCQUV4QiwwQkFBZ0I7Ozs7UUFFWixTQUFTLEtBQUssZ0JBQWdCLEtBQUMsRUFBRSxNQUFNLEtBQUMsRUFBRSxXQUFXO1FBQ3JELE9BQVMsSUFBSSxlQUFlLGtCQUFRLEtBQUMsRUFBRSw4QkFBVSxLQUFDLEVBQUUsTUFBTSxJQUFJLFdBQVc7c0JBQ2pELE1BQVMsS0FBQyxFQUFFOzttQkFBcEMsS0FBQyxVQUFVOztrQkFFZixxQkFBVzs7ZUFBTSxLQUFDLFlBQVksS0FBQyxFQUFFLElBQUk7a0JBRXJDLHVCQUFhLE9BQU07Ozs7Y0FFSCxnQkFBQSxNQUFPOzs7O1FBRW5CLEtBQUMscUJBQUQsS0FBQyxrQ0FBZ0I7UUFDakIsU0FBUyxLQUFDLFNBQVMsSUFBSTthQUNoQjs7WUFDSDtnQ0FDWTs7O2dCQUFSO2dCQUNBLE9BQU8sS0FBSyxlQUFaLE9BQU8sS0FBSztnQkFDWixPQUFPLEtBQUssR0FBRyxLQUFLOztZQUN4QixLQUFDLFNBQVMsSUFBSSxNQUFNOzt5QkFDeEIsT0FBTztrQkFFWCxrQkFBUSxHQUFFLEdBQUU7Ozs7UUFFUixrQkFBUSxLQUFDLEVBQUU7ZUFDWCxLQUFDLFVBQVUsTUFBTSxTQUFTLEVBQUcsRUFBRSxFQUFHLEVBQUUsTUFBTztrQkFFL0MscUJBQVc7O1FBRVAsS0FBQyxJQUFJLEtBQUMsRUFBRSxJQUFJLE1BQU07UUFDbEIsS0FBQyxXQUFXO1FBQ1osS0FBQztRQUNELEtBQUM7ZUFDRCxLQUFDLEtBQUs7a0JBRVYsa0JBQVE7O2VBRUosS0FBQyxJQUFJLE1BQU07a0JBRWYsbUJBQVM7O1FBRUwsU0FBQSxnQkFBQTtRQUVBLEtBQUMsY0FBYyxNQUFNLGlCQUFROzttQkFBTSxFQUFFLE1BQU0sT0FBTSxJQUFJOztRQUNyRCxLQUFDLElBQUksS0FBQyxFQUFFLElBQUksTUFBTSxNQUFNLGlCQUFROzttQkFBTSxFQUFFLE1BQU0sT0FBTSxJQUFJOztRQUN4RCxLQUFDLFdBQVc7UUFDWixLQUFDO2VBQ0QsS0FBQyxLQUFLO2tCQUVWLHlCQUFlOzs7O1FBRVgsa0JBQVEsS0FBQyxFQUFFO29CQUNOLE1BQVM7Ozs7ZUFFZCxLQUFDLFVBQVU7a0JBRWYsNkJBQW1COzs7O2FBRVYsS0FBQzs7OztRQUVOLG1CQUFRLEtBQUMsRUFBRTtzQkFDQSxvQkFBZTs7OztRQUUxQixTQUFTLEtBQUssZ0JBQWdCLEtBQUMsRUFBRSxNQUFNLE9BQU87UUFFOUMsTUFBTSxJQUFJLDBCQUEwQixPQUFPLE1BQU0sS0FBQyxFQUFFO29CQUUvQyxLQUFROzs7O2VBRWIsS0FBQyxVQUFVO2tCQUVmLHlCQUFlOzs7O2FBRU4sS0FBQzs7OztRQUVOLFNBQVMsS0FBQztzQkFDQzs7OztRQUVYLFNBQVMsS0FBSyxnQkFBZ0IsS0FBQyxFQUFFLE1BQU0sT0FBTztRQUU5QyxPQUFPLElBQUksc0JBQXNCLG1CQUFRLEtBQUMsRUFBRSwrQkFBVSxLQUFDLEVBQUUsTUFBTTtvQkFFMUQsTUFBUyxLQUFDLEVBQUU7Ozs7ZUFFakIsS0FBQyxVQUFVO2tCQUVmLHNCQUFZOzs7O2FBRUgsS0FBQzs7OztRQUVOLG1CQUFVLEtBQUMsRUFBRTtRQUNiLE9BQVU7UUFDVjtzQkFFUyxLQUFDLEVBQUU7O1lBQ1IsVUFBVSxLQUFLLHdCQUF3QixLQUFDLEVBQUU7WUFDMUMsT0FBTyxJQUFJLDJCQUEyQixNQUFNLFFBQVEsTUFBTSxLQUFDOzs7O1lBRTNEO1lBQ0E7Z0NBRWEsS0FBSyxnQkFBZ0IsS0FBQyxFQUFFLE1BQU0sS0FBQyxFQUFFLFdBQVc7OztnQkFBckQ7b0JBQ0csS0FBSyxnQkFBZ0IsS0FBQyxFQUFFLE1BQU07O2lDQUNOLE1BQU0sR0FBVTs7d0JBQXZDLE1BQU0sS0FBSyxNQUFNOzs7OztvQkFFakIsS0FBSyxLQUFLOzs7WUFFbEIsVUFBVTtZQUNWLE9BQU8sSUFBSSwyQkFBMkIsS0FBSyxNQUFNLE1BQU0sS0FBQztZQUN4RCxPQUFPLElBQUksNEJBQTRCLEtBQUssS0FBSyxNQUFNLEtBQUMsRUFBRTs7ZUFFOUQsS0FBQyxpQkFBaUIsS0FBSztrQkFFM0IsNEJBQWtCLE1BQUs7Ozs7UUFFbkIsT0FBUSxRQUFRLGVBQUs7O21CQUFNLEtBQUMsVUFBVTs7UUFDdEMsUUFBUSxRQUFRLGVBQUs7O21CQUFNLEtBQUMsU0FBUzs7UUFFckMsS0FBQztRQUNELEtBQUMsY0FBYztRQUNmLEtBQUMsb0JBQW9CLFFBQVEsS0FBSztlQUNsQyxLQUFDO2tCQUVMLG9CQUFVOzs7OzRCQUVNLEtBQUMsVUFBVTs7O1lBQW5CO2dCQUNtQixLQUFLLE1BQU0sT0FBTSxJQUFJOzt1QkFBdEMsS0FBSyxNQUFNOzs7a0JBRXJCLDBCQUFnQjs7OzthQUVILEtBQUMsbUJBQWtCLEtBQUM7Ozs7UUFFN0IsV0FBVzs0QkFDQyxLQUFDLFVBQVU7OztZQUFuQjtnQkFDbUIsS0FBSyxNQUFNLE9BQU0sSUFBSTs7Z0JBQXhDLFdBQVc7OzthQUVOOzs7O1FBRVQsUUFBUyxLQUFDLFVBQVU7UUFDcEIsSUFBUyxLQUFLLFVBQVUsS0FBQyxFQUFFLE1BQU07UUFDakMsU0FBUyxLQUFDLFNBQVM7UUFDbkIsU0FBUyxtQkFBWSxLQUFLLGFBQWEsT0FBTyxFQUFFLFdBQVUsSUFBSSxTQUFTLElBQUU7Z0JBRXhFLE1BQU0sTUFBTSxFQUFFLEVBQUUsS0FBSztrQkFFMUIseUJBQWU7O3NCQUVBOzs7O2VBRVgsS0FBQyxjQUFjLElBQUksbUJBQW1CLEtBQUMsRUFBRSxJQUFJO2tCQUVqRCwrQkFBcUIsU0FBUSxNQUFLOzs7O2FBRXJCLEtBQUM7Ozs7UUFFVjtRQUNBOzRCQUNXO2FBQUw7O1lBQUY7WUFDQSxRQUFRLEtBQUMsVUFBVTtnQkFDaEIsVUFBUyxLQUFLOztnQkFDYixPQUFPLE1BQU0sRUFBRSxLQUFLLEdBQUcsTUFBTSxNQUFNOztzQkFDL0IsTUFBTTs7Z0JBQ1YsV0FBVyxNQUFNLEVBQUUsTUFBTTs7O3VCQUV4Qjs7Y0FDSixNQUFNLFdBQVcsUUFBUSxTQUFTLEtBQUssdUJBQXVCLEtBQUMsRUFBRSxNQUFNLEtBQUMsRUFBRSxXQUFXLEtBQUMsRUFBRSxRQUFRO1lBQ2pHLGFBQWEsV0FBVyxPQUFPO1lBQy9CLEtBQUMsU0FBUztZQUNWLEtBQUMsY0FBYztZQUNmLEtBQUMsV0FBVyxTQUFRLEtBQUssS0FBQyxFQUFFOztzQkFFckI7Ozs7ZUFFWCxLQUFDLGNBQWMsSUFBSSxtQkFBbUIsS0FBQyxFQUFFLElBQUk7a0JBRWpEOzs7O2FBRVMsS0FBQzs7OztRQUVOLG1CQUFRLEtBQUMsRUFBRTtRQUNYLFVBQVUsS0FBSyxnQ0FBZ0MsS0FBQyxFQUFFLFdBQVcsS0FBQyxFQUFFO1FBRWhFLE9BQU8sSUFBSSx1QkFBdUIsTUFBTTs0QkFFM0IsS0FBSyxnQkFBZ0IsS0FBQyxFQUFFLE1BQU0sS0FBQyxFQUFFLFdBQVc7OztZQUFyRDtnQkFDWSxLQUFLLGdCQUFnQixLQUFDLEVBQUUsTUFBTTs7Z0JBQTFDOztpQ0FDVyxJQUFJLFlBQVksS0FBSyxLQUFDLEVBQUUsTUFBTSxNQUFNOzs7Z0JBQTNDO29CQUNHLElBQUksTUFBTSxNQUFNLE1BQU8sTUFBTSxNQUFNLElBQUk7O29CQUN0QyxPQUFPLElBQUksZ0JBQWdCLEtBQUssTUFBTSxHQUFHLElBQUksR0FBRyxJQUFJO29CQUNwRDs7OztlQUVaLEtBQUMsaUJBQWlCLEtBQUs7a0JBRTNCLHFCQUFXLElBQUc7O2VBQVEsS0FBQyxXQUFXLEdBQUcsTUFBTTtrQkFFM0Msb0JBQVU7Ozs7d0JBRU0sS0FBQyxNQUFNLHFDQUFRLHNCQUFHOzs7O1lBQ3RCLEtBQUMsVUFBVSxRQUFPOzs7O2VBRTFCLEtBQUMsaUJBQWlCO2tCQUV0Qiw0QkFBa0I7Ozs7UUFFZCxRQUFRLEtBQUMsVUFBVTthQUNQLE1BQU07Ozs7ZUFFbEIsSUFBSSxZQUFZLE1BQU0sS0FBQyxFQUFFLE1BQU07a0JBRW5DOzs7O1FBRUksb0JBQVMsS0FBQztzQkFDRCxLQUFDLEVBQUU7O2dDQUNNLEtBQUM7OztnQkFBWDtvQkFDRyxPQUFPLEtBQUMsT0FBTzs7b0JBQ2QsU0FBUyxPQUFPLFNBQVMsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLElBQUUsS0FBSyxFQUFFLEtBQUs7Ozs7ZUFDdEUsS0FBQyxrQkFBa0I7a0JBRXZCLCtCQUFxQjs7OztRQUVqQixLQUFLLFVBQVM7NEJBRUgsS0FBQyxFQUFFOzs7WUFBVjtnQkFDRyxPQUFPLEtBQUMsT0FBTyxJQUFJLEdBQUcsSUFBSTs7a0JBQ3hCLFFBQVEsS0FBSztvQkFDWCxTQUFRLElBQUk7OzJCQUNULEtBQUssT0FBTSxLQUFLLElBQUk7O29CQUN2QixNQUFPLFNBQVEsSUFBSTs7MkJBQ2hCLEtBQUssTUFBTTs7cUJBQ1YsTUFBTyxTQUFRLElBQUk7OzJCQUNwQixLQUFLLE1BQU07Ozs7ZUFFekIifQ==
