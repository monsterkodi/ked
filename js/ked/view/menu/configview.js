var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var configview

import kxk from "../../../kxk.js"
let post = kxk.post

import theme from "../../theme/theme.js"

import config from "../../util/config.js"

import view from "../base/view.js"
import input from "../base/input.js"
import scroll from "../base/scroll.js"

import configrow from "./configrow.js"
import configsection from "./configsection.js"

import schema from './config.json' with { type : "json" }

configview = (function ()
{
    _k_.extend(configview, view)
    configview["PAD"] = 1
    configview["GAP"] = 2
    configview["VALUE"] = 28
    configview["QUIET"] = 250
    function configview (screen, editor)
    {
        this.screen = screen
        this.editor = editor
    
        var rows

        this["drawFrame"] = this["drawFrame"].bind(this)
        this["draw"] = this["draw"].bind(this)
        this["onWheel"] = this["onWheel"].bind(this)
        this["clickRow"] = this["clickRow"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["hoverRow"] = this["hoverRow"].bind(this)
        this["clearName"] = this["clearName"].bind(this)
        this["removeEntry"] = this["removeEntry"].bind(this)
        this["addEntry"] = this["addEntry"].bind(this)
        this["resetRow"] = this["resetRow"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["claimsKey"] = this["claimsKey"].bind(this)
        this["startFilter"] = this["startFilter"].bind(this)
        this["hideFilter"] = this["hideFilter"].bind(this)
        this["showFilter"] = this["showFilter"].bind(this)
        this["pageRows"] = this["pageRows"].bind(this)
        this["moveFocus"] = this["moveFocus"].bind(this)
        this["focusField"] = this["focusField"].bind(this)
        this["revealRow"] = this["revealRow"].bind(this)
        this["arrange"] = this["arrange"].bind(this)
        this["measure"] = this["measure"].bind(this)
        this["scrollTo"] = this["scrollTo"].bind(this)
        this["onMouseEnter"] = this["onMouseEnter"].bind(this)
        this["hasFocus"] = this["hasFocus"].bind(this)
        this["keepsOpen"] = this["keepsOpen"].bind(this)
        this["toggle"] = this["toggle"].bind(this)
        this["close"] = this["close"].bind(this)
        this["hide"] = this["hide"].bind(this)
        this["show"] = this["show"].bind(this)
        this["focusRow"] = this["focusRow"].bind(this)
        this["shownRows"] = this["shownRows"].bind(this)
        this["filterWords"] = this["filterWords"].bind(this)
        this["onConfigLoaded"] = this["onConfigLoaded"].bind(this)
        this["build"] = this["build"].bind(this)
        configview.__super__.constructor.call(this,this.screen,'config')
        this.isVisible = false
        this.isPopup = true
        this.sections = []
        this.folds = {}
        this.top = 0
        this.total = 0
        this.rows = 0
        this.setColor('bg',theme.config.bg)
        this.setColor('frame_focus',theme.config.filter.focus)
        this.setColor('frame_blur',theme.config.filter.blur)
        this.filter = new input(this.screen,'config.filter')
        this.filter.setColor('bg_blur',theme.config.filter.blur)
        this.filter.hide()
        this.filter.on('action',(function (what)
        {
            if (what === 'change')
            {
                return this.top = 0
            }
        }).bind(this))
        rows = {}
        rows.owner = (function ()
        {
            return 'config'
        }).bind(this)
        rows.totalRows = (function ()
        {
            return this.total
        }).bind(this)
        rows.viewTopRow = (function ()
        {
            return this.top
        }).bind(this)
        rows.setScrollTop = (function (row)
        {
            return this.scrollTo(row)
        }).bind(this)
        this.scroll = new scroll(this.screen,rows)
        this.scroll.setColor('bg',theme.config.bg)
        this.scroll.setColor('knob',theme.config.knob)
        this.setFocusable()
        post.on('config.loaded',this.onConfigLoaded)
    }

    configview["layoutColumns"] = function (want, avail)
    {
        var columns, key, least, order, over, used, width, x

        order = ['section','label','value','info']
        least = {info:8,section:6,label:4}
        width = Object.assign({},want)
        used = function ()
        {
            var open

            open = order.filter(function (k)
            {
                return width[k]
            })
            return open.reduce((function (sum, k)
            {
                return sum + width[k]
            }),2 * configview.PAD) + configview.GAP * _k_.max(0,open.length - 1)
        }
        var list = ['info','section','label']
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            key = list[_a_]
            over = used() - avail
            if (over <= 0)
            {
                break
            }
            width[key] = _k_.max(0,width[key] - over)
            if (width[key] < least[key])
            {
                width[key] = 0
            }
        }
        if (used() > avail)
        {
            width.value = _k_.max(0,_k_.min(width.value,avail - 2 * configview.PAD))
        }
        columns = {}
        x = configview.PAD
        var list1 = _k_.list(order)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            key = list1[_b_]
            columns[key] = {x:x,w:width[key]}
            if (width[key])
            {
                x += width[key] + configview.GAP
            }
        }
        columns.width = used()
        return columns
    }

    configview["sectionKeys"] = function (data)
    {
        return Object.keys(schema).concat(Object.keys(data).filter(function (k)
        {
            return !(schema[k] != null)
        }))
    }

    configview["signature"] = function (value, depth = 0)
    {
        var keys

        if (!(_k_.isObj(value)))
        {
            return configrow.guess(value)
        }
        keys = Object.keys(value)
        return keys.map(function (k)
        {
            return `${k}:${configview.signature(value[k],depth + 1)}`
        }).join(' ')
    }

    configview["shape"] = function (data)
    {
        var key, name, shown, spec, val

        shown = {}
        for (key in data)
        {
            val = data[key]
            shown[key] = val
            if (!(_k_.isObj(val)) || !(_k_.isObj(schema[key])))
            {
                continue
            }
            shown[key] = Object.assign({},val)
            for (name in schema[key])
            {
                spec = schema[key][name]
                if (spec.type !== 'map')
                {
                    delete shown[key][name]
                }
            }
        }
        return configview.signature(shown)
    }

    configview.prototype["build"] = function ()
    {
        var data, focus, rows, section, shape, _115_28_, _120_27_, _138_47_

        data = ((_115_28_=config.data) != null ? _115_28_ : {})
        shape = configview.shape(data)
        if (this.shapeBuilt === shape)
        {
            return
        }
        this.shapeBuilt = shape
        focus = ((_120_27_=this.focusRow()) != null ? _120_27_.field.name : undefined)
        var list = _k_.list(this.sections)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            section = list[_a_]
            section.del()
        }
        this.sections = configview.sectionKeys(data).map((function (key)
        {
            return new configsection(this.screen,key,schema[key],data[key],this.folds)
        }).bind(this))
        rows = []
        var list1 = _k_.list(this.sections)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            section = list1[_b_]
            rows = rows.concat(section.rows)
        }
        this.want = {section:Math.max(...this.sections.map(function (s)
        {
            return s.titleWidth()
        })),label:Math.max(...rows.map(function (r)
        {
            return r.label.length
        })),value:configview.VALUE,info:Math.max(...rows.map(function (r)
        {
            return r.info.length
        }))}
        this.arrange()
        if (focus)
        {
            return ((_138_47_=rows.find(function (r)
            {
                return r.field.name === focus
            })) != null ? _138_47_.field.grabFocus() : undefined)
        }
    }

    configview.prototype["onConfigLoaded"] = function ()
    {
        var section

        if (this.hidden())
        {
            return
        }
        this.build()
        var list = _k_.list(this.sections)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            section = list[_a_]
            section.sync()
        }
    }

    configview.prototype["filterWords"] = function ()
    {
        return configrow.split(this.filter.current().toLowerCase())
    }

    configview.prototype["shownRows"] = function ()
    {
        var rows, section

        rows = []
        var list = _k_.list(this.sections)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            section = list[_a_]
            rows = rows.concat(section.shownRows())
        }
        return rows
    }

    configview.prototype["focusRow"] = function ()
    {
        var row, section

        var list = _k_.list(this.sections)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            section = list[_a_]
            var list1 = _k_.list(section.rows)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                row = list1[_b_]
                if (row.field.hasFocus() || (typeof row.field.isOpen === "function" ? row.field.isOpen() : undefined))
                {
                    return row
                }
            }
        }
        return null
    }

    configview.prototype["show"] = function ()
    {
        var section

        this.build()
        var list = _k_.list(this.sections)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            section = list[_a_]
            section.sync()
        }
        configview.__super__.show.call(this)
        this.grabFocus()
        return {redraw:true}
    }

    configview.prototype["hide"] = function ()
    {
        var section

        if (this.hidden())
        {
            return
        }
        if ((view.currentPopup != null ? view.currentPopup.underPopup : undefined) === this)
        {
            view.currentPopup.hide()
        }
        config.flush()
        this.filter.set('')
        this.filter.hide()
        var list = _k_.list(this.sections)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            section = list[_a_]
            section.clear()
        }
        this.mouseCell = null
        return configview.__super__.hide.call(this)
    }

    configview.prototype["close"] = function ()
    {
        this.hide()
        this.returnFocus()
        return {redraw:true}
    }

    configview.prototype["toggle"] = function ()
    {
        if (this.visible())
        {
            return this.close()
        }
        else
        {
            return this.show()
        }
    }

    configview.prototype["keepsOpen"] = function (popup)
    {
        var _193_76_

        return ((popup.opt != null ? popup.opt.owner : undefined) != null) && popup.opt.owner === ((_193_76_=this.focusRow()) != null ? _193_76_.field : undefined)
    }

    configview.prototype["hasFocus"] = function ()
    {
        return this.focused || this.filter.hasFocus() || (this.focusRow() != null)
    }

    configview.prototype["onMouseEnter"] = function (event)
    {}

    configview.prototype["scrollTo"] = function (row)
    {
        return this.top = _k_.clamp(0,_k_.max(0,this.total - this.rows),row)
    }

    configview.prototype["measure"] = function ()
    {
        var section, visible, words

        words = this.filterWords()
        this.total = 0
        visible = 0
        var list = _k_.list(this.sections)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            section = list[_a_]
            section.filter(words)
            section.top = this.total
            this.total += section.measure(this.columns.value.w)
            if (section.size)
            {
                section.odd = visible % 2 === 1
                visible += 1
            }
        }
        if (_k_.empty(words))
        {
            return this.full = this.total
        }
    }

    configview.prototype["arrange"] = function ()
    {
        var fh, g, h, section, top, w, x, y

        if (!this.want)
        {
            return
        }
        if (this.filter.visible() && !this.filter.hasFocus() && _k_.empty(this.filter.current()))
        {
            this.filter.hide()
        }
        g = (this.editor.gutter.visible() ? this.editor.gutter.cells.cols : 0)
        w = this.editor.cells.cols + g + 1
        this.columns = configview.layoutColumns(this.want,_k_.max(0,w - 3))
        this.measure()
        h = _k_.clamp(3,_k_.max(3,this.screen.rows),this.full + 2)
        x = this.editor.cells.x - g - 1
        y = 0
        fh = (this.filter.visible() ? 2 : 0)
        this.cells.layout(x,y,w,h)
        this.filter.layout(x + 2,y + 1,_k_.max(0,w - 4),((fh ? 1 : 0)))
        this.rows = _k_.max(0,h - 2 - fh)
        if (this.reveal)
        {
            this.revealRow(this.reveal)
            this.reveal = null
        }
        this.scrollTo(this.top)
        top = y + 1 + fh
        var list = _k_.list(this.sections)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            section = list[_a_]
            section.place(x + 1,top + section.top - this.top,_k_.max(0,w - 3),top,top + this.rows,this.columns)
        }
        this.hoverRow()
        return this.scroll.layout(x + w - 2,top,1,this.rows)
    }

    configview.prototype["revealRow"] = function (row)
    {
        var bottom, section, top

        section = this.sections.find(function (s)
        {
            return _k_.in(row,s.rows)
        })
        if (!section || !row.shown)
        {
            return
        }
        top = section.top + row.top
        if (row === section.shownRows()[0])
        {
            top = section.top
        }
        bottom = section.top + row.top + row.size
        if (bottom > this.top + this.rows)
        {
            this.top = bottom - this.rows
        }
        if (top < this.top)
        {
            return this.top = top
        }
    }

    configview.prototype["focusField"] = function (row)
    {
        if (!row)
        {
            return true
        }
        this.arrange()
        this.reveal = row
        this.arrange()
        row.field.grabFocus()
        return true
    }

    configview.prototype["moveFocus"] = function (delta)
    {
        var index, inView, row, rows

        this.arrange()
        rows = this.shownRows()
        if (_k_.empty(rows))
        {
            return true
        }
        row = this.focusRow()
        index = rows.indexOf(row)
        if (index < 0 && Number.isFinite(delta))
        {
            inView = rows.findIndex(function (r)
            {
                return !r.field.collapsed()
            })
            return this.focusField(rows[_k_.max(0,inView)])
        }
        if (delta === -1 && index === 0 && this.filter.visible())
        {
            return this.showFilter()
        }
        return this.focusField(rows[_k_.clamp(0,rows.length - 1,index + delta)])
    }

    configview.prototype["pageRows"] = function ()
    {
        return _k_.max(1,parseInt((this.rows - 1) / (1 + configsection.SPACE)))
    }

    configview.prototype["showFilter"] = function ()
    {
        this.filter.show()
        this.filter.grabFocus()
        return true
    }

    configview.prototype["hideFilter"] = function ()
    {
        var row

        row = this.focusRow()
        this.filter.set('')
        this.filter.hide()
        row ? this.focusField(row) : this.grabFocus()
        return true
    }

    configview.prototype["startFilter"] = function (key, event)
    {
        this.showFilter()
        this.filter.onKey(key,event)
        return true
    }

    configview.prototype["claimsKey"] = function (key)
    {
        return _k_.in(key,['cmd+f','ctrl+f']) && this.hasFocus()
    }

    configview.prototype["onKey"] = function (key, event)
    {
        var char, row, text

        if (this.hidden() || !this.hasFocus())
        {
            return false
        }
        if (event.combo === ' ')
        {
            event = Object.assign({},event,{combo:'space'})
        }
        switch (event.combo)
        {
            case 'esc':
                return (this.clearName() || this.filter.visible() ? this.hideFilter() : this.close())

            case 'cmd+f':
            case 'ctrl+f':
                return this.showFilter()

            case 'shift+tab':
                return this.moveFocus(-1)

            case 'tab':
                return this.moveFocus(1)

        }

        if (this.filter.hasFocus())
        {
            if (_k_.in(event.combo,['down','return']))
            {
                return this.moveFocus(1)
            }
            this.filter.onKey(key,event)
            return true
        }
        row = this.focusRow()
        text = (row != null ? row.isText() : undefined)
        if (row)
        {
            if (row.field.collapsed())
            {
                this.reveal = row
                this.arrange()
            }
            if (event.combo === 'shift+backspace' || event.combo === 'backspace' && !text)
            {
                return this.resetRow(row)
            }
            if (event.combo === 'return' && row.type === 'add')
            {
                return this.addEntry(row)
            }
            if (row.type === 'words' && _k_.in(event.combo,['up','down']))
            {
                if (row.field.onKey(key,event))
                {
                    return true
                }
            }
        }
        switch (event.combo)
        {
            case 'up':
                return this.moveFocus(-1)

            case 'down':
                return this.moveFocus(1)

            case 'pageup':
                return this.moveFocus(-this.pageRows())

            case 'pagedown':
                return this.moveFocus(this.pageRows())

            case 'cmd+up':
                return this.moveFocus(-Infinity)

            case 'cmd+down':
                return this.moveFocus(Infinity)

        }

        char = event.char
        if (_k_.in(event.combo,['tab','return','space']))
        {
            char = null
        }
        if (text)
        {
            if (event.combo === 'return' && row.type !== 'words')
            {
                return this.moveFocus(1)
            }
            if (char && !row.wantsChar(char))
            {
                return this.startFilter(key,event)
            }
            row.field.onKey(key,event)
            return true
        }
        if ((row != null ? row.field.onKey(key,event) : undefined))
        {
            return true
        }
        if (char)
        {
            return this.startFilter(key,event)
        }
        return true
    }

    configview.prototype["resetRow"] = function (row)
    {
        if (row.isEntry())
        {
            return this.removeEntry(row)
        }
        row.reset()
        return true
    }

    configview.prototype["addEntry"] = function (row)
    {
        var path

        path = row.addEntry()
        if (path)
        {
            this.focusField(this.shownRows().find(function (r)
            {
                return r.isEntry() && _k_.eql(r.path, path)
            }))
        }
        return true
    }

    configview.prototype["removeEntry"] = function (row)
    {
        var index, rows

        index = this.shownRows().indexOf(row)
        row.remove()
        this.arrange()
        rows = this.shownRows()
        this.focusField(rows[_k_.min(index,rows.length - 1)])
        return true
    }

    configview.prototype["clearName"] = function ()
    {
        var row

        row = this.focusRow()
        if ((row != null ? row.type : undefined) !== 'add' || _k_.empty(row.field.current()))
        {
            return false
        }
        row.reset()
        return true
    }

    configview.prototype["hoverRow"] = function ()
    {
        var changed, cross, over, row, section

        changed = false
        var list = _k_.list(this.sections)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            section = list[_a_]
            var list1 = _k_.list(section.rows)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                row = list1[_b_]
                over = (this.mouseCell != null) && !row.collapsed() && (row.columnAt(this.mouseCell) != null)
                cross = over && row.isRemoveCell(this.mouseCell)
                if (over !== row.over || cross !== row.overRemove)
                {
                    changed = true
                }
                row.over = over
                row.overRemove = cross
                row.field.over = over
            }
        }
        return changed
    }

    configview.prototype["onMouse"] = function (event)
    {
        var ret, section

        if (this.hidden())
        {
            return
        }
        this.mouseCell = (event.handled ? null : event.cell)
        if (this.hoverRow())
        {
            this.redraw()
        }
        this.mouseItems = [this.filter,this.scroll].concat(this.sections)
        var list = _k_.list(this.sections)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            section = list[_a_]
            this.mouseItems = this.mouseItems.concat(section.fields())
        }
        ret = configview.__super__.onMouse.call(this,event)
        if ((ret != null ? ret.redraw : undefined))
        {
            return ret
        }
        if (event.type === 'press')
        {
            if (!this.cells.isInsideEvent(event))
            {
                this.close()
                return
            }
            if (event.button === 'left' && this.clickRow(event.cell))
            {
                return {redraw:true}
            }
            if (!this.hasFocus())
            {
                this.grabFocus()
            }
            return {redraw:true}
        }
        return this.cells.isInsideEvent(event)
    }

    configview.prototype["clickRow"] = function (cell)
    {
        var row

        var list = _k_.list(this.shownRows())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            row = list[_a_]
            if (row.collapsed())
            {
                continue
            }
            if (row.isRemoveCell(cell))
            {
                return this.removeEntry(row)
            }
            if (_k_.in(row.columnAt(cell),['label','info']))
            {
                this.focusField(row)
                switch (row.type)
                {
                    case 'bool':
                        row.field.change(!(row.field.current()))
                        break
                    case 'fold':
                        row.field.change(!(row.field.closed))
                        break
                }

                return true
            }
        }
        return false
    }

    configview.prototype["onWheel"] = function (event)
    {
        var now, row, steps, _470_89_

        if (this.hidden())
        {
            return
        }
        if (!this.cells.isInsideEvent(event))
        {
            return
        }
        now = performance.now()
        row = this.focusRow()
        if ((row != null ? row.takesWheel() : undefined) && row.field.cells.isInsideEvent(event) && now - (((_470_89_=this.scrolled) != null ? _470_89_ : -Infinity)) > configview.QUIET)
        {
            row.field.onWheel(event)
            return {redraw:true}
        }
        this.scrolled = now
        this.mouseCell = event.cell
        steps = config.get('mouse.wheelSteps',1)
        switch (event.dir)
        {
            case 'up':
                this.scrollTo(this.top - steps)
                break
            case 'down':
                this.scrollTo(this.top + steps)
                break
        }

        return {redraw:true}
    }

    configview.prototype["draw"] = function ()
    {
        var section

        if (this.hidden())
        {
            return
        }
        this.arrange()
        this.erase()
        this.drawFrame()
        var list = _k_.list(this.sections)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            section = list[_a_]
            section.draw()
        }
        return this.scroll.draw()
    }

    configview.prototype["drawFrame"] = function ()
    {
        var focus, inner, outer, sy

        sy = 0
        if (this.filter.visible())
        {
            focus = this.filter.hasFocus()
            outer = (focus ? this.color.frame_focus : this.color.frame_blur)
            inner = (focus ? this.filter.color.bg_focus : this.filter.color.bg_blur)
            this.cells.draw_rounded_border(0,0,-1,2,{fg:outer,flat:true})
            this.cells.draw_vertical_padding(1,1,outer,inner)
            this.cells.draw_vertical_padding(this.cells.cols - 2,1,inner,outer)
            this.filter.draw()
            sy = 2
        }
        this.cells.draw_rounded_border(0,sy,-1,-1,{fg:this.color.bg,zLayer:1001})
        if (this.rows)
        {
            return this.cells.fill_rect(1,sy + 1,-2,-2,' ',null,this.color.bg)
        }
    }

    return configview
})()

export default configview;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlndmlldy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L2NvbmZpZ3ZpZXcua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBUzs7T0FDQSxZQUFaOztPQUNZLGFBQVg7O09BQ1csV0FBZjtPQUFvQixZQUFwQjtPQUEwQixhQUExQjs7T0FDZSxnQkFBQTtPQUFVLG9CQUFBOztPQUV6QixPQUFPLEtBQUssZ0JBQWdCLEtBQUssRUFBRSxLQUFJLEVBQUUsT0FBTzs7QUFFdEQsY0FBRDs7MkJBQVk7SUFTUixZQUFDLFFBQU87SUFDUixZQUFDLFFBQU87SUFDUixZQUFDLFVBQU87SUFDUixZQUFDLFVBQU87YUFFUixZQUFJLFFBQVE7O1FBQVQ7UUFBUTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7bURBRUQsS0FBQyxPQUFPO1FBRWQsS0FBQyxZQUFZO1FBQ2IsS0FBQyxVQUFZO1FBQ2IsS0FBQztRQUNELEtBQUM7UUFDRCxLQUFDLE1BQVk7UUFDYixLQUFDLFFBQVk7UUFDYixLQUFDLE9BQVk7UUFFYixLQUFDLFNBQVMsS0FBYyxNQUFNLE9BQU87UUFDckMsS0FBQyxTQUFTLGNBQWMsTUFBTSxPQUFPLE9BQU87UUFDNUMsS0FBQyxTQUFTLGFBQWMsTUFBTSxPQUFPLE9BQU87UUFFNUMsS0FBQyxhQUFhLE1BQU0sS0FBQyxPQUFPO1FBQzVCLEtBQUMsT0FBTyxTQUFTLFVBQVUsTUFBTSxPQUFPLE9BQU87UUFDL0MsS0FBQyxPQUFPO1FBQ1IsS0FBQyxPQUFPLEdBQUcsb0JBQVU7O2dCQUFxQixTQUFROzt1QkFBcEIsS0FBQyxNQUFNOzs7UUFFckM7UUFDQSxLQUFLOzttQkFBa0I7O1FBQ3ZCLEtBQUs7O21CQUFrQixLQUFDOztRQUN4QixLQUFLOzttQkFBa0IsS0FBQzs7UUFDeEIsS0FBSywwQkFBZ0I7O21CQUFRLEtBQUMsU0FBUzs7UUFFdkMsS0FBQyxhQUFhLE9BQU8sS0FBQyxPQUFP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
