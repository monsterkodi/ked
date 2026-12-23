var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isArr: function (o) {return Array.isArray(o)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }}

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
    
        var content, name, names, _21_26_, _34_38_

        this["draw"] = this["draw"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["isTitleEvent"] = this["isTitleEvent"].bind(this)
        this["fields"] = this["fields"].bind(this)
        this["clear"] = this["clear"].bind(this)
        this["place"] = this["place"].bind(this)
        this["titleScale"] = this["titleScale"].bind(this)
        this["isFolded"] = this["isFolded"].bind(this)
        this["measure"] = this["measure"].bind(this)
        this["titleWidth"] = this["titleWidth"].bind(this)
        this["shownRows"] = this["shownRows"].bind(this)
        this["filter"] = this["filter"].bind(this)
        this["isFound"] = this["isFound"].bind(this)
        this["matches"] = this["matches"].bind(this)
        this["isClosed"] = this["isClosed"].bind(this)
        this["toggleFold"] = this["toggleFold"].bind(this)
        this["onFold"] = this["onFold"].bind(this)
        this["sync"] = this["sync"].bind(this)
        this["del"] = this["del"].bind(this)
        this["addRow"] = this["addRow"].bind(this)
        this["addFold"] = this["addFold"].bind(this)
        this["addItems"] = this["addItems"].bind(this)
        this["addEntries"] = this["addEntries"].bind(this)
        this["addValue"] = this["addValue"].bind(this)
        this["countRows"] = this["countRows"].bind(this)
        configsection.__super__.constructor.call(this,this.screen,`config.${this.key}.section`)
        content = ((_21_26_=this.value) != null ? _21_26_ : {})
        this.title = this.key
        this.rows = []
        this.odd = false
        this.setColor('even',theme.config.even)
        this.setColor('odd',theme.config.odd)
        this.setColor('title',theme.config.section.fg)
        this.setColor('hover',theme.config.section.hover)
        this.foldRow = this.addFold([this.key],null,'',null)
        if (_k_.isObj(content))
        {
            names = Object.keys(((_34_38_=this.spec) != null ? _34_38_ : {}))
            names = names.concat(Object.keys(content).filter(function (n)
            {
                return !(_k_.in(n,names))
            }))
            var list = _k_.list(names)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                name = list[_a_]
                this.addValue([this.key,name],(this.spec != null ? this.spec[name] : undefined),content[name],name,null)
            }
        }
        else
        {
            this.addRow(new configrow(this.screen,[this.key],null))
        }
        this.countRows()
    }

    configsection.prototype["countRows"] = function ()
    {
        var row, value

        var list = _k_.list(this.rows)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            row = list[_a_]
            if (row.type !== 'fold')
            {
                continue
            }
            value = row.raw()
            row.field.count = (_k_.isArr(value) ? value.length : this.rows.filter(function (r)
            {
                return r.opt.parent === row && r.type !== 'add'
            }).length)
        }
        return this.foldRow.field.count = this.rows.filter((function (r)
        {
            return r !== this.foldRow && !r.opt.parent
        }).bind(this)).length
    }

    configsection.prototype["addValue"] = function (path, spec, value, label, parent, entry = false)
    {
        var row, type, _54_26_

        type = ((_54_26_=(spec != null ? spec.type : undefined)) != null ? _54_26_ : configrow.guess(value))
        if (type === 'list')
        {
            row = this.addFold(path,spec,label,parent)
            this.addItems(path,value,row)
            return this.addRow(new configrow(this.screen,path,spec,{parent:row,type:'add'}))
        }
        if (type !== 'map')
        {
            return this.addRow(new configrow(this.screen,path,spec,{label:label,parent:parent,entry:entry}))
        }
        if (_k_.empty(value) && !(spec != null ? spec.entry : undefined))
        {
            return
        }
        row = this.addFold(path,spec,label,parent)
        this.addEntries(path,spec,value,row)
        if ((spec != null ? spec.entry : undefined))
        {
            return this.addRow(new configrow(this.screen,path,spec,{parent:row,type:'add',inLabel:true}))
        }
    }

    configsection.prototype["addEntries"] = function (path, spec, value, parent)
    {
        var entry, indent, name

        entry = ((spec != null ? spec.entry : undefined) ? Object.assign({},spec,{type:spec.entry,preset:spec.value,info:''}) : null)
        indent = (parent ? '  ' : '')
        var list = _k_.list(Object.keys((value != null ? value : {})))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            name = list[_a_]
            this.addValue(path.concat([name]),entry,value[name],indent + name,parent,true)
        }
    }

    configsection.prototype["addItems"] = function (path, value, parent)
    {
        var index, item, items

        items = (_k_.isArr(value) ? value : [])
        var list = _k_.list(items)
        for (index = 0; index < list.length; index++)
        {
            item = list[index]
            this.addRow(new configrow(this.screen,path.concat([index]),{type:'text',info:''},{parent:parent,entry:true,item:true}))
        }
    }

    configsection.prototype["addFold"] = function (path, spec, label, parent)
    {
        var key, row, _87_20_

        key = path.join('.')
        this.folds[key] = ((_87_20_=this.folds[key]) != null ? _87_20_ : (spec != null ? spec.fold : undefined) === true)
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
        return this.countRows()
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
        var path, text

        path = (row.opt.item ? row.opt.parent.path.concat([row.raw()]) : row.path)
        text = [this.title,path.join(' '),row.info,this.foldRow.info]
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

    configsection.prototype["isFound"] = function (row, filter)
    {
        var text

        if (row.type === 'add')
        {
            return false
        }
        if (row.type === 'fold' && (row.spec != null ? row.spec.type : undefined) !== 'list')
        {
            return false
        }
        if (row.opt.item && row.field.hasFocus())
        {
            return true
        }
        if (!this.matches(row,filter))
        {
            return false
        }
        if (!row.opt.item || !row.opt.parent.field.closed)
        {
            return true
        }
        text = String(row.raw()).toLowerCase()
        return filter.some(function (w)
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
                row.shown = this.isFound(row,words)
            }
            else if (row === this.foldRow)
            {
                row.shown = closed
            }
            else
            {
                row.shown = !closed && !this.isClosed(row)
            }
            if (words.length && row.shown && row.opt.item)
            {
                row.opt.parent.shown = true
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

    configsection.prototype["measure"] = function ()
    {
        var i, parent, row, rows, space, tight, top

        rows = this.shownRows()
        space = (this.isFolded() ? 0 : configsection.SPACE)
        this.above = space
        top = space
        var list = _k_.list(rows)
        for (i = 0; i < list.length; i++)
        {
            row = list[i]
            parent = row.opt.parent
            tight = parent && (rows[i + 1] != null ? rows[i + 1].opt.parent : undefined) === parent
            row.top = top
            row.size = 1 + ((tight ? 0 : space))
            top += row.size
        }
        return this.size = (rows.length ? _k_.max(top,this.above + this.titleScale() + space) : 0)
    }

    configsection.prototype["isFolded"] = function ()
    {
        return this.foldRow.shown && this.foldRow.field.closed
    }

    configsection.prototype["titleScale"] = function ()
    {
        return (this.isFolded() ? 1 : configsection.SCALE)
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
        }).concat(this.rows.map(function (r)
        {
            return r.namer
        }).filter(function (n)
        {
            return n
        }))
    }

    configsection.prototype["isTitleEvent"] = function (event)
    {
        var scale, x, y

        ;[x,y] = this.eventCell(event)
        scale = this.titleScale()
        if (!((0 <= y + this.cut - this.above && y + this.cut - this.above < scale)) || y < 0 || y >= this.cells.rows)
        {
            return false
        }
        return (0 <= x - this.columns.section.x && x - this.columns.section.x < _k_.min(this.columns.section.w,scale * kseg.width(this.title)))
    }

    configsection.prototype["onMouse"] = function (event)
    {
        var over, _222_26_

        if (this.hidden() || this.collapsed())
        {
            return
        }
        over = !event.handled && this.isTitleEvent(event)
        if (over !== (((_222_26_=this.over) != null ? _222_26_ : false)))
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
        var list = _k_.list(kseg(configrow.clip(this.title,parseInt(this.columns.section.w / scale))))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            seg = list[_a_]
            w = scale * _k_.max(1,kseg.segWidth(seg))
            if (x + w > end)
            {
                break
            }
            if (this.above + scale > this.cut)
            {
                this.cells.add_scaled(x,this.above - this.cut,seg,fg,bg,scale,null,'b')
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnc2VjdGlvbi5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L2NvbmZpZ3NlY3Rpb24ua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTs7T0FDQSxZQUFUOztPQUNTLFdBQVo7O09BQ1ksZ0JBQUE7OztBQUVsQixpQkFBRDs7OEJBQWU7SUFNWCxlQUFDLFVBQU87SUFDUixlQUFDLFVBQU87YUFJUixlQUFJLFFBQVEsS0FBSyxNQUFNLE9BQU87O1FBQTNCO1FBQVE7UUFBSztRQUFNO1FBQU87Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O3NEQUVuQixLQUFDLGlCQUFpQixLQUFDO1FBRXpCLG9CQUFXLEtBQUM7UUFDWixLQUFDLFFBQVUsS0FBQztRQUNaLEtBQUM7UUFDRCxLQUFDLE1BQVU7UUFFWCxLQUFDLFNBQVMsT0FBUSxNQUFNLE9BQU87UUFDL0IsS0FBQyxTQUFTLE1BQVEsTUFBTSxPQUFPO1FBQy9CLEtBQUMsU0FBUyxRQUFRLE1BQU0sT0FBTyxRQUFRO1FBQ3ZDLEtBQUMsU0FBUyxRQUFRLE1BQU0sT0FBTyxRQUFRO1FBRXZDLEtBQUMsVUFBVSxLQUFDLFNBQVMsS0FBQyxLQUFLLEtBQUssR0FBRztZQUVyQixVQUFYOztZQUNDLFFBQVEsT0FBTyxlQUFLLEtBQUM7WUFDckIsUUFBUSxNQUFNLE9BQU8sT0FBTyxLQUFLLFNBQVMsaUJBQVE7O2dDQUFNLEVBQVM7O2dDQUNyRDs7O2dCQUFSO2dCQUNBLEtBQUMsVUFBVSxLQUFDLElBQUksT0FBTSxLQUFDLGVBQUQsS0FBQyxLQUFNLG1CQUFNLFFBQVEsTUFBTSxLQUFLOzs7OztZQUUxRCxLQUFDLFdBQVcsVUFBVSxLQUFDLFFBQVEsS0FBQyxLQUFLOztRQUV6QyxLQUFDOzs7NkJBRUw7Ozs7NEJBRWUsS0FBQzs7O1lBQVI7Z0JBQ1ksSUFBSSxTQUFROztnQkFBeEI7O1lBQ0EsUUFBUSxJQUFJO1lBQ1osSUFBSSxNQUFNLFNBQWlCLFVBQVQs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
