var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post

import belt from "../tool/belt.js"
import sue from "../tool/sue.js"
import layout from "../tool/layout.js"
import nodeinfo from "../tool/nodeinfo.js"

import mode from "../mode.js"

export default function ()
{
    return {mcNode:(function ()
    {
        return this.sheetNodeAt(this.mainCursor())
    }).bind(this),sheetNodeAt:(function (pos)
    {
        var left, node

        node = layout.nodeAtPos(this,pos)
        if (nodeinfo.nodePaints(node) === 'editor')
        {
            return node
        }
        left = layout.nodeAtPos(this,[pos[0] - 1,pos[1]])
        if (nodeinfo.nodePaints(left) === 'editor' && (left.editor != null))
        {
            if (pos[0] === (left.editor.state.s.lines[pos[1]] != null ? left.editor.state.s.lines[pos[1]].length : undefined))
            {
                return left
            }
        }
    }).bind(this),sheetMouse:(function (type, pos, event)
    {
        var hit, _32_32_

        if (event.cmd || event.ctrl)
        {
            return false
        }
        hit = this.sheetNodeAt(pos)
        switch (type)
        {
            case 'press':
                if ((((_32_32_=event.count) != null ? _32_32_ : 1)) === 1 && event.shift && (hit != null) && hit === this.mcNode())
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
        var node, st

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
        var node, reset, st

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
        return this.redrawSheet()
    }).bind(this),sheetTextNodes:(function ()
    {
        var out, walk

        out = []
        walk = function (node)
        {
            var child, _73_39_

            if ((node.editor != null))
            {
                out.push(node)
            }
            var list = ((_73_39_=node.children) != null ? _73_39_ : [])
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
        var ed, node

        node = layout.addTextNode(this,this.mainCursor(),text)
        if (!(node != null))
        {
            return false
        }
        layout.regionize(this)
        this.attachEditors()
        this.refreshSheet()
        if (ed = node.editor)
        {
            ed.state.moveCursors('eol')
            ed.grabFocus()
            post.emit('sheet.focus',node)
        }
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
        var mc, node, old, pos, rect, scale

        if (!(this.rectree != null))
        {
            return
        }
        layout.absolutize(this)
        pos = this.mainCursor()
        node = layout.topmostIn(this.rectree,pos)
        if (!nodeinfo.nodeScales(node))
        {
            return
        }
        old = nodeinfo.scaleOfNode(node)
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
        this.refreshSheet()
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
        if (!(this.rectree != null))
        {
            return
        }
        node = (node != null ? node : this.mcNode())
        if (layout.removeNode(this.rectree,node))
        {
            this.disposeSheetNodes(node)
            layout.regionize(this)
            return this.refreshSheet()
        }
    }).bind(this),shiftSheetNode:(function (node, dir)
    {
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
        return this.refreshSheet()
    }).bind(this),insertSheetNode:(function (node, parent)
    {
        if (!(this.rectree != null))
        {
            return
        }
        layout.appendChild(((parent != null ? parent : this.rectree)),node)
        layout.regionize(this)
        return this.refreshSheet()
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
    }).bind(this),disposeSheetNodes:(function (root = this.rectree)
    {
        var node

        var list = _k_.list(this.popoEditors(root))
        for (var _d_ = 0; _d_ < list.length; _d_++)
        {
            node = list[_d_]
            node.editor.del()
        }
        var list1 = _k_.list(this.popoViews(root))
        for (var _e_ = 0; _e_ < list1.length; _e_++)
        {
            node = list1[_e_]
            this.disposeView(node)
        }
    }).bind(this),clearSheet:(function ()
    {
        this.disposeSheetNodes()
        delete this.rectree
        delete this.sheetSize
        this.s = this.s.set('rectree',null)
        return this
    }).bind(this),restoreSheet:(function ()
    {
        if (!(this.s.rectree != null))
        {
            return this.clearSheet()
        }
        this.disposeSheetNodes()
        this.rectree = layout.liveNode(this.s.rectree)
        this.redrawSheet()
        return post.emit('sheet.restored',this)
    }).bind(this),fitSheet:(function ()
    {
        var size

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
        return this.redrawSheet()
    }).bind(this),redrawSheet:(function ()
    {
        return this.changeSheet()
    }).bind(this),updateSheet:(function ()
    {
        return this.changeSheet({undo:true})
    }).bind(this),refreshSheet:(function ()
    {
        this.changeSheet({undo:true})
        post.emit('sheet.edited')
        return true
    }).bind(this),changeSheet:(function (opt)
    {
        var data, old

        if (!(this.rectree != null))
        {
            return
        }
        data = this.sheetData()
        old = this.s.lines
        this.segls = data.text.split('\n').map(function (text, i)
        {
            return (((old[i] != null) && kseg.str(old[i]) === text) ? old[i] : kseg(text))
        })
        this.changeLinesSegls()
        this.syntax.setSegls(this.s.lines)
        this.s = this.s.set('sue',data.sue)
        this.s = this.s.set('rectree',layout.plainNode(this.rectree))
        this.segls = this.s.lines.slice()
        this.rowCache = null
        if ((opt != null ? opt.undo : undefined))
        {
            this.r = []
        }
        this.emit('sue.changed')
        if ((opt != null ? opt.undo : undefined))
        {
            this.pushState()
        }
        else
        {
            this.swapState()
        }
        return true
    }).bind(this),sheetData:(function ()
    {
        var above, area, areas, here, key, root, row, tall, y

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
        above = new Map
        var list = _k_.list(root.rows)
        for (var _f_ = 0; _f_ < list.length; _f_++)
        {
            row = list[_f_]
            here = new Map
            var list1 = _k_.list(row.areas)
            for (var _10_ = 0; _10_ < list1.length; _10_++)
            {
                area = list1[_10_]
                key = `${area.x} ${area.value.join(' ')}`
                if (tall = above.get(key))
                {
                    tall.value[2] += 1
                    here.set(key,tall)
                }
                else
                {
                    areas.push(area)
                    here.set(key,area)
                }
            }
            above = here
        }
        return {text:root.rows.map(function (row)
        {
            return row.line
        }).join('\n'),sue:areas}
    }).bind(this),moveSheetNode:(function (dir)
    {
        var cursor, maxX, maxY, moved, node, oldRect, rect, x, y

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
        this.refreshSheet()
        return this.setMainCursor(x,y)
    }).bind(this),resizeSheetNode:(function (dir)
    {
        var cursor, maxX, maxY, moved, node, oldRect, rect, x, y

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
        return this.refreshSheet()
    }).bind(this)}
};

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvYWN0L3NoZWV0LmtvZGUiXSwibWFwcGluZ3MiOiI7O09BQ2EsVUFBQTtJQUFNO0lBQUs7O09BQ0wsV0FBWjtPQUFpQixVQUFqQjtPQUFxQixhQUFyQjtPQUE0QixlQUE1Qjs7T0FDWSxXQUFBOzs7O1lBS2Y7O2VBQVcsS0FBQyxZQUFZLEtBQUM7a0JBRXpCLHVCQUFhOzs7O1FBRVQsT0FBTyxPQUFPLFVBQVUsS0FBRTtZQUVoQixTQUFTLFdBQVcsVUFBUzs7bUJBQXJDOztRQUVGLE9BQU8sT0FBTyxVQUFVLE1BQUcsSUFBSSxLQUFHLEVBQUUsSUFBSTtZQUNyQyxTQUFTLFdBQVcsVUFBUyxhQUFhLEtBQUs7O2dCQUMzQyxJQUFJLFFBQU0sS0FBSyxPQUFPLE1BQU0sRUFBRSxNQUFNLElBQUksY0FBOUIsS0FBSyxPQUFPLE1BQU0sRUFBRSxNQUFNLElBQUksSUFBSzs7dUJBQzFDOzs7a0JBRWQsc0JBQVksTUFBSyxLQUFJOzs7O1lBRU4sTUFBTSxPQUFPLE1BQU07O21CQUE1Qjs7UUFFRixNQUFNLEtBQUMsWUFBWTtnQkFFWjs7aUJBRUg7K0JBRVEsTUFBTSwyQkFBUSxRQUFNLEtBQU0sTUFBTSxVQUFVLGdCQUFTLFFBQU8sS0FBQzs7MkJBQ3pEOztnQkFFTixLQUFDO2dCQUNELEtBQUMsY0FBYzs7OztlQUN2QjtrQkFFSjs7OztlQUVXLEtBQUM7NEJBRUksS0FBQzs7O1lBQVQ7WUFDQSxNQUFLLEtBQUssaUJBQUwsS0FBSyxPQUFRO2dCQUNmLEdBQUc7O2dCQUNGLEdBQUc7Z0JBQ0gsR0FBRztnQkFDSCxHQUFHOzs7a0JBRWYsMkJBQWlCOzs7O1FBRWIsUUFBUTtvQkFFSSxnQkFBQSxRQUFRLEtBQUM7OztZQUFqQjtZQUNBLE1BQUssS0FBSyxpQkFBTCxLQUFLLE9BQVE7a0JBQ0Y7O2dCQUFoQjs7Z0JBQ0csR0FBRyxFQUFFLEtBQUssT0FBTSxLQUFLLEdBQUcsRUFBRSxpQkFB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
