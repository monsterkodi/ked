var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post

import belt from "../tool/belt.js"
import sue from "../tool/sue.js"
import layout from "../tool/layout.js"
import nodeinfo from "../tool/nodeinfo.js"

import color from "../../theme/color.js"

import config from "../../util/config.js"

import spinner from "../../view/nutshell/spinner.js"

import editor from "../editor.js"

export default function ()
{
    return {popoLayout:(function (x, y, w, h)
    {
        var ch, cw, cx, cy, host, node, rect, _17_31_

        if (!(this.rectree != null))
        {
            return
        }
        var list = _k_.list(this.popoEditors().concat(this.popoViews()))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            node = list[_a_]
            host = ((_17_31_=node.editor) != null ? _17_31_ : node.view)
            rect = (node.rect != null ? node.rect.abs : undefined)
            if (!(rect != null))
            {
                host.layout(0,0,0,0)
                continue
            }
            cx = rect.x - this.s.view[0]
            cy = rect.y - this.s.view[1]
            cw = _k_.max(0,_k_.min(rect.w,this.cells.cols - cx))
            ch = _k_.max(0,_k_.min(rect.h,this.cells.rows - cy))
            if (cx < 0 || cy < 0)
            {
                cw = ch = 0
            }
            host.layout(this.cells.x + cx,this.cells.y + cy,cw,ch)
        }
    }).bind(this),popoDraw:(function (bg, fg, node = this.rectree)
    {
        var child, ed, _50_35_

        if (!(node != null))
        {
            return
        }
        if (node === this.rectree)
        {
            this.spinSeen = false
        }
        if (!_k_.empty(node.bg))
        {
            bg = node.bg
        }
        if (!_k_.empty(node.fg))
        {
            fg = node.fg
        }
        if (nodeinfo.nodePaints(node) === 'live')
        {
            this.popoSpin(node,bg,fg)
        }
        if (ed = node.editor)
        {
            if (ed.cells.cols > 0 && ed.cells.rows > 0)
            {
                ed.setColor('bg',bg)
                ed.setColor('empty',bg)
                ed.textFg = ((fg != null) ? color.values(fg) : null)
                ed.cells.erase_blocks(0,0,-1,-1)
                ed.draw()
            }
        }
        if ((node.view != null))
        {
            this.popoDrawView(node,bg,fg)
        }
        var list = ((_50_35_=node.children) != null ? _50_35_ : [])
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            child = list[_b_]
            this.popoDraw(bg,fg,child)
        }
    }).bind(this),popoDrawView:(function (node, bg, fg)
    {
        var v

        v = node.view
        if (v.cells.cols < 1 || v.cells.rows < 1)
        {
            return
        }
        if ((bg != null))
        {
            v.setColor('bg',bg)
        }
        switch (nodeinfo.nodeView(node))
        {
            case 'label':
            case 'matrix':
            case 'radio':
                if ((fg != null))
                {
                    v.setColor('fg',fg)
                }
                break
            case 'input':
                if ((bg != null))
                {
                    v.setColor('bg_blur',bg)
                }
                if ((bg != null))
                {
                    v.setColor('empty',bg)
                }
                v.textFg = ((fg != null) ? color.values(fg) : null)
                break
        }

        v.cells.erase_blocks(0,0,-1,-1)
        return v.draw()
    }).bind(this),popoGradient:(function (node, v)
    {
        var b, base, g, h, max, s, _74_36_

        base = color.values(((_74_36_=node.fg) != null ? _74_36_ : '#ff0000'))
        ;[h,s,b] = color.rgbToHsv(base)
        max = this.popoSliderMax(node)
        switch (nodeinfo.argOfNode(node))
        {
            case 'hue':
                return color.hsvToRgb([v,100,100])

            case 'sat':
                return color.hsvToRgb([h,v,b])

            case 'val':
                return color.hsvToRgb([h,s,v])

            case 'red':
                return [v,0,0]

            case 'green':
                return [0,v,0]

            case 'blue':
                return [0,0,v]

        }

        g = Math.round(v / max * 255)
        return [g,g,g]
    }).bind(this),popoSliderMax:(function (node)
    {
        var _89_102_, _89_36_

        return ((_89_36_=node.max) != null ? _89_36_ : (((_89_102_={hue:360,red:255,green:255,blue:255}[nodeinfo.argOfNode(node)]) != null ? _89_102_ : 100)))
    }).bind(this),popoSpin:(function (node, bg, fg)
    {
        var cell, colors, cols, cx, cy, fps, i, rect, row, scale, step, x

        rect = (node.rect != null ? node.rect.abs : undefined)
        if (!(rect != null))
        {
            return
        }
        scale = nodeinfo.scaleOfNode(node)
        cx = rect.x - this.s.view[0]
        cy = rect.y - this.s.view[1]
        cols = _k_.min(Math.floor(rect.w / scale),Math.floor((this.cells.cols - cx) / scale))
        if (cx < 0 || cy < 0 || cols < 1 || cy + scale > this.cells.rows)
        {
            return
        }
        fps = this.popoSpinFpsOf(node)
        this.spinSeen = true
        this.popoSpinStart(fps)
        step = Math.floor(Date.now() * fps / 1000)
        colors = spinner.palette(fg)
        bg = color.values(bg)
        row = (node.regions != null ? node.regions.find(function (r)
        {
            return r[1] === rect.y
        }) : undefined)
        var list = _k_.list(spinner.cells(nodeinfo.argOfNode(node),step,cols,colors))
        for (i = 0; i < list.length; i++)
        {
            cell = list[i]
            x = cx + i * scale
            if ((row != null) && !((row[0] <= rect.x + i * scale && rect.x + i * scale < row[2])))
            {
                continue
            }
            if (scale > 1)
            {
                this.cells.add_scaled(x,cy,cell.char,cell.fg,bg,scale)
            }
            else
            {
                this.cells.set(x,cy,cell.char,cell.fg,bg)
            }
        }
    }).bind(this),popoSpinFps:(function ()
    {
        return spinner.fps()
    }).bind(this),popoSpinFpsOf:(function (node)
    {
        return (node.fps > 0 ? node.fps : this.popoSpinFps())
    }).bind(this),popoSpinStart:(function (fps)
    {
        if ((this.spinTimer != null) && fps <= this.spinTimerFps)
        {
            return
        }
        if ((this.spinTimer != null))
        {
            clearInterval(this.spinTimer)
        }
        this.spinTimerFps = fps
        this.spinTimer = setInterval(this.popoSpinTick,1000 / fps)
        return (typeof this.spinTimer.unref === "function" ? this.spinTimer.unref() : undefined)
    }).bind(this),popoSpinTick:(function ()
    {
        if (!this.spinSeen)
        {
            clearInterval(this.spinTimer)
            this.spinTimer = null
            return
        }
        this.spinSeen = false
        return post.emit('redraw')
    }).bind(this),cellRectShowable:(function (popup)
    {
        return !popup && this.cellRectFits(this.cells.cellRect)
    }).bind(this),cellRectFits:(function (rect)
    {
        if (!(rect != null) || rect.w <= 0 || rect.h <= 0)
        {
            return false
        }
        return 0 <= rect.x && rect.x + rect.w <= this.cells.cols && 0 <= rect.y && rect.y + rect.h <= this.cells.rows
    }).bind(this),syncSelectionRects:(function (popup, color)
    {
        var id, key, node, nodes, rect, rects, _158_33_, _165_30_

        rects = []
        if (!popup && !this.popoEditorWithFocus())
        {
            nodes = this.selectedSheetNodes()
            if (_k_.empty((nodes)) && (this.cellRectId != null))
            {
                nodes = [this.cursorSheetNode()]
            }
            var list = _k_.list(nodes)
            for (var _d_ = 0; _d_ < list.length; _d_++)
            {
                node = list[_d_]
                rect = (node != null ? (_158_33_=node.rect) != null ? _158_33_.abs : undefined : undefined)
                if (!this.cellRectFits(rect) || (_k_.eql(rect, this.cells.cellRect)))
                {
                    continue
                }
                rects.push(rect)
            }
        }
        key = JSON.stringify([rects,color,this.cells.x,this.cells.y])
        if (key === this.selRectKey)
        {
            return
        }
        var list1 = ((_165_30_=this.selRectIds) != null ? _165_30_ : [])
        for (var _e_ = 0; _e_ < list1.length; _e_++)
        {
            id = list1[_e_]
            this.cells.hide_cell_rect(id)
        }
        this.selRectIds = rects.map((function (rect)
        {
            return this.cells.place_cell_rect(rect,color)
        }).bind(this))
        return this.selRectKey = key
    }).bind(this),setCellRect:(function (rect, popup, color)
    {
        var old

        if ((rect != null) && (this.cellRectId != null) && _k_.eql(rect, this.cells.cellRect))
        {
            return this.syncCellRect(popup,color)
        }
        old = this.cellRectId
        delete this.cellRectId
        if ((rect != null))
        {
            this.cells.cellRect = rect
            this.syncCellRect(popup,color)
            return this.cells.hide_cell_rect(old)
        }
        else
        {
            this.cells.del_cell_rect(old)
            return this.syncCellRect(popup,color)
        }
    }).bind(this),syncCellRect:(function (popup, fg)
    {
        if (!this.cellRectShowable(popup))
        {
            this.cells.hide_cell_rect(this.cellRectId)
            delete this.cellRectId
        }
        else if (!(this.cellRectId != null) || !(_k_.eql(fg, this.cellRectFg)) || !(_k_.eql([this.cells.x,this.cells.y], this.cellRectOrigin)))
        {
            this.cells.hide_cell_rect(this.cellRectId)
            this.cellRectFg = fg
            this.cellRectOrigin = [this.cells.x,this.cells.y]
            this.cellRectId = this.cells.draw_cell_rect(this.cells.cellRect,fg)
        }
        return this.syncSelectionRects(popup,(((fg != null) ? color.darken(fg,0.5) : null)))
    }).bind(this),popoEditors:(function (node = this.rectree, out = [])
    {
        var child, _202_35_

        if (!(node != null))
        {
            return out
        }
        if ((node.editor != null))
        {
            out.push(node)
        }
        var list = ((_202_35_=node.children) != null ? _202_35_ : [])
        for (var _f_ = 0; _f_ < list.length; _f_++)
        {
            child = list[_f_]
            this.popoEditors(child,out)
        }
        return out
    }).bind(this),popoEditorForEvent:(function (event)
    {
        var _206_63_

        return ((_206_63_=this.popoEditorNodeForEvent(event)) != null ? _206_63_.editor : undefined)
    }).bind(this),popoEditorNodeForEvent:(function (event)
    {
        var node

        var list = _k_.list(this.popoEditors().reverse())
        for (var _10_ = 0; _10_ < list.length; _10_++)
        {
            node = list[_10_]
            if (node.editor.cells.isInsideEvent(event))
            {
                return node
            }
        }
    }).bind(this),popoEditorNodeAtPos:(function (pos)
    {
        var node

        var list = _k_.list(this.popoEditors().reverse())
        for (var _11_ = 0; _11_ < list.length; _11_++)
        {
            node = list[_11_]
            if ((node.rect != null ? node.rect.abs : undefined) && layout.holds(node,pos))
            {
                return node
            }
        }
    }).bind(this),popoEditorNodeWithFocus:(function ()
    {
        var node

        var list = _k_.list(this.popoEditors())
        for (var _12_ = 0; _12_ < list.length; _12_++)
        {
            node = list[_12_]
            if (node.editor.hasFocus())
            {
                return node
            }
        }
    }).bind(this),popoEditorWithFocus:(function ()
    {
        var node

        if (node = this.popoEditorNodeWithFocus())
        {
            return node.editor
        }
    }).bind(this),popoViews:(function (node = this.rectree, out = [])
    {
        var child, _232_35_

        if (!(node != null))
        {
            return out
        }
        if ((node.view != null))
        {
            out.push(node)
        }
        var list = ((_232_35_=node.children) != null ? _232_35_ : [])
        for (var _13_ = 0; _13_ < list.length; _13_++)
        {
            child = list[_13_]
            this.popoViews(child,out)
        }
        return out
    }).bind(this),popoViewForEvent:(function (event)
    {
        var node

        var list = _k_.list(this.popoViews().reverse())
        for (var _14_ = 0; _14_ < list.length; _14_++)
        {
            node = list[_14_]
            if (node.view.cells.isInsideEvent(event))
            {
                return node.view
            }
        }
    }).bind(this),popoViewNodeAtPos:(function (pos)
    {
        var node

        var list = _k_.list(this.popoViews().reverse())
        for (var _15_ = 0; _15_ < list.length; _15_++)
        {
            node = list[_15_]
            if ((node.rect != null ? node.rect.abs : undefined) && layout.holds(node,pos))
            {
                return node
            }
        }
    }).bind(this),popoViewWithFocus:(function ()
    {
        var node

        var list = _k_.list(this.popoViews())
        for (var _16_ = 0; _16_ < list.length; _16_++)
        {
            node = list[_16_]
            if (node.view.hasFocus())
            {
                return node.view
            }
        }
    }).bind(this),popoEditorPosForPos:(function (node, pos)
    {
        var rect, st, x, y

        rect = node.rect.abs
        st = node.editor.state
        ;[x,y] = st.posForCell(pos[0] - rect.x,pos[1] - rect.y)
        y = _k_.clamp(0,st.s.lines.length - 1,y)
        return [_k_.clamp(0,st.s.lines[y].length,x),y]
    }).bind(this),posForPopoEditorPos:(function (node, pos)
    {
        var cx, rect, row, scale

        rect = node.rect.abs
        ;[cx,row] = node.editor.posCell(pos[0],pos[1])
        scale = node.editor.state.lineScale(pos[1])
        return [rect.x + cx,rect.y + row + scale - 1]
    }).bind(this),popoFit:(function (node)
    {
        if (layout.fitNode(this,node))
        {
            this.refreshSheet()
        }
        return true
    }).bind(this),popoTab:(function (dir)
    {
        var node, nodes, rect

        nodes = this.popoEditors().concat(this.popoViews()).filter(function (node)
        {
            return (node.rect != null ? node.rect.abs : undefined)
        })
        if (node = layout.tabNode(nodes,this.mainCursor(),dir))
        {
            rect = node.rect.abs
            this.setMainCursor(rect.x,rect.y)
        }
        return true
    }).bind(this),focusPopoEditorAtCursor:(function ()
    {
        var node

        this.clearSheetSelection()
        if (node = this.popoEditorNodeAtPos(this.mainCursor()))
        {
            node.editor.state.setCursors([this.popoEditorPosForPos(node,this.mainCursor())])
            node.editor.grabFocus()
            post.emit('sheet.focus',node)
        }
        else if (node = this.popoViewNodeAtPos(this.mainCursor()))
        {
            node.view.grabFocus()
            post.emit('sheet.focus',node)
        }
        return true
    }).bind(this),mainCursorFromPopoEditor:(function ()
    {
        var node

        if (node = this.popoEditorNodeWithFocus())
        {
            return this.setMainCursor(this.posForPopoEditorPos(node,node.editor.state.mainCursor()))
        }
    }).bind(this),extOfNode:(function (node)
    {
        var _299_35_

        return ((_299_35_=node.syntax) != null ? _299_35_ : 'md')
    }).bind(this),syncNodeText:(function (node)
    {
        return node.text = node.editor.state.s.lines.map(function (l)
        {
            return kseg.str(l)
        })
    }).bind(this),recordNodeText:(function ()
    {
        if (!(this.rectree != null))
        {
            return
        }
        this.s = this.s.set('rectree',layout.plainNode(this.rectree))
        return this.swapState()
    }).bind(this),syncEditorText:(function (node)
    {
        var lines, st

        st = (node.editor != null ? node.editor.state : undefined)
        if (!(st != null))
        {
            return
        }
        lines = layout.linesOf(node)
        if (_k_.empty(lines))
        {
            lines = ['']
        }
        if (_k_.eql(lines, st.s.lines.map(function (l)
            {
                return kseg.str(l)
            })))
        {
            return
        }
        this.syncingEditor = true
        st.setLines(lines)
        st.setCursors(st.s.cursors)
        return this.syncingEditor = false
    }).bind(this),attachEditors:(function (node = this.rectree)
    {
        var child, _334_35_

        if (!(node != null))
        {
            return
        }
        if (nodeinfo.nodePaints(node) === 'editor')
        {
            this.attachEditorToNode(node)
        }
        else if (nodeinfo.nodeView(node))
        {
            this.attachViewToNode(node)
        }
        else if ((node.view != null))
        {
            this.disposeView(node)
        }
        var list = ((_334_35_=node.children) != null ? _334_35_ : [])
        for (var _17_ = 0; _17_ < list.length; _17_++)
        {
            child = list[_17_]
            this.attachEditors(child)
        }
        return node
    }).bind(this),attachViewToNode:(function (node)
    {
        var cls, kind, name, screen, v

        kind = nodeinfo.nodeView(node)
        cls = ((kind === 'input' && (node.max != null)) ? nodeinfo.VIEWS.number : nodeinfo.VIEWS[kind])
        if ((node.view != null) && node.view.constructor !== cls)
        {
            this.disposeView(node)
        }
        if (!(node.view != null))
        {
            this.nodeCount++
            name = `node_${this.nodeCount}`
            screen = this.cells.screen
            switch (kind)
            {
                case 'label':
                    v = new cls(screen,name,{})
                    break
                case 'input':
                    v = new cls(screen,name,{})
                    break
                case 'matrix':
                    v = new cls(screen,name)
                    break
                case 'radio':
                    v = new cls(screen,name,{focusWrap:'●',hideUnfocused:true})
                    break
                case 'colorslider':
                    v = new cls(screen,name,100,((function (x)
                    {
                        return this.popoGradient(node,x)
                    }).bind(this)))
                    break
            }

            node.view = v
            if (kind === 'colorslider')
            {
                v.on('valueChange',(function ()
                {
                    return node.value = v.getValue()
                }).bind(this))
            }
            else if (kind === 'radio')
            {
                v.on('selected',(function ()
                {
                    return node.value = v.selectedIndex
                }).bind(this))
            }
            else if (kind === 'input')
            {
                v.state.on('lines.changed',(function ()
                {
                    return node[nodeinfo.typeOfNode(node)] = v.current()
                }).bind(this))
            }
        }
        return this.syncView(node)
    }).bind(this),syncView:(function (node)
    {
        var arg, base, items, v, _384_45_, _387_46_, _390_38_

        v = node.view
        arg = nodeinfo.argOfNode(node)
        switch (nodeinfo.nodeView(node))
        {
            case 'label':
                return v.set(String((arg != null ? arg : '')))

            case 'input':
                if ((node.max != null))
                {
                    v.opt = Object.assign({},v.opt,{min:0,max:node.max})
                }
                return v.showText(String((arg != null ? arg : '')))

            case 'matrix':
                items = Array.from(String((arg != null ? arg : '')))
                if (items.join('') !== v.items.join(''))
                {
                    return v.setItems(items)
                }
                break
            case 'radio':
                base = color.values(((_384_45_=node.fg) != null ? _384_45_ : '#888888'))
                items = ((arg != null ? arg : [])).map(function (item)
                {
                    var _385_106_, _385_68_

                    return {label:(((_385_68_=item.label) != null ? _385_68_ : item)),color:color.values(((_385_106_=item.color) != null ? _385_106_ : base))}
                })
                v.setItems(items)
                return v.setSelectedIndex(((_387_46_=node.value) != null ? _387_46_ : 0))

            case 'colorslider':
                v.max = this.popoSliderMax(node)
                return v.setValue(((_390_38_=node.value) != null ? _390_38_ : 0))

        }

    }).bind(this),disposeView:(function (node)
    {
        var v

        v = node.view
        if (!(v != null))
        {
            return
        }
        ;(typeof v.del === "function" ? v.del() : undefined)
        v.unregister()
        v.setFocusable(false)
        return delete node.view
    }).bind(this),attachEditorToNode:(function (node)
    {
        var ed, lines, scale, st

        if (!(node.editor != null))
        {
            this.nodeCount++
            ed = new editor(this.cells.screen,`node_${this.nodeCount}`,['focusCursor','wrap','mouse'])
            ed.focusable = false
            st = ed.state
            st.scaling = false
            st.syntax.setExt(this.extOfNode(node))
            if ((node.s != null))
            {
                st.s = node.s
                st.segls = node.s.lines.slice()
                st.syntax.setSegls(node.s.lines)
                st.clearHistory()
            }
            else
            {
                lines = layout.linesOf(node)
                st.loadLines((!_k_.empty((lines)) ? lines : ['']))
            }
            delete node.s
            node.editor = ed
            this.syncNodeText(node)
            st.on('lines.changed',(function ()
            {
                this.syncNodeText(node)
                if (!this.syncingEditor)
                {
                    this.recordNodeText()
                }
                return this.popoFit(node)
            }).bind(this))
        }
        st = node.editor.state
        if (st.syntax.ext !== this.extOfNode(node))
        {
            st.syntax.setExt(this.extOfNode(node))
            st.syntax.setSegls(st.s.lines)
        }
        scale = nodeinfo.scaleOfNode(node)
        if (st.nodeScale !== scale)
        {
            st.nodeScale = scale
            st.rowCache = null
        }
        return node.editor
    }).bind(this)}
};

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9hY3QvcG9wby5rb2RlIl0sIm1hcHBpbmdzIjoiOztPQUFhLFVBQUE7SUFBTztJQUFLOztPQUNMLFdBQWI7T0FBa0IsVUFBbEI7T0FBc0IsYUFBdEI7T0FBNkIsZUFBN0I7O09BQ2EsWUFBVjs7T0FDVSxhQUFUOztPQUNlLGNBQVg7O09BQ0ssYUFBQTs7OztZQU1oQixzQkFBWSxHQUFFLEdBQUUsR0FBRTs7OztjQUVKLEtBQUM7Ozs7NEJBRUMsS0FBQyxjQUFjLE9BQU8sS0FBQzs7O1lBQS9CO1lBQ0EsaUJBQU8sS0FBSyw0QkFBUyxLQUFLO1lBQzFCLFFBQU8sS0FBSyxlQUFMLEtBQUssS0FBTTtrQkFDWDs7Z0JBQ0gsS0FBSyxPQUFPLEVBQUUsRUFBRSxFQUFFO2dCQUNsQjs7WUFDSixLQUFLLEtBQUssSUFBSSxLQUFDLEVBQUUsS0FBSztZQUN0QixLQUFLLEtBQUssSUFBSSxLQUFDLEVBQUUsS0FBSztZQUN0QixhQUFTLFVBQU0sS0FBSyxFQUFFLEtBQUMsTUFBTSxPQUFLO1lBQ2xDLGFBQVMsVUFBTSxLQUFLLEVBQUUsS0FBQyxNQUFNLE9BQUs7Z0JBQy9CLEtBQUssS0FBSyxLQUFLOztnQkFBSSxLQUFLLEtBQUs7O1lBQ2hDLEtBQUssT0FBTyxLQUFDLE1BQU0sSUFBRSxHQUFHLEtBQUMsTUFBTSxJQUFFLEdBQUcsR0FBRzs7a0JBRS9DLG9CQUFVLElBQUcsSUFBRyxPQUFLLEtBQUM7Ozs7Y0FFUjs7OztZQUVXLFNBQVEsS0FBQzs7WUFBOUIsS0FBQyxXQUFXOzt1QkFFVSxLQUFLOztZQUEzQixLQUFLLEtBQUs7O3VCQUNZLEtBQUs7O1lBQTNCLEtBQUssS0FBSzs7WUFFYyxTQUFTLFdBQVcsVUFBUzs7WUFBckQsS0FBQyxTQUFTLEtBQUssR0FBRzs7WUFFZixLQUFLLEtBQUs7O2dCQUNOLEdBQUcsTUFBTSxPQUFPLEtBQU0sR0FBRyxNQUFNLE9BQU87O2dCQUNyQyxHQUFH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
