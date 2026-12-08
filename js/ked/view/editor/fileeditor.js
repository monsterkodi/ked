var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isArr: function (o) {return Array.isArray(o)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, copy: function (o) { return Array.isArray(o) ? o.slice() : typeof o == 'object' && o.constructor.name == 'Object' ? Object.assign({}, o) : typeof o == 'string' ? ''+o : o }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var fileeditor

import srcmap from "../../../kode/srcmap.js"

import kxk from "../../../kxk.js"
let post = kxk.post
let kstr = kxk.kstr
let slash = kxk.slash
let nfs = kxk.nfs

import belt from "../../edit/tool/belt.js"

import editor from "../../edit/editor.js"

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
        this["onChildMouse"] = this["onChildMouse"].bind(this)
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
        this["onCellsRect"] = this["onCellsRect"].bind(this)
        this["popupVisible"] = this["popupVisible"].bind(this)
        this["cellRectColor"] = this["cellRectColor"].bind(this)
        this["grabFocus"] = this["grabFocus"].bind(this)
        this["draw"] = this["draw"].bind(this)
        this["layout"] = this["layout"].bind(this)
        features = ['scroll','gutter','mapscr','complete','susan','wrap','filepos','replex','brckts','unype','novim','salter','markd']
        fileeditor.__super__.constructor.call(this,screen,name,features)
        this.pointerType = 'text'
        post.on('file.loaded',this.dropLink)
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
        return this.state.syncCellRect(this.popupVisible(),this.cellRectColor())
    }

    fileeditor.prototype["grabFocus"] = function ()
    {
        fileeditor.__super__.grabFocus.call(this)
    
        if (!(this.state.rectree != null))
        {
            return this.onCellsRect()
        }
    }

    fileeditor.prototype["cellRectColor"] = function ()
    {
        var _73_52_

        return (((_73_52_=this.state.popoEditorWithFocus()) != null ? _73_52_ : this)).mainCursorColor()
    }

    fileeditor.prototype["popupVisible"] = function ()
    {
        return (view.currentPopup != null ? view.currentPopup.visible() : undefined)
    }

    fileeditor.prototype["onCellsRect"] = function (rect)
    {
        return this.state.setCellRect(rect,this.popupVisible(),this.cellRectColor())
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
        var _91_20_

        this.state.applyScales((data != null ? data.scale : undefined))
        if ((data != null ? (_91_20_=data.zen) != null ? _91_20_.enable : undefined : undefined))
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
        return context.show(event.cell,this.onContextChoice,[`search${word}`,`find${word}`,'status'])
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
                case 'status':
                    return post.emit('differ.status')

            }

        }
    }

    fileeditor.prototype["jumpToWord"] = async function (word)
    {
        var canJumpTo, clss, currentFile, fun, func, idx, map, src

        currentFile = ked.currentFile
        canJumpTo = (function (fileLine)
        {
            if (_k_.empty(fileLine))
            {
                return false
            }
            if (fileLine.file !== currentFile || fileLine.line !== this.state.mainCursor()[1] + 1)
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
        console.log(`fileeditor.jumpToWord('${word}') nothing to jump to`)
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
        var counter, currentFile, currext, ext, file, _227_50_, _234_50_, _244_50_

        currentFile = ked.currentFile
        currext = slash.ext(currentFile)
        var list = ((_227_50_=fileutil.counterparts[currext]) != null ? _227_50_ : [])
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
        var list1 = ((_234_50_=fileutil.counterparts[currext]) != null ? _234_50_ : [])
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
        var list2 = ((_244_50_=fileutil.counterparts[currext]) != null ? _244_50_ : [])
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

    fileeditor.prototype["onMouse"] = function (event)
    {
        var col, link, off, ret, row, start, word, x, y

        ret = fileeditor.__super__.onMouse.call(this,event)
        if ((ret != null ? ret.redraw : undefined))
        {
            return ret
        }
        if (!(this.dragStart || this.cells.isInsideEvent(event) || ((this.gutter != null ? this.gutter.cells.isInsideEvent(event) : undefined))))
        {
            return this.hover
        }
        ;[col,row] = this.eventPos(event)
        if ((this.state.rectree != null) && _k_.in(event.type,['press','drag','release']))
        {
            if (this.onChildMouse(event))
            {
                return {redraw:true}
            }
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
        switch (event.type)
        {
            case 'press':
                if (event.count > 1)
                {
                    if (!event.shift && event.button === 'left')
                    {
                        this.state.deselect()
                    }
                    ;[x,y] = this.state.posForCell(col,row)
                    this.state.clearHighlights()
                    if (event.count === 2)
                    {
                        if (event.alt)
                        {
                            this.state.selectChunk(x,y)
                        }
                        else
                        {
                            this.state.selectWord(x,y)
                        }
                    }
                    else
                    {
                        this.state.selectLine(y,x)
                    }
                    this.state.highlightSelection()
                    this.dragStart = _k_.copy(this.state.s.selections[0])
                    return {redraw:true}
                }
                else
                {
                    ;[[x,y],off] = this.state.posAndOffsetForCell(col,row)
                    if (event.cmd || event.ctrl)
                    {
                        if (link = this.state.linkAt([x,y]))
                        {
                            this.state.followLink(link.target)
                            return
                        }
                        if (word = belt.wordAtPos(this.state.s.lines,[x,y]))
                        {
                            if (this.jumpToWord(word))
                            {
                                return
                            }
                        }
                    }
                    this.dragStart = [x,y,x]
                    if (!event.shift && event.button === 'left')
                    {
                        this.state.deselect()
                    }
                    if (!event.alt)
                    {
                        this.state.clearCursors()
                    }
                    if (event.alt)
                    {
                        this.state.addCursors([[x,y,off[0],off[1]]])
                    }
                    else
                    {
                        if (event.shift && this.state.s.cursors.length === 1)
                        {
                            this.state.setMainCursorAndSelect(x,y)
                        }
                        else
                        {
                            this.state.setCursors([[x,y,off[0],off[1]]])
                        }
                    }
                    this.grabFocus()
                    return {redraw:true}
                }
                break
            case 'drag':
                if (this.dragStart)
                {
                    ;[x,y] = this.state.posForCell(col,row)
                    start = [this.dragStart[0],this.dragStart[1]]
                    if (y < this.dragStart[1])
                    {
                        start = [this.dragStart[2],this.dragStart[1]]
                    }
                    if (event.shift)
                    {
                        this.state.addRangeToSelectionWithMainCursorAtEnd(belt.rangeFromStartToEnd(start,[x,y]))
                    }
                    else
                    {
                        this.state.select(start,[x,y])
                    }
                    return {redraw:true}
                }
                break
            case 'release':
                delete this.dragStart
                break
            case 'move':
                if (this.hover)
                {
                    if (!this.hasAnyFocus() && _k_.empty(view.currentPopup))
                    {
                        this.grabFocus()
                    }
                    if (!this.hoverLink)
                    {
                        post.emit('pointer','text')
                    }
                }
                else if ((this.gutter != null ? this.gutter.cells.isInsideEvent(event) : undefined))
                {
                    post.emit('pointer','vertical-text')
                }
                break
        }

        return this.hover
    }

    fileeditor.prototype["onChildMouse"] = function (event)
    {
        var child, count, node, off, pos, x, y, _383_36_

        switch (event.type)
        {
            case 'press':
                if (event.cmd || event.ctrl)
                {
                    return false
                }
                node = this.state.popoEditorNodeForEvent(event)
                if (!(node != null))
                {
                    return false
                }
                child = node.editor
                pos = child.eventPos(event)
                ;[[x,y],off] = child.state.posAndOffsetForCell(pos[0],pos[1])
                count = ((_383_36_=event.count) != null ? _383_36_ : 1)
                child.grabFocus()
                post.emit('sheet.focus',node)
                child.state.deselect()
                child.state.clearHighlights()
                if (count === 2)
                {
                    child.state.selectWord(x,y)
                    child.state.highlightSelection()
                }
                else if (count > 2)
                {
                    child.state.selectLine(y,x)
                }
                else
                {
                    child.state.setCursors([[x,y,off[0],off[1]]])
                    this.childDrag = {child:child,start:[x,y]}
                }
                return true

            case 'drag':
                if (!(this.childDrag != null))
                {
                    return false
                }
                child = this.childDrag.child
                pos = child.eventPos(event)
                child.state.select(this.childDrag.start,child.state.posForCell(pos[0],pos[1]))
                return true

            case 'release':
                if (!(this.childDrag != null))
                {
                    return false
                }
                delete this.childDrag
                return true

        }

        return false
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
        var child, start, steps, x, y, _428_49_

        if (event.cell[1] >= this.cells.y + this.cells.rows)
        {
            return
        }
        if ((this.state.rectree != null))
        {
            if (!this.cells.isInsideEvent(event))
            {
                return
            }
            child = ((_428_49_=this.state.popoEditorWithFocus()) != null ? _428_49_ : this.state.popoEditorForEvent(event))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlsZWVkaXRvci5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9lZGl0b3IvZmlsZWVkaXRvci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ3NCLGFBQVQ7O09BQ0EsVUFBQTtJQUFTO0lBQUs7SUFBSztJQUFNOztPQUNoQixXQUFQOztPQUNPLGFBQVo7O09BQ1ksZUFBWDs7T0FDVyxjQUFYOztPQUNXLFdBQWY7O09BQ2UsY0FBZjs7T0FDZSxhQUFBOzs7QUFDckIsY0FBRDs7MkJBQVk7YUFFUixZQUFHLFFBQU87Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7UUFFTixZQUNJLFNBQ0EsU0FDQSxTQUNBLFdBRUEsUUFDQSxPQUVBLFVBQ0EsU0FDQSxTQUVBLFFBQ0EsUUFDQSxTQUNBO21EQUdFLE9BQU8sS0FBSztRQUVsQixLQUFDLGNBQWM7UUFFZixLQUFLLEdBQUcsY0FBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsbUJBQW1CLEtBQUMsTUFBTTtRQUNsQyxLQUFLLEdBQUcsWUFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsV0FBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsV0FBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsWUFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsV0FBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsYUFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsYUFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsZ0JBQW1CLEtBQUM7UUFDNUIsS0FBSyxHQUFHLGlCQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxnQkFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsYUFBbUIsS0FBQzs7OzBCQUVoQyxxQkFBUSxHQUFFLEdBQUUsR0FBRTs7OENBRUosRUFBRSxFQUFFLEVBQUU7O2VBRVosS0FBQyxNQUFNLFdBQVcsRUFBRSxFQUFFLEVBQUU7OzswQkFFNUI7O2FBRWEsS0FBQzs7Ozs7UUFJVixLQUFDLE1BQU0sU0FBUyxLQUFDLE1BQU0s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
