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
    function configsection (screen, key, spec, value, folds)
    {
        this.screen = screen
        this.key = key
        this.spec = spec
        this.value = value
        this.folds = folds
    
        var content, name, names, row, spec, type, _20_26_, _35_31_, _42_38_, _43_52_

        this["draw"] = this["draw"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["isTitleEvent"] = this["isTitleEvent"].bind(this)
        this["fields"] = this["fields"].bind(this)
        this["clear"] = this["clear"].bind(this)
        this["place"] = this["place"].bind(this)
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
        content = ((_20_26_=this.value) != null ? _20_26_ : {})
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
            type = ((_35_31_=(this.spec != null ? this.spec.type : undefined)) != null ? _35_31_ : configrow.guess(this.value))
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
            names = Object.keys(((_42_38_=this.spec) != null ? _42_38_ : {}))
            names = names.concat(Object.keys(((_43_52_=this.value) != null ? _43_52_ : {})).filter(function (n)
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
        var row, type, _58_26_

        type = ((_58_26_=(spec != null ? spec.type : undefined)) != null ? _58_26_ : configrow.guess(value))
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
        var key, row, _79_20_

        key = path.join('.')
        this.folds[key] = ((_79_20_=this.folds[key]) != null ? _79_20_ : (spec != null ? spec.fold : undefined) === true)
        row = new configrow(this.screen,path,spec,{label:label,parent:parent,type:'fold'})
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
            row.size = row.height(valueCols)
            top += row.size
        }
        return this.size = (top ? _k_.max(top,configsection.SCALE) : 0)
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
            r2 = _k_.min(y + row.top + row.size,bottom)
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
        var x, y

        ;[x,y] = this.eventCell(event)
        if (!((0 <= y + this.cut && y + this.cut < configsection.SCALE)) || y < 0 || y >= this.cells.rows)
        {
            return false
        }
        return (0 <= x - this.columns.section.x && x - this.columns.section.x < _k_.min(this.columns.section.w,this.titleWidth()))
    }

    configsection.prototype["onMouse"] = function (event)
    {
        var over, _185_26_

        if (this.hidden() || this.collapsed())
        {
            return
        }
        over = !event.handled && this.isTitleEvent(event)
        if (over !== (((_185_26_=this.over) != null ? _185_26_ : false)))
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
        scale = configsection.SCALE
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
                this.cells.add_scaled(x,-this.cut,seg,fg,bg,scale)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnc2VjdGlvbi5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L2NvbmZpZ3NlY3Rpb24ua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTs7T0FDQSxZQUFUOztPQUNTLFdBQVo7O09BQ1ksZ0JBQUE7OztBQUVsQixpQkFBRDs7OEJBQWU7SUFNWCxlQUFDLFVBQU87YUFJUixlQUFJLFFBQVEsS0FBSyxNQUFNLE9BQU87O1FBQTNCO1FBQVE7UUFBSztRQUFNO1FBQU87Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7c0RBRW5CLEtBQUMsaUJBQWlCLEtBQUM7UUFFekIsb0JBQVcsS0FBQztRQUNaLEtBQUMsT0FBeUIsV0FBZixLQUFDLGVBQUQsS0FBQyxLQUFNLHdCQUErQixVQUFYO1FBQ3RDLEtBQUMsUUFBVSxLQUFDO1lBQ2MsS0FBQyxTQUFTLEtBQUMsZUFBRCxLQUFDLEtBQU07O1lBQTNDLEtBQUMsUUFBVSxLQUFDLEtBQUs7O1FBQ2pCLEtBQUM7UUFDRCxLQUFDLE1BQVU7UUFFWCxLQUFDLFNBQVMsT0FBUSxNQUFNLE9BQU87UUFDL0IsS0FBQyxTQUFTLE1BQVEsTUFBTSxPQUFPO1FBQy9CLEtBQUMsU0FBUyxRQUFRLE1BQU0sT0FBTyxRQUFRO1FBQ3ZDLEtBQUMsU0FBUyxRQUFRLE1BQU0sT0FBTyxRQUFRO1FBRXZDLEtBQUMsVUFBVSxLQUFDLFNBQVMsS0FBQyxPQUFNLEtBQUMsT0FBTyxLQUFDLE9BQU8sT0FBTSxHQUFHO1lBRWxELEtBQUM7O1lBQ0Esa0JBQU8sS0FBQyxlQUFELEtBQUMsS0FBTSx1Q0FBTyxVQUFVLE1BQU0sS0FBQztnQkFDbkMsU0FBUTs7Z0JBQ1AsS0FBQyxZQUFZLEtBQUMsS0FBSyxLQUFDLEtBQUssS0FBQyxNQUFNOzs7O2dCQUVoQyxTQUFPLEtBQUMsZUFBRCxLQUFDLEtBQU0sb0JBQU8sT0FBTyxVQUFVLEtBQUMsTUFBTSxLQUFLLE9BQU8sS0FBQztnQkFDMUQsS0FBQyxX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
