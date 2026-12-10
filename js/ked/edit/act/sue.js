var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

import belt from "../tool/belt.js"
import sue from "../tool/sue.js"

import mode from "../mode.js"

export default function ()
{
    return {sueAt:(function (pos)
    {
        var area, areas, i, x, y, _14_23_

        areas = ((_14_23_=this.s.sue) != null ? _14_23_ : [])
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
        var area, box, dx, dy, layout, link, re, rowLink, rs, sueAreas, sulAreas, wrapped, wrow, x, y

        if (_k_.empty(pos))
        {
            return
        }
        ;[x,y,dx,dy] = pos
        wrapped = this.isWrapped(y)
        if (wrapped)
        {
            layout = this.lineLayout(y)
            wrow = this.wrapRowOf(layout,x,dy)
            rs = layout.starts[wrow]
            re = this.wrapRowEnd(layout,wrow)
        }
        sueAreas = this.sueOnLine(y).filter(function (a)
        {
            return a.value[0] === sue.LINK
        })
        var list = _k_.list(sueAreas)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
            box = sue.boxForAreaAndLines(area,this.s.lines)
            if (!(box != null) || x < box.x || x >= box.x + box.w)
            {
                continue
            }
            return {x:box.x,y:box.y,w:box.w,h:box.h,target:box.values[0]}
        }
        var list1 = _k_.list(sueAreas)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            area = list1[_b_]
            box = sue.boxForAreaAndLines(area,this.s.lines)
            if (!(box != null) || x !== box.x + box.w)
            {
                continue
            }
            return {x:box.x,y:box.y,w:box.w,h:box.h,target:box.values[0]}
        }
        sulAreas = this.areasOnLine(this.s.sul,y).filter(function (a)
        {
            return a.value[0] === sue.LINK
        })
        rowLink = null
        var list2 = _k_.list(sulAreas)
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            area = list2[_c_]
            box = sue.boxForAreaAndLines(area,this.s.lines)
            if (!(box != null))
            {
                continue
            }
            link = {x:box.x,y:box.y,w:box.w,h:box.h,target:box.values[0]}
            if (x >= box.x && x < box.x + box.w && (!wrapped || (rs <= x && x < re)))
            {
                return link
            }
            if (wrapped && !(rowLink != null) && box.x < re && box.x + box.w > rs)
            {
                rowLink = link
            }
        }
        if ((rowLink != null))
        {
            return rowLink
        }
        return undefined
    }).bind(this),isLinkPaste:(function (text)
    {
        if ((this.rectree != null) || _k_.empty((this.s.selections)) || !sue.linkTarget(text))
        {
            return false
        }
        return !sue.linkTarget(this.textOfSelection())
    }).bind(this),linkSelections:(function (text)
    {
        var next, ranges, _73_51_

        ranges = belt.splitLineRanges(this.s.lines,this.s.selections,false)
        next = sue.rangesWithLink(ranges,(((_73_51_=this.s.sue) != null ? _73_51_ : [])),this.s.lines,sue.linkTarget(text))
        if (!(_k_.eql(next, this.s.sue)))
        {
            return this.changeSue(next)
        }
    }).bind(this),sueOnLine:(function (li)
    {
        return this.areasOnLine(this.s.sue,li)
    }).bind(this),areasOnLine:(function (areas, li)
    {
        var area, byLine, _82_18_, _87_31_, _90_19_

        if (!(areas != null ? areas.length : undefined))
        {
            return []
        }
        this.sueLines = ((_82_18_=this.sueLines) != null ? _82_18_ : new WeakMap)
        byLine = this.sueLines.get(areas)
        if (!byLine)
        {
            byLine = []
            var list = _k_.list(areas)
            for (var _d_ = 0; _d_ < list.length; _d_++)
            {
                area = list[_d_]
                byLine[area.y] = ((_87_31_=byLine[area.y]) != null ? _87_31_ : [])
                byLine[area.y].push(area)
            }
            this.sueLines.set(areas,byLine)
        }
        return ((_90_19_=byLine[li]) != null ? _90_19_ : [])
    }).bind(this),setSue:(function (x, y, value)
    {
        var areas, _94_23_

        areas = ((_94_23_=this.s.sue) != null ? _94_23_ : [])
        return this.changeSue(areas.concat([{x:x,y:y,value:value}]))
    }).bind(this),changeSue:(function (areas)
    {
        this.s = this.s.set('sue',areas)
        this.rowCache = null
        this.r = []
        this.pushState()
        this.emit('sue.changed')
        return mode.sueChanged(this)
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
        var areas, _122_23_

        areas = ((_122_23_=this.s.sue) != null ? _122_23_ : [])
        if (_k_.eql(next, areas))
        {
            return
        }
        return this.changeSue(next)
    }).bind(this),clearSueForRanges:(function (ranges)
    {
        var areas, cut, _131_23_

        if ((this.rectree != null))
        {
            return
        }
        areas = ((_131_23_=this.s.sue) != null ? _131_23_ : [])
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
        var next, ranges, _151_56_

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
        next = sue.rangesWithToggledFlag(ranges,(((_151_56_=this.s.sue) != null ? _151_56_ : [])),this.s.lines,flag)
        if (_k_.eql(next, this.s.sue))
        {
            return
        }
        return this.changeSue(next)
    }).bind(this),stepScales:(function (delta)
    {
        var areas, indices, lines, next, piece, runs, _161_25_

        if ((this.rectree != null))
        {
            return
        }
        areas = ((_161_25_=this.s.sue) != null ? _161_25_ : [])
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
            for (var _e_ = 0; _e_ < list.length; _e_++)
            {
                piece = list[_e_]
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
        for (var _f_ = 0; _f_ < list.length; _f_++)
        {
            area = list[_f_]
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
        for (var _10_ = 0; _10_ < list.length; _10_++)
        {
            area = list[_10_]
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
        var areas, indices, next, piece, run, _250_23_

        if ((this.rectree != null))
        {
            return
        }
        areas = ((_250_23_=this.s.sue) != null ? _250_23_ : [])
        indices = belt.lineIndicesForRangesOrPositions(this.s.selections,this.s.cursors)
        next = sue.areasWithoutLineScales(areas,indices)
        var list = _k_.list(belt.splitLineRanges(this.s.lines,this.s.selections,false))
        for (var _12_ = 0; _12_ < list.length; _12_++)
        {
            piece = list[_12_]
            if (belt.isFullLineRange(this.s.lines,piece))
            {
                continue
            }
            var list1 = _k_.list(sue.runsForLine(next,this.s.lines,piece[1]))
            for (var _13_ = 0; _13_ < list1.length; _13_++)
            {
                run = list1[_13_]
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
        var _268_33_, _268_36_

        if (!((_268_33_=this.cells.screen) != null ? (_268_36_=_268_33_.t) != null ? _268_36_.textSizing : undefined : undefined))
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
        var cursor, link, ranges, _282_49_

        ranges = ((_282_49_=this.selectionsOrCursorWordRanges()) != null ? _282_49_ : [])
        if (_k_.empty(this.s.selections))
        {
            var list = _k_.list(this.allCursors())
            for (var _14_ = 0; _14_ < list.length; _14_++)
            {
                cursor = list[_14_]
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
        for (var _15_ = 0; _15_ < list.length; _15_++)
        {
            rng = list[_15_]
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3VlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L2FjdC9zdWUua29kZSJdLCJtYXBwaW5ncyI6Ijs7T0FDYyxXQUFQO09BQVksVUFBWjs7T0FDTyxXQUFBOzs7O1lBU1YsaUJBQU87Ozs7UUFFSCxrQkFBUSxLQUFDLEVBQUU7c0JBQ0E7Ozs7VUFFVixFQUFFLEtBQUs7YUFFSixJQUFLLE1BQU0sU0FBTyxRQUFHOztZQUNyQixPQUFPLE1BQU07Z0JBQ1YsS0FBSyxNQUFLLEtBQU0sS0FBSyxLQUFLOzt1QkFDdkI7OztrQkFFZCxrQkFBUTs7OztzQkFFTzs7OztVQUVWLEVBQUUsRUFBRSxHQUFHLE1BQU07UUFFZCxVQUFVLEtBQUMsVUFBVTtZQUNsQjs7WUFDQyxTQUFTLEtBQUMsV0FBVztZQUNyQixPQUFTLEtBQUMsVUFBVSxPQUFPLEVBQUU7WUFDN0IsS0FBUyxPQUFPLE9BQU87WUFDdkIsS0FBUyxLQUFDLFdBQVcsT0FBTzs7UUFFaEMsV0FBVyxLQUFDLFVBQVUsR0FBRyxpQkFBUTs7bUJBQU0sRUFBRSxNQUFNLE9BQU0sSUFBSTs7NEJBRTdDOzs7WUFBUjtZQUNBLE1BQU0sSUFBSSxtQkFBbUIsS0FBSyxLQUFDLEVBQUU7a0JBQ3JCLGdCQUFRLElBQUksSUFBSSxLQUFLLEtBQUssSUFBSSxJQUFFLElBQUk7O2dCQUFwRDs7b0JBQ0UsRUFBRSxJQUFJLEVBQUUsRUFBRSxJQUFJLEVBQUUsRUFBRSxJQUFJLEVBQUUsRUFBRSxJQUFJLEVBQUUsT0FBTyxJQUFJLE9BQU87OzZCQUU1Qzs7O1lBQVI7WUFDQSxNQUFNLElBQUksbUJBQW1CLEtBQUssS0FBQyxFQUFFO2tCQUNyQixnQkFBUSxNQUFLLElBQUksSUFBRSxJQUFJOztnQkFBdkM7O29CQUNFLEVBQUUsSUFBSSxFQUFFLEVBQUUsSUFBSSxFQUFFLEVBQUUsSUFBSSxFQUFFLEVBQUUsSUFBSSxFQUFFLE9BQU8sSUFBSSxPQUFPOztRQUV4RCxXQUFXLEtBQUMsWUFBWSxLQUFDLEVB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
