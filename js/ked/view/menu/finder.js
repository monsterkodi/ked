var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var finder

import kxk from "../../../kxk.js"
let post = kxk.post
let kseg = kxk.kseg
let kutil = kxk.kutil

import color from "../../theme/color.js"
import theme from "../../theme/theme.js"

import belt from "../../edit/tool/belt.js"

import history from "../../util/history.js"

import input from "../base/input.js"

import inputchoice from "./inputchoice.js"


finder = (function ()
{
    _k_.extend(finder, inputchoice)
    function finder (screen, editor, name = 'finder')
    {
        this.screen = screen
        this.editor = editor
    
        this["onInput2Action"] = this["onInput2Action"].bind(this)
        this["selectPrevSub"] = this["selectPrevSub"].bind(this)
        this["selectNextSub"] = this["selectNextSub"].bind(this)
        this["selectSubRow"] = this["selectSubRow"].bind(this)
        this["subRows"] = this["subRows"].bind(this)
        this["highlightResults"] = this["highlightResults"].bind(this)
        this["mainText"] = this["mainText"].bind(this)
        this["subText"] = this["subText"].bind(this)
        this["show"] = this["show"].bind(this)
        this["clearInput2OnShow"] = this["clearInput2OnShow"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["moveFocus"] = this["moveFocus"].bind(this)
        this["drawInputFrame"] = this["drawInputFrame"].bind(this)
        this["drawFrame"] = this["drawFrame"].bind(this)
        this["drawChoices"] = this["drawChoices"].bind(this)
        this["updateInfo"] = this["updateInfo"].bind(this)
        this["subInfo"] = this["subInfo"].bind(this)
        this["mainInfo"] = this["mainInfo"].bind(this)
        this["infoBubble"] = this["infoBubble"].bind(this)
        this["resultIndex"] = this["resultIndex"].bind(this)
        this["resultCount"] = this["resultCount"].bind(this)
        this["isResult"] = this["isResult"].bind(this)
        this["arrange"] = this["arrange"].bind(this)
        this["arrangeRect"] = this["arrangeRect"].bind(this)
        this["lineno"] = this["lineno"].bind(this)
        this.state = this.editor.state
        finder.__super__.constructor.call(this,this.screen,name,['gutter','scroll'])
        this.autoHideInput = false
        if (this.name === 'finder')
        {
            post.on('finder.show',this.show)
        }
        this.setColor('bg',theme.finder.bg)
        this.setColor('frame',theme.finder.frame)
        this.setColor('focus',theme.finder.focus)
        this.input.opt.history = 'up'
        this.input2 = new input(this.screen,`${this.name}_input2`)
        this.input2.setColor('bg_blur',this.color.bg)
        this.input2.on('action',this.onInput2Action)
        this.input2.show()
        this.input.feats.focusCursor = true
        this.input2.feats.focusCursor = true
        this.mouseItems = [this.input,this.input2,this.choices]
        this.choices.state.skipAdjustViewForMainCursor = true
        this.choices.state.syntax.setExt('kode')
        this.choices.gutter.lineno = this.lineno
        this.choices.gutter.setColor('highlight',theme.gutter.fg)
        this.choices.gutter.setColor('bg_fully_selected',theme.finder.bg)
    }

    finder.prototype["lineno"] = function (y)
    {
        var pad

        pad = this.choices.gutter.cells.cols - 1
        if ((0 <= y && y < this.choices.fuzzied.length))
        {
            if (this.choices.fuzzied[y].type === 'file')
            {
                if ((this.choices.fuzzied[y].line != null))
                {
                    return _k_.lpad(pad,this.choices.fuzzied[y].line) + ' '
                }
                else
                {
                    return _k_.lpad(pad,'●') + ' '
                }
            }
            if (_k_.isNum(this.choices.fuzzied[y].row))
            {
                if (this.choices.fuzzied[y].excluded)
                {
                    return _k_.lpad(pad,'✘') + ' '
                }
                return _k_.lpad(pad,this.choices.fuzzied[y].row + 1) + ' '
            }
        }
        return _k_.lpad(pad + 1)
    }

    finder.prototype["arrangeRect"] = function ()
    {
        return [parseInt(this.editor.cells.x - this.editor.gutter.cells.cols - 1),parseInt(this.editor.cells.y),parseInt(this.editor.cells.cols + this.editor.gutter.cells.cols + 1),parseInt(this.editor.cells.rows - 3)]
    }

    finder.prototype["arrange"] = function ()
    {
        var cs, h, mid, w, x, y

        ;[x,y,w,h] = this.arrangeRect()
        cs = _k_.min(h - 1,this.choices.numFiltered())
        mid = parseInt(w / 2)
        this.input.layout(x + 2,y + 1,mid - 4,1)
        this.input2.layout(x + mid + 1,y + 1,w - mid - 3,1)
        this.choices.layout(x + 1,y + 3,w - 2,cs)
        return this.cells.layout(x,y,w,cs + 4)
    }

    finder.prototype["setColor"] = function (key, clr)
    {
        finder.__super__.setColor.call(this,key,clr)
    
        if (key === 'bg')
        {
            return (this.input2 != null ? this.input2.setColor('bg_blur',this.color.bg) : undefined)
        }
    }

    finder.prototype["isResult"] = function (item)
    {
        return (item != null) && _k_.isNum(item.row) && item.type !== 'file'
    }

    finder.prototype["resultCount"] = function ()
    {
        return this.choices.items.filter(this.isResult).length
    }

    finder.prototype["resultIndex"] = function ()
    {
        var count, current, i, item

        current = this.choices.currentIndex()
        if (!this.isResult(this.choices.items[current]))
        {
            return 0
        }
        count = 0
        var list = _k_.list(this.choices.items)
        for (i = 0; i < list.length; i++)
        {
            item = list[i]
            if (this.isResult(item))
            {
                count += 1
            }
            if (i === current)
            {
                return count
            }
        }
        return 0
    }

    finder.prototype["infoBubble"] = function (kind, index, total)
    {
        var text

        text = (total > 0 ? ((index > 0 ? `${index}/${total}` : `${total}`)) : '0')
        return {text:text,fg:theme.inputinfo[`${kind}_fg`],bg:theme.inputinfo[`${kind}_bg`]}
    }

    finder.prototype["mainInfo"] = function ()
    {
        if (_k_.empty(this.mainText()))
        {
            return []
        }
        return [this.infoBubble('index',this.resultIndex(),this.resultCount())]
    }

    finder.prototype["subInfo"] = function ()
    {
        var rows

        if (_k_.empty(this.subText()))
        {
            return []
        }
        rows = this.subRows()
        return [this.infoBubble('index',rows.indexOf(this.choices.currentIndex()) + 1,rows.length)]
    }

    finder.prototype["updateInfo"] = function ()
    {
        this.input.setInfo(this.mainInfo())
        return this.input2.setInfo(this.subInfo())
    }

    finder.prototype["drawChoices"] = function ()
    {
        this.updateInfo()
        this.input.draw()
        this.input2.draw()
        return this.choices.draw()
    }

    finder.prototype["drawFrame"] = function ()
    {
        var mid, sy

        sy = 0
        if (this.input.visible() && !this.input.collapsed())
        {
            mid = parseInt(this.cells.cols / 2)
            this.drawInputFrame(this.input,0,mid - 1)
            this.drawInputFrame(this.input2,mid - 1,-1)
            sy = 2
        }
        return this.cells.draw_rounded_border(0,sy,-1,-1,{fg:this.color.bg,zLayer:1001})
    }

    finder.prototype["drawInputFrame"] = function (input, x1, x2)
    {
        var inner, outer, _149_49_

        if (this.cells.cols < 2)
        {
            return
        }
        outer = (input.hasFocus() ? (((_149_49_=this.color.focus) != null ? _149_49_ : color.brighten(this.color.bg))) : this.color.bg)
        inner = (input.hasFocus() ? input.color.bg_focus : input.color.bg_blur)
        this.cells.draw_rounded_border(x1,0,x2,2,{fg:outer,flat:true})
        this.cells.draw_vertical_padding(x1 + 1,1,outer,inner)
        return this.cells.draw_vertical_padding(x2 - 1,1,inner,outer)
    }

    finder.prototype["moveFocus"] = function ()
    {
        if (this.input.hasFocus())
        {
            this.input2.grabFocus()
            return this.input2.selectAll()
        }
        else if (this.input2.hasFocus())
        {
            this.choices.grabFocus()
            return this.autoHide()
        }
        else
        {
            this.input.grabFocus()
            return this.input.selectAll()
        }
    }

    finder.prototype["onKey"] = function (key, event)
    {
        var result

        if (this.hidden())
        {
            return
        }
        if (this.input2.hasFocus())
        {
            switch (event.combo)
            {
                case 'tab':
                case 'shift+tab':
                    return this.moveFocus()

                case 'esc':
                    return this.onEscape()

            }

            if (result = this.input2.onKey(key,event))
            {
                return result
            }
            return true
        }
        return finder.__super__.onKey.call(this,key,event)
    }

    finder.prototype["clearInput2OnShow"] = function ()
    {
        if (this.hidden())
        {
            return this.input2.set('')
        }
    }

    finder.prototype["show"] = function (text)
    {
        var cursorLine, front, span, _218_87_

        this.clearInput2OnShow()
        if (_k_.empty(text))
        {
            cursorLine = this.state.mainCursor()[1]
        }
        text = this.searchText(text)
        if (_k_.empty(text))
        {
            this.choices.clear()
            this.input.show()
            return finder.__super__.show.call(this)
        }
        this.state.highlightText(text)
        this.choices.clearEmpty()
        front = belt.frontmostSpans(this.state.s.highlights)
        var list = _k_.list(front)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            span = list[_a_]
            if (this.choices.items.length > 1 && this.choices.items.slice(-1)[0].row !== span[1] - 1)
            {
                this.choices.add({line:''})
            }
            this.choices.add({ext:'kode',line:' ' + kseg.str(this.state.s.lines[span[1]]),row:span[1],col:span[2]})
        }
        this.highlightResults(text)
        if (cursorLine)
        {
            this.choices.select(((_218_87_=kutil.findIndex(this.choices.items,function (l)
            {
                return l.row === cursorLine
            })) != null ? _218_87_ : 0))
        }
        else
        {
            this.choices.selectFirst()
        }
        this.input.show()
        finder.__super__.show.call(this)
        return this.input.grabFocus()
    }

    finder.prototype["searchText"] = function (text)
    {
        var i, lines

        if (_k_.empty(text))
        {
            text = this.state.textOfSelectionOrWordAtCursor()
            if (_k_.in('\n',text))
            {
                lines = belt.linesForText(text)
                text = lines[0]
                for (i = 1; i < lines.length; i++)
                {
                    if (text !== lines[i])
                    {
                        text = this.state.wordAtCursor()
                        break
                    }
                }
            }
        }
        text = (text != null ? text : '')
        if (text !== this.input.current())
        {
            this.input.set(text)
            this.input.selectAll()
            this.input.state.moveCursors('eol')
        }
        if (!_k_.empty(text))
        {
            history.add(this.input.name,this.input.current())
        }
        return text
    }

    finder.prototype["subText"] = function ()
    {
        return this.input2.current()
    }

    finder.prototype["mainText"] = function ()
    {
        return this.input.current()
    }

    finder.prototype["highlightResults"] = function (text)
    {
        var sub

        sub = this.subText()
        if (!_k_.empty(sub))
        {
            text = sub
        }
        if (_k_.empty(text))
        {
            return this.choices.state.clearHighlights()
        }
        else
        {
            return this.choices.state.highlightText(text)
        }
    }

    finder.prototype["subRows"] = function ()
    {
        var rows, span

        rows = []
        var list = _k_.list(this.choices.state.s.highlights)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            span = list[_a_]
            if (!(_k_.in(span[1],rows)))
            {
                rows.push(span[1])
            }
        }
        rows.sort(function (a, b)
        {
            return a - b
        })
        return rows
    }

    finder.prototype["selectSubRow"] = function (row)
    {
        if (!(row != null))
        {
            return
        }
        this.choices.select(row)
        this.choices.state.setCursors([[0,row]],{adjust:'jump'})
        this.input2.grabFocus()
        return post.emit('redraw')
    }

    finder.prototype["selectNextSub"] = function ()
    {
        var current

        current = this.choices.currentIndex()
        return this.selectSubRow(this.subRows().find(function (r)
        {
            return r > current
        }))
    }

    finder.prototype["selectPrevSub"] = function ()
    {
        var current, rows

        current = this.choices.currentIndex()
        rows = this.subRows().filter(function (r)
        {
            return r < current
        })
        return this.selectSubRow(rows.slice(-1)[0])
    }

    finder.prototype["onInput2Action"] = function (action, text)
    {
        var current, rows, _308_66_

        switch (action)
        {
            case 'submit':
                return this.apply(this.choices.current())

            case 'up':
                return this.selectPrevSub()

            case 'down':
                return this.selectNextSub()

            case 'change':
                this.highlightResults(this.mainText())
                if (!_k_.empty(text))
                {
                    rows = this.subRows()
                    current = this.choices.currentIndex()
                    this.selectSubRow((((_308_66_=rows.find(function (r)
                    {
                        return r >= current
                    })) != null ? _308_66_ : rows[0])))
                }
                return post.emit('redraw')

        }

    }

    finder.prototype["apply"] = function (choice)
    {
        if (!_k_.empty(choice))
        {
            post.emit('goto.line',choice.row,choice.col)
        }
        post.emit('focus','editor')
        this.hide()
        return {redraw:true}
    }

    finder.prototype["applyChoice"] = function (choice)
    {
        return this.apply(choice)
    }

    finder.prototype["onChoicesAction"] = function (action, choice)
    {
        switch (action)
        {
            case 'delete':
                this.input.state.delete('back')
                this.input.grabFocus()
                return

            case 'left':
                this.input.grabFocus()
                return true

            case 'boundary':
                return true

        }

        return finder.__super__.onChoicesAction.call(this,action,choice)
    }

    finder.prototype["onInputAction"] = function (action, text)
    {
        switch (action)
        {
            case 'submit':
                return this.apply(this.choices.current())

            case 'change':
                if (!_k_.empty(text))
                {
                    return this.show(text)
                }
                else
                {
                    return this.choices.clear()
                }
                break
        }

        return finder.__super__.onInputAction.call(this,action,text)
    }

    return finder
})()

export default finder;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmluZGVyLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L21lbnUvZmluZGVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDYSxVQUFBO0lBQVM7SUFBSztJQUFLOztPQUNWLFlBQVo7T0FBa0IsWUFBbEI7O09BQ1ksV0FBUDs7T0FDTyxjQUFYOztPQUNXLFlBQWY7O09BQ2Usa0JBQUE7OztBQUNyQixVQUFEOzt1QkFBUTthQUdKLFFBQUksUUFBUSxRQUFPLE9BQUs7O1FBQXJCO1FBQVE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztRQUVQLEtBQUMsUUFBUSxLQUFDLE9BQU87K0NBRVgsS0FBQyxPQUFPLE1BQU0sU0FBUztRQUU3QixLQUFDLGdCQUFnQjtZQUNjLEtBQUMsU0FBUTs7WUFBeEMsS0FBSyxHQUFHLGNBQWMsS0FBQzs7UUFFdkIsS0FBQyxTQUFTLEtBQVEsTUFBTSxPQUFPO1FBQy9CLEtBQUMsU0FBUyxRQUFRLE1BQU0sT0FBTztRQUMvQixLQUFDLFNBQVMsUUFBUSxNQUFNLE9BQU87UUFFL0IsS0FBQyxNQUFNLElBQUksVUFBVTtRQUVyQixLQUFDLGFBQWEsTUFBTSxLQUFDLFVBQVUsS0FBQztRQUNoQyxLQUFDLE9BQU8sU0FBUyxVQUFVLEtBQUMsTUFBTTtRQUNsQyxLQUFDLE9BQU8sR0FBRyxTQUFTLEtBQUM7UUFDckIsS0FBQyxPQUFPO1FBRVIsS0FBQyxNQUFNLE1BQU0sY0FBZTtRQUM1QixLQUFDLE9BQU8sTUFBTSxjQUFjO1FBRTVCLEtBQUMsY0FBYyxLQUFDLE1BQU0sS0FBQyxPQUFPLEtBQUM7UUFFL0IsS0FBQyxRQUFRLE1BQU0sOEJBQThCO1FBQzdDLEtBQUMsUUFBUSxNQUFNLE9BQU8sT0FBTztRQUM3QixLQUFDLFFBQVEsT0FBTyxTQUFTLEtBQUM7UUFFMUIsS0FBQyxRQUFRLE9BQU8sU0FBUyxZQUFvQixNQUFNLE9BQU87UUFDMUQsS0FBQyxRQUFRLE9BQU8sU0FBUyxvQkFBb0IsTUFBTSxPQUFPOzs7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
