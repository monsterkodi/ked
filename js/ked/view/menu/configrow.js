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
    
        var id, _41_28_, _42_29_, _44_27_, _44_41_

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
        this.label = ((_41_28_=this.opt.label) != null ? _41_28_ : '')
        this.info = ((_42_29_=(this.spec != null ? this.spec.info : undefined)) != null ? _42_29_ : '')
        if (this.opt.type === 'add')
        {
            this.info = ''
        }
        this.type = ((_44_27_=this.opt.type) != null ? _44_27_ : ((_44_41_=(this.spec != null ? this.spec.type : undefined)) != null ? _44_41_ : configrow.guess(this.raw())))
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
        this.field = this.makeField(id)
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
        var _118_21_, _118_33_

        return ((_118_21_=this.raw()) != null ? _118_21_ : ((_118_33_=this.preset()) != null ? _118_33_ : ''))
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
        if (_k_.in(this.type,['fold','add']))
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
        var name, path, _164_45_

        name = this.field.current().trim()
        if (!configrow.isName(name))
        {
            return null
        }
        path = this.path.concat([name])
        if (!(sds.get(config.data,path) != null))
        {
            this.field.set('')
            config.change(path,(((_164_45_=this.spec.preset) != null ? _164_45_ : '')))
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
        var field, _247_58_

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
            field = new number(this.screen,id,{min:(((_247_58_=(this.spec != null ? this.spec.min : undefined)) != null ? _247_58_ : 0)),max:(this.spec != null ? this.spec.max : undefined),percent:(this.spec != null ? this.spec.percent : undefined)})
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
        var value, values, _266_114_

        values = (this.spec.choices === 'kulur.exts' ? kulur.exts.slice().sort() : configrow.split(String(((_266_114_=this.spec.choices) != null ? _266_114_ : ''))))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlncm93LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L21lbnUvY29uZmlncm93LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQVM7SUFBSzs7T0FDTCxZQUFUOztPQUNTLFlBQVo7O09BQ1ksYUFBWDs7T0FDVyxXQUFmO09BQW9CLFlBQXBCO09BQTBCLGFBQTFCO09BQWlDLGVBQWpDO09BQTBDLGFBQTFDO09BQWlELGFBQWpEO09BQXdELFlBQXhEOztPQUNlLGlCQUFBOzs7QUFFckIsYUFBRDs7MEJBQVc7SUFxQlAsV0FBQyxZQUFRLE9BQU8sT0FBTyxNQUFNLE9BQU87SUFDcEMsV0FBQyxTQUFRO0lBQ1QsV0FBQyxXQUFRO0lBQ1QsV0FBQyxRQUFRO2FBRVQsV0FBSSxRQUFRLE1BQU0sTUFBTTs7UUFBckI7UUFBUTtRQUFNO1FBQU07Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7UUFFbkIsZUFBZSxLQUFDLEtBQUssS0FBSztZQUNHLEtBQUMsSUFBSTs7WUFBbEMsUUFBUSxNQUFNLEtBQUMsSUFBSTs7a0RBRWIsS0FBQyxVQUFVO1FBRWpCLEtBQUMsa0JBQVEsS0FBQyxJQUFJLDJCQUFRO1FBQ3RCLEtBQUMsa0JBQVEsS0FBQyxlQUFELEtBQUMsS0FBTSx1Q0FBTztZQUNSLEtBQUMsSUFBSSxTQUFROztZQUE1QixLQUFDLE9BQVE7O1FBQ1QsS0FBQyxpQkFBUSxLQUFDLElBQUkscUNBQU8sS0FBQyxlQUFELEtBQUMsS0FBTSx1Q0FBTyxVQUFVLE1BQU0sS0FBQztRQUNwRCxLQUFDLFFBQVE7UUFDVCxLQUFDLE9BQVE7UUFFVCxLQUFDLFNBQVMsUUFBYyxNQUFNLE9BQU8sTUFBTTtRQUMzQyxLQUFDLFNBQVMsY0FBYyxNQUFNLE9BQU8sTUFBTTtRQUMzQyxLQUFDLFNBQVMsY0FBYyxNQUFNLE9BQU8sTUFBTTtRQUMzQyxLQUFDLFNBQVMsY0FBYyxNQUFNLE9BQU8sTUFBTTtRQUMzQyxLQUFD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
