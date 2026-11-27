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
        var left, node, _15_21_, _19_21_, _19_37_, _19_40_
    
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
        var count, d, hit, _33_36_, _40_32_
    
        if (event.cmd || event.ctrl)
        {
            return false
        }
        hit = this.sheetNodeAt(pos)
        switch (type)
        {
            case 'press':
                count = ((_33_36_=event.count) != null ? _33_36_ : 1)
                if (count === 1 && event.shift && (hit != null) && hit === this.mcNode())
                {
                    return true
                }
                this.sheetClear()
                if (!(hit != null ? (_40_32_=hit.node) != null ? _40_32_.s : undefined : undefined))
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
    fitTextNode:function (node, before)
    {
        var scale, st, w, _106_64_, _106_80_
    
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
        var out, walk, _139_33_
    
        out = []
        walk = function (node)
        {
            var child, _136_39_, _137_39_
    
            if ((node.state != null))
            {
                out.push(node)
            }
            var list = ((_137_39_=node.children) != null ? _137_39_ : [])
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
        var cells, mc, node, old, pos, rect, scale, _284_25_, _292_27_
    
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
        var _333_25_, _337_49_
    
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
        var _347_25_
    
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
        var _361_25_
    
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
        delete this.sheetClasses
        this.s = this.s.set('rectree',null)
        return this
    },
    restoreSheet:function ()
    {
        var cell, _394_41_
    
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
        var _404_25_
    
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
        var cursors, data, main, mc, old, pos, _416_25_
    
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
        var area, areas, classes, root, row, text, y, _480_34_
    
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
        var cells, cursor, maxX, maxY, moved, node, oldRect, rect, x, y, _504_25_
    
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
        var cells, cursor, maxX, maxY, moved, node, oldRect, rect, x, y, _535_25_
    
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvYWN0L3NoZWV0LmtvZGUiXSwibWFwcGluZ3MiOiI7O09BQ2EsVUFBQTtJQUFNO0lBQUs7O09BQ0wsV0FBWjtPQUFpQixVQUFqQjtPQUFxQixhQUFyQjs7T0FDWSxXQUFBOzs7SUFLZjs7ZUFBVyxLQUFDLFlBQVksS0FBQzs7SUFFekIsc0JBQWE7Ozs7UUFFVCxPQUFPLE9BQU8sV0FBVyxLQUFDLE1BQU0sS0FBQyxRQUFRO2NBRXRDLGVBQUEsS0FBTTs7bUJBQ0g7O1FBRU4sT0FBTyxPQUFPLFdBQVcsS0FBQyxNQUFNLEtBQUMsU0FBUyxJQUFJLEtBQUcsRUFBRSxJQUFJO2NBQ3BELGVBQUEsS0FBTSxnQ0FBVSxLQUFLLGdCQUFMLEtBQUssTUFBTzs7Z0JBQ3hCLElBQUksUUFBTSxLQUFLLE1BQU0sRUFBRSxNQUFNLElBQUksY0FBdkIsS0FBSyxNQUFNLEVBQUUsTUFBTSxJQUFJLElBQUs7O3VCQUNuQzs7OztJQUVkLHFCQUFhLE1BQUssS0FBSTs7OztZQUVQLE1BQU0sT0FBTyxNQUFNOzttQkFBNUI7O1FBRUYsTUFBTSxLQUFDLFlBQVk7Z0JBRVo7O2lCQUVIO2dCQUVJLGtCQUFRLE1BQU0sMkJBQVE7b0JBRW5CLFVBQVMsS0FBTSxNQUFNLFVBQVUsZ0JBQVMsUUFBTyxLQUFDOzsyQkFDN0M7O2dCQUVOLEtBQUM7c0JBRU0sdUJBQUEsSUFBSyx3QkFBTTs7b0JBQ2QsS0FBQyxjQUFjOzJCQUViOztnQkFFTixLQUFDLFdBQVcsSUFBSSxlQUFNOztvQkFDbEIsR0FBRyxZQUFZLElBQUk7d0JBQ2hCLFVBQVM7O3dCQUNSLEdBQUcsV0FBVyxJQUFJLElBQUksR0FBRyxJQUFJLElBQUk7K0JBQ2pDLEdBQUc7OzZCQUNDLFFBQVE7OytCQUNaLEdBQUcsV0FBVyxJQUFJLElBQUk7OztvQkFFM0IsVUFBUzs7b0JBQ1IsS0FBQyxhQUFhLEtBQUssSUFBSSxLQUFLLElBQUksSUFBSTs7O2lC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
//# sourceURL=../../../../kode/ked/edit/act/sheet.kode
