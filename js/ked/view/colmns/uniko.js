var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}}

var uniko

import clip from "../../../kxk/clip.js"
import kseg from "../../../kxk/kseg.js"
import post from "../../../kxk/post.js"

import color from "../../theme/color.js"
import theme from "../../theme/theme.js"

import specs from "../../edit/specs.js"

import view from "../base/view.js"
import input from "../base/input.js"
import matrix from "../base/matrix.js"
import bubbles from "../base/bubbles.js"

import julia from '../../util/julia.json' with { type : "json" }

uniko = (function ()
{
    _k_.extend(uniko, view)
    function uniko (screen, editor, name)
    {
        this.screen = screen
        this.editor = editor
        this.name = name
    
        var char, comment

        this["drawInfo"] = this["drawInfo"].bind(this)
        this["infoBubbles"] = this["infoBubbles"].bind(this)
        this["draw"] = this["draw"].bind(this)
        this["layout"] = this["layout"].bind(this)
        this["onInputAction"] = this["onInputAction"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["copy"] = this["copy"].bind(this)
        this["submit"] = this["submit"].bind(this)
        this["hide"] = this["hide"].bind(this)
        this["show"] = this["show"].bind(this)
        this["incScale"] = this["incScale"].bind(this)
        this["focusMatrix"] = this["focusMatrix"].bind(this)
        this["focusInput"] = this["focusInput"].bind(this)
        this["filter"] = this["filter"].bind(this)
        uniko.__super__.constructor.call(this,this.screen,this.name)
        this.height = 28
        this.setColor('bg',theme.uniko.bg)
        this.setColor('hex',theme.uniko.hex)
        this.setColor('hex_fg',theme.uniko.hex_fg)
        this.setColor('name',theme.uniko.name)
        this.setColor('name_fg',theme.uniko.name_fg)
        this.input = new input(this.screen,`${this.name}_input`)
        this.matrix = new matrix(this.screen,`${this.name}_matrix`)
        this.info = new bubbles(this.screen,`${this.name}_info`)
        this.info.pointRight = true
        this.matrix.setColor('bg',theme.uniko.bg)
        this.matrix.setColor('fg',theme.uniko.fg)
        this.matrix.setColor('selection',theme.uniko.selection)
        this.matrix.setColor('selection_blur',theme.uniko.selection_blur)
        this.matrix.setColor('scroll',theme.scroll.knob)
        this.matrix.setColor('scroll_dot',theme.scroll.dot)
        this.input.drawUnfocusedCursors = false
        this.input.on('action',this.onInputAction)
        this.matrix.on('submit',this.submit)
        this.allItems = []
        this.charItem = {}
        for (char in julia)
        {
            comment = julia[char]
            this.allItems.push({char:char,search:_k_.trim(comment)})
            this.charItem[char] = this.allItems.slice(-1)[0]
        }
        this.matrix.setItems(this.allItems)
        this.mouseItems = [this.input,this.matrix]
        this.focusRing = [this.input,this.matrix]
        this.wheelItems = [this.matrix]
        this.focusUpDown = false
        this.isVisible = false
    }

    uniko["MAXCHARS"] = 0x10000
    uniko["parse"] = function (text)
    {
        var a, add, b, chars, code, i, m, next, op, pos, rgx, t, toks, _104_59_

        toks = []
        rgx = /\s+|[+-]|0x[0-9a-f]+|[0-9a-f]+|[^\x00-\x7f]/iuy
        pos = 0
        while (pos < text.length)
        {
            rgx.lastIndex = pos
            m = rgx.exec(text)
            if (!m)
            {
                return null
            }
            pos += m[0].length
            t = m[0]
            if (/^\s/.test(t))
            {
                continue
            }
            else if (_k_.in(t,['+','-']))
            {
                toks.push({op:t})
            }
            else if (t.codePointAt(0) > 0x7f)
            {
                toks.push({cp:t.codePointAt(0)})
            }
            else
            {
                toks.push({num:t})
            }
        }
        if (_k_.empty(toks))
        {
            return null
        }
        code = function (t)
        {
            if (((t != null ? t.cp : undefined) != null))
            {
                return t.cp
            }
            if (!((t != null ? t.num : undefined) != null))
            {
                return null
            }
            if (/^0x[0-9a-f]+$/i.test(t.num))
            {
                return parseInt(t.num.slice(2),16)
            }
            if (t.num.length >= 4 && /[0-9]/.test(t.num))
            {
                return parseInt(t.num,16)
            }
            return null
        }
        chars = new Set
        add = function (a, b)
        {
            var c

            for (c = a; c <= b; c++)
            {
                if (chars.size >= uniko.MAXCHARS || c > 0x10ffff)
                {
                    break
                }
                if (c < 0x20 || (0x7f <= c && c <= 0x9f) || (0xd800 <= c && c <= 0xdfff))
                {
                    continue
                }
                chars.add(String.fromCodePoint(c))
            }
        }
        i = 0
        while (i < toks.length)
        {
            a = code(toks[i])
            if (!(a != null))
            {
                return null
            }
            op = (toks[i + 1] != null ? toks[i + 1].op : undefined)
            next = toks[i + 2]
            if (op && !(next != null))
            {
                add(a,a)
                break
            }
            switch (op)
            {
                case '+':
                    if (!/^[0-9]+$/.test(((_104_59_=next.num) != null ? _104_59_ : '')))
                    {
                        return null
                    }
                    add(a,a + parseInt(next.num))
                    i += 3
                    break
                case '-':
                    b = code(next)
                    if (!(b != null))
                    {
                        return null
                    }
                    add(_k_.min(a,b),_k_.max(a,b))
                    i += 3
                    break
                default:
                    add(a,a)
                    i += 1
            }

        }
        return Array.from(chars)
    }

    uniko.prototype["filter"] = function (text)
    {
        var chars, matches, words

        if (chars = uniko.parse(text))
        {
            return this.matrix.setItems(chars.map((function (c)
            {
                var _121_61_

                return ((_121_61_=this.charItem[c]) != null ? _121_61_ : {char:c,search:''})
            }).bind(this)))
        }
        text = _k_.trim(text).toLowerCase()
        if (_k_.empty(text))
        {
            return this.matrix.setItems(this.allItems)
        }
        words = text.split(' ')
        matches = this.allItems.filter(function (item)
        {
            var word

            var list = _k_.list(words)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                word = list[_a_]
                if (!item.search.includes(word))
                {
                    return false
                }
            }
            return true
        })
        return this.matrix.setItems(matches)
    }

    uniko.prototype["focusInput"] = function ()
    {
        this.input.grabFocus()
        return true
    }

    uniko.prototype["focusMatrix"] = function ()
    {
        this.matrix.selectFirst()
        this.matrix.grabFocus()
        return true
    }

    uniko.prototype["incScale"] = function (delta)
    {
        this.matrix.incScale(delta)
        post.emit('redraw')
        return true
    }

    uniko.prototype["show"] = function ()
    {
        this.input.set('')
        this.filter('')
        uniko.__super__.show.call(this)
        this.matrix.selectFirst()
        this.matrix.grabFocus()
        return post.emit('redraw')
    }

    uniko.prototype["hide"] = function ()
    {
        if (this.hidden())
        {
            return
        }
        uniko.__super__.hide.call(this)
        this.input.state.deselect()
        post.emit('focus',this.editor.name)
        return post.emit('redraw')
    }

    uniko.prototype["submit"] = function ()
    {
        var char

        char = this.matrix.selectedText()
        if (_k_.empty(char))
        {
            return false
        }
        this.editor.state.insert(char)
        post.emit('redraw')
        return true
    }

    uniko.prototype["copy"] = function ()
    {
        var char

        char = this.matrix.selectedText()
        if (_k_.empty(char))
        {
            return false
        }
        clip.copy(char)
        return true
    }

    uniko.prototype["onKey"] = function (key, event)
    {
        var ret

        if (this.hidden())
        {
            return false
        }
        if (!this.hasFocus())
        {
            return false
        }
        if (ret = uniko.__super__.onKey.call(this,key,event))
        {
            return ret
        }
        switch (event.combo)
        {
            case 'esc':
                return this.hide()

            case 'cmd+up':
                return this.incScale(1)

            case 'cmd+down':
                return this.incScale(-1)

        }

        if (this.input.hasFocus())
        {
            switch (event.combo)
            {
                case 'down':
                    return this.focusMatrix()

                case 'tab':
                    return true

            }

            return this.input.onKey(key,event)
        }
        switch (event.combo)
        {
            case 'space':
                return this.submit()

            case 'return':
                return this.submit()

            case 'cmd+c':
                return this.copy()

            case 'ctrl+c':
                return this.copy()

            case 'up':
            case 'right':
            case 'down':
            case 'left':
                return this.matrix.moveSelection(event.combo)

        }

        if (!_k_.empty(event.char) && event.char.length === 1)
        {
            this.focusInput()
            if (event.char === '\t')
            {
                return true
            }
            return this.input.onKey(key,event)
        }
    }

    uniko.prototype["onInputAction"] = function (action, text)
    {
        switch (action)
        {
            case 'change':
                return this.filter(text)

            case 'cancel':
                return this.hide()

        }

    }

    uniko.prototype["layout"] = function (x, y, w, h)
    {
        uniko.__super__.layout.call(this,x,y,w,h)
    
        var mh

        this.input.layout(x + 1,y + 1,w - 2,1)
        mh = _k_.max(0,(h - 4))
        return this.matrix.layout(x + 1,y + 3,w - 2,mh)
    }

    uniko.prototype["draw"] = function ()
    {
        if (this.hidden() || this.collapsed())
        {
            return
        }
        this.cells.fill_rect(0,0,-1,-1,' ',null,this.color.bg)
        this.input.draw()
        this.drawInfo()
        this.matrix.draw()
        return uniko.__super__.draw.call(this)
    }

    uniko.prototype["infoBubbles"] = function (width)
    {
        var all, hex, item, names

        item = this.matrix.items[this.matrix.selectedIndex]
        if (_k_.empty((item != null ? item.char : undefined)))
        {
            return []
        }
        hex = Array.from(item.char).map(function (c)
        {
            return c.codePointAt(0).toString(16)
        }).join(' ')
        names = item.search.split(/\s+/).filter(function (n)
        {
            return !_k_.empty(n)
        }).map((function (name, i)
        {
            return {text:name,fg:this.color.name_fg,bg:color.darken(this.color.name,_k_.max(0.4,1 - 0.2 * i))}
        }).bind(this))
        all = names.concat([{text:hex,fg:this.color.hex_fg,bg:this.color.hex}])
        if (bubbles.width(all) <= width)
        {
            return all
        }
        while (names.length && bubbles.width(names) > width)
        {
            names.pop()
        }
        return names
    }

    uniko.prototype["drawInfo"] = function ()
    {
        var free, items, right, w

        right = this.cells.cols - 1
        free = right - 1 - kseg.width(this.input.current()) - 2
        items = this.infoBubbles(free)
        if (_k_.empty(items))
        {
            return
        }
        w = bubbles.width(items)
        this.info.layout(this.cells.x + right - w,this.cells.y + 1,w,1)
        this.info.setColor('empty',this.input.color.bg)
        this.info.set(items)
        return this.info.draw()
    }

    return uniko
})()

export default uniko;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidW5pa28uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvY29sbW5zL3VuaWtvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDbUIsV0FBTjtPQUFXLFdBQVg7T0FBZ0IsV0FBaEI7O09BQ00sWUFBVDtPQUFlLFlBQWY7O09BQ1MsWUFBVDs7T0FDUyxXQUFaO09BQWlCLFlBQWpCO09BQXVCLGFBQXZCO09BQThCLGNBQTlCOztPQUVBLE1BQU0sS0FBSyx3QkFBd0IsS0FBSyxFQUFFLEtBQUksRUFBRSxPQUFPOztBQUM3RCxTQUFEOztzQkFBTzthQUdILE9BQUksUUFBUSxRQUFROztRQUFqQjtRQUFRO1FBQVE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs4Q0FFVCxLQUFDLE9BQU8sS0FBQztRQUVmLEtBQUMsU0FBUztRQUVWLEtBQUMsU0FBUyxLQUFVLE1BQU0sTUFBTTtRQUNoQyxLQUFDLFNBQVMsTUFBVSxNQUFNLE1BQU07UUFDaEMsS0FBQyxTQUFTLFNBQVUsTUFBTSxNQUFNO1FBQ2hDLEtBQUMsU0FBUyxPQUFVLE1BQU0sTUFBTTtRQUNoQyxLQUFDLFNBQVMsVUFBVSxNQUFNLE1BQU07UUFFaEMsS0FBQyxZQUFhLE1BQVEsS0FBQyxVQUFVLEtBQUM7UUFDbEMsS0FBQyxhQUFhLE9BQVEsS0FBQyxVQUFVLEtBQUM7UUFDbEMsS0FBQyxXQUFhLFFBQVEsS0FBQyxVQUFVLEtBQUM7UUFFbEMsS0FBQyxLQUFLLGFBQWE7UUFFbkIsS0FBQyxPQUFPLFNBQVMsS0FBaUIsTUFBTSxNQUFNO1FBQzlDLEtBQUMsT0FBTyxTQUFTLEtBQWlCLE1BQU0sTUFBTTtRQUM5QyxLQUFDLE9BQU8sU0FBUyxZQUFpQixNQUFNLE1BQU07UUFDOUMsS0FBQyxPQUFPLFNBQVMsaUJBQWlCLE1BQU0sTUFBTTtRQUM5QyxLQUFDLE9BQU8sU0FBUyxTQUFpQixNQUFNLE9BQU87UUFDL0MsS0FBQyxPQUFPLFNBQVMsYUFBaUIsTUFBTSxPQUFPO1FBRS9DLEtBQUMsTUFBTSx1QkFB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
