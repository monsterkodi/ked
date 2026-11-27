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
        var child, ed, _38_35_
    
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
                ed.draw()
            }
        }
        var list = ((_38_35_=node.children) != null ? _38_35_ : [])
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
        var _58_31_
    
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
        var child, _66_36_, _67_35_
    
        if (!(node != null))
        {
            return out
        }
        if ((node.editor != null))
        {
            out.push(node)
        }
        var list = ((_67_35_=node.children) != null ? _67_35_ : [])
        for (var _c_ = 0; _c_ < list.length; _c_++)
        {
            child = list[_c_]
            this.popoEditors(child,out)
        }
        return out
    },
    popoEditorForEvent:function (event)
    {
        var _71_63_
    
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
        var node, _81_31_
    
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
        var _121_33_
    
        return ((_121_33_=node.text) != null ? _121_33_ : 'md')
    },
    attachEditors:function (node = this.rectree)
    {
        var child, _129_35_
    
        if (!(node != null))
        {
            return
        }
        if (node.text)
        {
            this.attachEditorToNode(node)
        }
        var list = ((_129_35_=node.children) != null ? _129_35_ : [])
        for (var _10_ = 0; _10_ < list.length; _10_++)
        {
            child = list[_10_]
            this.attachEditors(child)
        }
        return node
    },
    attachEditorToNode:function (node)
    {
        var ed, scale, st, _136_26_, _143_21_, _149_40_
    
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
                st.loadLines(((_149_40_=node.lines) != null ? _149_40_ : ['']))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9hY3QvcG9wby5rb2RlIl0sIm1hcHBpbmdzIjoiOztPQUFhLFVBQUE7SUFBTztJQUFLOztPQUNMLFdBQWI7T0FBa0IsVUFBbEI7T0FBc0IsYUFBdEI7O09BQ2EsWUFBVjs7T0FDVSxhQUFBOzs7SUFJaEIscUJBQVksR0FBRSxHQUFFLEdBQUU7Ozs7Y0FFTCxLQUFDOzs7OzRCQUVFLEtBQUM7OztZQUFUO1lBQ0EsUUFBTyxLQUFLLGVBQUwsS0FBSyxLQUFNO2tCQUNYOztnQkFDSCxLQUFLLE9BQU8sT0FBTyxFQUFFLEVBQUUsRUFBRTtnQkFDekI7O1lBQ0osS0FBSyxLQUFLLElBQUksS0FBQyxFQUFFLEtBQUs7WUFDdEIsS0FBSyxLQUFLLElBQUksS0FBQyxFQUFFLEtBQUs7WUFDdEIsYUFBUyxVQUFNLEtBQUssRUFBRSxLQUFDLE1BQU0sT0FBSztZQUNsQyxhQUFTLFVBQU0sS0FBSyxFQUFFLEtBQUMsTUFBTSxPQUFLO2dCQUMvQixLQUFLLEtBQUssS0FBSzs7Z0JBQUksS0FBSyxLQUFLOztZQUNoQyxLQUFLLE9BQU8sT0FBTyxLQUFDLE1BQU0sSUFBRSxHQUFHLEtBQUMsTUFBTSxJQUFFLEdBQUcsR0FBRzs7O0lBRXRELG1CQUFVLElBQUcsSUFBRyxPQUFLLEtBQUM7Ozs7Y0FFVDs7Ozt1QkFFYSxLQUFLOztZQUEzQixLQUFLLEtBQUs7O3VCQUNZLEtBQUs7O1lBQTNCLEtBQUssS0FBSzs7WUFFUCxLQUFLLEtBQUs7O2dCQUNOLEdBQUcsTUFBTSxPQUFPLEtBQU0sR0FBRyxNQUFNLE9BQU87O2dCQUNyQyxHQUFHLFNBQVMsS0FBUTtnQkFDcEIsR0FBRyxTQUFTLFFBQVE7Z0JBQ3BCLEdBQUcsV0FBUyxjQUFNLE1BQU0sT0FBTyxNQUFNO2dCQUNyQyxHQUFHOzs7NkJBRUUsS0FBSzs7O1lBQWQ7WUFDQSxLQUFDLFNBQVMsR0FBRyxHQUFHOzs7SUFFeEIsMkJBQWtCOzs7O1FBRWQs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
//# sourceURL=../../../../kode/ked/edit/act/popo.kode
