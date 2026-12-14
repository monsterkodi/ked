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

import label from "../../view/base/label.js"
import input from "../../view/base/input.js"
import colorslider from "../../view/base/colorslider.js"
import matrix from "../../view/base/matrix.js"
import radio from "../../view/base/radio.js"

import editor from "../editor.js"

export default function ()
{
    return {popoLayout:(function (x, y, w, h)
    {
        var ch, cw, cx, cy, host, node, rect, _18_31_

        if (!(this.rectree != null))
        {
            return
        }
        var list = _k_.list(this.popoEditors().concat(this.popoViews()))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            node = list[_a_]
            host = ((_18_31_=node.editor) != null ? _18_31_ : node.view)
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
        var child, ed, _51_35_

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
        var list = ((_51_35_=node.children) != null ? _51_35_ : [])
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
        var b, base, g, h, max, s, _75_36_

        base = color.values(((_75_36_=node.fg) != null ? _75_36_ : '#ff0000'))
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
        var _90_102_, _90_36_

        return ((_90_36_=node.max) != null ? _90_36_ : (((_90_102_={hue:360,red:255,green:255,blue:255}[nodeinfo.argOfNode(node)]) != null ? _90_102_ : 100)))
    }).bind(this),popoSpin:(function (node, bg, fg)
    {
        var cell, colors, cols, cx, cy, i, rect, row, scale, step, x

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
        this.spinSeen = true
        this.popoSpinStart()
        step = Math.floor(Date.now() * this.popoSpinFps() / 1000)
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
        return _k_.max(1,config.get('nutshell.spinnerFps',30))
    }).bind(this),popoSpinStart:(function ()
    {
        if ((this.spinTimer != null))
        {
            return
        }
        this.spinTimer = setInterval(this.popoSpinTick,1000 / this.popoSpinFps())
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
        var child, _175_35_

        if (!(node != null))
        {
            return out
        }
        if ((node.editor != null))
        {
            out.push(node)
        }
        var list = ((_175_35_=node.children) != null ? _175_35_ : [])
        for (var _d_ = 0; _d_ < list.length; _d_++)
        {
            child = list[_d_]
            this.popoEditors(child,out)
        }
        return out
    }).bind(this),popoEditorForEvent:(function (event)
    {
        var _179_63_

        return ((_179_63_=this.popoEditorNodeForEvent(event)) != null ? _179_63_.editor : undefined)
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
        var child, _205_35_

        if (!(node != null))
        {
            return out
        }
        if ((node.view != null))
        {
            out.push(node)
        }
        var list = ((_205_35_=node.children) != null ? _205_35_ : [])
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
        var _270_48_

        return ((_270_48_=nodeinfo.argOfNode(node)) != null ? _270_48_ : 'md')
    }).bind(this),attachEditors:(function (node = this.rectree)
    {
        var child, _282_35_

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
        var list = ((_282_35_=node.children) != null ? _282_35_ : [])
        for (var _15_ = 0; _15_ < list.length; _15_++)
        {
            child = list[_15_]
            this.attachEditors(child)
        }
        return node
    }).bind(this),attachViewToNode:(function (node)
    {
        var kind, name, screen, v

        kind = nodeinfo.nodeView(node)
        if ((node.view != null) && node.view.nodeView !== kind)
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
                    v = new label(screen,name,{})
                    break
                case 'input':
                    v = new input(screen,name,{})
                    break
                case 'matrix':
                    v = new matrix(screen,name)
                    break
                case 'radio':
                    v = new radio(screen,name,{focusWrap:'●',hideUnfocused:true})
                    break
                case 'colorslider':
                    v = new colorslider(screen,name,100,((function (x)
                    {
                        return this.popoGradient(node,x)
                    }).bind(this)))
                    break
            }

            v.nodeView = kind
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
        var arg, base, items, v, _332_45_, _335_46_, _338_38_

        v = node.view
        arg = nodeinfo.argOfNode(node)
        switch (nodeinfo.nodeView(node))
        {
            case 'label':
                return v.set(String((arg != null ? arg : '')))

            case 'input':
                v.opt = Object.assign({},v.opt,{number:(node.max != null),min:0,max:node.max})
                return v.showText(String((arg != null ? arg : '')))

            case 'matrix':
                items = Array.from(String((arg != null ? arg : '')))
                if (items.join('') !== v.items.join(''))
                {
                    return v.setItems(items)
                }
                break
            case 'radio':
                base = color.values(((_332_45_=node.fg) != null ? _332_45_ : '#888888'))
                items = ((arg != null ? arg : [])).map(function (item)
                {
                    var _333_106_, _333_68_

                    return {label:(((_333_68_=item.label) != null ? _333_68_ : item)),color:color.values(((_333_106_=item.color) != null ? _333_106_ : base))}
                })
                v.setItems(items)
                return v.setSelectedIndex(((_335_46_=node.value) != null ? _335_46_ : 0))

            case 'colorslider':
                v.max = this.popoSliderMax(node)
                return v.setValue(((_338_38_=node.value) != null ? _338_38_ : 0))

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
        v.setFocusable(false)
        return delete node.view
    }).bind(this),attachEditorToNode:(function (node)
    {
        var ed, scale, st, _365_40_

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
                st.loadLines(((_365_40_=node.lines) != null ? _365_40_ : ['']))
            }
            delete node.s
            delete node.lines
            node.editor = ed
            st.on('lines.changed',(function ()
            {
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9hY3QvcG9wby5rb2RlIl0sIm1hcHBpbmdzIjoiOztPQUFhLFVBQUE7SUFBTztJQUFLOztPQUNMLFdBQWI7T0FBa0IsVUFBbEI7T0FBc0IsYUFBdEI7T0FBNkIsZUFBN0I7O09BQ2EsWUFBVjs7T0FDVSxhQUFUOztPQUNlLGNBQVg7O09BQ08sWUFBUDtPQUFhLFlBQWI7T0FBbUIsa0JBQW5CO09BQStCLGFBQS9CO09BQXNDLFlBQXRDOztPQUNLLGFBQUE7Ozs7WUFNaEIsc0JBQVksR0FBRSxHQUFFLEdBQUU7Ozs7Y0FFTCxLQUFDOzs7OzRCQUVFLEtBQUMsY0FBYyxPQUFPLEtBQUM7OztZQUEvQjtZQUNBLGlCQUFPLEtBQUssNEJBQVMsS0FBSztZQUMxQixRQUFPLEtBQUssZUFBTCxLQUFLLEtBQU07a0JBQ1g7O2dCQUNILEtBQUssT0FBTyxFQUFFLEVBQUUsRUFBRTtnQkFDbEI7O1lBQ0osS0FBSyxLQUFLLElBQUksS0FBQyxFQUFFLEtBQUs7WUFDdEIsS0FBSyxLQUFLLElBQUksS0FBQyxFQUFFLEtBQUs7WUFDdEIsYUFBUyxVQUFNLEtBQUssRUFBRSxLQUFDLE1BQU0sT0FBSztZQUNsQyxhQUFTLFVBQU0sS0FBSyxFQUFFLEtBQUMsTUFBTSxPQUFLO2dCQUMvQixLQUFLLEtBQUssS0FBSzs7Z0JBQUksS0FBSyxLQUFLOztZQUNoQyxLQUFLLE9BQU8sS0FBQyxNQUFNLElBQUUsR0FBRyxLQUFDLE1BQU0sSUFBRSxHQUFHLEdBQUc7O2tCQUUvQyxvQkFBVSxJQUFHLElBQUcsT0FBSyxLQUFDOzs7O2NBRVQ7Ozs7WUFFWSxTQUFRLEtBQUM7O1lBQTlCLEtBQUMsV0FBVzs7dUJBRVUsS0FBSzs7WUFBM0IsS0FBSyxLQUFLOzt1QkFDWSxLQUFLOztZQUEzQixLQUFLLEtBQUs7O1lBRWMsU0FBUyxXQUFXLFVBQVM7O1lBQXJELEtBQUMsU0FBUyxLQUFLLEdBQUc7O1lBRWYsS0FBSyxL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
