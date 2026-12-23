var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isArr: function (o) {return Array.isArray(o)}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var configrow

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let sds = kxk.sds

import kulur from "../../../kolor/kulur.js"

import theme from "../../theme/theme.js"

import config from "../../util/config.js"

import view from "../base/view.js"
import input from "../base/input.js"
import number from "../base/number.js"
import dropdown from "../base/dropdown.js"
import toggle from "../base/toggle.js"
import slider from "../base/slider.js"

import configfold from "./configfold.js"
import configtext from "./configtext.js"


configrow = (function ()
{
    _k_.extend(configrow, view)
    configrow["INFO"] = 2
    configrow["INDENT"] = 2
    configrow["ADD"] = 8
    function configrow (screen, path, spec, opt = {})
    {
        this.screen = screen
        this.path = path
        this.spec = spec
        this.opt = opt
    
        var id, _29_28_, _30_29_, _32_27_, _32_41_, _50_28_

        this["draw"] = this["draw"].bind(this)
        this["drawCaps"] = this["drawCaps"].bind(this)
        this["drawText"] = this["drawText"].bind(this)
        this["isResetCell"] = this["isResetCell"].bind(this)
        this["isRemoveCell"] = this["isRemoveCell"].bind(this)
        this["removeCol"] = this["removeCol"].bind(this)
        this["columnAt"] = this["columnAt"].bind(this)
        this["clear"] = this["clear"].bind(this)
        this["place"] = this["place"].bind(this)
        this["takesWheel"] = this["takesWheel"].bind(this)
        this["wantsChar"] = this["wantsChar"].bind(this)
        this["fieldWidth"] = this["fieldWidth"].bind(this)
        this["choices"] = this["choices"].bind(this)
        this["styleField"] = this["styleField"].bind(this)
        this["makeInput"] = this["makeInput"].bind(this)
        this["makeField"] = this["makeField"].bind(this)
        this["reset"] = this["reset"].bind(this)
        this["remove"] = this["remove"].bind(this)
        this["rename"] = this["rename"].bind(this)
        this["dropUnchangedName"] = this["dropUnchangedName"].bind(this)
        this["endRename"] = this["endRename"].bind(this)
        this["startRename"] = this["startRename"].bind(this)
        this["canRename"] = this["canRename"].bind(this)
        this["entryName"] = this["entryName"].bind(this)
        this["addItem"] = this["addItem"].bind(this)
        this["addEntry"] = this["addEntry"].bind(this)
        this["onEdit"] = this["onEdit"].bind(this)
        this["sync"] = this["sync"].bind(this)
        this["fill"] = this["fill"].bind(this)
        this["read"] = this["read"].bind(this)
        this["isEntry"] = this["isEntry"].bind(this)
        this["isText"] = this["isText"].bind(this)
        this["value"] = this["value"].bind(this)
        this["preset"] = this["preset"].bind(this)
        this["isChanged"] = this["isChanged"].bind(this)
        this["raw"] = this["raw"].bind(this)
        this["isBlank"] = this["isBlank"].bind(this)
        this["fold"] = this["fold"].bind(this)
        this["setCount"] = this["setCount"].bind(this)
        this["setClosed"] = this["setClosed"].bind(this)
        this["isClosed"] = this["isClosed"].bind(this)
        this["activate"] = this["activate"].bind(this)
        this["onHover"] = this["onHover"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["onWheel"] = this["onWheel"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["owns"] = this["owns"].bind(this)
        this["isInView"] = this["isInView"].bind(this)
        this["activeField"] = this["activeField"].bind(this)
        this["grabFocus"] = this["grabFocus"].bind(this)
        this["hasFocus"] = this["hasFocus"].bind(this)
        this["isNaming"] = this["isNaming"].bind(this)
        this["isOpen"] = this["isOpen"].bind(this)
        this["del"] = this["del"].bind(this)
        id = `config.${this.path.join('.')}`
        if (this.opt.type)
        {
            id = `${id}.${this.opt.type}`
        }
        configrow.__super__.constructor.call(this,this.screen,`${id}.row`)
        this.label = ((_29_28_=this.opt.label) != null ? _29_28_ : '')
        this.info = ((_30_29_=(this.spec != null ? this.spec.info : undefined)) != null ? _30_29_ : '')
        if (this.opt.type === 'add')
        {
            this.info = ''
        }
        this.type = ((_32_27_=this.opt.type) != null ? _32_27_ : ((_32_41_=(this.spec != null ? this.spec.type : undefined)) != null ? _32_41_ : configrow.guess(this.raw())))
        this.shown = true
        this.caps = false
        this.setColor('label',theme.config.label.fg)
        this.setColor('label_focus',theme.config.label.focus)
        this.setColor('label_hover',theme.config.label.hover)
        this.setColor('reset',theme.config.reset.fg)
        this.setColor('reset_hover',theme.config.reset.hover)
        this.setColor('info',theme.config.info.fg)
        this.setColor('info_focus',theme.config.info.focus)
        this.setColor('info_hover',theme.config.info.hover)
        this.setColor('field',theme.config.field.bg)
        this.setColor('field_focus',theme.config.field.focus)
        this.setColor('add',theme.config.entry.add)
        this.setColor('remove',theme.config.entry.remove)
        this.setColor('remove_hover',theme.config.entry.hover)
        this.field = ((_50_28_=this.opt.field) != null ? _50_28_ : this.makeField(id))
        this.sync()
    }

    configrow["guess"] = function (value)
    {
        if (typeof(value) === 'boolean')
        {
            return 'bool'
        }
        if (typeof(value) === 'number' && Number.isInteger(value))
        {
            return 'int'
        }
        if (_k_.isArr(value))
        {
            return 'words'
        }
        if (_k_.isObj(value))
        {
            return 'map'
        }
        return 'text'
    }

    configrow["split"] = function (text)
    {
        return text.split(/\s+/).filter(function (w)
        {
            return w.length
        })
    }

    configrow["parse"] = function (text)
    {
        return (/^-?\d+(\.\d+)?$/.test(text) ? parseFloat(text) : text)
    }

    configrow["clip"] = function (text, cols)
    {
        var segs

        if (kseg.width(text) <= cols)
        {
            return text
        }
        if (cols < 1)
        {
            return ''
        }
        segs = kseg(text)
        return kseg.str(segs.slice(0, typeof kseg.segiAtWidth(segs,cols - 1) === 'number' ? kseg.segiAtWidth(segs,cols - 1) : -1)) + '…'
    }

    configrow["wrap"] = function (text, cols, rows)
    {
        var lines, n, rest

        if (rows <= 1)
        {
            return [configrow.clip(text,cols)]
        }
        lines = []
        rest = configrow.split(text)
        while (rest.length && lines.length < rows - 1)
        {
            n = 1
            while (n < rest.length && kseg.width(rest.slice(0,n + 1).join(' ')) <= cols)
            {
                n += 1
            }
            lines.push(rest.splice(0,n).join(' '))
        }
        if (rest.length)
        {
            lines.push(rest.join(' '))
        }
        return lines.map(function (l)
        {
            return configrow.clip(l,cols)
        })
    }

    configrow["isName"] = function (name)
    {
        return name.length > 0 && !name.startsWith('|')
    }

    configrow.prototype["del"] = function ()
    {
        this.endRename()
        this.field.del()
        return this.unregister()
    }

    configrow.prototype["isOpen"] = function ()
    {
        return (typeof this.field.isOpen === "function" ? this.field.isOpen() : undefined) === true
    }

    configrow.prototype["isNaming"] = function ()
    {
        return (this.namer != null ? this.namer.hasFocus() : undefined) === true
    }

    configrow.prototype["hasFocus"] = function ()
    {
        return this.field.hasFocus() || this.isOpen() || this.isNaming()
    }

    configrow.prototype["grabFocus"] = function ()
    {
        return this.field.grabFocus()
    }

    configrow.prototype["activeField"] = function ()
    {
        return (this.isNaming() ? this.namer : this.field)
    }

    configrow.prototype["isInView"] = function ()
    {
        return !this.activeField().collapsed()
    }

    configrow.prototype["owns"] = function (popup)
    {
        return (popup.opt != null ? popup.opt.owner : undefined) === this.field
    }

    configrow.prototype["onKey"] = function (key, event)
    {
        return this.activeField().onKey(key,event)
    }

    configrow.prototype["onWheel"] = function (event)
    {
        return this.field.onWheel(event)
    }

    configrow.prototype["onMouse"] = function (event)
    {
        var ret

        ret = this.field.onMouse(event)
        if ((ret != null ? ret.redraw : undefined) || !this.namer)
        {
            return ret
        }
        return this.namer.onMouse(event) || ret
    }

    configrow.prototype["onHover"] = function (cell)
    {
        var changed, cross, over, reset

        over = (cell != null) && !this.collapsed() && (this.columnAt(cell) != null)
        cross = over && this.isRemoveCell(cell)
        reset = over && this.isResetCell(cell)
        changed = over !== this.over || cross !== this.overRemove || reset !== this.overReset
        this.over = over
        this.overRemove = cross
        this.overReset = reset
        this.field.over = over
        return changed
    }

    configrow.prototype["activate"] = function ()
    {
        switch (this.type)
        {
            case 'bool':
                return this.field.change(!(this.field.current()))

            case 'fold':
                return this.fold(!(this.isClosed()))

        }

    }

    configrow.prototype["isClosed"] = function ()
    {
        return this.field.closed === true
    }

    configrow.prototype["setClosed"] = function (closed)
    {
        return this.field.closed = closed
    }

    configrow.prototype["setCount"] = function (count)
    {
        return this.field.count = count
    }

    configrow.prototype["fold"] = function (closed)
    {
        return this.field.change(closed)
    }

    configrow.prototype["isBlank"] = function ()
    {
        return _k_.empty(this.field.current())
    }

    configrow.prototype["raw"] = function ()
    {
        return sds.get(config.data,this.path)
    }

    configrow["same"] = function (a, b)
    {
        var keys

        if (!(_k_.isObj(a)) || !(_k_.isObj(b)))
        {
            return (_k_.eql(a, b))
        }
        keys = Object.keys(a)
        return keys.length === Object.keys(b).length && keys.every(function (k)
        {
            return _k_.eql(a[k], b[k])
        })
    }

    configrow.prototype["isChanged"] = function ()
    {
        var value

        if (!(this.spec != null) || this.opt.parent)
        {
            return false
        }
        value = this.raw()
        if (!(this.spec.preset != null))
        {
            return !_k_.empty(value)
        }
        if (!(value != null) && this.type !== 'fold')
        {
            return false
        }
        return !configrow.same(value,this.preset())
    }

    configrow.prototype["preset"] = function ()
    {
        var value

        value = (this.spec != null ? this.spec.preset : undefined)
        if (this.type !== 'words')
        {
            return value
        }
        return (_k_.isStr(value) ? configrow.split(value) : ((value != null ? value : [])))
    }

    configrow.prototype["value"] = function ()
    {
        var _171_21_, _171_33_

        return ((_171_21_=this.raw()) != null ? _171_21_ : ((_171_33_=this.preset()) != null ? _171_33_ : ''))
    }

    configrow.prototype["isText"] = function ()
    {
        return _k_.in(this.type,['int','text','words','add'])
    }

    configrow.prototype["isEntry"] = function ()
    {
        return this.opt.entry === true && (this.spec != null)
    }

    configrow.prototype["read"] = function ()
    {
        var content

        content = this.field.current()
        switch (this.type)
        {
            case 'words':
                return configrow.split(content)

            case 'text':
            case 'int':
                return configrow.parse(content)

        }

        return content
    }

    configrow.prototype["fill"] = function (value)
    {
        if (this.type === 'words')
        {
            value = value.join(' ')
        }
        if (_k_.in(this.type,['int','text']))
        {
            value = String(value)
        }
        return this.field.set(value)
    }

    configrow.prototype["sync"] = function (force = false)
    {
        if (_k_.in(this.type,['fold','add','action']))
        {
            return
        }
        if (this.synced && !force && (this.field.hasFocus() && this.isText() || _k_.eql(this.read(), this.value())))
        {
            return
        }
        this.synced = true
        return this.fill(this.value())
    }

    configrow.prototype["onEdit"] = function ()
    {
        var value

        value = this.read()
        if (_k_.eql(value, this.value()))
        {
            return
        }
        if (value === '' && this.opt.entry)
        {
            return
        }
        if (value === '' && (this.spec != null))
        {
            value = undefined
        }
        return config.change(this.path,value)
    }

    configrow.prototype["addEntry"] = function ()
    {
        var fresh, name, path, _217_44_

        name = this.field.current().trim()
        if (!configrow.isName(name))
        {
            return null
        }
        if (this.spec.type === 'list')
        {
            return this.addItem(name)
        }
        path = this.path.concat([name])
        if (!(sds.get(config.data,path) != null))
        {
            this.field.set('')
            fresh = (this.spec.entry === 'words' ? [] : '')
            config.change(path,(((_217_44_=this.spec.value) != null ? _217_44_ : fresh)))
        }
        return path
    }

    configrow.prototype["addItem"] = function (text)
    {
        var index, items, value

        value = this.raw()
        items = (_k_.isArr(value) ? value : [])
        index = items.map(function (i)
        {
            return String(i)
        }).indexOf(text)
        if (index >= 0)
        {
            return this.path.concat([index])
        }
        this.field.set('')
        config.change(this.path,items.concat([text]))
        return this.path
    }

    configrow.prototype["entryName"] = function ()
    {
        return this.path[this.path.length - 1]
    }

    configrow.prototype["canRename"] = function ()
    {
        return this.isEntry() && !this.opt.item && this.columns.label.w >= configrow.ADD
    }

    configrow.prototype["startRename"] = function ()
    {
        if (!this.namer)
        {
            this.namer = new input(this.screen,`config.${this.path.join('.')}.name`)
            this.styleField(this.namer)
            this.namer.set(this.entryName())
            this.namer.state.moveCursors('eol')
        }
        return this.namer.grabFocus()
    }

    configrow.prototype["endRename"] = function ()
    {
        if (!this.namer)
        {
            return
        }
        this.namer.del()
        return this.namer = null
    }

    configrow.prototype["dropUnchangedName"] = function ()
    {
        if (this.namer && !this.isNaming() && this.namer.current() === this.entryName())
        {
            return this.endRename()
        }
    }

    configrow.prototype["rename"] = function ()
    {
        var key, map, name, parent, renamed, to, value

        name = this.namer.current().trim()
        if (name === this.entryName())
        {
            return this.path
        }
        parent = this.path.slice(0,-1)
        map = sds.get(config.data,parent)
        if (!configrow.isName(name) || (map[name] != null))
        {
            return null
        }
        renamed = {}
        for (key in map)
        {
            value = map[key]
            to = (key === this.entryName() ? name : key)
            renamed[to] = value
        }
        config.change(parent,renamed)
        return parent.concat([name])
    }

    configrow.prototype["remove"] = function ()
    {
        var entries, index, parent

        parent = this.path.slice(0,-1)
        entries = sds.get(config.data,parent)
        index = this.entryName()
        if (Object.keys(entries).length === 1)
        {
            return config.change(parent,undefined)
        }
        else if (_k_.isArr(entries))
        {
            return config.change(parent,entries.filter(function (v, i)
            {
                return i !== index
            }))
        }
        else
        {
            return config.change(this.path,undefined)
        }
    }

    configrow.prototype["reset"] = function ()
    {
        var value

        if (this.type === 'add')
        {
            return this.field.set('')
        }
        if (!(this.spec != null) || this.opt.entry)
        {
            return
        }
        value = this.preset()
        config.change(this.path,(((this.spec.preset != null) ? (_k_.clone(value)) : undefined)))
        this.sync(true)
        return this.synced = false
    }

    configrow.prototype["makeField"] = function (id)
    {
        var field

        if (this.type === 'fold')
        {
            field = new configfold(this.screen,id)
            field.plain = this.opt.inLabel
            field.on('fold',(function ()
            {
                return this.emit('fold',this)
            }).bind(this))
            return field
        }
        if (this.type === 'bool')
        {
            field = new toggle(this.screen,id)
            field.on('valueChange',this.onEdit)
            return field
        }
        if (this.type === 'slider')
        {
            field = new slider(this.screen,id,this.spec)
            field.on('valueChange',this.onEdit)
            return field
        }
        if (this.type === 'choice')
        {
            field = new dropdown(this.screen,id)
            field.setValues(this.choices())
            field.on('action',this.onEdit)
            return field
        }
        this.caps = this.type === 'int'
        field = new configtext(this.screen,id,(function ()
        {
            return this.makeInput(id)
        }).bind(this))
        field.setColor('bg',this.color.field)
        return field
    }

    configrow.prototype["makeInput"] = function (id)
    {
        var field, _324_58_

        if (this.type === 'int')
        {
            field = new number(this.screen,id,{min:(((_324_58_=(this.spec != null ? this.spec.min : undefined)) != null ? _324_58_ : 0)),max:(this.spec != null ? this.spec.max : undefined),percent:(this.spec != null ? this.spec.percent : undefined)})
            field.on('valueChange',this.onEdit)
        }
        else
        {
            field = new input(this.screen,id)
            field.on('action',(function (what)
            {
                if (what === 'change' && this.type !== 'add')
                {
                    return this.onEdit()
                }
            }).bind(this))
        }
        this.styleField(field)
        return field
    }

    configrow.prototype["styleField"] = function (field)
    {
        field.drawUnfocusedCursors = false
        field.setColor('bg_blur',this.color.field)
        return field.setColor('bg_focus',this.color.field_focus)
    }

    configrow.prototype["choices"] = function ()
    {
        var value, values, _341_114_

        values = (this.spec.choices === 'kulur.exts' ? kulur.exts.slice().sort() : configrow.split(String(((_341_114_=this.spec.choices) != null ? _341_114_ : ''))))
        value = this.value()
        if (!(_k_.in(value,values)) && value !== '')
        {
            values = [value].concat(values)
        }
        return values
    }

    configrow.prototype["fieldWidth"] = function (cols)
    {
        if (this.type === 'bool')
        {
            return _k_.min(cols,toggle.WIDTH)
        }
        if (this.type === 'int')
        {
            return _k_.min(cols,_k_.max(toggle.WIDTH,this.field.current().length + 2))
        }
        return cols
    }

    configrow.prototype["wantsChar"] = function (char)
    {
        if (this.type === 'int')
        {
            return _k_.in(char,'0123456789%')
        }
        return this.isText()
    }

    configrow.prototype["takesWheel"] = function (event)
    {
        return _k_.in(this.type,['int','slider','choice']) && this.field.cells.isInsideEvent(event)
    }

    configrow.prototype["place"] = function (x, y, cols, rows, cut, columns)
    {
        var column, fh, fx, least, nw, w, widened

        this.columns = columns
        this.cut = cut
        this.layout(x,y,cols,rows)
        least = (this.type === 'add' ? configrow.ADD : 1)
        column = (this.opt.inLabel && columns.label.w >= least ? columns.label : columns.value)
        w = this.fieldWidth(column.w)
        fx = x + column.x
        if (this.type === 'add' && column === columns.label)
        {
            fx += configrow.INDENT
            w -= configrow.INDENT
        }
        this.inset = this.opt.item || this.type === 'add' && column === columns.value
        if (this.inset)
        {
            fx += 1
            w = _k_.max(0,w - 1)
        }
        if (this.caps)
        {
            fx += 1
            w = _k_.max(0,w - 2)
        }
        fh = _k_.max(0,_k_.min(rows,1 - cut))
        widened = this.type === 'int' && (w > this.field.cells.cols && this.field.cells.cols > 0)
        this.field.layout(fx,y,w,fh)
        if (widened)
        {
            this.field.adjustView()
        }
        if (this.namer)
        {
            nw = (this.canRename() ? columns.label.w - configrow.INDENT - 1 : 0)
            return this.namer.layout(x + columns.label.x + configrow.INDENT,y,nw,((nw ? fh : 0)))
        }
    }

    configrow.prototype["clear"] = function ()
    {
        this.layout(0,0,0,0)
        this.field.layout(0,0,0,0)
        return (this.namer != null ? this.namer.layout(0,0,0,0) : undefined)
    }

    configrow.prototype["columnAt"] = function (cell)
    {
        var column, key, x, y

        ;[x,y] = this.cells.cellForScreen(cell)
        if (!this.cells.inside(x,y))
        {
            return null
        }
        var list = ['info','reset','value','label']
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            key = list[_a_]
            column = this.columns[key]
            if (column.w && x >= column.x)
            {
                if (key !== 'info' && y + this.cut >= 1)
                {
                    return null
                }
                return key
            }
        }
        return null
    }

    configrow.prototype["removeCol"] = function ()
    {
        return (this.opt.item ? this.columns.label.x + this.columns.label.w - 1 : this.columns.label.x)
    }

    configrow.prototype["isRemoveCell"] = function (cell)
    {
        return this.isEntry() && this.columnAt(cell) === 'label' && this.cells.cellForScreen(cell)[0] === this.removeCol()
    }

    configrow.prototype["isResetCell"] = function (cell)
    {
        return this.isChanged() && this.columnAt(cell) === 'reset' && this.cells.cellForScreen(cell)[0] === this.columns.reset.x
    }

    configrow.prototype["drawText"] = function (column, text, fg, rows = 1)
    {
        var line, seg, x, y

        if (!column.w)
        {
            return
        }
        var list = _k_.list(configrow.wrap(text,column.w,rows))
        for (y = 0; y < list.length; y++)
        {
            line = list[y]
            if (y < this.cut)
            {
                continue
            }
            x = column.x
            var list1 = _k_.list(kseg(line))
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                seg = list1[_b_]
                this.cells.set_ch_fg(x,y - this.cut,seg,fg)
                x += _k_.max(1,kseg.segWidth(seg))
            }
        }
    }

    configrow.prototype["drawCaps"] = function (field)
    {
        var bg, left, right, under

        bg = (field.hasFocus() ? this.color.field_focus : this.color.field)
        left = field.cells.x - this.cells.x - 1
        right = left + field.cells.cols + 1
        under = this.cells.get_bg(left,0)
        this.cells.set(left,0,'\ue0b6',bg,under)
        return this.cells.set(right,0,'\ue0b4',bg,under)
    }

    configrow.prototype["draw"] = function ()
    {
        var focus, info, label

        if (this.hidden() || this.collapsed())
        {
            return
        }
        focus = this.field.hasFocus() || this.isOpen()
        label = (focus ? this.color.label_focus : (this.over ? this.color.label_hover : this.color.label))
        info = (focus ? this.color.info_focus : (this.over ? this.color.info_hover : this.color.info))
        if (this.namer && !this.namer.collapsed())
        {
            this.drawCaps(this.namer)
            this.namer.draw()
        }
        else
        {
            this.drawText(this.columns.label,this.label,label)
        }
        this.drawText(this.columns.info,this.info,info,_k_.min(this.size,configrow.INFO))
        if (this.columns.reset.w && !this.cut && this.isChanged())
        {
            this.cells.set_ch_fg(this.columns.reset.x,0,'⮐',((this.overReset ? this.color.reset_hover : this.color.reset)))
        }
        if (this.isEntry() && this.over && this.columns.label.w && !this.cut)
        {
            this.cells.set_ch_fg(this.removeCol(),0,'✕',((this.overRemove ? this.color.remove_hover : this.color.remove)))
        }
        if (this.caps && !this.field.collapsed())
        {
            this.drawCaps(this.field)
        }
        if (this.inset && !this.field.collapsed())
        {
            this.cells.set(this.field.cells.x - this.cells.x - 1,0,' ',null,((this.field.hasFocus() ? this.color.field_focus : this.color.field)))
        }
        this.field.draw()
        if (this.type === 'add' && !this.field.collapsed())
        {
            return this.cells.set_ch_fg(this.field.cells.x - this.cells.x - 1,0,'+',this.color.add)
        }
    }

    return configrow
})()

export default configrow;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlncm93LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L21lbnUvY29uZmlncm93LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQVM7SUFBSzs7T0FDTCxZQUFUOztPQUNTLFlBQVo7O09BQ1ksYUFBWDs7T0FDVyxXQUFmO09BQW9CLFlBQXBCO09BQTBCLGFBQTFCO09BQWlDLGVBQWpDO09BQTBDLGFBQTFDO09BQWlELGFBQWpEOztPQUNlLGlCQUFBO09BQVcsaUJBQUE7OztBQUVoQyxhQUFEOzswQkFBVztJQVVQLFdBQUMsU0FBUTtJQUNULFdBQUMsV0FBUTtJQUNULFdBQUMsUUFBUTthQUVULFdBQUksUUFBUSxNQUFNLE1BQU07O1FBQXJCO1FBQVE7UUFBTTtRQUFNOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O1FBRW5CLGVBQWUsS0FBQyxLQUFLLEtBQUs7WUFDRyxLQUFDLElBQUk7O1lBQWxDLFFBQVEsTUFBTSxLQUFDLElBQUk7O2tEQUViLEtBQUMsVUFBVTtRQUVqQixLQUFDLGtCQUFRLEtBQUMsSUFBSSwyQkFBUTtRQUN0QixLQUFDLGtCQUFRLEtBQUMsZUFBRCxLQUFDLEtBQU0sdUNBQU87WUFDUixLQUFDLElBQUksU0FBUTs7WUFBNUIsS0FBQyxPQUFROztRQUNULEtBQUMsaUJBQVEsS0FBQyxJQUFJLHFDQUFPLEtBQUMsZUFBRCxLQUFDLEtBQU0sdUNBQU8sVUFBVSxNQUFNLEtBQUM7UUFDcEQsS0FBQyxRQUFRO1FBQ1QsS0FBQyxPQUFRO1FBRVQsS0FBQyxTQUFTLFFBQWUsTUFBTSxPQUFPLE1BQU07UUFDNUMsS0FBQyxTQUFTLGNBQWUsTUFBTSxPQUFPLE1BQU07UUFDNUMsS0FBQyxTQUFTLGNBQWUsTUFBTSxPQUFPLE1BQU07UUFDNUMsS0FBQyxTQUFTLFFBQWUsTUFBTSxPQUFPLE1BQU07UUFDNUMsS0FBQyxTQUFTLGNBQWUsTUFBTSxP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
