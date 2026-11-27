var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function () { var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function () { var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post

import belt from "../tool/belt.js"
import sue from "../tool/sue.js"
import layout from "../tool/layout.js"

import mode from "../mode.js"

export default {
    mcNode:function ()
    {
        return this.sheetNodeAt(this.mainCursor())
    },
    sheetNodeAt:function (pos)
    {
        var left, node, _15_21_, _19_21_, _19_38_
    
        node = layout.nodeAtPos(this,pos)
        if (((node != null ? node.text : undefined) != null))
        {
            return node
        }
        left = layout.nodeAtPos(this,[pos[0] - 1,pos[1]])
        if (((left != null ? left.text : undefined) != null) && (left.editor != null))
        {
            if (pos[0] === (left.editor.state.s.lines[pos[1]] != null ? left.editor.state.s.lines[pos[1]].length : undefined))
            {
                return left
            }
        }
    },
    sheetMouse:function (type, pos, event)
    {
        var hit, _33_32_
    
        if (event.cmd || event.ctrl)
        {
            return false
        }
        hit = this.sheetNodeAt(pos)
        switch (type)
        {
            case 'press':
                if ((((_33_32_=event.count) != null ? _33_32_ : 1)) === 1 && event.shift && (hit != null) && hit === this.mcNode())
                {
                    return true
                }
                this.sheetClear()
                this.setMainCursor(pos)
                break
        }
    
        return true
    },
    sheetClear:function ()
    {
        var node, st, _46_28_
    
        delete this.sheetMulti
        var list = _k_.list(this.sheetTextNodes())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            node = list[_a_]
            st = (node.editor != null ? node.editor.state : undefined)
            if (st.hasCursorsHighlightsOrSelections())
            {
                st.clearCursors()
                st.clearHighlights()
                st.deselect()
            }
        }
    },
    sheetResetViews:function (nodes)
    {
        var node, reset, st, _57_28_
    
        reset = false
        var list = (nodes != null ? nodes : this.sheetTextNodes())
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            node = list[_b_]
            st = (node.editor != null ? node.editor.state : undefined)
            if (!(st != null))
            {
                continue
            }
            if (st.s.view[1] !== 0 || st.s.scrollOffset !== 0)
            {
                st.setView([0,0],0)
                reset = true
            }
        }
        return reset
    },
    sheetCursorsSet:function ()
    {
        if (this.mcNode())
        {
            return
        }
        if (!this.sheetResetViews())
        {
            return
        }
        return this.renderSheet({history:false,silent:true})
    },
    sheetTextNodes:function ()
    {
        var out, walk, _79_33_
    
        out = []
        walk = function (node)
        {
            var child, _76_40_, _77_39_
    
            if ((node.editor != null))
            {
                out.push(node)
            }
            var list = ((_77_39_=node.children) != null ? _77_39_ : [])
            for (var _c_ = 0; _c_ < list.length; _c_++)
            {
                child = list[_c_]
                walk(child)
            }
        }
        if ((this.rectree != null))
        {
            walk(this.rectree)
        }
        return out
    },
    insertIntoSheet:function (text)
    {
        var node
    
        node = layout.addTextNode(this,this.mainCursor(),text)
        if (!(node != null))
        {
            return false
        }
        layout.regionize(this)
        this.attachEditors()
        this.renderSheet()
        return true
    },
    sheetCellsForLine:function (y)
    {
        return sue.cellPositionsForLine(this.s.lines,y,[])
    },
    sheetPosInDirection:function (pos, dir, count = 1)
    {
        var cx, cy
    
        ;[cx,cy] = pos
        switch (dir)
        {
            case 'left':
                cx = _k_.max(0,cx - count)
                break
            case 'right':
                cx = _k_.min(cx + count,this.cells.cols)
                break
            case 'up':
                cy = _k_.max(0,cy - count)
                break
            case 'down':
                cy = _k_.min(this.s.lines.length - 1,cy + count)
                break
        }
    
        return this.sheetPosForCell([cx,cy])
    },
    sheetPosForCell:function (cell)
    {
        var cx, cy
    
        ;[cx,cy] = cell
        cy = _k_.clamp(0,this.s.lines.length - 1,cy)
        return this.sheetPosOnLine(cx,cy,this.sheetCellsForLine(cy))
    },
    sheetPosOnLine:function (cx, y, cells)
    {
        var gi, lastIndex
    
        lastIndex = cells.length - 1
        if (cx >= cells[lastIndex])
        {
            return [lastIndex + cx - cells[lastIndex],y]
        }
        for (gi = 0; gi < lastIndex; gi++)
        {
            if (cx < cells[gi + 1])
            {
                return [gi,y]
            }
        }
        return [lastIndex,y]
    },
    scaleSheetNode:function (delta)
    {
        var mc, node, old, pos, rect, scale, _130_25_, _137_27_
    
        if (!(this.rectree != null))
        {
            return
        }
        layout.absolutize(this)
        pos = this.mainCursor()
        node = layout.topmostIn(this.rectree,pos)
        if (!((node != null ? node.text : undefined) != null))
        {
            return
        }
        old = layout.scaleOf(node)
        scale = (delta === 0 ? 1 : _k_.clamp(1,7,old + delta))
        if (scale === old)
        {
            return
        }
        if (scale > 1)
        {
            node.scale = scale
        }
        else
        {
            delete node.scale
        }
        if (this.sheetCellsValue(node.w))
        {
            node.w = _k_.max(1,Math.floor(parseInt(node.w) / old)) * scale
        }
        if (this.sheetCellsValue(node.h))
        {
            node.h = _k_.max(1,Math.floor(parseInt(node.h) / old)) * scale
        }
        layout.regionize(this)
        this.attachEditors()
        this.sheetResetViews([node])
        rect = node.rect.abs
        mc = [_k_.clamp(rect.x,_k_.max(rect.x,rect.x + rect.w - 1),pos[0]),_k_.clamp(rect.y,_k_.max(rect.y,rect.y + rect.h - 1),pos[1])]
        this.setMainCursor(mc)
        this.renderSheet()
        return node
    },
    sheetCellsValue:function (value)
    {
        var pct
    
        if (!(value != null))
        {
            return false
        }
        pct = _k_.isStr(value) && value.endsWith('%')
        return !pct
    },
    deleteSheetNode:function (node)
    {
        var _176_25_, _180_49_
    
        if (!(this.rectree != null))
        {
            return
        }
        node = (node != null ? node : layout.nodeAtPos(this,this.mainCursor()))
        if (!(layout.removeNode(this.rectree,node) != null))
        {
            return
        }
        layout.regionize(this)
        this.renderSheet()
        return node
    },
    shiftSheetNode:function (node, dir)
    {
        var _190_25_
    
        if (!(this.rectree != null))
        {
            return
        }
        layout.absolutize(this)
        if (!layout.shiftNode(this.rectree,node,dir))
        {
            return
        }
        layout.regionize(this)
        this.renderSheet()
        return node
    },
    insertSheetNode:function (node, parent)
    {
        var _204_25_
    
        if (!(this.rectree != null))
        {
            return
        }
        layout.appendChild(((parent != null ? parent : this.rectree)),node)
        layout.regionize(this)
        this.renderSheet()
        return node
    },
    setSheetTree:function (rectree)
    {
        this.rectree = layout.pageOf(rectree)
        delete this.sheetSize
        this.s = this.s.set('rectree',layout.plainNode(this.rectree))
        return this
    },
    sheetText:function ()
    {
        var data
    
        console.log('sheet.sheetText -> sheetData')
        data = this.sheetData()
        return sue.ensue(data.text,data.sue)
    },
    clearSheet:function ()
    {
        delete this.rectree
        delete this.sheetSize
        this.s = this.s.set('rectree',null)
        return this
    },
    restoreSheet:function ()
    {
        var cell, _237_41_
    
        if (!(this.s.rectree != null))
        {
            return this.clearSheet()
        }
        cell = this.mainCursor()
        this.rectree = layout.liveNode(this.s.rectree)
        return this.renderSheet({history:false,silent:true})
    },
    fitSheet:function ()
    {
        var size, _247_25_, _251_23_
    
        if (!(this.rectree != null))
        {
            return
        }
        if (this.cells.cols < 1 || this.cells.rows < 1)
        {
            return
        }
        size = this.cells.size()
        if ((this.sheetSize != null) && _k_.eql(this.sheetSize, size))
        {
            return
        }
        this.sheetSize = size
        return this.renderSheet({history:false,silent:true})
    },
    commitSheet:function ()
    {
        return this.renderSheet({silent:true})
    },
    renderSheet:function (opt)
    {
        var data, mc, old, pos, _262_25_
    
        if (!(this.rectree != null))
        {
            return
        }
        mc = this.mainCursor()
        opt = (opt != null ? opt : {})
        data = this.sheetData(opt)
        old = this.s.lines
        this.segls = data.text.split('\n').map(function (text, i)
        {
            return (((old[i] != null) && kseg.str(old[i]) === text) ? old[i] : kseg(text))
        })
        this.changeLinesSegls()
        this.syntax.setSegls(this.s.lines)
        this.s = this.s.set('sue',data.sue)
        this.s = this.s.set('rectree',layout.plainNode(this.rectree))
        if ((mc != null))
        {
            pos = this.sheetPosForCell(mc)
            this.s = this.s.set('cursors',[pos])
            this.s = this.s.set('main',0)
        }
        this.segls = this.s.lines.slice()
        this.rowCache = null
        if (opt.history !== false)
        {
            this.r = []
        }
        this.emit('sue.changed')
        if (opt.history === false)
        {
            this.swapState()
        }
        else
        {
            this.pushState()
        }
        if ((pos != null))
        {
            this.adjustViewForMainCursor()
            if (!opt.silent)
            {
                mode.cursorsSet(this)
                this.emit('cursorsSet')
            }
        }
        return this
    },
    sheetData:function (opt)
    {
        var area, areas, root, row, y
    
        opt = (opt != null ? opt : {})
        root = layout.regionize(this)
        if (!(root != null))
        {
            return {text:'',sue:[]}
        }
        this.attachEditors(root)
        root.grid = layout.gridOf(root)
        root.rows = []
        for (y = 0; y < root.grid.length; y++)
        {
            root.rows.push(layout.lineOfRow(root.grid,y))
        }
        areas = []
        var list = _k_.list(root.rows)
        for (var _d_ = 0; _d_ < list.length; _d_++)
        {
            row = list[_d_]
            var list1 = _k_.list(row.areas)
            for (var _e_ = 0; _e_ < list1.length; _e_++)
            {
                area = list1[_e_]
                areas.push(area)
            }
        }
        return {text:root.rows.map(function (row)
        {
            return row.line
        }).join('\n'),sue:areas}
    },
    moveSheetNode:function (dir)
    {
        var cursor, maxX, maxY, moved, node, oldRect, rect, x, y, _328_25_
    
        if (!(this.rectree != null))
        {
            return
        }
        layout.absolutize(this)
        cursor = this.mainCursor()
        node = layout.topmostIn(this.rectree,cursor)
        if (!(node != null))
        {
            return
        }
        oldRect = _k_.clone(node.rect.abs)
        moved = layout.moveNode(this,node,dir)
        if (!(moved != null))
        {
            return
        }
        rect = moved.rect.abs
        maxX = _k_.max(rect.x,(rect.x + rect.w - 1))
        maxY = _k_.max(rect.y,(rect.y + rect.h - 1))
        x = _k_.clamp(rect.x,maxX,(rect.x + cursor[0] - oldRect.x))
        y = _k_.clamp(rect.y,maxY,(rect.y + cursor[1] - oldRect.y))
        this.setMainCursor(x,y)
        this.renderSheet()
        return moved
    },
    resizeSheetNode:function (dir)
    {
        var cursor, maxX, maxY, moved, node, oldRect, rect, x, y, _358_25_
    
        if (!(this.rectree != null))
        {
            return
        }
        layout.absolutize(this)
        cursor = this.mainCursor()
        node = layout.topmostIn(this.rectree,cursor)
        if (!(node != null))
        {
            return
        }
        oldRect = _k_.clone(node.rect.abs)
        moved = layout.resizeNode(this,node,dir)
        if (!(moved != null))
        {
            return
        }
        rect = moved.rect.abs
        maxX = _k_.max(rect.x,(rect.x + rect.w - 1))
        maxY = _k_.max(rect.y,(rect.y + rect.h - 1))
        x = _k_.clamp(rect.x,maxX,(rect.x + cursor[0] - oldRect.x))
        y = _k_.clamp(rect.y,maxY,(rect.y + cursor[1] - oldRect.y))
        this.setMainCursor(x,y)
        this.sheetResetViews([moved])
        this.renderSheet()
        return moved
    }
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvYWN0L3NoZWV0LmtvZGUiXSwibWFwcGluZ3MiOiI7O09BQ2EsVUFBQTtJQUFNO0lBQUs7O09BQ0wsV0FBWjtPQUFpQixVQUFqQjtPQUFxQixhQUFyQjs7T0FDWSxXQUFBOzs7SUFLZjs7ZUFBVyxLQUFDLFlBQVksS0FBQzs7SUFFekIsc0JBQWE7Ozs7UUFFVCxPQUFPLE9BQU8sVUFBVSxLQUFFO2NBRXZCLGVBQUEsS0FBTTs7bUJBQ0g7O1FBRU4sT0FBTyxPQUFPLFVBQVUsTUFBRyxJQUFJLEtBQUcsRUFBRSxJQUFJO2NBQ3JDLGVBQUEsS0FBTSwrQkFBVSxLQUFLOztnQkFDakIsSUFBSSxRQUFNLEtBQUssT0FBTyxNQUFNLEVBQUUsTUFBTSxJQUFJLGNBQTlCLEtBQUssT0FBTyxNQUFNLEVBQUUsTUFBTSxJQUFJLElBQUs7O3VCQUMxQzs7OztJQUVkLHFCQUFZLE1BQUssS0FBSTs7OztZQUVOLE1BQU0sT0FBTyxNQUFNOzttQkFBNUI7O1FBRUYsTUFBTSxLQUFDLFlBQVk7Z0JBRVo7O2lCQUVIOytCQUVRLE1BQU0sMkJBQVEsUUFBTSxLQUFNLE1BQU0sVUFBVSxnQkFBUyxRQUFPLEtBQUM7OzJCQUN6RDs7Z0JBRU4sS0FBQztnQkFDRCxLQUFDLGNBQWM7Ozs7ZUFFdkI7O0lBRUo7Ozs7ZUFFVyxLQUFDOzRCQUVJLEtBQUM7OztZQUFUO1lBQ0EsTUFBSyxLQUFLLGlCQUFMLEtBQUssT0FBUTtnQkFDZixHQUFHOztnQkFDRixHQUFHO2dCQUNILEdBQUc7Z0JBQ0gsR0FBRzs7OztJQUVmLDBCQUFpQjs7OztRQUViLFFBQVE7b0JBRUksZ0JBQUEsUUFBUSxLQUFDOzs7WUFBakI7WUFDQSxNQUFLLEtBQUssaUJBQUwsS0FBSyxPQUFRO2tCQUNGOztnQkFBaEI7O2dCQUNHLEdBQUcsRUFBRSxLQUFLLE9BQU0sS0FBSyxHQUFHLEVBQUUsaUJBQWdCOztnQkFDekMsR0FBRyxTQUFTLEVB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
//# sourceURL=../../../../kode/ked/edit/act/sheet.kode
