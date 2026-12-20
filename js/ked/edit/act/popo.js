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
        var rect

        rect = this.cells.cellRect
        return (rect != null) && rect.w > 0 && rect.h > 0 && !popup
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
    }).bind(this),syncCellRect:(function (popup, color)
    {
        if (!this.cellRectShowable(popup))
        {
            this.cells.hide_cell_rect(this.cellRectId)
            return delete this.cellRectId
        }
        else if (!(this.cellRectId != null) || !(_k_.eql(color, this.cellRectFg)) || !(_k_.eql([this.cells.x,this.cells.y], this.cellRectOrigin)))
        {
            this.cells.hide_cell_rect(this.cellRectId)
            this.cellRectFg = color
            this.cellRectOrigin = [this.cells.x,this.cells.y]
            return this.cellRectId = this.cells.draw_cell_rect(this.cells.cellRect,color)
        }
    }).bind(this),popoEditors:(function (node = this.rectree, out = [])
    {
        var child, _180_35_

        if (!(node != null))
        {
            return out
        }
        if ((node.editor != null))
        {
            out.push(node)
        }
        var list = ((_180_35_=node.children) != null ? _180_35_ : [])
        for (var _d_ = 0; _d_ < list.length; _d_++)
        {
            child = list[_d_]
            this.popoEditors(child,out)
        }
        return out
    }).bind(this),popoEditorForEvent:(function (event)
    {
        var _184_63_

        return ((_184_63_=this.popoEditorNodeForEvent(event)) != null ? _184_63_.editor : undefined)
    }).bind(this),popoEditorNodeForEvent:(function (event)
    {
        var node

        var list = _k_.list(this.popoEditors().reverse())
        for (var _e_ = 0; _e_ < list.length; _e_++)
        {
            node = list[_e_]
            if (node.editor.cells.isInsideEvent(event))
            {
                return node
            }
        }
    }).bind(this),popoEditorNodeAtPos:(function (pos)
    {
        var node

        var list = _k_.list(this.popoEditors().reverse())
        for (var _f_ = 0; _f_ < list.length; _f_++)
        {
            node = list[_f_]
            if ((node.rect != null ? node.rect.abs : undefined) && layout.holds(node,pos))
            {
                return node
            }
        }
    }).bind(this),popoEditorNodeWithFocus:(function ()
    {
        var node

        var list = _k_.list(this.popoEditors())
        for (var _10_ = 0; _10_ < list.length; _10_++)
        {
            node = list[_10_]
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
        var child, _210_35_

        if (!(node != null))
        {
            return out
        }
        if ((node.view != null))
        {
            out.push(node)
        }
        var list = ((_210_35_=node.children) != null ? _210_35_ : [])
        for (var _11_ = 0; _11_ < list.length; _11_++)
        {
            child = list[_11_]
            this.popoViews(child,out)
        }
        return out
    }).bind(this),popoViewForEvent:(function (event)
    {
        var node

        var list = _k_.list(this.popoViews().reverse())
        for (var _12_ = 0; _12_ < list.length; _12_++)
        {
            node = list[_12_]
            if (node.view.cells.isInsideEvent(event))
            {
                return node.view
            }
        }
    }).bind(this),popoViewNodeAtPos:(function (pos)
    {
        var node

        var list = _k_.list(this.popoViews().reverse())
        for (var _13_ = 0; _13_ < list.length; _13_++)
        {
            node = list[_13_]
            if ((node.rect != null ? node.rect.abs : undefined) && layout.holds(node,pos))
            {
                return node
            }
        }
    }).bind(this),popoViewWithFocus:(function ()
    {
        var node

        var list = _k_.list(this.popoViews())
        for (var _14_ = 0; _14_ < list.length; _14_++)
        {
            node = list[_14_]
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
        var _275_35_

        return ((_275_35_=node.syntax) != null ? _275_35_ : 'md')
    }).bind(this),syncNodeText:(function (node)
    {
        return node.text = node.editor.state.s.lines.map(function (l)
        {
            return kseg.str(l)
        })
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
        st.setLines(lines)
        return st.setCursors(st.s.cursors)
    }).bind(this),attachEditors:(function (node = this.rectree)
    {
        var child, _302_35_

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
        var list = ((_302_35_=node.children) != null ? _302_35_ : [])
        for (var _15_ = 0; _15_ < list.length; _15_++)
        {
            child = list[_15_]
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
        var arg, base, items, v, _352_45_, _355_46_, _358_38_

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
                base = color.values(((_352_45_=node.fg) != null ? _352_45_ : '#888888'))
                items = ((arg != null ? arg : [])).map(function (item)
                {
                    var _353_106_, _353_68_

                    return {label:(((_353_68_=item.label) != null ? _353_68_ : item)),color:color.values(((_353_106_=item.color) != null ? _353_106_ : base))}
                })
                v.setItems(items)
                return v.setSelectedIndex(((_355_46_=node.value) != null ? _355_46_ : 0))

            case 'colorslider':
                v.max = this.popoSliderMax(node)
                return v.setValue(((_358_38_=node.value) != null ? _358_38_ : 0))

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
