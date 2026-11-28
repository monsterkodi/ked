var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function () { var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function () { var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post

import belt from "../tool/belt.js"
import sue from "../tool/sue.js"
import layout from "../tool/layout.js"

import mode from "../mode.js"

export default function ()
{
    return {mcNode:(function ()
    {
        return this.sheetNodeAt(this.mainCursor())
    }).bind(this),sheetNodeAt:(function (pos)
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
    }).bind(this),sheetMouse:(function (type, pos, event)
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
    }).bind(this),sheetClear:(function ()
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
    }).bind(this),sheetResetViews:(function (nodes)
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
    }).bind(this),sheetCursorsSet:(function ()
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
    }).bind(this),sheetTextNodes:(function ()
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
    }).bind(this),insertIntoSheet:(function (text)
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
    }).bind(this),sheetCellsForLine:(function (y)
    {
        return sue.cellPositionsForLine(this.s.lines,y,[])
    }).bind(this),sheetPosInDirection:(function (pos, dir, count = 1)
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
    }).bind(this),sheetPosForCell:(function (cell)
    {
        var cx, cy

        ;[cx,cy] = cell
        cy = _k_.clamp(0,this.s.lines.length - 1,cy)
        return this.sheetPosOnLine(cx,cy,this.sheetCellsForLine(cy))
    }).bind(this),sheetPosOnLine:(function (cx, y, cells)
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
    }).bind(this),scaleSheetNode:(function (delta)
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
    }).bind(this),sheetCellsValue:(function (value)
    {
        var pct

        if (!(value != null))
        {
            return false
        }
        pct = _k_.isStr(value) && value.endsWith('%')
        return !pct
    }).bind(this),deleteSheetNode:(function (node)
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
    }).bind(this),shiftSheetNode:(function (node, dir)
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
    }).bind(this),insertSheetNode:(function (node, parent)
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
    }).bind(this),setSheetTree:(function (rectree)
    {
        this.rectree = layout.pageOf(rectree)
        delete this.sheetSize
        this.s = this.s.set('rectree',layout.plainNode(this.rectree))
        return this
    }).bind(this),sheetText:(function ()
    {
        var data

        console.log('sheet.sheetText -> sheetData')
        data = this.sheetData()
        return sue.ensue(data.text,data.sue)
    }).bind(this),clearSheet:(function ()
    {
        delete this.rectree
        delete this.sheetSize
        this.s = this.s.set('rectree',null)
        return this
    }).bind(this),restoreSheet:(function ()
    {
        var cell, _237_41_

        if (!(this.s.rectree != null))
        {
            return this.clearSheet()
        }
        cell = this.mainCursor()
        this.rectree = layout.liveNode(this.s.rectree)
        return this.renderSheet({history:false,silent:true})
    }).bind(this),fitSheet:(function ()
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
    }).bind(this),commitSheet:(function ()
    {
        return this.renderSheet({silent:true})
    }).bind(this),renderSheet:(function (opt)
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
    }).bind(this),sheetData:(function (opt)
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
    }).bind(this),moveSheetNode:(function (dir)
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
    }).bind(this),resizeSheetNode:(function (dir)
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
    }).bind(this)}
};

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvYWN0L3NoZWV0LmtvZGUiXSwibWFwcGluZ3MiOiI7O09BQ2EsVUFBQTtJQUFNO0lBQUs7O09BQ0wsV0FBWjtPQUFpQixVQUFqQjtPQUFxQixhQUFyQjs7T0FDWSxXQUFBOzs7O1lBS2Y7O2VBQVcsS0FBQyxZQUFZLEtBQUM7a0JBRXpCLHVCQUFhOzs7O1FBRVQsT0FBTyxPQUFPLFVBQVUsS0FBRTtjQUV2QixlQUFBLEtBQU07O21CQUNIOztRQUVOLE9BQU8sT0FBTyxVQUFVLE1BQUcsSUFBSSxLQUFHLEVBQUUsSUFBSTtjQUNyQyxlQUFBLEtBQU0sK0JBQVUsS0FBSzs7Z0JBQ2pCLElBQUksUUFBTSxLQUFLLE9BQU8sTUFBTSxFQUFFLE1BQU0sSUFBSSxjQUE5QixLQUFLLE9BQU8sTUFBTSxFQUFFLE1BQU0sSUFBSSxJQUFLOzt1QkFDMUM7OztrQkFFZCxzQkFBWSxNQUFLLEtBQUk7Ozs7WUFFTixNQUFNLE9BQU8sTUFBTTs7bUJBQTVCOztRQUVGLE1BQU0sS0FBQyxZQUFZO2dCQUVaOztpQkFFSDsrQkFFUSxNQUFNLDJCQUFRLFFBQU0sS0FBTSxNQUFNLFVBQVUsZ0JBQVMsUUFBTyxLQUFDOzsyQkFDekQ7O2dCQUVOLEtBQUM7Z0JBQ0QsS0FBQyxjQUFjOzs7O2VBRXZCO2tCQUVKOzs7O2VBRVcsS0FBQzs0QkFFSSxLQUFDOzs7WUFBVDtZQUNBLE1BQUssS0FBSyxpQkFBTCxLQUFLLE9BQVE7Z0JBQ2YsR0FBRzs7Z0JBQ0YsR0FBRztnQkFDSCxHQUFHO2dCQUNILEdBQUc7OztrQkFFZiwyQkFBaUI7Ozs7UUFFYixRQUFRO29CQUVJLGdCQUFBLFFBQVEsS0FBQzs7O1lBQWpCO1lBQ0EsTUFBSyxLQUFLLGlCQUFMLEtBQUssT0FBUTtrQkFDRjs7Z0JBQWhCOztnQkFDRyxHQUFHLEVBQUUsS0FBSyxPQUFNLEtBQUssR0FBRyxFQUFFLGlCQUFnQjs7Z0JBQ3pDLEdBQUcsU0FBUyxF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
//# sourceURL=../../../../kode/ked/edit/act/sheet.kode
