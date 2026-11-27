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
        return this.state.popoDraw(this.color.bg)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlsZWVkaXRvci5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9lZGl0b3IvZmlsZWVkaXRvci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ3NCLGFBQVQ7O09BQ0EsVUFBQTtJQUFTO0lBQUs7SUFBSztJQUFNOztPQUNoQixXQUFQOztPQUNPLGFBQVo7O09BQ1ksZUFBWDs7T0FDVyxjQUFYOztPQUNXLFdBQWY7O09BQ2UsY0FBZjs7T0FDZSxhQUFBOzs7QUFDckIsY0FBRDs7MkJBQVk7YUFFUixZQUFHLFFBQU87Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7UUFFTixZQUNJLFNBQ0EsU0FDQSxTQUNBLFdBRUEsUUFFQSxVQUNBLFNBQ0EsU0FFQSxRQUNBLFFBQ0E7bURBR0UsT0FBTyxLQUFLO1lBRWYsS0FBQyxNQUFNOztZQUNOLEtBQUMsYUFBYSxPQUFPOztRQUd6QixLQUFLLEdBQUcsbUJBQW1CLEtBQUMsTUFBTTtRQUNsQyxLQUFLLEdBQUcsWUFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsV0FBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsV0FBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsWUFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsV0FBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsYUFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsYUFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsZ0JBQW1CLEtBQUM7UUFDNUIsS0FBSyxHQUFHLGlCQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxnQkFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsYUFBbUIsS0FBQzs7OzBCQUVoQyxxQkFBUSxHQUFFLEdBQUUsR0FBRTs7OENBRUosRUFBRSxFQUFFLEVBQUU7O2VBRVosS0FBQyxNQUFNLFdBQVcsRUFBRSxFQUFFLEVBQUU7OzswQkFFNUI7O2FBRWEsS0FBQzs7Ozs7ZUFJVixLQUFDLE1BQU0sU0FBUyxLQUFDLE1BQU07OzswQkFFM0I7Ozs7OztjQUcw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
//# sourceURL=../../../../kode/ked/view/editor/fileeditor.kode
