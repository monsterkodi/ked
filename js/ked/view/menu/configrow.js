var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isArr: function (o) {return Array.isArray(o)}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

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
        this["makeField"] = this["makeField"].bind(this)
        this["reset"] = this["reset"].bind(this)
        this["remove"] = this["remove"].bind(this)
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

    configrow.prototype["del"] = function ()
    {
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
        var _115_21_, _115_33_

        return ((_115_21_=this.raw()) != null ? _115_21_ : ((_115_33_=this.preset()) != null ? _115_33_ : ''))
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
        var name, path, _161_45_

        name = this.field.current().trim()
        if (_k_.empty(name) || name.startsWith('|'))
        {
            return null
        }
        path = this.path.concat([name])
        if (!(sds.get(config.data,path) != null))
        {
            this.field.set('')
            config.change(path,(((_161_45_=this.spec.preset) != null ? _161_45_ : '')))
        }
        return path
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
        var field, _208_58_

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
            field = new number(this.screen,id,{min:(((_208_58_=(this.spec != null ? this.spec.min : undefined)) != null ? _208_58_ : 0)),max:(this.spec != null ? this.spec.max : undefined),percent:(this.spec != null ? this.spec.percent : undefined)})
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
        field.drawUnfocusedCursors = false
        field.setColor('bg_blur',this.color.field)
        field.setColor('bg_focus',this.color.field_focus)
        return field
    }

    configrow.prototype["choices"] = function ()
    {
        var value, values, _223_114_

        values = (this.spec.choices === 'kulur.exts' ? kulur.exts.slice().sort() : configrow.split(String(((_223_114_=this.spec.choices) != null ? _223_114_ : ''))))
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
        var column, fh, fx, least, w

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
            return this.field.state.setScrollTop(cut)
        }
    }

    configrow.prototype["clear"] = function ()
    {
        this.layout(0,0,0,0)
        return this.field.layout(0,0,0,0)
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

    configrow.prototype["draw"] = function ()
    {
        var bg, empty, focus, info, label, left, right, unset

        if (this.hidden() || this.collapsed())
        {
            return
        }
        focus = this.field.hasFocus() || (typeof this.field.isOpen === "function" ? this.field.isOpen() : undefined)
        unset = this.unset()
        label = (focus ? this.color.label_focus : (this.over ? this.color.label_hover : (unset ? this.color.label_unset : this.color.label)))
        info = (focus ? this.color.info_focus : (this.over ? this.color.info_hover : this.color.info))
        this.drawText(this.columns.label,this.label,label)
        this.drawText(this.columns.info,this.info,info,_k_.min(this.size,configrow.INFO))
        if (this.isEntry() && this.over && this.columns.label.w && !this.cut)
        {
            this.cells.set_ch_fg(this.columns.label.x,0,'✕',((this.overRemove ? this.color.remove_hover : this.color.remove)))
        }
        if ((this.caps || this.type === 'words') && !this.field.collapsed())
        {
            bg = (this.field.hasFocus() ? this.color.field_focus : this.color.field)
            left = this.field.cells.x - this.cells.x - 1
            right = left + this.field.cells.cols + 1
            empty = this.cells.get_bg(left,0)
            if (this.caps)
            {
                this.cells.set(left,0,'\ue0b6',bg,empty)
                this.cells.set(right,0,'\ue0b4',bg,empty)
            }
            else
            {
                this.cells.fill_col(left,0,this.field.cells.rows - 1,' ',null,bg)
                this.cells.fill_col(right,0,this.field.cells.rows - 1,' ',null,bg)
            }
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlncm93LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L21lbnUvY29uZmlncm93LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQVM7SUFBSzs7T0FDTCxZQUFUOztPQUNTLFlBQVo7O09BQ1ksYUFBWDs7T0FDVyxXQUFmO09BQW9CLFlBQXBCO09BQTBCLGFBQTFCO09BQWlDLGVBQWpDO09BQTBDLGFBQTFDO09BQWlELGFBQWpEO09BQXdELFlBQXhEOztPQUNlLGlCQUFBOzs7QUFFckIsYUFBRDs7MEJBQVc7SUFxQlAsV0FBQyxZQUFRLE9BQU8sT0FBTyxNQUFNLE9BQU87SUFDcEMsV0FBQyxTQUFRO0lBQ1QsV0FBQyxXQUFRO0lBQ1QsV0FBQyxRQUFRO2FBRVQsV0FBSSxRQUFRLE1BQU0sTUFBTTs7UUFBckI7UUFBUTtRQUFNO1FBQU07Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztRQUVuQixlQUFlLEtBQUMsS0FBSyxLQUFLO1lBQ0csS0FBQyxJQUFJOztZQUFsQyxRQUFRLE1BQU0sS0FBQyxJQUFJOztrREFFYixLQUFDLFVBQVU7UUFFakIsS0FBQyxrQkFBUSxLQUFDLElBQUksMkJBQVE7UUFDdEIsS0FBQyxrQkFBUSxLQUFDLGVBQUQsS0FBQyxLQUFNLHVDQUFPO1lBQ1IsS0FBQyxJQUFJLFNBQVE7O1lBQTVCLEtBQUMsT0FBUTs7UUFDVCxLQUFDLGlCQUFRLEtBQUMsSUFBSSxxQ0FBTyxLQUFDLGVBQUQsS0FBQyxLQUFNLHVDQUFPLFVBQVUsTUFBTSxLQUFDO1FBQ3BELEtBQUMsUUFBUTtRQUNULEtBQUMsT0FBUTtRQUVULEtBQUMsU0FBUyxRQUFjLE1BQU0sT0FBTyxNQUFNO1FBQzNDLEtBQUMsU0FBUyxjQUFjLE1BQU0sT0FBTyxNQUFNO1FBQzNDLEtBQUMsU0FBUyxjQUFjLE1BQU0sT0FBTyxNQUFNO1FBQzNDLEtBQUMsU0FBUyxjQUFjLE1BQU0sT0FBTyxNQUFNO1FBQzNDLEtBQUMsU0FBUyxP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
