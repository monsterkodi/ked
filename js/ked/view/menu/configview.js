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
        this["dropPointer"] = this["dropPointer"].bind(this)
        this["showPointer"] = this["showPointer"].bind(this)
        this["pointerAt"] = this["pointerAt"].bind(this)
        this["dragField"] = this["dragField"].bind(this)
        this["draggedField"] = this["draggedField"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["hoverRow"] = this["hoverRow"].bind(this)
        this["onNameKey"] = this["onNameKey"].bind(this)
        this["renameEntry"] = this["renameEntry"].bind(this)
        this["startRename"] = this["startRename"].bind(this)
        this["clearName"] = this["clearName"].bind(this)
        this["removeEntry"] = this["removeEntry"].bind(this)
        this["addEntry"] = this["addEntry"].bind(this)
        this["clickReset"] = this["clickReset"].bind(this)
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
        this["onFilterChange"] = this["onFilterChange"].bind(this)
        this["keepChanged"] = this["keepChanged"].bind(this)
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
        this.filter.enableMouse()
        this.filter.hide()
        this.filter.on('action',(function (what)
        {
            if (what === 'change')
            {
                return this.onFilterChange()
            }
        }).bind(this))
        this.added = []
        this.head = new confighead(this.screen)
        this.head.on('folds',this.foldAll)
        this.head.on('changed',this.keepChanged)
        this.head.defaults.on('press',this.keepChanged)
        this.kept = {}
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

        order = ['section','label','value','reset','info']
        least = {info:8,section:6,label:4,reset:1}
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
        var list = ['info','section','label','reset']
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
        var data, focus, rows, section, shape, _124_28_, _129_27_, _148_41_

        data = ((_124_28_=config.data) != null ? _124_28_ : {})
        shape = configview.shape(data)
        if (this.shapeBuilt === shape)
        {
            return
        }
        this.shapeBuilt = shape
        focus = ((_129_27_=this.focusRow()) != null ? _129_27_.name : undefined)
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
        })),value:configview.VALUE,reset:1,info:Math.max(...rows.map(function (r)
        {
            return r.info.length
        }))}
        this.arrange()
        if (focus)
        {
            return ((_148_41_=rows.find(function (r)
            {
                return r.name === focus
            })) != null ? _148_41_.grabFocus() : undefined)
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
            section.foldRow.fold(closed)
        }
        return this.top = 0
    }

    configview.prototype["keepChanged"] = function ()
    {
        this.kept = {}
        return this.top = 0
    }

    configview.prototype["onFilterChange"] = function ()
    {
        this.added = []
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
                if (row.hasFocus())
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
        this.dropPointer()
        this.pressed = false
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
        var _227_35_

        return ((_227_35_=this.focusRow()) != null ? _227_35_.owns(popup) : undefined) === true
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
        var kept, section, visible, words

        this.head.columns = this.columns
        words = this.filterWords()
        kept = (this.head.onlyChanged() ? this.kept : null)
        this.total = 0
        visible = 0
        var list = _k_.list(this.parts())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            section = list[_a_]
            section.filter(words,kept,this.added)
            section.top = this.total
            this.total += section.measure()
            if (section.size)
            {
                section.odd = visible % 2 === 1
                visible += 1
            }
        }
        if (_k_.empty(words) && !kept)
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
                row.dropUnchangedName()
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
        row.grabFocus()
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
                return r.isInView()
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
        if (row && !row.isInView())
        {
            this.reveal = row
            this.arrange()
        }
        if ((row != null ? row.isNaming() : undefined))
        {
            return this.onNameKey(row,key,event)
        }
        if (event.combo === 'f2' && (row != null ? row.canRename() : undefined))
        {
            return this.startRename(row)
        }
        if (row)
        {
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
            row.onKey(key,event)
            return true
        }
        if ((row != null ? row.onKey(key,event) : undefined))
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
        if (row.type !== 'fold')
        {
            row.reset()
        }
        return true
    }

    configview.prototype["clickReset"] = function (row)
    {
        this.focusField(row)
        row.reset()
        return true
    }

    configview.prototype["addEntry"] = function (row)
    {
        var path

        this.added.push(row.path.concat([row.current().trim()]).join('.'))
        path = row.addEntry()
        this.arrange()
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
        var row

        row = this.focusRow()
        if ((row != null ? row.isNaming() : undefined))
        {
            this.focusField(row)
            row.endRename()
            return true
        }
        if ((row != null ? row.type : undefined) !== 'add' || row.isBlank())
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
        switch (event.combo)
        {
            case 'return':
                return this.renameEntry(row)

            case 'up':
                return this.moveFocus(-1)

            case 'down':
                return this.moveFocus(1)

        }

        row.onKey(key,event)
        return true
    }

    configview.prototype["hoverRow"] = function ()
    {
        var changed, row, section

        changed = false
        var list = _k_.list(this.sections)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            section = list[_a_]
            var list1 = _k_.list(section.rows)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                row = list1[_b_]
                if (row.onHover(this.mouseCell))
                {
                    changed = true
                }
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
            this.mouseItems = this.mouseItems.concat(section.rows)
        }
        this.pressed = _k_.in(event.type,['press','drag'])
        if (_k_.in(event.type,['drag','release']) && this.draggedField())
        {
            return this.dragField(event)
        }
        ret = configview.__super__.onMouse.call(this,event)
        this.showPointer()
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

    configview.prototype["draggedField"] = function ()
    {
        var fields, row, section

        fields = [this.filter,this.scroll]
        var list = _k_.list(this.sections)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            section = list[_a_]
            var list1 = _k_.list(section.rows)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                row = list1[_b_]
                fields.push(row.field,row.namer)
            }
        }
        return fields.find(function (f)
        {
            return (f != null ? f.dragStart : undefined) || (f != null ? f.doDrag : undefined)
        })
    }

    configview.prototype["dragField"] = function (event)
    {
        this.draggedField().onMouse(event)
        this.showPointer()
        return {redraw:true}
    }

    configview.prototype["pointerAt"] = function (cell)
    {
        var event, inside, section, _558_40_, _558_58_

        event = {cell:cell}
        inside = function (v)
        {
            return !v.collapsed() && v.cells.isInsideEvent(event)
        }
        if (!inside(this))
        {
            return null
        }
        if (this.filter.visible() && inside(this.filter))
        {
            return 'text'
        }
        if (this.scroll.isActive() && inside(this.scroll))
        {
            return this.scroll.pointerType
        }
        if (this.head.rows.some(function (r)
            {
                return inside(r.field)
            }))
        {
            return 'pointer'
        }
        section = this.sections.find(inside)
        if (!section)
        {
            return 'default'
        }
        if (section.isTitleEvent(event))
        {
            return 'ns-resize'
        }
        return ((_558_58_=((_558_40_=section.shownRows().find(inside)) != null ? _558_40_.pointerAt(cell) : undefined)) != null ? _558_58_ : 'default')
    }

    configview.prototype["showPointer"] = function ()
    {
        var style

        if (this.pressed || !this.mouseCell || view.currentPopup !== this)
        {
            return
        }
        style = this.pointerAt(this.mouseCell)
        if (!style)
        {
            return this.dropPointer()
        }
        this.pointer = style
        return post.emit('pointer',style)
    }

    configview.prototype["dropPointer"] = function ()
    {
        var text

        if (!this.pointer)
        {
            return
        }
        this.pointer = null
        text = this.mouseCell && this.editor.cells.isInsideEvent({cell:this.mouseCell})
        return post.emit('pointer',((text ? 'text' : 'default')))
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
            if (row.isResetCell(cell))
            {
                return this.clickReset(row)
            }
            if (row.canRename() && row.columnAt(cell) === 'label')
            {
                return this.startRename(row)
            }
            column = row.columnAt(cell)
            if (_k_.in(column,['label','info']) || column === 'value' && row.inset)
            {
                this.focusField(row)
                row.activate()
                return true
            }
        }
        return false
    }

    configview.prototype["onWheel"] = function (event)
    {
        var now, row, steps, _599_53_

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
        if ((row != null ? row.takesWheel(event) : undefined) && now - (((_599_53_=this.scrolled) != null ? _599_53_ : -Infinity)) > configview.QUIET)
        {
            row.onWheel(event)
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
        this.scroll.draw()
        return this.showPointer()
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlndmlldy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L2NvbmZpZ3ZpZXcua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBUzs7T0FDQSxZQUFaOztPQUNZLGFBQVg7T0FBa0IsbUJBQWxCOztPQUNXLFdBQWY7T0FBb0IsWUFBcEI7T0FBMEIsYUFBMUI7O09BQ2UsZ0JBQUE7T0FBVSxvQkFBQTtPQUFjLGlCQUFBOzs7QUFFN0MsY0FBRDs7MkJBQVk7SUFTUixZQUFDLFFBQU87SUFDUixZQUFDLFFBQU87SUFDUixZQUFDLFVBQU87SUFDUixZQUFDLFVBQU87YUFFUixZQUFJLFFBQVE7O1FBQVQ7UUFBUTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O21EQUVELEtBQUMsT0FBTztRQUVkLEtBQUMsWUFBWTtRQUNiLEtBQUMsVUFBWTtRQUNiLEtBQUM7UUFDRCxLQUFDO1FBQ0QsS0FBQyxNQUFZO1FBQ2IsS0FBQyxRQUFZO1FBQ2IsS0FBQyxPQUFZO1FBRWIsS0FBQyxTQUFTLEtBQWMsTUFBTSxPQUFPO1FBQ3JDLEtBQUMsU0FBUyxjQUFjLE1BQU0sT0FBTyxPQUFPO1FBQzVDLEtBQUMsU0FBUyxhQUFjLE1BQU0sT0FBTyxPQUFPO1FBRTVDLEtBQUMsYUFBYSxNQUFNLEtBQUMsT0FBTztRQUM1QixLQUFDLE9BQU8sU0FBUyxVQUFVLE1BQU0sT0FBTyxPQUFPO1FBQy9DLEtBQUMsT0FBTztRQUNSLEtBQUMsT0FBTztRQUNSLEtBQUMsT0FBTyxHQUFHLG9CQUFVOztnQkFBOEIsU0FBUTs7dUJBQTdCLEtBQUM7OztRQUMvQixLQUFDO1FBRUQsS0FBQyxXQUFXLFdBQVcsS0FBQztRQUN4QixLQUFDLEtBQUssR0FBRyxRQUFVLEtBQUM7UUFDcEIsS0FBQyxLQUFLLEdBQUcsVUFBVSxLQUFDO1FBQ3BCLEtBQUMsS0FBSyxTQUFTLEdBQUcsUUFBUSxLQUFDO1FBQzNCLEtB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
