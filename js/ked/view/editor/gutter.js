var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var gutter

import kxk from "../../../kxk.js"
let post = kxk.post
let kseg = kxk.kseg

import squares from "../../util/img/squares.js"

import git from "../../util/git.js"
import gitblock from "../../util/gitblock.js"
import config from "../../util/config.js"

import mode from "../../edit/mode.js"

import color from "../../theme/color.js"
import theme from "../../theme/theme.js"

import view from "../base/view.js"


gutter = (function ()
{
    _k_.extend(gutter, view)
    function gutter (editor)
    {
        this.editor = editor
    
        this["refreshDiff"] = this["refreshDiff"].bind(this)
        this["shiftAfter"] = this["shiftAfter"].bind(this)
        this["applyEdits"] = this["applyEdits"].bind(this)
        this["focusBlock"] = this["focusBlock"].bind(this)
        this["restoreEntry"] = this["restoreEntry"].bind(this)
        this["revertBlock"] = this["revertBlock"].bind(this)
        this["toggleAtLine"] = this["toggleAtLine"].bind(this)
        this["toggle"] = this["toggle"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["textLines"] = this["textLines"].bind(this)
        this["onColorsChanged"] = this["onColorsChanged"].bind(this)
        this["onLinesChanged"] = this["onLinesChanged"].bind(this)
        this["rebuildMarks"] = this["rebuildMarks"].bind(this)
        this["reattach"] = this["reattach"].bind(this)
        this["onGitDiff"] = this["onGitDiff"].bind(this)
        this["clearChanges"] = this["clearChanges"].bind(this)
        this["onModeStop"] = this["onModeStop"].bind(this)
        this["onModeStart"] = this["onModeStart"].bind(this)
        this["showIfEnabled"] = this["showIfEnabled"].bind(this)
        this["enabled"] = this["enabled"].bind(this)
        this.state = this.editor.state
        gutter.__super__.constructor.call(this,this.editor.screen,this.state.owner() + '.gutter')
        this.setColor('fg',theme.gutter.fg)
        this.setColor('bg',theme.gutter.bg)
        this.setColor('bg_selected',theme.gutter.bg_selected)
        this.setColor('bg_fully_selected',theme.gutter.bg_fully_selected)
        this.setColor('bg_git_mod',theme.gutter.bg_git_mod)
        this.setColor('bg_git_add',theme.gutter.bg_git_add)
        this.setColor('bg_git_del',theme.gutter.bg_git_del)
        this.setColor('bg_git_revert_mod',theme.gutter.bg_git_revert_mod)
        this.setColor('bg_git_revert_add',theme.gutter.bg_git_revert_add)
        this.setColor('bg_git_revert_del',theme.gutter.bg_git_revert_del)
        this.setColor('bg_git_hover',theme.gutter.bg_git_hover)
        this.setColor('cursor_main',theme.cursor.main)
        this.setColor('cursor_multi',theme.cursor.multi)
        this.setColor('selection',theme.selection.span)
        this.setColor('selection_line',theme.selection.line)
        this.setColor('highlight',theme.highlight.bg)
        this.blocks = []
        this.entries = []
        this.lineMarks = {}
        this.gitBlocks = []
        this.hoverBlock = null
        this.gitFile = null
        this.canRevert = true
        this.busy = false
        this.state.on('lines.changed',this.onLinesChanged)
        this.state.on('colors.changed',this.onColorsChanged)
        post.on('mode.start',this.onModeStart)
        post.on('mode.stop',this.onModeStop)
    }

    gutter.prototype["enabled"] = function ()
    {
        return !config.get('zen.enable') && !(this.state.rectree != null) && !this.state.readOnly
    }

    gutter.prototype["showIfEnabled"] = function ()
    {
        if (this.enabled())
        {
            return this.show()
        }
    }

    gutter.prototype["onModeStart"] = function (state, name)
    {
        if (state !== this.state)
        {
            return
        }
        if (name === 'novim')
        {
            this.setColor('cursor_main',theme.novim.cursor.main)
            return this.setColor('cursor_multi',theme.novim.cursor.multi)
        }
    }

    gutter.prototype["onModeStop"] = function (state, name)
    {
        if (state !== this.state)
        {
            return
        }
        if (name === 'novim')
        {
            this.setColor('cursor_main',theme.cursor.main)
            return this.setColor('cursor_multi',theme.cursor.multi)
        }
    }

    gutter.prototype["clearChanges"] = function ()
    {
        this.blocks = []
        this.entries = []
        this.lineMarks = {}
        this.gitBlocks = []
        this.hoverBlock = null
        this.gitFile = null
        return this.canRevert = true
    }

    gutter.prototype["onGitDiff"] = function (diff)
    {
        var block, lines

        this.gitFile = diff.file
        this.canRevert = !diff.newFile
        this.hoverBlock = null
        this.blocks = []
        this.reattach()
        lines = this.textLines()
        var list = _k_.list(gitblock.fromDiff(diff))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            block = list[_a_]
            if (this.isShadowed(block))
            {
                continue
            }
            block.before = lines[block.start - 1]
            block.after = lines[block.end]
            this.blocks.push(block)
        }
        this.rebuildMarks()
        return post.emit('redraw')
    }

    gutter.prototype["isShadowed"] = function (block)
    {
        var entry, other

        var list = _k_.list(this.entries)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            entry = list[_a_]
            if (gitblock.overlaps(block,entry))
            {
                return true
            }
        }
        var list1 = _k_.list(this.blocks)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            other = list1[_b_]
            if (gitblock.intervalOverlap(block.start,block.end,other.start,other.end))
            {
                return true
            }
        }
        return false
    }

    gutter.prototype["reattach"] = function (scanBlocks = false)
    {
        var block, blocks, entries, entry, kept, lines, moved

        lines = this.textLines()
        blocks = this.blocks.slice()
        entries = []
        var list = _k_.list(this.entries)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            entry = list[_a_]
            moved = gitblock.reanchorEntry(entry,lines)
            if (moved)
            {
                entries.push(moved)
            }
            else
            {
                block = gitblock.undoneBlock(entry,lines)
                if (block)
                {
                    blocks.push(block)
                }
            }
        }
        if (scanBlocks)
        {
            kept = []
            var list1 = _k_.list(blocks)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                block = list1[_b_]
                if (gitblock.matchesNew(block,lines))
                {
                    kept.push(block)
                }
                else
                {
                    entry = gitblock.stashedBlock(block,lines)
                    if (entry)
                    {
                        entries.push(entry)
                    }
                    else
                    {
                        kept.push(block)
                    }
                }
            }
            blocks = kept
        }
        this.blocks = blocks.sort(function (a, b)
        {
            return a.start - b.start
        })
        return this.entries = entries
    }

    gutter.prototype["rebuildMarks"] = function ()
    {
        var block, entry, kind, line

        this.lineMarks = {}
        this.gitBlocks = []
        var list = _k_.list(this.blocks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            block = list[_a_]
            for (line in block.marks)
            {
                kind = block.marks[line]
                this.lineMarks[parseInt(line)] = {kind:kind,block:block,reverted:false}
            }
            this.gitBlocks.push([block.start,block.end - block.start,block.mods,false])
        }
        var list1 = _k_.list(this.entries)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            entry = list1[_b_]
            for (line in entry.marks)
            {
                kind = entry.marks[line]
                this.lineMarks[parseInt(line)] = {kind:kind,entry:entry,reverted:true}
            }
            this.gitBlocks.push([entry.start,entry.end - entry.start,entry.block.mods,true])
        }
    }

    gutter.prototype["onLinesChanged"] = function ()
    {
        if (this.busy)
        {
            return
        }
        if (_k_.empty(this.entries))
        {
            return
        }
        this.reattach(false)
        this.rebuildMarks()
        return post.emit('redraw')
    }

    gutter.prototype["onColorsChanged"] = function ()
    {
        if (this.busy)
        {
            return
        }
        if (_k_.empty(this.entries) && _k_.empty(this.blocks))
        {
            return
        }
        this.reattach(true)
        this.rebuildMarks()
        return post.emit('redraw')
    }

    gutter.prototype["textLines"] = function ()
    {
        return this.state.s.lines.map(function (l)
        {
            return kseg.str(l)
        })
    }

    gutter.prototype["changeColor"] = function (kind)
    {
        switch (kind)
        {
            case 'mod':
                return this.color.bg_git_mod

            case 'add':
                return this.color.bg_git_add

            case 'del':
                return this.color.bg_git_del

            default:
                return this.color.bg_git_add
        }

    }

    gutter.prototype["revertColor"] = function (kind)
    {
        switch (kind)
        {
            case 'mod':
                return this.color.bg_git_revert_mod

            case 'add':
                return this.color.bg_git_revert_add

            case 'del':
                return this.color.bg_git_revert_del

            default:
                return this.color.bg_git_revert_add
        }

    }

    gutter.prototype["onMouse"] = function (event)
    {
        var block, button, cell, idx, mark, _227_34_

        if (!this.visible())
        {
            return
        }
        if (this.cells.isOutsideEvent(event))
        {
            if (!_k_.empty(this.hoverBlock))
            {
                this.hoverBlock = null
                post.emit('redraw')
            }
            return
        }
        if (!(event.cmd || event.ctrl || event.alt))
        {
            if (!_k_.empty(this.hoverBlock))
            {
                this.hoverBlock = null
                return {redraw:true}
            }
            return
        }
        cell = this.eventCell(event)
        idx = this.state.lineAtRow(cell[1])
        mark = this.lineMarks[idx]
        if (event.type === 'press')
        {
            button = ((_227_34_=event.button) != null ? _227_34_ : 'left')
            if (button !== 'left')
            {
                return
            }
            if (mark && this.toggle(mark))
            {
                this.editor.grabFocus()
            }
            return {redraw:true}
        }
        if (event.type === 'move')
        {
            block = (mark != null) ? (mark.reverted ? mark.entry : mark.block) : undefined
            if (block !== this.hoverBlock)
            {
                this.hoverBlock = block
                return {redraw:true}
            }
        }
    }

    gutter.prototype["toggle"] = function (mark)
    {
        if (mark.reverted)
        {
            return this.restoreEntry(mark.entry)
        }
        else
        {
            return this.revertBlock(mark.block)
        }
    }

    gutter.prototype["toggleAtLine"] = function (line)
    {
        var mark

        mark = this.lineMarks[line]
        if (!mark)
        {
            return false
        }
        return this.toggle(mark)
    }

    gutter.prototype["revertBlock"] = function (block)
    {
        var entry

        if (!this.canRevert)
        {
            return false
        }
        entry = gitblock.revert(block,this.textLines())
        if (!!_k_.empty(entry))
        {
            console.log('gutter: stale diff, refreshing',this.gitFile)
            this.refreshDiff()
            return false
        }
        this.applyEdits(gitblock.revertEdits(entry))
        this.blocks = this.blocks.filter(function (b)
        {
            return b !== block
        })
        this.shiftAfter(block.end,entry.end - block.end)
        this.entries.push(entry)
        this.hoverBlock = null
        this.rebuildMarks()
        this.focusBlock(entry)
        return true
    }

    gutter.prototype["restoreEntry"] = function (entry)
    {
        var block

        block = gitblock.restore(entry,this.textLines())
        if (!!_k_.empty(block))
        {
            console.log('gutter: reverted lines were changed, dropping the block')
            this.entries = this.entries.filter(function (e)
            {
                return e !== entry
            })
            this.hoverBlock = null
            this.rebuildMarks()
            return false
        }
        this.applyEdits(gitblock.restoreEdits(entry))
        this.entries = this.entries.filter(function (e)
        {
            return e !== entry
        })
        this.shiftAfter(entry.end,block.end - entry.end)
        this.blocks.push(block)
        this.blocks.sort(function (a, b)
        {
            return a.start - b.start
        })
        this.hoverBlock = null
        this.rebuildMarks()
        this.focusBlock(block)
        return true
    }

    gutter.prototype["focusBlock"] = function (block)
    {
        var line

        line = _k_.clamp(0,this.state.s.lines.length - 1,(gitblock.firstLine(block)))
        return this.state.setCursors([[0,line]])
    }

    gutter.prototype["applyEdits"] = function (edits)
    {
        var segls

        segls = edits.map(function (edit)
        {
            return [edit[0],edit[1],edit[2].map(function (line)
            {
                return kseg(line)
            })]
        })
        this.busy = true
        this.state.replaceLineRanges(segls)
        return this.busy = false
    }

    gutter.prototype["shiftAfter"] = function (from, delta)
    {
        if (delta === 0)
        {
            return
        }
        this.blocks = this.blocks.map(function (b)
        {
            return ((b.start >= from ? gitblock.shiftBlock(b,delta) : b))
        })
        return this.entries = this.entries.map(function (e)
        {
            return ((e.start >= from ? gitblock.shiftEntry(e,delta) : e))
        })
    }

    gutter.prototype["refreshDiff"] = function ()
    {
        if (!!_k_.empty(this.gitFile))
        {
            return
        }
        return git.diff(this.gitFile)
    }

    gutter.prototype["lineno"] = function (y)
    {
        var lineno, mcy, num

        num = mode.lineno(this.state,y)
        if (num !== undefined)
        {
            if (num === null)
            {
                return ' '.repeat(this.cells.cols)
            }
            return _k_.lpad(this.cells.cols - 1,num + 1) + ' '
        }
        mcy = this.state.mainCursor()[1]
        if (mode.isActive(this.state,'novim') && y !== mcy)
        {
            y -= mcy + 1
        }
        lineno = _k_.lpad(this.cells.cols - 1,y + 1)
        lineno += ' '
        return lineno
    }

    gutter.prototype["fgcolor"] = function (x, y)
    {}

    gutter.prototype["drawGitScroll"] = function ()
    {
        var addColor, ah, csz, delColor, fg, gb, mh, modColor, oy, pixelsPerRow, reverted, sh, sw, sx, sy

        if (_k_.empty(this.gitBlocks))
        {
            return
        }
        csz = this.screen.t.cellsz
        if (_k_.empty(csz))
        {
            return
        }
        sw = parseInt(csz[0] / 2)
        sx = (this.cells.x - 1) * csz[0]
        oy = this.cells.y * csz[1]
        pixelsPerRow = _k_.clamp(0,csz[1],csz[1] * this.cells.rows / this.state.s.lines.length)
        var list = _k_.list(this.gitBlocks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            gb = list[_a_]
            sy = parseInt(gb[0] * pixelsPerRow + oy)
            reverted = gb[3]
            modColor = (reverted ? this.color.bg_git_revert_mod : this.color.bg_git_mod)
            addColor = (reverted ? this.color.bg_git_revert_add : this.color.bg_git_add)
            delColor = (reverted ? this.color.bg_git_revert_del : this.color.bg_git_del)
            if (gb[1] <= 0)
            {
                fg = delColor
                sh = parseInt(pixelsPerRow)
            }
            else
            {
                fg = (gb[2] ? modColor : addColor)
                sh = parseInt(gb[1] * pixelsPerRow)
            }
            if (gb[2] && gb[2] < gb[1])
            {
                mh = parseInt(gb[2] * pixelsPerRow)
                squares.place(sx,sy,sw,mh,modColor,null,'gutter')
                sy += mh
                ah = sh - mh
                squares.place(sx,sy,sw,ah,addColor,null,'gutter')
            }
            else
            {
                squares.place(sx,sy,sw,sh,fg,null,'gutter')
            }
        }
    }

    gutter.prototype["draw"] = function ()
    {
        var blank, c, ci, curRows, hasCursor, height, highlighted, isMain, li, lineno, mainCursor, mainRow, mark, marker, r, row, rowBg, rowCur, rr, scale, selected, spansel, sr, text, vr, y

        if (!this.visible())
        {
            return
        }
        mainCursor = this.state.mainCursor()
        li = this.state.s.view[1]
        row = -this.state.s.scrollOffset
        while (row < this.cells.rows && li < this.state.s.lines.length)
        {
            height = this.state.lineHeight(li)
            scale = this.state.lineScale(li)
            if (row + height <= 0)
            {
                row += height
                li += 1
                continue
            }
            y = li
            lineno = this.lineno(y)
            hasCursor = this.state.isAnyCursorInLine(y)
            selected = this.state.isSelectedLine(y)
            highlighted = this.state.isHighlightedLine(y)
            spansel = this.state.isSpanSelectedLine(y)
            mark = this.lineMarks[y]
            rowBg = mode.gutterBg(this.state,y)
            mainRow = ((y === mainCursor[1]) ? this.state.cursorCell(this.state.s.main)[1] : -1)
            marker = _k_.lpad(lineno.length - 1,'⮐') + ' '
            blank = ' '.repeat(lineno.length)
            curRows = new Set()
            if (hasCursor && height > scale)
            {
                var list = _k_.list(this.state.s.cursors)
                for (ci = 0; ci < list.length; ci++)
                {
                    c = list[ci]
                    if (c[1] === y)
                    {
                        curRows.add(this.state.cursorCell(ci)[1])
                    }
                }
            }
            for (r = 0; r < height; r++)
            {
                sr = row + r
                rr = r - r % scale
                vr = row + rr
                if (vr < 0 || vr + scale > this.cells.rows)
                {
                    continue
                }
                text = r === 0 ? lineno : r % scale === 0 ? marker : blank
                isMain = rr === mainRow
                rowCur = hasCursor && (height === scale || curRows.has(rr))
                this.drawLineno(text,sr,y,(r > 0 && !isMain),isMain,rowCur,selected,highlighted,spansel,mark,rowBg)
            }
            row += height
            li += 1
        }
        return this.drawGitScroll()
    }

    gutter.prototype["drawLineno"] = function (text, row, y, sub, isMain, hasCursor, selected, highlighted, spansel, mark, rowBg)
    {
        var bg, c, fg, i, mainFg, sc

        mainFg = color.darken(this.color.cursor_main,(this.state.hasFocus != null),{1:0.5})
        if ((this.state.rectree != null))
        {
            if (this.state.popoEditorWithFocus())
            {
                isMain = false
                hasCursor = false
            }
            else
            {
                mainFg = this.editor.mainCursorColor()
            }
        }
        var list = _k_.list(text)
        for (i = 0; i < list.length; i++)
        {
            c = list[i]
            if (i >= this.cells.cols)
            {
                break
            }
            if (sc = this.fgcolor(i,y,c))
            {
                fg = sc
            }
            else
            {
                fg = isMain ? mainFg : hasCursor ? this.color.cursor_multi : spansel ? this.color.selection : selected ? this.color.selection_line : highlighted ? this.color.highlight : this.color.fg
                if ((selected || hasCursor || highlighted) && !this.cells.screen.t.hasFocus)
                {
                    fg = color.darken(fg)
                }
                if (sub)
                {
                    fg = color.darken(fg)
                }
            }
            bg = (mark != null) && (this.hoverBlock != null) && ((mark.reverted ? mark.entry : mark.block)) === this.hoverBlock ? this.color.bg_git_hover : (mark != null ? mark.reverted : undefined) ? this.revertColor(mark.kind) : (mark != null) ? this.changeColor(mark.kind) : spansel ? this.color.bg_selected : selected ? this.color.bg_fully_selected : (rowBg != null) ? rowBg : this.color.bg
            if (selected && !this.cells.screen.t.hasFocus)
            {
                bg = color.darken(bg)
            }
            this.cells.set(i,row,((y < this.state.s.lines.length) ? c : ' '),fg,bg)
        }
    }

    return gutter
})()

export default gutter;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ3V0dGVyLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2VkaXRvci9ndXR0ZXIua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBTTtJQUFLOztPQUNILGNBQUE7O09BQ0EsVUFBVjtPQUFjLGVBQWQ7T0FBdUIsYUFBdkI7O09BQ1UsV0FBWDs7T0FDVyxZQUFYO09BQWlCLFlBQWpCOztPQUNXLFdBQWQ7OztBQUVOLFVBQUQ7O3VCQUFRO2FBV0osUUFBSTs7UUFBRDs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztRQUVDLEtBQUMsUUFBUSxLQUFDLE9BQU87K0NBRVgsS0FBQyxPQUFPLE9BQU8sS0FBQyxNQUFNLFVBQVU7UUFFdEMsS0FBQyxTQUFTLEtBQW9CLE1BQU0sT0FBTztRQUMzQyxLQUFDLFNBQVMsS0FBb0IsTUFBTSxPQUFPO1FBQzNDLEtBQUMsU0FBUyxjQUFvQixNQUFNLE9BQU87UUFDM0MsS0FBQyxTQUFTLG9CQUFvQixNQUFNLE9BQU87UUFDM0MsS0FBQyxTQUFTLGFBQW9CLE1BQU0sT0FBTztRQUMzQyxLQUFDLFNBQVMsYUFBb0IsTUFBTSxPQUFPO1FBQzNDLEtBQUMsU0FBUyxhQUFvQixNQUFNLE9BQU87UUFDM0MsS0FBQyxTQUFTLG9CQUFvQixNQUFNLE9BQU87UUFDM0MsS0FBQyxTQUFTLG9CQUFvQixNQUFNLE9BQU87UUFDM0MsS0FBQyxTQUFTLG9CQUFvQixNQUFNLE9BQU87UUFDM0MsS0FBQyxTQUFTLGVBQW9CLE1BQU0sT0FBTztRQUMzQyxLQUFDLFNBQVMsY0FBb0IsTUFBTSxPQUFPO1FBQzNDLEtBQUMsU0FBUyxlQUFvQixNQUFNLE9BQU87UUFDM0MsS0FBQyxTQUFTLFlBQW9CLE1BQU0sVUFBVTtRQUM5QyxLQUFDLFNBQVMsaUJBQW9CLE1BQU0sVUFBVTtRQUM5QyxLQUFDLFNBQVMsWUFBb0IsTUFBTSxVQUFVO1FBRTlDLEtBQUM7UUFDRCxLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUM7UUFDRCxLQUFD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
