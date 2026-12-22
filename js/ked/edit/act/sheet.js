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
                    this.toggleSheetNode(layout.nodeAtPos(this,pos),pos)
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
    }).bind(this),toggleSheetNode:(function (node, pos)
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
            this.selectSheetNodes(sel)
            if ((node.rect != null ? node.rect.abs : undefined))
            {
                this.setMainCursor((pos != null ? pos : [node.rect.abs.x,node.rect.abs.y]))
            }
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
            var child, _138_39_

            if ((node.editor != null))
            {
                out.push(node)
            }
            var list = ((_138_39_=node.children) != null ? _138_39_ : [])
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
        var n, nodes, removed, sel, _231_86_

        if (!(this.rectree != null))
        {
            return
        }
        sel = this.selectedSheetNodes()
        nodes = ((!_k_.empty((sel)) && (!(node != null) || _k_.in(node,sel))) ? sel : [(node != null ? node : ((_231_86_=this.mcNode()) != null ? _231_86_ : this.cursorSheetNode()))])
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
        var i, index, n, parent, _267_54_, _269_24_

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
            parent = ((_267_54_=layout.parentOf(this.rectree,target)) != null ? _267_54_ : this.rectree)
        }
        parent.children = ((_269_24_=parent.children) != null ? _269_24_ : [])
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
        var nodesAt, paths, pathsOf, sticky, _330_38_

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
        sticky = pathsOf(((_330_38_=this.stickyNodes) != null ? _330_38_ : []))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvYWN0L3NoZWV0LmtvZGUiXSwibWFwcGluZ3MiOiI7O09BQ2EsVUFBQTtJQUFNO0lBQUs7O09BQ0wsV0FBWjtPQUFpQixVQUFqQjtPQUFxQixhQUFyQjtPQUE0QixlQUE1Qjs7T0FDWSxXQUFBOzs7O1lBS2Y7O2VBQVcsS0FBQyxZQUFZLEtBQUM7a0JBRXpCLHVCQUFhOzs7O1FBRVQsT0FBTyxPQUFPLFVBQVUsS0FBRTtZQUVoQixTQUFTLFdBQVcsVUFBUzs7bUJBQXJDOztRQUVGLE9BQU8sT0FBTyxVQUFVLE1BQUcsSUFBSSxLQUFHLEVBQUUsSUFBSTtZQUNyQyxTQUFTLFdBQVcsVUFBUyxhQUFhLEtBQUs7O2dCQUMzQyxJQUFJLFFBQU0sS0FBSyxPQUFPLE1BQU0sRUFBRSxNQUFNLElBQUksY0FBOUIsS0FBSyxPQUFPLE1BQU0sRUFBRSxNQUFNLElBQUksSUFBSzs7dUJBQzFDOzs7a0JBRWQsc0JBQVksTUFBSyxLQUFJOzs7O1lBRU4sTUFBTSxPQUFPLE1BQU07O21CQUE1Qjs7Z0JBRUs7O2lCQUVIOytCQUVRLE1BQU0sMkJBQVEsUUFBTSxNQUFPLE1BQU0sU0FBUyxNQUFNOztvQkFDaEQsS0FBQyxnQkFBZ0IsT0FBTyxVQUFVLEtBQUUsS0FBSzsyQkFDdkM7O2dCQUVOLEtBQUM7Z0JBQ0QsS0FBQyxjQUFjOzs7O2VBQ3ZCO2tCQUVKOzthQUFtRCxLQUFDOzttQkFBaEMsS0FBQyxhQUFhLEtBQUM7O2tCQUVuQyx3QkFBYzs7OztRQUVWLE9BQU8sV0FBVzs0QkFFTixLQUFDLHFCQUFxQixpQkFBTyxLQUFDOzs7WUFBdEM7aUJBQ1UsS0FBSyxlQUFMLEtBQUssS0FBTSxvQkFBUSxPQUFPLFNBQVMsS0FBQyxRQUFRLFNBQVUsT0FBTyxNQUFNLEtBQUs7O3VCQUFoRjs7O2VBRU4sT0FBTyxVQUFVLEtBQUMsUUFBUTtrQkFFOUI7Ozs7eUJBQXVCLEtBQUM7a0JBRXhCLDRCQUFrQjs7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
