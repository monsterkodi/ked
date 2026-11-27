var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function () { var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function () { var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import belt from "../tool/belt.js"
import sue from "../tool/sue.js"
import layout from "../tool/layout.js"

import color from "../../theme/color.js"

import editor from "../editor.js"

export default {
    popoEditors:function (node = this.rectree, out = [])
    {
        var child, _11_36_, _12_35_
    
        if (!(node != null))
        {
            return out
        }
        if ((node.editor != null))
        {
            out.push(node)
        }
        var list = ((_12_35_=node.children) != null ? _12_35_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            child = list[_a_]
            this.popoEditors(child,out)
        }
        return out
    },
    popoLayout:function (x, y, w, h)
    {
        var ch, cw, cx, cy, node, rect, _18_25_, _21_28_
    
        if (!(this.rectree != null))
        {
            return
        }
        var list = _k_.list(this.popoEditors())
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            node = list[_b_]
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
        var child, ed, _46_35_
    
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
        var list = ((_46_35_=node.children) != null ? _46_35_ : [])
        for (var _c_ = 0; _c_ < list.length; _c_++)
        {
            child = list[_c_]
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
        var _66_31_
    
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
    popoEditorAt:function (event)
    {
        var _71_45_
    
        return (this.popoNodeAt(event) != null ? this.popoNodeAt(event).editor : undefined)
    },
    popoNodeAt:function (event)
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
    popoEditorNodeWithFocus:function ()
    {
        var node
    
        var list = _k_.list(this.popoEditors())
        for (var _e_ = 0; _e_ < list.length; _e_++)
        {
            node = list[_e_]
            if (node.editor.hasFocus())
            {
                return node
            }
        }
    },
    extOfNode:function (node)
    {
        var _83_33_
    
        return ((_83_33_=node.text) != null ? _83_33_ : 'md')
    },
    attachEditors:function (node = this.rectree)
    {
        var child, _91_35_
    
        if (!(node != null))
        {
            return
        }
        if (node.text)
        {
            this.attachEditorToNode(node)
        }
        var list = ((_91_35_=node.children) != null ? _91_35_ : [])
        for (var _f_ = 0; _f_ < list.length; _f_++)
        {
            child = list[_f_]
            this.attachEditors(child)
        }
        return node
    },
    attachEditorToNode:function (node)
    {
        var ed, scale, st, _105_21_, _111_40_, _98_26_
    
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
                st.loadLines(((_111_40_=node.lines) != null ? _111_40_ : ['']))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9hY3QvcG9wby5rb2RlIl0sIm1hcHBpbmdzIjoiOztPQUFhLFVBQUE7SUFBTzs7T0FDQSxXQUFiO09BQWtCLFVBQWxCO09BQXNCLGFBQXRCOztPQUNhLFlBQVY7O09BQ1UsYUFBQTs7O0lBSWhCLHNCQUFhLE9BQUssS0FBQyxTQUFROzs7O2NBRVY7O21CQUFYOzthQUNlLEtBQUs7O1lBQXRCLElBQUksS0FBSzs7NkJBQ0ksS0FBSzs7O1lBQWQ7WUFDQSxLQUFDLFlBQVksTUFBTTs7ZUFDdkI7O0lBRUoscUJBQVksR0FBRSxHQUFFLEdBQUU7Ozs7Y0FFTCxLQUFDOzs7OzRCQUVFLEtBQUM7OztZQUFUO1lBQ0EsUUFBTyxLQUFLLGVBQUwsS0FBSyxLQUFNO2tCQUNYOztnQkFDSCxLQUFLLE9BQU8sT0FBTyxFQUFFLEVBQUUsRUFBRTtnQkFDekI7O1lBQ0osS0FBSyxLQUFLLElBQUksS0FBQyxFQUFFLEtBQUs7WUFDdEIsS0FBSyxLQUFLLElBQUksS0FBQyxFQUFFLEtBQUs7WUFDdEIsYUFBUyxVQUFNLEtBQUssRUFBRSxLQUFDLE1BQU0sT0FBSztZQUNsQyxhQUFTLFVBQU0sS0FBSyxFQUFFLEtBQUMsTUFBTSxPQUFLO2dCQUMvQixLQUFLLEtBQUssS0FBSzs7Z0JBQUksS0FBSyxLQUFLOztZQUNoQyxLQUFLLE9BQU8sT0FBTyxLQUFDLE1BQU0sSUFBRSxHQUFHLEtBQUMsTUFBTSxJQUFFLEdBQUcsR0FBRzs7O0lBRXRELG1CQUFVLElBQUcsSUFBRyxPQUFLLEtBQUM7Ozs7Y0FFVDs7Ozt1QkFFYSxLQUFLOztZQUEzQixLQUFLLEtBQUs7O3VCQUNZLEtBQUs7O1lBQTNCLEtBQUssS0FBSzs7WUFFUCxLQUFLLEtBQUs7O2dCQUNOLEdBQUcsTUFBTSxPQUFPLEtBQU0sR0FBRyxNQUFNLE9BQU87O2dCQUNyQyxHQUFHLFNBQVMsS0FBUTtnQkFDcEIsR0FBRyxTQUFTLFFBQVE7Z0JBQ3BCLEdBQUcsV0FBUyxjQUFNLE1BQU0sT0FBTyxNQUFNO2dCQUNyQyxHQUFHOzs7NkJBRUUsS0FBSzs7O1lBQWQ7WUFDQSxLQUFDLFNBQVMsR0FBRyxHQUFHOzs7SUFFeEIsMkJBQWtCOzs7O1FBRWQsT0FBTyxLQUFDLE1BQU07Z0JBQ2QsaUJBQVUsS0FBSyxJQUFJLEtBQU0sS0FBSyxJQUFJLE1BQVU7O0lBRWhELHNCQUFhLE1BQUssT0FBTTs7UUFFcEIsS0FBQyxNQUFNLGNBQWMsS0FBQztlQUNmLEtBQUM7YUFDa0I7O1lBQTFCLEtBQUMsTUFBTSxXQUFXOztlQUNsQixLQUFDLGFBQWEsTUFBTTs7SUFFeEIsdUJBQWMsT0FBTTs7OzthQUVULEtBQUMsaUJBQWlCOztZQUNyQixLQUFDLE1BQU0sZUFBZSxLQUFDOzBCQUNoQixLQUFDOzttQkFDQSxLQUFDLGlDQUFvQixPQUFVLEtBQUM7O1lBQ3hDLEtBQUMsTUFBTSxlQUFlLEtBQUM7WUFDdkIsS0FBQyxhQUFhO21CQUNkLEtBQUMsYUFBYSxLQUFDLE1BQU0sZUFBZSxLQUFDLE1BQU0sU0FBUzs7O0lBRTVELHVCQUFjOzs7O2dCQUFTLEtBQUMsV0FBVyxpQkFBWixLQUFDLFdBQVcsT0FBUTs7SUFFM0MscUJBQVk7Ozs7NEJBRUksS0FBQyxjQUFjOzs7WUFBdkI7Z0JBQ1UsS0FBSyxPQUFPLE1BQU0sY0FBYzs7dUJBQXhDOzs7O0lBRVY7Ozs7NEJBRWdCLEtBQUM7OztZQUFUO2dCQUNVLEtBQUssT0FBTzs7dUJBQXBCOzs7O0lBRVYsb0JBQVc7Ozs7eUJBQVEsS0FBSywwQkFBTzs7SUFFL0Isd0JBQWUsT0FBSyxLQUFDOzs7O2NBRVI7Ozs7WUFDTixLQUFLOztZQUNKLEtBQUMsbUJBQW1COzs2QkFFWCxLQUFLOzs7WUFBZDtZQUNBLEtBQUMsY0FBYzs7ZUFFbkI7O0lBRUosNkJBQW9COzs7O2NBRVQsS0FBSzs7WUFDUixLQUFDO1lBQ0QsU0FBUyxPQUFPLEtBQUMsTUFBTSxlQUFlLEtBQUMsYUFBYTtZQUNwRCxLQUFLLEdBQUc7WUFDUixHQUFHLFVBQVU7WUFDYixHQUFHLE9BQU8sT0FBTyxLQUFDLFVBQVU7aUJBRXpCLEtBQUs7O2dCQUNKLEdBQUcsSUFBSSxLQUFLO2dCQUNaLEdBQUcsUUFBUSxLQUFLLEVBQUUsTUFBTTtnQkFDeEIsR0FBRyxPQUFPLFNBQVMsS0FBSyxFQUFFO2dCQUMxQixHQUFHOzs7O2dCQUVILEdBQUcscUJBQVUsS0FBSyw2QkFBUzs7bUJBRXhCLEtBQUs7bUJBQ0wsS0FBSztZQUVaLEtBQUssU0FBUzs7UUFFbEIsS0FBSyxLQUFLLE9BQU87WUFDZCxHQUFHLE9BQU8sUUFBTyxLQUFDLFVBQVU7O1lBQzNCLEdBQUcsT0FBTyxPQUFPLEtBQUMsVUFBVTtZQUM1QixHQUFHLE9BQU8sU0FBUyxHQUFHLEVBQUU7O1FBRTVCLFFBQVEsT0FBTyxRQUFRO1lBQ3BCLEdBQUcsY0FBYTs7WUFDZixHQUFHLFlBQVk7WUFDZixHQUFHLFdBQVk7O2VBRW5CLEtBQUsifQ==
//# sourceURL=../../../../kode/ked/edit/act/popo.kode
