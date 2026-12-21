var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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
            return this.stickyNodeAt(this.mainCursor())
        }
    }).bind(this),stickyNodeAt:(function (pos)
    {
        var node, _44_62_

        layout.absolutize(this)
        var list = _k_.list(this.selectedSheetNodes().concat(((_44_62_=this.stickyNodes) != null ? _44_62_ : [])))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            node = list[_a_]
            if ((node.rect != null ? node.rect.abs : undefined) && layout.contains(this.rectree,node) && layout.holds(node,pos))
            {
                return node
            }
        }
        return layout.topmostIn(this.rectree,pos)
    }).bind(this),selectedSheetNodes:(function ()
    {
        var _49_37_

        return ((_49_37_=this.sheetSel) != null ? _49_37_ : [])
    }).bind(this),selectSheetNodes:(function (nodes)
    {
        var node, now, old, same, sel

        sel = []
        var list = (nodes != null ? nodes : [])
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            node = list[_b_]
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
        var sel, _75_58_

        if (!(node != null))
        {
            return
        }
        delete this.cursorSel
        sel = (!_k_.empty((this.sheetSel)) ? this.sheetSel.slice() : [this.cursorSheetNode()])
        if (_k_.in(node,sel))
        {
            sel.splice(sel.indexOf(node),1)
            if (node === this.cursorSheetNode() && (sel[0] != null ? (_75_58_=sel[0].rect) != null ? _75_58_.abs : undefined : undefined))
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
                return this.stickyNodeAt(pos)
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
        delete this.stickyNodes
        this.clearSheetSelection()
        var list = _k_.list(this.sheetTextNodes())
        for (var _c_ = 0; _c_ < list.length; _c_++)
        {
            node = list[_c_]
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
        for (var _d_ = 0; _d_ < list.length; _d_++)
        {
            node = list[_d_]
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
            var child, _134_39_

            if ((node.editor != null))
            {
                out.push(node)
            }
            var list = ((_134_39_=node.children) != null ? _134_39_ : [])
            for (var _e_ = 0; _e_ < list.length; _e_++)
            {
                child = list[_e_]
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
        delete this.stickyNodes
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
        for (var _f_ = 0; _f_ < list.length; _f_++)
        {
            node = list[_f_]
            node.editor.del()
        }
        var list1 = _k_.list(this.popoViews(root))
        for (var _10_ = 0; _10_ < list1.length; _10_++)
        {
            node = list1[_10_]
            this.disposeView(node)
        }
    }).bind(this),clearSheet:(function ()
    {
        this.disposeSheetNodes()
        delete this.rectree
        delete this.sheetSize
        delete this.sheetSel
        delete this.stickyNodes
        this.s = this.s.set('rectree',null)
        return this
    }).bind(this),restoreSheet:(function ()
    {
        var nodesAt, paths, pathsOf, sticky, _310_38_

        if (!(this.s.rectree != null))
        {
            return this.clearSheet()
        }
        pathsOf = (function (nodes)
        {
            return nodes.map((function (node)
            {
                return layout.pathOf(this.rectree,node)
            }).bind(this))
        }).bind(this)
        nodesAt = (function (paths)
        {
            return paths.map((function (path)
            {
                return ((path != null) ? layout.nodeAtPath(this.rectree,path) : null)
            }).bind(this)).filter(function (n)
            {
                return (n != null)
            })
        }).bind(this)
        paths = pathsOf(this.selectedSheetNodes())
        sticky = pathsOf(((_310_38_=this.stickyNodes) != null ? _310_38_ : []))
        this.disposeSheetNodes()
        this.rectree = layout.liveNode(this.s.rectree)
        if (!_k_.empty(paths))
        {
            this.sheetSel = nodesAt(paths)
        }
        if (!_k_.empty(sticky))
        {
            this.stickyNodes = nodesAt(sticky)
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
        for (var _11_ = 0; _11_ < list.length; _11_++)
        {
            row = list[_11_]
            here = new Map
            var list1 = _k_.list(row.areas)
            for (var _12_ = 0; _12_ < list1.length; _12_++)
            {
                area = list1[_12_]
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
        node = this.stickyNodeAt(cursor)
        if (!(node != null))
        {
            return
        }
        nodes = (!_k_.empty((this.sheetSel)) ? this.sheetSel : [node])
        this.stickyNodes = nodes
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
        for (var _13_ = 0; _13_ < list.length; _13_++)
        {
            n = list[_13_]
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvYWN0L3NoZWV0LmtvZGUiXSwibWFwcGluZ3MiOiI7O09BQ2EsVUFBQTtJQUFNO0lBQUs7O09BQ0wsV0FBWjtPQUFpQixVQUFqQjtPQUFxQixhQUFyQjtPQUE0QixlQUE1Qjs7T0FDWSxXQUFBOzs7O1lBS2Y7O2VBQVcsS0FBQyxZQUFZLEtBQUM7a0JBRXpCLHVCQUFhOzs7O1FBRVQsT0FBTyxPQUFPLFVBQVUsS0FBRTtZQUVoQixTQUFTLFdBQVcsVUFBUzs7bUJBQXJDOztRQUVGLE9BQU8sT0FBTyxVQUFVLE1BQUcsSUFBSSxLQUFHLEVBQUUsSUFBSTtZQUNyQyxTQUFTLFdBQVcsVUFBUyxhQUFhLEtBQUs7O2dCQUMzQyxJQUFJLFFBQU0sS0FBSyxPQUFPLE1BQU0sRUFBRSxNQUFNLElBQUksY0FBOUIsS0FBSyxPQUFPLE1BQU0sRUFBRSxNQUFNLElBQUksSUFBSzs7dUJBQzFDOzs7a0JBRWQsc0JBQVksTUFBSyxLQUFJOzs7O1lBRU4sTUFBTSxPQUFPLE1BQU07O21CQUE1Qjs7Z0JBRUs7O2lCQUVIOytCQUVRLE1BQU0sMkJBQVEsUUFBTSxNQUFPLE1BQU0sU0FBUyxNQUFNOztvQkFDaEQsS0FBQyxnQkFBZ0IsT0FBTyxVQUFVLEtBQUU7MkJBQ2xDOztnQkFFTixLQUFDO2dCQUNELEtBQUMsY0FBYzs7OztlQUN2QjtrQkFFSjs7YUFBbUQsS0FBQzs7bUJBQWhDLEtBQUMsYUFBYSxLQUFDOztrQkFFbkMsd0JBQWM7Ozs7UUFFVixPQUFPLFdBQVc7NEJBRU4sS0FBQyxxQkFBcUIsaUJBQU8sS0FBQzs7O1lBQXRDO2lCQUNVLEtBQUssZUFBTCxLQUFLLEtBQU0sb0JBQVEsT0FBTyxTQUFTLEtBQUMsUUFBUSxTQUFVLE9BQU8sTUFBTSxLQUFLOzt1QkFBaEY7OztlQUVOLE9BQU8sVUFBVSxLQUFDLFFBQVE7a0JBRTlCOzs7O3lCQUF1QixLQUFDO2tCQUV4Qiw0QkFBa0I7Ozs7UUFFZDtvQkFDWSxnQkFBQTs7O1lBQVI7aUJBQ2lCLDBCQUFVLEtBQVk7O2dCQUF2QyxJQUFJLEtBQUs7OztRQUViLE1BQU0sS0FBQztRQUVKLElBQUksU0FBUyxJQUFJLEtBQUMsV0FBVyxhQUFnQixLQUFDO1FBRWpELE1BQU0sS0FBQztRQUNQLE9BQU8sSUFBSSxXQUFVLElBQUksVUFBVyxJQUFJLGdCQUFPLEdBQUU7O21CQUFNLE1BQUssSUFBSTs7YUFDM0I7O21CQUFyQyxLQUFLLEtBQUssa0JBQWtCOztrQkFFaEMsMkJBQWlCOzs7O2NBRUg7Ozs7ZUFFSCxLQUFDO1FBRVIsbUJBQVksS0FBQyxhQUFZLEtBQUMsU0FBUyxXQUFXLEtBQUM7bUJBRTVDLEtBQVE7O1lBQ1AsSUFBSSxPQUFPLElBQUksUUFBUSxNQUFNO2dCQUMxQixTQUFRLEtBQUMsc0JBQXNCLElBQUksc0JBQUosSUFBSSxHQUFJLHdCQUFNOztnQkFDNUMsS0FBQztnQkFDRCxLQUFDLGNBQWMsSUFBSSxHQUFHLEtBQUssSUFBSSxFQUFFLElBQUksR0FBRyxLQUFLLElBQUk7Ozs7O1lBRXJELElBQUksS0FBSzs7ZUFFYixLQUFDLGlCQUFpQjtrQkFFdEI7O2VBQXdCLEtBQUM7a0JBRXpCOzs7O1lBRU8sS0FBQyxFQUFFLFFBQVEsU0FBUzs7WUFDbkIsU0FBUyxLQUFDLGNBQWMsT0FBTyxLQUFDLEVBQUUsU0FBUyxlQUFLOzt1QkFBUSxLQUFDLGFBQWE7O1lBQ3RFLFFBQVEsTUFBTSxpQkFBUTs7d0JBQWEsTUFBTSxlQUFNOzsyQkFBVSxVQUFTLFFBQVMsT0FBTyxTQUFTLEtBQUs7OztZQUNoRyxLQUFDLFlBQVk7bUJBQ2IsS0FBQyxpQkFBaUI7O2lCQUNkLEtBQUM7O21CQUNFLEtBQUM7bUJBQ1IsS0FBQzs7a0JBRVQ7Ozs7ZUFFVyxLQUFDO2VBQ0QsS0FBQztRQUNSLEtBQUM7NEJBRVcsS0FBQzs7O1lBQVQ7WUFDQSxNQUFLLEtBQUssaUJBQUwsS0FBSyxPQUFRO2dCQUNmLEdBQUc7O2dCQUNGLEdBQUc7Z0JBQ0gsR0FBRztnQkFDSCxHQUFHOzs7a0JBRWYsMkJBQWlCOzs7O1FBRWIsUUFBUTtvQkFFSSxnQkFBQSxRQUFRLEtBQUM7OztZQUFqQjtZQUNBLE1BQUssS0FBSyxpQkFBTCxLQUFLLE9BQVE7a0JBQ0Y7O2dCQUFoQjs7Z0JBQ0csR0FBRyxFQUFFLEtBQUssT0FBTSxLQUFLLEdBQUcsRUFBRSxpQkFBZ0I7O2dCQUN6QyxHQUFHLFNBQVMsRUFBRSxHQUFHO2dCQUNqQixRQUFROzs7ZUFDaEI7a0JBRUo7O1FBRUksS0FBQztZQUVLLEtBQUM7Ozs7YUFDRyxLQUFDOzs7O2VBQ1gsS0FBQztrQkFFTDs7OztRQUVJO1FBQ0EsaUJBQVE7Ozs7aUJBQ2EsS0FBSzs7Z0JBQXRCLElBQUksS0FBSzs7a0NBQ0ksS0FBSzs7O2dCQUFkO2dCQUNBLEtBQUs7OzthQUNJLEtBQUM7O1lBQWxCLEtBQUssS0FBQzs7ZUFDTjtrQkFFSiwyQkFBaUI7Ozs7UUFFYixPQUFRLE9BQU8sWUFBWSxLQUFFLEtBQUMsYUFBYTtjQUU1Qjs7bUJBQWI7O1FBRUYsT0FBTyxVQUFVO1FBRWpCLEtBQUM7UUFDRCxLQUFDO1lBRUUsS0FBSyxLQUFLOztZQUNULEdBQUcsTUFBTSxZQUFZO1lBQ3JCLEdBQUc7WUFDSCxLQUFLLEtBQUssY0FBYzs7ZUFDNUI7a0JBRUosNkJBQW1COztlQUFLLElBQUkscUJBQXFCLEtBQUMsRUFBRSxNQUFNO2tCQUUxRCwrQkFBc0IsS0FBSSxLQUFJLFFBQU07Ozs7VUFFL0IsR0FBRyxNQUFNO2dCQUVIOztpQkFDSDtnQkFBVSxhQUFTLEVBQUUsS0FBRzs7aUJBQ3hCO2dCQUFVLGFBQVMsS0FBRyxNQUFNLEtBQUMsTUFBTTs7aUJBQ25DO2dCQUFVLGFBQVMsRUFBRSxLQUFHOztpQkFDeEI7Z0JBQVUsYUFBUyxLQUFDLEVBQUUsTUFBTSxTQUFPLEVBQUUsS0FBRzs7OztlQUU1QyxLQUFDLGlCQUFpQixHQUFHO2tCQUV6QiwyQkFBaUI7Ozs7VUFFWixHQUFHLE1BQU07UUFFVixlQUFXLEVBQUUsS0FBQyxFQUFFLE1BQU0sU0FBTyxFQUFFO2VBRS9CLEtBQUMsZUFBZSxHQUFHLEdBQUcsS0FBQyxrQkFBa0I7a0JBRTdDLDBCQUFnQixJQUFHLEdBQUU7Ozs7UUFFakIsWUFBWSxNQUFNLFNBQU87WUFFdEIsTUFBTSxNQUFNOztvQkFBZ0IsWUFBWSxLQUFLLE1BQU0sV0FBVzs7YUFFN0QsS0FBTSxRQUFJOztnQkFDUCxLQUFLLE1BQU0sS0FBRzs7d0JBQVEsR0FBRzs7O2dCQUUvQixVQUFVO2tCQUVmLDBCQUFnQjs7OztjQUVGLEtBQUM7Ozs7UUFFWCxPQUFPLFdBQVc7UUFFbEIsTUFBTSxLQUFDO1FBQ1AsT0FBTyxPQUFPLFVBQVUsS0FBQyxRQUFRO2FBRXZCLFNBQVMsV0FBVzs7OztRQUU5QixNQUFRLFNBQVMsWUFBWTtRQUM3QixTQUFRLFVBQVMsSUFBSSxjQUFVLEVBQUUsRUFBRSxNQUFJO1lBRWpDLFVBQVM7Ozs7WUFFWixRQUFROztZQUNQLEtBQUssUUFBUTs7OzttQkFFTixLQUFLOztZQUViLEtBQUMsZ0JBQWdCLEtBQUs7O1lBQUksS0FBSyxZQUFRLHNCQUFZLEtBQUssS0FBSyxRQUFROztZQUNyRSxLQUFDLGdCQUFnQixLQUFLOztZQUFJLEtBQUssWUFBUSxzQkFBWSxLQUFLLEtBQUssUUFBUTs7UUFFeEUsT0FBTyxVQUFVO1FBRWpCLEtBQUM7UUFFRCxLQUFDLGlCQUFpQjtRQUVsQixPQUFPLEtBQUssS0FBSztRQUNqQixnQkFBYyxLQUFLLFVBQU0sS0FBSyxFQUFFLEtBQUssSUFBRSxLQUFLLElBQUUsR0FBRyxJQUFJLGNBQVUsS0FBSyxVQUFNLEtBQUssRUFBRSxLQUFLLElBQUUsS0FBSyxJQUFFLEdBQUcsSUFBSTtRQUV0RyxLQUFDLGNBQWM7UUFDZixLQUFDO2VBRUQ7a0JBRUosMkJBQWlCOzs7O2NBRUU7O21CQUFiOztRQUVGLE1BQWUsVUFBVCxVQUFpQixNQUFNLFNBQVM7Z0JBRWxDO2tCQUVSLDJCQUFpQjs7Y0FFSCxLQUFDOzs7O1FBRVgsUUFBQSxlQUFBLE9BQVEsS0FBQztZQUVOLE9BQU8sV0FBVyxLQUFDLFFBQVE7O1lBRTFCLEtBQUMsa0JBQWtCO1lBQ25CLE9BQU8sVUFBVTttQkFDakIsS0FBQzs7a0JBRVQsMEJBQWdCLE1BQUs7O2NBRVAsS0FBQzs7OztRQUVYLE9BQU8sV0FBVzthQUVSLE9BQU8sVUFBVSxLQUFDLFFBQVEsS0FBSzs7OztRQUV6QyxPQUFPLFVBQVU7ZUFDakIsS0FBQztrQkFFTCwyQkFBaUIsTUFBSzs7Y0FFUixLQUFDOzs7O1FBRVgsT0FBTyxjQUFhLGlCQUFBLFNBQVMsS0FBQyxVQUFTO1FBQ3ZDLE9BQU8sVUFBVTtlQUNqQixLQUFDO2tCQUVMLHdCQUFjOztRQUVWLEtBQUMsVUFBVSxPQUFPLE9BQU87ZUFDbEIsS0FBQztlQUNELEtBQUM7ZUFDRCxLQUFDO1FBRVIsS0FBQyxJQUFJLEtBQUMsRUFBRSxJQUFJLFVBQVUsT0FBTyxVQUFVLEtBQUM7ZUFDeEM7a0JBRUo7Ozs7UUFFSSxZQUFJO1FBQ0osT0FBTyxLQUFDO2VBQ1IsSUFBSSxNQUFNLEtBQUssS0FBSyxLQUFLO2tCQUU3Qiw2QkFBbUIsT0FBSyxLQUFDOzs7OzRCQUVULEtBQUMsWUFBWTs7O1lBQXJCO1lBQ0EsS0FBSyxPQUFPOzs2QkFFSixLQUFDLFVBQVU7OztZQUFuQjtZQUNBLEtBQUMsWUFBWTs7a0JBRXJCOztRQUVJLEtBQUM7ZUFFTSxLQUFDO2VBQ0QsS0FBQztlQUNELEtBQUM7ZUFDRCxLQUFDO1FBRVIsS0FBQyxJQUFJLEtBQUMsRUFBRSxJQUFJLFVBQVU7ZUFDdEI7a0JBRUo7Ozs7Y0FFMkIsS0FBQyxFQUFFOzttQkFBeEIsS0FBQzs7UUFFSCxxQkFBVTs7bUJBQVMsTUFBTSxlQUFLOzt1QkFBUyxPQUFPLE9BQU8sS0FBQyxRQUFROzs7UUFDOUQscUJBQVU7O21CQUFTLE1BQU0sZUFBSzs7eUJBQVMsZ0JBQVEsT0FBTyxXQUFXLEtBQUMsUUFBUSxRQUFROzJCQUFNLGlCQUFROzt3QkFBTTs7O1FBRXRHLFFBQVMsUUFBUSxLQUFDO1FBQ2xCLFNBQVMsbUJBQVEsS0FBQztRQUVsQixLQUFDO1FBRUQsS0FBQyxVQUFVLE9BQU8sU0FBUyxLQUFDLEVBQUU7dUJBQ0s7O1lBQW5DLEtBQUMsV0FBVyxRQUFROzt1QkFDbUI7O1lBQXZDLEtBQUMsY0FBYyxRQUFROztRQUN2QixLQUFDLGlCQUFpQixLQUFDO1FBQ25CLEtBQUM7ZUFDRCxLQUFLLEtBQUssaUJBQWlCO2tCQUUvQjs7OztjQUVjLEtBQUM7Ozs7WUFDTCxLQUFDLE1BQU0sT0FBTyxLQUFLLEtBQUMsTUFBTSxPQUFPOzs7O1FBRXZDLE9BQU8sS0FBQyxNQUFNO2FBQ1IsS0FBQyw4QkFBZSxLQUFDLFdBQWM7Ozs7UUFDckMsS0FBQyxZQUFZO2VBQ2IsS0FBQztrQkFFTDs7ZUFBaUIsS0FBQztrQkFDbEI7O2VBQWlCLEtBQUMsYUFBWSxLQUFLO2tCQUNuQzs7UUFBaUIsS0FBQyxhQUFZLEtBQUs7UUFBTyxLQUFLLEtBQUs7ZUFBaUI7a0JBRXJFLHVCQUFhOzs7O2NBRUMsS0FBQzs7OztRQUVYLE9BQVEsS0FBQztRQUNULE1BQVEsS0FBQyxFQUFFO1FBRVgsS0FBQyxRQUFRLEtBQUssS0FBSyxNQUFNLE1BQU0sY0FBSyxNQUFLOztzQkFDcEMsSUFBSSxlQUFRLEtBQUssSUFBSSxJQUFJLFFBQU8sUUFBUSxJQUFJLEtBQUssS0FBSzs7UUFFM0QsS0FBQztRQUVELEtBQUMsT0FBTyxTQUFTLEtBQUMsRUFBRTtRQUVwQixLQUFDLElBQUksS0FBQyxFQUFFLElBQUksTUFBTSxLQUFLO1FBQ3ZCLEtBQUMsSUFBSSxLQUFDLEVBQUUsSUFBSSxVQUFVLE9BQU8sVUFBVSxLQUFDO1FBRXhDLEtBQUMsUUFBUSxLQUFDLEVBQUUsTUFBTTtRQUNsQixLQUFDLFdBQVc7YUFDRCxjQUFBLElBQUs7O1lBQWhCLEtBQUM7O1FBRUQsS0FBQyxLQUFLO2FBRUgsY0FBQSxJQUFLOztZQUNKLEtBQUM7Ozs7WUFFRCxLQUFDOztlQUNMO2tCQUVKOzs7O1FBRUksT0FBTyxPQUFPLFVBQVU7Y0FFRTs7b0JBQXZCLEtBQUssR0FBRzs7UUFFWCxLQUFDLGNBQWM7UUFFZixLQUFLLE9BQU8sT0FBTyxPQUFPO1FBQzFCLEtBQUs7YUFDRCxJQUFLLE9BQUksS0FBSyxLQUFLOztZQUNuQixLQUFLLEtBQUssS0FBSyxPQUFPLFVBQVUsS0FBSyxLQUFLOztRQUU5QztRQUNBLFlBQVk7NEJBQ0QsS0FBSzs7O1lBQVo7WUFDQSxXQUFXO2lDQUNDLElBQUk7OztnQkFBWjtnQkFDQSxTQUFTLEtBQUssS0FBSyxLQUFLLE1BQU0sS0FBSztvQkFDaEMsT0FBTyxNQUFNLElBQUk7O29CQUNoQixLQUFLLE1BQU0sTUFBTTtvQkFDakIsS0FBSyxJQUFJLElBQUk7Ozs7b0JBRWIsTUFBTSxLQUFLO29CQUNYLEtBQUssSUFBSSxJQUFJOzs7WUFDckIsUUFBUTs7Z0JBRVosS0FBTSxLQUFLLEtBQUssY0FBSzs7bUJBQVEsSUFBSTtXQUFNLEtBQUssTUFDNUMsSUFBTTtrQkFFVix5QkFBZTs7OztjQUVELEtBQUM7Ozs7UUFFWCxPQUFPLFdBQVc7UUFFbEIsU0FBUyxLQUFDO1FBQ1YsT0FBUyxLQUFDLGFBQWE7Y0FFYjs7OztRQUVWLHFCQUFjLEtBQUMsYUFBWSxLQUFDLFlBQVk7UUFDeEMsS0FBQyxjQUFjO1FBQ2YsUUFBUSxNQUFNLGlCQUFROztvQkFBVSxNQUFNLGVBQU07O3VCQUFVLE9BQU8sU0FBUyxNQUFNOzs7UUFFNUUsV0FBVyxNQUFNLGNBQUs7OzZCQUFZLEVBQUUsS0FBSzs7UUFDekMsU0FBVyxNQUFNLGNBQUs7O29CQUFPLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRTs7UUFDbkQsVUFBVyxLQUFDLEVBQUUsUUFBUSxjQUFLOztvQkFBTyxFQUFFLEdBQUcsRUFBRTs7NEJBRWhDOzs7WUFBTDtnQkFDWSxPQUFPLFNBQVMsS0FBRSxFQUFFOztnQkFBaEM7O2lDQUNXO2lCQUFMOztnQkFBRjtxQkFDSSxPQUFXLE9BQU87O29CQUFkLE1BQU8sT0FBTztzQkFDZixlQUFPLEVBQUUsT0FBTyxhQUFnQixFQUFFOzs7WUFDN0MsT0FBTyxXQUFXOzs7UUFHdEIsS0FBQztRQUVELG9CQUFVOzttQkFBTyxNQUFNLG9CQUFXLEdBQUU7O3VCQUFNLE9BQU8sVUFBVSxTQUFTLEdBQUc7OztRQUN2RSxtQkFBVSxLQUFJOzs7O2NBQ1QsRUFBRSxNQUFNLFNBQVMsR0FBRyxNQUFNLEdBQUcsS0FBSzs4QkFDNUIsRUFBRSxVQUFNLEVBQUUsRUFBRSxFQUFFLElBQUUsRUFBRSxJQUFFLEdBQUcsSUFBSSxLQUFHLEVBQUUsSUFBRSxFQUFFLGFBQVMsRUFBRSxVQUFNLEVBQUUsRUFBRSxFQUFFLElBQUUsRUFBRSxJQUFFLEdBQUcsSUFBSSxLQUFHLEVBQUUsSUFBRSxFQUFFOztRQUU1RixPQUFPLFFBQVE7UUFFZixRQUFRLFFBQVEsY0FBSzs7WUFDakIsSUFBSSxRQUFRO2dCQUNULEtBQUs7O3VCQUFJLE9BQU8sRUFBRTs7cUJBQ2IsUUFBUTs7d0JBQUssRUFBRSxLQUFHLE1BQU0sTUFBTSxLQUFLLElBQUksSUFBRSxTQUFTLE1BQU0sRUFBRSxFQUFFLEtBQUcsTUFBTSxNQUFNLEtBQUssSUFBSSxJQUFFLFNBQVMsTUFBTTs7Ozt1QkFDeEc7OztlQUVULEtBQUMsV0FBVyxPQUFNLEtBQUssS0FBQyxFQUFFO2tCQUU5QiwyQkFBaUI7Ozs7Y0FFSCxLQUFDOzs7O1FBRVgsT0FBTyxXQUFXO1FBRWxCLFNBQVMsS0FBQztRQUNWLE9BQVMsT0FBTyxVQUFVLEtBQUMsUUFBUTtjQUV6Qjs7OztRQUVWLG9CQUFnQixLQUFLLEtBQUs7UUFDMUIsUUFBVSxPQUFPLFdBQVcsS0FBRSxLQUFLO2NBRXpCOzs7O1FBRVYsT0FBTyxNQUFNLEtBQUs7UUFFbEIsZUFBVyxLQUFLLEdBQUcsS0FBSyxJQUFJLEtBQUssSUFBSTtRQUNyQyxlQUFXLEtBQUssR0FBRyxLQUFLLElBQUksS0FBSyxJQUFJO1FBRXJDLGNBQVUsS0FBSyxFQUFFLE1BQU0sS0FBSyxJQUFJLE9BQU8sS0FBSyxRQUFRO1FBQ3BELGNBQVUsS0FBSyxFQUFFLE1BQU0sS0FBSyxJQUFJLE9BQU8sS0FBSyxRQUFRO1FBRXBELEtBQUMsY0FBYyxFQUFFO1FBRWpCLEtBQUMsaUJBQWlCO2VBQ2xCLEtBQUMifQ==
