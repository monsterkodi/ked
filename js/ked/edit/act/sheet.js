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

        if (this.movingSheet)
        {
            return
        }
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
            var child, _136_39_

            if ((node.editor != null))
            {
                out.push(node)
            }
            var list = ((_136_39_=node.children) != null ? _136_39_ : [])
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
        var nodes, rescale

        rescale = (function (node)
        {
            var old, scale

            if (!nodeinfo.nodeScales(node))
            {
                return false
            }
            old = nodeinfo.scaleOfNode(node)
            scale = (delta === 0 ? 1 : _k_.clamp(1,7,old + delta))
            if (scale === old)
            {
                return false
            }
            scale > 1 ? node.scale = scale : delete node.scale
            if (this.sheetCellsValue(node.w))
            {
                node.w = _k_.max(1,Math.floor(parseInt(node.w) / old)) * scale
            }
            if (this.sheetCellsValue(node.h))
            {
                node.h = _k_.max(1,Math.floor(parseInt(node.h) / old)) * scale
            }
            return true
        }).bind(this)
        nodes = this.changeSheetNodes(rescale,{partial:true})
        if (!nodes)
        {
            return
        }
        layout.regionize(this)
        this.attachEditors()
        this.sheetResetViews(nodes)
        this.refreshSheet()
        return nodes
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
        var n, nodes, removed, sel, _229_86_

        if (!(this.rectree != null))
        {
            return
        }
        sel = this.selectedSheetNodes()
        nodes = ((!_k_.empty((sel)) && (!(node != null) || _k_.in(node,sel))) ? sel : [(node != null ? node : ((_229_86_=this.mcNode()) != null ? _229_86_ : this.cursorSheetNode()))])
        nodes = nodes.filter(function (n)
        {
            return (n != null) && !nodes.some(function (other)
            {
                return layout.contains(other,n)
            })
        })
        removed = nodes.filter((function (n)
        {
            return layout.removeNode(this.rectree,n)
        }).bind(this))
        if (_k_.empty(removed))
        {
            return
        }
        var list = _k_.list(removed)
        for (var _f_ = 0; _f_ < list.length; _f_++)
        {
            n = list[_f_]
            this.disposeSheetNodes(n)
        }
        delete this.stickyNodes
        this.clearSheetSelection()
        if (this.s.cursors.length > 1)
        {
            this.setMainCursor(this.mainCursor())
        }
        layout.regionize(this)
        return this.refreshSheet()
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
    }).bind(this),insertSheetNodes:(function (nodes, target)
    {
        var i, index, n, parent, _265_54_, _267_24_

        if (!(this.rectree != null) || _k_.empty(nodes))
        {
            return []
        }
        if (!(target != null))
        {
            parent = this.rectree
        }
        else if (nodeinfo.isContainer(target) && _k_.empty((target.children)))
        {
            parent = target
        }
        else
        {
            parent = ((_265_54_=layout.parentOf(this.rectree,target)) != null ? _265_54_ : this.rectree)
        }
        parent.children = ((_267_24_=parent.children) != null ? _267_24_ : [])
        index = parent.children.indexOf(target)
        index = ((index >= 0) ? index + 1 : parent.children.length)
        var list = _k_.list(nodes)
        for (i = 0; i < list.length; i++)
        {
            n = list[i]
            parent.children.splice(index + i,0,n)
        }
        layout.regionize(this)
        var list1 = _k_.list(nodes)
        for (var _11_ = 0; _11_ < list1.length; _11_++)
        {
            n = list1[_11_]
            layout.moveNode(this,n,'right')
            layout.moveNode(this,n,'down')
        }
        layout.regionize(this)
        this.refreshSheet()
        return nodes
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
        for (var _12_ = 0; _12_ < list.length; _12_++)
        {
            node = list[_12_]
            node.editor.del()
        }
        var list1 = _k_.list(this.popoViews(root))
        for (var _13_ = 0; _13_ < list1.length; _13_++)
        {
            node = list1[_13_]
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
        var nodesAt, paths, pathsOf, sticky, _328_38_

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
        sticky = pathsOf(((_328_38_=this.stickyNodes) != null ? _328_38_ : []))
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
        for (var _14_ = 0; _14_ < list.length; _14_++)
        {
            row = list[_14_]
            here = new Map
            var list1 = _k_.list(row.areas)
            for (var _15_ = 0; _15_ < list1.length; _15_++)
            {
                area = list1[_15_]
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
        var move, nodes

        move = (function (n)
        {
            return layout.moveNode(this,n,dir)
        }).bind(this)
        if (nodes = this.changeSheetNodes(move))
        {
            return this.refreshSheet()
        }
    }).bind(this),resizeSheetNode:(function (dir)
    {
        var nodes, resize

        resize = (function (n)
        {
            return layout.resizeNode(this,n,dir)
        }).bind(this)
        if (nodes = this.changeSheetNodes(resize))
        {
            this.sheetResetViews(nodes)
            return this.refreshSheet()
        }
    }).bind(this),changeSheetNodes:(function (change, opt = {})
    {
        var before, cursor, cursors, follow, i, j, k, keys, m, main, moved, movedIn, n, node, nodes, oldRects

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
        keys = ['x','y','w','h','r','b','fit']
        oldRects = nodes.map(function (n)
        {
            return _k_.clone(n.rect.abs)
        })
        before = nodes.map(function (n)
        {
            return keys.map(function (k)
            {
                return n[k]
            })
        })
        cursors = this.s.cursors.map(function (c)
        {
            return [c[0],c[1]]
        })
        if (opt.partial)
        {
            if (_k_.empty(nodes.filter(change)))
            {
                return
            }
        }
        else
        {
            var list = _k_.list(nodes)
            for (var _16_ = 0; _16_ < list.length; _16_++)
            {
                n = list[_16_]
                if (change(n))
                {
                    continue
                }
                var list1 = _k_.list(nodes)
                for (i = 0; i < list1.length; i++)
                {
                    m = list1[i]
                    var list2 = _k_.list(keys)
                    for (j = 0; j < list2.length; j++)
                    {
                        k = list2[j]
                        ;(before[i][j] != null) ? m[k] = before[i][j] : delete m[k]
                    }
                }
                layout.absolutize(this)
                return
            }
        }
        layout.absolutize(this)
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
        this.movingSheet = true
        this.setCursors(moved,{main:this.s.main})
        delete this.movingSheet
        return nodes
    }).bind(this)}
};

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvYWN0L3NoZWV0LmtvZGUiXSwibWFwcGluZ3MiOiI7O09BQ2EsVUFBQTtJQUFNO0lBQUs7O09BQ0wsV0FBWjtPQUFpQixVQUFqQjtPQUFxQixhQUFyQjtPQUE0QixlQUE1Qjs7T0FDWSxXQUFBOzs7O1lBS2Y7O2VBQVcsS0FBQyxZQUFZLEtBQUM7a0JBRXpCLHVCQUFhOzs7O1FBRVQsT0FBTyxPQUFPLFVBQVUsS0FBRTtZQUVoQixTQUFTLFdBQVcsVUFBUzs7bUJBQXJDOztRQUVGLE9BQU8sT0FBTyxVQUFVLE1BQUcsSUFBSSxLQUFHLEVBQUUsSUFBSTtZQUNyQyxTQUFTLFdBQVcsVUFBUyxhQUFhLEtBQUs7O2dCQUMzQyxJQUFJLFFBQU0sS0FBSyxPQUFPLE1BQU0sRUFBRSxNQUFNLElBQUksY0FBOUIsS0FBSyxPQUFPLE1BQU0sRUFBRSxNQUFNLElBQUksSUFBSzs7dUJBQzFDOzs7a0JBRWQsc0JBQVksTUFBSyxLQUFJOzs7O1lBRU4sTUFBTSxPQUFPLE1BQU07O21CQUE1Qjs7Z0JBRUs7O2lCQUVIOytCQUVRLE1BQU0sMkJBQVEsUUFBTSxNQUFPLE1BQU0sU0FBUyxNQUFNOztvQkFDaEQsS0FBQyxnQkFBZ0IsT0FBTyxVQUFVLEtBQUU7MkJBQ2xDOztnQkFFTixLQUFDO2dCQUNELEtBQUMsY0FBYzs7OztlQUN2QjtrQkFFSjs7YUFBbUQsS0FBQzs7bUJBQWhDLEtBQUMsYUFBYSxLQUFDOztrQkFFbkMsd0JBQWM7Ozs7UUFFVixPQUFPLFdBQVc7NEJBRU4sS0FBQyxxQkFBcUIsaUJBQU8sS0FBQzs7O1lBQXRDO2lCQUNVLEtBQUssZUFBTCxLQUFLLEtBQU0sb0JBQVEsT0FBTyxTQUFTLEtBQUMsUUFBUSxTQUFVLE9BQU8sTUFBTSxLQUFLOzt1QkFBaEY7OztlQUVOLE9BQU8sVUFBVSxLQUFDLFFBQVE7a0JBRTlCOzs7O3lCQUF1QixLQUFDO2tCQUV4Qiw0QkFBa0I7Ozs7UUFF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
