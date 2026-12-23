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
                mw = _k_.min(mapview.COLS,parseInt(Math.floor(w / 10)))
            }
            else
            {
                mw = mapview.COLS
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
