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
    
        var lines, _65_15_

        this.items = ((_65_15_=this.items) != null ? _65_15_ : [])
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
        var fg, li, sel, x, xs, y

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
        li = sel[1]
        y = li - this.state.s.view[1]
        if (y >= this.cells.rows)
        {
            return
        }
        xs = _k_.max(sel[0],kseg.headCount(this.state.s.lines[li],' '))
        if (xs === 0)
        {
            xs += this.frontRoundOffset
        }
        this.cells.set_ch_fg(xs - 1 - this.state.s.view[0],y,'',fg)
        for (x = xs; x < sel[2]; x++)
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
            ;[col,row] = this.eventPos(event)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY2hvaWNlcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L2Nob2ljZXMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBUztJQUFLO0lBQUs7SUFBTTtJQUFLOztPQUNyQixZQUFaO09BQWtCLFlBQWxCOztPQUNZLFdBQVA7O09BQ08sYUFBWjs7O0FBQ1QsV0FBRDs7d0JBQVM7YUFpQkwsU0FBSSxRQUFRLE1BQUs7O1FBQWQ7UUFBUTs7Ozs7Ozs7Ozs7Ozs7OztnREFFRCxLQUFDLE9BQU8sS0FBQyxLQUFLO1FBRXBCLEtBQUMsU0FBUyxLQUFRLE1BQU0sT0FBTztRQUMvQixLQUFDLFNBQVMsUUFBUSxNQUFNO1FBRXhCLEtBQUMsY0FBYztRQUNmLEtBQUMsb0JBQW9CO1FBQ3JCLEtBQUMsbUJBQW1CO1FBQ3BCLEtBQUMsYUFBYTtRQUNkLEtBQUMsa0JBQWtCO1FBRW5CLEtBQUM7UUFDRCxLQUFDLFVBQVUsS0FBQztRQUNaLEtBQUMsYUFBYTs7O3VCQUVsQix1QkFBVSxLQUFJOzs2Q0FFSixJQUFJOztZQUVQLFFBQU87O1lBQ04sS0FBQyxTQUFpQixRQUFRLEtBQUMsTUFBTTtjQUNqQyxLQUFDLGlCQUFELEtBQUMsT0FBUSxTQUFTLEtBQVEsS0FBQyxNQUFNO29CQUNqQyxLQUFDLGlCQUFELEtBQUMsT0FBUSxTQUFTLEtBQVEsS0FBQyxNQUFNOzs7O3VCQUV6QyxzQkFBUzs7Z0JBQVEsS0FBQyxPQUFnQixVQUFSLFFBQWMsS0FBSyxLQUFDLE9BQU8sS0FBSyxJQUFJOzs7dUJBRTlELHlCQUFZOztnQkFBTyxLQUFDLFFBQVEsZUFBVCxLQUFDLFFBQVEsS0FBTTs7O3VCQUVsQzs7ZUFBYSxLQUFDLE1BQU0sT0FBTyxTQUFTLEtBQUM7Ozt1QkFFckM7O2VBQVUsS0FBQzs7O3VCQUVYOztRQUVJLEtBQUM7UUFDRCxLQUFDLFVBQVUsS0FBQztlQUNaLEtBQUMsTUFBTTs7O3VCQUVYLGtCQUFNLE9BQU87O1FBQVI7UUFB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
//# sourceURL=../../../../kode/ked/view/menu/choices.kode
