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
    
        this["markdColors"] = this["markdColors"].bind(this)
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

    gutter.prototype["markdColors"] = function ()
    {
        return (this.state.markd != null) && (this.state.syntax != null ? this.state.syntax.ext : undefined) === 'md'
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
        this.cells.fill_rect(0,0,this.cells.cols - 1,this.cells.rows - 1,' ',null,((this.markdColors() ? this.color.md_bg : this.color.bg)))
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
        var bg, c, codeBg, fg, hidden, i, mainFg, markd, rule, ruleFg, sc

        mainFg = color.darken(this.color.cursor_main,(this.state.hasFocus != null),{1:0.5})
        markd = this.markdColors()
        codeBg = (markd ? this.state.markd.codeBg(y) : null)
        if ((codeBg != null))
        {
            codeBg = color.values(codeBg)
        }
        hidden = (codeBg != null) && !(isMain || hasCursor || spansel || selected || highlighted)
        rule = (markd && y < this.state.s.lines.length ? (this.state.markd.markup(y) != null ? this.state.markd.markup(y).rule : undefined) : null)
        if (rule)
        {
            ruleFg = this.state.syntax.getColor(0,y,rule)
        }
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
            bg = (mark != null) && (this.hoverBlock != null) && ((mark.reverted ? mark.entry : mark.block)) === this.hoverBlock ? this.color.bg_git_hover : (mark != null ? mark.reverted : undefined) ? this.revertColor(mark.kind) : (mark != null) ? this.changeColor(mark.kind) : spansel ? this.color.bg_selected : selected ? this.color.bg_fully_selected : (rowBg != null) ? rowBg : (codeBg != null) ? codeBg : markd ? this.color.md_bg : this.color.bg
            if (selected && !this.cells.screen.t.hasFocus)
            {
                bg = color.darken(bg)
            }
            if (rule)
            {
                this.cells.set(i,row,'─',ruleFg,bg)
                continue
            }
            this.cells.set(i,row,((y < this.state.s.lines.length && !hidden) ? c : ' '),fg,bg)
        }
    }

    return gutter
})()

export default gutter;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ3V0dGVyLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L2VkaXRvci9ndXR0ZXIua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBTTtJQUFLOztPQUNILGNBQUE7O09BQ0EsVUFBVjtPQUFjLGVBQWQ7T0FBdUIsYUFBdkI7O09BQ1UsV0FBWDs7T0FDVyxZQUFYO09BQWlCLFlBQWpCOztPQUNXLFdBQWQ7OztBQUVOLFVBQUQ7O3VCQUFRO2FBV0osUUFBSTs7UUFBRDs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7UUFFQyxLQUFDLFFBQVEsS0FBQyxPQUFPOytDQUVYLEtBQUMsT0FBTyxPQUFPLEtBQUMsTUFBTSxVQUFVO1FBRXRDLEtBQUMsU0FBUyxLQUFvQixNQUFNLE9BQU87UUFDM0MsS0FBQyxTQUFTLEtBQW9CLE1BQU0sT0FBTztRQUMzQyxLQUFDLFNBQVMsUUFBb0IsTUFBTSxPQUFPO1FBQzNDLEtBQUMsU0FBUyxRQUFvQixNQUFNLE9BQU87UUFDM0MsS0FBQyxTQUFTLGNBQW9CLE1BQU0sT0FBTztRQUMzQyxLQUFDLFNBQVMsb0JBQW9CLE1BQU0sT0FBTztRQUMzQyxLQUFDLFNBQVMsYUFBb0IsTUFBTSxPQUFPO1FBQzNDLEtBQUMsU0FBUyxhQUFvQixNQUFNLE9BQU87UUFDM0MsS0FBQyxTQUFTLGFBQW9CLE1BQU0sT0FBTztRQUMzQyxLQUFDLFNBQVMsb0JBQW9CLE1BQU0sT0FBTztRQUMzQyxLQUFDLFNBQVMsb0JBQW9CLE1BQU0sT0FBTztRQUMzQyxLQUFDLFNBQVMsb0JBQW9CLE1BQU0sT0FBTztRQUMzQyxLQUFDLFNBQVMsZUFBb0IsTUFBTSxPQUFPO1FBQzNDLEtBQUMsU0FBUyxjQUFvQixNQUFNLE9BQU87UUFDM0MsS0FBQyxTQUFTLGVBQW9CLE1BQU0sT0FBTztRQUMzQyxLQUFDLFNBQVMsWUFBb0IsTUFBTSxVQUFVO1FBQzlDLEtBQUMsU0FBUyxpQkFBb0IsTUFBTSxVQUFVO1FBQzlDLEtBQUMsU0FBUyxZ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
