var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function () { var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function () { var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post

import belt from "../tool/belt.js"
import sue from "../tool/sue.js"
import layout from "../tool/layout.js"

import color from "../../theme/color.js"

import editor from "../editor.js"

export default {
    popoLayout:function (x, y, w, h)
    {
        var ch, cw, cx, cy, node, rect, _10_25_, _13_28_
    
        if (!(this.rectree != null))
        {
            return
        }
        var list = _k_.list(this.popoEditors())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            node = list[_a_]
            rect = (node.rect != null ? node.rect.abs : undefined)
            if (!(rect != null))
            {
                node.editor.layout(0,0,0,0)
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
            node.editor.layout(this.cells.x + cx,this.cells.y + cy,cw,ch)
        }
    },
    popoDraw:function (bg, fg, node = this.rectree)
    {
        var child, ed, _39_35_
    
        if (!(node != null))
        {
            return
        }
        if (!_k_.empty(node.bg))
        {
            bg = node.bg
        }
        if (!_k_.empty(node.fg))
        {
            fg = node.fg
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
        var list = ((_39_35_=node.children) != null ? _39_35_ : [])
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            child = list[_b_]
            this.popoDraw(bg,fg,child)
        }
    },
    cellRectShowable:function (popup)
    {
        var rect
    
        rect = this.cells.cellRect
        return (rect != null) && rect.w > 0 && rect.h > 0 && !popup
    },
    setCellRect:function (rect, popup, color)
    {
        this.cells.del_cell_rect(this.cellRectId)
        delete this.cellRectId
        if ((rect != null))
        {
            this.cells.cellRect = rect
        }
        return this.syncCellRect(popup,color)
    },
    syncCellRect:function (popup, color)
    {
        var _59_31_
    
        if (!this.cellRectShowable(popup))
        {
            this.cells.hide_cell_rect(this.cellRectId)
            return delete this.cellRectId
        }
        else if (!(this.cellRectId != null) || !(_k_.eql(color, this.cellRectFg)))
        {
            this.cells.hide_cell_rect(this.cellRectId)
            this.cellRectFg = color
            return this.cellRectId = this.cells.draw_cell_rect(this.cells.cellRect,color)
        }
    },
    popoEditors:function (node = this.rectree, out = [])
    {
        var child, _67_36_, _68_35_
    
        if (!(node != null))
        {
            return out
        }
        if ((node.editor != null))
        {
            out.push(node)
        }
        var list = ((_68_35_=node.children) != null ? _68_35_ : [])
        for (var _c_ = 0; _c_ < list.length; _c_++)
        {
            child = list[_c_]
            this.popoEditors(child,out)
        }
        return out
    },
    popoEditorForEvent:function (event)
    {
        var _72_63_
    
        return (this.popoEditorNodeForEvent(event) != null ? this.popoEditorNodeForEvent(event).editor : undefined)
    },
    popoEditorNodeForEvent:function (event)
    {
        var node
    
        var list = _k_.list(this.popoEditors().reverse())
        for (var _d_ = 0; _d_ < list.length; _d_++)
        {
            node = list[_d_]
            if (node.editor.cells.isInsideEvent(event))
            {
                return node
            }
        }
    },
    popoEditorNodeAtPos:function (pos)
    {
        var node, _82_31_
    
        var list = _k_.list(this.popoEditors().reverse())
        for (var _e_ = 0; _e_ < list.length; _e_++)
        {
            node = list[_e_]
            if ((node.rect != null ? node.rect.abs : undefined) && layout.holds(node,pos))
            {
                return node
            }
        }
    },
    popoEditorNodeWithFocus:function ()
    {
        var node
    
        var list = _k_.list(this.popoEditors())
        for (var _f_ = 0; _f_ < list.length; _f_++)
        {
            node = list[_f_]
            if (node.editor.hasFocus())
            {
                return node
            }
        }
    },
    popoEditorWithFocus:function ()
    {
        var node
    
        if (node = this.popoEditorNodeWithFocus())
        {
            return node.editor
        }
    },
    popoEditorPosForPos:function (node, pos)
    {
        var rect, st, x, y
    
        rect = node.rect.abs
        st = node.editor.state
        ;[x,y] = st.posForCell(pos[0] - rect.x,pos[1] - rect.y)
        y = _k_.clamp(0,st.s.lines.length - 1,y)
        return [_k_.clamp(0,st.s.lines[y].length,x),y]
    },
    posForPopoEditorPos:function (node, pos)
    {
        var cx, rect, row, scale
    
        rect = node.rect.abs
        ;[cx,row] = node.editor.posCell(pos[0],pos[1])
        scale = node.editor.state.lineScale(pos[1])
        return [rect.x + cx,rect.y + row + scale - 1]
    },
    focusPopoEditorAtCursor:function ()
    {
        var node
    
        if (node = this.popoEditorNodeAtPos(this.mainCursor()))
        {
            node.editor.state.setCursors([this.popoEditorPosForPos(node,this.mainCursor())])
            node.editor.grabFocus()
            post.emit('sheet.focus',node)
        }
        return true
    },
    mainCursorFromPopoEditor:function ()
    {
        var node
    
        if (node = this.popoEditorNodeWithFocus())
        {
            return this.setMainCursor(this.posForPopoEditorPos(node,node.editor.state.mainCursor()))
        }
    },
    extOfNode:function (node)
    {
        var _122_33_
    
        return ((_122_33_=node.text) != null ? _122_33_ : 'md')
    },
    attachEditors:function (node = this.rectree)
    {
        var child, _130_35_
    
        if (!(node != null))
        {
            return
        }
        if (node.text)
        {
            this.attachEditorToNode(node)
        }
        var list = ((_130_35_=node.children) != null ? _130_35_ : [])
        for (var _10_ = 0; _10_ < list.length; _10_++)
        {
            child = list[_10_]
            this.attachEditors(child)
        }
        return node
    },
    attachEditorToNode:function (node)
    {
        var ed, scale, st, _137_26_, _144_21_, _150_40_
    
        if (!(node.editor != null))
        {
            this.nodeCount++
            ed = new editor(this.cells.screen,`node_${this.nodeCount}`,['focusCursor'])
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
                st.loadLines(((_150_40_=node.lines) != null ? _150_40_ : ['']))
            }
            delete node.s
            delete node.lines
            node.editor = ed
        }
        st = node.editor.state
        if (st.syntax.ext !== this.extOfNode(node))
        {
            st.syntax.setExt(this.extOfNode(node))
            st.syntax.setSegls(st.s.lines)
        }
        scale = layout.scaleOf(node)
        if (st.nodeScale !== scale)
        {
            st.nodeScale = scale
            st.rowCache = null
        }
        return node.editor
    }
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9hY3QvcG9wby5rb2RlIl0sIm1hcHBpbmdzIjoiOztPQUFhLFVBQUE7SUFBTztJQUFLOztPQUNMLFdBQWI7T0FBa0IsVUFBbEI7T0FBc0IsYUFBdEI7O09BQ2EsWUFBVjs7T0FDVSxhQUFBOzs7SUFJaEIscUJBQVksR0FBRSxHQUFFLEdBQUU7Ozs7Y0FFTCxLQUFDOzs7OzRCQUVFLEtBQUM7OztZQUFUO1lBQ0EsUUFBTyxLQUFLLGVBQUwsS0FBSyxLQUFNO2tCQUNYOztnQkFDSCxLQUFLLE9BQU8sT0FBTyxFQUFFLEVBQUUsRUFBRTtnQkFDekI7O1lBQ0osS0FBSyxLQUFLLElBQUksS0FBQyxFQUFFLEtBQUs7WUFDdEIsS0FBSyxLQUFLLElBQUksS0FBQyxFQUFFLEtBQUs7WUFDdEIsYUFBUyxVQUFNLEtBQUssRUFBRSxLQUFDLE1BQU0sT0FBSztZQUNsQyxhQUFTLFVBQU0sS0FBSyxFQUFFLEtBQUMsTUFBTSxPQUFLO2dCQUMvQixLQUFLLEtBQUssS0FBSzs7Z0JBQUksS0FBSyxLQUFLOztZQUNoQyxLQUFLLE9BQU8sT0FBTyxLQUFDLE1BQU0sSUFBRSxHQUFHLEtBQUMsTUFBTSxJQUFFLEdBQUcsR0FBRzs7O0lBRXRELG1CQUFVLElBQUcsSUFBRyxPQUFLLEtBQUM7Ozs7Y0FFVDs7Ozt1QkFFYSxLQUFLOztZQUEzQixLQUFLLEtBQUs7O3VCQUNZLEtBQUs7O1lBQTNCLEtBQUssS0FBSzs7WUFFUCxLQUFLLEtBQUs7O2dCQUNOLEdBQUcsTUFBTSxPQUFPLEtBQU0sR0FBRyxNQUFNLE9BQU87O2dCQUNyQyxHQUFHLFNBQVMsS0FBUTtnQkFDcEIsR0FBRyxTQUFTLFFBQVE7Z0JBQ3BCLEdBQUcsV0FBUyxjQUFNLE1BQU0sT0FBTyxNQUFNO2dCQUNyQyxHQUFHLE1BQU0sYUFBYSxFQUFFLEVBQUUsR0FBRztnQkFDN0IsR0FBRzs7OzZCQUVFLEtBQUs7OztZQUFkO1lBQ0EsS0FBQyxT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
//# sourceURL=../../../../kode/ked/edit/act/popo.kode
