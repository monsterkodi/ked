var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isArr: function (o) {return Array.isArray(o)}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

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
    
        var id, _44_28_, _45_29_, _47_27_, _47_41_, _64_28_

        this["draw"] = this["draw"].bind(this)
        this["drawCaps"] = this["drawCaps"].bind(this)
        this["drawText"] = this["drawText"].bind(this)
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
        this["unset"] = this["unset"].bind(this)
        this["raw"] = this["raw"].bind(this)
        this["del"] = this["del"].bind(this)
        id = `config.${this.path.join('.')}`
        if (this.opt.type)
        {
            id = `${id}.${this.opt.type}`
        }
        configrow.__super__.constructor.call(this,this.screen,`${id}.row`)
        this.label = ((_44_28_=this.opt.label) != null ? _44_28_ : '')
        this.info = ((_45_29_=(this.spec != null ? this.spec.info : undefined)) != null ? _45_29_ : '')
        if (this.opt.type === 'add')
        {
            this.info = ''
        }
        this.type = ((_47_27_=this.opt.type) != null ? _47_27_ : ((_47_41_=(this.spec != null ? this.spec.type : undefined)) != null ? _47_41_ : configrow.guess(this.raw())))
        this.shown = true
        this.caps = false
        this.setColor('label',theme.config.label.fg)
        this.setColor('label_focus',theme.config.label.focus)
        this.setColor('label_hover',theme.config.label.hover)
        this.setColor('label_unset',theme.config.label.unset)
        this.setColor('info',theme.config.info.fg)
        this.setColor('info_focus',theme.config.info.focus)
        this.setColor('info_hover',theme.config.info.hover)
        this.setColor('field',theme.config.field.bg)
        this.setColor('field_focus',theme.config.field.focus)
        this.setColor('add',theme.config.entry.add)
        this.setColor('remove',theme.config.entry.remove)
        this.setColor('remove_hover',theme.config.entry.hover)
        this.field = ((_64_28_=this.opt.field) != null ? _64_28_ : this.makeField(id))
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

    configrow.prototype["unset"] = function ()
    {
        return !(_k_.in(this.type,['fold','add'])) && !(this.raw() != null)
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
        var _121_21_, _121_33_

        return ((_121_21_=this.raw()) != null ? _121_21_ : ((_121_33_=this.preset()) != null ? _121_33_ : ''))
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
        var fresh, name, path, _169_44_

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
            config.change(path,(((_169_44_=this.spec.value) != null ? _169_44_ : fresh)))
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
        if (this.type === 'add')
        {
            return this.field.set('')
        }
        if (this.type === 'fold' || !(this.spec != null) || this.opt.entry)
        {
            return
        }
        config.change(this.path,(((this.spec.preset != null) ? this.preset() : undefined)))
        this.sync(true)
        return this.synced = false
    }

    configrow.prototype["makeField"] = function (id)
    {
        var field, _267_58_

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
            field = new number(this.screen,id,{min:(((_267_58_=(this.spec != null ? this.spec.min : undefined)) != null ? _267_58_ : 0)),max:(this.spec != null ? this.spec.max : undefined),percent:(this.spec != null ? this.spec.percent : undefined)})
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
        var value, values, _285_114_

        values = (this.spec.choices === 'kulur.exts' ? kulur.exts.slice().sort() : configrow.split(String(((_285_114_=this.spec.choices) != null ? _285_114_ : ''))))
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
        var list = ['info','value','label']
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
        var focus, info, label, unset

        if (this.hidden() || this.collapsed())
        {
            return
        }
        focus = this.field.hasFocus() || (typeof this.field.isOpen === "function" ? this.field.isOpen() : undefined)
        unset = this.unset()
        label = (focus ? this.color.label_focus : (this.over ? this.color.label_hover : (unset ? this.color.label_unset : this.color.label)))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlncm93LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L21lbnUvY29uZmlncm93LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQVM7SUFBSzs7T0FDTCxZQUFUOztPQUNTLFlBQVo7O09BQ1ksYUFBWDs7T0FDVyxXQUFmO09BQW9CLFlBQXBCO09BQTBCLGFBQTFCO09BQWlDLGVBQWpDO09BQTBDLGFBQTFDO09BQWlELGFBQWpEOztPQUNlLGlCQUFBOzs7QUFFckIsYUFBRDs7MEJBQVc7SUF5QlAsV0FBQyxTQUFRO0lBQ1QsV0FBQyxXQUFRO0lBQ1QsV0FBQyxRQUFRO2FBRVQsV0FBSSxRQUFRLE1BQU0sTUFBTTs7UUFBckI7UUFBUTtRQUFNO1FBQU07Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O1FBRW5CLGVBQWUsS0FBQyxLQUFLLEtBQUs7WUFDRyxLQUFDLElBQUk7O1lBQWxDLFFBQVEsTUFBTSxLQUFDLElBQUk7O2tEQUViLEtBQUMsVUFBVTtRQUVqQixLQUFDLGtCQUFRLEtBQUMsSUFBSSwyQkFBUTtRQUN0QixLQUFDLGtCQUFRLEtBQUMsZUFBRCxLQUFDLEtBQU0sdUNBQU87WUFDUixLQUFDLElBQUksU0FBUTs7WUFBNUIsS0FBQyxPQUFROztRQUNULEtBQUMsaUJBQVEsS0FBQyxJQUFJLHFDQUFPLEtBQUMsZUFBRCxLQUFDLEtBQU0sdUNBQU8sVUFBVSxNQUFNLEtBQUM7UUFDcEQsS0FBQyxRQUFRO1FBQ1QsS0FBQyxPQUFRO1FBRVQsS0FBQyxTQUFTLFFBQWMsTUFBTSxPQUFPLE1BQU07UUFDM0MsS0FBQyxTQUFTLGNBQWMsTUFBTSxPQUFPLE1BQU07UUFDM0MsS0FBQyxTQUFTLGNBQWMsTUFBTSxPQUFPLE1BQU07UUFDM0MsS0FBQyxTQUFTLGNBQWMsTUFBTSxPQUFPLE1BQU07UUFDM0MsS0FBQyxTQUFTLE9BQWMsTUFBTSxPQUFPLEtBQUs7UUFDMUMsS0FBQyxTQUFTLGFBQWMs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
