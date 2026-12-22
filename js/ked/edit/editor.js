var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, copy: function (o) { return Array.isArray(o) ? o.slice() : typeof o == 'object' && o.constructor.name == 'Object' ? Object.assign({}, o) : typeof o == 'string' ? ''+o : o }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var editor

import kxk from "../../kxk.js"
let post = kxk.post
let kseg = kxk.kseg

import scroll from "../view/base/scroll.js"
import view from "../view/base/view.js"

import gutter from "../view/editor/gutter.js"
import mapview from "../view/editor/mapview.js"
import mapscr from "../view/editor/mapscr.js"

import config from "../util/config.js"

import color from "../theme/color.js"

import belt from "./tool/belt.js"

import state from "./state.js"
import draw from "./draw.js"
import complete from "./complete.js"
import mode from "./mode.js"
import susan from "./susan.js"
import keys from "./keys.js"


editor = (function ()
{
    _k_.extend(editor, draw)
    editor["instances"] = {}
    function editor (screen, name, features)
    {
        this.screen = screen
        this.name = name
    
        this["onKey"] = this["onKey"].bind(this)
        this["onBlur"] = this["onBlur"].bind(this)
        this["onFocus"] = this["onFocus"].bind(this)
        this["hasFocus"] = this["hasFocus"].bind(this)
        this["hasAnyFocus"] = this["hasAnyFocus"].bind(this)
        this["grabFocus"] = this["grabFocus"].bind(this)
        this["clearDecoration"] = this["clearDecoration"].bind(this)
        this["scaleSheetNode"] = this["scaleSheetNode"].bind(this)
        this["deleteSheetNode"] = this["deleteSheetNode"].bind(this)
        this["wrapLines"] = this["wrapLines"].bind(this)
        this["unscaleLine"] = this["unscaleLine"].bind(this)
        this["scaleLine"] = this["scaleLine"].bind(this)
        this["toggleStyle"] = this["toggleStyle"].bind(this)
        this["syntaxClassAtMainCursor"] = this["syntaxClassAtMainCursor"].bind(this)
        this["syntaxColorAtMainCursor"] = this["syntaxColorAtMainCursor"].bind(this)
        this["syntaxBesideCursor"] = this["syntaxBesideCursor"].bind(this)
        this["syntaxAtPos"] = this["syntaxAtPos"].bind(this)
        this["isCursorInRect"] = this["isCursorInRect"].bind(this)
        this["isCursorVisible"] = this["isCursorVisible"].bind(this)
        this["isCursorInEmpty"] = this["isCursorInEmpty"].bind(this)
        this["handleHover"] = this["handleHover"].bind(this)
        this["eventPos"] = this["eventPos"].bind(this)
        this["wheelScroll"] = this["wheelScroll"].bind(this)
        this["onWheel"] = this["onWheel"].bind(this)
        this["onTextMouse"] = this["onTextMouse"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["layout"] = this["layout"].bind(this)
        this["onModesLoaded"] = this["onModesLoaded"].bind(this)
        this["hideChrome"] = this["hideChrome"].bind(this)
        this["delRectree"] = this["delRectree"].bind(this)
        this["setRectree"] = this["setRectree"].bind(this)
        this["del"] = this["del"].bind(this)
        editor.__super__.constructor.call(this,this.screen,this.name,features)
        editor.instances[this.name] = this
        this.focusable = true
        if (this.feats.mouse)
        {
            this.pointerType = 'text'
        }
        this.state = new state(this.cells,this.name)
        this.state.wrappable = this.feats.wrap === true
        if (this.feats.scrllr)
        {
            this.scroll = new scroll(this.screen,this.state,'right')
        }
        if (this.feats.scroll)
        {
            this.scroll = new scroll(this.screen,this.state,'left')
        }
        if (this.feats.mapview)
        {
            this.mapscr = new mapview(this.screen,this.state)
        }
        if (this.feats.mapscr)
        {
            this.mapscr = new mapscr(this)
        }
        if (this.feats.gutter)
        {
            this.gutter = new gutter(this)
        }
        if (this.feats.complete)
        {
            this.complete = new complete(this)
        }
        if (this.feats.susan || this.feats.spell)
        {
            this.susan = new susan(this)
        }
        this.mouseItems = [this.gutter,this.mapscr,this.scroll,this.complete]
        mode.autoStartForEditor(this)
        post.on('focus',this.onFocus)
        post.on('modes.loaded',this.onModesLoaded)
        this.onModesLoaded()
    }

    editor.prototype["del"] = function ()
    {
        if (editor.instances[this.name] === this)
        {
            delete editor.instances[this.name]
        }
        this.unregister()
        post.removeListener('focus',this.onFocus)
        post.removeListener('modes.loaded',this.onModesLoaded)
        return mode.release(this.state)
    }

    editor.prototype["setRectree"] = function (rectree)
    {
        ;(this.mapscr != null ? this.mapscr.hide() : undefined)
        ;(this.gutter != null ? this.gutter.hide() : undefined)
        this.state.nodeCount = 0
        return this.state.setSheetTree(rectree)
    }

    editor.prototype["delRectree"] = function ()
    {
        delete this.state.nodeCount
        ;(this.mapscr != null ? this.mapscr.showIfEnabled() : undefined)
        return (this.gutter != null ? this.gutter.showIfEnabled() : undefined)
    }

    editor.prototype["hideChrome"] = function ()
    {
        ;(this.mapscr != null ? this.mapscr.hide() : undefined)
        return (this.gutter != null ? this.gutter.hide() : undefined)
    }

    editor.prototype["onModesLoaded"] = function ()
    {
        var m

        var list = _k_.list(mode.names())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            m = list[_a_]
            if (this.feats[m])
            {
                this.state.allowedModes[m] = true
            }
        }
    }

    editor.prototype["layout"] = function (x, y, w, h)
    {
        var g, m, mw, s, sl, sr

        ;[x,y,w,h] = mode.layout(this.state,x,y,w,h)
        g = m = s = 0
        sl = sr = 0
        if (this.scroll)
        {
            s = 1
            if (this.feats.scrllr)
            {
                sr = s
                this.scroll.layout(x + w - sr,y,s,h)
            }
            else
            {
                sl = s
                this.scroll.layout(x,y,s,h)
            }
        }
        if (this.gutter && this.gutter.visible())
        {
            g = this.state.gutterCols()
            this.gutter.layout(x + sl,y,g,h)
        }
        if (this.mapscr)
        {
            if (this.name === 'editor')
            {
                mw = _k_.min(12,parseInt(Math.floor(w / 10)))
            }
            else
            {
                mw = 12
            }
            m = (this.mapscr.visible() ? mw : 0)
            this.mapscr.layout(x + w - sr - m,y,mw,h)
        }
        this.cells.layout(x + sl + g,y,w - s - g - m,h)
        ;(this.complete != null ? this.complete.onEditorLayout() : undefined)
        this.state.initView()
        return this.state.fitSheet()
    }

    editor.prototype["onMouse"] = function (event)
    {
        var handled, item, ret

        if (this.hidden() || this.collapsed())
        {
            return
        }
        handled = event.handled
        var list = _k_.list(this.mouseItemsForEvent(event))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            ret = item.onMouse(event)
            if ((ret != null ? ret.redraw : undefined))
            {
                event.handled = handled
                return ret
            }
            if (ret)
            {
                event.handled = true
            }
        }
        ret = editor.__super__.onMouse.call(this,event)
        event.handled = handled
        if ((ret != null ? ret.redraw : undefined) || !this.feats.mouse)
        {
            return ret
        }
        if (!(this.dragStart || this.cells.isInsideEvent(event) || (this.gutter != null ? this.gutter.cells.isInsideEvent(event) : undefined)))
        {
            return this.hover
        }
        return this.onTextMouse(event)
    }

    editor.prototype["mouseItemsForEvent"] = function (event)
    {
        return mode.mouseItems(this.state)
    }

    editor.prototype["onTextMouse"] = function (event)
    {
        var col, off, ref, row, start, word, x, y

        ;[col,row] = this.eventCell(event)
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
                    if (event.cmd || event.ctrl || event.button === 'middle')
                    {
                        if (mode.mousePress(this.state,[x,y,off[0],off[1]],event))
                        {
                            return
                        }
                        if ((this.jumpToWord != null))
                        {
                            word = belt.wordAtPos(this.state.s.lines,[x,y])
                            ref = belt.fileRefAtPos(this.state.s.lines,[x,y])
                            if (word || ref)
                            {
                                if (this.jumpToWord(word,ref))
                                {
                                    return
                                }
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
                    if (this.focusable && !this.hasAnyFocus() && _k_.empty(view.currentPopup))
                    {
                        this.grabFocus()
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

    editor.prototype["onWheel"] = function (event)
    {
        var inside, item, res, ret

        if (this.hidden() || this.collapsed())
        {
            return
        }
        var list = _k_.list(this.mouseItemsForEvent(event))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            ret = item.onWheel(event)
            if ((ret != null))
            {
                return ret
            }
        }
        if (event.cell[1] >= this.cells.y + this.cells.rows)
        {
            return
        }
        inside = this.cells.isInsideEvent(event)
        inside |= (this.scroll != null ? this.scroll.cells.isInsideEvent(event) : undefined)
        inside |= (this.gutter != null ? this.gutter.cells.isInsideEvent(event) : undefined)
        inside |= (this.mapscr != null ? this.mapscr.cells.isInsideEvent(event) : undefined)
        if (!inside)
        {
            return
        }
        if ((this.complete != null))
        {
            if (res = this.complete.onWheel(event))
            {
                return res
            }
        }
        return this.wheelScroll(event)
    }

    editor.prototype["wheelScroll"] = function (event)
    {
        var speedUp, steps

        speedUp = config.get('mouse.wheelSpeedup',2)
        steps = config.get('mouse.wheelSteps',1)
        if (event.shift)
        {
            steps *= speedUp
        }
        if (event.ctrl)
        {
            steps *= speedUp
        }
        if (event.alt)
        {
            steps *= speedUp
        }
        switch (event.dir)
        {
            case 'up':
            case 'down':
            case 'left':
            case 'right':
                this.state.scrollView(event.dir,steps)
                break
        }

        return {redraw:true}
    }

    editor.prototype["eventPos"] = function (event)
    {
        var col, row

        ;[col,row] = this.eventCell(event)
        return this.state.posForCell(col,row)
    }

    editor.prototype["handleHover"] = function (event)
    {
        var col, dx, dy, hover, row, x, y

        hover = editor.__super__.handleHover.call(this,event)
        if (!hover)
        {
            mode.mouseHover(this.state)
        }
        else if (event.type === 'move')
        {
            ;[col,row] = this.eventCell(event)
            ;[[x,y],[dx,dy]] = this.state.posAndOffsetForCell(col,row)
            mode.mouseHover(this.state,[x,y,dx,dy])
        }
        return hover
    }

    editor.prototype["isCursorInEmpty"] = function (cursor)
    {
        cursor = (cursor != null ? cursor : this.state.mainCursor())
        return belt.isLinesPosOutside(this.state.s.lines,cursor)
    }

    editor.prototype["isCursorVisible"] = function (cursor)
    {
        cursor = (cursor != null ? cursor : this.state.mainCursor())
        return this.isCursorInRect(cursor,[0,0,this.cells.cols,this.cells.rows])
    }

    editor.prototype["isCursorInRect"] = function (cursor, rect)
    {
        var row, scale, x

        scale = this.state.lineScale(cursor[1])
        ;[x,row] = this.cursorCell(cursor)
        return rect[0] <= x && x <= rect[2] && rect[1] <= row && row + scale <= rect[3]
    }

    editor.prototype["syntaxAtPos"] = function (pos)
    {
        var lines, state, x, y

        ;[x,y] = pos
        state = this.state
        lines = state.s.lines
        if (y < 0 || y >= lines.length)
        {
            return null
        }
        if (x < 0 || x >= belt.lineLength(lines[y]))
        {
            return null
        }
        return {x:x,class:state.syntax.getClass(x,y),color:color.hex(state.syntax.getColor(x,y))}
    }

    editor.prototype["syntaxBesideCursor"] = function (cursor)
    {
        var x, y, _315_30_

        ;[x,y] = cursor
        return ((_315_30_=this.syntaxAtPos([x - 1,y])) != null ? _315_30_ : this.syntaxAtPos([x,y]))
    }

    editor.prototype["syntaxColorAtMainCursor"] = function ()
    {
        var _317_72_, _317_80_

        return ((_317_80_=((_317_72_=this.syntaxBesideCursor(this.state.mainCursor())) != null ? _317_72_.color : undefined)) != null ? _317_80_ : null)
    }

    editor.prototype["syntaxClassAtMainCursor"] = function ()
    {
        var _319_72_, _319_80_

        return ((_319_80_=((_319_72_=this.syntaxBesideCursor(this.state.mainCursor())) != null ? _319_72_.class : undefined)) != null ? _319_80_ : null)
    }

    editor.prototype["toggleStyle"] = function (flag)
    {
        this.state.toggleSueFlag(flag)
        return this.redraw()
    }

    editor.prototype["scaleLine"] = function (delta)
    {
        this.state.stepScales(delta)
        return this.redraw()
    }

    editor.prototype["unscaleLine"] = function ()
    {
        this.state.clearScales()
        return this.redraw()
    }

    editor.prototype["wrapLines"] = function (action)
    {
        this.state[action]()
        this.state.adjustViewForMainCursor()
        this.redraw()
        return true
    }

    editor.prototype["deleteSheetNode"] = function (node)
    {
        if (this.state.deleteSheetNode(node))
        {
            post.emit('sheet.edited')
        }
        this.redraw()
        return true
    }

    editor.prototype["scaleSheetNode"] = function (delta)
    {
        this.state.scaleSheetNode(delta)
        this.redraw()
        return true
    }

    editor.prototype["clearDecoration"] = function ()
    {
        return this.state.clearSueAtCursorOrSelection()
    }

    editor.prototype["grabFocus"] = function ()
    {
        if (this.hidden())
        {
            this.show()
        }
        post.emit('focus',this.name)
        return this.redraw()
    }

    editor.prototype["hasAnyFocus"] = function ()
    {
        return this.hasFocus() || (this.state.popoEditorWithFocus() != null)
    }

    editor.prototype["hasFocus"] = function ()
    {
        return this.state.hasFocus
    }

    editor.prototype["onFocus"] = function (name)
    {
        if (this.hasFocus() && name !== this.name)
        {
            this.onBlur()
        }
        return this.state.hasFocus = (name === this.name)
    }

    editor.prototype["onBlur"] = function ()
    {}

    editor.prototype["onKey"] = function (key, event)
    {
        var dir, popoEditor, popoView, result, ret

        ret = mode.onKey(this.state,key,event)
        if (ret)
        {
            return ret
        }
        if (popoEditor = this.state.popoEditorWithFocus())
        {
            if (key === 'ctrl+alt+esc' || (key === 'esc' && !popoEditor.onKey(key,event)))
            {
                this.state.mainCursorFromPopoEditor()
                this.grabFocus()
                post.emit('sheet.focus')
                return true
            }
            return popoEditor.onKey(key,event)
        }
        if (popoView = this.state.popoViewWithFocus())
        {
            return popoView.onKey(key,event)
        }
        if (!this.hasFocus())
        {
            return
        }
        if (key === 'alt+g' && (this.gutter != null))
        {
            if (this.gutter.toggleAtLine(this.state.mainCursorRow()))
            {
                ;(this.complete != null ? this.complete.hide() : undefined)
                return true
            }
        }
        if ((this.complete != null))
        {
            if (this.complete.handleKey(key,event) !== 'unhandled')
            {
                return true
            }
        }
        if ((this.state.rectree != null))
        {
            switch (key)
            {
                case 'backspace':
                case 'ctrl+alt+backspace':
                case 'ctrl+alt+delete':
                    return this.deleteSheetNode()

                case 'return':
                case 'enter':
                    return this.state.focusPopoEditorAtCursor()

                case 'shift+alt+=':
                    return this.scaleSheetNode(1)

                case 'shift+alt+-':
                    return this.scaleSheetNode(-1)

                case 'shift+alt+0':
                    return this.scaleSheetNode(0)

            }

        }
        if (this.feats['susan'])
        {
            switch (key)
            {
                case 'shift+alt+c':
                    return this.clearDecoration()

                case 'shift+alt+u':
                    return this.toggleStyle('u')

                case 'shift+alt+s':
                    return this.toggleStyle('s')

                case 'shift+alt+b':
                    return this.toggleStyle('b')

                case 'shift+alt+i':
                    return this.toggleStyle('i')

                case 'shift+alt+=':
                    return this.scaleLine(1)

                case 'shift+alt+-':
                    return this.scaleLine(-1)

                case 'shift+alt+0':
                    return this.unscaleLine()

            }

        }
        if (this.feats.wrap && !(this.state.rectree != null))
        {
            switch (key)
            {
                case 'ctrl+w':
                    return this.wrapLines('toggleWrap')

                case 'alt+w':
                    return this.wrapLines('toggleWrapAll')

                case 'ctrl+alt+w':
                    return this.wrapLines('toggleWrapWord')

            }

        }
        if ((this.state.rectree != null))
        {
            dir = ((function ()
            {
                switch (key)
                {
                    case 'shift+alt+h':
                    case 'ctrl+alt+left':
                        return 'left'

                    case 'shift+alt+j':
                    case 'ctrl+alt+down':
                        return 'down'

                    case 'shift+alt+k':
                    case 'ctrl+alt+up':
                        return 'up'

                    case 'shift+alt+l':
                    case 'ctrl+alt+right':
                        return 'right'

                }

            }).bind(this))()
            if ((dir != null))
            {
                this.state.moveSheetNode(dir)
                return true
            }
            dir = ((function ()
            {
                switch (key)
                {
                    case 'ctrl+alt+.':
                        return 'more cols'

                    case 'ctrl+alt+,':
                        return 'less cols'

                    case "ctrl+alt+'":
                        return 'more rows'

                    case 'ctrl+alt+/':
                        return 'less rows'

                }

            }).bind(this))()
            if ((dir != null))
            {
                this.state.resizeSheetNode(dir)
                return true
            }
        }
        result = this.state.feedKey(key,event)
        if (result === 'handled')
        {
            ;(this.complete != null ? this.complete.hide() : undefined)
            return true
        }
        if (result === 'inserted')
        {
            ;(this.complete != null ? this.complete.complete() : undefined)
            return true
        }
        if (!(_k_.in(key.split('+').slice(-1)[0],['shift','ctrl','alt','cmd','esc'])))
        {
            return false
        }
    }

    return editor
})()

export default editor;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZWRpdG9yLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC9lZGl0L2VkaXRvci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ1UsVUFBQTtJQUFXO0lBQUs7O09BQ0wsYUFBVDtPQUFnQixXQUFoQjs7T0FDUyxhQUFUO09BQWdCLGNBQWhCO09BQXdCLGFBQXhCOztPQUNTLGFBQWQ7O09BQ2MsWUFBZDs7T0FDYyxXQUFmOztPQUNlLFlBQUE7T0FBTSxXQUFBO09BQUssZUFBQTtPQUFTLFdBQUE7T0FBSyxZQUFBO09BQU0sV0FBQTs7O0FBRW5ELFVBQUQ7O3VCQUFRO0lBT0osUUFBQzthQUVELFFBQUksUUFBUSxNQUFLOztRQUFkO1FBQVE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7K0NBRUQsS0FBQyxPQUFPLEtBQUMsS0FBSztRQUVwQixPQUFPLFVBQVUsS0FBQyxRQUFRO1FBRTFCLEtBQUMsWUFBWTtZQUNZLEtBQUMsTUFBTTs7WUFBaEMsS0FBQyxjQUFjOztRQUVmLEtBQUMsWUFBWSxNQUFNLEtBQUMsTUFBTSxLQUFDO1FBQzNCLEtBQUMsTUFBTSxZQUFZLEtBQUMsTUFBTSxTQUFRO1lBRS9CLEtBQUMsTUFBTTs7WUFBVyxLQUFDLGFBQWUsT0FBUyxLQUFDLE9BQU8sS0FBQyxNQUFNOztZQUMxRCxLQUFDLE1BQU07O1lBQVcsS0FBQyxhQUFlLE9BQVMsS0FBQyxPQUFPLEtBQUMsTUFBTTs7WUFDMUQsS0FBQyxNQUFNOztZQUFXLEtBQUMsYUFBZSxRQUFTLEtBQUMsT0FBTyxLQUFDOztZQUNwRCxLQUFDLE1BQU07O1lBQVcsS0FBQyxhQUFlLE9BQVM7O1lBQzNDLEtBQUMsTUFBTTs7WUFBVyxLQUFDLGFBQWUsT0FBUzs7WUFDM0MsS0FBQyxNQUFNOztZQUFXLEtBQUMsZUFBZSxTQUFTOztZQUMzQyxLQUFDLE1BQU0sU0FBUyxLQUFDLE1BQU07O1lBQVEsS0FBQyxZQUFZLE1BQU07O1FBRXJELEtBQUMsY0FBYyxLQUFDLE9BQU8sS0FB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
