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
        features = ['scroll','gutter','mapscr','complete','susan','wrap','filepos','replex','brckts','unype','novim','salter','markd','cursorLinks']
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
        var _75_52_

        return (((_75_52_=this.state.popoEditorWithFocus()) != null ? _75_52_ : this)).mainCursorColor()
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
        var _93_20_

        this.state.applyScales((data != null ? data.scale : undefined))
        if ((data != null ? (_93_20_=data.zen) != null ? _93_20_.enable : undefined : undefined))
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
        var counter, currentFile, currext, ext, file, _229_50_, _236_50_, _246_50_

        currentFile = ked.currentFile
        currext = slash.ext(currentFile)
        var list = ((_229_50_=fileutil.counterparts[currext]) != null ? _229_50_ : [])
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
        var list1 = ((_236_50_=fileutil.counterparts[currext]) != null ? _236_50_ : [])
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
        var list2 = ((_246_50_=fileutil.counterparts[currext]) != null ? _246_50_ : [])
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
        var child, count, node, off, pos, x, y, _385_36_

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
                count = ((_385_36_=event.count) != null ? _385_36_ : 1)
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
        var child, start, steps, x, y, _430_49_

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
            child = ((_430_49_=this.state.popoEditorWithFocus()) != null ? _430_49_ : this.state.popoEditorForEvent(event))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlsZWVkaXRvci5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9lZGl0b3IvZmlsZWVkaXRvci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ3NCLGFBQVQ7O09BQ0EsVUFBQTtJQUFTO0lBQUs7SUFBSztJQUFNOztPQUNoQixXQUFQOztPQUNPLGFBQVo7O09BQ1ksZUFBWDs7T0FDVyxjQUFYOztPQUNXLFdBQWY7O09BQ2UsY0FBZjs7T0FDZSxhQUFBOzs7QUFDckIsY0FBRDs7MkJBQVk7YUFFUixZQUFHLFFBQU87Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7UUFFTixZQUNJLFNBQ0EsU0FDQSxTQUNBLFdBRUEsUUFDQSxPQUVBLFVBQ0EsU0FDQSxTQUVBLFFBQ0EsUUFDQSxTQUNBLFFBRUE7bURBR0UsT0FBTyxLQUFLO1FBRWxCLEtBQUMsY0FBYztRQUVmLEtBQUssR0FBRyxjQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxtQkFBbUIsS0FBQyxNQUFNO1FBQ2xDLEtBQUssR0FBRyxZQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxXQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxXQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxZQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxXQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxhQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxhQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxnQkFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsaUJBQW1CLEtBQUM7UUFDNUIsS0FBSyxHQUFHLGdCQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxhQUFtQixLQUFDOzs7MEJBRWhDLHFCQUFRLEdBQUUsR0FBRSxHQUFFOzs4Q0FFSixFQUFFLEVBQUUsRUFBRTs7ZUFFWixLQUFDLE1BQU0sV0FBVyxFQUFFLEVBQUUsRUFBRTs7OzBCQUU1Qjs7YUFFYSxLQUFDOzs7OztRQUlWLEtBQUMsTUFBTSxTQUFTLEtBQUMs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
