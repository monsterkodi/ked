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
                return r.opt.parent === row
            }).length)
        }
        return this.foldRow.field.count = this.rows.filter((function (r)
        {
            return r !== this.foldRow && !r.opt.parent
        }).bind(this)).length
    }

    configsection.prototype["addValue"] = function (path, spec, value, label, parent, entry = false)
    {
        var row, type, _54_26_, _58_104_

        type = ((_54_26_=(spec != null ? spec.type : undefined)) != null ? _54_26_ : configrow.guess(value))
        if (type === 'words' && (spec != null ? spec.fold : undefined))
        {
            row = this.addFold(path,spec,label,parent)
            return this.addRow(new configrow(this.screen,path,Object.assign({},spec,{info:''}),{label:`  ${((_58_104_=spec.title) != null ? _58_104_ : label)}`,parent:row}))
        }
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
                row.shown = closed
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
        var row, rows, space, top

        rows = this.shownRows()
        space = (this.isFolded() ? 0 : configsection.SPACE)
        this.above = space
        top = space
        var list = _k_.list(rows)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            row = list[_a_]
            row.top = top
            row.lines = row.height(valueCols)
            row.size = row.lines + space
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
        })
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
        var over, _197_26_

        if (this.hidden() || this.collapsed())
        {
            return
        }
        over = !event.handled && this.isTitleEvent(event)
        if (over !== (((_197_26_=this.over) != null ? _197_26_ : false)))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnc2VjdGlvbi5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9tZW51L2NvbmZpZ3NlY3Rpb24ua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTs7T0FDQSxZQUFUOztPQUNTLFdBQVo7O09BQ1ksZ0JBQUE7OztBQUVsQixpQkFBRDs7OEJBQWU7SUFNWCxlQUFDLFVBQU87SUFDUixlQUFDLFVBQU87YUFJUixlQUFJLFFBQVEsS0FBSyxNQUFNLE9BQU87O1FBQTNCO1FBQVE7UUFBSztRQUFNO1FBQU87Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztzREFFbkIsS0FBQyxpQkFBaUIsS0FBQztRQUV6QixvQkFBVyxLQUFDO1FBQ1osS0FBQyxRQUFVLEtBQUM7UUFDWixLQUFDO1FBQ0QsS0FBQyxNQUFVO1FBRVgsS0FBQyxTQUFTLE9BQVEsTUFBTSxPQUFPO1FBQy9CLEtBQUMsU0FBUyxNQUFRLE1BQU0sT0FBTztRQUMvQixLQUFDLFNBQVMsUUFBUSxNQUFNLE9BQU8sUUFBUTtRQUN2QyxLQUFDLFNBQVMsUUFBUSxNQUFNLE9BQU8sUUFBUTtRQUV2QyxLQUFDLFVBQVUsS0FBQyxTQUFTLEtBQUMsS0FBSyxLQUFLLEdBQUc7WUFFckIsVUFBWDs7WUFDQyxRQUFRLE9BQU8sZUFBSyxLQUFDO1lBQ3JCLFFBQVEsTUFBTSxPQUFPLE9BQU8sS0FBSyxTQUFTLGlCQUFROztnQ0FBTSxFQUFTOztnQ0FDckQ7OztnQkFBUjtnQkFDQSxLQUFDLFVBQVUsS0FBQyxJQUFJLE9BQU0sS0FBQyxlQUFELEtBQUMsS0FBTSxtQkFBTSxRQUFRLE1BQU0sS0FBSzs7Ozs7WUFFMUQsS0FBQyxXQUFXLFVBQVUsS0FBQyxRQUFRLEtBQUMsS0FBSzs7UUFFekMsS0FBQzs7OzZCQUVMOzs7OzRCQUVlLEtBQUM7OztZQUFSO2dCQUNZLElBQUksU0FBUTs7Z0JBQXhCOztZQUNBLFFBQVEsSUFBSTtZQUNaLElBQUksTUFBTSxTQUFpQixVQUFULFNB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
