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
                return !r.collapsed()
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
            if (row.collapsed())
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
                over = (this.mouseCell != null) && row.cells.isInsideCell(row.cells.cellForScreen(this.mouseCell))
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
            if (!this.hasFocus())
            {
                this.grabFocus()
            }
            return {redraw:true}
        }
        return this.cells.isInsideEvent(event)
    }

    configview.prototype["onWheel"] = function (event)
    {
        var now, row, steps, _428_89_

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
        if ((row != null ? row.takesWheel() : undefined) && row.field.cells.isInsideEvent(event) && now - (((_428_89_=this.scrolled) != null ? _428_89_ : -Infinity)) > configview.QUIET)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlndmlldy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L2NvbmZpZ3ZpZXcua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBUzs7T0FDQSxZQUFaOztPQUNZLGFBQVg7O09BQ1csV0FBZjtPQUFvQixZQUFwQjtPQUEwQixhQUExQjs7T0FDZSxnQkFBQTtPQUFVLG9CQUFBOztPQUV6QixPQUFPLEtBQUssZ0JBQWdCLEtBQUssRUFBRSxLQUFJLEVBQUUsT0FBTzs7QUFFdEQsY0FBRDs7MkJBQVk7SUFTUixZQUFDLFFBQU87SUFDUixZQUFDLFFBQU87SUFDUixZQUFDLFVBQU87SUFDUixZQUFDLFVBQU87YUFFUixZQUFJLFFBQVE7O1FBQVQ7UUFBUTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OzttREFFRCxLQUFDLE9BQU87UUFFZCxLQUFDLFlBQVk7UUFDYixLQUFDLFVBQVk7UUFDYixLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUMsTUFBWTtRQUNiLEtBQUMsUUFBWTtRQUNiLEtBQUMsT0FBWTtRQUViLEtBQUMsU0FBUyxLQUFjLE1BQU0sT0FBTztRQUNyQyxLQUFDLFNBQVMsY0FBYyxNQUFNLE9BQU8sT0FBTztRQUM1QyxLQUFDLFNBQVMsYUFBYyxNQUFNLE9BQU8sT0FBTztRQUU1QyxLQUFDLGFBQWEsTUFBTSxLQUFDLE9BQU87UUFDNUIsS0FBQyxPQUFPLFNBQVMsVUFBVSxNQUFNLE9BQU8sT0FBTztRQUMvQyxLQUFDLE9BQU87UUFDUixLQUFDLE9BQU8sR0FBRyxvQkFBVTs7Z0JBQXFCLFNBQVE7O3VCQUFwQixLQUFDLE1BQU07OztRQUVyQztRQUNBLEtBQUs7O21CQUFrQjs7UUFDdkIsS0FBSzs7bUJBQWtCLEtBQUM7O1FBQ3hCLEtBQUs7O21CQUFrQixLQUFDOztRQUN4QixLQUFLLDBCQUFnQjs7bUJBQVEsS0FBQyxTQUFTOztRQUV2QyxLQUFDLGFBQWEsT0FBTyxLQUFDLE9BQU87UUFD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
