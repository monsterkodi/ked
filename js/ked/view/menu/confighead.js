var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var confighead

import theme from "../../theme/theme.js"

import config from "../../util/config.js"

import radio from "../base/radio.js"

import configrow from "./configrow.js"
import configsection from "./configsection.js"

import schema from './config.json' with { type : "json" }

confighead = (function ()
{
    _k_.extend(confighead, configsection)
    confighead["SCALE"] = 3
    confighead["FOLDS"] = 20
    confighead["NARROW"] = 16
    confighead["BUTTON"] = 12
    function confighead (screen)
    {
        this.screen = screen
    
        this["draw"] = this["draw"].bind(this)
        this["place"] = this["place"].bind(this)
        this["measure"] = this["measure"].bind(this)
        this["filter"] = this["filter"].bind(this)
        this["isTitleEvent"] = this["isTitleEvent"].bind(this)
        this["titleWidth"] = this["titleWidth"].bind(this)
        this["titleScale"] = this["titleScale"].bind(this)
        this["isFolded"] = this["isFolded"].bind(this)
        this["countRows"] = this["countRows"].bind(this)
        this["setFolds"] = this["setFolds"].bind(this)
        this["setLabel"] = this["setLabel"].bind(this)
        this["forget"] = this["forget"].bind(this)
        this["onConfigLoaded"] = this["onConfigLoaded"].bind(this)
        this["onDefaults"] = this["onDefaults"].bind(this)
        this["button"] = this["button"].bind(this)
        confighead.__super__.constructor.call(this,this.screen,'config',null,{},{})
        this.foldRow.del()
        this.setColor('title',theme.config.head.fg)
        this.setColor('hover',theme.config.head.fg)
        this.setColor('button',theme.config.head.button)
        this.setColor('text',theme.config.head.text)
        this.setColor('focus_button',theme.config.head.focus.button)
        this.setColor('focus_text',theme.config.head.focus.text)
        this.folds = this.button('folds',['collapse','expand'])
        this.defaults = this.button('defaults',['defaults'])
        this.folds.on('press',(function (index)
        {
            return this.emit('folds',index === 0)
        }).bind(this))
        this.defaults.on('press',this.onDefaults)
        this.defaults.items[0].state = true
        this.rows = [this.folds,this.defaults].map((function (field)
        {
            return new configrow(this.screen,[field.name],null,{type:'action',field:field})
        }).bind(this))
    }

    confighead.prototype["button"] = function (name, labels)
    {
        var field

        field = new radio(this.screen,`config.head.${name}`,{press:true,hoverBrightness:0.3,offDarkness:0.5})
        field.setItems(labels.map(function (label)
        {
            return {label:label,state:false}
        }))
        return field
    }

    confighead["unknown"] = function (data)
    {
        var key, name, rest, val, value, _60_26_

        rest = {}
        for (key in data)
        {
            value = data[key]
            if (!schema[key])
            {
                rest[key] = value
                continue
            }
            if (!(_k_.isObj(value)))
            {
                continue
            }
            for (name in value)
            {
                val = value[name]
                if (schema[key][name])
                {
                    continue
                }
                rest[key] = ((_60_26_=rest[key]) != null ? _60_26_ : {})
                rest[key][name] = val
            }
        }
        return rest
    }

    confighead.prototype["onDefaults"] = function ()
    {
        var before, data

        if (this.before)
        {
            data = this.before
            this.before = null
            config.replace(data)
        }
        else
        {
            before = _k_.clone(config.data)
            this.restored = null
            config.replace(confighead.unknown(before))
            this.restored = _k_.clone(config.data)
            this.before = before
        }
        return this.setLabel()
    }

    confighead.prototype["onConfigLoaded"] = function ()
    {
        if (this.before && !(_k_.eql(config.data, this.restored)))
        {
            this.before = null
        }
        return this.setLabel()
    }

    confighead.prototype["forget"] = function ()
    {
        this.before = null
        return this.setLabel()
    }

    confighead.prototype["setLabel"] = function ()
    {
        return this.defaults.items[0].label = (this.before ? 'undo' : 'defaults')
    }

    confighead.prototype["setFolds"] = function (sections)
    {
        var collapse, expand

        ;[collapse,expand] = this.folds.items
        collapse.state = sections.every(function (s)
        {
            return s.foldRow.field.closed
        })
        return expand.state = sections.every(function (s)
        {
            return !s.foldRow.field.closed
        })
    }

    confighead.prototype["countRows"] = function ()
    {}

    confighead.prototype["isFolded"] = function ()
    {
        return false
    }

    confighead.prototype["titleScale"] = function ()
    {
        return confighead.SCALE
    }

    confighead.prototype["titleWidth"] = function ()
    {
        return confighead.SCALE * this.title.length
    }

    confighead.prototype["isTitleEvent"] = function ()
    {
        return false
    }

    confighead.prototype["filter"] = function (words)
    {
        var row

        var list = _k_.list(this.rows)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            row = list[_a_]
            row.shown = _k_.empty(words)
        }
    }

    confighead.prototype["measure"] = function ()
    {
        var row

        if (_k_.empty(this.shownRows()))
        {
            return this.size = 0
        }
        this.above = configsection.SPACE
        var list = _k_.list(this.rows)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            row = list[_a_]
            row.top = this.above + 1
            row.lines = 1
            row.size = 1
        }
        return this.size = this.above + confighead.SCALE + configsection.SPACE
    }

    confighead.prototype["place"] = function (x, y, cols, top, bottom, columns)
    {
        confighead.__super__.place.call(this,x,y,cols,top,bottom,columns)
    
        var rest, value, w

        if (this.rows[0].collapsed())
        {
            return
        }
        value = columns.value
        y = this.rows[0].cells.y
        if (columns.label.w >= confighead.FOLDS)
        {
            this.folds.layout(x + columns.label.x,y,confighead.FOLDS,1)
            return this.defaults.layout(x + value.x,y,_k_.min(value.w,confighead.BUTTON),1)
        }
        else
        {
            w = _k_.min(value.w,confighead.NARROW)
            rest = value.w - w - 1
            this.folds.layout(x + value.x,y,w,1)
            return this.defaults.layout(x + value.x + w + 1,y,((rest >= confighead.BUTTON - 2 ? _k_.min(rest,confighead.BUTTON) : 0)),1)
        }
    }

    confighead.prototype["draw"] = function ()
    {
        var field, focus, item

        var list = [this.folds,this.defaults]
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            field = list[_a_]
            focus = field.hasFocus()
            field.color.bg = (this.odd ? this.color.odd : this.color.even)
            var list1 = _k_.list(field.items)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                item = list1[_b_]
                item.color = (focus ? this.color.focus_button : this.color.button)
                item.fg = (focus ? this.color.focus_text : this.color.text)
            }
        }
        return confighead.__super__.draw.call(this)
    }

    return confighead
})()

export default confighead;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnaGVhZC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L2NvbmZpZ2hlYWQua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFrQixZQUFSOztPQUNRLGFBQVA7O09BQ08sWUFBWDs7T0FDVyxnQkFBQTtPQUFVLG9CQUFBOztPQUVyQixPQUFPLEtBQUssZ0JBQWdCLEtBQUssRUFBRSxLQUFJLEVBQUUsT0FBTzs7QUFFdEQsY0FBRDs7MkJBQVk7SUFRUixZQUFDLFVBQVE7SUFDVCxZQUFDLFVBQVE7SUFDVCxZQUFDLFdBQVE7SUFDVCxZQUFDLFdBQVE7YUFFVCxZQUFJOztRQUFEOzs7Ozs7Ozs7Ozs7Ozs7OzttREFFTyxLQUFDLE9BQU8sU0FBUztRQUV2QixLQUFDLFFBQVE7UUFFVCxLQUFDLFNBQVMsUUFBZSxNQUFNLE9BQU8sS0FBSztRQUMzQyxLQUFDLFNBQVMsUUFBZSxNQUFNLE9BQU8sS0FBSztRQUMzQyxLQUFDLFNBQVMsU0FBZSxNQUFNLE9BQU8sS0FBSztRQUMzQyxLQUFDLFNBQVMsT0FBZSxNQUFNLE9BQU8sS0FBSztRQUMzQyxLQUFDLFNBQVMsZUFBZSxNQUFNLE9BQU8sS0FBSyxNQUFNO1FBQ2pELEtBQUMsU0FBUyxhQUFlLE1BQU0sT0FBTyxLQUFLLE1BQU07UUFFakQsS0FBQyxRQUFXLEtBQUMsT0FBTyxTQUFZLFdBQVc7UUFDM0MsS0FBQyxXQUFXLEtBQUMsT0FBTyxZQUFZO1FBRWhDLEtBQUMsTUFBTSxHQUFNLG1CQUFTOzttQkFBVSxLQUFDLEtBQUssUUFBUSxVQUFTOztRQUN2RCxLQUFDLFNBQVMsR0FBRyxRQUFRLEtBQUM7UUFFdEIsS0FBQyxTQUFTLE1BQU0sR0FBRyxRQUFRO1FBRTNCLEtBQUMsUUFBUSxLQUFDLE1BQU0sS0FBQyxVQUFVLGVBQUs7O3VCQUFjLFVBQVUsS0FBQyxRQUFRLE1BQU0sTUFBTSxNQUFLLEtBQUssU0FBUyxNQUFNOzs7OzBCQUUxRyxxQkFBUSxNQUFLOzs7O1FBRVQsWUFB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
