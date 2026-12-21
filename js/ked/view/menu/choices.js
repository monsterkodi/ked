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
    
        var lines, _63_15_

        this.items = ((_63_15_=this.items) != null ? _63_15_ : [])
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
        return this.state.mainCursor()[1]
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

    choices.prototype["nextRow"] = function ()
    {
        var y

        y = this.state.mainCursor()[1]
        while (y < this.state.s.lines.length - 1)
        {
            y += 1
            if (kseg.trim(this.state.s.lines[y]).length)
            {
                return y
            }
        }
    }

    choices.prototype["prevRow"] = function ()
    {
        var y

        y = this.state.mainCursor()[1]
        while (y > 0)
        {
            y -= 1
            if (kseg.trim(this.state.s.lines[y]).length)
            {
                return y
            }
        }
    }

    choices.prototype["pageUpRow"] = function ()
    {
        var y

        y = this.state.mainCursor()[1] - this.cells.rows + 1
        y = _k_.max(y,0)
        while (y > 0 && _k_.empty(kseg.trim(this.state.s.lines[y])))
        {
            y -= 1
        }
        if (_k_.empty(kseg.trim(this.state.s.lines[y])) && y < this.state.s.lines.length - 1)
        {
            y += 1
        }
        return y
    }

    choices.prototype["pageDownRow"] = function ()
    {
        var y

        y = this.state.mainCursor()[1] + this.cells.rows - 1
        y = _k_.min(y,this.state.s.lines.length - 1)
        while (y < this.state.s.lines.length - 1 && _k_.empty(kseg.trim(this.state.s.lines[y])))
        {
            y += 1
        }
        if (_k_.empty(kseg.trim(this.state.s.lines[y])) && y > 0)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY2hvaWNlcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L2Nob2ljZXMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBUztJQUFLO0lBQUs7SUFBTTtJQUFLOztPQUNyQixZQUFaO09BQWtCLFlBQWxCOztPQUNZLFdBQVA7O09BQ08sYUFBWjs7O0FBQ1QsV0FBRDs7d0JBQVM7YUFlTCxTQUFJLFFBQVEsTUFBSzs7UUFBZDtRQUFROzs7Ozs7Ozs7Ozs7Ozs7O2dEQUVELEtBQUMsT0FBTyxLQUFDLEtBQUs7UUFFcEIsS0FBQyxTQUFTLEtBQVEsTUFBTSxPQUFPO1FBQy9CLEtBQUMsU0FBUyxRQUFRLE1BQU07UUFFeEIsS0FBQyxjQUFvQjtRQUNyQixLQUFDLG9CQUFvQjtRQUNyQixLQUFDLG1CQUFvQjtRQUNyQixLQUFDLGFBQW9CO1FBQ3JCLEtBQUMsa0JBQW9CO1FBRXJCLEtBQUM7UUFDRCxLQUFDLFVBQWEsS0FBQztRQUNmLEtBQUMsYUFBYTs7O3VCQUVsQix1QkFBVSxLQUFJOzs2Q0FFSixJQUFJOztZQUVQLFFBQU87O1lBQ04sS0FBQyxTQUFpQixRQUFRLEtBQUMsTUFBTTtjQUNqQyxLQUFDLGlCQUFELEtBQUMsT0FBUSxTQUFTLEtBQVEsS0FBQyxNQUFNO29CQUNqQyxLQUFDLGlCQUFELEtBQUMsT0FBUSxTQUFTLEtBQVEsS0FBQyxNQUFNOzs7O3VCQUV6QyxzQkFBUzs7Z0JBQVEsS0FBQyxPQUFnQixVQUFSLFFBQWMsS0FBSyxLQUFDLE9BQU8sS0FBSyxJQUFJOzs7dUJBRTlELHlCQUFZOztnQkFBTyxLQUFDLFFBQVEsZUFBVCxLQUFDLFFBQVEsS0FBTTs7O3VCQUVsQzs7ZUFBYSxLQUFDLE1BQU0sT0FBTyxTQUFTLEtBQUM7Ozt1QkFFckM7O2VBQVUsS0FBQzs7O3VCQUVYOztRQUVJLEtBQUM7UUFDRCxLQUFDLFVBQVUsS0FBQztlQUNaLEtBQUMsTUFBTTs7O3VCQUVYLGtCQUFNLE9BQU87O1FBQVI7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
