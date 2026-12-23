var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isArr: function (o) {return Array.isArray(o)}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var configrow

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let kstr = kxk.kstr
let kutil = kxk.kutil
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
        this["pointerAt"] = this["pointerAt"].bind(this)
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
        rest = kstr.chunks(text)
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
        var field, _114_31_

        field = ((_114_31_=this.activeField()) != null ? _114_31_ : this.edit())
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
        return (_k_.isStr(value) ? kstr.chunks(value) : ((value != null ? value : [])))
    }

    configrow.prototype["value"] = function ()
    {
        var _192_21_, _192_33_

        return ((_192_21_=this.raw()) != null ? _192_21_ : ((_192_33_=this.preset()) != null ? _192_33_ : ''))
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
                return kstr.chunks(content)

            case 'text':
            case 'int':
                return kutil.floatOrString(content)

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
        var fresh, name, path, _238_44_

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
            config.change(path,(((_238_44_=this.spec.value) != null ? _238_44_ : fresh)))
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
        var _345_60_

        if (this.field)
        {
            return this.field
        }
        if (this.type === 'int')
        {
            this.field = new number(this.screen,this.id,{min:(((_345_60_=(this.spec != null ? this.spec.min : undefined)) != null ? _345_60_ : 0)),max:(this.spec != null ? this.spec.max : undefined),percent:(this.spec != null ? this.spec.percent : undefined)})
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
        field.enableMouse()
        field.drawUnfocusedCursors = false
        field.setColor('bg_blur',this.color.field)
        return field.setColor('bg_focus',this.color.field_focus)
    }

    configrow.prototype["choices"] = function ()
    {
        var choices, value, values, _365_32_

        choices = ((_365_32_=this.spec.choices) != null ? _365_32_ : '')
        values = (choices === 'kulur.exts' ? kulur.exts.slice().sort() : ((_k_.isArr(choices) ? choices.slice() : kstr.chunks(String(choices)))))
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
        return _k_.in(this.type,['int','slider']) && this.isInBox(event.cell)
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

    configrow.prototype["pointerAt"] = function (cell)
    {
        var beside, column, _456_77_

        column = this.columnAt(cell)
        beside = _k_.in(column,['label','info'])
        if (this.isRemoveCell(cell) || this.isResetCell(cell))
        {
            return 'pointer'
        }
        else if (this.canRename() && column === 'label')
        {
            return 'text'
        }
        else if (this.isInBox(cell))
        {
            return ((_456_77_=(this.field != null ? this.field.pointerType : undefined)) != null ? _456_77_ : 'text')
        }
        else if (beside && _k_.in(this.type,['bool','fold']))
        {
            return this.field.pointerType
        }
        else if (column === 'value' && this.inset)
        {
            return 'text'
        }
        else
        {
            return 'default'
        }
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
        var classes, i, left, right, seg, segl, w, x, _478_20_

        segl = kseg(this.text)
        if (this.drawn !== this.text)
        {
            this.drawn = this.text
            this.syntax = ((_478_20_=this.syntax) != null ? _478_20_ : new syntax(`${this.id}.syntax`))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlncm93LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L21lbnUvY29uZmlncm93LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQVM7SUFBSztJQUFLO0lBQU07O09BQ2hCLFlBQVQ7O09BQ1MsWUFBWjs7T0FDWSxhQUFYO09BQWtCLGFBQWxCOztPQUNXLFdBQWY7T0FBb0IsWUFBcEI7T0FBMEIsYUFBMUI7T0FBaUMsZUFBakM7T0FBMEMsYUFBMUM7T0FBaUQsYUFBakQ7O09BQ2UsaUJBQUE7OztBQUVyQixhQUFEOzswQkFBVztJQVVQLFdBQUMsU0FBUTtJQUNULFdBQUMsV0FBUTtJQUNULFdBQUMsUUFBUTthQUVULFdBQUksUUFBUSxNQUFNLE1BQU07O1FBQXJCO1FBQVE7UUFBTTtRQUFNOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7UUFFbkIsZUFBZSxLQUFDLEtBQUssS0FBSztZQUNHLEtBQUMsSUFBSTs7WUFBbEMsUUFBUSxNQUFNLEtBQUMsSUFBSTs7a0RBRWIsS0FBQyxVQUFVO1FBRWpCLEtBQUMsS0FBUTtRQUNULEtBQUMsT0FBUTtRQUNULEtBQUMsT0FBUSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFO1FBRXZCLEtBQUMsa0JBQVEsS0FBQyxJQUFJLDJCQUFRO1FBQ3RCLEtBQUMsa0JBQVEsS0FBQyxlQUFELEtBQUMsS0FBTSx1Q0FBTztZQUNSLEtBQUMsSUFBSSxTQUFROztZQUE1QixLQUFDLE9BQVE7O1FBQ1QsS0FBQyxpQkFBUSxLQUFDLElBQUkscUNBQU8sS0FBQyxlQUFELEtBQUMsS0FBTSx1Q0FBTyxVQUFVLE1BQU0sS0FBQztRQUNwRCxLQUFDLFFBQVE7UUFDVCxLQUFDLE9BQVEsS0FBQyxTQUFRO1FBRWxCLEtBQUMsU0FBUyxRQUFlLE1BQU0sT0FBTyxNQUFNO1FBQzVDLEtBQUMsU0FBUyxjQUFlLE1BQU0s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
