var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isArr: function (o) {return Array.isArray(o)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, copy: function (o) { return Array.isArray(o) ? o.slice() : typeof o == 'object' && o.constructor.name == 'Object' ? Object.assign({}, o) : typeof o == 'string' ? ''+o : o }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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
        this["setCurrentFile"] = this["setCurrentFile"].bind(this)
        this["onConfigLoaded"] = this["onConfigLoaded"].bind(this)
        this["onScreenErased"] = this["onScreenErased"].bind(this)
        this["onCellsRect"] = this["onCellsRect"].bind(this)
        this["cellRectColor"] = this["cellRectColor"].bind(this)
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
        var _65_22_

        if (!this.visible())
        {
            return
        }
        fileeditor.__super__.draw.call(this)
        this.state.popoDraw(this.color.bg)
        if ((this.cellRectId != null) && !(_k_.eql(this.cellRectColor(), this.cellRectFg)))
        {
            return this.onCellsRect(this.cellRectRect)
        }
    }

    fileeditor.prototype["grabFocus"] = function ()
    {
        fileeditor.__super__.grabFocus.call(this)
    
        var _71_44_

        if (!(this.state.rectree != null))
        {
            return this.onCellsRect()
        }
    }

    fileeditor.prototype["cellRectColor"] = function ()
    {
        var _73_39_

        return (((_73_39_=this.focusedChild()) != null ? _73_39_ : this)).mainCursorColor()
    }

    fileeditor.prototype["onCellsRect"] = function (rect)
    {
        this.cells.del_cell_rect(this.cellRectId)
        delete this.cellRectId
        this.cellRectRect = rect
        if (!(rect != null))
        {
            return
        }
        if (rect.w < 1 || rect.h < 1)
        {
            return
        }
        this.cellRectFg = this.cellRectColor()
        return this.cellRectId = this.cells.draw_cell_rect(rect,this.cellRectFg)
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
        var _99_20_

        this.state.applyScales((data != null ? data.scale : undefined))
        if ((data != null ? (_99_20_=data.zen) != null ? _99_20_.enable : undefined : undefined))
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
        var counter, currentFile, currext, ext, file, _233_50_, _240_50_, _250_50_

        currentFile = ked_session.get('editor▸file')
        currext = slash.ext(currentFile)
        var list = ((_233_50_=fileutil.counterparts[currext]) != null ? _233_50_ : [])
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
        var list1 = ((_240_50_=fileutil.counterparts[currext]) != null ? _240_50_ : [])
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
        var list2 = ((_250_50_=fileutil.counterparts[currext]) != null ? _250_50_ : [])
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
        var col, ret, row, start, word, x, y, _274_69_, _279_25_, _368_31_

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

    fileeditor.prototype["onChildMouse"] = function (event)
    {
        var child, count, node, pos, x, y, _386_36_, _406_41_, _414_41_

        switch (event.type)
        {
            case 'press':
                if (event.cmd || event.ctrl)
                {
                    return false
                }
                node = this.state.popoNodeAt(event)
                if (!(node != null))
                {
                    return false
                }
                child = node.editor
                pos = child.eventPos(event)
                ;[x,y] = child.state.posForCell(pos[0],pos[1])
                count = ((_386_36_=event.count) != null ? _386_36_ : 1)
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
                    child.state.selectLine(y)
                }
                else
                {
                    child.state.setCursors([[x,y]])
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
        var _422_38_

        if ((this.focusedChild() != null))
        {
            return this.redraw()
        }
        return fileeditor.__super__.onMouseEnter.call(this,event)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlsZWVkaXRvci5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9lZGl0b3IvZmlsZWVkaXRvci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ3NCLGFBQVQ7O09BQ0EsVUFBQTtJQUFTO0lBQUs7SUFBSztJQUFNOztPQUNoQixXQUFQOztPQUNPLGFBQVo7O09BQ1ksZUFBWDs7T0FDVyxjQUFYOztPQUNXLFdBQWY7O09BQ2UsY0FBZjs7T0FDZSxhQUFBOzs7QUFDckIsY0FBRDs7MkJBQVk7YUFFUixZQUFHLFFBQU87Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7UUFFTixZQUNJLFNBQ0EsU0FDQSxTQUNBLFdBRUEsUUFFQSxVQUNBLFNBQ0EsU0FFQSxRQUNBLFFBQ0E7bURBR0UsT0FBTyxLQUFLO1lBRWYsS0FBQyxNQUFNOztZQUNOLEtBQUMsYUFBYSxPQUFPOztRQUd6QixLQUFLLEdBQUcsbUJBQW1CLEtBQUMsTUFBTTtRQUNsQyxLQUFLLEdBQUcsWUFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsV0FBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsV0FBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsWUFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsV0FBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsYUFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsYUFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsZ0JBQW1CLEtBQUM7UUFDNUIsS0FBSyxHQUFHLGlCQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxnQkFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsYUFBbUIsS0FBQzs7OzBCQUVoQyxxQkFBUSxHQUFFLEdBQUUsR0FBRTs7OENBRUosRUFBRSxFQUFFLEVBQUU7O2VBRVosS0FBQyxNQUFNLFdBQVcsRUFBRSxFQUFFLEVBQUU7OzswQkFFNUI7Ozs7YUFFYSxLQUFDOzs7OztRQUlWLEtBQUMsTUFBTSxTQUFTLEtBQUMsTUFBTTthQUVwQixLQUFDLGlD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
//# sourceURL=../../../../kode/ked/view/editor/fileeditor.kode
