var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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
        var _30_32_

        if (event.cmd || event.ctrl)
        {
            return false
        }
        switch (type)
        {
            case 'press':
                if ((((_30_32_=event.count) != null ? _30_32_ : 1)) === 1 && (event.shift || event.alt))
                {
                    this.toggleSheetNode(layout.nodeAtPos(this,pos))
                    return true
                }
                this.sheetClear()
                this.setMainCursor(pos)
                break
        }

        return true
    }).bind(this),cursorSheetNode:(function ()
    {
        if ((this.rectree != null))
        {
            return layout.nodeAtPos(this,this.mainCursor())
        }
    }).bind(this),selectedSheetNodes:(function ()
    {
        var _40_37_

        return ((_40_37_=this.sheetSel) != null ? _40_37_ : [])
    }).bind(this),selectSheetNodes:(function (nodes)
    {
        var node, now, old, same, sel

        sel = []
        var list = (nodes != null ? nodes : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            node = list[_a_]
            if ((node != null) && !(_k_.in(node,sel)))
            {
                sel.push(node)
            }
        }
        old = this.selectedSheetNodes()
        sel.length > 1 ? this.sheetSel = sel : delete this.sheetSel
        now = this.selectedSheetNodes()
        same = old.length === now.length && old.every(function (n, i)
        {
            return n === now[i]
        })
        if (!same)
        {
            return post.emit('sheet.selection',this)
        }
    }).bind(this),toggleSheetNode:(function (node)
    {
        var sel, _66_58_

        if (!(node != null))
        {
            return
        }
        delete this.cursorSel
        sel = (!_k_.empty((this.sheetSel)) ? this.sheetSel.slice() : [this.cursorSheetNode()])
        if (_k_.in(node,sel))
        {
            sel.splice(sel.indexOf(node),1)
            if (node === this.cursorSheetNode() && (sel[0] != null ? (_66_58_=sel[0].rect) != null ? _66_58_.abs : undefined : undefined))
            {
                this.selectSheetNodes([])
                this.setMainCursor(sel[0].rect.abs.x,sel[0].rect.abs.y)
            }
        }
        else
        {
            sel.push(node)
        }
        return this.selectSheetNodes(sel)
    }).bind(this),clearSheetSelection:(function ()
    {
        return this.selectSheetNodes([])
    }).bind(this),selectCursorNodes:(function ()
    {
        var nodes

        if (this.s.cursors.length > 1)
        {
            nodes = [this.mainCursor()].concat(this.s.cursors).map((function (pos)
            {
                return layout.nodeAtPos(this,pos)
            }).bind(this))
            nodes = nodes.filter(function (node)
            {
                return !nodes.some(function (other)
                {
                    return other !== node && layout.contains(node,other)
                })
            })
            this.cursorSel = true
            return this.selectSheetNodes(nodes)
        }
        else if (this.cursorSel)
        {
            delete this.cursorSel
            return this.clearSheetSelection()
        }
    }).bind(this),sheetClear:(function ()
    {
        var node, st

        delete this.cursorSel
        this.clearSheetSelection()
        var list = _k_.list(this.sheetTextNodes())
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            node = list[_b_]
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
        for (var _c_ = 0; _c_ < list.length; _c_++)
        {
            node = list[_c_]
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
        this.selectCursorNodes()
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
            var child, _124_39_

            if ((node.editor != null))
            {
                out.push(node)
            }
            var list = ((_124_39_=node.children) != null ? _124_39_ : [])
            for (var _d_ = 0; _d_ < list.length; _d_++)
            {
                child = list[_d_]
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
        delete this.sheetSel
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
        for (var _e_ = 0; _e_ < list.length; _e_++)
        {
            node = list[_e_]
            node.editor.del()
        }
        var list1 = _k_.list(this.popoViews(root))
        for (var _f_ = 0; _f_ < list1.length; _f_++)
        {
            node = list1[_f_]
            this.disposeView(node)
        }
    }).bind(this),clearSheet:(function ()
    {
        this.disposeSheetNodes()
        delete this.rectree
        delete this.sheetSize
        delete this.sheetSel
        this.s = this.s.set('rectree',null)
        return this
    }).bind(this),restoreSheet:(function ()
    {
        var paths

        if (!(this.s.rectree != null))
        {
            return this.clearSheet()
        }
        paths = this.selectedSheetNodes().map((function (node)
        {
            return layout.pathOf(this.rectree,node)
        }).bind(this))
        this.disposeSheetNodes()
        this.rectree = layout.liveNode(this.s.rectree)
        if (!_k_.empty(paths))
        {
            this.sheetSel = paths.map((function (path)
            {
                return ((path != null) ? layout.nodeAtPath(this.rectree,path) : null)
            }).bind(this))
        }
        this.selectSheetNodes(this.sheetSel)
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
        for (var _10_ = 0; _10_ < list.length; _10_++)
        {
            row = list[_10_]
            here = new Map
            var list1 = _k_.list(row.areas)
            for (var _11_ = 0; _11_ < list1.length; _11_++)
            {
                area = list1[_11_]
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
        var before, cursor, cursors, follow, i, key, m, main, moved, movedIn, n, node, nodes, oldRects, val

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
        nodes = (!_k_.empty((this.sheetSel)) ? this.sheetSel : [node])
        nodes = nodes.filter(function (n)
        {
            return !nodes.some(function (other)
            {
                return layout.contains(other,n)
            })
        })
        oldRects = nodes.map(function (n)
        {
            return _k_.clone(n.rect.abs)
        })
        before = nodes.map(function (n)
        {
            return {x:n.x,y:n.y,r:n.r,b:n.b}
        })
        cursors = this.s.cursors.map(function (c)
        {
            return [c[0],c[1]]
        })
        var list = _k_.list(nodes)
        for (var _12_ = 0; _12_ < list.length; _12_++)
        {
            n = list[_12_]
            if (layout.moveNode(this,n,dir))
            {
                continue
            }
            var list1 = _k_.list(nodes)
            for (i = 0; i < list1.length; i++)
            {
                m = list1[i]
                for (key in before[i])
                {
                    val = before[i][key]
                    ;(val != null) ? m[key] = val : delete m[key]
                }
            }
            layout.absolutize(this)
            return
        }
        this.refreshSheet()
        movedIn = function (pos)
        {
            return nodes.findIndex(function (n, i)
            {
                return layout.rectHolds(oldRects[i],pos)
            })
        }
        follow = function (pos, i)
        {
            var o, r

            ;[o,r] = [oldRects[i],nodes[i].rect.abs]
            return [_k_.clamp(r.x,_k_.max(r.x,r.x + r.w - 1),pos[0] + r.x - o.x),_k_.clamp(r.y,_k_.max(r.y,r.y + r.h - 1),pos[1] + r.y - o.y)]
        }
        main = movedIn(cursor)
        moved = cursors.map(function (c)
        {
            i = movedIn(c)
            if (i >= 0)
            {
                return follow(c,i)
            }
            else if (main >= 0)
            {
                return [c[0] + nodes[main].rect.abs.x - oldRects[main].x,c[1] + nodes[main].rect.abs.y - oldRects[main].y]
            }
            else
            {
                return c
            }
        })
        return this.setCursors(moved,{main:this.s.main})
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvYWN0L3NoZWV0LmtvZGUiXSwibWFwcGluZ3MiOiI7O09BQ2EsVUFBQTtJQUFNO0lBQUs7O09BQ0wsV0FBWjtPQUFpQixVQUFqQjtPQUFxQixhQUFyQjtPQUE0QixlQUE1Qjs7T0FDWSxXQUFBOzs7O1lBS2Y7O2VBQVcsS0FBQyxZQUFZLEtBQUM7a0JBRXpCLHVCQUFhOzs7O1FBRVQsT0FBTyxPQUFPLFVBQVUsS0FBRTtZQUVoQixTQUFTLFdBQVcsVUFBUzs7bUJBQXJDOztRQUVGLE9BQU8sT0FBTyxVQUFVLE1BQUcsSUFBSSxLQUFHLEVBQUUsSUFBSTtZQUNyQyxTQUFTLFdBQVcsVUFBUyxhQUFhLEtBQUs7O2dCQUMzQyxJQUFJLFFBQU0sS0FBSyxPQUFPLE1BQU0sRUFBRSxNQUFNLElBQUksY0FBOUIsS0FBSyxPQUFPLE1BQU0sRUFBRSxNQUFNLElBQUksSUFBSzs7dUJBQzFDOzs7a0JBRWQsc0JBQVksTUFBSyxLQUFJOzs7O1lBRU4sTUFBTSxPQUFPLE1BQU07O21CQUE1Qjs7Z0JBRUs7O2lCQUVIOytCQUVRLE1BQU0sMkJBQVEsUUFBTSxNQUFPLE1BQU0sU0FBUyxNQUFNOztvQkFDaEQsS0FBQyxnQkFBZ0IsT0FBTyxVQUFVLEtBQUU7MkJBQ2xDOztnQkFFTixLQUFDO2dCQUNELEtBQUMsY0FBYzs7OztlQUN2QjtrQkFFSjs7YUFBd0QsS0FBQzs7bUJBQXJDLE9BQU8sVUFBVSxLQUFFLEtBQUM7O2tCQUV4Qzs7Ozt5QkFBdUIsS0FBQztrQkFFeEIsNEJBQWtCOzs7O1FBRWQ7b0JBQ1ksZ0JBQUE7OztZQUFSO2lCQUNpQiwwQkFBVSxLQUFZOztnQkFBdkMsSUFBSSxLQUFLOzs7UUFFYixNQUFNLEtBQUM7UUFFSixJQUFJLFNBQVMsSUFBSSxLQUFDLFdBQVcsYUFBZ0IsS0FBQztRQUVqRCxNQUFNLEtBQUM7UUFDUCxPQUFPLElBQUksV0FBVSxJQUFJLFVBQVcsSUFBSSxnQkFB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
