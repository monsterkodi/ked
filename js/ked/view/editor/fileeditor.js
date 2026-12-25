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
        features = ['scroll','gutter','mapscr','complete','mouse','susan','wrap','filepos','replex','brckts','links','unype','novim','salter','markd','spell','gravity','koalminer','jolt']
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
        var _92_52_

        return (((_92_52_=this.state.popoEditorWithFocus()) != null ? _92_52_ : this)).mainCursorColor()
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
        var _116_20_

        this.state.applyScales((data != null ? data.scale : undefined))
        if ((data != null ? (_116_20_=data.zen) != null ? _116_20_.enable : undefined : undefined))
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
        var child, ret, start, steps, view, x, y, _341_49_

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
            child = ((_341_49_=this.state.popoEditorWithFocus()) != null ? _341_49_ : this.state.popoEditorForEvent(event))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlsZWVkaXRvci5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9lZGl0b3IvZmlsZWVkaXRvci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ3NCLGFBQVQ7O09BQ0EsVUFBQTtJQUFTO0lBQUs7SUFBSztJQUFNOztPQUNoQixXQUFQOztPQUNPLGFBQVo7T0FBbUIsV0FBbkI7O09BQ1ksZUFBWDs7T0FDVyxjQUFYOztPQUNXLFdBQWY7O09BQ2UsY0FBZjs7T0FDZSxhQUFBOzs7QUFDckIsY0FBRDs7MkJBQVk7YUFFUixZQUFHLFFBQU87Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7UUFFTixZQUNJLFNBQ0EsU0FDQSxTQUNBLFdBRUEsUUFDQSxRQUNBLE9BRUEsVUFDQSxTQUNBLFNBQ0EsUUFFQSxRQUNBLFFBQ0EsU0FDQSxRQUNBLFFBQ0EsVUFDQSxZQUNBO21EQUdFLE9BQU8sS0FBSztRQUVsQixLQUFLLEdBQUcsbUJBQW1CLEtBQUMsTUFBTTtRQUNsQyxLQUFLLEdBQUcsWUFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsV0FBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsV0FBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsWUFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsV0FBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsYUFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsYUFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsZ0JBQW1CLEtBQUM7UUFDNUIsS0FBSyxHQUFHLGlCQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxnQkFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsYUFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsa0JBQW1CLEtBQUM7OzswQkFFaEMscUJBQVEsR0FBRSxHQUFFLEdBQUU7OzhDQUVKLEVBQUUsRUFBRSxFQUFFOztlQUVaLEtBQUMsTUFBTSxXQUFXLEVBQUUsRUFBRSxFQUFFOzs7MEJBRTVCOzthQUVjLEtBQUM7Ozs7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
