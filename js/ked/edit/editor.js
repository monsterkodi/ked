var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function () { var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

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
        this["onFocus"] = this["onFocus"].bind(this)
        this["hasFocus"] = this["hasFocus"].bind(this)
        this["hasAnyFocus"] = this["hasAnyFocus"].bind(this)
        this["grabFocus"] = this["grabFocus"].bind(this)
        this["clearDecoration"] = this["clearDecoration"].bind(this)
        this["scaleSheetNode"] = this["scaleSheetNode"].bind(this)
        this["deleteSheetNode"] = this["deleteSheetNode"].bind(this)
        this["unscaleLine"] = this["unscaleLine"].bind(this)
        this["scaleLine"] = this["scaleLine"].bind(this)
        this["toggleStyle"] = this["toggleStyle"].bind(this)
        this["syntaxClassAtMainCursor"] = this["syntaxClassAtMainCursor"].bind(this)
        this["syntaxColorAtMainCursor"] = this["syntaxColorAtMainCursor"].bind(this)
        this["isCursorInRect"] = this["isCursorInRect"].bind(this)
        this["isCursorVisible"] = this["isCursorVisible"].bind(this)
        this["isCursorInEmpty"] = this["isCursorInEmpty"].bind(this)
        this["onWheel"] = this["onWheel"].bind(this)
        this["layout"] = this["layout"].bind(this)
        this["onModesLoaded"] = this["onModesLoaded"].bind(this)
        this["delRectree"] = this["delRectree"].bind(this)
        this["setRectree"] = this["setRectree"].bind(this)
        editor.__super__.constructor.call(this,this.screen,this.name,features)
        this.focusable = true
        this.state = new state(this.cells,this.name)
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

    editor.prototype["setRectree"] = function (rectree)
    {
        var _44_15_

        ;(this.mapscr != null ? this.mapscr.hide() : undefined)
        this.feats.focusCursor = true
        this.state.nodeCount = 0
        return this.state.setSheetTree(rectree)
    }

    editor.prototype["delRectree"] = function ()
    {
        var _53_15_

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
        var g, m, mw, s, sl, sr, _90_17_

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
        var inside, res, speedUp, steps, _100_25_, _101_25_, _102_25_, _106_20_, _110_49_, _111_46_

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
        speedUp = ((_110_49_=config.data.mouse.wheelSpeedup) != null ? _110_49_ : 2)
        steps = ((_111_46_=config.data.mouse.wheelSteps) != null ? _111_46_ : 1)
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
        ;[x,row] = this.posCell(cursor[0],cursor[1])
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

    editor.prototype["deleteSheetNode"] = function (node)
    {
        this.state.deleteSheetNode(node)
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
        var _218_63_

        return this.hasFocus() || (this.state.popoEditorWithFocus() != null)
    }

    editor.prototype["hasFocus"] = function ()
    {
        return this.state.hasFocus
    }

    editor.prototype["onFocus"] = function (name)
    {
        return this.state.hasFocus = (name === this.name)
    }

    editor.prototype["onKey"] = function (key, event)
    {
        var dir, popoEditor, result, _237_37_, _239_25_, _242_20_, _245_25_, _266_25_, _291_21_, _295_21_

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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZWRpdG9yLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC9lZGl0L2VkaXRvci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ1UsVUFBQTtJQUFXO0lBQUs7O09BQ0wsYUFBVDtPQUFnQixXQUFoQjs7T0FDUyxhQUFUO09BQWdCLGNBQWhCO09BQXdCLGFBQXhCOztPQUNTLGFBQWQ7O09BQ2MsWUFBZDs7T0FDYyxXQUFmOztPQUNlLFlBQUE7T0FBTSxXQUFBO09BQUssZUFBQTtPQUFTLFdBQUE7T0FBSyxZQUFBO09BQU0sV0FBQTs7O0FBRW5ELFVBQUQ7O3VCQUFRO2FBT0osUUFBSSxRQUFRLE1BQUs7O1FBQWQ7UUFBUTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7K0NBRUQsS0FBQyxPQUFPLEtBQUMsS0FBSztRQUVwQixLQUFDLFlBQVk7UUFFYixLQUFDLFlBQWEsTUFBTSxLQUFDLE1BQU0sS0FBQztRQUU1QixLQUFLLEdBQUcsUUFBUSxLQUFDO1lBRWQsS0FBQyxNQUFNOztZQUFXLEtBQUMsYUFBZSxPQUFTLEtBQUMsT0FBTyxLQUFDLE1BQU07O1lBQzFELEtBQUMsTUFBTTs7WUFBVyxLQUFDLGFBQWUsT0FBUyxLQUFDLE9BQU8sS0FBQyxNQUFNOztZQUMxRCxLQUFDLE1BQU07O1lBQVcsS0FBQyxhQUFlLFFBQVMsS0FBQyxPQUFPLEtBQUM7O1lBQ3BELEtBQUMsTUFBTTs7WUFBVyxLQUFDLGFBQWUsT0FBUzs7WUFDM0MsS0FBQyxNQUFNOztZQUFXLEtBQUMsYUFBZSxPQUFTOztZQUMzQyxLQUFDLE1BQU07O1lBQVcsS0FBQyxlQUFlLFNBQVM7O1lBQzNDLEtBQUMsTUFBTTs7WUFBVyxLQUFDLFlBQWUsTUFBUzs7UUFFOUMsS0FBQyxjQUFjLEtBQUMsT0FBTyxLQUFDLE9BQU8sS0FBQyxPQUFPLEtBQUM7UUFFeEMsS0FBSyxtQkFBbUI7UUFFeEIsS0FBSyxHQUFHLGVBQWUsS0FBQztRQUN4QixLQUFDOzs7c0JBRUwseUJBQVk7Ozs7VUFFUixLQUFDLGlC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
//# sourceURL=../../../kode/ked/edit/editor.kode
