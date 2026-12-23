var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isArr: function (o) {return Array.isArray(o)}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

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
    
        var id, _45_28_, _46_29_, _48_27_, _48_41_, _66_28_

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
        this["makeField"] = this["makeField"].bind(this)
        this["reset"] = this["reset"].bind(this)
        this["remove"] = this["remove"].bind(this)
        this["rename"] = this["rename"].bind(this)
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
        this["del"] = this["del"].bind(this)
        id = `config.${this.path.join('.')}`
        if (this.opt.type)
        {
            id = `${id}.${this.opt.type}`
        }
        configrow.__super__.constructor.call(this,this.screen,`${id}.row`)
        this.label = ((_45_28_=this.opt.label) != null ? _45_28_ : '')
        this.info = ((_46_29_=(this.spec != null ? this.spec.info : undefined)) != null ? _46_29_ : '')
        if (this.opt.type === 'add')
        {
            this.info = ''
        }
        this.type = ((_48_27_=this.opt.type) != null ? _48_27_ : ((_48_41_=(this.spec != null ? this.spec.type : undefined)) != null ? _48_41_ : configrow.guess(this.raw())))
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
        this.field = ((_66_28_=this.opt.field) != null ? _66_28_ : this.makeField(id))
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
        var _141_21_, _141_33_

        return ((_141_21_=this.raw()) != null ? _141_21_ : ((_141_33_=this.preset()) != null ? _141_33_ : ''))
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
        var fresh, name, path, _189_44_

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
            config.change(path,(((_189_44_=this.spec.value) != null ? _189_44_ : fresh)))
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
        var field, _288_58_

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
        if (this.type === 'int')
        {
            field = new number(this.screen,id,{min:(((_288_58_=(this.spec != null ? this.spec.min : undefined)) != null ? _288_58_ : 0)),max:(this.spec != null ? this.spec.max : undefined),percent:(this.spec != null ? this.spec.percent : undefined)})
            field.on('valueChange',this.onEdit)
            this.caps = true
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
        var value, values, _306_114_

        values = (this.spec.choices === 'kulur.exts' ? kulur.exts.slice().sort() : configrow.split(String(((_306_114_=this.spec.choices) != null ? _306_114_ : ''))))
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

    configrow.prototype["takesWheel"] = function ()
    {
        return _k_.in(this.type,['int','slider','choice'])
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
        focus = this.field.hasFocus() || (typeof this.field.isOpen === "function" ? this.field.isOpen() : undefined)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlncm93LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L21lbnUvY29uZmlncm93LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQVM7SUFBSzs7T0FDTCxZQUFUOztPQUNTLFlBQVo7O09BQ1ksYUFBWDs7T0FDVyxXQUFmO09BQW9CLFlBQXBCO09BQTBCLGFBQTFCO09BQWlDLGVBQWpDO09BQTBDLGFBQTFDO09BQWlELGFBQWpEOztPQUNlLGlCQUFBOzs7QUFFckIsYUFBRDs7MEJBQVc7SUEwQlAsV0FBQyxTQUFRO0lBQ1QsV0FBQyxXQUFRO0lBQ1QsV0FBQyxRQUFRO2FBRVQsV0FBSSxRQUFRLE1BQU0sTUFBTTs7UUFBckI7UUFBUTtRQUFNO1FBQU07Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztRQUVuQixlQUFlLEtBQUMsS0FBSyxLQUFLO1lBQ0csS0FBQyxJQUFJOztZQUFsQyxRQUFRLE1BQU0sS0FBQyxJQUFJOztrREFFYixLQUFDLFVBQVU7UUFFakIsS0FBQyxrQkFBUSxLQUFDLElBQUksMkJBQVE7UUFDdEIsS0FBQyxrQkFBUSxLQUFDLGVBQUQsS0FBQyxLQUFNLHVDQUFPO1lBQ1IsS0FBQyxJQUFJLFNBQVE7O1lBQTVCLEtBQUMsT0FBUTs7UUFDVCxLQUFDLGlCQUFRLEtBQUMsSUFBSSxxQ0FBTyxLQUFDLGVBQUQsS0FBQyxLQUFNLHVDQUFPLFVBQVUsTUFBTSxLQUFDO1FBQ3BELEtBQUMsUUFBUTtRQUNULEtBQUMsT0FBUTtRQUVULEtBQUMsU0FBUyxRQUFjLE1BQU0sT0FBTyxNQUFNO1FBQzNDLEtBQUMsU0FBUyxjQUFjLE1BQU0sT0FBTyxNQUFNO1FBQzNDLEtBQUMsU0FBUyxjQUFjLE1BQU0sT0FBTyxNQUFNO1FBQzNDLEtBQUMsU0FBUyxRQUFjLE1BQU0sT0FBTyxNQUFNO1FBQzNDLEtBQUMsU0FBUyxjQUFjLE1BQU0sT0FBTyxNQUFNO1FBQzNDLEtBQUMsU0FBUyxPQUFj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
