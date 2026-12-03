var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isArr: function (o) {return Array.isArray(o)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import belt from "../tool/belt.js"
import motion from "../tool/motion.js"

export default function ()
{
    return {allCursors:(function ()
    {
        return this.s.cursors.asMutable()
    }).bind(this),expandCursors:(function (dir)
    {
        var c, cn, cursors, dy, keys, mc, newCursors, next, p

        cursors = this.allCursorsWithOffsets()
        dy = (dir === 'up' ? -1 : 1)
        newCursors = []
        keys = new Set()
        var list = _k_.list(cursors)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            c = list[_a_]
            cn = this.rowStep(c,dy)
            var list1 = [c,cn]
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                p = list1[_b_]
                newCursors.push(p)
                keys.add(this.cursorKey(p))
            }
        }
        mc = this.cursorAt(this.s.main)
        while ((next = this.rowStep(mc,dy)) && keys.has(this.cursorKey(next)) && this.cursorKey(next) !== this.cursorKey(mc))
        {
            mc = next
        }
        return this.setCursors(newCursors,{main:mc,adjust:'topBotDelta'})
    }).bind(this),contractCursors:(function (dir)
    {
        var add, c, cursors, dn, keys, nbdn, nbup, newCursors, own, solo, up

        cursors = this.allCursorsWithOffsets()
        keys = new Set(cursors.map((function (c)
        {
            return this.cursorKey(c)
        }).bind(this)))
        newCursors = []
        var list = _k_.list(cursors)
        for (var _c_ = 0; _c_ < list.length; _c_++)
        {
            c = list[_c_]
            own = this.cursorKey(c)
            dn = this.cursorKey(this.rowStep(c,1))
            up = this.cursorKey(this.rowStep(c,-1))
            nbup = dn !== own && keys.has(dn)
            nbdn = up !== own && keys.has(up)
            solo = !(nbup || nbdn)
            add = ((function ()
            {
                switch (dir)
                {
                    case 'up':
                        return nbup || solo

                    case 'down':
                        return nbdn || solo

                }

            }).bind(this))()
            if (add)
            {
                newCursors.push(c)
            }
        }
        return this.setCursors(newCursors)
    }).bind(this),addCursor:(function (x, y)
    {
        var cursors, pos

        pos = belt.pos(x,y)
        cursors = this.allCursors()
        cursors.push(pos)
        return this.setCursors(cursors,{main:-1})
    }).bind(this),addCursors:(function (cursors)
    {
        return this.setCursors(this.allCursors().concat(cursors))
    }).bind(this),delCursorsInRange:(function (rng)
    {
        var outside

        outside = belt.positionsOutsideRange(this.allCursors(),rng)
        outside.push(belt.endOfRange(rng))
        return this.setCursors(outside,{main:-1})
    }).bind(this),moveCursors:(function (dir, opt)
    {
        var adjust, back, c, ci, cursors, ind, line, lines, main, pos, r, _104_31_, _136_28_, _78_18_, _79_22_, _91_27_, _97_31_

        if (_k_.isArr(dir))
        {
            switch (dir[0])
            {
                case 'bos':
                    if (this.moveCursorsToStartOfSelections())
                    {
                        return
                    }
                    dir = dir.slice(1)
                    break
                case 'eos':
                    if (this.moveCursorsToEndOfSelections())
                    {
                        return
                    }
                    dir = dir.slice(1)
                    break
            }

            dir = dir[0]
        }
        opt = (opt != null ? opt : {})
        opt.count = ((_78_18_=opt.count) != null ? _78_18_ : 1)
        opt.jumpWords = ((_79_22_=opt.jumpWords) != null ? _79_22_ : false)
        if (this.s.highlights.length)
        {
            this.deselect()
        }
        cursors = this.allCursors()
        lines = this.s.lines
        var list = _k_.list(cursors)
        for (ci = 0; ci < list.length; ci++)
        {
            c = list[ci]
            line = lines[c[1]]
            if (!(this.rectree != null) && this.isWrapped(c[1]) && _k_.in(dir,['bol','eol','ind_bol','ind_eol']))
            {
                cursors[ci] = this.rowMove(this.cursorAt(ci),dir)
                continue
            }
            switch (dir)
            {
                case 'left':
                case 'right':
                    if ((this.rectree != null) && !opt.jump)
                    {
                        pos = this.sheetPosInDirection(c,dir,opt.count)
                        c[0] = pos[0]
                        c[1] = pos[1]
                    }
                    else if (!opt.jump && this.isWrapped(c[1]))
                    {
                        cursors[ci] = this.rowSide(this.cursorAt(ci),dir)
                    }
                    else
                    {
                        c[0] += belt.numCharsFromPosToWordOrPunctInDirection(lines,c,dir,opt)
                    }
                    break
                case 'up':
                case 'down':
                    if ((this.rectree != null))
                    {
                        pos = this.sheetPosInDirection(c,dir,opt.count)
                        c[0] = pos[0]
                        c[1] = pos[1]
                    }
                    else
                    {
                        cursors[ci] = this.rowStep(this.cursorAt(ci),((dir === 'up' ? -1 : 1)),opt.count)
                    }
                    break
                case 'eol':
                    c[0] = belt.lineLength(this.s.lines[c[1]])
                    break
                case 'bol':
                    c[0] = 0
                    break
                case 'bof':
                    c[0] = 0
                    c[1] = 0
                    break
                case 'eof':
                    c[1] = this.s.lines.length - 1
                    c[0] = belt.lineLength(this.s.lines[c[1]])
                    break
                case 'ind':
                    c[0] = belt.numIndent(line)
                    break
                case 'ind_eol':
                    ind = belt.numIndent(line)
                    c[0] = (c[0] < ind ? ind : belt.lineLength(line))
                    break
                case 'ind_bol':
                    ind = belt.numIndent(line)
                    c[0] = (c[0] > ind ? ind : 0)
                    break
                case 'lineFirstDown':
                    c[1] = _k_.min(c[1] + opt.count,lines.length - 1)
                    c[0] = belt.numIndent(lines[c[1]])
                    break
                case 'lineFirstUp':
                    c[1] = _k_.max(c[1] - opt.count,0)
                    c[0] = belt.numIndent(lines[c[1]])
                    break
                case 'paragraph':
                    pos = motion.paragraphPositionAfter(lines,c,1)
                    c[0] = pos[0]
                    c[1] = pos[1]
                    break
                case 'paragraphBack':
                    pos = motion.paragraphPositionBefore(lines,c,1)
                    c[0] = pos[0]
                    c[1] = pos[1]
                    break
                case 'sentence':
                case 'sentenceBack':
                    r = motion.range(lines,c,{kind:dir,count:opt.count})
                    if (r)
                    {
                        back = dir === 'sentenceBack'
                        c[0] = (back ? r[0] : r[2])
                        c[1] = (back ? r[1] : r[3])
                    }
                    break
                case 'word':
                case 'wend':
                case 'WORD':
                case 'WEND':
                    r = motion.range(lines,c,{kind:dir,count:opt.count,cursors:cursors.length})
                    c[0] = r[2]
                    c[1] = r[3]
                    break
                case 'drow':
                case 'DROW':
                    r = motion.range(lines,c,{kind:dir,count:opt.count,cursors:cursors.length})
                    c[0] = r[0]
                    c[1] = r[1]
                    break
            }

        }
        main = this.s.main
        adjust = ((_136_28_=opt.adjust) != null ? _136_28_ : 'topBotDelta')
        switch (dir)
        {
            case 'up':
            case 'down':
            case 'left':
            case 'right':
                if (this.hasWrap())
                {
                    main = this.indexOfExtremeCursorInDirection(cursors,dir,main)
                }
                else
                {
                    main = belt.indexOfExtremePositionInDirection(cursors,dir,main)
                }
                adjust = 'topBotDeltaGrow'
                break
        }

        this.setCursors(cursors,{main:main,adjust:adjust})
        return true
    }).bind(this),moveCursorsToStartOfSelections:(function ()
    {
        var rngs, selections

        selections = this.allSelections()
        if (_k_.empty(selections))
        {
            return
        }
        rngs = belt.splitLineRanges(this.s.lines,selections,false)
        this.setCursors(belt.startPositionsOfRanges(rngs))
        return true
    }).bind(this),moveCursorsToEndOfSelections:(function ()
    {
        var rngs, selections

        selections = this.allSelections()
        if (_k_.empty(selections))
        {
            return
        }
        rngs = belt.splitLineRanges(this.s.lines,selections,false)
        this.setCursors(belt.endPositionsOfRanges(rngs))
        return true
    }).bind(this),moveCursorsToEndOfLines:(function ()
    {
        var cur, cursors

        cursors = this.allCursors()
        var list = _k_.list(cursors)
        for (var _e_ = 0; _e_ < list.length; _e_++)
        {
            cur = list[_e_]
            cur[0] = belt.lineRangeAtPos(this.s.lines,cur)[2]
        }
        this.setCursors(cursors)
        return true
    }).bind(this),isAnyCursorInLine:(function (y)
    {
        var c

        var list = _k_.list(this.allCursors())
        for (var _f_ = 0; _f_ < list.length; _f_++)
        {
            c = list[_f_]
            if (c[1] === y)
            {
                return true
            }
        }
    }).bind(this),chunksBeforeCursors:(function ()
    {
        return this.s.cursors.map((function (c)
        {
            return belt.chunkBeforePos(this.s.lines,c)
        }).bind(this))
    }).bind(this),moveCursorsAndSelect:(function (dir, opt)
    {
        var cursors, selections

        if (this.hasWrap() && _k_.in(dir,['up','down','left','right','bol','eol','ind_bol','ind_eol']))
        {
            return this.moveCursorsAndSelectRows(dir,opt)
        }
        if (_k_.empty(this.anchors))
        {
            this.anchors = this.allCursors()
        }
        ;[selections,cursors] = belt.extendLineRangesByMovingPositionsInDirection(this.s.lines,this.s.selections,this.s.cursors,dir,opt,this.anchors)
        this.setSelections(selections)
        return this.setCursors(cursors,{adjust:'topBotDelta',keepAnchors:true})
    }).bind(this)}
};

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXVsdGkuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvYWN0L211bHRpLmtvZGUiXSwibWFwcGluZ3MiOiI7O09BQ2EsVUFBQTtJQUFNOztPQUNBLFdBQVo7T0FBaUIsYUFBakI7Ozs7WUFJSDs7ZUFBZSxLQUFDLEVBQUUsUUFBUTtrQkFFMUIseUJBQWU7Ozs7UUFFWCxVQUFVLEtBQUM7UUFFWCxNQUFLLFFBQU8sT0FBTyxLQUFLO1FBRXhCO1FBQ0EsV0FBVzs0QkFDRjs7O1lBQUw7WUFDQSxLQUFLLEtBQUMsUUFBUSxFQUFFO3lCQUNOLEVBQUU7OztnQkFBUjtnQkFDQSxXQUFXLEtBQUs7Z0JBQ2hCLEtBQUssSUFBSSxLQUFDLFVBQVU7OztRQUU1QixLQUFLLEtBQUMsU0FBUyxLQUFDLEVBQUU7Z0JBQ1gsT0FBTyxLQUFDLFFBQVEsR0FBRyxRQUFRLEtBQUssSUFBSSxLQUFDLFVBQVUsVUFBVyxLQUFDLFVBQVUsVUFBUyxLQUFDLFVBQVU7O1lBQzVGLEtBQUs7O2VBRVQsS0FBQyxXQUFXLFlBQVcsS0FBSyxHQUFHLE9BQU87a0JBRTFDLDJCQUFpQjs7OztRQUViLFVBQVUsS0FBQztRQUNYLFdBQVcsSUFBSSxRQUFRLGVBQUs7O21CQUFNLEtBQUMsVUFBVTs7UUFFN0M7NEJBQ1M7OztZQUFMO1lBQ0EsTUFBTyxLQUFDLFVBQVU7WUFDbEIsS0FBTyxLQUFDLFVBQVUsS0FBQyxRQUFRLEVBQUU7WUFDN0IsS0FBTyxLQUFDLFVBQVUsS0FBQyxRQUFRLEVBQUU7WUFDN0IsT0FBTyxPQUFNLE9BQVEsS0FBSyxJQUFJO1lBQzlCLE9BQU8sT0FBTSxPQUFRLEtBQUssSUFBSTtZQUM5QixTQUFZLFFBQVE7WUFDcEI7O3dCQUFhOzt5QkFDVDsrQkFBUyxRQUFROzt5QkFDakI7K0JBQVMsUUFBUTs7Ozs7Z0JBRUE7O2dCQUFyQixXQUFXLEtBQUs7OztlQUVwQixLQUFDLFdBQVc7a0JBRWhCLHFCQUFXLEdBQUU7Ozs7UUFFVCxNQUFNLEtBQUssSUFBSSxFQUFFO1FBQ2pCLFVBQVUsS0FBQztRQUNYLFFBQVEsS0FBSztlQUNiLEtBQUMsV0FBVyxTQUFRLEtBQUs7a0JBRTdCLHNCQUFZOztlQUVSLEtBQUMsV0FBVyxLQUFDLGFBQWEsT0FBTztrQkFFckMsNkJBQW1COzs7O1FBRWYsVUFBVSxLQUFLLHNCQUFzQixLQUFDLGFBQWE7UUFDbkQsUUFBUSxLQUFLLEtBQUssV0FBVztlQUM3QixLQUFDLFdBQVcsU0FBUSxLQUFLO2tCQUU3Qix1QkFBYSxLQUFJOzs7O1lBRUgsVUFBUDs7b0JBRVEsSUFBSTs7cUJBQ1A7d0JBQWEsS0FBQzs7OztvQkFBa0MsTUFBTSxVQUFJOztxQkFDMUQ7d0JBQWEsS0FBQzs7OztvQkFBa0MsTUFBTSxVQUFJOzs7O1lBRTlELE1BQU0sSUFBSTs7UUFFZCxPQUFBLGNBQUE7UUFDQSxJQUFJLGtCQUFKLElBQUksMkJBQVM7UUFDYixJQUFJLHNCQUFKLElBQUksK0JBQWE7WUFFZCxLQUFDLEVBQUUsV0FBVzs7WUFDYixLQUFDOztRQUVMLFVBQVUsS0FBQztRQUNYLFFBQVUsS0FBQyxFQUFFOzRCQUVEO2FBQU47O1lBQUY7WUFFQSxPQUFPLE1BQU0sRUFBRTtrQkFFUixLQUFDLG9CQUFhLEtBQUMsVUFBVSxFQUFFLGNBQVEsS0FBUSxNQUFNLE1BQU0sVUFBVTs7Z0JBQ3BFLFFBQVEsTUFBTSxLQUFDLFFBQVEsS0FBQyxTQUFTLElBQUk7Z0JBQ3JDOztvQkFFRzs7cUJBQ0g7cUJBQU87eUJBQ0EsS0FBQyxxQkFBaUIsSUFBSTs7d0JBQ3JCLE1BQU0sS0FBQyxvQkFBb0IsRUFBRSxJQUFJLElBQUk7d0JBQU8sRUFBRSxLQUFLLElBQUk7d0JBQUksRUFBRSxLQUFLLElBQUk7OzhCQUM5RCxJQUFJLFFBQVMsS0FBQyxVQUFVLEVBQUU7O3dCQUNsQyxRQUFRLE1BQU0sS0FBQyxRQUFRLEtBQUMsU0FBUyxJQUFJOzs7O3dCQUVyQyxFQUFFLE1BQU0sS0FBSyx3Q0FBd0MsTUFBTSxFQUFFLElBQUk7OztxQkFDekU7cUJBQUs7eUJBQ0UsS0FBQzs7d0JBQ0EsTUFBTSxLQUFDLG9CQUFvQixFQUFFLElBQUksSUFBSTt3QkFBTyxFQUFFLEtBQUssSUFBSTt3QkFBSSxFQUFFLEtBQUssSUFBSTs7Ozt3QkFFdEUsUUFBUSxNQUFNLEtBQUMsUUFBUSxLQUFDLFNBQVMsTUFBSyxRQUFPLE9BQU8sS0FBSyxJQUFHLElBQUk7OztxQkFDeEU7b0JBQWMsRUFBRSxLQUFLLEtBQUssV0FBVyxLQUFDLEVBQUUsTUFBTSxFQUFFOztxQkFDaEQ7b0JBQWMsRUFBRSxLQUFLOztxQkFDckI7b0JBQWMsRUFBRSxLQUFLO29CQUFHLEVBQUUsS0FBSzs7cUJBQy9CO29CQUFjLEVBQUUsS0FBSyxLQUFDLEVBQUUsTUFBTSxTQUFPO29CQUFHLEVBQUUsS0FBSyxLQUFLLFdBQVcsS0FBQyxFQUFFLE1BQU0sRUFBRTs7cUJBQzFFO29CQUFjLEVBQUUsS0FBSyxLQUFLLFVBQVU7O3FCQUNwQztvQkFBYyxNQUFPLEtBQUssVUFBVTtvQkFBTyxFQUFFLE1BQUssRUFBRSxLQUFLLE1BQU0sTUFBTSxLQUFLLFdBQVc7O3FCQUNyRjtvQkFBYyxNQUFPLEtBQUssVUFBVTtvQkFBTyxFQUFFLE1BQUssRUFBRSxLQUFLLE1BQU0sTUFBTTs7cUJBQ3JFO29CQUFrQixFQUFFLGFBQVMsRUFBRSxLQUFHLElBQUksTUFBTyxNQUFNLFNBQU87b0JBQUksRUFBRSxLQUFLLEtBQUssVUFBVSxNQUFNLEVBQUU7O3FCQUM1RjtvQkFBa0IsRUFBRSxhQUFTLEVBQUUsS0FBRyxJQUFJLE1BQU87b0JBQUksRUFBRSxLQUFLLEtBQUssVUFBVSxNQUFNLEVBQUU7O3FCQUMvRTtvQkFBa0IsTUFBTSxPQUFPLHVCQUF3QixNQUFNLEVBQUU7b0JBQUcsRUFBRSxLQUFLLElBQUk7b0JBQUksRUFBRSxLQUFLLElBQUk7O3FCQUM1RjtvQkFBa0IsTUFBTSxPQUFPLHdCQUF3QixNQUFNLEVBQUU7b0JBQUcsRUFBRSxLQUFLLElBQUk7b0JBQUksRUFBRSxLQUFLLElBQUk7O3FCQUM1RjtxQkFBVztvQkFDUCxJQUFJLE9BQU8sTUFBTSxNQUFNLEdBQUcsS0FBSyxJQUFJLE1BQU0sSUFBSTt3QkFDMUM7O3dCQUNDLE9BQU8sUUFBTzt3QkFDZCxFQUFFLE1BQUssT0FBTyxFQUFFLEtBQUssRUFBRTt3QkFDdkIsRUFBRSxNQUFLLE9BQU8sRUFBRSxLQUFLLEVBQUU7OztxQkFDL0I7cUJBQU87cUJBQ1A7cUJBQU87b0JBQ0gsSUFBSSxPQUFPLE1BQU0sTUFBTSxHQUFHLEtBQUssSUFBSSxNQUFNLElBQUksTUFBTSxRQUFRLFFBQVE7b0JBQ25FLEVBQUUsS0FBSyxFQUFFO29CQUNULEVBQUUsS0FBSyxFQUFFOztxQkFDYjtxQkFBTztvQkFDSCxJQUFJLE9BQU8sTUFBTSxNQUFNLEdBQUcsS0FBSyxJQUFJLE1BQU0sSUFBSSxNQUFNLFFBQVEsUUFBUTtvQkFDbkUsRUFBRSxLQUFLLEVBQUU7b0JBQ1QsRUFBRSxLQUFLLEVBQUU7Ozs7O1FBRXJCLE9BQVMsS0FBQyxFQUFFO1FBQ1osb0JBQVMsSUFBSSw2QkFBUztnQkFFZjs7aUJBQ0g7aUJBQUs7aUJBQU87aUJBQU87b0JBQ1osS0FBQzs7b0JBQ0EsT0FBTyxLQUFDLGdDQUFnQyxRQUFRLElBQUk7Ozs7b0JBRXBELE9BQU8sS0FBSyxrQ0FBa0MsUUFBUSxJQUFJOztnQkFDOUQsU0FBUzs7OztRQUVqQixLQUFDLFdBQVcsU0FBUSxLQUFLLEtBQUssT0FBTztlQUVyQztrQkFFSjs7OztRQUVJLGFBQWEsS0FBQztzQkFFSDs7OztRQUVYLE9BQU8sS0FBSyxnQkFBZ0IsS0FBQyxFQUFFLE1BQU0sV0FBVztRQUVoRCxLQUFDLFdBQVcsS0FBSyx1QkFBdUI7ZUFFeEM7a0JBRUo7Ozs7UUFFSSxhQUFhLEtBQUM7c0JBRUg7Ozs7UUFFWCxPQUFPLEtBQUssZ0JBQWdCLEtBQUMsRUFBRSxNQUFNLFdBQVc7UUFFaEQsS0FBQyxXQUFXLEtBQUsscUJBQXFCO2VBRXRDO2tCQUVKOzs7O1FBRUksVUFBVSxLQUFDOzRCQUVBOzs7WUFBUDtZQUNBLElBQUksS0FBSyxLQUFLLGVBQWUsS0FBQyxFQUFFLE1BQU0sS0FBSzs7UUFFL0MsS0FBQyxXQUFXO2VBRVo7a0JBRUosNkJBQW1COzs7OzRCQUVOLEtBQUM7OztZQUFOO2dCQUNVLEVBQUUsT0FBTTs7dUJBQWhCOzs7a0JBRVY7O2VBQXdCLEtBQUMsRUFBRSxRQUFRLGVBQUs7O21CQUFNLEtBQUssZUFBZSxLQUFDLEVBQUUsTUFBTTs7a0JBRTNFLGdDQUFzQixLQUFJOzs7O1lBRW5CLEtBQUMsb0JBQWMsS0FBUSxLQUFLLE9BQU8sT0FBTyxRQUFRLE1BQU0sTUFBTSxVQUFVOzttQkFDckUsS0FBQyx5QkFBeUIsSUFBSTs7c0JBRTNCLEtBQUM7O1lBQ04sS0FBQyxVQUFVLEtBQUM7O1VBRWYsV0FBVyxXQUFXLEtBQUssNkNBQTZDLEtBQUMsRUFBRSxNQUFNLEtBQUMsRUFBRSxXQUFXLEtBQUMsRUFBRSxRQUFRLElBQUksSUFBSSxLQUFDO1FBRXBILEtBQUMsY0FBYztlQUNmLEtBQUMsV0FBVyxTQUFRLE9BQU8sY0FBYyxZQUFZIn0=
//# sourceURL=../../../../kode/ked/edit/act/multi.kode
