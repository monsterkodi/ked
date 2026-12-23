var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isArr: function (o) {return Array.isArray(o)}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var configrow

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let kstr = kxk.kstr
let sds = kxk.sds

import kulur from "../../../kolor/kulur.js"

import theme from "../../theme/theme.js"

import config from "../../util/config.js"
import syntax from "../../util/syntax.js"

import view from "../base/view.js"
import input from "../base/input.js"
import number from "../base/number.js"
import dropdown from "../base/dropdown.js"
import toggle from "../base/toggle.js"
import slider from "../base/slider.js"

import configfold from "./configfold.js"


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
    
        var id, _33_28_, _34_29_, _36_27_, _36_41_, _54_28_

        this["draw"] = this["draw"].bind(this)
        this["drawCaps"] = this["drawCaps"].bind(this)
        this["drawValue"] = this["drawValue"].bind(this)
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
        this["edit"] = this["edit"].bind(this)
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
        this["put"] = this["put"].bind(this)
        this["isBlank"] = this["isBlank"].bind(this)
        this["current"] = this["current"].bind(this)
        this["fold"] = this["fold"].bind(this)
        this["setCount"] = this["setCount"].bind(this)
        this["setClosed"] = this["setClosed"].bind(this)
        this["isClosed"] = this["isClosed"].bind(this)
        this["activate"] = this["activate"].bind(this)
        this["onHover"] = this["onHover"].bind(this)
        this["isInBox"] = this["isInBox"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["onWheel"] = this["onWheel"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["owns"] = this["owns"].bind(this)
        this["isInView"] = this["isInView"].bind(this)
        this["activeField"] = this["activeField"].bind(this)
        this["grabFocus"] = this["grabFocus"].bind(this)
        this["hasFocus"] = this["hasFocus"].bind(this)
        this["isNaming"] = this["isNaming"].bind(this)
        this["isActive"] = this["isActive"].bind(this)
        this["del"] = this["del"].bind(this)
        id = `config.${this.path.join('.')}`
        if (this.opt.type)
        {
            id = `${id}.${this.opt.type}`
        }
        configrow.__super__.constructor.call(this,this.screen,`${id}.row`)
        this.id = id
        this.text = ''
        this.box = {x:0,y:0,w:0,h:0}
        this.label = ((_33_28_=this.opt.label) != null ? _33_28_ : '')
        this.info = ((_34_29_=(this.spec != null ? this.spec.info : undefined)) != null ? _34_29_ : '')
        if (this.opt.type === 'add')
        {
            this.info = ''
        }
        this.type = ((_36_27_=this.opt.type) != null ? _36_27_ : ((_36_41_=(this.spec != null ? this.spec.type : undefined)) != null ? _36_41_ : configrow.guess(this.raw())))
        this.shown = true
        this.caps = this.type === 'int'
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
        this.field = ((_54_28_=this.opt.field) != null ? _54_28_ : this.makeField())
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
        ;(this.field != null ? this.field.del() : undefined)
        return this.unregister()
    }

    configrow.prototype["isActive"] = function ()
    {
        return (this.field != null) && (this.field.hasFocus() || (typeof this.field.isOpen === "function" ? this.field.isOpen() : undefined) === true)
    }

    configrow.prototype["isNaming"] = function ()
    {
        return (this.namer != null ? this.namer.hasFocus() : undefined) === true
    }

    configrow.prototype["hasFocus"] = function ()
    {
        return this.isActive() || this.isNaming()
    }

    configrow.prototype["grabFocus"] = function ()
    {
        return this.edit().grabFocus()
    }

    configrow.prototype["activeField"] = function ()
    {
        return (this.isNaming() ? this.namer : this.field)
    }

    configrow.prototype["isInView"] = function ()
    {
        var field

        field = this.activeField()
        return (field ? !field.collapsed() : (this.box.w > 0 && this.box.h > 0))
    }

    configrow.prototype["owns"] = function (popup)
    {
        return (this.field != null) && (popup.opt != null ? popup.opt.owner : undefined) === this.field
    }

    configrow.prototype["onKey"] = function (key, event)
    {
        var field, _118_31_

        field = ((_118_31_=this.activeField()) != null ? _118_31_ : this.edit())
        return field.onKey(key,event)
    }

    configrow.prototype["onWheel"] = function (event)
    {
        return (this.field != null ? this.field.onWheel(event) : undefined)
    }

    configrow.prototype["onMouse"] = function (event)
    {
        var ret

        if (!this.field && !event.handled && this.isInBox(event.cell))
        {
            this.edit()
        }
        ret = (this.field != null ? this.field.onMouse(event) : undefined)
        if ((ret != null ? ret.redraw : undefined) || !this.namer)
        {
            return ret
        }
        return this.namer.onMouse(event) || ret
    }

    configrow.prototype["isInBox"] = function (cell)
    {
        var x, y

        ;[x,y] = cell
        return (this.box.x <= x && x < this.box.x + this.box.w) && (this.box.y <= y && y < this.box.y + this.box.h)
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
        if (this.field)
        {
            this.field.over = over
        }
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

    configrow.prototype["current"] = function ()
    {
        return (this.field ? this.field.current() : this.text)
    }

    configrow.prototype["isBlank"] = function ()
    {
        return _k_.empty(this.current())
    }

    configrow.prototype["put"] = function (value)
    {
        this.text = value
        return (this.field != null ? this.field.set(value) : undefined)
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
        var _196_21_, _196_33_

        return ((_196_21_=this.raw()) != null ? _196_21_ : ((_196_33_=this.preset()) != null ? _196_33_ : ''))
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

        content = this.current()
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
        return this.put(value)
    }

    configrow.prototype["sync"] = function (force = false)
    {
        if (_k_.in(this.type,['fold','add','action']))
        {
            return
        }
        if (this.synced && !force && (this.isActive() && this.isText() || _k_.eql(this.read(), this.value())))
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
        var fresh, name, path, _242_44_

        name = this.current().trim()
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
            this.put('')
            fresh = (this.spec.entry === 'words' ? [] : '')
            config.change(path,(((_242_44_=this.spec.value) != null ? _242_44_ : fresh)))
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
        this.put('')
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
            return this.put('')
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

    configrow.prototype["makeField"] = function ()
    {
        var field

        if (this.type === 'fold')
        {
            field = new configfold(this.screen,this.id)
            field.plain = this.opt.inLabel
            field.on('fold',(function ()
            {
                return this.emit('fold',this)
            }).bind(this))
            return field
        }
        if (this.type === 'bool')
        {
            field = new toggle(this.screen,this.id)
            field.on('valueChange',this.onEdit)
            return field
        }
        if (this.type === 'slider')
        {
            field = new slider(this.screen,this.id,this.spec)
            field.on('valueChange',this.onEdit)
            return field
        }
        if (this.type === 'choice')
        {
            field = new dropdown(this.screen,this.id)
            field.setValues(this.choices())
            field.setColor('bg',this.color.field)
            field.setColor('focus_bg',this.color.field_focus)
            field.on('action',this.onEdit)
            return field
        }
        return null
    }

    configrow.prototype["edit"] = function ()
    {
        var _349_60_

        if (this.field)
        {
            return this.field
        }
        if (this.type === 'int')
        {
            this.field = new number(this.screen,this.id,{min:(((_349_60_=(this.spec != null ? this.spec.min : undefined)) != null ? _349_60_ : 0)),max:(this.spec != null ? this.spec.max : undefined),percent:(this.spec != null ? this.spec.percent : undefined)})
            this.field.on('valueChange',this.onEdit)
        }
        else
        {
            this.field = new input(this.screen,this.id)
            this.field.on('action',(function (what)
            {
                if (what === 'change' && this.type !== 'add')
                {
                    return this.onEdit()
                }
            }).bind(this))
        }
        this.styleField(this.field)
        this.field.set(this.text)
        this.field.layout(this.box.x,this.box.y,this.box.w,this.box.h)
        return this.field
    }

    configrow.prototype["styleField"] = function (field)
    {
        field.drawUnfocusedCursors = false
        field.setColor('bg_blur',this.color.field)
        return field.setColor('bg_focus',this.color.field_focus)
    }

    configrow.prototype["choices"] = function ()
    {
        var value, values, _368_114_

        values = (this.spec.choices === 'kulur.exts' ? kulur.exts.slice().sort() : configrow.split(String(((_368_114_=this.spec.choices) != null ? _368_114_ : ''))))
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
            return _k_.min(cols,_k_.max(toggle.WIDTH,this.current().length + 2))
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
        return _k_.in(this.type,['int','slider','choice']) && this.isInBox(event.cell)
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
        widened = this.type === 'int' && (w > this.box.w && this.box.w > 0)
        this.box = {x:fx,y:y,w:w,h:fh}
        ;(this.field != null ? this.field.layout(fx,y,w,fh) : undefined)
        if (this.field && widened)
        {
            this.field.state.adjustViewForMainCursor()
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
        this.box = {x:0,y:0,w:0,h:0}
        ;(this.field != null ? this.field.layout(0,0,0,0) : undefined)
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

    configrow.prototype["drawValue"] = function ()
    {
        var classes, i, left, right, seg, segl, w, x, _468_20_

        segl = kseg(this.text)
        if (this.drawn !== this.text)
        {
            this.drawn = this.text
            this.syntax = ((_468_20_=this.syntax) != null ? _468_20_ : new syntax(`${this.id}.syntax`))
            this.syntax.setSegls([segl])
        }
        classes = this.syntax.getClasses(0)
        left = this.box.x - this.cells.x
        right = left + this.box.w
        x = left
        var list = _k_.list(segl)
        for (i = 0; i < list.length; i++)
        {
            seg = list[i]
            w = _k_.max(1,kseg.segWidth(seg))
            if (x + w > right)
            {
                break
            }
            this.cells.add_scaled(x,0,seg,this.syntax.getColor(i,0,classes[i]),this.color.field,1,0)
            x += w
        }
        if (x < right)
        {
            return this.cells.bg_fill(x,0,right - 1,0,this.color.field)
        }
    }

    configrow.prototype["drawCaps"] = function (x, cols, focus)
    {
        var bg, left, right, under

        bg = (focus ? this.color.field_focus : this.color.field)
        left = x - this.cells.x - 1
        right = left + cols + 1
        under = this.cells.get_bg(left,0)
        this.cells.set(left,0,'\ue0b6',bg,under)
        return this.cells.set(right,0,'\ue0b4',bg,under)
    }

    configrow.prototype["draw"] = function ()
    {
        var boxed, focus, info, inset, label

        if (this.hidden() || this.collapsed())
        {
            return
        }
        focus = this.isActive()
        boxed = this.box.w > 0 && this.box.h > 0
        inset = this.box.x - this.cells.x - 1
        label = (focus ? this.color.label_focus : (this.over ? this.color.label_hover : this.color.label))
        info = (focus ? this.color.info_focus : (this.over ? this.color.info_hover : this.color.info))
        if (this.namer && !this.namer.collapsed())
        {
            this.drawCaps(this.namer.cells.x,this.namer.cells.cols,this.namer.hasFocus())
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
        if (this.caps && boxed)
        {
            this.drawCaps(this.box.x,this.box.w,focus)
        }
        if (this.inset && boxed)
        {
            this.cells.set(inset,0,' ',null,((focus ? this.color.field_focus : this.color.field)))
        }
        if (!this.field && boxed && !_k_.empty(kstr.colorRanges(this.text)))
        {
            this.edit()
        }
        if (this.field)
        {
            this.field.draw()
        }
        else if (boxed)
        {
            this.drawValue()
        }
        if (this.type === 'add' && boxed)
        {
            return this.cells.set_ch_fg(inset,0,'+',this.color.add)
        }
    }

    return configrow
})()

export default configrow;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlncm93LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L21lbnUvY29uZmlncm93LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQVM7SUFBSztJQUFLOztPQUNWLFlBQVQ7O09BQ1MsWUFBWjs7T0FDWSxhQUFYO09BQWtCLGFBQWxCOztPQUNXLFdBQWY7T0FBb0IsWUFBcEI7T0FBMEIsYUFBMUI7T0FBaUMsZUFBakM7T0FBMEMsYUFBMUM7T0FBaUQsYUFBakQ7O09BQ2UsaUJBQUE7OztBQUVyQixhQUFEOzswQkFBVztJQVVQLFdBQUMsU0FBUTtJQUNULFdBQUMsV0FBUTtJQUNULFdBQUMsUUFBUTthQUVULFdBQUksUUFBUSxNQUFNLE1BQU07O1FBQXJCO1FBQVE7UUFBTTtRQUFNOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztRQUVuQixlQUFlLEtBQUMsS0FBSyxLQUFLO1lBQ0csS0FBQyxJQUFJOztZQUFsQyxRQUFRLE1BQU0sS0FBQyxJQUFJOztrREFFYixLQUFDLFVBQVU7UUFFakIsS0FBQyxLQUFRO1FBQ1QsS0FBQyxPQUFRO1FBQ1QsS0FBQyxPQUFRLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUU7UUFFdkIsS0FBQyxrQkFBUSxLQUFDLElBQUksMkJBQVE7UUFDdEIsS0FBQyxrQkFBUSxLQUFDLGVBQUQsS0FBQyxLQUFNLHVDQUFPO1lBQ1IsS0FBQyxJQUFJLFNBQVE7O1lBQTVCLEtBQUMsT0FBUTs7UUFDVCxLQUFDLGlCQUFRLEtBQUMsSUFBSSxxQ0FBTyxLQUFDLGVBQUQsS0FBQyxLQUFNLHVDQUFPLFVBQVUsTUFBTSxLQUFDO1FBQ3BELEtBQUMsUUFBUTtRQUNULEtBQUMsT0FBUSxLQUFDLFNBQVE7UUFFbEIsS0FBQyxTQUFTLFFBQWUsTUFBTSxPQUFPLE1BQU07UUFDNUMsS0FBQyxTQUFTLGNBQWUsTUFBTSxPQUFPLE1BQU07UUFDNUMsS0FBQyxTQUFTLGNBQWUsTUFBTSxPQUFPLE1BQU07UUFDNUMsS0FBQyxTQUFTLFFBQWUsTUFBTSxPQUFPLE1BQU07UUFDNUMsS0FBQyxTQUFTLGNBQWUsTUFBTSxPQUFPLE1BQU07UUFDNUMsS0FBQyxTQUFTLE9BQWUsTUFBTSxPQUFPLEtBQUs7UUFDM0MsS0FBQyxTQUFTLGFBQWUsTUFBTSxPQUFPLEtBQUs7UUFDM0MsS0FBQyxTQUFTLGFBQWUsTUFBTSxPQUFPLEtBQUs7UUFDM0MsS0FBQyxTQUFTLFFBQWUsTUFBTSxPQUFPLE1BQU07UUFDNUMsS0FBQyxTQUFTLGNBQWUsTUFBTSxPQUFPLE1BQU07UUFDNUMsS0FBQyxTQUFTLE1BQWUsTUFBTSxPQUFPLE1BQU07UUFDNUMsS0FBQyxTQUFTLFNBQWUsTUFBTSxPQUFPLE1BQU07UUFDNUMsS0FBQyxTQUFTLGVBQWUsTUFBTSxPQUFPLE1BQU07UUFFNUMsS0FBQyxrQkFBUSxLQUFDLElBQUksMkJBQVEsS0FBQztRQUN2QixLQUFDOzs7SUFFTCxXQUFDLG9CQUFPOzttQkFFUyxXQUFTOzttQkFBcEI7O21CQUNXLFdBQVMsWUFBYSxPQUFPLFVBQVU7O21CQUFsRDs7WUFDb0IsVUFBVDs7bUJBQVg7O1lBQ29CLFVBQVQ7O21CQUFYOztlQUNGOzs7SUFFSixXQUFDLG9CQUFPOztlQUFRLEtBQUssTUFBTSxPQUFPLGlCQUFROzttQkFBTSxFQUFFOzs7O0lBRWxELFdBQUMsb0JBQU87O2dCQUFRLGtCQUFrQixLQUFLLFFBQVEsV0FBVyxRQUFROzs7SUFFbEUsV0FBQyxtQkFBTSxNQUFLOzs7O1lBRUUsS0FBSyxNQUFNLFNBQVM7O21CQUE1Qjs7WUFDUSxPQUFPOzttQkFBZjs7UUFDRixPQUFPLEtBQUs7ZUFDWixLQUFLLElBQUksV0FBSyxVQUFJLEtBQUssWUFBWSxLQUFLLE9BQUssa0JBQTNCLEtBQUssWUFBWSxLQUFLLE9BQUssWUFBTzs7O0lBRXhELFdBQUMsbUJBQU0sTUFBSyxNQUFLOzs7O1lBRW9CLFFBQVE7O29CQUF0QyxVQUFVLEtBQUssS0FBSzs7UUFFdkI7UUFDQSxPQUFRLFVBQVUsTUFBTTtlQUVsQixLQUFLLFVBQVcsTUFBTSxTQUFTLE9BQUs7O1lBQ3RDLElBQUk7bUJBQ0UsSUFBSSxLQUFLLFVBQVcsS0FBSyxNQUFNLEtBQUssTUFBTSxFQUFFLElBQUUsR0FBRyxLQUFLLFNBQVM7O2dCQUNqRSxLQUFLOztZQUNULE1BQU0sS0FBSyxLQUFLLE9BQU8sRUFBRSxHQUFHLEtBQUs7O1lBRVIsS0FBSzs7WUFBbEMsTUFBTSxLQUFLLEtBQUssS0FBSzs7ZUFDckIsTUFBTSxjQUFLOzttQkFBTSxVQUFVLEtBQUssRUFBRTs7OztJQUV0QyxXQUFDLHFCQUFROztlQUFRLEtBQUssU0FBUyxNQUFVLEtBQUssV0FBVzs7O3lCQUV6RDs7UUFFSSxLQUFDO1VBQ0QsS0FBQyxnQkFBRCxLQUFDLE1BQU87ZUFDUixLQUFDOzs7eUJBSUw7O2dCQUFjLEtBQUMsbUJBQVksS0FBQyxNQUFNLHNCQUFjLEtBQUMsTUFBTSx3QkFBUCxLQUFDLE1BQU0sMEJBQWE7Ozt5QkFDcEU7O2dCQUFjLEtBQUMsZ0JBQUQsS0FBQyxNQUFPLDRCQUFjOzs7eUJBQ3BDOztlQUFjLEtBQUMsY0FBYyxLQUFDOzs7eUJBQzlCOztlQUFjLEtBQUMsT0FBTzs7O3lCQUV0Qjs7Z0JBQWdCLEtBQUMsYUFBYSxLQUFDLFFBQVEsS0FBQzs7O3lCQUV4Qzs7OztRQUVJLFFBQVEsS0FBQztnQkFDVCxTQUFZLE1BQU0sZUFBZSxLQUFDLElBQUksSUFBSSxLQUFNLEtBQUMsSUFBSSxJQUFJOzs7eUJBRTdELG1CQUFNOztnQkFBUyxLQUFDLG1CQUFXLE1BQU0sY0FBTixNQUFNLElBQUssdUJBQVMsS0FBQzs7O3lCQUVoRCxvQkFBTyxLQUFJOzs7O1FBRVAsbUJBQVEsS0FBQyxvQ0FBZ0IsS0FBQztlQUMxQixNQUFNLE1BQU0sSUFBSTs7O3lCQUVwQixzQkFBUzs7Z0JBQVMsS0FBQyxnQkFBRCxLQUFDLE1BQU8sUUFBUTs7O3lCQUVsQyxzQkFBUzs7OzthQUVVLEtBQUMsVUFBYyxNQUFNLFdBQVksS0FBQyxRQUFRLE1BQU07O1lBQS9ELEtBQUM7O1FBRUQsT0FBTSxLQUFDLGdCQUFELEtBQUMsTUFBTyxRQUFRO2FBQ2IsY0FBQSxJQUFLLHdCQUFjLEtBQUM7O21CQUEzQjs7ZUFDRixLQUFDLE1BQU0sUUFBUSxVQUFVOzs7eUJBRTdCLHNCQUFTOzs7O1VBRUosRUFBRSxLQUFLO2dCQUNSLEtBQUMsSUFBSSxLQUFLLEtBQUEsSUFBSSxLQUFDLElBQUksSUFBRSxLQUFDLElBQUksT0FBTSxLQUFDLElBQUksS0FBSyxLQUFBLElBQUksS0FBQyxJQUFJLElBQUUsS0FBQyxJQUFJOzs7eUJBRTlELHNCQUFTOzs7O1FBRUwsUUFBUSxrQkFBYyxLQUFDLGdCQUFnQixLQUFDLFNBQVM7UUFDakQsUUFBUSxRQUFTLEtBQUMsYUFBYTtRQUMvQixRQUFRLFFBQVMsS0FBQyxZQUFZO1FBRTlCLFVBQVUsU0FBUSxLQUFDLFFBQVEsVUFBUyxLQUFDLGNBQWMsVUFBUyxLQUFDO1FBRTdELEtBQUMsT0FBYTtRQUNkLEtBQUMsYUFBYTtRQUNkLEtBQUMsWUFBYTtZQUNRLEtBQUM7O1lBQXZCLEtBQUMsTUFBTSxPQUFPOztlQUNkOzs7eUJBRUo7O2dCQUVXLEtBQUM7O2lCQUNKO3VCQUFTLEtBQUMsTUFBTSxTQUFXLEtBQUMsTUFBTTs7aUJBQ2xDO3VCQUFTLEtBQUMsT0FBUyxLQUFDOzs7Ozs7eUJBSTVCOztlQUFhLEtBQUMsTUFBTSxXQUFVOzs7eUJBQzlCLHdCQUFXOztlQUFVLEtBQUMsTUFBTSxTQUFTOzs7eUJBQ3JDLHVCQUFZOztlQUFTLEtBQUMsTUFBTSxRQUFROzs7eUJBQ3BDLG1CQUFXOztlQUFVLEtBQUMsTUFBTSxPQUFPOzs7eUJBSW5DOztnQkFBWSxLQUFDLFFBQVEsS0FBQyxNQUFNLFlBQVksS0FBQzs7O3lCQUN6Qzs7eUJBQWtCLEtBQUM7Ozt5QkFFbkIsa0JBQUs7O1FBRUQsS0FBQyxPQUFPO2dCQUNSLEtBQUMsZ0JBQUQsS0FBQyxNQUFPLElBQUk7Ozt5QkFFaEI7O2VBQVEsSUFBSSxJQUFJLE9BQU8sS0FBSyxLQUFDOzs7SUFFN0IsV0FBQyxtQkFBTSxHQUFFOzs7O2NBRW9CLFVBQUwsU0FBdUIsVUFBTDs7NEJBQW5DLEdBQU07O1FBQ1QsT0FBTyxPQUFPLEtBQUs7ZUFDbkIsS0FBSyxXQUFVLE9BQU8sS0FBSyxHQUFHLFVBQVcsS0FBSyxnQkFBTzs7MkJBQU0sRUFBRSxJQUFPLEVBQUU7Ozs7eUJBRTFFOzs7O2NBRW1CLEtBQUMsaUJBQVMsS0FBQyxJQUFJOzttQkFBNUI7O1FBRUYsUUFBUSxLQUFDO2NBQ1ksS0FBQyxLQUFLOzs4QkFBbkI7O2NBQ08sa0JBQVcsS0FBQyxTQUFROzttQkFBakM7O2dCQUNFLFVBQVUsS0FBSyxNQUFNLEtBQUM7Ozt5QkFFOUI7Ozs7UUFFSSxTQUFRLEtBQUMsZUFBRCxLQUFDLEtBQU07WUFDSixLQUFDLFNBQVE7O21CQUFsQjs7Z0JBQ08sVUFBVCxTQUFlLFVBQVUsTUFBTSxXQUFVLGdCQUFBOzs7eUJBRTdDOzs7OzBCQUFVLEtBQUMsdUNBQVEsS0FBQywrQkFBVzs7O3lCQUUvQjs7c0JBQVksS0FBQyxNQUFTLE1BQU0sT0FBTyxRQUFROzs7eUJBQzNDOztlQUFZLEtBQUMsSUFBSSxVQUFTLFNBQVMsS0FBQzs7O3lCQUVwQzs7OztRQUVJLFVBQVUsS0FBQztnQkFFSixLQUFDOztpQkFDSjt1QkFBaUIsVUFBVSxNQUFNOztpQkFDakM7aUJBQU87dUJBQVUsVUFBVSxNQUFNOzs7O2VBRXJDOzs7eUJBRUosbUJBQU07O1lBRXdCLEtBQUMsU0FBUTs7WUFBbkMsUUFBUSxNQUFNLEtBQUs7O21CQUNPLEtBQUMsTUFBUyxNQUFNOztZQUExQyxRQUFRLE9BQU87O2VBQ2YsS0FBQyxJQUFJOzs7eUJBRVQsbUJBQU0sUUFBTTs7bUJBRUYsS0FBQyxNQUFTLE9BQU8sTUFBTTs7OztZQUN2QixLQUFDLFdBQWUsVUFBVyxLQUFDLGNBQWUsS0FBQyxvQkFBWSxLQUFDLFFBQVcsS0FBQzs7OztRQUMzRSxLQUFDLFNBQVM7ZUFDVixLQUFDLEtBQUssS0FBQzs7O3lCQUVYOzs7O1FBRUksUUFBUSxLQUFDO29CQUNILE9BQVUsS0FBQzs7OztZQUNYLFVBQVMsTUFBTyxLQUFDLElBQUk7Ozs7WUFDTixVQUFTLE9BQU8sS0FBQzs7WUFBdEMsUUFBUTs7ZUFDUixPQUFPLE9BQU8sS0FBQyxLQUFLOzs7eUJBRXhCOzs7O1FBRUksT0FBTyxLQUFDLFVBQVU7YUFDSixVQUFVLE9BQU87O21CQUE3Qjs7WUFDaUIsS0FBQyxLQUFLLFNBQVE7O21CQUEvQixLQUFDLFFBQVE7O1FBRVgsT0FBTyxLQUFDLEtBQUssUUFBUTtjQUNkLElBQUksSUFBSSxPQUFPLEtBQUs7O1lBQ3ZCLEtBQUMsSUFBSTtZQUNMLFNBQVEsS0FBQyxLQUFLLFVBQVMsZUFBZTtZQUN0QyxPQUFPLE9BQU8saUJBQU0sS0FBQyxLQUFLLDRCQUFROztlQUN0Qzs7O3lCQUVKLHNCQUFTOzs7O1FBRUwsUUFBUSxLQUFDO1FBQ1QsU0FBaUIsVUFBVCxTQUFlO1FBQ3ZCLFFBQVEsTUFBTSxjQUFLOzttQkFBTSxPQUFPO1dBQUksUUFBUTtZQUNqQixTQUFTOzttQkFBbEMsS0FBQyxLQUFLLFFBQVE7O1FBRWhCLEtBQUMsSUFBSTtRQUNMLE9BQU8sT0FBTyxLQUFDLEtBQUssTUFBTSxRQUFRO2VBQ2xDLEtBQUM7Ozt5QkFFTDs7ZUFBYyxLQUFDLEtBQUssS0FBQyxLQUFLLFNBQU87Ozt5QkFFakM7O2VBQWMsS0FBQyxjQUFrQixLQUFDLElBQUksUUFBUyxLQUFDLFFBQVEsTUFBTSxLQUFLLFVBQVU7Ozt5QkFFN0U7O2FBRVcsS0FBQzs7WUFDSixLQUFDLFlBQVksTUFBTSxLQUFDLGlCQUFpQixLQUFDLEtBQUssS0FBSztZQUNoRCxLQUFDLFdBQVcsS0FBQztZQUNiLEtBQUMsTUFBTSxJQUFJLEtBQUM7WUFDWixLQUFDLE1BQU0sTUFBTSxZQUFZOztlQUM3QixLQUFDLE1BQU07Ozt5QkFFWDs7YUFFYyxLQUFDOzs7O1FBQ1gsS0FBQyxNQUFNO2VBQ1AsS0FBQyxRQUFROzs7eUJBRWI7O1lBQXNDLEtBQUMsVUFBYyxLQUFDLGNBQWUsS0FBQyxNQUFNLGNBQWEsS0FBQzs7bUJBQXBFLEtBQUM7Ozs7eUJBRXZCOzs7O1FBRUksT0FBTyxLQUFDLE1BQU0sVUFBVTtZQUNiLFNBQVEsS0FBQzs7bUJBQWxCLEtBQUM7O1FBRUgsU0FBUyxLQUFDLEtBQUssTUFBTSxFQUFFO1FBQ3ZCLE1BQVMsSUFBSSxJQUFJLE9BQU8sS0FBSzthQUNmLFVBQVUsT0FBTyxVQUFTLElBQUk7O21CQUExQzs7UUFFRjthQUNJLE9BQWE7O1lBQVQsUUFBUztZQUNiLE1BQUssUUFBTyxLQUFDLGNBQWMsT0FBTztZQUNsQyxRQUFRLE1BQU07O1FBRWxCLE9BQU8sT0FBTyxPQUFPO2VBQ3JCLE9BQU8sUUFBUTs7O3lCQUVuQjs7OztRQUVJLFNBQVUsS0FBQyxLQUFLLE1BQU0sRUFBRTtRQUN4QixVQUFVLElBQUksSUFBSSxPQUFPLEtBQUs7UUFDOUIsUUFBVSxLQUFDO1lBR1AsT0FBTyxLQUFLLFNBQVMsV0FBVTs7bUJBQUksT0FBTyxPQUFPLE9BQU87O2lCQUM3QyxVQUFYOzttQkFBbUMsT0FBTyxPQUFPLE9BQU8sUUFBUSxpQkFBUSxHQUFFOzt1QkFBTSxNQUFLOzs7OzttQkFDbEQsT0FBTyxPQUFPLEtBQUMsS0FBSzs7Ozt5QkFFL0Q7Ozs7WUFFaUIsS0FBQyxTQUFROzttQkFBcEIsS0FBQyxJQUFJOztjQUNHLEtBQUMsaUJBQVMsS0FBQyxJQUFJOzs7O1FBQ3pCLFFBQVEsS0FBQztRQUNULE9BQU8sT0FBTyxLQUFDLFFBQU0sS0FBQyxLQUFLLDZCQUFpQixVQUFTO1FBQ3JELEtBQUMsS0FBSztlQUNOLEtBQUMsU0FBUzs7O3lCQUlkOzs7O1lBRU8sS0FBQyxTQUFROztZQUNSLFlBQVksV0FBVyxLQUFDLE9BQU8sS0FBQztZQUNoQyxNQUFNLFFBQVEsS0FBQyxJQUFJO1lBQ25CLE1BQU0sR0FBRzs7dUJBQVUsS0FBQyxLQUFLLE9BQU87O21CQUM5Qjs7WUFFSCxLQUFDLFNBQVE7O1lBQ1IsWUFBWSxPQUFPLEtBQUMsT0FBTyxLQUFDO1lBQzVCLE1BQU0sR0FBRyxjQUFjLEtBQUM7bUJBQ3RCOztZQUVILEtBQUMsU0FBUTs7WUFDUixZQUFZLE9BQU8sS0FBQyxPQUFPLEtBQUMsR0FBRyxLQUFDO1lBQ2hDLE1BQU0sR0FBRyxjQUFjLEtBQUM7bUJBQ3RCOztZQUVILEtBQUMsU0FBUTs7WUFDUixZQUFZLFNBQVMsS0FBQyxPQUFPLEtBQUM7WUFDOUIsTUFBTSxVQUFVLEtBQUM7WUFDakIsTUFBTSxTQUFTLEtBQVcsS0FBQyxNQUFNO1lBQ2pDLE1BQU0sU0FBUyxXQUFXLEtBQUMsTUFBTTtZQUNqQyxNQUFNLEdBQUcsU0FBUyxLQUFDO21CQUNqQjs7ZUFFTjs7O3lCQUVKOzs7O1lBRWdCLEtBQUM7O21CQUFYLEtBQUM7O1lBRUEsS0FBQyxTQUFROztZQUNSLEtBQUMsWUFBWSxPQUFPLEtBQUMsT0FBTyxLQUFDLElBQUcsaUJBQUssS0FBQyxlQUFELEtBQUMsS0FBTSx1Q0FBTSxJQUFHLEtBQUksS0FBQyxlQUFELEtBQUMsS0FBTSxpQkFBSSxTQUFRLEtBQUMsZUFBRCxLQUFDLEtBQU07WUFDbkYsS0FBQyxNQUFNLEdBQUcsY0FBYyxLQUFDOzs7O1lBRXpCLEtBQUMsWUFBWSxNQUFNLEtBQUMsT0FBTyxLQUFDO1lBQzVCLEtBQUMsTUFBTSxHQUFHLG9CQUFVOztvQkFBc0IsU0FBUSxZQUFhLEtBQUMsU0FBUTs7MkJBQTNDLEtBQUM7Ozs7UUFFbEMsS0FBQyxXQUFXLEtBQUM7UUFDYixLQUFDLE1BQU0sSUFBSSxLQUFDO1FBQ1osS0FBQyxNQUFNLE9BQU8sS0FBQyxJQUFJLEVBQUUsS0FBQyxJQUFJLEVBQUUsS0FBQyxJQUFJLEVBQUUsS0FBQyxJQUFJO2VBQ3hDLEtBQUM7Ozt5QkFFTCx5QkFBWTs7UUFFUixNQUFNLHVCQUF1QjtRQUM3QixNQUFNLFNBQVMsVUFBVyxLQUFDLE1BQU07ZUFDakMsTUFBTSxTQUFTLFdBQVcsS0FBQyxNQUFNOzs7eUJBRXJDOzs7O1FBRUksVUFBUyxLQUFDLEtBQUssWUFBVyxlQUFlLE1BQU0sS0FBSyxRQUFRLFNBQVMsVUFBVSxNQUFNLG1CQUFPLEtBQUMsS0FBSywrQkFBVTtRQUM1RyxRQUFTLEtBQUM7cUJBQ3dCLE1BQWEsWUFBVyxVQUFTOztZQUFuRSxVQUFVLE9BQU8sT0FBTzs7ZUFDeEI7Ozt5QkFFSix5QkFBWTs7WUFFb0IsS0FBQyxTQUFROzsyQkFBL0IsS0FBSyxPQUFPOztZQUNtQyxLQUFDLFNBQVE7OzJCQUF4RCxhQUFTLE9BQU8sTUFBTSxLQUFDLFVBQVUsU0FBTzs7ZUFDOUM7Ozt5QkFFSix3QkFBVzs7WUFFb0IsS0FBQyxTQUFROzswQkFBbEMsS0FBUTs7ZUFDVixLQUFDOzs7eUJBRUwseUJBQVk7O3NCQUFTLEtBQUMsTUFBUyxNQUFNLFNBQVMsY0FBYyxLQUFDLFFBQVEsTUFBTTs7O3lCQUkzRSxvQkFBTyxHQUFFLEdBQUUsTUFBSyxNQUFLLEtBQUk7Ozs7UUFFckIsS0FBQyxVQUFVO1FBQ1gsS0FBQyxNQUFVO1FBQ1gsS0FBQyxPQUFPLEVBQUUsRUFBRSxLQUFLO1FBRWpCLFNBQVMsS0FBQyxTQUFRLFFBQVEsVUFBVSxNQUFNO1FBQzFDLFVBQVMsS0FBQyxJQUFJLFdBQVksUUFBUSxNQUFNLEtBQUssUUFBUSxRQUFRLFFBQVEsUUFBUTtRQUU3RSxJQUFLLEtBQUMsV0FBVyxPQUFPO1FBQ3hCLEtBQUssSUFBSSxPQUFPO1lBRWIsS0FBQyxTQUFRLFNBQVUsV0FBVSxRQUFROztZQUNwQyxNQUFNLFVBQVU7WUFDaEIsS0FBTSxVQUFVOztRQUVwQixLQUFDLFFBQVEsS0FBQyxJQUFJLFFBQVEsS0FBQyxTQUFRLFNBQVUsV0FBVSxRQUFRO1lBRXhELEtBQUM7O1lBQ0EsTUFBTTtZQUNOLFlBQVUsRUFBRSxJQUFFOztZQUVmLEtBQUM7O1lBQ0EsTUFBTTtZQUNOLFlBQVUsRUFBRSxJQUFFOztRQUVsQixhQUFTLFVBQU0sS0FBSyxJQUFFO1FBRXRCLFVBQVUsS0FBQyxTQUFRLFVBQVUsSUFBSSxLQUFDLElBQUksS0FBTCxLQUFDLElBQUksSUFBSTtRQUUxQyxLQUFDLE9BQU0sRUFBRSxHQUFHLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRTtVQUN0QixLQUFDLGdCQUFELEtBQUMsTUFBTyxPQUFPLEdBQUcsRUFBRSxFQUFFO1lBQ29CLEtBQUMsU0FBVTs7WUFBckQsS0FBQyxNQUFNLE1BQU07O1lBRVYsS0FBQzs7WUFDQSxNQUFLLEtBQUMsY0FBYyxRQUFRLE1BQU0sSUFBRSxVQUFVLFNBQU8sSUFBSTttQkFDekQsS0FBQyxNQUFNLE9BQU8sSUFBRSxRQUFRLE1BQU0sSUFBRSxVQUFVLE9BQU8sRUFBRSxLQUFJLEtBQUssS0FBSzs7Ozt5QkFFekU7O1FBRUksS0FBQyxPQUFPLEVBQUUsRUFBRSxFQUFFO1FBQ2QsS0FBQyxPQUFNLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUU7VUFDckIsS0FBQyxnQkFBRCxLQUFDLE1BQU8sT0FBTyxFQUFFLEVBQUUsRUFBRTtnQkFDckIsS0FBQyxnQkFBRCxLQUFDLE1BQU8sT0FBTyxFQUFFLEVBQUUsRUFBRTs7O3lCQUV6Qix1QkFBVTs7OztVQUVMLEVBQUUsS0FBSyxLQUFDLE1BQU0sY0FBYzthQUNmLEtBQUMsTUFBTSxPQUFPLEVBQUU7O21CQUE1Qjs7b0JBRVUsT0FBTyxRQUFRLFFBQVE7OztZQUEvQjtZQUNBLFNBQVMsS0FBQyxRQUFRO2dCQUNmLE9BQU8sS0FBTSxLQUFLLE9BQU87O29CQUNkLFFBQU8sVUFBVyxJQUFFLEtBQUMsT0FBTzs7MkJBQXBDOzt1QkFDQTs7O2VBQ1Y7Ozt5QkFFSjs7Z0JBQWMsS0FBQyxJQUFJLE9BQU8sS0FBQyxRQUFRLE1BQU0sSUFBRSxLQUFDLFFBQVEsTUFBTSxJQUFFLElBQUksS0FBQyxRQUFRLE1BQU07Ozt5QkFFL0UsMkJBQWM7O2VBQVEsS0FBQyxhQUFjLEtBQUMsU0FBUyxVQUFTLFdBQVksS0FBQyxNQUFNLGNBQWMsTUFBTSxPQUFNLEtBQUM7Ozt5QkFFdEcsMEJBQWE7O2VBQVEsS0FBQyxlQUFnQixLQUFDLFNBQVMsVUFBUyxXQUFZLEtBQUMsTUFBTSxjQUFjLE1BQU0sT0FBTSxLQUFDLFFBQVEsTUFBTTs7O3lCQUVySCx1QkFBVSxRQUFPLE1BQUssSUFBRyxPQUFLOzs7O2FBRWhCLE9BQU87Ozs7NEJBRUgsVUFBVSxLQUFLLEtBQUssT0FBTyxFQUFFO2FBQWxDOztZQUFMO2dCQUNZLElBQUksS0FBQzs7Z0JBQWpCOztZQUNBLElBQUksT0FBTztpQ0FDQSxLQUFLOzs7Z0JBQVo7Z0JBQ0EsS0FBQyxNQUFNLFVBQVUsRUFBRSxJQUFFLEtBQUMsSUFBSSxJQUFJO2dCQUM5QixhQUFTLEVBQUUsS0FBSyxTQUFTOzs7Ozt5QkFFckM7Ozs7UUFFSSxPQUFPLEtBQUssS0FBQztZQUVWLEtBQUMsVUFBUyxLQUFDOztZQUNWLEtBQUMsUUFBVSxLQUFDO1lBQ1osS0FBQyxvQkFBRCxLQUFDLGlDQUFjLFVBQVUsS0FBQztZQUMxQixLQUFDLE9BQU8sVUFBVTs7UUFFdEIsVUFBVSxLQUFDLE9BQU8sV0FBVztRQUM3QixPQUFVLEtBQUMsSUFBSSxJQUFFLEtBQUMsTUFBTTtRQUN4QixRQUFVLE9BQUssS0FBQyxJQUFJO1FBQ3BCLElBQVU7NEJBRUc7YUFBTDs7WUFBSjtZQUNBLFlBQVEsRUFBRSxLQUFLLFNBQVM7Z0JBQ2YsSUFBRSxJQUFJOztnQkFBZjs7WUFDQSxLQUFDLE1BQU0sV0FBVyxFQUFFLEVBQUUsSUFBSSxLQUFDLE9BQU8sU0FBUyxFQUFFLEVBQUUsUUFBUSxJQUFJLEtBQUMsTUFBTSxNQUFNLEVBQUU7WUFDMUUsS0FBSzs7WUFFb0MsSUFBSTs7bUJBQWpELEtBQUMsTUFBTSxRQUFRLEVBQUUsRUFBRSxRQUFNLEVBQUUsRUFBRSxLQUFDLE1BQU07Ozs7eUJBRXhDLHVCQUFVLEdBQUUsTUFBSzs7OztRQUViLE1BQVEsUUFBUSxLQUFDLE1BQU0sY0FBYyxLQUFDLE1BQU07UUFDNUMsT0FBUSxJQUFJLEtBQUMsTUFBTSxJQUFJO1FBQ3ZCLFFBQVEsT0FBTyxPQUFPO1FBQ3RCLFFBQVEsS0FBQyxNQUFNLE9BQU8sS0FBSztRQUUzQixLQUFDLE1BQU0sSUFBSSxLQUFNLEVBQUUsU0FBUyxHQUFHO2VBQy9CLEtBQUMsTUFBTSxJQUFJLE1BQU0sRUFBRSxTQUFTLEdBQUc7Ozt5QkFFbkM7Ozs7WUFFVSxLQUFDLFlBQVksS0FBQzs7OztRQUVwQixRQUFRLEtBQUM7UUFDVCxRQUFRLEtBQUMsSUFBSSxJQUFJLEtBQU0sS0FBQyxJQUFJLElBQUk7UUFDaEMsUUFBUSxLQUFDLElBQUksSUFBRSxLQUFDLE1BQU0sSUFBRTtRQUV4QixTQUFRLFFBQVEsS0FBQyxNQUFNLGVBQWMsS0FBQyxPQUFPLEtBQUMsTUFBTSxjQUFjLEtBQUMsTUFBTTtRQUN6RSxRQUFRLFFBQVEsS0FBQyxNQUFNLGNBQWMsS0FBQyxPQUFPLEtBQUMsTUFBTSxhQUFjLEtBQUMsTUFBTTtZQUV0RSxLQUFDLFVBQWMsS0FBQyxNQUFNOztZQUNyQixLQUFDLFNBQVMsS0FBQyxNQUFNLE1BQU0sRUFBRSxLQUFDLE1BQU0sTUFBTSxLQUFLLEtBQUMsTUFBTTtZQUNsRCxLQUFDLE1BQU07Ozs7WUFFUCxLQUFDLFNBQVMsS0FBQyxRQUFRLE1BQU0sS0FBQyxNQUFNOztRQUVwQyxLQUFDLFNBQVMsS0FBQyxRQUFRLEtBQU0sS0FBQyxLQUFNLGFBQVMsS0FBQyxLQUFLLFVBQVU7WUFFdEQsS0FBQyxRQUFRLE1BQU0sTUFBVSxLQUFDLE9BQVEsS0FBQzs7WUFDbEMsS0FBQyxNQUFNLFVBQVUsS0FBQyxRQUFRLE1BQU0sRUFBRSxFQUFFLE1BQUssS0FBQyxZQUFZLEtBQUMsTUFBTSxjQUFjLEtBQUMsTUFBTTs7WUFFbkYsS0FBQyxhQUFjLEtBQUMsUUFBUyxLQUFDLFFBQVEsTUFBTSxNQUFVLEtBQUM7O1lBQ2xELEtBQUMsTUFBTSxVQUFVLEtBQUMsWUFBWSxFQUFFLE1BQUssS0FBQyxhQUFhLEtBQUMsTUFBTSxlQUFlLEtBQUMsTUFBTTs7WUFFbkQsS0FBQyxRQUFTOztZQUEzQyxLQUFDLFNBQVMsS0FBQyxJQUFJLEVBQUUsS0FBQyxJQUFJLEVBQUU7O1lBRXJCLEtBQUMsU0FBVTs7WUFDVixLQUFDLE1BQU0sSUFBSSxNQUFNLEVBQUUsSUFBSSxPQUFNLFFBQVEsS0FBQyxNQUFNLGNBQWMsS0FBQyxNQUFNOzthQUV0RCxLQUFDLFNBQVUsb0JBQWdCLEtBQUssWUFBWSxLQUFDOztZQUE1RCxLQUFDOztZQUVFLEtBQUM7O1lBQVksS0FBQyxNQUFNOztpQkFDZjs7WUFBUSxLQUFDOztZQUVkLEtBQUMsU0FBUSxTQUFVOzttQkFDbEIsS0FBQyxNQUFNLFVBQVUsTUFBTSxFQUFFLElBQUksS0FBQyxNQUFNOzs7O1dBMWdCL0M7OztlQTRnQk0ifQ==
