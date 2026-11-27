var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function () { var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function () { var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}}

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import belt from "../tool/belt.js"
import sue from "../tool/sue.js"
import layout from "../tool/layout.js"

import editor from "../editor.js"

export default {
    popoEditors:function (node = this.rectree, out = [])
    {
        var child, _10_36_, _11_35_
    
        if (!(node != null))
        {
            return out
        }
        if ((node.editor != null))
        {
            out.push(node)
        }
        var list = ((_11_35_=node.children) != null ? _11_35_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            child = list[_a_]
            this.popoEditors(child,out)
        }
        return out
    },
    popoLayout:function (x, y, w, h)
    {
        var ch, cw, cx, cy, node, rect, _17_25_, _20_28_
    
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
    popoDraw:function (bg, node = this.rectree)
    {
        var child, ed, _43_35_
    
        if (!(node != null))
        {
            return
        }
        if (!_k_.empty(node.bg))
        {
            bg = node.bg
        }
        if (ed = node.editor)
        {
            if (ed.cells.cols > 0 && ed.cells.rows > 0)
            {
                ed.setColor('bg',bg)
                ed.setColor('empty',bg)
                ed.draw()
            }
        }
        var list = ((_43_35_=node.children) != null ? _43_35_ : [])
        for (var _c_ = 0; _c_ < list.length; _c_++)
        {
            child = list[_c_]
            this.popoDraw(bg,child)
        }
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
    popoEditorAt:function (event)
    {
        var _51_45_
    
        return (this.popoNodeAt(event) != null ? this.popoNodeAt(event).editor : undefined)
    },
    extOfNode:function (node)
    {
        var _53_33_
    
        return ((_53_33_=node.text) != null ? _53_33_ : 'md')
    },
    attachEditors:function (node = this.rectree)
    {
        var child, _61_35_
    
        if (!(node != null))
        {
            return
        }
        if (node.text)
        {
            this.attachEditorToNode(node)
        }
        var list = ((_61_35_=node.children) != null ? _61_35_ : [])
        for (var _e_ = 0; _e_ < list.length; _e_++)
        {
            child = list[_e_]
            this.attachEditors(child)
        }
        return node
    },
    attachEditorToNode:function (node)
    {
        var ed, st, _68_26_, _75_21_, _81_40_
    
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
                st.loadLines(((_81_40_=node.lines) != null ? _81_40_ : ['']))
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
        return node.editor
    }
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9hY3QvcG9wby5rb2RlIl0sIm1hcHBpbmdzIjoiOztPQUFhLFVBQUE7SUFBTzs7T0FDQSxXQUFiO09BQWtCLFVBQWxCO09BQXNCLGFBQXRCOztPQUNhLGFBQUE7OztJQUloQixzQkFBYSxPQUFLLEtBQUMsU0FBUTs7OztjQUVWOzttQkFBWDs7YUFDZSxLQUFLOztZQUF0QixJQUFJLEtBQUs7OzZCQUNJLEtBQUs7OztZQUFkO1lBQ0EsS0FBQyxZQUFZLE1BQU07O2VBQ3ZCOztJQUVKLHFCQUFZLEdBQUUsR0FBRSxHQUFFOzs7O2NBRUwsS0FBQzs7Ozs0QkFFRSxLQUFDOzs7WUFBVDtZQUNBLFFBQU8sS0FBSyxlQUFMLEtBQUssS0FBTTtrQkFDWDs7Z0JBQ0gsS0FBSyxPQUFPLE9BQU8sRUFBRSxFQUFFLEVBQUU7Z0JBQ3pCOztZQUNKLEtBQUssS0FBSyxJQUFJLEtBQUMsRUFBRSxLQUFLO1lBQ3RCLEtBQUssS0FBSyxJQUFJLEtBQUMsRUFBRSxLQUFLO1lBQ3RCLGFBQVMsVUFBTSxLQUFLLEVBQUUsS0FBQyxNQUFNLE9BQUs7WUFDbEMsYUFBUyxVQUFNLEtBQUssRUFBRSxLQUFDLE1BQU0sT0FBSztnQkFDL0IsS0FBSyxLQUFLLEtBQUs7O2dCQUFJLEtBQUssS0FBSzs7WUFDaEMsS0FBSyxPQUFPLE9BQU8sS0FBQyxNQUFNLElBQUUsR0FBRyxLQUFDLE1BQU0sSUFBRSxHQUFHLEdBQUc7OztJQUV0RCxtQkFBVSxJQUFHLE9BQUssS0FBQzs7OztjQUVOOzs7O3VCQUVhLEtBQUs7O1lBQTNCLEtBQUssS0FBSzs7WUFFUCxLQUFLLEtBQUs7O2dCQUNOLEdBQUcsTUFBTSxPQUFPLEtBQU0sR0FBRyxNQUFNLE9BQU87O2dCQUNyQyxHQUFHLFNBQVMsS0FBUTtnQkFDcEIsR0FBRyxTQUFTLFFBQVE7Z0JBQ3BCLEdBQUc7Ozs2QkFFRSxLQUFLOzs7WUFBZDtZQUNBLEtBQUMsU0FBUyxHQUFHOzs7SUFFckIscUJBQVk7Ozs7NEJBRUksS0FBQyxjQUFjOzs7WUFBdkI7Z0JBQ1UsS0FBSyxPQUFPLE1BQU0sY0FBYzs7dUJBQXhDOzs7O0lBRVYsdUJBQWM7Ozs7Z0JBQVMsS0FBQyxXQUFXLGlCQUFaLEtBQUMsV0FBVyxPQUFROztJQUUzQyxvQkFBVzs7Ozt5QkFBUSxLQUFLLDBCQUFPOztJQUUvQix3QkFBZSxPQUFLLEtBQUM7Ozs7Y0FFUjs7OztZQUNOLEtBQUs7O1lBQ0osS0FBQyxtQkFBbUI7OzZCQUVYLEtBQUs7OztZQUFkO1lBQ0EsS0FBQyxjQUFjOztlQUVuQjs7SUFFSiw2QkFBb0I7Ozs7Y0FFVCxLQUFLOztZQUNSLEtBQUM7WUFDRCxTQUFTLE9BQU8sS0FBQyxNQUFNLGVBQWUsS0FBQyxhQUFhO1lBQ3BELEtBQUssR0FBRztZQUNSLEdBQUcsVUFBVTtZQUNiLEdBQUcsT0FBTyxPQUFPLEtBQUMsVUFBVTtpQkFFekIsS0FBSzs7Z0JBQ0osR0FBRyxJQUFJLEtBQUs7Z0JBQ1osR0FBRyxRQUFRLEtBQUssRUFBRSxNQUFNO2dCQUN4QixHQUFHLE9BQU8sU0FBUyxLQUFLLEVBQUU7Z0JBQzFCLEdBQUc7Ozs7Z0JBRUgsR0FBRyxvQkFBVSxLQUFLLDRCQUFTOzttQkFFeEIsS0FBSzttQkFDTCxLQUFLO1lBRVosS0FBSyxTQUFTOztRQUVsQixLQUFLLEtBQUssT0FBTztZQUNkLEdBQUcsT0FBTyxRQUFPLEtBQUMsVUFBVTs7WUFDM0IsR0FBRyxPQUFPLE9BQU8sS0FBQyxVQUFVO1lBQzVCLEdBQUcsT0FBTyxTQUFTLEdBQUcsRUFBRTs7ZUFFNUIsS0FBSyJ9
//# sourceURL=../../../../kode/ked/edit/act/popo.kode
