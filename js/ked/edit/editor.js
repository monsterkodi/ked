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
                    if (event.cmd || event.ctrl)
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
        var x, y, _314_30_

        ;[x,y] = cursor
        return ((_314_30_=this.syntaxAtPos([x - 1,y])) != null ? _314_30_ : this.syntaxAtPos([x,y]))
    }

    editor.prototype["syntaxColorAtMainCursor"] = function ()
    {
        var _316_72_, _316_80_

        return ((_316_80_=((_316_72_=this.syntaxBesideCursor(this.state.mainCursor())) != null ? _316_72_.color : undefined)) != null ? _316_80_ : null)
    }

    editor.prototype["syntaxClassAtMainCursor"] = function ()
    {
        var _318_72_, _318_80_

        return ((_318_80_=((_318_72_=this.syntaxBesideCursor(this.state.mainCursor())) != null ? _318_72_.class : undefined)) != null ? _318_80_ : null)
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
            if (key === 'ctrl+alt+esc')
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
            if (this.gutter.toggleAtLine(this.state.mainCursor()[1]))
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
                case 'ctrl+alt+delete':
                case 'ctrl+alt+entf':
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
