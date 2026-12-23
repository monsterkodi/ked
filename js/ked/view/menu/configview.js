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
        var data, focus, rows, section, shape, _122_28_, _127_27_, _146_41_

        data = ((_122_28_=config.data) != null ? _122_28_ : {})
        shape = configview.shape(data)
        if (this.shapeBuilt === shape)
        {
            return
        }
        this.shapeBuilt = shape
        focus = ((_127_27_=this.focusRow()) != null ? _127_27_.name : undefined)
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
            return ((_146_41_=rows.find(function (r)
            {
                return r.name === focus
            })) != null ? _146_41_.grabFocus() : undefined)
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
        var _220_35_

        return ((_220_35_=this.focusRow()) != null ? _220_35_.owns(popup) : undefined) === true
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
            section.filter(words,kept)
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

    configview.prototype["pointerAt"] = function (cell)
    {
        var event, inside, section, _533_40_, _533_58_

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
        return ((_533_58_=((_533_40_=section.shownRows().find(inside)) != null ? _533_40_.pointerAt(cell) : undefined)) != null ? _533_58_ : 'default')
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
        var now, row, steps, _574_53_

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
        if ((row != null ? row.takesWheel(event) : undefined) && now - (((_574_53_=this.scrolled) != null ? _574_53_ : -Infinity)) > configview.QUIET)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlndmlldy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L2NvbmZpZ3ZpZXcua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBUzs7T0FDQSxZQUFaOztPQUNZLGFBQVg7T0FBa0IsbUJBQWxCOztPQUNXLFdBQWY7T0FBb0IsWUFBcEI7T0FBMEIsYUFBMUI7O09BQ2UsZ0JBQUE7T0FBVSxvQkFBQTtPQUFjLGlCQUFBOzs7QUFFN0MsY0FBRDs7MkJBQVk7SUFTUixZQUFDLFFBQU87SUFDUixZQUFDLFFBQU87SUFDUixZQUFDLFVBQU87SUFDUixZQUFDLFVBQU87YUFFUixZQUFJLFFBQVE7O1FBQVQ7UUFBUTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O21EQUVELEtBQUMsT0FBTztRQUVkLEtBQUMsWUFBWTtRQUNiLEtBQUMsVUFBWTtRQUNiLEtBQUM7UUFDRCxLQUFDO1FBQ0QsS0FBQyxNQUFZO1FBQ2IsS0FBQyxRQUFZO1FBQ2IsS0FBQyxPQUFZO1FBRWIsS0FBQyxTQUFTLEtBQWMsTUFBTSxPQUFPO1FBQ3JDLEtBQUMsU0FBUyxjQUFjLE1BQU0sT0FBTyxPQUFPO1FBQzVDLEtBQUMsU0FBUyxhQUFjLE1BQU0sT0FBTyxPQUFPO1FBRTVDLEtBQUMsYUFBYSxNQUFNLEtBQUMsT0FBTztRQUM1QixLQUFDLE9BQU8sU0FBUyxVQUFVLE1BQU0sT0FBTyxPQUFPO1FBQy9DLEtBQUMsT0FBTztRQUNSLEtBQUMsT0FBTyxHQUFHLG9CQUFVOztnQkFBcUIsU0FBUTs7dUJBQXBCLEtBQUMsTUFBTTs7O1FBRXJDLEtBQUMsV0FBVyxXQUFXLEtBQUM7UUFDeEIsS0FBQyxLQUFLLEdBQUcsUUFBVSxLQUFDO1FBQ3BCLEtBQUMsS0FBSyxHQUFHLFVBQVUsS0FBQztRQUNwQixLQUFDLEtBQUssU0FBUyxHQUFHLFFBQVEsS0FBQztRQUMzQixLQUFDO1FBRUQ7UUFDQSxLQUFLOzttQkFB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
