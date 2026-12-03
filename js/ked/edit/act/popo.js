var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post

import belt from "../tool/belt.js"
import sue from "../tool/sue.js"
import layout from "../tool/layout.js"

import color from "../../theme/color.js"

import editor from "../editor.js"

export default function ()
{
    return {popoLayout:(function (x, y, w, h)
    {
        var ch, cw, cx, cy, node, rect, _12_25_, _15_28_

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
    }).bind(this),popoDraw:(function (bg, fg, node = this.rectree)
    {
        var child, ed, _41_35_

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
        var list = ((_41_35_=node.children) != null ? _41_35_ : [])
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            child = list[_b_]
            this.popoDraw(bg,fg,child)
        }
    }).bind(this),cellRectShowable:(function (popup)
    {
        var rect

        rect = this.cells.cellRect
        return (rect != null) && rect.w > 0 && rect.h > 0 && !popup
    }).bind(this),setCellRect:(function (rect, popup, color)
    {
        var old, _51_32_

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
        var _70_31_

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
    }).bind(this),popoEditors:(function (node = this.rectree, out = [])
    {
        var child, _78_36_, _79_35_

        if (!(node != null))
        {
            return out
        }
        if ((node.editor != null))
        {
            out.push(node)
        }
        var list = ((_79_35_=node.children) != null ? _79_35_ : [])
        for (var _c_ = 0; _c_ < list.length; _c_++)
        {
            child = list[_c_]
            this.popoEditors(child,out)
        }
        return out
    }).bind(this),popoEditorForEvent:(function (event)
    {
        var _83_63_

        return (this.popoEditorNodeForEvent(event) != null ? this.popoEditorNodeForEvent(event).editor : undefined)
    }).bind(this),popoEditorNodeForEvent:(function (event)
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
    }).bind(this),popoEditorNodeAtPos:(function (pos)
    {
        var node, _93_31_

        var list = _k_.list(this.popoEditors().reverse())
        for (var _e_ = 0; _e_ < list.length; _e_++)
        {
            node = list[_e_]
            if ((node.rect != null ? node.rect.abs : undefined) && layout.holds(node,pos))
            {
                return node
            }
        }
    }).bind(this),popoEditorNodeWithFocus:(function ()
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
    }).bind(this),popoEditorWithFocus:(function ()
    {
        var node

        if (node = this.popoEditorNodeWithFocus())
        {
            return node.editor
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

        nodes = this.popoEditors().filter(function (node)
        {
            var _128_57_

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
        var _148_33_

        return ((_148_33_=node.text) != null ? _148_33_ : 'md')
    }).bind(this),attachEditors:(function (node = this.rectree)
    {
        var child, _156_35_

        if (!(node != null))
        {
            return
        }
        if (node.text)
        {
            this.attachEditorToNode(node)
        }
        var list = ((_156_35_=node.children) != null ? _156_35_ : [])
        for (var _10_ = 0; _10_ < list.length; _10_++)
        {
            child = list[_10_]
            this.attachEditors(child)
        }
        return node
    }).bind(this),attachEditorToNode:(function (node)
    {
        var ed, scale, st, _163_26_, _170_21_, _176_40_

        if (!(node.editor != null))
        {
            this.nodeCount++
            ed = new editor(this.cells.screen,`node_${this.nodeCount}`,['focusCursor','wrap'])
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
                st.loadLines(((_176_40_=node.lines) != null ? _176_40_ : ['']))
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
        scale = layout.scaleOf(node)
        if (st.nodeScale !== scale)
        {
            st.nodeScale = scale
            st.rowCache = null
        }
        return node.editor
    }).bind(this)}
};

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9hY3QvcG9wby5rb2RlIl0sIm1hcHBpbmdzIjoiOztPQUFhLFVBQUE7SUFBTztJQUFLOztPQUNMLFdBQWI7T0FBa0IsVUFBbEI7T0FBc0IsYUFBdEI7O09BQ2EsWUFBVjs7T0FDVSxhQUFBOzs7O1lBTWhCLHNCQUFZLEdBQUUsR0FBRSxHQUFFOzs7O2NBRUwsS0FBQzs7Ozs0QkFFRSxLQUFDOzs7WUFBVDtZQUNBLFFBQU8sS0FBSyxlQUFMLEtBQUssS0FBTTtrQkFDWDs7Z0JBQ0gsS0FBSyxPQUFPLE9BQU8sRUFBRSxFQUFFLEVBQUU7Z0JBQ3pCOztZQUNKLEtBQUssS0FBSyxJQUFJLEtBQUMsRUFBRSxLQUFLO1lBQ3RCLEtBQUssS0FBSyxJQUFJLEtBQUMsRUFBRSxLQUFLO1lBQ3RCLGFBQVMsVUFBTSxLQUFLLEVBQUUsS0FBQyxNQUFNLE9BQUs7WUFDbEMsYUFBUyxVQUFNLEtBQUssRUFBRSxLQUFDLE1BQU0sT0FBSztnQkFDL0IsS0FBSyxLQUFLLEtBQUs7O2dCQUFJLEtBQUssS0FBSzs7WUFDaEMsS0FBSyxPQUFPLE9BQU8sS0FBQyxNQUFNLElBQUUsR0FBRyxLQUFDLE1BQU0sSUFBRSxHQUFHLEdBQUc7O2tCQUV0RCxvQkFBVSxJQUFHLElBQUcsT0FBSyxLQUFDOzs7O2NBRVQ7Ozs7dUJBRWEsS0FBSzs7WUFBM0IsS0FBSyxLQUFLOzt1QkFDWSxLQUFLOztZQUEzQixLQUFLLEtBQUs7O1lBRVAsS0FBSyxLQUFLOztnQkFDTixHQUFHLE1BQU0sT0FBTyxLQUFNLEdBQUcsTUFBTSxPQUFPOztnQkFDckMsR0FBRyxTQUFTLEtBQVE7Z0JBQ3BCLEdBQUcsU0FBUyxRQUFRO2dCQUNwQixHQUFHLFdBQVMsY0FBTSxNQUFNLE9BQU8sTUFBTTtnQkFDckMsR0FBRyxNQUFNLGFBQWEsRUFBRSxFQUFFLEdBQUc7Z0JBQzdCLEdBQUc7Ozs2QkFFRSxLQUFLOzs7WUFBZDtZQUNBLEtBQUMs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
//# sourceURL=../../../../kode/ked/edit/act/popo.kode
