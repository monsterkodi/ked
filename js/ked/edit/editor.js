var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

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
        this["isCursorInRect"] = this["isCursorInRect"].bind(this)
        this["isCursorVisible"] = this["isCursorVisible"].bind(this)
        this["isCursorInEmpty"] = this["isCursorInEmpty"].bind(this)
        this["wheelScroll"] = this["wheelScroll"].bind(this)
        this["onWheel"] = this["onWheel"].bind(this)
        this["layout"] = this["layout"].bind(this)
        this["onModesLoaded"] = this["onModesLoaded"].bind(this)
        this["delRectree"] = this["delRectree"].bind(this)
        this["setRectree"] = this["setRectree"].bind(this)
        this["del"] = this["del"].bind(this)
        editor.__super__.constructor.call(this,this.screen,this.name,features)
        this.focusable = true
        this.state = new state(this.cells,this.name)
        this.state.wrappable = this.feats.wrap === true
        post.on('focus',this.onFocus)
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
        if (this.feats.susan)
        {
            this.susan = new susan(this)
        }
        this.mouseItems = [this.gutter,this.mapscr,this.scroll,this.complete]
        mode.autoStartForEditor(this)
        post.on('modes.loaded',this.onModesLoaded)
        this.onModesLoaded()
    }

    editor.prototype["del"] = function ()
    {
        post.removeListener('focus',this.onFocus)
        post.removeListener('modes.loaded',this.onModesLoaded)
        return mode.release(this.state)
    }

    editor.prototype["setRectree"] = function (rectree)
    {
        var _51_15_

        ;(this.mapscr != null ? this.mapscr.hide() : undefined)
        this.feats.focusCursor = true
        this.state.nodeCount = 0
        return this.state.setSheetTree(rectree)
    }

    editor.prototype["delRectree"] = function ()
    {
        var _60_15_

        delete this.feats.focusCursor
        delete this.state.nodeCount
        return (this.mapscr != null ? this.mapscr.showIfEnabled() : undefined)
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
        var g, m, mw, s, sl, sr, _97_17_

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

    editor.prototype["onWheel"] = function (event)
    {
        var inside, res, _107_25_, _108_25_, _109_25_, _113_20_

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

    editor.prototype["syntaxColorAtMainCursor"] = function ()
    {
        var cx, line, lines, rgb, state, width, x, y

        state = this.state
        ;[x,y] = state.mainCursor()
        lines = state.s.lines
        if (y < 0 || y >= lines.length)
        {
            return
        }
        line = lines[y]
        width = kseg.width(line)
        var list = [x - 1,x]
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            cx = list[_a_]
            if ((0 <= cx && cx < width))
            {
                rgb = state.syntax.getColor(cx,y)
                return color.hex(rgb)
            }
        }
        return null
    }

    editor.prototype["syntaxClassAtMainCursor"] = function ()
    {
        var cx, line, lines, state, width, x, y

        state = this.state
        ;[x,y] = state.mainCursor()
        lines = state.s.lines
        if (y < 0 || y >= lines.length)
        {
            return
        }
        line = lines[y]
        width = kseg.width(line)
        var list = [x - 1,x]
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            cx = list[_a_]
            if ((0 <= cx && cx < width))
            {
                return state.syntax.getClass(cx,y)
            }
        }
        return null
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
        var _239_63_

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
        var dir, popoEditor, result, _260_37_, _262_25_, _265_20_, _268_25_, _289_45_, _295_25_, _320_21_, _324_21_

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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZWRpdG9yLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC9lZGl0L2VkaXRvci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ1UsVUFBQTtJQUFXO0lBQUs7O09BQ0wsYUFBVDtPQUFnQixXQUFoQjs7T0FDUyxhQUFUO09BQWdCLGNBQWhCO09BQXdCLGFBQXhCOztPQUNTLGFBQWQ7O09BQ2MsWUFBZDs7T0FDYyxXQUFmOztPQUNlLFlBQUE7T0FBTSxXQUFBO09BQUssZUFBQTtPQUFTLFdBQUE7T0FBSyxZQUFBO09BQU0sV0FBQTs7O0FBRW5ELFVBQUQ7O3VCQUFRO2FBT0osUUFBSSxRQUFRLE1BQUs7O1FBQWQ7UUFBUTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OytDQUVELEtBQUMsT0FBTyxLQUFDLEtBQUs7UUFFcEIsS0FBQyxZQUFZO1FBRWIsS0FBQyxZQUFhLE1BQU0sS0FBQyxNQUFNLEtBQUM7UUFDNUIsS0FBQyxNQUFNLFlBQVksS0FBQyxNQUFNLFNBQVE7UUFFbEMsS0FBSyxHQUFHLFFBQVEsS0FBQztZQUVkLEtBQUMsTUFBTTs7WUFBVyxLQUFDLGFBQWUsT0FBUyxLQUFDLE9BQU8sS0FBQyxNQUFNOztZQUMxRCxLQUFDLE1BQU07O1lBQVcsS0FBQyxhQUFlLE9BQVMsS0FBQyxPQUFPLEtBQUMsTUFBTTs7WUFDMUQsS0FBQyxNQUFNOztZQUFXLEtBQUMsYUFBZSxRQUFTLEtBQUMsT0FBTyxLQUFDOztZQUNwRCxLQUFDLE1BQU07O1lBQVcsS0FBQyxhQUFlLE9BQVM7O1lBQzNDLEtBQUMsTUFBTTs7WUFBVyxLQUFDLGFBQWUsT0FBUzs7WUFDM0MsS0FBQyxNQUFNOztZQUFXLEtBQUMsZUFBZSxTQUFTOztZQUMzQyxLQUFDLE1BQU07O1lBQVcsS0FBQyxZQUFlLE1BQVM7O1FBRTlDLEtBQUMsY0FBYyxLQUFDLE9BQU8sS0FBQyxPQUFPLEtBQUMsT0FBTyxLQUFDO1FBRXhDLEtBQUssbUJBQW1CO1FBRXhCLEtBQUssR0FBRyxlQUFlLEtBQUM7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
//# sourceURL=../../../kode/ked/edit/editor.kode
