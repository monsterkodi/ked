var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var choices

import kxk from "../../../kxk.js"
let kstr = kxk.kstr
let kseg = kxk.kseg
let slash = kxk.slash
let krzl = kxk.krzl
let post = kxk.post

import color from "../../theme/color.js"
import theme from "../../theme/theme.js"

import belt from "../../edit/tool/belt.js"

import editor from "../../edit/editor.js"


choices = (function ()
{
    _k_.extend(choices, editor)
    function choices (screen, name, features = [])
    {
        this.screen = screen
        this.name = name
    
        this["onKey"] = this["onKey"].bind(this)
        this["emitAction"] = this["emitAction"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["doubleClickChoiceAtIndex"] = this["doubleClickChoiceAtIndex"].bind(this)
        this["clickChoiceAtIndex"] = this["clickChoiceAtIndex"].bind(this)
        this["dragChoiceAtIndex"] = this["dragChoiceAtIndex"].bind(this)
        this["unhover"] = this["unhover"].bind(this)
        this["hoverChoiceAtIndex"] = this["hoverChoiceAtIndex"].bind(this)
        this["filter"] = this["filter"].bind(this)
        this["weight"] = this["weight"].bind(this)
        this["clear"] = this["clear"].bind(this)
        this["useSpans"] = this["useSpans"].bind(this)
        this["spansOfRow"] = this["spansOfRow"].bind(this)
        this["extract"] = this["extract"].bind(this)
        choices.__super__.constructor.call(this,this.screen,this.name,features)
        this.setColor('bg',theme.editor.bg)
        this.setColor('hover',theme.hover)
        this.pointerType = 'pointer'
        this.roundedSelections = true
        this.frontRoundOffset = 0
        this.hoverIndex = -1
        this.hoverForSubmenu = false
        this.skipBlank = true
        this.items = []
        this.fuzzied = this.items
        this.filterText = ''
    }

    choices.prototype["setColor"] = function (key, color)
    {
        choices.__super__.setColor.call(this,key,color)
    
        if (key === 'bg')
        {
            this.setColor('empty',this.color.bg)
            ;(this.gutter != null ? this.gutter.setColor('bg',this.color.bg) : undefined)
            return (this.scroll != null ? this.scroll.setColor('bg',this.color.bg) : undefined)
        }
    }

    choices.prototype["extract"] = function (item)
    {
        return (this.key && _k_.isObj(item) ? item[this.key] : kseg.str(item))
    }

    choices.prototype["spansOfRow"] = function (row)
    {
        return (this.fuzzied[row] != null ? this.fuzzied[row].spans : undefined)
    }

    choices.prototype["useSpans"] = function ()
    {
        return this.state.syntax.setSpans(this.spansOfRow)
    }

    choices.prototype["clear"] = function ()
    {
        return this.set([])
    }

    choices.prototype["clearEmpty"] = function ()
    {
        this.items = []
        this.fuzzied = this.items
        return this.state.clearEmpty()
    }

    choices.prototype["set"] = function (items, key)
    {
        this.items = items
        this.key = key
    
        var lines, _64_15_

        this.items = ((_64_15_=this.items) != null ? _64_15_ : [])
        this.fuzzied = this.items
        this.filterText = ''
        lines = (this.key ? this.items.map(this.extract) : this.items)
        return this.state.loadLines(lines)
    }

    choices.prototype["add"] = function (item)
    {
        this.items.push(item)
        return this.state.addLine(item.line,item.ext)
    }

    choices.prototype["append"] = function (items, ext, key = 'line')
    {
        this.items = this.items.concat(items)
        this.fuzzied = this.items
        return this.state.appendLines(items.map(function (i)
        {
            return i[key]
        }),ext)
    }

    choices.prototype["drawCursors"] = function ()
    {}

    choices.prototype["drawSelections"] = function ()
    {
        var fg, sel

        if (_k_.empty(this.state.s.selections))
        {
            return
        }
        if (!this.roundedSelections)
        {
            return choices.__super__.drawSelections.call(this)
        }
        fg = (this.hasFocus() ? this.color.hover.bg : this.color.hover.blur)
        if (!this.cells.screen.t.hasFocus)
        {
            fg = color.darken(fg)
        }
        sel = this.state.s.selections[0]
        return this.drawRowHighlight(sel[1],fg,sel[0],sel[2])
    }

    choices.prototype["drawRowHighlight"] = function (li, fg, x1 = 0, x2 = null)
    {
        var x, xs, y

        y = li - this.state.s.view[1]
        if (y < 0 || y >= this.cells.rows)
        {
            return
        }
        if ((this.fuzzied[li] != null ? this.fuzzied[li].noHighlight : undefined))
        {
            return
        }
        x2 = (x2 != null ? x2 : kseg.width(this.state.s.lines[li]))
        xs = _k_.max(x1,kseg.headCount(this.state.s.lines[li],' '))
        if (xs === 0)
        {
            xs += this.frontRoundOffset
        }
        if (!this.skipBlank && xs >= x2)
        {
            xs = 1
        }
        this.cells.set_ch_fg(xs - 1 - this.state.s.view[0],y,'',fg)
        for (x = xs; x < x2; x++)
        {
            this.cells.set_bg(x - this.state.s.view[0],y,fg)
            this.cells.adjustContrastForHighlight(x - this.state.s.view[0],y,fg)
        }
        return this.cells.set_ch_fg(x - this.state.s.view[0],y,'',fg)
    }

    choices.prototype["numChoices"] = function ()
    {
        return this.items.length
    }

    choices.prototype["numFiltered"] = function ()
    {
        return this.fuzzied.length
    }

    choices.prototype["currentIndex"] = function ()
    {
        return this.state.mainCursorRow()
    }

    choices.prototype["current"] = function (opt)
    {
        var cc

        cc = this.fuzzied[this.currentIndex()]
        if (_k_.isStr(cc))
        {
            if ((opt != null ? opt.trim : undefined) === 'front')
            {
                cc = _k_.ltrim(cc)
            }
            else if ((opt != null ? opt.trim : undefined) !== false)
            {
                cc = _k_.trim(cc)
            }
        }
        return cc
    }

    choices.prototype["choiceAtRow"] = function (row)
    {
        return this.fuzzied[row]
    }

    choices.prototype["rowForChoice"] = function (choice)
    {
        return this.fuzzied.indexOf(choice)
    }

    choices.prototype["hasNext"] = function ()
    {
        return (this.nextRow() != null)
    }

    choices.prototype["hasPrev"] = function ()
    {
        return (this.prevRow() != null)
    }

    choices.prototype["skipsRow"] = function (row)
    {
        return this.skipBlank && _k_.empty(kseg.trim(this.state.s.lines[row]))
    }

    choices.prototype["nextRow"] = function ()
    {
        var y

        y = this.state.mainCursorRow()
        while (y < this.state.s.lines.length - 1)
        {
            y += 1
            if (!this.skipsRow(y))
            {
                return y
            }
        }
    }

    choices.prototype["prevRow"] = function ()
    {
        var y

        y = this.state.mainCursorRow()
        while (y > 0)
        {
            y -= 1
            if (!this.skipsRow(y))
            {
                return y
            }
        }
    }

    choices.prototype["pageUpRow"] = function ()
    {
        var y

        y = this.state.mainCursorRow() - this.cells.rows + 1
        y = _k_.max(y,0)
        while (y > 0 && this.skipsRow(y))
        {
            y -= 1
        }
        if (this.skipsRow(y) && y < this.state.s.lines.length - 1)
        {
            y += 1
        }
        return y
    }

    choices.prototype["pageDownRow"] = function ()
    {
        var y

        y = this.state.mainCursorRow() + this.cells.rows - 1
        y = _k_.min(y,this.state.s.lines.length - 1)
        while (y < this.state.s.lines.length - 1 && this.skipsRow(y))
        {
            y += 1
        }
        if (this.skipsRow(y) && y > 0)
        {
            y -= 1
        }
        return y
    }

    choices.prototype["select"] = function (row)
    {
        if (!(_k_.isNum(row)))
        {
            return
        }
        if (row < 0 || row >= this.state.s.lines.length)
        {
            return
        }
        this.highlight(row)
        if (this.focusable && this.visible())
        {
            this.grabFocus()
        }
        return this.emit('select',this.choiceAtRow(row))
    }

    choices.prototype["highlight"] = function (row)
    {
        if ((0 <= row && row < this.state.s.lines.length))
        {
            this.state.setSelections([belt.rangeOfLine(this.state.s.lines,row)])
            return this.state.setMainCursor(0,row)
        }
    }

    choices.prototype["selectFirst"] = function ()
    {
        return this.select(0)
    }

    choices.prototype["moveSelection"] = function (dir)
    {
        switch (dir)
        {
            case 'pagedown':
                this.selectPageDown()
                break
            case 'pageup':
                this.selectPageUp()
                break
            case 'down':
                this.selectNext()
                break
            case 'up':
                this.selectPrev()
                break
        }

        return this
    }

    choices.prototype["selectPageUp"] = function ()
    {
        return this.select(this.pageUpRow())
    }

    choices.prototype["selectPageDown"] = function ()
    {
        return this.select(this.pageDownRow())
    }

    choices.prototype["selectNext"] = function ()
    {
        return this.select(this.nextRow())
    }

    choices.prototype["selectPrev"] = function ()
    {
        var row

        row = this.prevRow()
        if (_k_.empty(row))
        {
            return this.emitAction('boundary',this.current())
        }
        else
        {
            return this.select(row)
        }
    }

    choices.prototype["weight"] = function (item, text)
    {
        var itemText, matchOrLevenshtein, p, w

        itemText = this.extract(item)
        p = slash.parse(itemText)
        matchOrLevenshtein = function (t)
        {
            var idx

            idx = t.indexOf(text)
            if (idx < 0)
            {
                idx = t.length + kstr.levensthein(t,text)
            }
            return idx
        }
        w = this.items.indexOf(item)
        w += 10 * matchOrLevenshtein(p.name)
        w += 5 * matchOrLevenshtein(p.dir)
        w += (!_k_.empty(p.ext) ? (0.1 * matchOrLevenshtein(p.ext)) : 4)
        return w
    }

    choices.prototype["filter"] = function (text)
    {
        var fuzz, lines

        if (_k_.empty(this.items))
        {
            return
        }
        if (text === this.filterText)
        {
            return
        }
        if (_k_.empty(text))
        {
            return this.set(this.items,this.key)
        }
        this.filterText = text
        fuzz = new krzl({values:this.items,extract:this.extract})
        this.fuzzied = fuzz.filter(text)
        this.fuzzied.sort((function (a, b)
        {
            return this.weight(a,text) - this.weight(b,text)
        }).bind(this))
        lines = this.fuzzied.map(this.extract)
        if (_k_.empty(lines))
        {
            lines = ['']
        }
        return this.state.loadLines(lines)
    }

    choices.prototype["hoverChoiceAtIndex"] = function (index, event)
    {
        if (this.hoverIndex === index)
        {
            return true
        }
        this.hoverIndex = index
        this.state.setMainCursor(0,index)
        this.select(this.hoverIndex)
        post.emit('pointer','pointer')
        this.emitAction('hover',this.current(),event)
        return {redraw:true}
    }

    choices.prototype["unhover"] = function ()
    {
        this.hoverIndex = -1
        this.state.deselect()
        post.emit('pointer','default')
        return {redraw:true}
    }

    choices.prototype["dragChoiceAtIndex"] = function (index, event)
    {
        this.hoverChoiceAtIndex(index,event)
        this.emitAction('drag',this.fuzzied[index],event)
        return {redraw:true}
    }

    choices.prototype["clickChoiceAtIndex"] = function (index, event)
    {
        this.hoverIndex = -1
        this.emitAction('click',this.fuzzied[index],event)
        return {redraw:true}
    }

    choices.prototype["doubleClickChoiceAtIndex"] = function (index, event)
    {
        this.hoverIndex = -1
        this.emitAction('doubleclick',this.fuzzied[index],event)
        return {redraw:true}
    }

    choices.prototype["onMouse"] = function (event)
    {
        var col, dx, dy, ret, row

        if (this.hidden())
        {
            return
        }
        ret = choices.__super__.onMouse.call(this,event)
        if ((ret != null ? ret.redraw : undefined))
        {
            return ret
        }
        ret = (this.mapscr != null ? this.mapscr.onMouse(event) : undefined)
        if (ret)
        {
            return ret
        }
        if (this.hover)
        {
            ;[col,row] = this.eventCell(event)
            if (this.state.isValidLineIndex(row))
            {
                if (!_k_.empty(event.delta) && this.hoverForSubmenu && event.type === 'move' && col > kseg.width(this.state.s.lines[row]))
                {
                    dx = Math.abs(event.delta[0])
                    dy = Math.abs(event.delta[1])
                    if (dx * 2 >= dy)
                    {
                        return
                    }
                }
                switch (event.type)
                {
                    case 'move':
                        return this.hoverChoiceAtIndex(row + this.state.s.view[1],event)

                    case 'press':
                        if (event.count === 2)
                        {
                            return this.doubleClickChoiceAtIndex(row + this.state.s.view[1],event)
                        }
                        else
                        {
                            this.dragStart = [col,row]
                            return this.clickChoiceAtIndex(row + this.state.s.view[1],event)
                        }
                        break
                    case 'drag':
                        if (this.dragStart)
                        {
                            return this.dragChoiceAtIndex(row + this.state.s.view[1],event)
                        }
                        break
                    case 'release':
                        delete this.dragStart
                        break
                }

            }
        }
        return this.hover
    }

    choices.prototype["emitAction"] = function (action, choice, event)
    {
        return this.emit('action',action,choice,event)
    }

    choices.prototype["onKey"] = function (key, event)
    {
        switch (event.combo)
        {
            case 'up':
            case 'down':
            case 'pageup':
            case 'pagedown':
                this.moveSelection(event.combo)
                return true

            case 'alt+,':
            case 'ctrl+alt+up':
                this.moveSelection('pageup')
                return true

            case 'alt+.':
            case 'ctrl+alt+down':
                this.moveSelection('pagedown')
                return true

        }

        if (!this.hasFocus())
        {
            return
        }
        this.emitAction(event.combo,this.current(),event)
        return true
    }

    return choices
})()

global.choices_class = choices
export default choices;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY2hvaWNlcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L2Nob2ljZXMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBUztJQUFLO0lBQUs7SUFBTTtJQUFLOztPQUNyQixZQUFaO09BQWtCLFlBQWxCOztPQUNZLFdBQVA7O09BQ08sYUFBWjs7O0FBQ1QsV0FBRDs7d0JBQVM7YUFlTCxTQUFJLFFBQVEsTUFBSzs7UUFBZDtRQUFROzs7Ozs7Ozs7Ozs7Ozs7O2dEQUVELEtBQUMsT0FBTyxLQUFDLEtBQUs7UUFFcEIsS0FBQyxTQUFTLEtBQVEsTUFBTSxPQUFPO1FBQy9CLEtBQUMsU0FBUyxRQUFRLE1BQU07UUFFeEIsS0FBQyxjQUFvQjtRQUNyQixLQUFDLG9CQUFvQjtRQUNyQixLQUFDLG1CQUFvQjtRQUNyQixLQUFDLGFBQW9CO1FBQ3JCLEtBQUMsa0JBQW9CO1FBQ3JCLEtBQUMsWUFBb0I7UUFFckIsS0FBQztRQUNELEtBQUMsVUFBYSxLQUFDO1FBQ2YsS0FBQyxhQUFhOzs7dUJBRWxCLHVCQUFVLEtBQUk7OzZDQUVKLElBQUk7O1lBRVAsUUFBTzs7WUFDTixLQUFDLFNBQWlCLFFBQVEsS0FBQyxNQUFNO2NBQ2pDLEtBQUMsaUJBQUQsS0FBQyxPQUFRLFNBQVMsS0FBUSxLQUFDLE1BQU07b0JBQ2pDLEtBQUMsaUJBQUQsS0FBQyxPQUFRLFNBQVMsS0FBUSxLQUFDLE1BQU07Ozs7dUJBRXpDLHNCQUFTOztnQkFBUSxLQUFDLE9BQWdCLFVBQVIsUUFBYyxLQUFLLEtBQUMsT0FBTyxLQUFLLElBQUk7Ozt1QkFFOUQseUJBQVk7O2dCQUFPLEtBQUMsUUFBUSxlQUFULEtBQUMsUUFBUSxLQUFNOzs7dUJBRWxDOztlQUFhLEtBQUMsTUFBTSxPQUFPLFNBQVMsS0FBQzs7O3VCQUVyQzs7ZUFBVSxLQUFDOzs7dUJBRVg7O1FBRUksS0FBQztRQUNELEtBQUMsVUFBVSxLQUFDO2VBQ1osS0FBQyxNQUFNOzs7dUJBRVgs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
