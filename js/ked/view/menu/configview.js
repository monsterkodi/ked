var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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
            if (!(_k_.isObj(val)) || !(_k_.isObj(schema[key])) || _k_.isStr(schema[key].type))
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
        for (key in schema)
        {
            spec = schema[key]
            if (_k_.isStr(spec.type) && spec.type !== 'map')
            {
                delete shown[key]
            }
        }
        return configview.signature(shown)
    }

    configview.prototype["build"] = function ()
    {
        var data, focus, rows, section, shape, _117_28_, _122_27_, _140_47_

        data = ((_117_28_=config.data) != null ? _117_28_ : {})
        shape = configview.shape(data)
        if (this.shapeBuilt === shape)
        {
            return
        }
        this.shapeBuilt = shape
        focus = ((_122_27_=this.focusRow()) != null ? _122_27_.field.name : undefined)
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
            return ((_140_47_=rows.find(function (r)
            {
                return r.field.name === focus
            })) != null ? _140_47_.field.grabFocus() : undefined)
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
        var _195_76_

        return ((popup.opt != null ? popup.opt.owner : undefined) != null) && popup.opt.owner === ((_195_76_=this.focusRow()) != null ? _195_76_.field : undefined)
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
                return (this.filter.visible() ? this.hideFilter() : this.close())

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
        row.reset()
        return true
    }

    configview.prototype["hoverRow"] = function ()
    {
        var changed, over, row, section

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
                if (over !== row.over)
                {
                    changed = true
                }
                row.over = over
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
            if (_k_.in(row.columnAt(cell),['label','info']))
            {
                this.focusField(row)
                if (row.type === 'bool')
                {
                    row.field.change(!(row.field.current()))
                }
                return true
            }
        }
        return false
    }

    configview.prototype["onWheel"] = function (event)
    {
        var now, row, steps, _441_89_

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
        if ((row != null ? row.takesWheel() : undefined) && row.field.cells.isInsideEvent(event) && now - (((_441_89_=this.scrolled) != null ? _441_89_ : -Infinity)) > configview.QUIET)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlndmlldy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L2NvbmZpZ3ZpZXcua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBUzs7T0FDQSxZQUFaOztPQUNZLGFBQVg7O09BQ1csV0FBZjtPQUFvQixZQUFwQjtPQUEwQixhQUExQjs7T0FDZSxnQkFBQTtPQUFVLG9CQUFBOztPQUV6QixPQUFPLEtBQUssZ0JBQWdCLEtBQUssRUFBRSxLQUFJLEVBQUUsT0FBTzs7QUFFdEQsY0FBRDs7MkJBQVk7SUFTUixZQUFDLFFBQU87SUFDUixZQUFDLFFBQU87SUFDUixZQUFDLFVBQU87SUFDUixZQUFDLFVBQU87YUFFUixZQUFJLFFBQVE7O1FBQVQ7UUFBUTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7bURBRUQsS0FBQyxPQUFPO1FBRWQsS0FBQyxZQUFZO1FBQ2IsS0FBQyxVQUFZO1FBQ2IsS0FBQztRQUNELEtBQUM7UUFDRCxLQUFDLE1BQVk7UUFDYixLQUFDLFFBQVk7UUFDYixLQUFDLE9BQVk7UUFFYixLQUFDLFNBQVMsS0FBYyxNQUFNLE9BQU87UUFDckMsS0FBQyxTQUFTLGNBQWMsTUFBTSxPQUFPLE9BQU87UUFDNUMsS0FBQyxTQUFTLGFBQWMsTUFBTSxPQUFPLE9BQU87UUFFNUMsS0FBQyxhQUFhLE1BQU0sS0FBQyxPQUFPO1FBQzVCLEtBQUMsT0FBTyxTQUFTLFVBQVUsTUFBTSxPQUFPLE9BQU87UUFDL0MsS0FBQyxPQUFPO1FBQ1IsS0FBQyxPQUFPLEdBQUcsb0JBQVU7O2dCQUFxQixTQUFROzt1QkFBcEIsS0FBQyxNQUFNOzs7UUFFckM7UUFDQSxLQUFLOzttQkFBa0I7O1FBQ3ZCLEtBQUs7O21CQUFrQixLQUFDOztRQUN4QixLQUFLOzttQkFBa0IsS0FBQzs7UUFDeEIsS0FBSywwQkFBZ0I7O21CQUFRLEtBQUMsU0FBUzs7UUFFdkMsS0FBQyxhQUFhLE9BQU8sS0FBQyxPQUFPO1FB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
