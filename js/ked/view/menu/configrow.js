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
    function configrow (screen, path, spec, opt = {})
    {
        this.screen = screen
        this.path = path
        this.spec = spec
        this.opt = opt
    
        var id, _35_28_, _36_29_, _37_27_, _37_41_

        this["draw"] = this["draw"].bind(this)
        this["drawText"] = this["drawText"].bind(this)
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
        this.label = ((_35_28_=this.opt.label) != null ? _35_28_ : '')
        this.info = ((_36_29_=(this.spec != null ? this.spec.info : undefined)) != null ? _36_29_ : '')
        this.type = ((_37_27_=this.opt.type) != null ? _37_27_ : ((_37_41_=(this.spec != null ? this.spec.type : undefined)) != null ? _37_41_ : configrow.guess(this.raw())))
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
        var _89_21_, _89_33_

        return ((_89_21_=this.raw()) != null ? _89_21_ : ((_89_33_=this.preset()) != null ? _89_33_ : ''))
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
        var field, _162_58_

        if (this.type === 'fold')
        {
            field = new configfold(this.screen,id)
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
            field = new number(this.screen,id,{min:(((_162_58_=(this.spec != null ? this.spec.min : undefined)) != null ? _162_58_ : 0)),max:(this.spec != null ? this.spec.max : undefined),percent:(this.spec != null ? this.spec.percent : undefined)})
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
        var value, values, _177_114_

        values = (this.spec.choices === 'kulur.exts' ? kulur.exts.slice().sort() : configrow.split(String(((_177_114_=this.spec.choices) != null ? _177_114_ : ''))))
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
        var column, fx, w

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
        this.field.layout(fx,y,w,rows)
        if (this.type === 'words' && rows)
        {
            return this.field.state.setScrollTop(cut)
        }
    }

    configrow.prototype["clear"] = function ()
    {
        this.layout(0,0,0,0)
        return this.field.layout(0,0,0,0)
    }

    configrow.prototype["drawText"] = function (column, text, fg)
    {
        var seg, x

        x = column.x
        var list = _k_.list(kseg(configrow.clip(text,column.w)))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            seg = list[_a_]
            this.cells.set_ch_fg(x,0,seg,fg)
            x += _k_.max(1,kseg.segWidth(seg))
        }
    }

    configrow.prototype["draw"] = function ()
    {
        var bg, empty, focus, left, right, unset

        if (this.hidden() || this.collapsed())
        {
            return
        }
        focus = this.field.hasFocus() || (typeof this.field.isOpen === "function" ? this.field.isOpen() : undefined)
        unset = this.unset()
        if (!this.cut)
        {
            this.drawText(this.columns.label,this.label,((focus ? this.color.label_focus : (this.over ? this.color.label_hover : (unset ? this.color.label_unset : this.color.label)))))
            this.drawText(this.columns.info,this.info,((focus ? this.color.info_focus : (this.over ? this.color.info_hover : this.color.info))))
        }
        if ((this.caps || this.type === 'words') && this.field.cells.cols)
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
                this.cells.fill_col(left,0,this.cells.rows - 1,' ',null,bg)
                this.cells.fill_col(right,0,this.cells.rows - 1,' ',null,bg)
            }
        }
        return this.field.draw()
    }

    return configrow
})()

export default configrow;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlncm93LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L21lbnUvY29uZmlncm93LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQVM7SUFBSzs7T0FDTCxZQUFUOztPQUNTLFlBQVo7O09BQ1ksYUFBWDs7T0FDVyxXQUFmO09BQW9CLFlBQXBCO09BQTBCLGFBQTFCO09BQWlDLGVBQWpDO09BQTBDLGFBQTFDO09BQWlELGFBQWpEO09BQXdELFlBQXhEOztPQUNlLGlCQUFBOzs7QUFFckIsYUFBRDs7MEJBQVc7SUFrQlAsV0FBQyxZQUFRLE9BQU8sT0FBTyxNQUFNLE9BQU87YUFFcEMsV0FBSSxRQUFRLE1BQU0sTUFBTTs7UUFBckI7UUFBUTtRQUFNO1FBQU07Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7UUFFbkIsZUFBZSxLQUFDLEtBQUssS0FBSztZQUNMLEtBQUMsSUFBSSxTQUFROztZQUFsQyxRQUFROztrREFFRixLQUFDLFVBQVU7UUFFakIsS0FBQyxrQkFBUSxLQUFDLElBQUksMkJBQVE7UUFDdEIsS0FBQyxrQkFBUSxLQUFDLGVBQUQsS0FBQyxLQUFNLHVDQUFPO1FBQ3ZCLEtBQUMsaUJBQVEsS0FBQyxJQUFJLHFDQUFPLEtBQUMsZUFBRCxLQUFDLEtBQU0sdUNBQU8sVUFBVSxNQUFNLEtBQUM7UUFDcEQsS0FBQyxRQUFRO1FBQ1QsS0FBQyxPQUFRO1FBRVQsS0FBQyxTQUFTLFFBQWMsTUFBTSxPQUFPLE1BQU07UUFDM0MsS0FBQyxTQUFTLGNBQWMsTUFBTSxPQUFPLE1BQU07UUFDM0MsS0FBQyxTQUFTLGNBQWMsTUFBTSxPQUFPLE1BQU07UUFDM0MsS0FBQyxTQUFTLGNBQWMsTUFBTSxPQUFPLE1BQU07UUFDM0MsS0FBQyxTQUFTLE9BQWMsTUFBTSxPQUFPLEtBQUs7UUFDMUMsS0FBQyxTQUFTLGFBQWMsTUFBTSxPQUFPLEtBQUs7UUFDMUMsS0FBQyxTQUFTLGFBQWMsTUFBTSxPQUFPLEtBQUs7UUFDMUMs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
