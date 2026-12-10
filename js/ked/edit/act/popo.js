var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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
        var ch, cw, cx, cy, node, rect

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
        else if (!(this.cellRectId != null) || !(_k_.eql(color, this.cellRectFg)))
        {
            this.cells.hide_cell_rect(this.cellRectId)
            this.cellRectFg = color
            return this.cellRectId = this.cells.draw_cell_rect(this.cells.cellRect,color)
        }
    }).bind(this),popoEditors:(function (node = this.rectree, out = [])
    {
        var child, _79_35_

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

        return ((_83_63_=this.popoEditorNodeForEvent(event)) != null ? _83_63_.editor : undefined)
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
        var node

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
        var ed, scale, st, _177_40_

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
                st.loadLines(((_177_40_=node.lines) != null ? _177_40_ : ['']))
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
