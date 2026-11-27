var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, min: function () { var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, max: function () { var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }}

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
        var left, node, _520_21_, _524_21_, _524_37_, _524_40_
    
        node = layout.nodeForPos(this.cells,this.rectree,pos)
        if (((node != null ? node.text : undefined) != null))
        {
            return node
        }
        left = layout.nodeForPos(this.cells,this.rectree,[pos[0] - 1,pos[1]])
        if (((left != null ? left.text : undefined) != null) && ((left.state != null ? left.state.s : undefined) != null))
        {
            if (pos[0] === (left.state.s.lines[pos[1]] != null ? left.state.s.lines[pos[1]].length : undefined))
            {
                return left
            }
        }
    },
    sheetMouse:function (type, pos, event)
    {
        var count, d, hit, _538_36_, _548_32_
    
        if (event.cmd || event.ctrl)
        {
            return false
        }
        hit = this.sheetNodeAt(pos)
        switch (type)
        {
            case 'press':
                count = ((_538_36_=event.count) != null ? _538_36_ : 1)
                if (count === 1 && event.alt && (hit != null))
                {
                    return this.sheetAddCursor(hit)
                }
                if (count === 1 && event.shift && (hit != null) && hit === this.mcNode())
                {
                    return true
                }
                this.sheetClear()
                if (!(hit != null ? (_548_32_=hit.node) != null ? _548_32_.s : undefined : undefined))
                {
                    this.setMainCursor(pos)
                    return true
                }
                this.inTextNode(hit.node,function (st)
                {
                    st.setCursors([hit.pos])
                    if (count === 2)
                    {
                        st.selectWord(hit.pos[0],hit.pos[1])
                        return st.highlightSelection()
                    }
                    else if (count > 2)
                    {
                        return st.selectLine(hit.pos[1])
                    }
                })
                if (count === 1)
                {
                    this.sheetDrag = {node:hit.node,pos:hit.pos}
                }
                break
            case 'drag':
                if (d = this.sheetDrag)
                {
                    this.inTextNode(d.node,function (st)
                    {
                        return st.select(d.pos,pos)
                    })
                }
                break
            case 'release':
                delete this.sheetDrag
                break
        }
    
        return true
    },
    sheetClear:function ()
    {
        var node, st
    
        delete this.sheetMulti
        var list = _k_.list(this.sheetTextNodes())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            node = list[_a_]
            st = node.state
            if (st.hasCursorsHighlightsOrSelections())
            {
                st.clearCursors()
                st.clearHighlights()
                st.deselect()
            }
        }
    },
    sheetAddCursor:function (hit)
    {
        return true
    },
    sheetResetViews:function (nodes)
    {
        var node, reset, st
    
        reset = false
        var list = (nodes != null ? nodes : this.sheetTextNodes())
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            node = list[_b_]
            st = node.state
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
    inSheetNode:function (fn)
    {},
    fitTextNode:function (node, before)
    {
        var scale, st, w, _758_64_, _758_80_
    
        st = node.state
        if (before.lines.length !== 1 || st.s.lines.length !== 1)
        {
            return false
        }
        scale = layout.scaleOf(node)
        if (_k_.isNum(node.w) && parseInt(node.h) === scale && !(node.r != null) && !(node.b != null))
        {
            if (node.w === (kseg.width(before.lines[0]) + 1) * scale)
            {
                w = (kseg.width(st.s.lines[0]) + 1) * scale
                if (w === node.w)
                {
                    return false
                }
                node.w = w
                return true
            }
        }
        return false
    },
    sheetRangesOf:function (node, pieces)
    {
        var cell, li, lines, out, prev, px, py, x, x1, x2
    
        out = []
        lines = node.state.s.lines
        var list = _k_.list(pieces)
        for (var _c_ = 0; _c_ < list.length; _c_++)
        {
            x1 = list[_c_][0]
            li = list[_c_][1]
            x2 = list[_c_][2]
            for (x = x1; x < _k_.min(x2,lines[li].length); x++)
            {
                if (!(cell = layout.posForNodeAt(node,[x,li])))
                {
                    continue
                }
                ;[px,py] = this.sheetPosForCell(cell)
                prev = out.slice(-1)[0]
                if ((prev != null) && prev[1] === py && prev[2] === px)
                {
                    prev[2] = px + 1
                }
                else
                {
                    out.push([px,py,px + 1,py])
                }
            }
        }
        return out
    },
    sheetTextNodes:function ()
    {
        var out, walk, _791_33_
    
        out = []
        walk = function (node)
        {
            var child, _788_39_, _789_39_
    
            if ((node.state != null))
            {
                out.push(node)
            }
            var list = ((_789_39_=node.children) != null ? _789_39_ : [])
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
    },
    sheetSelections:function ()
    {
        var node, out, pieces, st
    
        out = []
        var list = _k_.list(this.sheetTextNodes())
        for (var _e_ = 0; _e_ < list.length; _e_++)
        {
            node = list[_e_]
            st = node.state
            if (_k_.empty(st.s.selections))
            {
                continue
            }
            pieces = belt.splitLineRanges(st.s.lines,st.s.selections,false).map(function (r)
            {
                return [r[0],r[1],r[2]]
            })
            out = out.concat(this.sheetRangesOf(node,pieces))
        }
        return out
    },
    sheetHighlights:function ()
    {
        var node, out, rng
    
        out = []
        var list = _k_.list(this.sheetTextNodes())
        for (var _f_ = 0; _f_ < list.length; _f_++)
        {
            node = list[_f_]
            if (_k_.empty(node.state.s.highlights))
            {
                continue
            }
            var list1 = _k_.list(this.sheetRangesOf(node,node.state.s.highlights))
            for (var _10_ = 0; _10_ < list1.length; _10_++)
            {
                rng = list1[_10_]
                out.push([rng[0],rng[1],rng[2]])
            }
        }
        return out
    },
    sheetCursors:function ()
    {
        var c, cell, cursors, i, main, node, pos, st
    
        cursors = []
        main = null
        var list = _k_.list(this.sheetMulti.nodes)
        for (var _11_ = 0; _11_ < list.length; _11_++)
        {
            node = list[_11_]
            st = node.state
            var list1 = _k_.list(st.s.cursors)
            for (i = 0; i < list1.length; i++)
            {
                c = list1[i]
                if (!(cell = layout.posForNodeAt(node,c)))
                {
                    continue
                }
                pos = this.sheetPosForCell(cell)
                cursors.push(pos)
                if (node === this.sheetMulti.active && i === st.s.main)
                {
                    main = pos
                }
            }
        }
        return [belt.normalizePositions(cursors,this.s.lines.length - 1),main]
    },
    insertIntoSheet:function (text)
    {
        var cell, cells, node
    
        if (this.inSheetNode(function (st)
            {
                return st.insert(text)
            }))
        {
            return true
        }
        cells = this.sheetSize()
        cell = this.mainCursor()
        node = layout.addTextNode(cells,this.rectree,cell,text)
        if (!(node != null))
        {
            return false
        }
        layout.regionize(cells,this.rectree)
        console.log('sheet.insertIntoSheet -> attachEditors')
        this.attachEditors()
        this.renderSheet()
        return true
    },
    sheetSize:function ()
    {
        return {cols:this.cells.cols,rows:this.cells.rows}
    },
    sheetCellsForLine:function (y)
    {
        return sue.cellPositionsForLine(this.s.lines,y,this.scaleRunsForLine(y))
    },
    sheetPosInDirection:function (pos, dir, count = 1)
    {
        var cx, cy, i, node, nx, ny, row, s, top, x, y
    
        ;[cx,cy] = pos
        for (i = 0; i < count; i++)
        {
            switch (dir)
            {
                case 'left':
                    [cx,cy] = this.sheetPosForCell([_k_.max(0,cx - 1),cy])
                    break
                case 'right':
                    [x,y] = this.sheetPosForCell([cx,cy])
                    ;[nx,ny] = [x + 1,y]
                    if (this.sheetSnapCell([nx,ny])[0] <= cx)
                    {
                        node = layout.nodeForPos(this.cells,this.rectree,[cx,ny])
                        if (layout.scaleOf((node != null ? node : {})) > 1)
                        {
                            nx = node.rect.abs.x + node.rect.abs.w
                        }
                    }
                    cx = _k_.min(nx,this.cells.cols)
                    cy = ny
                    break
                case 'up':
                case 'down':
                    [top,s] = this.sheetBandAt(cx,cy)
                    row = (dir === 'up' ? top - 1 : top + s)
                    row = _k_.clamp(0,this.s.lines.length - 1,row)
                    ;[top,s] = this.sheetBandAt(cx,row)
                    cy = top + s - 1
                    break
            }
    
        }
        return this.sheetPosForCell([cx,cy])
    },
    sheetBandAt:function (cx, cy)
    {
        var node, rect, scale
    
        node = layout.nodeForPos(this.sheetSize(),this.rectree,[cx,cy])
        scale = layout.scaleOf((node != null ? node : {}))
        if (scale <= 1)
        {
            return [cy,1]
        }
        rect = node.rect.abs
        return [rect.y + Math.floor((cy - rect.y) / scale) * scale,scale]
    },
    sheetSnapCell:function (cell)
    {
        var cx, cy, node, rect, scale
    
        ;[cx,cy] = cell
        node = layout.nodeForPos(this.sheetSize(),this.rectree,[cx,cy])
        scale = layout.scaleOf((node != null ? node : {}))
        if (scale <= 1)
        {
            return cell
        }
        rect = node.rect.abs
        return [rect.x + Math.floor((cx - rect.x) / scale) * scale,rect.y + Math.floor((cy - rect.y) / scale) * scale + scale - 1]
    },
    sheetPosForCell:function (cell)
    {
        var below, cells, cx, cy, run, y
    
        ;[cx,cy] = this.sheetSnapCell(cell)
        below = _k_.min(this.s.lines.length,cy + 7)
        for (y = cy + 1; y < below; y++)
        {
            var list = _k_.list(this.scaleRunsForLine(y))
            for (var _13_ = 0; _13_ < list.length; _13_++)
            {
                run = list[_13_]
                if (y - cy >= run[2])
                {
                    continue
                }
                cells = this.sheetCellsForLine(y)
                if ((cells[run[0]] <= cx && cx < cells[run[1]]))
                {
                    return this.sheetPosOnLine(cx,y,cells)
                }
            }
        }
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
        var cells, mc, node, old, pos, rect, scale, _944_25_, _952_27_
    
        if (!(this.rectree != null))
        {
            return
        }
        cells = this.sheetSize()
        layout.absolutize(cells,this.rectree)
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
        layout.regionize(cells,this.rectree)
        console.log('sheet.scaleSheetNode -> attachEditors')
        this.attachEditors()
        this.sheetResetViews([node])
        rect = node.rect.abs
        mc = layout.posForNodeAt(node,pos)
        mc = (mc != null ? mc : [_k_.clamp(rect.x,_k_.max(rect.x,rect.x + rect.w - 1),pos[0]),_k_.clamp(rect.y,_k_.max(rect.y,rect.y + rect.h - 1),pos[1])])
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
        var _993_25_, _997_49_
    
        if (!(this.rectree != null))
        {
            return
        }
        node = (node != null ? node : layout.nodeForPos(this.cells,this.rectree,this.mainCursor()))
        if (!(layout.removeNode(this.rectree,node) != null))
        {
            return
        }
        layout.regionize(this.cells,this.rectree)
        this.renderSheet()
        return node
    },
    shiftSheetNode:function (node, dir)
    {
        var _1007_25_
    
        if (!(this.rectree != null))
        {
            return
        }
        layout.absolutize(this.cells,this.rectree)
        if (!layout.shiftNode(this.rectree,node,dir))
        {
            return
        }
        layout.regionize(this.cells,this.rectree)
        this.renderSheet()
        return node
    },
    insertSheetNode:function (node, parent)
    {
        var _1021_25_
    
        if (!(this.rectree != null))
        {
            return
        }
        layout.appendChild(((parent != null ? parent : this.rectree)),node)
        layout.regionize(this.cells,this.rectree)
        this.renderSheet()
        return node
    },
    setSheetTree:function (rectree)
    {
        this.rectree = layout.pageOf(rectree)
        delete this.sheetMirror
        delete this.sheetMulti
        this.s = this.s.set('rectree',layout.plainNode(this.rectree))
        return this
    },
    sheetText:function ()
    {
        var data
    
        console.log('sheet.sheetText -> sheetData')
        data = this.sheetData()
        this.sheetClasses = data.classes
        return sue.ensue(data.text,data.sue)
    },
    clearSheet:function ()
    {
        delete this.rectree
        delete this.sheetMirror
        delete this.sheetMulti
        delete this.sheetClasses
        this.s = this.s.set('rectree',null)
        return this
    },
    restoreSheet:function ()
    {
        var cell, _1059_41_
    
        if (!(this.s.rectree != null))
        {
            return this.clearSheet()
        }
        cell = this.mainCursor()
        this.rectree = layout.liveNode(this.s.rectree)
        delete this.sheetMirror
        delete this.sheetMulti
        return this.renderSheet({history:false,silent:true})
    },
    fitSheet:function ()
    {
        var _1072_25_
    
        if (!(this.rectree != null))
        {
            return
        }
        if (this.cells.cols < 1 || this.cells.rows < 1)
        {
            return
        }
        if (_k_.eql(this.rectree.rendered, this.cells.size()))
        {
            return
        }
        return this.renderSheet({history:false,silent:true})
    },
    commitSheet:function ()
    {
        return this.renderSheet({silent:true})
    },
    renderSheet:function (opt)
    {
        var cursors, data, main, mc, old, pos, _1084_25_
    
        if (!(this.rectree != null))
        {
            return
        }
        mc = this.mainCursor()
        opt = (opt != null ? opt : {})
        console.log('sheet.renderSheet -> sheetData')
        data = this.sheetData(opt)
        old = this.s.lines
        this.segls = data.text.split('\n').map(function (text, i)
        {
            return (((old[i] != null) && kseg.str(old[i]) === text) ? old[i] : kseg(text))
        })
        this.changeLinesSegls()
        this.sheetClasses = data.classes
        this.syntax.setSegls(this.s.lines)
        this.syntax.setOverlay(this.sheetClasses)
        this.s = this.s.set('sue',data.sue)
        this.s = this.s.set('rectree',layout.plainNode(this.rectree))
        if ((mc != null))
        {
            pos = this.sheetPosForCell(mc)
            this.s = this.s.set('cursors',[pos])
            this.s = this.s.set('main',0)
        }
        if (this.sheetMulti)
        {
            ;[cursors,main] = this.sheetCursors()
            if (!_k_.empty(cursors))
            {
                this.s = this.s.set('cursors',cursors)
                this.s = this.s.set('main',_k_.max(0,belt.indexOfPosInPositions(main,cursors)))
            }
        }
        this.s = this.s.set('selections',this.sheetSelections())
        this.s = this.s.set('highlights',this.sheetHighlights())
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
        post.emit('sheet.edited')
        return this
    },
    sheetData:function (opt)
    {
        var area, areas, classes, root, row, text, y, _1148_34_
    
        opt = (opt != null ? opt : {})
        root = layout.regionize(this.cells,this.rectree)
        if (!(root != null))
        {
            return {text:'',sue:[]}
        }
        console.log('sheet.sheetData -> attachEditors')
        this.attachEditors(root)
        if (opt.dirty && (root.grid != null) && _k_.eql(root.rendered, this.cells.size()))
        {
            layout.repaintRows(root,opt.dirty)
        }
        else
        {
            root.grid = layout.gridOf(root)
            root.rows = []
            for (y = 0; y < root.grid.length; y++)
            {
                root.rows.push(layout.lineOfRow(root.grid,y))
            }
        }
        root.rendered = this.cells.size()
        areas = []
        var list = _k_.list(root.rows)
        for (var _14_ = 0; _14_ < list.length; _14_++)
        {
            row = list[_14_]
            var list1 = _k_.list(row.areas)
            for (var _15_ = 0; _15_ < list1.length; _15_++)
            {
                area = list1[_15_]
                areas.push(area)
            }
        }
        text = root.rows.map(function (row)
        {
            return row.line
        }).join('\n')
        classes = root.rows.map(function (row)
        {
            return row.classes
        })
        return {text:text,sue:areas,classes:classes}
    },
    moveSheetNode:function (dir)
    {
        var cells, cursor, maxX, maxY, moved, node, oldRect, rect, x, y, _1172_25_
    
        if (!(this.rectree != null))
        {
            return
        }
        cells = this.sheetSize()
        layout.absolutize(cells,this.rectree)
        cursor = this.mainCursor()
        node = layout.topmostIn(this.rectree,cursor)
        if (!(node != null))
        {
            return
        }
        oldRect = _k_.clone(node.rect.abs)
        moved = layout.moveNode(cells,this.rectree,node,dir)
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
        var cells, cursor, maxX, maxY, moved, node, oldRect, rect, x, y, _1203_25_
    
        if (!(this.rectree != null))
        {
            return
        }
        cells = this.sheetSize()
        layout.absolutize(cells,this.rectree)
        cursor = this.mainCursor()
        node = layout.topmostIn(this.rectree,cursor)
        if (!(node != null))
        {
            return
        }
        oldRect = _k_.clone(node.rect.abs)
        moved = layout.resizeNode(cells,this.rectree,node,dir)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvYWN0L3NoZWV0LmtvZGUiXSwibWFwcGluZ3MiOiI7O09BQ2EsVUFBQTtJQUFNO0lBQUs7O09BQ0wsV0FBWjtPQUFpQixVQUFqQjtPQUFxQixhQUFyQjs7T0FDWSxXQUFBOzs7SUF3ZmY7O2VBTUksS0FBQyxZQUFZLEtBQUM7O0lBRWxCLHNCQUFhOzs7O1FBRVQsT0FBTyxPQUFPLFdBQVcsS0FBQyxNQUFNLEtBQUMsUUFBUTtjQUV0QyxlQUFBLEtBQU07O21CQUNIOztRQUVOLE9BQU8sT0FBTyxXQUFXLEtBQUMsTUFBTSxLQUFDLFNBQVMsSUFBSSxLQUFHLEVBQUUsSUFBSTtjQUNwRCxlQUFBLEtBQU0sZ0NBQVUsS0FBSyxnQkFBTCxLQUFLLE1BQU87O2dCQUN4QixJQUFJLFFBQU0sS0FBSyxNQUFNLEVBQUUsTUFBTSxJQUFJLGNBQXZCLEtBQUssTUFBTSxFQUFFLE1BQU0sSUFBSSxJQUFLOzt1QkFDbkM7Ozs7SUFFZCxxQkFBYSxNQUFLLEtBQUk7Ozs7WUFFUCxNQUFNLE9BQU8sTUFBTTs7bUJBQTVCOztRQUVGLE1BQU0sS0FBQyxZQUFZO2dCQUVaOztpQkFFSDtnQkFFSSxtQkFBUSxNQUFNLDRCQUFRO29CQUVJLFVBQVMsS0FBTSxNQUFNLFFBQVE7OzJCQUFyRCxLQUFDLGVBQWU7O29CQUVmLFVBQVMsS0FBTSxNQUFNLFVBQVUsZ0JBQVMsUUFBTyxLQUFDOzsyQkFFN0M7O2dCQUVOLEtBQUM7c0JBRU0sd0JBQUEsSUFBSyx5QkFBTTs7b0JBQ2QsS0FBQyxjQUFjOzJCQUViOztnQkFFTixLQUFDLFdBQVcsSUFBSSxlQUFNOztvQkFDbEIsR0FBRyxZQUFZLElBQUk7d0JBQ2hCLFVBQVM7O3dCQUNSLEdBQUcsV0FBVyxJQUFJLElBQUksR0FBRyxJQUFJLElBQUk7K0JBQ2pDLEdBQUc7OzZCQUNDLFFBQVE7OytCQUNaLEdBQUcsV0FBVyxJQUFJLElBQUk7OztvQkFFM0IsVUFBUzs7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
//# sourceURL=../../../../kode/ked/edit/act/sheet.kode
