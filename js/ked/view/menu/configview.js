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
        var data, focus, rows, section, shape, _123_28_, _128_27_, _147_41_

        data = ((_123_28_=config.data) != null ? _123_28_ : {})
        shape = configview.shape(data)
        if (this.shapeBuilt === shape)
        {
            return
        }
        this.shapeBuilt = shape
        focus = ((_128_27_=this.focusRow()) != null ? _128_27_.name : undefined)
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
            return ((_147_41_=rows.find(function (r)
            {
                return r.name === focus
            })) != null ? _147_41_.grabFocus() : undefined)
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
        var _221_35_

        return ((_221_35_=this.focusRow()) != null ? _221_35_.owns(popup) : undefined) === true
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
        var event, inside, section, _550_40_, _550_58_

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
        return ((_550_58_=((_550_40_=section.shownRows().find(inside)) != null ? _550_40_.pointerAt(cell) : undefined)) != null ? _550_58_ : 'default')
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
        var now, row, steps, _591_53_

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
        if ((row != null ? row.takesWheel(event) : undefined) && now - (((_591_53_=this.scrolled) != null ? _591_53_ : -Infinity)) > configview.QUIET)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlndmlldy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L2NvbmZpZ3ZpZXcua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBUzs7T0FDQSxZQUFaOztPQUNZLGFBQVg7T0FBa0IsbUJBQWxCOztPQUNXLFdBQWY7T0FBb0IsWUFBcEI7T0FBMEIsYUFBMUI7O09BQ2UsZ0JBQUE7T0FBVSxvQkFBQTtPQUFjLGlCQUFBOzs7QUFFN0MsY0FBRDs7MkJBQVk7SUFTUixZQUFDLFFBQU87SUFDUixZQUFDLFFBQU87SUFDUixZQUFDLFVBQU87SUFDUixZQUFDLFVBQU87YUFFUixZQUFJLFFBQVE7O1FBQVQ7UUFBUTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7bURBRUQsS0FBQyxPQUFPO1FBRWQsS0FBQyxZQUFZO1FBQ2IsS0FBQyxVQUFZO1FBQ2IsS0FBQztRQUNELEtBQUM7UUFDRCxLQUFDLE1BQVk7UUFDYixLQUFDLFFBQVk7UUFDYixLQUFDLE9BQVk7UUFFYixLQUFDLFNBQVMsS0FBYyxNQUFNLE9BQU87UUFDckMsS0FBQyxTQUFTLGNBQWMsTUFBTSxPQUFPLE9BQU87UUFDNUMsS0FBQyxTQUFTLGFBQWMsTUFBTSxPQUFPLE9BQU87UUFFNUMsS0FBQyxhQUFhLE1BQU0sS0FBQyxPQUFPO1FBQzVCLEtBQUMsT0FBTyxTQUFTLFVBQVUsTUFBTSxPQUFPLE9BQU87UUFDL0MsS0FBQyxPQUFPO1FBQ1IsS0FBQyxPQUFPO1FBQ1IsS0FBQyxPQUFPLEdBQUcsb0JBQVU7O2dCQUFxQixTQUFROzt1QkFBcEIsS0FBQyxNQUFNOzs7UUFFckMsS0FBQyxXQUFXLFdBQVcsS0FBQztRQUN4QixLQUFDLEtBQUssR0FBRyxRQUFVLEtBQUM7UUFDcEIsS0FBQyxLQUFLLEdBQUcsVUFBVSxLQUFDO1FBQ3BCLEtBQUMsS0FBSyxTQUFTLEdBQUcsUUFBUSxLQUFDO1FBQzNCLEtBQUM7UUFFRDtRQUNBLEtBQUs7O21CQUFpQjs7UUFDdEIsS0FBSzs7bUJBQWtCLEtBQUM7O1FBQ3hCLEtBQUs7O21CQUFrQixLQUFDOztRQUN4QixLQUFLLDBCQUFnQjs7bUJBQVEsS0FBQyxTQUFTOztRQUV2QyxLQUFDLGFBQWEsT0FBTyxLQUFDLE9BQU87UUFDN0IsS0FBQyxPQUFPLFNBQVMsS0FBTyxNQUFNLE9BQU87UUFDckMsS0FBQyxPQUFPLFNBQVMsT0FBTyxNQUFNLE9BQU87UUFFckMsS0FBQztRQUVELEtBQUssR0FBRyxnQkFBZ0IsS0FBQzs7O0lBSzdCLFlBQUMsNEJBQWUsTUFBSzs7OztRQUVqQixTQUFTLFVBQVUsUUFBUSxRQUFRLFFBQVE7UUFDM0MsU0FBUSxLQUFLLEVBQUUsUUFBUSxFQUFFLE1BQU0sRUFBRSxNQUFNO1FBQ3ZDLFFBQVEsT0FBTyxVQUFVO1FBRXpCOzs7O1lBQ0ksT0FBTyxNQUFNLGlCQUFROzt1QkFBTSxNQUFNOzttQkFDakMsS0FBSyxrQkFBUyxLQUFJOzt1QkFBTSxNQUFNLE1BQU07ZUFBSSxJQUFFLFdBQVcsT0FBTyxXQUFXLGNBQVEsRUFBRSxLQUFLLFNBQU87O29CQUVyRixPQUFPLFVBQVUsUUFBUTs7O1lBQWpDO1lBQ0EsT0FBTyxTQUFTO2dCQUNQLFFBQVE7O2dCQUFqQjs7WUFDQSxNQUFNLGVBQVcsRUFBRSxNQUFNLE9BQUs7Z0JBQ1osTUFBTSxPQUFPLE1BQU07O2dCQUFyQyxNQUFNLE9BQU87OztZQUU4QyxTQUFTOztZQUF4RSxNQUFNLGdCQUFZLFVBQU0sTUFBTSxNQUFNLFFBQU0sSUFBRSxXQUFXOztRQUV2RDtRQUNBLElBQUksV0FBVzs2QkFDSjs7O1lBQVA7WUFDQSxRQUFRLFFBQU8sRUFBRSxFQUFFLEVBQUUsTUFBTTtnQkFDTyxNQUFNOztnQkFBeEMsS0FBSyxNQUFNLE9BQUssV0FBVzs7O1FBRS9CLFFBQVEsUUFBUTtlQUNoQjs7O0lBSUosWUFBQywwQkFBYTs7ZUFBUSxPQUFPLEtBQUssY0FBYyxPQUFPLE9BQU8sS0FBSyxNQUFNLGlCQUFROztxQkFBVSxhQUFhOzs7O0lBSXhHLFlBQUMsd0JBQVcsT0FBTSxRQUFNOzs7O2NBRXNCLFVBQVQ7O21CQUEvQixVQUFVLE1BQU07O1FBQ2xCLE9BQU8sT0FBTyxLQUFLO2VBQ25CLEtBQUssY0FBSzs7c0JBQVMsS0FBSyxXQUFXLFVBQVUsTUFBTSxHQUFHLFFBQU07V0FBSyxLQUFLOzs7SUFJMUUsWUFBQyxvQkFBTzs7OztRQUVKO2FBQ0ksT0FBVzs7WUFBUCxNQUFPO1lBQ1gsTUFBTSxPQUFPO2tCQUNXLFVBQVAsV0FBeUMsVUFBckIsYUFBYTs7Z0JBQWxEOztZQUNBLE1BQU0sT0FBTyxPQUFPLFVBQVU7aUJBQzFCLFFBQWEsYUFBYTs7Z0JBQXJCLE9BQVEsYUFBYTtvQkFDdkIsS0FBSyxTQUFRLFVBQXdCLFVBQWIsSUFBSTs7b0JBQzNCLE1BQU0sS0FBSyxRQUFRLE9BQU8sVUFBVSxJQUFJLE1BQU07OytCQUFPOzs7eUJBQ2pELEtBQUssU0FBUTs7MkJBQ1YsTUFBTSxLQUFLOzs7O2VBQzlCLFdBQVcsVUFBVTs7OzBCQUV6Qjs7OztRQUVJLGtCQUFRLE9BQU87UUFDZixRQUFRLFdBQVcsTUFBTTtZQUNuQixLQUFDLGVBQWM7Ozs7UUFDckIsS0FBQyxhQUFhO1FBRWQsbUJBQVEsS0FBQywrQkFBWTs0QkFFUSxLQUFDOzs7WUFBWjtZQUFsQixRQUFROztRQUVSLEtBQUMsV0FBVyxXQUFXLFlBQVksTUFBTSxlQUFLOzt1QkFBWSxjQUFjLEtBQUMsT0FBTyxJQUFJLGFBQWEsS0FBSyxLQUFLLEtBQUssS0FBQzs7UUFFakg7NkJBQ2UsS0FBQzs7O1lBQVo7WUFDQSxPQUFPLEtBQUssT0FBTyxRQUFROztRQUUvQixLQUFDLFFBQ0csUUFBUyxLQUFLLE9BQUksS0FBQyxRQUFRLGNBQUs7O21CQUFNLEVBQUU7WUFDeEMsTUFBUyxLQUFLLE9BQUksS0FBSyxjQUFLOzttQkFBTSxFQUFFLE1BQU07WUFDMUMsTUFBUyxXQUFXLE1BQ3BCLE1BQVMsRUFDVCxLQUFTLEtBQUssT0FBSSxLQUFLLGNBQUs7O21CQUFNLEVBQUUsS0FBSzs7UUFFN0MsS0FBQztZQUVpRDs7OEJBQWxELEtBQUssZUFBTTs7dUJBQU0sRUFBRSxTQUFRO21DQUFROzs7OzBCQUV2Qzs7OztZQUVVLEtBQUM7Ozs7UUFDUCxLQUFDLEtBQUs7UUFDTixLQUFDOzRCQUM2QixLQUFDOzs7WUFBWjtZQUFuQixRQUFROzs7OzBCQUVaOztnQkFBVyxLQUFDLE1BQU0sT0FBTyxLQUFDOzs7MEJBRTFCLHNCQUFTOzs7OzRCQUVzQyxLQUFDOzs7WUFBWjtZQUFoQyxRQUFRLFFBQVEsS0FBSzs7ZUFDckIsS0FBQyxNQUFNOzs7MEJBRVg7O1FBRUksS0FBQztlQUNELEtBQUMsTUFBTzs7OzBCQUVaOztlQUFnQixVQUFVLE1BQU0sS0FBQyxPQUFPLFVBQVU7OzswQkFFbEQ7Ozs7UUFFSTs0QkFDZSxLQUFDOzs7WUFBWjtZQUNBLE9BQU8sS0FBSyxPQUFPLFFBQVE7O2VBQy9COzs7MEJBRUo7Ozs7NEJBRW1CLEtBQUM7OztZQUFaO2lDQUNXLFFBQVE7OztnQkFBZjtvQkFDUyxJQUFJOzsyQkFBWDs7OztlQUNWOzs7MEJBSUo7Ozs7UUFFSSxLQUFDOzRCQUM2QixLQUFDOzs7WUFBWjtZQUFuQixRQUFROzs7UUFFUixLQUFDO2dCQUNELE9BQU87OzswQkFFWDs7OztZQUVVLEtBQUM7Ozs7YUFFcUIsS0FBSyx1QkFBTCxLQUFLLGFBQWMsNEJBQWM7O1lBQTdELEtBQUssYUFBYTs7UUFFbEIsT0FBTztRQUNQLEtBQUMsT0FBTyxJQUFJO1FBQ1osS0FBQyxPQUFPOzRCQUNPLEtBQUM7OztZQUFaO2lDQUMyQixRQUFROzs7Z0JBQWY7Z0JBQXBCLElBQUk7O1lBQ0osUUFBUTs7UUFDWixLQUFDLEtBQUs7UUFDTixLQUFDLEtBQUs7UUFDTixLQUFDO1FBQ0QsS0FBQyxVQUFZO1FBQ2IsS0FBQyxZQUFZOzs7OzBCQUdqQjs7UUFFSSxLQUFDO1FBQ0QsS0FBQztnQkFDRCxPQUFPOzs7MEJBRVg7O1lBQWMsS0FBQzs7bUJBQVksS0FBQzs7OzttQkFBYSxLQUFDOzs7OzBCQUUxQyx3QkFBVzs7OzswQkFBUyxLQUFDLCtCQUFZLEtBQUssd0JBQVU7OzswQkFFaEQ7O2VBQWEsS0FBQyxXQUFXLEtBQUMsT0FBTyxlQUFjLEtBQUM7OzswQkFJaEQsMkJBQWM7OzswQkFJZCx1QkFBVTs7ZUFBTyxLQUFDLGdCQUFZLFVBQU0sRUFBRSxLQUFDLFFBQU0sS0FBQyxNQUFNOzs7MEJBRXBEOzs7O1FBRUksS0FBQyxLQUFLLFVBQVUsS0FBQztRQUVqQixRQUFRLEtBQUM7UUFDVCxRQUFRLEtBQUMsS0FBSyxnQkFBZ0IsS0FBQyxPQUFPO1FBRXRDLEtBQUMsUUFBUTtRQUNULFVBQVU7NEJBQ0ssS0FBQzs7O1lBQVo7WUFDQSxRQUFRLE9BQU8sTUFBTTtZQUNyQixRQUFRLE1BQU0sS0FBQztZQUNmLEtBQUMsU0FBUyxRQUFRO2dCQUNmLFFBQVE7O2dCQUNQLFFBQVEsTUFBTSxVQUFVLE1BQUs7Z0JBQzdCLFdBQVc7OztzQkFFSyxXQUFjOzttQkFBdEMsS0FBQyxPQUFPLEtBQUM7Ozs7MEJBRWI7Ozs7YUFFYyxLQUFDOzs7OzRCQUVJLEtBQUM7OztZQUFaO2lDQUNXLFFBQVE7OztnQkFBZjtnQkFDQSxJQUFJOzs7WUFFTSxLQUFDLE9BQU8sY0FBa0IsS0FBQyxPQUFPLHdCQUFxQixLQUFDLE9BQU87O1lBQWpGLEtBQUMsT0FBTzs7UUFFUixLQUFJLEtBQUMsT0FBTyxPQUFPLFlBQVksS0FBQyxPQUFPLE9BQU8sTUFBTSxPQUFPO1FBQzNELElBQUksS0FBQyxPQUFPLE1BQU0sT0FBSyxJQUFFO1FBRXpCLEtBQUMsVUFBVSxXQUFXLGNBQWMsS0FBQyxhQUFTLEVBQUUsSUFBRTtRQUVsRCxLQUFDO1FBRUQsY0FBVyxVQUFNLEVBQUUsS0FBQyxPQUFPLE1BQU0sS0FBQyxPQUFLO1FBQ3ZDLElBQUssS0FBQyxPQUFPLE1BQU0sSUFBRSxJQUFFO1FBQ3ZCLElBQUs7UUFDTCxNQUFLLEtBQUMsT0FBTyxZQUFZLElBQUk7UUFFN0IsS0FBQyxNQUFNLE9BQU8sRUFBRSxFQUFFLEVBQUU7UUFDcEIsS0FBQyxPQUFPLE9BQU8sSUFBRSxFQUFFLElBQUUsVUFBTSxFQUFFLElBQUUsS0FBSSxLQUFLLElBQUk7UUFFNUMsS0FBQyxlQUFXLEVBQUUsSUFBRSxJQUFFO1lBRWYsS0FBQzs7WUFDQSxLQUFDLFVBQVUsS0FBQztZQUNaLEtBQUMsU0FBUzs7UUFFZCxLQUFDLFNBQVMsS0FBQztRQUVYLE1BQU0sSUFBRSxJQUFFOzZCQUNLLEtBQUM7OztZQUFaO1lBQ0EsUUFBUSxNQUFNLElBQUUsRUFBRSxNQUFJLFFBQVEsTUFBSSxLQUFDLFlBQVEsRUFBRSxJQUFFLEdBQUcsSUFBSSxNQUFJLEtBQUMsS0FBSyxLQUFDOztRQUVyRSxLQUFDO2VBRUQsS0FBQyxPQUFPLE9BQU8sSUFBRSxJQUFFLEVBQUUsSUFBSSxFQUFFLEtBQUM7OzswQkFFaEMsd0JBQVc7Ozs7UUFFUCxVQUFVLEtBQUMsUUFBUSxlQUFNOzswQkFBTSxJQUFPLEVBQUU7O2FBQzlCLFlBQWUsSUFBSTs7OztRQUU3QixNQUFTLFFBQVEsTUFBTSxJQUFJO1lBQ0gsUUFBTyxRQUFRLFlBQVksTUFBTSxZQUFXLEtBQUM7O1lBQXJFLE1BQVMsUUFBUTs7UUFDakIsU0FBUyxRQUFRLE1BQU0sSUFBSSxNQUFNLElBQUk7WUFFZCxTQUFTLEtBQUMsTUFBSSxLQUFDOztZQUF0QyxLQUFDLE1BQU0sU0FBTyxLQUFDOztZQUNRLE1BQU0sS0FBQzs7bUJBQTlCLEtBQUMsTUFBTTs7OzswQkFJWCx5QkFBWTs7YUFFTTs7bUJBQVo7O1FBQ0YsS0FBQztRQUNELEtBQUMsU0FBUztRQUNWLEtBQUM7UUFDRCxJQUFJO2VBQ0o7OzswQkFFSix3QkFBVzs7OztRQUVQLEtBQUM7UUFFRCxRQUFRLEtBQUM7UUFDVCxPQUFRLEtBQUMsS0FBSyxZQUFZLE9BQU87c0JBQ2pCOzttQkFBZDs7UUFFRixNQUFRLEtBQUM7UUFDVCxRQUFRLEtBQUssUUFBUTtZQUVsQixRQUFRLEtBQU0sT0FBTyxTQUFTOztZQUM3QixTQUFTLE1BQU0sb0JBQVc7O3VCQUFNLEVBQUU7O21CQUNoQyxLQUFDLFdBQVcsY0FBVSxFQUFFOztZQUVYLFVBQVMsTUFBTyxVQUFTLEtBQU0sS0FBQyxPQUFPOzttQkFBeEQsS0FBQzs7ZUFFSCxLQUFDLFdBQVcsZUFBVyxFQUFFLEtBQUssU0FBTyxFQUFFLFFBQU07OzswQkFFakQ7O3VCQUFpQixZQUFPLEtBQUMsT0FBSyxNQUFNLElBQUUsY0FBYzs7OzBCQUVwRDs7UUFFSSxLQUFDLE9BQU87UUFDUixLQUFDLE9BQU87ZUFDUjs7OzBCQUVKOzs7O1FBRUksTUFBTSxLQUFDO1FBQ1AsS0FBQyxPQUFPLElBQUk7UUFDWixLQUFDLE9BQU87UUFDTCxNQUFNLEtBQUMsV0FBVyxPQUFTLEtBQUM7ZUFDL0I7OzswQkFFSiwwQkFBYSxLQUFJOztRQUViLEtBQUM7UUFDRCxLQUFDLE9BQU8sTUFBTSxJQUFJO2VBQ2xCOzs7MEJBSUosd0JBQVc7O3NCQUFPLEtBQVEsUUFBUSxjQUFjLEtBQUM7OzswQkFFakQsb0JBQU8sS0FBSTs7OztZQUVJLEtBQUMsYUFBZ0IsS0FBQzs7bUJBQTNCOztZQUU4QyxNQUFNLFVBQVM7O1lBQS9ELFFBQVEsT0FBTyxVQUFVLE9BQU0sTUFBTTs7Z0JBRTlCLE1BQU07O2lCQUNUO3dCQUFxQixLQUFDLGVBQWUsS0FBQyxPQUFPLFlBQVksS0FBQyxlQUFlLEtBQUM7O2lCQUMxRTtpQkFBUTt1QkFBYSxLQUFDOztpQkFDdEI7dUJBQXFCLEtBQUMsVUFBVTs7aUJBQ2hDO3VCQUFxQixLQUFDLFVBQVU7Ozs7WUFFakMsS0FBQyxPQUFPOzt1QkFDVyxNQUFNLE9BQVUsT0FBTzs7dUJBQXZDLEtBQUMsVUFBVTs7WUFDYixLQUFDLE9BQU8sTUFBTSxJQUFJO21CQUNoQjs7UUFFTixNQUFPLEtBQUM7UUFDUixRQUFPLGNBQUEsSUFBSztZQUVULFFBQVksSUFBSTs7WUFDZixLQUFDLFNBQVM7WUFDVixLQUFDOzthQUV5QixjQUFBLElBQUs7O21CQUFqQyxLQUFDLFVBQVUsSUFBSSxJQUFJOztZQUNDLE1BQU0sVUFBUyxTQUFTLGNBQUEsSUFBSzs7bUJBQWpELEtBQUMsWUFBWTs7WUFFWjs7Z0JBQ29CLE1BQU0sVUFBUyxxQkFBcUIsTUFBTSxVQUFTLGdCQUFvQjs7dUJBQXhGLEtBQUMsU0FBUzs7Z0JBQ08sTUFBTSxVQUFTLFlBQWEsSUFBSSxTQUFROzt1QkFBekQsS0FBQyxTQUFTOzs7Z0JBRVQsTUFBTTs7aUJBQ1Q7dUJBQWlCLEtBQUMsVUFBVTs7aUJBQzVCO3VCQUFpQixLQUFDLFVBQVU7O2lCQUM1Qjt1QkFBaUIsS0FBQyxXQUFXLEtBQUM7O2lCQUM5Qjt1QkFBaUIsS0FBQyxVQUFVLEtBQUM7O2lCQUM3Qjt1QkFBaUIsS0FBQyxVQUFVOztpQkFDNUI7dUJBQWlCLEtBQUMsVUFBVTs7OztRQUVoQyxPQUFPLE1BQU07bUJBQ0UsTUFBTSxPQUFVLE1BQU0sU0FBUzs7WUFBOUMsT0FBTzs7WUFFSjs7Z0JBQ21CLE1BQU0sVUFBUzs7dUJBQS9CLEtBQUMsVUFBVTs7Z0JBQ2UsU0FBYSxJQUFJLFVBQVU7O3VCQUFyRCxLQUFDLFlBQVksSUFBSTs7WUFDbkIsSUFBSSxNQUFNLElBQUk7bUJBQ1o7O2FBRUksY0FBQSxJQUFLLE1BQU0sSUFBSTs7bUJBQXZCOztZQUMwQjs7bUJBQTFCLEtBQUMsWUFBWSxJQUFJOztlQUVuQjs7OzBCQUVKLHVCQUFVOztZQUVnQixJQUFJOzttQkFBeEIsS0FBQyxZQUFZOztZQUNBLElBQUksU0FBUTs7WUFBM0IsSUFBSTs7ZUFDSjs7OzBCQUVKLHlCQUFZOztRQUVSLEtBQUMsV0FBVztRQUNaLElBQUk7ZUFDSjs7OzBCQUlKLHVCQUFVOzs7O1FBRU4sT0FBTyxJQUFJO1lBQ21GOztZQUE5RixLQUFDLFdBQVcsS0FBQyxZQUFZLGVBQU07O3dCQUFPLEVBQUUsYUFBYSxFQUFFLFNBQVEsa0JBQVcsRUFBRSxNQUFTOzs7ZUFDckY7OzswQkFFSiwwQkFBYTs7OztRQUVULFFBQVEsS0FBQyxZQUFZLFFBQVE7UUFDN0IsSUFBSTtRQUNKLEtBQUM7UUFDRCxPQUFPLEtBQUM7UUFDUixLQUFDLFdBQVcsYUFBUyxNQUFNLEtBQUssU0FBTztlQUN2Qzs7OzBCQUVKOzs7O1FBRUksTUFBTSxLQUFDO2FBQ0osY0FBQSxJQUFLOztZQUNKLEtBQUMsV0FBVztZQUNaLElBQUk7bUJBQ0Y7O2FBQ0ssY0FBQSxJQUFLLHNCQUFRLFNBQVMsSUFBSTs7bUJBQW5DOztRQUNGLElBQUk7ZUFDSjs7OzBCQUVKLDBCQUFhOztRQUVULElBQUk7UUFDSixLQUFDLFNBQVM7UUFDVixLQUFDO2VBQ0Q7OzswQkFFSiwwQkFBYTs7OztRQUVULE9BQU8sSUFBSTthQUNHOzttQkFBWjs7UUFDRixLQUFDLFdBQVcsS0FBQyxZQUFZLGVBQU07O21CQUFNLEVBQUUscUJBQWMsRUFBRSxNQUFTOztRQUNoRSxJQUFJO2VBQ0o7OzswQkFFSix3QkFBVyxLQUFJLEtBQUk7O2dCQUVSLE1BQU07O2lCQUNUO3VCQUFhLEtBQUMsWUFBWTs7aUJBQzFCO3VCQUFhLEtBQUMsVUFBVTs7aUJBQ3hCO3VCQUFhLEtBQUMsVUFBVTs7OztRQUU1QixJQUFJLE1BQU0sSUFBSTtlQUNkOzs7MEJBSUo7Ozs7UUFFSSxVQUFVOzRCQUNLLEtBQUM7OztZQUFaO2lDQUNXLFFBQVE7OztnQkFBZjtvQkFDa0IsSUFBSSxRQUFRLEtBQUM7O29CQUEvQixVQUFVOzs7O2VBQ2xCOzs7MEJBRUosc0JBQVM7Ozs7WUFFQyxLQUFDOzs7O1FBRVAsS0FBQyxhQUFZLE1BQU0sVUFBVSxPQUFPLE1BQU07WUFDN0IsS0FBQzs7WUFBZCxLQUFDOztRQUVELEtBQUMsY0FBYyxLQUFDLE9BQU8sS0FBQyxRQUFRLE9BQU8sS0FBQzs0QkFDekIsS0FBQzs7O1lBQVo7WUFDQSxLQUFDLGFBQWEsS0FBQyxXQUFXLE9BQU8sUUFBUTs7UUFFN0MsS0FBQyxpQkFBVSxNQUFNLE1BQVMsUUFBUTttQkFFWixNQUFNLE1BQVMsT0FBTyxlQUFlLEtBQUM7O21CQUExRCxLQUFDLFVBQVU7O1FBRWIsNkNBQVk7UUFDWixLQUFDO2FBQ1EsY0FBQSxJQUFLOzttQkFBWjs7WUFFQyxNQUFNLFNBQVE7O2lCQUVOLEtBQUMsTUFBTSxjQUFjOztnQkFDeEIsS0FBQzs7O2dCQUdGLE1BQU0sV0FBVSxVQUFXLEtBQUMsU0FBUyxNQUFNOzt3QkFDeEMsT0FBTzs7aUJBRU8sS0FBQzs7Z0JBQXJCLEtBQUM7O29CQUNDLE9BQU87O2VBRWIsS0FBQyxNQUFNLGNBQWM7OzswQkFFekI7Ozs7UUFFSSxVQUFVLEtBQUMsT0FBTyxLQUFDOzRCQUNKLEtBQUM7OztZQUFaO2lDQUNXLFFBQVE7OztnQkFBZjtnQkFDQSxPQUFPLEtBQUssSUFBSSxNQUFNLElBQUk7OztlQUNsQyxPQUFPLGVBQU07O29CQUFNLFlBQUEsRUFBRywyQkFBYSxZQUFBLEVBQUc7Ozs7MEJBRTFDLHdCQUFXOztRQUVQLEtBQUMsZUFBZSxRQUFRO1FBQ3hCLEtBQUM7Z0JBQ0QsT0FBTzs7OzBCQUVYLHdCQUFXOzs7O1FBRVAsU0FBUyxLQUFLO1FBQ2QsbUJBQVU7O29CQUFVLEVBQUUsZUFBZ0IsRUFBRSxNQUFNLGNBQWM7O2FBRS9CLE9BQU87O21CQUFsQzs7WUFDdUIsS0FBQyxPQUFPLGFBQWMsT0FBTyxLQUFDOzttQkFBckQ7O1lBQ3VCLEtBQUMsT0FBTyxjQUFlLE9BQU8sS0FBQzs7bUJBQXRELEtBQUMsT0FBTzs7WUFDZSxLQUFDLEtBQUssS0FBSyxlQUFNOzt1QkFBTSxPQUFPLEVBQUU7OzttQkFBdkQ7O1FBRUYsVUFBVSxLQUFDLFNBQVMsS0FBSzthQUNKOzttQkFBbkI7O1lBQ2UsUUFBUSxhQUFhOzttQkFBcEM7O3FDQUVGLFFBQVEsWUFBWSxLQUFLLDRCQUFTLFVBQVUseUNBQVE7OzswQkFFeEQ7Ozs7WUFFVSxLQUFDLFlBQWUsS0FBQyxhQUFhLEtBQUssaUJBQWdCOzs7O1FBRXpELFFBQVEsS0FBQyxVQUFVLEtBQUM7YUFDSTs7bUJBQXRCLEtBQUM7O1FBRUgsS0FBQyxVQUFVO2VBQ1gsS0FBSyxLQUFLLFVBQVU7OzswQkFFeEI7Ozs7YUFFYyxLQUFDOzs7O1FBQ1gsS0FBQyxVQUFVO1FBQ1gsT0FBTyxLQUFDLGFBQWMsS0FBQyxPQUFPLE1BQU0sZUFBYyxLQUFLLEtBQUM7ZUFDeEQsS0FBSyxLQUFLLFlBQVcsT0FBTyxTQUFTOzs7MEJBRXpDLHVCQUFVOzs7OzRCQUVLLEtBQUM7OztZQUFSO2dCQUNZLElBQUk7O2dCQUFoQjs7Z0JBQ3NCLElBQUksYUFBYTs7dUJBQXJDLEtBQUMsWUFBWTs7Z0JBQ00sSUFBSSxZQUFZOzt1QkFBbkMsS0FBQyxXQUFXOztnQkFDUSxJQUFJLGVBQWdCLElBQUksU0FBUyxVQUFTOzt1QkFBOUQsS0FBQyxZQUFZOztZQUNmLFNBQVMsSUFBSSxTQUFTO3VCQUNuQixRQUFXLFFBQVEsWUFBVyxXQUFVLFdBQVksSUFBSTs7Z0JBQ3ZELEtBQUMsV0FBVztnQkFDWixJQUFJO3VCQUNGOzs7ZUFDVjs7OzBCQUVKLHNCQUFTOzs7O1lBRUMsS0FBQzs7OzthQUNHLEtBQUMsTUFBTSxjQUFjOzs7O1FBRS9CLE1BQU0sWUFBWTtRQUNsQixNQUFNLEtBQUM7YUFFSixjQUFBLElBQUssV0FBVyx1QkFBVyxrQkFBSyxLQUFDLCtCQUFXLGNBQWEsV0FBVzs7WUFDbkUsSUFBSSxRQUFRO29CQUNWLE9BQU87O1FBRWIsS0FBQyxXQUFZO1FBQ2IsS0FBQyxZQUFZLE1BQU07UUFDbkIsUUFBUSxPQUFPLElBQUksbUJBQW1CO2dCQUUvQixNQUFNOztpQkFDVDtnQkFBUyxLQUFDLFNBQVMsS0FBQyxNQUFJOztpQkFDeEI7Z0JBQVMsS0FBQyxTQUFTLEtBQUMsTUFBSTs7OztnQkFFNUIsT0FBTzs7OzBCQUlYOzs7O1lBRVUsS0FBQzs7OztRQUVQLEtBQUM7UUFDRCxLQUFDO1FBQ0QsS0FBQztRQUVELEtBQUMsS0FBSyxTQUFTLEtBQUM7NEJBQ2MsS0FBQzs7O1lBQVo7WUFBbkIsUUFBUTs7UUFFUixLQUFDLE9BQU87ZUFFUixLQUFDOzs7MEJBRUw7Ozs7UUFFSSxLQUFLO1lBRUYsS0FBQyxPQUFPOztZQUVQLFFBQVEsS0FBQyxPQUFPO1lBQ2hCLFNBQVEsUUFBUSxLQUFDLE1BQU0sY0FBYyxLQUFDLE1BQU07WUFDNUMsU0FBUSxRQUFRLEtBQUMsT0FBTyxNQUFNLFdBQVcsS0FBQyxPQUFPLE1BQU07WUFFdkQsS0FBQyxNQUFNLG9CQUFvQixFQUFFLEVBQUUsR0FBRyxHQUFFLEdBQUcsTUFBTSxLQUFLO1lBQ2xELEtBQUMsTUFBTSxzQkFBc0IsRUFBRSxFQUFFLE1BQU07WUFDdkMsS0FBQyxNQUFNLHNCQUFzQixLQUFDLE1BQU0sT0FBSyxFQUFFLEVBQUUsTUFBTTtZQUNuRCxLQUFDLE9BQU87WUFFUixLQUFLOztRQUVULEtBQUMsTUFBTSxvQkFBb0IsRUFBRSxHQUFHLEdBQUcsSUFBRyxHQUFHLEtBQUMsTUFBTSxHQUFHLE9BQU87WUFDTixLQUFDOzttQkFBckQsS0FBQyxNQUFNLFVBQVUsRUFBRSxLQUFHLEVBQUUsR0FBRyxHQUFHLElBQUksS0FBSyxLQUFDLE1BQU07Ozs7V0F6bkJyRDs7O2VBMm5CTSJ9
