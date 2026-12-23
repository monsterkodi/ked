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
import words from "../base/words.js"

import configfold from "./configfold.js"


configrow = (function ()
{
    _k_.extend(configrow, view)
    configrow["NARROW"] = {toggle:toggle.WIDTH,number:10}
    configrow["INFO"] = 2
    configrow["INDENT"] = 2
    configrow["ADD"] = 8
    function configrow (screen, path, spec, opt = {})
    {
        this.screen = screen
        this.path = path
        this.spec = spec
        this.opt = opt
    
        var id, _43_28_, _44_29_, _46_27_, _46_41_, _63_28_

        this["draw"] = this["draw"].bind(this)
        this["drawCaps"] = this["drawCaps"].bind(this)
        this["drawText"] = this["drawText"].bind(this)
        this["isRemoveCell"] = this["isRemoveCell"].bind(this)
        this["columnAt"] = this["columnAt"].bind(this)
        this["clear"] = this["clear"].bind(this)
        this["place"] = this["place"].bind(this)
        this["height"] = this["height"].bind(this)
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
        this.label = ((_43_28_=this.opt.label) != null ? _43_28_ : '')
        this.info = ((_44_29_=(this.spec != null ? this.spec.info : undefined)) != null ? _44_29_ : '')
        if (this.opt.type === 'add')
        {
            this.info = ''
        }
        this.type = ((_46_27_=this.opt.type) != null ? _46_27_ : ((_46_41_=(this.spec != null ? this.spec.type : undefined)) != null ? _46_41_ : configrow.guess(this.raw())))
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
        this.field = ((_63_28_=this.opt.field) != null ? _63_28_ : this.makeField(id))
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
            return 'list'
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
        if (!(_k_.in(this.type,['list','words'])))
        {
            return value
        }
        return (_k_.isStr(value) ? configrow.split(value) : ((value != null ? value : [])))
    }

    configrow.prototype["value"] = function ()
    {
        var _120_21_, _120_33_

        return ((_120_21_=this.raw()) != null ? _120_21_ : ((_120_33_=this.preset()) != null ? _120_33_ : ''))
    }

    configrow.prototype["isText"] = function ()
    {
        return _k_.in(this.type,['int','text','list','words','add'])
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
            case 'list':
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
        if (_k_.in(this.type,['list','words']))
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
        var fresh, name, path, _167_44_

        name = this.field.current().trim()
        if (!configrow.isName(name))
        {
            return null
        }
        path = this.path.concat([name])
        if (!(sds.get(config.data,path) != null))
        {
            this.field.set('')
            fresh = (this.spec.entry === 'list' ? [] : '')
            config.change(path,(((_167_44_=this.spec.value) != null ? _167_44_ : fresh)))
        }
        return path
    }

    configrow.prototype["entryName"] = function ()
    {
        return this.path[this.path.length - 1]
    }

    configrow.prototype["canRename"] = function ()
    {
        return this.isEntry() && this.columns.label.w >= configrow.ADD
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
        var last, parent

        parent = this.path.slice(0,-1)
        last = Object.keys(sds.get(config.data,parent)).length === 1
        return config.change(((last ? parent : this.path)),undefined)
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
        var field, _250_58_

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
        if (this.type === 'words')
        {
            field = new words(this.screen,id)
            field.on('action',(function (what)
            {
                if (what === 'change')
                {
                    return this.onEdit()
                }
            }).bind(this))
        }
        else if (this.type === 'int')
        {
            field = new number(this.screen,id,{min:(((_250_58_=(this.spec != null ? this.spec.min : undefined)) != null ? _250_58_ : 0)),max:(this.spec != null ? this.spec.max : undefined),percent:(this.spec != null ? this.spec.percent : undefined)})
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
            this.caps = true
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
        var value, values, _269_114_

        values = (this.spec.choices === 'kulur.exts' ? kulur.exts.slice().sort() : configrow.split(String(((_269_114_=this.spec.choices) != null ? _269_114_ : ''))))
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
            return _k_.min(cols,configrow.NARROW.number)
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

    configrow.prototype["height"] = function (cols)
    {
        return (this.type === 'words' ? this.field.rows(_k_.max(1,cols - 2)) : 1)
    }

    configrow.prototype["place"] = function (x, y, cols, rows, cut, columns)
    {
        var column, fh, fx, least, nw, w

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
        if (this.caps || this.type === 'words')
        {
            fx += 1
            w = _k_.max(0,w - 2)
        }
        fh = _k_.max(0,_k_.min(rows,this.lines - cut))
        this.field.layout(fx,y,w,fh)
        if (this.type === 'words' && fh)
        {
            this.field.state.setScrollTop(cut)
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
                if (key !== 'info' && y + this.cut >= this.lines)
                {
                    return null
                }
                return key
            }
        }
        return null
    }

    configrow.prototype["isRemoveCell"] = function (cell)
    {
        return this.isEntry() && this.columnAt(cell) === 'label' && this.cells.cellForScreen(cell)[0] === this.columns.label.x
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
        if (field === this.field && this.type === 'words')
        {
            this.cells.fill_col(left,0,field.cells.rows - 1,' ',null,bg)
            return this.cells.fill_col(right,0,field.cells.rows - 1,' ',null,bg)
        }
        else
        {
            this.cells.set(left,0,'\ue0b6',bg,under)
            return this.cells.set(right,0,'\ue0b4',bg,under)
        }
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
            this.cells.set_ch_fg(this.columns.label.x,0,'✕',((this.overRemove ? this.color.remove_hover : this.color.remove)))
        }
        if ((this.caps || this.type === 'words') && !this.field.collapsed())
        {
            this.drawCaps(this.field)
        }
        this.field.draw()
        if (this.type === 'add' && !focus && !this.field.collapsed() && _k_.empty(this.field.current()))
        {
            return this.cells.set_ch_fg(this.field.cells.x - this.cells.x,0,'+',this.color.add)
        }
    }

    return configrow
})()

export default configrow;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlncm93LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L21lbnUvY29uZmlncm93LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQVM7SUFBSzs7T0FDTCxZQUFUOztPQUNTLFlBQVo7O09BQ1ksYUFBWDs7T0FDVyxXQUFmO09BQW9CLFlBQXBCO09BQTBCLGFBQTFCO09BQWlDLGVBQWpDO09BQTBDLGFBQTFDO09BQWlELGFBQWpEO09BQXdELFlBQXhEOztPQUNlLGlCQUFBOzs7QUFFckIsYUFBRDs7MEJBQVc7SUF1QlAsV0FBQyxZQUFRLE9BQU8sT0FBTyxNQUFNLE9BQU87SUFDcEMsV0FBQyxTQUFRO0lBQ1QsV0FBQyxXQUFRO0lBQ1QsV0FBQyxRQUFRO2FBRVQsV0FBSSxRQUFRLE1BQU0sTUFBTTs7UUFBckI7UUFBUTtRQUFNO1FBQU07Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7UUFFbkIsZUFBZSxLQUFDLEtBQUssS0FBSztZQUNHLEtBQUMsSUFBSTs7WUFBbEMsUUFBUSxNQUFNLEtBQUMsSUFBSTs7a0RBRWIsS0FBQyxVQUFVO1FBRWpCLEtBQUMsa0JBQVEsS0FBQyxJQUFJLDJCQUFRO1FBQ3RCLEtBQUMsa0JBQVEsS0FBQyxlQUFELEtBQUMsS0FBTSx1Q0FBTztZQUNSLEtBQUMsSUFBSSxTQUFROztZQUE1QixLQUFDLE9BQVE7O1FBQ1QsS0FBQyxpQkFBUSxLQUFDLElBQUkscUNBQU8sS0FBQyxlQUFELEtBQUMsS0FBTSx1Q0FBTyxVQUFVLE1BQU0sS0FBQztRQUNwRCxLQUFDLFFBQVE7UUFDVCxLQUFDLE9BQVE7UUFFVCxLQUFDLFNBQVMsUUFBYyxNQUFNLE9BQU8sTUFBTTtRQUMzQyxLQUFDLFNBQVMsY0FBYyxNQUFNLE9BQU8sTUFBTTtRQUMzQyxLQUFDLFNBQVMsY0FBYyxNQUFNLE9BQU8sTUFBTTtRQUMzQyxLQUFDLFNBQVMsY0FBYyxNQUFNLE9BQU8sTUFBTTtRQUMzQyxLQUFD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
