var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isArr: function (o) {return Array.isArray(o)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }}

var configsection

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import theme from "../../theme/theme.js"

import view from "../base/view.js"

import configrow from "./configrow.js"


configsection = (function ()
{
    _k_.extend(configsection, view)
    configsection["SCALE"] = 2
    configsection["SPACE"] = 1
    function configsection (screen, key, spec, value, folds)
    {
        this.screen = screen
        this.key = key
        this.spec = spec
        this.value = value
        this.folds = folds
    
        var content, name, names, row, spec, type, _21_26_, _36_31_, _43_38_, _44_52_

        this["draw"] = this["draw"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["isTitleEvent"] = this["isTitleEvent"].bind(this)
        this["fields"] = this["fields"].bind(this)
        this["clear"] = this["clear"].bind(this)
        this["place"] = this["place"].bind(this)
        this["titleScale"] = this["titleScale"].bind(this)
        this["measure"] = this["measure"].bind(this)
        this["titleWidth"] = this["titleWidth"].bind(this)
        this["shownRows"] = this["shownRows"].bind(this)
        this["filter"] = this["filter"].bind(this)
        this["matches"] = this["matches"].bind(this)
        this["isClosed"] = this["isClosed"].bind(this)
        this["toggleFold"] = this["toggleFold"].bind(this)
        this["onFold"] = this["onFold"].bind(this)
        this["sync"] = this["sync"].bind(this)
        this["del"] = this["del"].bind(this)
        this["addRow"] = this["addRow"].bind(this)
        this["addFold"] = this["addFold"].bind(this)
        this["addEntries"] = this["addEntries"].bind(this)
        this["addValue"] = this["addValue"].bind(this)
        this["entryCount"] = this["entryCount"].bind(this)
        configsection.__super__.constructor.call(this,this.screen,`config.${this.key}.section`)
        content = ((_21_26_=this.value) != null ? _21_26_ : {})
        this.leaf = _k_.isStr((this.spec != null ? this.spec.type : undefined)) || !(_k_.isObj(content))
        this.title = this.key
        if (this.leaf && (this.spec != null ? this.spec.title : undefined))
        {
            this.title = this.spec.title
        }
        this.rows = []
        this.odd = false
        this.setColor('even',theme.config.even)
        this.setColor('odd',theme.config.odd)
        this.setColor('title',theme.config.section.fg)
        this.setColor('hover',theme.config.section.hover)
        this.foldRow = this.addFold([this.key],((this.leaf ? this.spec : null)),'',null)
        if (this.leaf)
        {
            type = ((_36_31_=(this.spec != null ? this.spec.type : undefined)) != null ? _36_31_ : configrow.guess(this.value))
            if (type === 'map')
            {
                this.addEntries([this.key],this.spec,this.value,null)
            }
            else
            {
                spec = ((this.spec != null ? this.spec.fold : undefined) ? Object.assign({},this.spec,{info:''}) : this.spec)
                this.addRow(new configrow(this.screen,[this.key],spec))
            }
        }
        else
        {
            names = Object.keys(((_43_38_=this.spec) != null ? _43_38_ : {}))
            names = names.concat(Object.keys(((_44_52_=this.value) != null ? _44_52_ : {})).filter(function (n)
            {
                return !(_k_.in(n,names))
            }))
            var list = _k_.list(names)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                name = list[_a_]
                this.addValue([this.key,name],(this.spec != null ? this.spec[name] : undefined),(this.value != null ? this.value[name] : undefined),name,null)
            }
        }
        var list1 = _k_.list(this.rows)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            row = list1[_b_]
            if (row.type === 'fold')
            {
                row.field.count = this.rows.filter(function (r)
                {
                    return r.opt.parent === row
                }).length
            }
        }
        this.foldRow.field.count = this.entryCount()
    }

    configsection.prototype["entryCount"] = function ()
    {
        if (this.leaf && _k_.isArr(this.value))
        {
            return this.value.length
        }
        return this.rows.filter(function (r)
        {
            return r.type !== 'fold'
        }).length
    }

    configsection.prototype["addValue"] = function (path, spec, value, label, parent, entry = false)
    {
        var row, type, _59_26_

        type = ((_59_26_=(spec != null ? spec.type : undefined)) != null ? _59_26_ : configrow.guess(value))
        if (type !== 'map')
        {
            return this.addRow(new configrow(this.screen,path,spec,{label:label,parent:parent,entry:entry}))
        }
        if (_k_.empty(value))
        {
            return
        }
        row = this.addFold(path,spec,label,parent)
        return this.addEntries(path,spec,value,row)
    }

    configsection.prototype["addEntries"] = function (path, spec, value, parent)
    {
        var entry, indent, name

        entry = ((spec != null ? spec.entry : undefined) ? Object.assign({},spec,{type:spec.entry,info:''}) : null)
        indent = (parent ? '  ' : '')
        var list = _k_.list(Object.keys((value != null ? value : {})))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            name = list[_a_]
            this.addValue(path.concat([name]),entry,value[name],indent + name,parent,true)
        }
    }

    configsection.prototype["addFold"] = function (path, spec, label, parent)
    {
        var key, row, _80_20_

        key = path.join('.')
        this.folds[key] = ((_80_20_=this.folds[key]) != null ? _80_20_ : (spec != null ? spec.fold : undefined) === true)
        row = new configrow(this.screen,path,spec,{label:label,parent:parent,type:'fold',inLabel:_k_.empty((label))})
        row.foldKey = key
        row.field.closed = this.folds[key]
        row.on('fold',this.onFold)
        return this.addRow(row)
    }

    configsection.prototype["addRow"] = function (row)
    {
        this.rows.push(row)
        return row
    }

    configsection.prototype["del"] = function ()
    {
        var row

        var list = _k_.list(this.rows)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            row = list[_a_]
            row.del()
        }
        return this.unregister()
    }

    configsection.prototype["sync"] = function ()
    {
        var row

        var list = _k_.list(this.rows)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            row = list[_a_]
            row.sync()
        }
    }

    configsection.prototype["onFold"] = function (row)
    {
        return this.folds[row.foldKey] = row.field.closed
    }

    configsection.prototype["toggleFold"] = function ()
    {
        return this.foldRow.field.change(!(this.foldRow.field.closed))
    }

    configsection.prototype["isClosed"] = function (row)
    {
        while (row = row.opt.parent)
        {
            if (row.field.closed)
            {
                return true
            }
        }
        return false
    }

    configsection.prototype["matches"] = function (row, filter)
    {
        var text

        text = [this.title,row.path.join(' '),row.info,this.foldRow.info]
        if (row.opt.parent)
        {
            text.push(row.opt.parent.info)
        }
        text = text.join(' ').toLowerCase()
        return filter.every(function (w)
        {
            return text.includes(w)
        })
    }

    configsection.prototype["filter"] = function (words)
    {
        var closed, row

        closed = this.foldRow.field.closed
        var list = _k_.list(this.rows)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            row = list[_a_]
            if (words.length)
            {
                row.shown = row.type !== 'fold' && this.matches(row,words)
            }
            else if (row === this.foldRow)
            {
                row.shown = closed || (this.leaf && (this.spec != null ? this.spec.fold : undefined) === true)
            }
            else
            {
                row.shown = !closed && !this.isClosed(row)
            }
        }
    }

    configsection.prototype["shownRows"] = function ()
    {
        return this.rows.filter(function (r)
        {
            return r.shown
        })
    }

    configsection.prototype["titleWidth"] = function ()
    {
        return configsection.SCALE * kseg.width(this.title)
    }

    configsection.prototype["measure"] = function (valueCols)
    {
        var row, top

        top = 0
        var list = _k_.list(this.shownRows())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            row = list[_a_]
            row.top = top
            row.lines = row.height(valueCols)
            row.size = row.lines + configsection.SPACE
            top += row.size
        }
        return this.size = (top ? _k_.max(top,configsection.SCALE) : 0)
    }

    configsection.prototype["titleScale"] = function ()
    {
        return (this.foldRow.shown && this.foldRow.field.closed ? 1 : configsection.SCALE)
    }

    configsection.prototype["place"] = function (x, y, cols, top, bottom, columns)
    {
        var r1, r2, row, y1, y2

        y1 = _k_.max(y,top)
        y2 = _k_.min(y + this.size,bottom)
        this.columns = columns
        this.cut = y1 - y
        this.layout(x,y1,cols,_k_.max(0,y2 - y1))
        var list = _k_.list(this.rows)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            row = list[_a_]
            r1 = _k_.max(y + row.top,top)
            r2 = _k_.min(y + row.top + row.lines,bottom)
            if (row.shown && r1 < r2)
            {
                row.place(x,r1,cols,r2 - r1,r1 - (y + row.top),columns)
            }
            else
            {
                row.clear()
            }
        }
    }

    configsection.prototype["clear"] = function ()
    {
        var row

        this.layout(0,0,0,0)
        var list = _k_.list(this.rows)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            row = list[_a_]
            row.clear()
        }
    }

    configsection.prototype["fields"] = function ()
    {
        return this.rows.map(function (r)
        {
            return r.field
        })
    }

    configsection.prototype["isTitleEvent"] = function (event)
    {
        var scale, x, y

        ;[x,y] = this.eventCell(event)
        scale = this.titleScale()
        if (!((0 <= y + this.cut && y + this.cut < scale)) || y < 0 || y >= this.cells.rows)
        {
            return false
        }
        return (0 <= x - this.columns.section.x && x - this.columns.section.x < _k_.min(this.columns.section.w,scale * kseg.width(this.title)))
    }

    configsection.prototype["onMouse"] = function (event)
    {
        var over, _190_26_

        if (this.hidden() || this.collapsed())
        {
            return
        }
        over = !event.handled && this.isTitleEvent(event)
        if (over !== (((_190_26_=this.over) != null ? _190_26_ : false)))
        {
            this.over = over
            this.redraw()
        }
        if (over && event.type === 'press' && event.button === 'left')
        {
            this.toggleFold()
            return {redraw:true}
        }
        return false
    }

    configsection.prototype["draw"] = function ()
    {
        var bg, end, fg, row, scale, seg, w, x

        if (this.hidden() || this.collapsed())
        {
            return
        }
        bg = (this.odd ? this.color.odd : this.color.even)
        this.cells.fill_rect(0,0,-1,-1,' ',null,bg)
        x = this.columns.section.x
        end = x + this.columns.section.w
        fg = (this.over ? this.color.hover : this.color.title)
        scale = this.titleScale()
        var list = _k_.list(kseg(this.title))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            seg = list[_a_]
            w = scale * _k_.max(1,kseg.segWidth(seg))
            if (x + w > end)
            {
                break
            }
            if (scale > this.cut)
            {
                this.cells.add_scaled(x,-this.cut,seg,fg,bg,scale,null,'b')
            }
            x += w
        }
        var list1 = _k_.list(this.rows)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            row = list1[_b_]
            row.draw()
        }
    }

    return configsection
})()

export default configsection;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnc2VjdGlvbi5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L2NvbmZpZ3NlY3Rpb24ua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTs7T0FDQSxZQUFUOztPQUNTLFdBQVo7O09BQ1ksZ0JBQUE7OztBQUVsQixpQkFBRDs7OEJBQWU7SUFNWCxlQUFDLFVBQU87SUFDUixlQUFDLFVBQU87YUFJUixlQUFJLFFBQVEsS0FBSyxNQUFNLE9BQU87O1FBQTNCO1FBQVE7UUFBSztRQUFNO1FBQU87Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O3NEQUVuQixLQUFDLGlCQUFpQixLQUFDO1FBRXpCLG9CQUFXLEtBQUM7UUFDWixLQUFDLE9BQXlCLFdBQWYsS0FBQyxlQUFELEtBQUMsS0FBTSx3QkFBK0IsVUFBWDtRQUN0QyxLQUFDLFFBQVUsS0FBQztZQUNjLEtBQUMsU0FBUyxLQUFDLGVBQUQsS0FBQyxLQUFNOztZQUEzQyxLQUFDLFFBQVUsS0FBQyxLQUFLOztRQUNqQixLQUFDO1FBQ0QsS0FBQyxNQUFVO1FBRVgsS0FBQyxTQUFTLE9BQVEsTUFBTSxPQUFPO1FBQy9CLEtBQUMsU0FBUyxNQUFRLE1BQU0sT0FBTztRQUMvQixLQUFDLFNBQVMsUUFBUSxNQUFNLE9BQU8sUUFBUTtRQUN2QyxLQUFDLFNBQVMsUUFBUSxNQUFNLE9BQU8sUUFBUTtRQUV2QyxLQUFDLFVBQVUsS0FBQyxTQUFTLEtBQUMsT0FBTSxLQUFDLE9BQU8sS0FBQyxPQUFPLE9BQU0sR0FBRztZQUVsRCxLQUFDOztZQUNBLGtCQUFPLEtBQUMsZUFBRCxLQUFDLEtBQU0sdUNBQU8sVUFBVSxNQUFNLEtBQUM7Z0JBQ25DLFNBQVE7O2dCQUNQLEtBQUMsWUFBWSxLQUFDLEtBQUssS0FBQyxLQUFLLEtBQUMsTUFBTTs7OztnQkFFaEMsU0FBTyxLQUFDLGVBQUQsS0FBQyxLQUFNLG9CQUFPLE9BQU8sVUFBVSxLQUFDLE1BQU0sS0FBSyxPQUFPLEtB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
