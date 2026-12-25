var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isArr: function (o) {return Array.isArray(o)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var fileeditor

import srcmap from "../../../kode/srcmap.js"

import kxk from "../../../kxk.js"
let post = kxk.post
let kstr = kxk.kstr
let slash = kxk.slash
let nfs = kxk.nfs

import belt from "../../edit/tool/belt.js"

import editor from "../../edit/editor.js"
import mode from "../../edit/mode.js"

import fileutil from "../../util/fileutil.js"

import indexer from "../../index/indexer.js"

import view from "../base/view.js"

import context from "../menu/context.js"

import mapscr from "./mapscr.js"


fileeditor = (function ()
{
    _k_.extend(fileeditor, editor)
    function fileeditor (screen, name)
    {
        var features

        this["onWheel"] = this["onWheel"].bind(this)
        this["onMouseEnter"] = this["onMouseEnter"].bind(this)
        this["onTextMouse"] = this["onTextMouse"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["jumpToCounterpart"] = this["jumpToCounterpart"].bind(this)
        this["singleCursorAtLine"] = this["singleCursorAtLine"].bind(this)
        this["jumpToWord"] = this["jumpToWord"].bind(this)
        this["onContextChoice"] = this["onContextChoice"].bind(this)
        this["onContext"] = this["onContext"].bind(this)
        this["onGotoFunc"] = this["onGotoFunc"].bind(this)
        this["onGotoEof"] = this["onGotoEof"].bind(this)
        this["onGotoBof"] = this["onGotoBof"].bind(this)
        this["onGotoLine"] = this["onGotoLine"].bind(this)
        this["onGitDiff"] = this["onGitDiff"].bind(this)
        this["onGitCommit"] = this["onGitCommit"].bind(this)
        this["onFuntreeLoaded"] = this["onFuntreeLoaded"].bind(this)
        this["onConfigLoaded"] = this["onConfigLoaded"].bind(this)
        this["onScreenErased"] = this["onScreenErased"].bind(this)
        this["onSheetSelection"] = this["onSheetSelection"].bind(this)
        this["onCellsRect"] = this["onCellsRect"].bind(this)
        this["popupVisible"] = this["popupVisible"].bind(this)
        this["cellRectColor"] = this["cellRectColor"].bind(this)
        this["claimsKey"] = this["claimsKey"].bind(this)
        this["grabFocus"] = this["grabFocus"].bind(this)
        this["drawCursors"] = this["drawCursors"].bind(this)
        this["draw"] = this["draw"].bind(this)
        this["layout"] = this["layout"].bind(this)
        features = ['scroll','gutter','mapscr','complete','mouse','susan','wrap','filepos','replex','brckts','links','unype','novim','salter','markd','spell','gravity','koalminer','jolt','komet']
        fileeditor.__super__.constructor.call(this,screen,name,features)
        post.on('editor.highlight',this.state.highlightText)
        post.on('goto.line',this.onGotoLine)
        post.on('goto.bof',this.onGotoBof)
        post.on('goto.eof',this.onGotoEof)
        post.on('goto.func',this.onGotoFunc)
        post.on('git.diff',this.onGitDiff)
        post.on('git.commit',this.onGitCommit)
        post.on('jumpToWord',this.jumpToWord)
        post.on('config.loaded',this.onConfigLoaded)
        post.on('funtree.loaded',this.onFuntreeLoaded)
        post.on('screen.erased',this.onScreenErased)
        post.on('cells.rect',this.onCellsRect)
        post.on('sheet.selection',this.onSheetSelection)
    }

    fileeditor.prototype["layout"] = function (x, y, w, h)
    {
        fileeditor.__super__.layout.call(this,x,y,w,h)
    
        return this.state.popoLayout(x,y,w,h)
    }

    fileeditor.prototype["draw"] = function ()
    {
        if (!this.visible())
        {
            return
        }
        fileeditor.__super__.draw.call(this)
        this.state.popoDraw(this.color.bg,null)
        this.state.syncCellRect(this.popupVisible(),this.cellRectColor())
        return mode.overDraw(this.state)
    }

    fileeditor.prototype["drawCursors"] = function ()
    {
        if ((this.state.rectree != null) && (this.state.popoEditorWithFocus() || this.state.popoViewWithFocus()))
        {
            this.cursorIds = {}
            return
        }
        return fileeditor.__super__.drawCursors.call(this)
    }

    fileeditor.prototype["grabFocus"] = function ()
    {
        fileeditor.__super__.grabFocus.call(this)
    
        if (!(this.state.rectree != null))
        {
            return this.onCellsRect()
        }
    }

    fileeditor.prototype["claimsKey"] = function (key)
    {
        if (key !== 'ctrl+o' || !this.hasFocus() || !mode.isActive(this.state,'novim'))
        {
            return false
        }
        return !this.state.novim.insert && !this.state.novim.visual
    }

    fileeditor.prototype["cellRectColor"] = function ()
    {
        var _93_52_

        return (((_93_52_=this.state.popoEditorWithFocus()) != null ? _93_52_ : this)).mainCursorColor()
    }

    fileeditor.prototype["popupVisible"] = function ()
    {
        return (view.currentPopup != null ? view.currentPopup.visible() : undefined) || mode.isCovered(this.state)
    }

    fileeditor.prototype["onCellsRect"] = function (rect)
    {
        return this.state.setCellRect(rect,this.popupVisible(),this.cellRectColor())
    }

    fileeditor.prototype["onSheetSelection"] = function (state)
    {
        if (state !== this.state)
        {
            return
        }
        this.state.syncCellRect(this.popupVisible(),this.cellRectColor())
        return this.redraw()
    }

    fileeditor.prototype["onScreenErased"] = function (rect)
    {
        var cursor, idx, imgId

        if (_k_.empty(this.cursorIds))
        {
            return
        }
        var list = _k_.list(this.state.s.cursors)
        for (idx = 0; idx < list.length; idx++)
        {
            cursor = list[idx]
            if (imgId = this.cursorIds[idx])
            {
                if (this.isCursorVisible(cursor) && this.isCursorInRect(cursor,this.cells.rectForScreen(rect)))
                {
                    ked.t.hideImg(imgId[0],imgId[1])
                }
            }
        }
    }

    fileeditor.prototype["onConfigLoaded"] = function (data)
    {
        var _117_20_

        this.state.applyScales((data != null ? data.scale : undefined))
        if ((data != null ? (_117_20_=data.zen) != null ? _117_20_.enable : undefined : undefined))
        {
            return this.gutter.hide()
        }
        else
        {
            return this.gutter.showIfEnabled()
        }
    }

    fileeditor.prototype["onFuntreeLoaded"] = function ()
    {
        if (!_k_.empty(this.gotoFuncOnLoad))
        {
            this.onGotoFunc(this.gotoFuncOnLoad)
            return delete this.gotoFuncOnLoad
        }
    }

    fileeditor.prototype["onGitCommit"] = function ()
    {
        return this.gutter.clearChanges()
    }

    fileeditor.prototype["onGitDiff"] = function (diff)
    {
        var currentFile

        currentFile = ked.currentFile
        if (diff.file === currentFile)
        {
            return this.gutter.onGitDiff(diff)
        }
    }

    fileeditor.prototype["onGotoLine"] = function (row, col, view)
    {
        var adjust, mc

        mc = this.state.mainCursor()
        col = (col != null ? col : mc[0])
        if (_k_.isStr(col))
        {
            switch (col)
            {
                case 'ind':
                    col = belt.numIndent(this.state.s.lines[row])
                    break
                case 'eol':
                    col = belt.lineLength(this.state.s.lines[row])
                    break
            }

        }
        if (!_k_.empty(view) && _k_.isArr(view))
        {
            this.state.setView(view)
            return this.state.setCursors([[col,row]])
        }
        else
        {
            adjust = (view != null ? view : 'jump')
            return this.state.setCursors([[col,row]],{adjust:adjust})
        }
    }

    fileeditor.prototype["onGotoBof"] = function ()
    {
        return this.state.moveCursors('bof')
    }

    fileeditor.prototype["onGotoEof"] = function ()
    {
        return this.state.moveCursors('eof')
    }

    fileeditor.prototype["onGotoFunc"] = function (func)
    {
        var li

        if (li = this.funtree.lineIndexForFunc(func))
        {
            return this.onGotoLine(li,'ind','force')
        }
    }

    fileeditor.prototype["onContext"] = function (event)
    {
        var word

        if (mode.isCovered(this.state))
        {
            return true
        }
        word = this.state.textOfSelectionOrWordAtCursor()
        if (!_k_.empty(word))
        {
            word = ` '${word}'`
        }
        return context.show(event.cell,this.onContextChoice,['jump',`search${word}`,`find${word}`,'status'])
    }

    fileeditor.prototype["onContextChoice"] = function (choice)
    {
        if (choice.startsWith('search'))
        {
            return post.emit('searcher.show',kstr.trim(choice.slice(6, -1)," '"))
        }
        else if (choice.startsWith('find'))
        {
            return post.emit('finder.show',kstr.trim(choice.slice(4, -1)," '"))
        }
        else
        {
            switch (choice)
            {
                case 'jump':
                    return this.onTextMouse({type:'press',cmd:true,cell:this.cells.screenForCell(this.cursorCell(this.state.mainCursor()))})

                case 'status':
                    return post.emit('differ.status')

            }

        }
    }

    fileeditor.prototype["jumpToWord"] = async function (word, ref)
    {
        var canJumpTo, clss, currentFile, file, fun, func, idx, map, src

        currentFile = ked.currentFile
        if (file = indexer.fileForRef((ref != null ? ref.file : undefined)))
        {
            if (await nfs.fileExists(file))
            {
                ref.line ? post.emit('file.open',file,ref.line - 1,'ind') : post.emit('file.open',file)
                return true
            }
        }
        if (_k_.empty(word))
        {
            return false
        }
        canJumpTo = (function (fileLine)
        {
            if (_k_.empty(fileLine))
            {
                return false
            }
            if (fileLine.file !== currentFile || fileLine.line !== this.state.mainCursorRow() + 1)
            {
                post.emit('file.open',fileLine.file,fileLine.line - 1,'ind')
                return true
            }
            return false
        }).bind(this)
        if (clss = indexer.singleton.classInfo(word,slash.ext(currentFile)))
        {
            if (slash.ext(clss.file) === 'js')
            {
                map = new srcmap()
                src = await map.sourcePosition(clss.file,clss.line,Infinity)
                if (!_k_.empty(src))
                {
                    clss = src
                }
            }
            post.emit('file.open',clss.file,clss.line - 1)
            return true
        }
        else if (func = indexer.singleton.funcs[word])
        {
            if (_k_.isArr(func))
            {
                func = func.filter(function (f)
                {
                    return slash.ext(f.file) === slash.ext(currentFile)
                })
                var list = _k_.list(func)
                for (idx = 0; idx < list.length; idx++)
                {
                    fun = list[idx]
                    if (fun.file === currentFile)
                    {
                        func = func[(idx + 1) % func.length]
                        break
                    }
                }
                if (_k_.isArr(func))
                {
                    func = func[0]
                }
            }
            if (!_k_.empty((func != null ? func.file : undefined)))
            {
                if (slash.ext(func.file) === 'js')
                {
                    map = new srcmap()
                    src = await map.sourcePosition(func.file,func.line,Infinity)
                    if (canJumpTo(src))
                    {
                        return true
                    }
                }
                if (canJumpTo(func))
                {
                    return true
                }
            }
        }
        if (indexer.singleton.words[word])
        {
            post.emit('searcher.show',word,Array.from(indexer.singleton.words[word]))
            return true
        }
        return false
    }

    fileeditor.prototype["singleCursorAtLine"] = function (li)
    {
        if (_k_.empty(li))
        {
            return
        }
        this.state.setCursors([[0,li]],{main:'ind',adjust:'jump'})
        return post.emit('redraw')
    }

    fileeditor.prototype["jumpToCounterpart"] = async function ()
    {
        var counter, currentFile, currext, ext, file

        currentFile = ked.currentFile
        currext = slash.ext(currentFile)
        var list = _k_.list(fileutil.counterparts(currext))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            ext = list[_a_]
            if (await nfs.fileExists(slash.swapExt(currentFile,ext)))
            {
                this.gotoFuncOnLoad = this.funtree.current()
                post.emit('file.open',slash.swapExt(currentFile,ext))
                return
            }
        }
        var list1 = _k_.list(fileutil.counterparts(currext))
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            ext = list1[_b_]
            counter = slash.swapExt(currentFile,ext)
            file = fileutil.swapLastDir(counter,currext,ext)
            if (await nfs.fileExists(file))
            {
                this.gotoFuncOnLoad = this.funtree.current()
                post.emit('file.open',file)
                return
            }
        }
        var list2 = _k_.list(fileutil.counterparts(currext))
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            ext = list2[_c_]
            counter = slash.swapExt(currentFile,ext)
            if (_k_.in(currext,['noon']))
            {
                file = fileutil.swapLastDir(counter,'kode','js')
                if (await nfs.fileExists(file))
                {
                    post.emit('file.open',file)
                    return
                }
            }
            if (_k_.in(currext,['json']))
            {
                file = fileutil.swapLastDir(counter,'js','kode')
                if (await nfs.fileExists(file))
                {
                    post.emit('file.open',file)
                    return
                }
            }
        }
        console.log('cant find counterpart',currentFile)
    }

    fileeditor.prototype["mouseItemsForEvent"] = function (event)
    {
        var items

        items = fileeditor.__super__.mouseItemsForEvent.call(this,event)
        if (!(this.state.rectree != null) || event.type === 'wheel')
        {
            return items
        }
        if (event.type === 'press' && (event.cmd || event.ctrl))
        {
            return items
        }
        if (_k_.in(event.type,['press','drag','release']) && (event.shift || event.alt) && this.hasFocus())
        {
            return items
        }
        items = items.concat(this.state.popoViews().reverse().map(function (node)
        {
            return node.view
        }))
        return items.concat(this.state.popoEditors().reverse().map(function (node)
        {
            return node.editor
        }))
    }

    fileeditor.prototype["onMouse"] = function (event)
    {
        var node, ret

        ret = fileeditor.__super__.onMouse.call(this,event)
        if ((ret != null ? ret.redraw : undefined) && event.type === 'press' && (this.state.rectree != null))
        {
            node = this.state.popoEditorNodeForEvent(event)
            if (((node != null) || (this.state.popoViewForEvent(event) != null)) && !(event.shift || event.alt || event.cmd || event.ctrl))
            {
                this.state.clearSheetSelection()
            }
            if ((node != null ? node.editor.hasFocus() : undefined))
            {
                post.emit('sheet.focus',node)
            }
        }
        return ret
    }

    fileeditor.prototype["onTextMouse"] = function (event)
    {
        var col, row

        if ((this.state.rectree != null) && _k_.in(event.type,['press','drag','release']))
        {
            ;[col,row] = this.eventCell(event)
            if (this.state.sheetMouse(event.type,this.state.posForCell(col,row),event))
            {
                if (event.type === 'press')
                {
                    this.grabFocus()
                    post.emit('sheet.focus')
                }
                return {redraw:true}
            }
        }
        return fileeditor.__super__.onTextMouse.call(this,event)
    }

    fileeditor.prototype["onMouseEnter"] = function (event)
    {
        if (this.state.popoEditorWithFocus())
        {
            return this.redraw()
        }
        return fileeditor.__super__.onMouseEnter.call(this,event)
    }

    fileeditor.prototype["onWheel"] = function (event)
    {
        var child, ret, start, steps, view, x, y, _344_49_

        if (event.cell[1] >= this.cells.y + this.cells.rows)
        {
            return
        }
        if ((this.state.rectree != null) && !mode.isCovered(this.state))
        {
            if (!this.cells.isInsideEvent(event))
            {
                return
            }
            if (view = this.state.popoViewForEvent(event))
            {
                if (ret = view.onWheel(event))
                {
                    return ret
                }
            }
            child = ((_344_49_=this.state.popoEditorWithFocus()) != null ? _344_49_ : this.state.popoEditorForEvent(event))
            if ((child != null))
            {
                return child.wheelScroll(event)
            }
            return
        }
        if (this.dragStart)
        {
            steps = 1
            if (event.shift)
            {
                steps *= 2
            }
            if (event.ctrl)
            {
                steps *= 2
            }
            if (event.alt)
            {
                steps *= 2
            }
            ;[x,y] = this.state.mainCursor()
            switch (event.dir)
            {
                case 'up':
                    y -= steps
                    break
                case 'down':
                    y += steps
                    break
                case 'left':
                    x -= 1
                    break
                case 'right':
                    x += 1
                    break
            }

            y = _k_.clamp(0,this.state.s.lines.length - 1,y)
            x = _k_.clamp(0,this.state.s.lines[y].length - 1,x)
            start = [this.dragStart[0],this.dragStart[1]]
            if (y < this.dragStart[1])
            {
                start = [this.dragStart[2],this.dragStart[1]]
            }
            if (this.state.select(start,[x,y]))
            {
                this.redraw()
            }
            return
        }
        return fileeditor.__super__.onWheel.call(this,event)
    }

    return fileeditor
})()

export default fileeditor;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlsZWVkaXRvci5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9lZGl0b3IvZmlsZWVkaXRvci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ3NCLGFBQVQ7O09BQ0EsVUFBQTtJQUFTO0lBQUs7SUFBSztJQUFNOztPQUNoQixXQUFQOztPQUNPLGFBQVo7T0FBbUIsV0FBbkI7O09BQ1ksZUFBWDs7T0FDVyxjQUFYOztPQUNXLFdBQWY7O09BQ2UsY0FBZjs7T0FDZSxhQUFBOzs7QUFDckIsY0FBRDs7MkJBQVk7YUFFUixZQUFHLFFBQU87Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7UUFFTixZQUNJLFNBQ0EsU0FDQSxTQUNBLFdBRUEsUUFDQSxRQUNBLE9BRUEsVUFDQSxTQUNBLFNBQ0EsUUFFQSxRQUNBLFFBQ0EsU0FDQSxRQUNBLFFBQ0EsVUFDQSxZQUNBLE9BQ0E7bURBR0UsT0FBTyxLQUFLO1FBRWxCLEtBQUssR0FBRyxtQkFBbUIsS0FBQyxNQUFNO1FBQ2xDLEtBQUssR0FBRyxZQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxXQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxXQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxZQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxXQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxhQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxhQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxnQkFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsaUJBQW1CLEtBQUM7UUFDNUIsS0FBSyxHQUFHLGdCQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxhQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxrQkFBbUIsS0FBQzs7OzBCQUVoQyxxQkFBUSxHQUFFLEdBQUUsR0FBRTs7OENBRUosRUFBRSxFQUFFLEVBQUU7O2VBRVosS0FBQyxNQUFNLFdBQVcsRUFBRSxFQUFFLEVBQUU7OzswQkFFNUI7O2FBRWMsS0FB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
