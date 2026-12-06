var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, copy: function (o) { return Array.isArray(o) ? o.slice() : typeof o == 'object' && o.constructor.name == 'Object' ? Object.assign({}, o) : typeof o == 'string' ? ''+o : o }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post

import novim from "../mode/novim.js"

import belt from "../tool/belt.js"
import motion from "../tool/motion.js"
import register from "../tool/register.js"
import jumplist from "../tool/jumplist.js"
import changelist from "../tool/changelist.js"

import config from "../../util/config.js"

export default function ()
{
    return {novimState:(function ()
    {
        return {register:new register,jumps:new jumplist,changes:new changelist,macroReplaying:0,macroLastRegister:null}
    }).bind(this),executeNovim:(function (cmd)
    {
        var _20_29_

        if (cmd.motion)
        {
            cmd.motion.count = ((_20_29_=cmd.motion.count) != null ? _20_29_ : cmd.count)
        }
        if (this.novim.visual && !(_k_.in(cmd.operator,['move','matchBracket','visualDelete','visualYank','visualChange','visualSwap','visualTextObject','visualIndent','visualDeindent','visualReplace','visualCase','visualBlockPrepend','visualBlockAppend'])))
        {
            this.stopVisual()
        }
        switch (cmd.operator)
        {
            case 'change':
                return this.changeByMotion(cmd.motion,cmd.register)

            case 'delete':
                return this.applyChange(cmd)

            case 'yank':
                return this.yankByMotion(cmd.motion,cmd.register)

            case 'put':
                return this.putRegister(cmd.count,cmd.after,cmd.register)

            case 'move':
                return this.moveByMotion(cmd.motion,cmd.count)

            case 'searchNext':
                return this.jumpByHighlight(cmd.count,cmd.text,((!_k_.empty(cmd.forward) ? cmd.forward : novim.lastVindForward)))

            case 'searchPrev':
                return this.jumpByHighlight(cmd.count,cmd.text,((!_k_.empty(cmd.forward) ? cmd.forward : !novim.lastVindForward)))

            case 'searchWord':
                return this.searchWord(cmd.count,cmd.forward)

            case 'matchBracket':
                return this.matchBracket()

            case 'openLine':
                return this.openLine(cmd.count,cmd.after)

            case 'insertAtIndent':
                return this.insertAtIndent()

            case 'replace':
                return this.replaceChars(cmd.char,cmd.count)

            case 'visualReplace':
                return this.visualReplace(cmd.char)

            case 'lowercase':
                return this.caseByMotion(cmd.motion,'lower')

            case 'uppercase':
                return this.caseByMotion(cmd.motion,'upper')

            case 'toggleCaseMotion':
                return this.caseByMotion(cmd.motion,'toggle')

            case 'visualCase':
                return this.visualCase(cmd.kind)

            case 'toggleCase':
                return this.toggleCase(cmd.count)

            case 'joinLinesVim':
                return this.joinLinesVim(cmd.count)

            case 'visualDelete':
                return this.visualDelete(cmd.register)

            case 'visualYank':
                return this.visualYank(cmd.register)

            case 'visualChange':
                return this.visualChange()

            case 'visualSwap':
                return this.visualSwap()

            case 'visualTextObject':
                return this.visualTextObject(cmd.motion)

            case 'indent':
                return this.indentByMotion(cmd.motion,false)

            case 'deindent':
                return this.indentByMotion(cmd.motion,true)

            case 'visualIndent':
                return this.indentVisual(cmd.count,false)

            case 'visualDeindent':
                return this.indentVisual(cmd.count,true)

            case 'visualBlockPrepend':
                return this.visualBlockInsert(false)

            case 'visualBlockAppend':
                return this.visualBlockInsert(true)

            case 'undo':
                return this.undoCommand(cmd.count)

            case 'repeat':
                return this.repeatChange(cmd.count)

            default:
                console.log('novim unknown operator ▸',cmd.operator)
        }

    }).bind(this),searchPosition:(function ()
    {
        var index, pos, span, spans

        spans = this.s.highlights
        if (_k_.empty(spans))
        {
            return
        }
        pos = this.mainCursor()
        var list = _k_.list(spans)
        for (index = 0; index < list.length; index++)
        {
            span = list[index]
            if (span[0] === pos[0] && span[1] === pos[1])
            {
                return [index + 1,spans.length]
            }
        }
        return [0,spans.length]
    }).bind(this),jumpByHighlight:(function (count, text, forward)
    {
        var after, before, i, origin, pos, sameStart, span, target

        if (_k_.empty(this.s.highlights))
        {
            if (!_k_.empty(text))
            {
                this.highlightText(text)
            }
            else
            {
                return
            }
        }
        pos = this.mainCursor()
        origin = this.mainCursor()
        for (i = 0; i < count; i++)
        {
            target = null
            var list = _k_.list(this.s.highlights)
            for (var _b_ = 0; _b_ < list.length; _b_++)
            {
                span = list[_b_]
                sameStart = span[1] === pos[1] && span[0] === pos[0]
                if (sameStart)
                {
                    continue
                }
                after = span[1] > pos[1] || (span[1] === pos[1] && span[0] > pos[0])
                before = span[1] < pos[1] || (span[1] === pos[1] && span[0] < pos[0])
                if (forward && after)
                {
                    target = span
                    break
                }
                if (!forward && before)
                {
                    target = span
                }
            }
            target = (target != null ? target : this.searchWrapTarget(this.s.highlights,forward))
            if (!target)
            {
                break
            }
            pos = [target[0],target[1]]
        }
        if (!(_k_.eql(origin, pos)))
        {
            this.pushJump(origin)
        }
        return this.setMainCursor(pos)
    }).bind(this),searchWrapTarget:(function (spans, forward)
    {
        if (!config.get('novim.searchWrap') || _k_.empty(spans))
        {
            return
        }
        return (forward ? spans[0] : spans.slice(-1)[0])
    }).bind(this),wordSpansForText:(function (text)
    {
        var after, before, line, span, spans, x1, x2, y

        spans = []
        var list = _k_.list(belt.lineSpansForText(this.s.lines,text))
        for (var _c_ = 0; _c_ < list.length; _c_++)
        {
            span = list[_c_]
            ;[x1,y,x2] = span
            line = kseg.str(this.s.lines[y])
            before = (x1 > 0 ? line[x1 - 1] : '')
            after = (x2 < line.length ? line[x2] : '')
            if (/\w/.test(text[0]) && /\w/.test(before))
            {
                continue
            }
            if (/\w/.test(text[text.length - 1]) && /\w/.test(after))
            {
                continue
            }
            spans.push(span)
        }
        return spans
    }).bind(this),searchWord:(function (count, forward)
    {
        var after, before, end, i, moved, origin, pos, rng, span, spans, start, target, text

        text = this.wordAtCursor()
        if (_k_.empty(text))
        {
            return
        }
        novim.lastVind = text
        novim.lastVindForward = forward
        spans = this.wordSpansForText(text)
        this.setHighlights(spans)
        rng = belt.rangeOfClosestWordToPos(this.s.lines,this.mainCursor())
        if (!rng)
        {
            return
        }
        start = [rng[0],rng[1]]
        end = [rng[2],rng[3]]
        pos = this.mainCursor()
        origin = pos
        moved = false
        for (i = 0; i < _k_.max(1,(count != null ? count : 1)); i++)
        {
            target = null
            var list = _k_.list(spans)
            for (var _d_ = 0; _d_ < list.length; _d_++)
            {
                span = list[_d_]
                after = span[1] > end[1] || (span[1] === end[1] && span[0] > end[0])
                before = span[1] < start[1] || (span[1] === start[1] && span[0] < start[0])
                if (forward && after)
                {
                    target = span
                    break
                }
                if (!forward && before)
                {
                    target = span
                }
            }
            target = (target != null ? target : this.searchWrapTarget(spans,forward))
            if (!target)
            {
                break
            }
            start = [target[0],target[1]]
            end = [target[0] + text.length,target[1]]
            pos = [target[0],target[1]]
            moved = true
        }
        if (moved)
        {
            this.pushJump(origin)
            return this.setMainCursor(pos[0],pos[1])
        }
    }).bind(this),matchBracket:(function ()
    {
        var c, ch, cursors, found, line, lines, moved, newCursors, open, segi, spans, target

        lines = this.s.lines
        cursors = this.allCursors()
        newCursors = []
        moved = false
        var list = _k_.list(cursors)
        for (var _e_ = 0; _e_ < list.length; _e_++)
        {
            c = list[_e_]
            line = lines[c[1]]
            segi = _k_.min(c[0],line.length)
            found = null
            while (segi < line.length)
            {
                ch = line[segi]
                if (_k_.in(ch,['(',')','[',']','{','}']))
                {
                    found = [segi,c[1],ch]
                    break
                }
                segi += 1
            }
            if (!found)
            {
                newCursors.push(c)
                continue
            }
            ch = found[2]
            open = ((function ()
            {
                switch (ch)
                {
                    case '(':
                    case '[':
                    case '{':
                        return ch

                    case ')':
                        return '('

                    case ']':
                        return '['

                    case '}':
                        return '{'

                }

            }).bind(this))()
            spans = motion.pairSpansForPosition(lines,found[0],found[1],open)
            if (!spans)
            {
                newCursors.push(c)
                continue
            }
            target = (open === ch ? [spans[1][0],spans[1][1]] : [spans[0][0],spans[0][1]])
            newCursors.push(target)
            moved = true
        }
        if (moved)
        {
            this.pushJump()
            this.setCursors(newCursors,{main:this.s.main})
        }
        if (this.novim.visual)
        {
            return this.updateVisual()
        }
    }).bind(this),startVisual:(function (kind)
    {
        if ((this.rectree != null))
        {
            return
        }
        if (this.novim.visual === kind)
        {
            return this.stopVisual()
        }
        if (!this.novim.visual)
        {
            this.novim.visualAnchors = this.allCursors().map(function (c)
            {
                return [c[0],c[1]]
            })
        }
        this.novim.visual = kind
        return this.updateVisual()
    }).bind(this),stopVisual:(function (keepSelections = false, remember = true)
    {
        if (remember)
        {
            this.rememberVisual()
        }
        this.novim.visual = null
        this.novim.visualAnchors = []
        if (!keepSelections)
        {
            return this.setSelections([])
        }
    }).bind(this),rememberVisual:(function ()
    {
        var main, pairs

        if (!this.novim.visual)
        {
            return false
        }
        pairs = this.visualPairs()
        if (_k_.empty(pairs))
        {
            return false
        }
        main = this.mainCursor()
        this.novim.lastVisual = {kind:this.novim.visual,pairs:pairs,main:[main[0],main[1]],lines:this.s.lines}
        return true
    }).bind(this),startLastVisual:(function ()
    {
        var lineMap, lines, lv, main, mapped, pairs, starts

        lv = this.novim.lastVisual
        if (!lv || _k_.empty(lv.pairs))
        {
            return false
        }
        lines = this.s.lines
        lineMap = belt.lineIndexMap(lv.lines,lines)
        mapped = function (pos)
        {
            var x, y, _290_56_

            y = _k_.clamp(0,lines.length - 1,(((_290_56_=lineMap[pos[1]]) != null ? _290_56_ : pos[1])))
            x = _k_.clamp(0,lines[y].length,pos[0])
            return [x,y]
        }
        pairs = lv.pairs.map(function (p)
        {
            return [mapped(p[0]),mapped(p[1])]
        })
        main = mapped(lv.main)
        starts = pairs.map(function (p)
        {
            return [p[1][0],p[1][1]]
        })
        this.novim.visual = lv.kind
        this.novim.visualAnchors = pairs.map(function (p)
        {
            return [p[0][0],p[0][1]]
        })
        this.setCursors(starts,{main:main})
        this.updateVisual()
        return true
    }).bind(this),visualPairs:(function ()
    {
        var anchor, anchors, cursor, cursors, i, pair, pairs, unique, _314_32_

        cursors = this.allCursors()
        anchors = this.novim.visualAnchors
        pairs = []
        var list = _k_.list(cursors)
        for (i = 0; i < list.length; i++)
        {
            cursor = list[i]
            anchor = ((_314_32_=anchors[i]) != null ? _314_32_ : [cursor[0],cursor[1]])
            pairs.push([[anchor[0],anchor[1]],[cursor[0],cursor[1]]])
        }
        pairs.sort(function (a, b)
        {
            if (a[1][1] === b[1][1])
            {
                return a[1][0] - b[1][0]
            }
            else
            {
                return a[1][1] - b[1][1]
            }
        })
        unique = []
        var list1 = _k_.list(pairs)
        for (var _10_ = 0; _10_ < list1.length; _10_++)
        {
            pair = list1[_10_]
            if (unique.length && belt.samePos(unique.slice(-1)[0][1],pair[1]))
            {
                continue
            }
            unique.push(pair)
        }
        return unique
    }).bind(this),visualRangeForPair:(function (anchor, cursor)
    {
        var a, b, y1, y2

        if (this.novim.visual === 'line')
        {
            y1 = _k_.min(anchor[1],cursor[1])
            y2 = _k_.max(anchor[1],cursor[1])
            return [0,y1,this.s.lines[y2].length,y2]
        }
        a = [anchor[0],anchor[1]]
        b = [cursor[0],cursor[1]]
        if (b[1] < a[1] || b[1] === a[1] && b[0] < a[0])
        {
            ;[a,b] = [b,a]
        }
        return [a[0],a[1],b[0],b[1]]
    }).bind(this),visualBlockRanges:(function (anchor, cursor)
    {
        var x1, x2, y1, y2

        y1 = _k_.min(anchor[1],cursor[1])
        y2 = _k_.max(anchor[1],cursor[1])
        x1 = _k_.min(anchor[0],cursor[0])
        x2 = _k_.max(anchor[0],cursor[0])
        if (x1 === x2)
        {
            return []
        }
        return this.blockRangesForRect(this.s.lines,x1,y1,x2,y2)
    }).bind(this),blockRangesForShape:(function (shape, cursor)
    {
        var x1, x2, y1, y2

        if (_k_.empty(this.s.lines))
        {
            return []
        }
        y1 = _k_.min(cursor[1],this.s.lines.length - 1)
        y2 = _k_.min(cursor[1] + shape.y2,this.s.lines.length - 1)
        x1 = cursor[0]
        x2 = x1 + shape.x2
        return this.blockRangesForRect(this.s.lines,x1,y1,x2,y2)
    }).bind(this),blockRangesForRect:(function (lines, x1, y1, x2, y2)
    {
        var len, rngs, xe, y

        rngs = []
        for (y = y1; y <= y2; y++)
        {
            if (y >= lines.length)
            {
                continue
            }
            len = lines[y].length
            if (x1 >= len)
            {
                continue
            }
            xe = _k_.min(x2,len)
            if (xe <= x1)
            {
                continue
            }
            rngs.push([x1,y,xe,y])
        }
        return rngs
    }).bind(this),updateVisual:(function ()
    {
        var anchors, cursor, cursors, i, pair, pairs, rngs, same

        if (!this.novim.visual)
        {
            return
        }
        pairs = this.visualPairs()
        cursors = pairs.map(function (p)
        {
            return [p[1][0],p[1][1]]
        })
        anchors = pairs.map(function (p)
        {
            return [p[0][0],p[0][1]]
        })
        this.novim.visualAnchors = anchors
        same = cursors.length === this.s.cursors.length
        if (same)
        {
            var list = _k_.list(cursors)
            for (i = 0; i < list.length; i++)
            {
                cursor = list[i]
                if (!belt.samePos(cursor,this.s.cursors[i]))
                {
                    same = false
                }
            }
        }
        if (!same)
        {
            this.setCursors(cursors,{main:this.mainCursor()})
        }
        rngs = []
        var list1 = _k_.list(pairs)
        for (var _12_ = 0; _12_ < list1.length; _12_++)
        {
            pair = list1[_12_]
            if (this.novim.visual === 'block')
            {
                rngs = rngs.concat(this.visualBlockRanges(pair[0],pair[1]))
            }
            else
            {
                rngs.push(this.visualRangeForPair(pair[0],pair[1]))
            }
        }
        return this.setSelections(rngs)
    }).bind(this),visualDelete:(function (register)
    {
        var blockStarts, linewise, rngs

        rngs = this.s.selections.asMutable()
        if (_k_.empty(rngs))
        {
            return
        }
        linewise = this.novim.visual === 'line'
        blockStarts = null
        if (this.novim.visual === 'block')
        {
            blockStarts = this.visualPairs().map(function (p)
            {
                return [_k_.min(p[0][0],p[1][0]),_k_.min(p[0][1],p[1][1])]
            })
        }
        this.setNovimRegister(rngs,linewise,register,'delete')
        this.rememberVisual()
        this.lastChange = {operator:'visualDelete',linewise:linewise,register:register,shapes:this.visualRepeatShapes()}
        this.begin()
        this.deleteRanges(rngs,this.allCursors(),linewise)
        this.end()
        if (blockStarts)
        {
            this.setCursors(blockStarts,{main:this.s.main})
        }
        return this.stopVisual(false,false)
    }).bind(this),visualYank:(function (register)
    {
        var linewise, pairs, rngs, starts

        rngs = this.s.selections.asMutable()
        if (_k_.empty(rngs))
        {
            return
        }
        linewise = this.novim.visual === 'line'
        this.setNovimRegister(rngs,linewise,register,'yank')
        this.flashYank(rngs)
        if (this.novim.visual === 'block')
        {
            pairs = this.visualPairs()
            starts = pairs.map(function (p)
            {
                return [_k_.min(p[0][0],p[1][0]),_k_.min(p[0][1],p[1][1])]
            })
        }
        else
        {
            starts = rngs.map(function (r)
            {
                return [r[0],r[1]]
            })
        }
        this.rememberVisual()
        this.setCursors(starts,{main:this.mainCursor()})
        return this.stopVisual(false,false)
    }).bind(this),visualChange:(function ()
    {
        var rngs

        rngs = this.s.selections.asMutable()
        if (_k_.empty(rngs))
        {
            return
        }
        this.rememberVisual()
        this.startNovimInsert({kind:'visual',linewise:this.novim.visual === 'line',shapes:this.visualRepeatShapes()})
        this.setCursors(belt.endPositionsOfRanges(rngs),{main:this.mainCursor()})
        this.novim.visual = null
        return this.novim.visualAnchors = []
    }).bind(this),visualReplace:(function (text)
    {
        var changed, pairs, rngs, shapes, starts

        rngs = this.s.selections.asMutable()
        if (_k_.empty(rngs))
        {
            return
        }
        if (this.novim.visual === 'block')
        {
            pairs = this.visualPairs()
            starts = pairs.map(function (p)
            {
                return [_k_.min(p[0][0],p[1][0]),_k_.min(p[0][1],p[1][1])]
            })
        }
        else
        {
            starts = rngs.map(function (r)
            {
                return [r[0],r[1]]
            })
        }
        shapes = this.visualRepeatShapes()
        this.rememberVisual()
        this.begin()
        changed = this.replaceRanges(rngs,text)
        this.end()
        if (!changed)
        {
            return
        }
        starts = starts.map((function (p)
        {
            return [_k_.min(p[0],this.s.lines[p[1]].length),p[1]]
        }).bind(this))
        this.setCursors(starts,{main:this.s.main})
        this.stopVisual(false,false)
        return this.lastChange = {operator:'visualReplace',char:text,shapes:shapes}
    }).bind(this),visualBlockInsert:(function (after)
    {
        var cursors, rngs

        rngs = this.s.selections
        if (_k_.empty(rngs))
        {
            return
        }
        cursors = rngs.map(function (r)
        {
            return [(after ? r[2] : r[0]),r[1]]
        })
        this.rememberVisual()
        this.startNovimInsert({kind:((after ? 'blockAppend' : 'blockPrepend')),shapes:this.visualRepeatShapes()})
        this.stopVisual(false,false)
        return this.setCursors(cursors,{main:this.s.main})
    }).bind(this),visualRepeatShapes:(function ()
    {
        var rng, shapes, x1, x2, y1, y2

        shapes = []
        if (this.novim.visual === 'line')
        {
            y1 = Infinity
            y2 = -1
            var list = _k_.list(this.s.selections)
            for (var _13_ = 0; _13_ < list.length; _13_++)
            {
                rng = list[_13_]
                y1 = _k_.min(y1,rng[1])
                y2 = _k_.max(y2,rng[3])
            }
            shapes.push({linewise:true,count:y2 - y1 + 1})
        }
        else if (this.novim.visual === 'block')
        {
            if (!_k_.empty(this.s.selections))
            {
                x1 = Infinity
                x2 = -1
                y1 = Infinity
                y2 = -1
                var list1 = _k_.list(this.s.selections)
                for (var _14_ = 0; _14_ < list1.length; _14_++)
                {
                    rng = list1[_14_]
                    x1 = _k_.min(x1,rng[0])
                    x2 = _k_.max(x2,rng[2])
                    y1 = _k_.min(y1,rng[1])
                    y2 = _k_.max(y2,rng[3])
                }
                shapes.push({block:true,x1:0,y1:0,x2:x2 - x1,y2:y2 - y1})
            }
        }
        else
        {
            var list2 = _k_.list(this.s.selections)
            for (var _15_ = 0; _15_ < list2.length; _15_++)
            {
                rng = list2[_15_]
                shapes.push({linewise:false,x1:0,y1:0,x2:rng[2] - rng[0],y2:rng[3] - rng[1]})
            }
        }
        return shapes
    }).bind(this),visualSwap:(function ()
    {
        var anchor, anchors, cursor, cursors, i

        if (!this.novim.visual)
        {
            return
        }
        cursors = this.allCursors()
        anchors = this.novim.visualAnchors
        var list = _k_.list(cursors)
        for (i = 0; i < list.length; i++)
        {
            cursor = list[i]
            if (!anchors[i])
            {
                continue
            }
            anchor = anchors[i]
            anchors[i] = [cursor[0],cursor[1]]
            cursors[i] = [anchor[0],anchor[1]]
        }
        this.novim.visualAnchors = anchors
        this.setCursors(cursors,{main:this.mainCursor()})
        return this.updateVisual()
    }).bind(this),visualTextObject:(function (spec)
    {
        var cursor, cursors, rng, rngs

        if (!this.novim.visual)
        {
            return
        }
        rngs = []
        var list = _k_.list(this.allCursors())
        for (var _17_ = 0; _17_ < list.length; _17_++)
        {
            cursor = list[_17_]
            rng = motion.range(this.s.lines,cursor,spec)
            if (!rng)
            {
                continue
            }
            if (belt.isEmptyRange(rng))
            {
                continue
            }
            rngs.push(rng)
        }
        if (_k_.empty(rngs))
        {
            return
        }
        this.novim.visualAnchors = rngs.map(function (r)
        {
            return [r[0],r[1]]
        })
        cursors = rngs.map(function (r)
        {
            return [_k_.max(r[0],r[2] - 1),r[3]]
        })
        this.setCursors(cursors,{main:this.mainCursor()})
        return this.updateVisual()
    }).bind(this),indentByMotion:(function (spec, deindent = false)
    {
        var cursor, indices, rng

        indices = []
        var list = _k_.list(this.allCursors())
        for (var _18_ = 0; _18_ < list.length; _18_++)
        {
            cursor = list[_18_]
            rng = this.rangeForMotion(cursor,spec)
            if (!rng)
            {
                continue
            }
            indices = indices.concat(belt.lineIndicesForRange(rng))
        }
        if (_k_.empty(indices))
        {
            return
        }
        this.indentAtIndices(indices,deindent)
        return this.lastChange = {operator:(deindent ? 'deindent' : 'indent'),motion:_k_.copy((spec))}
    }).bind(this),indentVisual:(function (count, deindent = false)
    {
        var anchor, anchors, indents, index, indices, oldIndent, shift

        indices = belt.lineIndicesForRanges(this.s.selections)
        if (_k_.empty(indices))
        {
            return
        }
        indices = Array.from(new Set(indices))
        indents = {}
        var list = _k_.list(indices)
        for (var _19_ = 0; _19_ < list.length; _19_++)
        {
            index = list[_19_]
            indents[index] = belt.numIndent(this.s.lines[index])
        }
        this.indentAtIndices(indices,deindent,((count != null ? count : 1)))
        anchors = []
        var list1 = _k_.list(this.novim.visualAnchors)
        for (var _1a_ = 0; _1a_ < list1.length; _1a_++)
        {
            anchor = list1[_1a_]
            oldIndent = indents[anchor[1]]
            if ((oldIndent != null))
            {
                shift = belt.numIndent(this.s.lines[anchor[1]]) - oldIndent
                anchors.push([_k_.max(0,anchor[0] + shift),anchor[1]])
            }
            else
            {
                anchors.push([anchor[0],anchor[1]])
            }
        }
        this.novim.visualAnchors = anchors
        this.lastChange = {operator:(deindent ? 'deindent' : 'indent'),motion:{kind:'line',count:indices.length}}
        return this.updateVisual()
    }).bind(this),indentAtIndices:(function (indices, deindent = false, times = 1)
    {
        var cursors, i, lines, n, selections

        indices = Array.from(new Set(indices))
        indices.sort(function (a, b)
        {
            return a - b
        })
        if (_k_.empty(indices))
        {
            return
        }
        n = _k_.max(1,((times != null ? times : 1)))
        this.begin()
        for (i = 0; i < n; i++)
        {
            if (deindent)
            {
                ;[lines,selections,cursors] = belt.deindentLineRangesAndPositionsAtIndices(this.s.lines,this.s.selections,this.s.cursors,indices,this.indentUnit)
            }
            else
            {
                ;[lines,selections,cursors] = belt.indentLineRangesAndPositionsAtIndices(this.s.lines,this.s.selections,this.s.cursors,indices,this.indentUnit)
            }
            this.setLines(lines)
            this.setSelections(selections)
            this.setCursors(cursors,{main:this.mainCursor()})
        }
        return this.end()
    }).bind(this),applyChange:(function (cmd)
    {
        this.lastChange = cmd
        return this.deleteByMotion(cmd.motion,cmd.register)
    }).bind(this),beginNovimInsert:(function ()
    {
        var host, _699_26_

        host = ((_699_26_=this.sheetPage) != null ? _699_26_ : this)
        if (host.novimInsertGroup)
        {
            return
        }
        host.novimInsertGroup = true
        return host.begin()
    }).bind(this),endNovimInsert:(function ()
    {
        var host, _708_26_

        host = ((_708_26_=this.sheetPage) != null ? _708_26_ : this)
        if (!host.novimInsertGroup)
        {
            return
        }
        host.novimInsertGroup = false
        return host.end()
    }).bind(this),startNovimInsert:(function (spec)
    {
        var _721_27_

        this.beginNovimInsert()
        this.novim.insert = _k_.copy(spec)
        this.novim.insert.text = ((_721_27_=this.novim.insert.text) != null ? _721_27_ : '')
        switch (spec.kind)
        {
            case 'append':
                this.moveCursors('right')
                break
            case 'appendEol':
                this.moveCursors('eol')
                break
            case 'insertAtIndent':
                this.moveCursors('ind')
                break
        }

        this.stopMode('novim')
        return this.novim.insert
    }).bind(this),startNovimReplace:(function (count)
    {
        var i, n

        if ((this.rectree != null))
        {
            return
        }
        this.beginNovimInsert()
        n = _k_.max(1,((count != null ? count : 1)))
        this.novim.insert = {kind:'replace',text:'',count:n,undo:[]}
        for (i = 0; i < this.s.cursors.length; i++)
        {
            this.novim.insert.undo.push([])
        }
        return this.novim.insert
    }).bind(this),replaceNovimChar:(function (text)
    {
        var c, changed, cursors, i, line, lines, newLine, ni, old, si, x

        ni = this.novim.insert
        if (!ni || ni.kind !== 'replace')
        {
            return false
        }
        lines = this.s.lines.map(function (l)
        {
            return l
        })
        cursors = this.allCursors()
        changed = false
        var list = _k_.list(cursors)
        for (i = 0; i < list.length; i++)
        {
            c = list[i]
            if (!ni.undo[i])
            {
                ni.undo[i] = []
            }
            line = lines[c[1]]
            si = _k_.min(c[0],line.length)
            x = si
            old = null
            if (si < line.length)
            {
                old = line[si]
            }
            if ((old != null))
            {
                newLine = line.slice(0, typeof si === 'number' ? si : -1).concat([text]).concat(line.slice(si + 1))
            }
            else
            {
                newLine = line.slice(0, typeof si === 'number' ? si : -1).concat([text])
            }
            lines[c[1]] = newLine
            ni.undo[i].push({x:x,y:c[1],old:old})
            c[0] = si + 1
            changed = true
        }
        if (!changed)
        {
            return false
        }
        this.setLines(lines)
        this.setCursors(cursors,{main:this.s.main})
        this.recordNovimInsert(text)
        return true
    }).bind(this),replaceNovimBackspace:(function ()
    {
        var c, changed, cursors, hist, i, line, lines, newLine, ni, rec, si

        ni = this.novim.insert
        if (!ni || ni.kind !== 'replace')
        {
            return false
        }
        lines = this.s.lines.map(function (l)
        {
            return l
        })
        cursors = this.allCursors()
        changed = false
        var list = _k_.list(cursors)
        for (i = 0; i < list.length; i++)
        {
            c = list[i]
            hist = ni.undo[i]
            if (_k_.empty(hist))
            {
                continue
            }
            rec = hist.pop()
            if (!rec)
            {
                continue
            }
            if (rec.y < 0 || rec.y >= lines.length)
            {
                continue
            }
            line = lines[rec.y]
            si = rec.x
            if (si >= line.length)
            {
                continue
            }
            if ((rec.old != null))
            {
                newLine = line.slice(0, typeof si === 'number' ? si : -1).concat([rec.old]).concat(line.slice(si + 1))
            }
            else
            {
                newLine = line.slice(0, typeof si === 'number' ? si : -1).concat(line.slice(si + 1))
            }
            lines[rec.y] = newLine
            c[0] = rec.x
            c[1] = rec.y
            changed = true
        }
        if (!changed)
        {
            return false
        }
        this.setLines(lines)
        this.setCursors(cursors,{main:this.s.main})
        this.recordNovimBackspace()
        return true
    }).bind(this),recordNovimInsert:(function (text)
    {
        if (!this.novim.insert || this.novimReplaying)
        {
            return
        }
        if (this.novim.insert.kind === 'replace' && _k_.in('\n',text))
        {
            this.novim.insert.undo = this.novim.insert.undo.map(function (h)
            {
                return []
            })
        }
        return this.novim.insert.text += text
    }).bind(this),recordNovimBackspace:(function ()
    {
        var text

        if (!this.novim.insert || this.novimReplaying)
        {
            return
        }
        text = this.novim.insert.text
        if (text.length)
        {
            return this.novim.insert.text = text.slice(0, -1)
        }
    }).bind(this),finishNovimInsert:(function ()
    {
        var i, insert, n, text, _861_36_

        if (!this.novim.insert)
        {
            this.endNovimInsert()
            return
        }
        insert = this.novim.insert
        this.novim.insert = null
        if (insert.kind === 'replace')
        {
            n = _k_.max(1,(((_861_36_=insert.count) != null ? _861_36_ : 1)))
            if (n > 1 && !_k_.empty(insert.text) && !(_k_.in('\n',insert.text)))
            {
                this.replaceTextAtCursors(insert.text,(n - 1))
            }
            text = ''
            for (i = 0; i < n; i++)
            {
                text += insert.text
            }
            this.lastChange = {operator:'replaceMode',text:text}
        }
        else
        {
            this.lastChange = {operator:'insert',insert:insert}
        }
        return this.endNovimInsert()
    }).bind(this),repeatChange:(function (count)
    {
        var spec

        if (!this.lastChange)
        {
            return
        }
        switch (this.lastChange.operator)
        {
            case 'replace':
                return this.replaceChars(this.lastChange.char,((count > 1 ? count : this.lastChange.count)))

            case 'toggleCase':
                return this.toggleCase(((count > 1 ? count : this.lastChange.count)))

            case 'joinLinesVim':
                return this.joinLinesVim(((count > 1 ? count : this.lastChange.count)))

            case 'indent':
                return this.repeatIndent(count,false)

            case 'deindent':
                return this.repeatIndent(count,true)

            case 'insert':
                return this.repeatInsert(count)

            case 'put':
                return this.repeatPut(count)

            case 'visualDelete':
                return this.repeatVisual(count,'delete')

            case 'visualReplace':
                return this.repeatVisual(count,'replace')

            case 'visualCase':
                return this.repeatVisual(count,'case')

            case 'replaceMode':
                return this.repeatReplaceMode(count)

            case 'case':
                return this.repeatCase(count)

            default:
                spec = _k_.copy(this.lastChange.motion)
                if (count > 1)
            {
                spec.count = count
            }
                return this.deleteByMotion(spec,this.lastChange.register)
        }

    }).bind(this),repeatIndent:(function (count, deindent)
    {
        var spec, _899_40_

        spec = _k_.copy((((_899_40_=this.lastChange.motion) != null ? _899_40_ : {kind:'line',count:1})))
        if (count > 1)
        {
            spec.count = count
        }
        return this.indentByMotion(spec,deindent)
    }).bind(this),repeatCase:(function (count)
    {
        var spec

        spec = _k_.copy(this.lastChange.motion)
        if (count > 1)
        {
            spec.count = count
        }
        return this.caseByMotion(spec,this.lastChange.kind)
    }).bind(this),repeatReplaceMode:(function (count)
    {
        var n, text

        text = this.lastChange.text
        if (_k_.empty(text))
        {
            return
        }
        if (_k_.in('\n',text))
        {
            return
        }
        n = _k_.max(1,((count != null ? count : 1)))
        return this.replaceTextAtCursors(text,n)
    }).bind(this),replaceTextAtCursors:(function (text, times)
    {
        var c, changed, cursors, gone, graphemes, k, line, lines, n, newLine, si

        graphemes = kseg(text)
        if (_k_.empty(graphemes))
        {
            return
        }
        n = _k_.max(1,((times != null ? times : 1)))
        lines = this.s.lines.map(function (l)
        {
            return l
        })
        cursors = this.allCursors()
        changed = false
        var list = _k_.list(cursors)
        for (var _1d_ = 0; _1d_ < list.length; _1d_++)
        {
            c = list[_1d_]
            for (k = 0; k < n; k++)
            {
                line = lines[c[1]]
                si = _k_.min(c[0],line.length)
                gone = _k_.min(graphemes.length,line.length - si)
                newLine = line.slice(0, typeof si === 'number' ? si : -1).concat(graphemes).concat(line.slice(si + gone))
                lines[c[1]] = newLine
                c[0] = si + graphemes.length
                changed = true
            }
        }
        if (!changed)
        {
            return
        }
        this.setLines(lines)
        this.setCursors(cursors,{main:this.s.main})
        return true
    }).bind(this),repeatPut:(function (count)
    {
        var n

        n = _k_.max(1,((count > 1 ? count : this.lastChange.count)))
        return this.putRegLines(this.lastChange.reg,n,this.lastChange.after)
    }).bind(this),repeatInsert:(function (count)
    {
        var i, insert, n

        insert = this.lastChange.insert
        n = _k_.max(1,((count != null ? count : 1)))
        for (i = 0; i < n; i++)
        {
            this.replayInsert(insert)
        }
    }).bind(this),replayInsert:(function (insert)
    {
        switch (insert.kind)
        {
            case 'insert':
                return this.insertForRepeat(insert.text)

            case 'append':
                this.moveCursors('right')
                return this.insertForRepeat(insert.text)

            case 'appendEol':
                this.moveCursors('eol')
                return this.insertForRepeat(insert.text)

            case 'insertAtIndent':
                this.moveCursors('ind')
                return this.insertForRepeat(insert.text)

            case 'openLineAfter':
                this.putOpenLines(insert,true)
                return this.insertForRepeat(insert.text)

            case 'openLineBefore':
                this.putOpenLines(insert,false)
                return this.insertForRepeat(insert.text)

            case 'blockPrepend':
                return this.replayBlockInsert(insert,false)

            case 'blockAppend':
                return this.replayBlockInsert(insert,true)

            case 'change':
                return this.replayChange(insert)

            case 'visual':
                return this.replayVisual(insert,'change')

            default:
                console.log('novim unknown insert ▸',insert.kind)
        }

    }).bind(this),replayChange:(function (insert)
    {
        var linewise, rngs, spec

        spec = _k_.copy(insert.motion)
        rngs = this.selectByMotion(spec)
        if (_k_.empty(rngs))
        {
            return
        }
        linewise = motion.isLinewise(spec)
        this.setNovimRegister(rngs,linewise,insert.register,'change')
        this.setCursors(belt.endPositionsOfRanges(rngs),{main:this.s.main})
        return this.insertForRepeat(insert.text)
    }).bind(this),putOpenLines:(function (insert, after)
    {
        var i, n, _1004_32_

        n = _k_.max(1,(((_1004_32_=insert.count) != null ? _1004_32_ : 1)))
        this.begin()
        for (i = 0; i < n; i++)
        {
            this.putLines([''],after)
        }
        return this.end()
    }).bind(this),replayBlockInsert:(function (insert, after)
    {
        var cursors, rngs, shape

        shape = insert.shapes[0]
        if (!shape)
        {
            return
        }
        rngs = this.blockRangesForShape(shape,this.mainCursor())
        if (_k_.empty(rngs))
        {
            return
        }
        cursors = rngs.map(function (r)
        {
            return [(after ? r[2] : r[0]),r[1]]
        })
        this.setCursors(cursors,{main:this.s.main})
        return this.insertForRepeat(insert.text)
    }).bind(this),insertForRepeat:(function (text)
    {
        this.novimReplaying = true
        this.insert(text)
        return this.novimReplaying = false
    }).bind(this),repeatVisual:(function (count, action)
    {
        var i, n

        n = _k_.max(1,((count != null ? count : 1)))
        for (i = 0; i < n; i++)
        {
            this.replayVisual(this.lastChange,action)
        }
    }).bind(this),replayVisual:(function (change, action)
    {
        var changed, cursor, cursors, i, lines, rng, rngs, shape, starts, x, y, _1054_66_

        rngs = []
        cursors = this.allCursors()
        if (change.shapes.length && change.shapes[0].block)
        {
            cursors = [this.mainCursor()]
        }
        var list = _k_.list(cursors)
        for (i = 0; i < list.length; i++)
        {
            cursor = list[i]
            shape = ((_1054_66_=change.shapes[_k_.min(i,change.shapes.length - 1)]) != null ? _1054_66_ : change.shapes[0])
            if (!shape)
            {
                continue
            }
            if (shape.block)
            {
                var list1 = _k_.list(this.blockRangesForShape(shape,cursor))
                for (var _1f_ = 0; _1f_ < list1.length; _1f_++)
                {
                    rng = list1[_1f_]
                    rngs.push(rng)
                }
                continue
            }
            rng = this.rangeForVisualShape(shape,cursor)
            if (!rng)
            {
                continue
            }
            if (belt.isEmptyRange(rng))
            {
                continue
            }
            rngs.push(rng)
        }
        if (_k_.empty(rngs))
        {
            return
        }
        if (action === 'delete')
        {
            this.setNovimRegister(rngs,change.linewise,change.register,'delete')
            this.begin()
            this.deleteRanges(rngs,this.allCursors(),change.linewise)
            return this.end()
        }
        else if (action === 'replace')
        {
            this.begin()
            changed = this.replaceRanges(rngs,change.char)
            this.end()
            if (!changed)
            {
                return
            }
            if (change.shapes.length && change.shapes[0].block)
            {
                x = Infinity
                y = Infinity
                var list2 = _k_.list(rngs)
                for (var _20_ = 0; _20_ < list2.length; _20_++)
                {
                    rng = list2[_20_]
                    x = _k_.min(x,rng[0])
                    y = _k_.min(y,rng[1])
                }
                starts = [[x,y]]
            }
            else
            {
                starts = rngs.map(function (r)
                {
                    return [r[0],r[1]]
                })
            }
            lines = this.s.lines
            starts = starts.map(function (p)
            {
                return [_k_.min(p[0],lines[p[1]].length),p[1]]
            })
            return this.setCursors(starts,{main:this.s.main})
        }
        else if (action === 'case')
        {
            this.begin()
            this.changeCaseInRanges(rngs,change.kind)
            this.end()
            if (change.shapes.length && change.shapes[0].block)
            {
                x = Infinity
                y = Infinity
                var list3 = _k_.list(rngs)
                for (var _21_ = 0; _21_ < list3.length; _21_++)
                {
                    rng = list3[_21_]
                    x = _k_.min(x,rng[0])
                    y = _k_.min(y,rng[1])
                }
                starts = [[x,y]]
            }
            else
            {
                starts = rngs.map(function (r)
                {
                    return [r[0],r[1]]
                })
            }
            lines = this.s.lines
            starts = starts.map(function (p)
            {
                return [_k_.min(p[0],lines[p[1]].length),p[1]]
            })
            return this.setCursors(starts,{main:this.s.main})
        }
        else
        {
            this.setSelections(rngs)
            this.setCursors(belt.endPositionsOfRanges(rngs),{main:this.s.main})
            return this.insertForRepeat(change.text)
        }
    }).bind(this),rangeForVisualShape:(function (shape, cursor)
    {
        var lines, x1, x2, y1, y2

        lines = this.s.lines
        if (_k_.empty(lines))
        {
            return
        }
        if (shape.linewise)
        {
            y1 = _k_.min(cursor[1],lines.length - 1)
            y2 = _k_.min(cursor[1] + shape.count - 1,lines.length - 1)
            return [0,y1,lines[y2].length,y2]
        }
        y1 = _k_.min(cursor[1],lines.length - 1)
        y2 = _k_.min(cursor[1] + shape.y2,lines.length - 1)
        x1 = _k_.min(cursor[0],lines[y1].length)
        x2 = _k_.min(cursor[0] + shape.x2,lines[y2].length)
        return [x1,y1,x2,y2]
    }).bind(this),usesClipboard:(function (register)
    {
        if (register === 'clipboard')
        {
            register = '+'
        }
        if (_k_.in(register,['+','*']))
        {
            return true
        }
        if (register)
        {
            return false
        }
        return novim.clipboardEnabled()
    }).bind(this),copyRegisterToClipboard:(function (reg)
    {
        return this.novim.register.writeClipboard(reg)
    }).bind(this),registerFromClipboard:(function ()
    {
        return this.novim.register.readClipboard()
    }).bind(this),selectByMotion:(function (spec)
    {
        var cursor, rng, rngs

        rngs = []
        var list = _k_.list(this.allCursors())
        for (var _22_ = 0; _22_ < list.length; _22_++)
        {
            cursor = list[_22_]
            rng = this.rangeForMotion(cursor,spec)
            if (!rng)
            {
                continue
            }
            if (belt.isEmptyRange(rng) && !motion.isLinewise(spec))
            {
                continue
            }
            rngs.push(rng)
        }
        if (_k_.empty(rngs))
        {
            return
        }
        rngs = motion.mergeRanges(rngs)
        this.setSelections(rngs)
        return rngs
    }).bind(this),setNovimRegister:(function (rngs, linewise, register, operation = 'yank')
    {
        var rng, texts, value

        texts = []
        var list = _k_.list(rngs)
        for (var _23_ = 0; _23_ < list.length; _23_++)
        {
            rng = list[_23_]
            texts.push(belt.textForLineRange(this.s.lines,rng))
        }
        value = {lines:texts.join('\n').split('\n'),linewise:linewise}
        this.novim.register.write(register,value,operation)
        if (this.usesClipboard(register) && !register)
        {
            return this.copyRegisterToClipboard(value)
        }
    }).bind(this),deleteByMotion:(function (spec, register)
    {
        var linewise, rngs

        rngs = this.selectByMotion(spec)
        if (_k_.empty(rngs))
        {
            return
        }
        linewise = motion.isLinewise(spec)
        this.setNovimRegister(rngs,linewise,register,'delete')
        this.begin()
        this.deleteRanges(rngs,this.allCursors(),linewise)
        return this.end()
    }).bind(this),changeByMotion:(function (spec, register)
    {
        var linewise, rngs

        rngs = this.selectByMotion(spec)
        if (_k_.empty(rngs))
        {
            return
        }
        linewise = motion.isLinewise(spec)
        this.setNovimRegister(rngs,linewise,register,'change')
        this.setCursors(belt.endPositionsOfRanges(rngs))
        return this.startNovimInsert({kind:'change',motion:_k_.copy((spec)),register:register})
    }).bind(this),yankByMotion:(function (spec, register)
    {
        var cursor, cursors, idx, linewise, rng, rngs

        linewise = motion.isLinewise(spec)
        cursors = this.allCursors()
        rngs = []
        var list = _k_.list(cursors)
        for (idx = 0; idx < list.length; idx++)
        {
            cursor = list[idx]
            rng = this.rangeForMotion(cursor,spec)
            if (!rng)
            {
                continue
            }
            if (belt.isEmptyRange(rng) && !linewise)
            {
                continue
            }
            rngs.push(rng)
            if (!linewise)
            {
                cursors[idx] = [rng[0],rng[1]]
            }
        }
        if (_k_.empty(rngs))
        {
            return
        }
        this.setNovimRegister(rngs,linewise,register,'yank')
        this.flashYank(rngs)
        if (!linewise)
        {
            this.setCursors(cursors,{main:this.s.main})
            return this.clampCursorsToLines()
        }
    }).bind(this),flashYank:(function (rngs)
    {
        var flashMs

        if (_k_.empty(rngs))
        {
            return
        }
        if (this.novim.yankFlashTimer)
        {
            clearTimeout(this.novim.yankFlashTimer)
        }
        flashMs = config.get('novim.yankFlashMs',500)
        this.novim.yankFlash = rngs
        return this.novim.yankFlashTimer = setTimeout(((function ()
        {
            return this.clearYankFlash()
        }).bind(this)),flashMs)
    }).bind(this),clearYankFlash:(function ()
    {
        if (this.novim.yankFlashTimer)
        {
            clearTimeout(this.novim.yankFlashTimer)
        }
        this.novim.yankFlashTimer = null
        if (!this.novim.yankFlash)
        {
            return
        }
        this.novim.yankFlash = null
        return post.emit('redraw')
    }).bind(this),registerForPut:(function (register)
    {
        if (this.usesClipboard(register))
        {
            return this.novim.register.read('+')
        }
        if (register)
        {
            return this.novim.register.read(register)
        }
        return this.novim.register.value
    }).bind(this),putRegister:(function (count, after, register)
    {
        var n, reg

        reg = this.registerForPut(register)
        if (!reg || _k_.empty(reg.lines))
        {
            return
        }
        n = _k_.max(1,((count != null ? count : 1)))
        this.putRegLines(reg,n,after)
        return this.lastChange = {operator:'put',after:after,count:n,register:register,reg:{lines:_k_.copy((reg.lines)),linewise:reg.linewise}}
    }).bind(this),putRegLines:(function (reg, count, after)
    {
        var i

        this.begin()
        for (i = 0; i < count; i++)
        {
            if (reg.linewise)
            {
                this.putLines(reg.lines,after)
            }
            else
            {
                this.putText(reg.lines.join('\n'),after)
            }
        }
        return this.end()
    }).bind(this),putLines:(function (insertLines, after)
    {
        var at, c, cursors, head, idx, lines, newCursors, offset, order, segls, x, y

        segls = kseg.segls(insertLines)
        lines = this.s.lines.map(function (l)
        {
            return l
        })
        cursors = this.allCursors()
        order = []
        var list = _k_.list(cursors)
        for (idx = 0; idx < list.length; idx++)
        {
            c = list[idx]
            order.push(idx)
        }
        order.sort(function (a, b)
        {
            if (cursors[a][1] === cursors[b][1])
            {
                return cursors[a][0] - cursors[b][0]
            }
            else
            {
                return cursors[a][1] - cursors[b][1]
            }
        })
        newCursors = []
        offset = 0
        var list1 = _k_.list(order)
        for (var _26_ = 0; _26_ < list1.length; _26_++)
        {
            idx = list1[_26_]
            y = cursors[idx][1] + offset
            at = (after ? y + 1 : y)
            lines = lines.slice(0, typeof at === 'number' ? at : -1).concat(segls).concat(lines.slice(at))
            head = segls[0]
            x = _k_.min(belt.numIndent(head),_k_.max(0,belt.lineLength(head) - 1))
            newCursors.push([x,at])
            offset += segls.length
        }
        this.setLines(lines)
        return this.setCursors(newCursors)
    }).bind(this),putText:(function (text, after)
    {
        var c, cursors, lines, newLines, newPosl, posl, x

        lines = this.s.lines
        cursors = this.allCursors()
        posl = []
        var list = _k_.list(cursors)
        for (var _27_ = 0; _27_ < list.length; _27_++)
        {
            c = list[_27_]
            x = _k_.min(c[0],lines[c[1]].length)
            if (!after)
            {
                x = _k_.max(0,x - 1)
            }
            posl.push([x,c[1]])
        }
        ;[newLines,newPosl] = belt.insertTextAtPositions(lines,text,posl)
        this.setLines(newLines)
        return this.setCursors(newPosl)
    }).bind(this),openLine:(function (count, after)
    {
        this.beginNovimInsert()
        this.putOpenLines({count:count},after)
        return this.startNovimInsert({kind:(after ? 'openLineAfter' : 'openLineBefore'),count:count})
    }).bind(this),insertAtIndent:(function ()
    {
        return this.startNovimInsert({kind:'insertAtIndent'})
    }).bind(this),replaceRanges:(function (rngs, text)
    {
        var changed, ei, i, len, line, lines, repl, rng, si, x1, x2, y, y1, y2

        lines = this.s.lines.map(function (l)
        {
            return l
        })
        changed = false
        var list = _k_.list(rngs)
        for (var _28_ = 0; _28_ < list.length; _28_++)
        {
            rng = list[_28_]
            ;[x1,y1,x2,y2] = rng
            for (y = y1; y <= y2; y++)
            {
                if (y < 0 || y >= lines.length)
                {
                    continue
                }
                line = lines[y]
                len = line.length
                si = _k_.clamp(0,len,((y === y1 ? x1 : 0)))
                ei = _k_.clamp(0,len,((y === y2 ? x2 : len)))
                if (ei <= si)
                {
                    continue
                }
                repl = []
                for (i = 0; i < ei - si; i++)
                {
                    repl.push(text)
                }
                lines[y] = line.slice(0, typeof si === 'number' ? si : -1).concat(repl).concat(line.slice(ei))
                changed = true
            }
        }
        if (!changed)
        {
            return false
        }
        this.setLines(lines)
        return true
    }).bind(this),replaceChars:(function (text, count)
    {
        var c, changed, cursors, i, line, lines, n, newLine, repl, segi

        n = _k_.max(1,((count != null ? count : 1)))
        lines = this.s.lines.map(function (l)
        {
            return l
        })
        cursors = this.allCursors()
        changed = false
        var list = _k_.list(cursors)
        for (var _29_ = 0; _29_ < list.length; _29_++)
        {
            c = list[_29_]
            line = lines[c[1]].asMutable()
            segi = _k_.min(c[0],line.length)
            if (segi + n > line.length)
            {
                continue
            }
            repl = []
            for (i = 0; i < n; i++)
            {
                repl.push(text)
            }
            newLine = line.slice(0, typeof segi === 'number' ? segi : -1).concat(repl).concat(line.slice(segi + n))
            lines[c[1]] = newLine
            c[0] = segi + n
            changed = true
        }
        if (!changed)
        {
            return
        }
        this.begin()
        this.setLines(lines)
        this.setCursors(cursors,{main:this.s.main})
        this.end()
        return this.lastChange = {operator:'replace',char:text,count:n}
    }).bind(this),changeCaseInRanges:(function (rngs, kind)
    {
        var changed, ei, i, len, line, lines, lower, newSeg, rng, seg, si, upper, x1, x2, y, y1, y2

        lines = this.s.lines.map(function (l)
        {
            return l
        })
        changed = false
        var list = _k_.list(rngs)
        for (var _2a_ = 0; _2a_ < list.length; _2a_++)
        {
            rng = list[_2a_]
            ;[x1,y1,x2,y2] = rng
            for (y = y1; y <= y2; y++)
            {
                if (y < 0 || y >= lines.length)
                {
                    continue
                }
                line = lines[y].asMutable()
                len = line.length
                si = _k_.clamp(0,len,((y === y1 ? x1 : 0)))
                ei = _k_.clamp(0,len,((y === y2 ? x2 : len)))
                if (ei <= si)
                {
                    continue
                }
                for (i = si; i < ei; i++)
                {
                    seg = line[i]
                    upper = seg.toUpperCase()
                    lower = seg.toLowerCase()
                    if (kind === 'lower')
                    {
                        newSeg = lower
                    }
                    else if (kind === 'upper')
                    {
                        newSeg = upper
                    }
                    else
                    {
                        newSeg = (upper !== seg ? upper : lower)
                    }
                    if (newSeg !== seg)
                    {
                        line[i] = newSeg
                        changed = true
                    }
                }
                lines[y] = line
            }
        }
        if (!changed)
        {
            return false
        }
        this.setLines(lines)
        return true
    }).bind(this),caseByMotion:(function (spec, kind)
    {
        var cursor, rng, rngs, starts

        rngs = []
        var list = _k_.list(this.allCursors())
        for (var _2b_ = 0; _2b_ < list.length; _2b_++)
        {
            cursor = list[_2b_]
            rng = this.rangeForMotion(cursor,spec)
            if (!rng)
            {
                continue
            }
            if (belt.isEmptyRange(rng))
            {
                continue
            }
            rngs.push(rng)
        }
        if (_k_.empty(rngs))
        {
            return
        }
        this.begin()
        this.changeCaseInRanges(rngs,kind)
        starts = rngs.map(function (r)
        {
            return [r[0],r[1]]
        })
        this.setCursors(starts,{main:this.s.main})
        this.end()
        return this.lastChange = {operator:'case',kind:kind,motion:_k_.copy((spec))}
    }).bind(this),visualCase:(function (kind)
    {
        var lines, pairs, rngs, shapes, starts

        rngs = this.s.selections.asMutable()
        if (_k_.empty(rngs))
        {
            return
        }
        if (this.novim.visual === 'block')
        {
            pairs = this.visualPairs()
            starts = pairs.map(function (p)
            {
                return [_k_.min(p[0][0],p[1][0]),_k_.min(p[0][1],p[1][1])]
            })
        }
        else
        {
            starts = rngs.map(function (r)
            {
                return [r[0],r[1]]
            })
        }
        shapes = this.visualRepeatShapes()
        this.rememberVisual()
        this.begin()
        this.changeCaseInRanges(rngs,kind)
        this.end()
        lines = this.s.lines
        starts = starts.map(function (p)
        {
            return [_k_.min(p[0],lines[p[1]].length),p[1]]
        })
        this.setCursors(starts,{main:this.s.main})
        this.stopVisual(false,false)
        return this.lastChange = {operator:'visualCase',kind:kind,shapes:shapes}
    }).bind(this),toggleCase:(function (count)
    {
        var c, changed, cursors, i, lasti, line, lines, n, seg, segi, upper

        n = _k_.max(1,((count != null ? count : 1)))
        lines = this.s.lines.map(function (l)
        {
            return l
        })
        cursors = this.allCursors()
        changed = false
        var list = _k_.list(cursors)
        for (var _2c_ = 0; _2c_ < list.length; _2c_++)
        {
            c = list[_2c_]
            line = lines[c[1]].asMutable()
            segi = c[0]
            if (segi >= line.length)
            {
                continue
            }
            lasti = _k_.min(line.length - 1,segi + n - 1)
            for (i = segi; i <= lasti; i++)
            {
                seg = line[i]
                upper = seg.toUpperCase()
                line[i] = (upper !== seg ? upper : seg.toLowerCase())
            }
            lines[c[1]] = line
            c[0] = _k_.min(lasti + 1,line.length - 1)
            changed = true
        }
        if (!changed)
        {
            return
        }
        this.begin()
        this.setLines(lines)
        this.setCursors(cursors,{main:this.s.main})
        this.end()
        return this.lastChange = {operator:'toggleCase',count:n}
    }).bind(this),joinLinesVim:(function (count)
    {
        var block, blocks, by, c, cursors, head, j, joined, lines, n, newCursors, nx, ny, part, parts, seam, starts, take, text, x, y

        n = _k_.max(2,((count != null ? count : 1)))
        lines = this.s.lines.map(function (l)
        {
            return l
        })
        cursors = this.allCursors()
        starts = []
        var list = _k_.list(cursors)
        for (var _2d_ = 0; _2d_ < list.length; _2d_++)
        {
            c = list[_2d_]
            if (c[1] < lines.length - 1 && !(_k_.in(c[1],starts)))
            {
                starts.push(c[1])
            }
        }
        if (_k_.empty(starts))
        {
            return
        }
        starts.sort(function (a, b)
        {
            return a - b
        })
        blocks = []
        var list1 = _k_.list(starts)
        for (var _2e_ = 0; _2e_ < list1.length; _2e_++)
        {
            y = list1[_2e_]
            if (blocks.length && y < blocks.slice(-1)[0][0] + blocks.slice(-1)[0][1])
            {
                continue
            }
            blocks.push([y,_k_.min(n,lines.length - y),0])
        }
        var list2 = _k_.list(blocks)
        for (var _2f_ = 0; _2f_ < list2.length; _2f_++)
        {
            block = list2[_2f_]
            ;[y,take] = block
            head = kseg.str(lines[y]).replace(/\s+$/,'')
            parts = [head]
            for (j = 1; j < take; j++)
            {
                text = kseg.str(lines[y + j]).replace(/^\s+/,'').replace(/\s+$/,'')
                parts.push(text)
            }
            joined = ''
            var list3 = _k_.list(parts)
            for (var _30_ = 0; _30_ < list3.length; _30_++)
            {
                part = list3[_30_]
                if (_k_.empty(part))
                {
                    continue
                }
                joined = (_k_.empty((joined)) ? part : joined + ' ' + part)
            }
            block[2] = belt.lineLength(head)
            lines.splice(y,take,kseg(joined))
        }
        newCursors = []
        var list4 = _k_.list(cursors)
        for (var _31_ = 0; _31_ < list4.length; _31_++)
        {
            c = list4[_31_]
            ;[x,y] = c
            ny = y
            nx = x
            var list5 = _k_.list(blocks)
            for (var _32_ = 0; _32_ < list5.length; _32_++)
            {
                block = list5[_32_]
                ;[by,take,seam] = block
                if ((by <= y && y < by + take))
                {
                    ny = by
                    nx = seam
                    break
                }
                if (by + take <= y)
                {
                    ny -= take - 1
                }
            }
            newCursors.push([nx,ny])
        }
        this.begin()
        this.setLines(lines)
        this.setCursors(newCursors,{main:this.s.main})
        this.end()
        return this.lastChange = {operator:'joinLinesVim',count:n}
    }).bind(this),moveByMotion:(function (spec, count = 1)
    {
        var i, jump, n, origin, _1659_23_

        n = ((_1659_23_=spec.count) != null ? _1659_23_ : count)
        jump = _k_.in(spec.kind,['eof','bof','sentence','sentenceBack','paragraph','paragraphBack','windowTop','windowMiddle','windowBottom'])
        origin = (jump ? this.mainCursor() : null)
        if (spec.kind === 'charFind')
        {
            this.moveByCharFind(spec,n)
        }
        else if (spec.kind === 'lineFirst')
        {
            if (n > 1)
            {
                this.moveCursors('down',{count:n - 1})
            }
            this.moveCursors('ind')
        }
        else if (_k_.in(spec.kind,['windowTop','windowMiddle','windowBottom']))
        {
            this.moveCursorsToWindowLine(spec.kind,n)
        }
        else
        {
            for (i = 1; i <= n; i++)
            {
                this.moveCursors(spec.kind)
            }
        }
        if (this.novim.visual)
        {
            this.updateVisual()
        }
        if (jump && !(_k_.eql(origin, this.mainCursor())))
        {
            return this.pushJump(origin)
        }
    }).bind(this),moveByCharFind:(function (spec, n)
    {
        var cursor, cursors, forward, idx, lines, pos

        lines = this.s.lines
        cursors = this.allCursors()
        forward = spec.forward !== false
        var list = _k_.list(cursors)
        for (idx = 0; idx < list.length; idx++)
        {
            cursor = list[idx]
            pos = motion.charFindPosition(lines,cursor,spec.target,n,spec.till,forward)
            if (pos && spec.repeat && spec.till && pos[0] === cursor[0] && pos[1] === cursor[1])
            {
                pos = motion.charFindPosition(lines,cursor,spec.target,n + 1,spec.till,forward)
            }
            if (pos)
            {
                cursors[idx] = pos
            }
        }
        this.setCursors(cursors,{main:this.s.main})
        return this.highlightCharFind(spec)
    }).bind(this),highlightCharFind:(function (spec)
    {
        var forward, p, spans

        spans = []
        forward = spec.forward !== false
        var list = _k_.list(motion.charFindLandings(this.s.lines,spec.target,spec.till,forward))
        for (var _34_ = 0; _34_ < list.length; _34_++)
        {
            p = list[_34_]
            if (p[0] < this.s.lines[p[1]].length)
            {
                spans.push([p[0],p[1],p[0] + 1,p[1]])
            }
        }
        return this.setHighlights(spans)
    }).bind(this),clampCursorsToLines:(function ()
    {
        var c, changed, cursors, x

        cursors = this.allCursors()
        changed = false
        var list = _k_.list(cursors)
        for (var _35_ = 0; _35_ < list.length; _35_++)
        {
            c = list[_35_]
            x = _k_.clamp(0,this.s.lines[c[1]].length,c[0])
            if (x !== c[0])
            {
                c[0] = x
                changed = true
            }
        }
        if (changed)
        {
            return this.setCursors(cursors,{main:this.s.main})
        }
    }).bind(this),undoCommand:(function (count)
    {
        var i, n

        if ((this.sheetPage != null))
        {
            return this.sheetPage.undoCommand(count)
        }
        n = _k_.max(1,((count != null ? count : 1)))
        for (i = 0; i < n; i++)
        {
            this.undo()
        }
    }).bind(this),collectSubstitutions:(function (y1, y2, spec)
    {
        var entries, line, res, y

        entries = []
        for (y = y1; y <= y2; y++)
        {
            if (y < 0 || y >= this.s.lines.length)
            {
                continue
            }
            line = kseg.str(this.s.lines[y])
            res = belt.substituteLine(line,spec)
            if (_k_.empty(res.matches))
            {
                continue
            }
            entries.push({y:y,line:line,matches:res.matches})
        }
        return entries
    }).bind(this),selectSubstitutions:(function (entries)
    {
        var cursors, entry, m, rngs

        rngs = []
        cursors = []
        var list = _k_.list(entries)
        for (var _36_ = 0; _36_ < list.length; _36_++)
        {
            entry = list[_36_]
            var list1 = _k_.list(entry.matches)
            for (var _37_ = 0; _37_ < list1.length; _37_++)
            {
                m = list1[_37_]
                rngs.push([m.x1,entry.y,m.x2,entry.y])
                cursors.push([m.x2,entry.y])
            }
        }
        if (_k_.empty(rngs))
        {
            return false
        }
        this.setSelections(rngs)
        this.setCursors(cursors,{main:0})
        return true
    }).bind(this),applySubstitutions:(function (entries, spec)
    {
        var entry, lastPos, lines, m, total

        lines = this.s.lines.map(function (l)
        {
            return kseg.str(l)
        })
        total = 0
        lastPos = null
        var list = _k_.list(entries)
        for (var _38_ = 0; _38_ < list.length; _38_++)
        {
            entry = list[_38_]
            lines[entry.y] = belt.joinSubstitution(entry.line,entry.matches,spec.tokens)
            var list1 = _k_.list(entry.matches)
            for (var _39_ = 0; _39_ < list1.length; _39_++)
            {
                m = list1[_39_]
                total += 1
                lastPos = [m.x1,entry.y]
            }
        }
        if (!total)
        {
            return 0
        }
        this.begin()
        this.setLines(lines)
        this.setCursors([lastPos])
        this.end()
        return total
    }).bind(this),applySubstitutionAt:(function (y, match, spec)
    {
        var lines

        if (y < 0 || y >= this.s.lines.length)
        {
            return false
        }
        lines = this.s.lines.map(function (l)
        {
            return kseg.str(l)
        })
        lines[y] = belt.joinSubstitution(lines[y],[match],spec.tokens)
        this.setLines(lines)
        return true
    }).bind(this),windowLine:(function (kind, count = 1)
    {
        var bottom, n, rows, top

        rows = _k_.max(1,this.cells.rows)
        top = this.lineAtRow(0)
        bottom = this.lineAtRow(rows - 1)
        n = _k_.max(1,((count != null ? count : 1)))
        switch (kind)
        {
            case 'windowTop':
                return _k_.clamp(top,bottom,(top + n - 1))

            case 'windowBottom':
                return _k_.clamp(top,bottom,(bottom - n + 1))

            default:
                return this.lineAtRow(parseInt((rows - 1) / 2))
        }

    }).bind(this),moveCursorsToWindowLine:(function (kind, count = 1)
    {
        var c, cursors, line, x

        line = this.windowLine(kind,count)
        x = belt.lineIndentAtPos(this.s.lines,[0,line])
        cursors = this.allCursors()
        var list = _k_.list(cursors)
        for (var _3a_ = 0; _3a_ < list.length; _3a_++)
        {
            c = list[_3a_]
            c[0] = x
            c[1] = line
        }
        return this.setCursors(cursors,{main:this.s.main})
    }).bind(this),windowMotionRange:(function (cursor, spec)
    {
        var line, y1, y2, _1830_49_

        line = this.windowLine(spec.kind,(((_1830_49_=spec.count) != null ? _1830_49_ : 1)))
        y1 = _k_.min(cursor[1],line)
        y2 = _k_.max(cursor[1],line)
        return [0,y1,this.s.lines[y2].length,y2]
    }).bind(this),rangeForMotion:(function (cursor, spec)
    {
        if (_k_.in(spec.kind,['windowTop','windowMiddle','windowBottom']))
        {
            return this.windowMotionRange(cursor,spec)
        }
        return motion.range(this.s.lines,cursor,spec)
    }).bind(this)}
};

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibm92aW0uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvYWN0L25vdmltLmtvZGUiXSwibWFwcGluZ3MiOiI7O09BQ2EsVUFBQTtJQUFNO0lBQUs7O09BQ0wsWUFBWjs7T0FDWSxXQUFaO09BQWlCLGFBQWpCO09BQXdCLGVBQXhCO09BQWlDLGVBQWpDO09BQTBDLGlCQUExQzs7T0FDWSxhQUFSOzs7O1lBSVA7O2dCQUVJLGFBQXdCLFNBQ3hCLFVBQXdCLFNBQ3hCLFlBQXdCLFdBQ3hCLGVBQW9CLEVBQ3BCLGtCQUFvQjtrQkFFeEIsd0JBQWM7Ozs7WUFFUCxJQUFJOztZQUNILElBQUksT0FBTyxrQkFBWCxJQUFJLE9BQU8sMkJBQVMsSUFBSTs7WUFFekIsS0FBQyxNQUFNLG1CQUFXLElBQUksVUFBaUIsT0FBTyxlQUFlLGVBQWUsYUFBYSxlQUFlLGFBQWEsbUJBQW1CLGVBQWUsaUJBQWlCLGdCQUFnQixhQUFhLHFCQUFxQjs7WUFDek4sS0FBQzs7Z0JBRUUsSUFBSTs7aUJBQ1A7dUJBQTBCLEtBQUMsZUFBcUIsSUFBSSxPQUFRLElBQUk7O2lCQUNoRTt1QkFBMEIsS0FBQyxZQUFxQjs7aUJBQ2hEO3VCQUEwQixLQUFDLGFBQXFCLElBQUksT0FBUSxJQUFJOztpQkFDaEU7dUJBQTBCLEtBQUMsWUFBcUIsSUFBSSxNQUFRLElBQUksTUFBTSxJQUFJOztpQkFDMUU7dUJBQTBCLEtBQUMsYUFBcUIsSUFBSSxPQUFRLElBQUk7O2lCQUNoRTt1QkFBMEIsS0FBQyxnQkFBcUIsSUFBSSxNQUFRLElBQUksa0JBQVksSUFBSSxXQUFVLElBQUksVUFBVSxNQUFNOztpQkFDOUc7dUJBQTBCLEtBQUMsZ0JBQXFCLElBQUksTUFBUSxJQUFJLGtCQUFZLElBQUksV0FBVSxJQUFJLFdBQWMsTUFBTTs7aUJBQ2xIO3VCQUEwQixLQUFDLFdBQXFCLElBQUksTUFBUSxJQUFJOztpQkFDaEU7dUJBQTBCLEtBQUM7O2lCQUMzQjt1QkFBMEIsS0FBQyxTQUFxQixJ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
