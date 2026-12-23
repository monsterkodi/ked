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
    function configrow (screen, path, spec, opt = {})
    {
        this.screen = screen
        this.path = path
        this.spec = spec
        this.opt = opt
    
        var id, _37_28_, _38_29_, _39_27_, _39_41_

        this["draw"] = this["draw"].bind(this)
        this["drawText"] = this["drawText"].bind(this)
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
        this["onEdit"] = this["onEdit"].bind(this)
        this["sync"] = this["sync"].bind(this)
        this["fill"] = this["fill"].bind(this)
        this["read"] = this["read"].bind(this)
        this["isText"] = this["isText"].bind(this)
        this["value"] = this["value"].bind(this)
        this["preset"] = this["preset"].bind(this)
        this["unset"] = this["unset"].bind(this)
        this["raw"] = this["raw"].bind(this)
        this["del"] = this["del"].bind(this)
        id = `config.${this.path.join('.')}`
        if (this.opt.type === 'fold')
        {
            id = `${id}.fold`
        }
        configrow.__super__.constructor.call(this,this.screen,`${id}.row`)
        this.label = ((_37_28_=this.opt.label) != null ? _37_28_ : '')
        this.info = ((_38_29_=(this.spec != null ? this.spec.info : undefined)) != null ? _38_29_ : '')
        this.type = ((_39_27_=this.opt.type) != null ? _39_27_ : ((_39_41_=(this.spec != null ? this.spec.type : undefined)) != null ? _39_41_ : configrow.guess(this.raw())))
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
        return this.type !== 'fold' && !(this.raw() != null)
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
        var _107_21_, _107_33_

        return ((_107_21_=this.raw()) != null ? _107_21_ : ((_107_33_=this.preset()) != null ? _107_33_ : ''))
    }

    configrow.prototype["isText"] = function ()
    {
        return _k_.in(this.type,['int','text','list','words'])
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
        if (this.type === 'fold')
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
        if (value === '' && (this.spec != null))
        {
            value = undefined
        }
        return config.change(this.path,value)
    }

    configrow.prototype["reset"] = function ()
    {
        if (this.type === 'fold' || !(this.spec != null))
        {
            return
        }
        if (this.opt.entry)
        {
            return
        }
        config.change(this.path,(((this.spec.preset != null) ? this.preset() : undefined)))
        this.sync(true)
        return this.synced = false
    }

    configrow.prototype["makeField"] = function (id)
    {
        var field, _181_58_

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
            field = new number(this.screen,id,{min:(((_181_58_=(this.spec != null ? this.spec.min : undefined)) != null ? _181_58_ : 0)),max:(this.spec != null ? this.spec.max : undefined),percent:(this.spec != null ? this.spec.percent : undefined)})
            field.on('valueChange',this.onEdit)
            this.caps = true
        }
        else
        {
            field = new input(this.screen,id)
            field.on('action',(function (what)
            {
                if (what === 'change')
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
        var value, values, _196_114_

        values = (this.spec.choices === 'kulur.exts' ? kulur.exts.slice().sort() : configrow.split(String(((_196_114_=this.spec.choices) != null ? _196_114_ : ''))))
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
        var column, fh, fx, w

        this.columns = columns
        this.cut = cut
        this.layout(x,y,cols,rows)
        column = (this.opt.inLabel && columns.label.w ? columns.label : columns.value)
        w = this.fieldWidth(column.w)
        fx = x + column.x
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
        if ((this.caps || this.type === 'words') && !this.field.collapsed())
        {
            bg = (this.field.hasFocus() ? this.color.field_focus : this.color.field)
            left = this.columns.value.x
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
        return this.field.draw()
    }

    return configrow
})()

export default configrow;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlncm93LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L21lbnUvY29uZmlncm93LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQVM7SUFBSzs7T0FDTCxZQUFUOztPQUNTLFlBQVo7O09BQ1ksYUFBWDs7T0FDVyxXQUFmO09BQW9CLFlBQXBCO09BQTBCLGFBQTFCO09BQWlDLGVBQWpDO09BQTBDLGFBQTFDO09BQWlELGFBQWpEO09BQXdELFlBQXhEOztPQUNlLGlCQUFBOzs7QUFFckIsYUFBRDs7MEJBQVc7SUFtQlAsV0FBQyxZQUFRLE9BQU8sT0FBTyxNQUFNLE9BQU87SUFDcEMsV0FBQyxTQUFRO2FBRVQsV0FBSSxRQUFRLE1BQU0sTUFBTTs7UUFBckI7UUFBUTtRQUFNO1FBQU07Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O1FBRW5CLGVBQWUsS0FBQyxLQUFLLEtBQUs7WUFDTCxLQUFDLElBQUksU0FBUTs7WUFBbEMsUUFBUTs7a0RBRUYsS0FBQyxVQUFVO1FBRWpCLEtBQUMsa0JBQVEsS0FBQyxJQUFJLDJCQUFRO1FBQ3RCLEtBQUMsa0JBQVEsS0FBQyxlQUFELEtBQUMsS0FBTSx1Q0FBTztRQUN2QixLQUFDLGlCQUFRLEtBQUMsSUFBSSxxQ0FBTyxLQUFDLGVBQUQsS0FBQyxLQUFNLHVDQUFPLFVBQVUsTUFBTSxLQUFDO1FBQ3BELEtBQUMsUUFBUTtRQUNULEtBQUMsT0FBUTtRQUVULEtBQUMsU0FBUyxRQUFjLE1BQU0sT0FBTyxNQUFNO1FBQzNDLEtBQUMsU0FBUyxjQUFjLE1BQU0sT0FBTyxNQUFNO1FBQzNDLEtBQUMsU0FBUyxjQUFjLE1BQU0sT0FBTyxNQUFNO1FBQzNDLEtBQUMsU0FBUyxjQUFjLE1BQU0sT0FBTyxNQUFNO1FBQzNDLEtBQUMsU0FBUyxPQUFjLE1BQU0sT0FBTyxLQUFLO1FBQzFDLEtBQUMsU0FBUyxhQUFjLE1BQU0sT0FBTyxLQUFLO1FBQzFDLEtBQUMsU0FBUyxhQUFjLE1BQU0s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
