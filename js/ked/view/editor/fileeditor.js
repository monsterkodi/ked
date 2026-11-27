var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isArr: function (o) {return Array.isArray(o)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, copy: function (o) { return Array.isArray(o) ? o.slice() : typeof o == 'object' && o.constructor.name == 'Object' ? Object.assign({}, o) : typeof o == 'string' ? ''+o : o }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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
        this["setCurrentFile"] = this["setCurrentFile"].bind(this)
        this["onConfigLoaded"] = this["onConfigLoaded"].bind(this)
        this["onScreenErased"] = this["onScreenErased"].bind(this)
        this["onCellsRect"] = this["onCellsRect"].bind(this)
        this["grabFocus"] = this["grabFocus"].bind(this)
        this["draw"] = this["draw"].bind(this)
        this["layout"] = this["layout"].bind(this)
        features = ['scroll','gutter','mapscr','complete','susan','filepos','replex','brckts','unype','novim','salter']
        fileeditor.__super__.constructor.call(this,screen,name,features)
        if (this.feats.mapscr)
        {
            this.mapscr = new mapscr(this)
        }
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
        return this.state.popoDraw()
    }

    fileeditor.prototype["grabFocus"] = function ()
    {
        fileeditor.__super__.grabFocus.call(this)
    
        var _68_44_

        if (!(this.state.rectree != null))
        {
            return this.onCellsRect()
        }
    }

    fileeditor.prototype["onCellsRect"] = function (rect)
    {
        this.cells.del_cell_rect(this.cellRectId)
        delete this.cellRectId
        if (!(rect != null))
        {
            return
        }
        if (rect.w < 1 || rect.h < 1)
        {
            return
        }
        return this.cellRectId = this.cells.draw_cell_rect(rect)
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
                    global.ked_ttio.hideImg(imgId[0],imgId[1])
                }
            }
        }
    }

    fileeditor.prototype["onConfigLoaded"] = function (data)
    {
        var _92_20_

        this.state.applyScales((data != null ? data.scale : undefined))
        if ((data != null ? (_92_20_=data.zen) != null ? _92_20_.enable : undefined : undefined))
        {
            return this.gutter.hide()
        }
        else
        {
            return this.gutter.show()
        }
    }

    fileeditor.prototype["setCurrentFile"] = function (currentFile)
    {
        this.currentFile = currentFile
    
        return this.gutter.clearChanges()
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

        currentFile = ked_session.get('editor▸file')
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
            }

        }
        if (!_k_.empty(view) && _k_.isArr(view))
        {
            this.state.setView(view)
            return this.state.setCursors([[col,row]])
        }
        else
        {
            adjust = (view != null ? view : 'topBotDeltaGrow')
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
            return this.onGotoLine(li,'ind','topDelta')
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

        currentFile = ked_session.get('editor▸file')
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
        if (clss = indexer.singleton.classes[word])
        {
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
            if (!_k_.empty(func.file))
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
        this.state.setCursors([[0,li]],{main:'ind',adjust:'topBotDelta'})
        return post.emit('redraw')
    }

    fileeditor.prototype["jumpToCounterpart"] = async function ()
    {
        var counter, currentFile, currext, ext, file, _226_50_, _233_50_, _243_50_

        currentFile = ked_session.get('editor▸file')
        currext = slash.ext(currentFile)
        var list = ((_226_50_=fileutil.counterparts[currext]) != null ? _226_50_ : [])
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
        var list1 = ((_233_50_=fileutil.counterparts[currext]) != null ? _233_50_ : [])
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
        var list2 = ((_243_50_=fileutil.counterparts[currext]) != null ? _243_50_ : [])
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
        var col, ret, row, start, word, x, y, _267_69_, _272_25_, _357_31_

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
            if (this.state.sheetMouse(event.type,this.state.posForCell(col,row),event))
            {
                if (event.type === 'press')
                {
                    this.grabFocus()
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
                        this.state.selectLine(y)
                    }
                    this.state.highlightSelection()
                    this.dragStart = _k_.copy(this.state.s.selections[0])
                    return {redraw:true}
                }
                else
                {
                    ;[x,y] = this.state.posForCell(col,row)
                    if (event.cmd || event.ctrl)
                    {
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
                        this.state.addCursor(x,y)
                    }
                    else
                    {
                        if (event.shift && this.state.s.cursors.length === 1)
                        {
                            this.state.setMainCursorAndSelect(x,y)
                        }
                        else
                        {
                            this.state.setMainCursor(x,y)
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
                    if (!this.hasFocus() && _k_.empty(view.currentPopup))
                    {
                        this.grabFocus()
                    }
                    post.emit('pointer','text')
                }
                else if ((this.gutter != null ? this.gutter.cells.isInsideEvent(event) : undefined))
                {
                    post.emit('pointer','vertical-text')
                }
                break
        }

        return this.hover
    }

    fileeditor.prototype["onWheel"] = function (event)
    {
        var start, steps, x, y

        if (event.cell[1] >= this.cells.y + this.cells.rows)
        {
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlsZWVkaXRvci5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9lZGl0b3IvZmlsZWVkaXRvci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ3NCLGFBQVQ7O09BQ0EsVUFBQTtJQUFTO0lBQUs7SUFBSztJQUFNOztPQUNoQixXQUFQOztPQUNPLGFBQVo7O09BQ1ksZUFBWDs7T0FDVyxjQUFYOztPQUNXLFdBQWY7O09BQ2UsY0FBZjs7T0FDZSxhQUFBOzs7QUFDckIsY0FBRDs7MkJBQVk7YUFFUixZQUFHLFFBQU87Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7UUFFTixZQUNJLFNBQ0EsU0FDQSxTQUNBLFdBRUEsUUFFQSxVQUNBLFNBQ0EsU0FFQSxRQUNBLFFBQ0E7bURBR0UsT0FBTyxLQUFLO1lBRWYsS0FBQyxNQUFNOztZQUNOLEtBQUMsYUFBYSxPQUFPOztRQUd6QixLQUFLLEdBQUcsbUJBQW1CLEtBQUMsTUFBTTtRQUNsQyxLQUFLLEdBQUcsWUFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsV0FBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsV0FBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsWUFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsV0FBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsYUFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsYUFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsZ0JBQW1CLEtBQUM7UUFDNUIsS0FBSyxHQUFHLGlCQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxnQkFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsYUFBbUIsS0FBQzs7OzBCQUVoQyxxQkFBUSxHQUFFLEdBQUUsR0FBRTs7OENBRUosRUFBRSxFQUFFLEVBQUU7O2VBRVosS0FBQyxNQUFNLFdBQVcsRUFBRSxFQUFFLEVBQUU7OzswQkFFNUI7O2FBRWEsS0FBQzs7Ozs7ZUFJVixLQUFDLE1BQU07OzswQkFFWDs7Ozs7O2NBRzBCLEtBQUMsTUFBTTs7bUJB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
//# sourceURL=../../../../kode/ked/view/editor/fileeditor.kode
