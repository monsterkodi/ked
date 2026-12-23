var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isArr: function (o) {return Array.isArray(o)}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var configview

import kxk from "../../../kxk.js"
let post = kxk.post

import theme from "../../theme/theme.js"

import config from "../../util/config.js"
import configschema from "../../util/configschema.js"

import view from "../base/view.js"
import input from "../base/input.js"
import scroll from "../base/scroll.js"

import configrow from "./configrow.js"
import configsection from "./configsection.js"
import confighead from "./confighead.js"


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
        this["onNameKey"] = this["onNameKey"].bind(this)
        this["renameEntry"] = this["renameEntry"].bind(this)
        this["startRename"] = this["startRename"].bind(this)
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
        this["foldAll"] = this["foldAll"].bind(this)
        this["parts"] = this["parts"].bind(this)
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
        this.head = new confighead(this.screen)
        this.head.on('folds',this.foldAll)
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
        return Object.keys(configschema).concat(Object.keys(data).filter(function (k)
        {
            return !(configschema[k] != null)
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
            if (!(_k_.isObj(val)) || !(_k_.isObj(configschema[key])))
            {
                continue
            }
            shown[key] = Object.assign({},val)
            for (name in configschema[key])
            {
                spec = configschema[key][name]
                if (spec.type === 'list' && _k_.isArr(val[name]))
                {
                    shown[key][name] = Object.assign({},val[name].map(function ()
                    {
                        return ''
                    }))
                }
                else if (spec.type !== 'map')
                {
                    delete shown[key][name]
                }
            }
        }
        return configview.signature(shown)
    }

    configview.prototype["build"] = function ()
    {
        var data, focus, rows, section, shape, _119_28_, _124_27_, _142_47_

        data = ((_119_28_=config.data) != null ? _119_28_ : {})
        shape = configview.shape(data)
        if (this.shapeBuilt === shape)
        {
            return
        }
        this.shapeBuilt = shape
        focus = ((_124_27_=this.focusRow()) != null ? _124_27_.field.name : undefined)
        var list = _k_.list(this.sections)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            section = list[_a_]
            section.del()
        }
        this.sections = configview.sectionKeys(data).map((function (key)
        {
            return new configsection(this.screen,key,configschema[key],data[key],this.folds)
        }).bind(this))
        rows = []
        var list1 = _k_.list(this.sections)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            section = list1[_b_]
            rows = rows.concat(section.rows)
        }
        this.want = {section:Math.max(...this.parts().map(function (s)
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
            return ((_142_47_=rows.find(function (r)
            {
                return r.field.name === focus
            })) != null ? _142_47_.field.grabFocus() : undefined)
        }
    }

    configview.prototype["onConfigLoaded"] = function ()
    {
        var section

        if (this.hidden())
        {
            return
        }
        this.head.onConfigLoaded()
        this.build()
        var list = _k_.list(this.sections)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            section = list[_a_]
            section.sync()
        }
    }

    configview.prototype["parts"] = function ()
    {
        return [this.head].concat(this.sections)
    }

    configview.prototype["foldAll"] = function (closed)
    {
        var section

        var list = _k_.list(this.sections)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            section = list[_a_]
            section.foldRow.field.change(closed)
        }
        return this.top = 0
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

        var list = _k_.list(this.parts())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            section = list[_a_]
            var list1 = _k_.list(section.rows)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                row = list1[_b_]
                if (row.field.hasFocus() || (typeof row.field.isOpen === "function" ? row.field.isOpen() : undefined) || (row.namer != null ? row.namer.hasFocus() : undefined))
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
        var row, section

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
            var list1 = _k_.list(section.rows)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                row = list1[_b_]
                row.endRename()
            }
            section.clear()
        }
        this.head.clear()
        this.head.forget()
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
        var _209_76_

        return ((popup.opt != null ? popup.opt.owner : undefined) != null) && popup.opt.owner === ((_209_76_=this.focusRow()) != null ? _209_76_.field : undefined)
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
        var list = _k_.list(this.parts())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            section = list[_a_]
            section.filter(words)
            section.top = this.total
            this.total += section.measure()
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
        var fh, g, h, row, section, top, w, x, y

        if (!this.want)
        {
            return
        }
        var list = _k_.list(this.sections)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            section = list[_a_]
            var list1 = _k_.list(section.rows)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                row = list1[_b_]
                if (row.namer && !row.namer.hasFocus() && row.namer.current() === row.entryName())
                {
                    row.endRename()
                }
            }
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
        var list2 = _k_.list(this.parts())
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            section = list2[_c_]
            section.place(x + 1,top + section.top - this.top,_k_.max(0,w - 3),top,top + this.rows,this.columns)
        }
        this.hoverRow()
        return this.scroll.layout(x + w - 2,top,1,this.rows)
    }

    configview.prototype["revealRow"] = function (row)
    {
        var bottom, section, top

        section = this.parts().find(function (s)
        {
            return _k_.in(row,s.rows)
        })
        if (!section || !row.shown)
        {
            return
        }
        top = section.top + row.top
        if (row === section.shownRows()[0] || section === this.head)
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
        var below, index, inView, row, rows

        this.arrange()
        below = this.shownRows()
        rows = this.head.shownRows().concat(below)
        if (_k_.empty(rows))
        {
            return true
        }
        row = this.focusRow()
        index = rows.indexOf(row)
        if (index < 0 && Number.isFinite(delta))
        {
            inView = below.findIndex(function (r)
            {
                return !r.field.collapsed()
            })
            return this.focusField(below[_k_.max(0,inView)])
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
        var char, row, text, _366_48_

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
        if ((row != null ? (_366_48_=row.namer) != null ? _366_48_.hasFocus() : undefined : undefined))
        {
            return this.onNameKey(row,key,event)
        }
        if (event.combo === 'f2' && (row != null ? row.canRename() : undefined))
        {
            return this.startRename(row)
        }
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
            if (event.combo === 'return')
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
                return (r.isEntry() || r.type === 'add') && _k_.eql(r.path, path)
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
        var row, _424_21_

        row = this.focusRow()
        if ((row != null ? (_424_21_=row.namer) != null ? _424_21_.hasFocus() : undefined : undefined))
        {
            this.focusField(row)
            row.endRename()
            return true
        }
        if ((row != null ? row.type : undefined) !== 'add' || _k_.empty(row.field.current()))
        {
            return false
        }
        row.reset()
        return true
    }

    configview.prototype["startRename"] = function (row)
    {
        row.startRename()
        this.reveal = row
        this.arrange()
        return true
    }

    configview.prototype["renameEntry"] = function (row)
    {
        var path

        path = row.rename()
        if (!path)
        {
            return true
        }
        this.focusField(this.shownRows().find(function (r)
        {
            return r.isEntry() && _k_.eql(r.path, path)
        }))
        row.endRename()
        return true
    }

    configview.prototype["onNameKey"] = function (row, key, event)
    {
        if (row.namer.collapsed())
        {
            this.reveal = row
            this.arrange()
        }
        switch (event.combo)
        {
            case 'return':
                return this.renameEntry(row)

            case 'up':
                return this.moveFocus(-1)

            case 'down':
                return this.moveFocus(1)

        }

        row.namer.onKey(key,event)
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
        var list = _k_.list(this.parts())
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
        var column, row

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
            if (row.canRename() && row.columnAt(cell) === 'label')
            {
                return this.startRename(row)
            }
            column = row.columnAt(cell)
            if (_k_.in(column,['label','info']) || column === 'value' && row.inset)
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
        var now, row, steps, _527_89_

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
        if ((row != null ? row.takesWheel() : undefined) && row.field.cells.isInsideEvent(event) && now - (((_527_89_=this.scrolled) != null ? _527_89_ : -Infinity)) > configview.QUIET)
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
        this.head.setFolds(this.sections)
        var list = _k_.list(this.parts())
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlndmlldy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L2NvbmZpZ3ZpZXcua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBUzs7T0FDQSxZQUFaOztPQUNZLGFBQVg7T0FBa0IsbUJBQWxCOztPQUNXLFdBQWY7T0FBb0IsWUFBcEI7T0FBMEIsYUFBMUI7O09BQ2UsZ0JBQUE7T0FBVSxvQkFBQTtPQUFjLGlCQUFBOzs7QUFFN0MsY0FBRDs7MkJBQVk7SUFTUixZQUFDLFFBQU87SUFDUixZQUFDLFFBQU87SUFDUixZQUFDLFVBQU87SUFDUixZQUFDLFVBQU87YUFFUixZQUFJLFFBQVE7O1FBQVQ7UUFBUTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OzttREFFRCxLQUFDLE9BQU87UUFFZCxLQUFDLFlBQVk7UUFDYixLQUFDLFVBQVk7UUFDYixLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUMsTUFBWTtRQUNiLEtBQUMsUUFBWTtRQUNiLEtBQUMsT0FBWTtRQUViLEtBQUMsU0FBUyxLQUFjLE1BQU0sT0FBTztRQUNyQyxLQUFDLFNBQVMsY0FBYyxNQUFNLE9BQU8sT0FBTztRQUM1QyxLQUFDLFNBQVMsYUFBYyxNQUFNLE9BQU8sT0FBTztRQUU1QyxLQUFDLGFBQWEsTUFBTSxLQUFDLE9BQU87UUFDNUIsS0FBQyxPQUFPLFNBQVMsVUFBVSxNQUFNLE9BQU8sT0FBTztRQUMvQyxLQUFDLE9BQU87UUFDUixLQUFDLE9BQU8sR0FBRyxvQkFBVTs7Z0JBQXFCLFNBQVE7O3VCQUFwQixLQUFDLE1BQU07OztRQUVyQyxLQUFDLFdBQVcsV0FBVyxLQUFDO1FBQ3hCLEtBQUMsS0FBSyxHQUFHLFFBQVEsS0FBQztRQUVsQjtRQUNBLEtBQUs7O21CQUFpQjs7UUFDdEIsS0FBSzs7bUJBQWtCLEtBQUM7O1FBQ3hCLEtBQUs7O21CQUFrQixLQUFDOztRQUN4QixLQUFLLDBCQUFnQjs7bUJBQVEsS0FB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
