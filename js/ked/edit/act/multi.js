var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isArr: function (o) {return Array.isArray(o)}, min: function () { var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function () { var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}}

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import belt from "../tool/belt.js"
import motion from "../tool/motion.js"

import config from "../../util/config.js"

export default function ()
{
    return {allCursors:(function ()
    {
        return this.s.cursors.asMutable()
    }).bind(this),scaleAdjustedColumn:(function (pos, dir)
    {
        var ocol, oline

        if (config.get('cursor.scaleAdjustCol'))
        {
            oline = pos[1] - dir
            if (oline)
            {
                ocol = this.lineScale(oline) * pos[0]
                return parseInt(ocol / this.lineScale(pos[1]))
            }
        }
        return pos[0]
    }).bind(this),expandCursors:(function (dir)
    {
        var c, cn, cursors, dy, mc, newCursors

        cursors = this.allCursors()
        dy = (dir === 'up' ? -1 : 1)
        newCursors = []
        var list = _k_.list(cursors)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            c = list[_a_]
            newCursors.push(c)
            cn = this.scaleAdjustedColumn([c[0],c[1] + dy],dy)
            newCursors.push([cn,c[1] + dy])
        }
        mc = belt.traversePositionsInDirection(newCursors,this.mainCursor(),dir)
        return this.setCursors(newCursors,{main:mc,adjust:'topBotDelta'})
    }).bind(this),contractCursors:(function (dir)
    {
        var add, c, cursors, nbdn, nbup, newCursors, solo

        cursors = this.allCursors()
        newCursors = []
        var list = _k_.list(cursors)
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            c = list[_b_]
            nbup = belt.positionsContain(cursors,belt.positionInDirection(c,'down'))
            nbdn = belt.positionsContain(cursors,belt.positionInDirection(c,'up'))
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
        var adjust, back, c, cursors, ind, line, lines, main, pos, r, _133_28_, _79_18_, _80_22_, _94_31_, _99_31_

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
        opt.count = ((_79_18_=opt.count) != null ? _79_18_ : 1)
        opt.jumpWords = ((_80_22_=opt.jumpWords) != null ? _80_22_ : false)
        if (this.s.highlights.length)
        {
            this.deselect()
        }
        cursors = this.allCursors()
        lines = this.s.lines
        var list = _k_.list(cursors)
        for (var _c_ = 0; _c_ < list.length; _c_++)
        {
            c = list[_c_]
            line = lines[c[1]]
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
                    else if (dir === 'up')
                    {
                        c[1] -= opt.count
                        c[0] = this.scaleAdjustedColumn(c,-opt.count)
                    }
                    else
                    {
                        c[1] += opt.count
                        c[0] = this.scaleAdjustedColumn(c,opt.count)
                    }
                    break
                case 'eol':
                    c[0] = kseg.width(this.s.lines[c[1]])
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
                    c[0] = kseg.width(line)
                    break
                case 'ind':
                    c[0] = belt.numIndent(line)
                    break
                case 'ind_eol':
                    ind = belt.numIndent(line)
                    c[0] = (c[0] < ind ? ind : kseg.width(line))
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
        adjust = ((_133_28_=opt.adjust) != null ? _133_28_ : 'topBotDelta')
        switch (dir)
        {
            case 'up':
            case 'down':
            case 'left':
            case 'right':
                main = belt.indexOfExtremePositionInDirection(cursors,dir,main)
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
        for (var _d_ = 0; _d_ < list.length; _d_++)
        {
            cur = list[_d_]
            cur[0] = belt.lineRangeAtPos(this.s.lines,cur)[2]
        }
        this.setCursors(cursors)
        return true
    }).bind(this),isAnyCursorInLine:(function (y)
    {
        var c

        var list = _k_.list(this.allCursors())
        for (var _e_ = 0; _e_ < list.length; _e_++)
        {
            c = list[_e_]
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

        if (_k_.empty(this.anchors))
        {
            this.anchors = this.allCursors()
        }
        ;[selections,cursors] = belt.extendLineRangesByMovingPositionsInDirection(this.s.lines,this.s.selections,this.s.cursors,dir,opt,this.anchors)
        this.setSelections(selections)
        return this.setCursors(cursors,{adjust:'topBotDelta',keepAnchors:true})
    }).bind(this)}
};

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXVsdGkuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvYWN0L211bHRpLmtvZGUiXSwibWFwcGluZ3MiOiI7O09BQ2EsVUFBQTtJQUFNOztPQUNBLFdBQVo7T0FBaUIsYUFBakI7O09BQ1ksYUFBUjs7OztZQUlQOztlQUFlLEtBQUMsRUFBRSxRQUFRO2tCQUUxQiwrQkFBcUIsS0FBSTs7OztZQUVsQixPQUFPLElBQUk7O1lBQ1YsUUFBUSxJQUFJLEtBQUs7Z0JBQ2Q7O2dCQUNDLE9BQU8sS0FBQyxVQUFVLFNBQVMsSUFBSTtnQ0FDekIsT0FBTyxLQUFDLFVBQVUsSUFBSTs7O2VBQ3BDLElBQUk7a0JBRVIseUJBQWU7Ozs7UUFFWCxVQUFVLEtBQUM7UUFFWCxNQUFLLFFBQU8sT0FBTyxLQUFLO1FBRXhCOzRCQUNTOzs7WUFBTDtZQUNBLFdBQVcsS0FBSztZQUNoQixLQUFLLEtBQUMscUJBQXFCLEVBQUUsR0FBRyxFQUFFLEtBQUcsSUFBSTtZQUN6QyxXQUFXLE1BQU0sR0FBRyxFQUFFLEtBQUc7O1FBRTdCLEtBQUssS0FBSyw2QkFBNkIsV0FBVyxLQUFDLGFBQWE7ZUFDaEUsS0FBQyxXQUFXLFlBQVcsS0FBSyxHQUFHLE9BQU87a0JBRTFDLDJCQUFpQjs7OztRQUViLFVBQVUsS0FBQztRQUVYOzRCQUNTOzs7WUFBTDtZQUNBLE9BQU8sS0FBSyxpQkFBaUIsUUFBUSxLQUFLLG9CQUFvQixFQUFFO1lBQ2hFLE9BQU8sS0FBSyxpQkFBaUIsUUFBUSxLQUFLLG9CQUFvQixFQUFFO1lBQ2hFLFNBQVksUUFBUTtZQUNwQjs7d0JBQWE7O3lCQUNUOytCQUFTLFFBQVE7O3lCQUNqQjsrQkFBUyxRQUFROzs7OztnQkFFQTs7Z0JBQXJCLFdBQVcsS0FBSzs7O2VBRXBCLEtBQUMsV0FBVztrQkFFaEIscUJBQVcsR0FBRTs7OztRQUVULE1BQU0sS0FBSyxJQUFJLEVBQUU7UUFDakIsVUFBVSxLQUFDO1FBQ1gsUUFBUSxLQUFLO2VBQ2IsS0FBQyxXQUFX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
//# sourceURL=../../../../kode/ked/edit/act/multi.kode
