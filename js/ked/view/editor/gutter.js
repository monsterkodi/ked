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
        this.setColor('md_fg',theme.gutter['md fg'])
        this.setColor('md_bg',theme.gutter['md bg'])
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
        var block, button, cell, idx, mark, _229_34_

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
            button = ((_229_34_=event.button) != null ? _229_34_ : 'left')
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
        var bg, c, fg, i, mainFg, markd, sc

        mainFg = color.darken(this.color.cursor_main,(this.state.hasFocus != null),{1:0.5})
        markd = (this.state.markd != null) && (this.state.syntax != null ? this.state.syntax.ext : undefined) === 'md'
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
                fg = isMain ? mainFg : hasCursor ? this.color.cursor_multi : spansel ? this.color.selection : selected ? this.color.selection_line : highlighted ? this.color.highlight : markd ? this.color.md_fg : this.color.fg
                if ((selected || hasCursor || highlighted) && !this.cells.screen.t.hasFocus)
                {
                    fg = color.darken(fg)
                }
                if (sub)
                {
                    fg = color.darken(fg)
                }
            }
            bg = (mark != null) && (this.hoverBlock != null) && ((mark.reverted ? mark.entry : mark.block)) === this.hoverBlock ? this.color.bg_git_hover : (mark != null ? mark.reverted : undefined) ? this.revertColor(mark.kind) : (mark != null) ? this.changeColor(mark.kind) : spansel ? this.color.bg_selected : selected ? this.color.bg_fully_selected : (rowBg != null) ? rowBg : markd ? this.color.md_bg : this.color.bg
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ3V0dGVyLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2VkaXRvci9ndXR0ZXIua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBTTtJQUFLOztPQUNILGNBQUE7O09BQ0EsVUFBVjtPQUFjLGVBQWQ7T0FBdUIsYUFBdkI7O09BQ1UsV0FBWDs7T0FDVyxZQUFYO09BQWlCLFlBQWpCOztPQUNXLFdBQWQ7OztBQUVOLFVBQUQ7O3VCQUFRO2FBV0osUUFBSTs7UUFBRDs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztRQUVDLEtBQUMsUUFBUSxLQUFDLE9BQU87K0NBRVgsS0FBQyxPQUFPLE9BQU8sS0FBQyxNQUFNLFVBQVU7UUFFdEMsS0FBQyxTQUFTLEtBQW9CLE1BQU0sT0FBTztRQUMzQyxLQUFDLFNBQVMsS0FBb0IsTUFBTSxPQUFPO1FBQzNDLEtBQUMsU0FBUyxRQUFvQixNQUFNLE9BQU87UUFDM0MsS0FBQyxTQUFTLFFBQW9CLE1BQU0sT0FBTztRQUMzQyxLQUFDLFNBQVMsY0FBb0IsTUFBTSxPQUFPO1FBQzNDLEtBQUMsU0FBUyxvQkFBb0IsTUFBTSxPQUFPO1FBQzNDLEtBQUMsU0FBUyxhQUFvQixNQUFNLE9BQU87UUFDM0MsS0FBQyxTQUFTLGFBQW9CLE1BQU0sT0FBTztRQUMzQyxLQUFDLFNBQVMsYUFBb0IsTUFBTSxPQUFPO1FBQzNDLEtBQUMsU0FBUyxvQkFBb0IsTUFBTSxPQUFPO1FBQzNDLEtBQUMsU0FBUyxvQkFBb0IsTUFBTSxPQUFPO1FBQzNDLEtBQUMsU0FBUyxvQkFBb0IsTUFBTSxPQUFPO1FBQzNDLEtBQUMsU0FBUyxlQUFvQixNQUFNLE9BQU87UUFDM0MsS0FBQyxTQUFTLGNBQW9CLE1BQU0sT0FBTztRQUMzQyxLQUFDLFNBQVMsZUFBb0IsTUFBTSxPQUFPO1FBQzNDLEtBQUMsU0FBUyxZQUFvQixNQUFNLFVBQVU7UUFDOUMsS0FBQyxTQUFTLGlCQUFvQixNQUFNLFVBQVU7UUFDOUMsS0FBQyxTQUFTLFlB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
