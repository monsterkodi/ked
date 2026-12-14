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
        var child, ed, _47_35_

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
        var list = ((_47_35_=node.children) != null ? _47_35_ : [])
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            child = list[_b_]
            this.popoDraw(bg,fg,child)
        }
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
        else if (!(this.cellRectId != null) || !(_k_.eql(color, this.cellRectFg)))
        {
            this.cells.hide_cell_rect(this.cellRectId)
            this.cellRectFg = color
            return this.cellRectId = this.cells.draw_cell_rect(this.cells.cellRect,color)
        }
    }).bind(this),popoEditors:(function (node = this.rectree, out = [])
    {
        var child, _132_35_

        if (!(node != null))
        {
            return out
        }
        if ((node.editor != null))
        {
            out.push(node)
        }
        var list = ((_132_35_=node.children) != null ? _132_35_ : [])
        for (var _d_ = 0; _d_ < list.length; _d_++)
        {
            child = list[_d_]
            this.popoEditors(child,out)
        }
        return out
    }).bind(this),popoEditorForEvent:(function (event)
    {
        var _136_63_

        return ((_136_63_=this.popoEditorNodeForEvent(event)) != null ? _136_63_.editor : undefined)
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
        var _201_33_

        return ((_201_33_=node.text) != null ? _201_33_ : 'md')
    }).bind(this),attachEditors:(function (node = this.rectree)
    {
        var child, _209_35_

        if (!(node != null))
        {
            return
        }
        if (nodeinfo.nodePaints(node) === 'editor')
        {
            this.attachEditorToNode(node)
        }
        var list = ((_209_35_=node.children) != null ? _209_35_ : [])
        for (var _11_ = 0; _11_ < list.length; _11_++)
        {
            child = list[_11_]
            this.attachEditors(child)
        }
        return node
    }).bind(this),attachEditorToNode:(function (node)
    {
        var ed, scale, st, _230_40_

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
                st.loadLines(((_230_40_=node.lines) != null ? _230_40_ : ['']))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9hY3QvcG9wby5rb2RlIl0sIm1hcHBpbmdzIjoiOztPQUFhLFVBQUE7SUFBTztJQUFLOztPQUNMLFdBQWI7T0FBa0IsVUFBbEI7T0FBc0IsYUFBdEI7T0FBNkIsZUFBN0I7O09BQ2EsWUFBVjs7T0FDVSxhQUFUOztPQUNlLGNBQVg7O09BQ0ssYUFBQTs7OztZQU1oQixzQkFBWSxHQUFFLEdBQUUsR0FBRTs7OztjQUVMLEtBQUM7Ozs7NEJBRUUsS0FBQzs7O1lBQVQ7WUFDQSxRQUFPLEtBQUssZUFBTCxLQUFLLEtBQU07a0JBQ1g7O2dCQUNILEtBQUssT0FBTyxPQUFPLEVBQUUsRUFBRSxFQUFFO2dCQUN6Qjs7WUFDSixLQUFLLEtBQUssSUFBSSxLQUFDLEVBQUUsS0FBSztZQUN0QixLQUFLLEtBQUssSUFBSSxLQUFDLEVBQUUsS0FBSztZQUN0QixhQUFTLFVBQU0sS0FBSyxFQUFFLEtBQUMsTUFBTSxPQUFLO1lBQ2xDLGFBQVMsVUFBTSxLQUFLLEVBQUUsS0FBQyxNQUFNLE9BQUs7Z0JBQy9CLEtBQUssS0FBSyxLQUFLOztnQkFBSSxLQUFLLEtBQUs7O1lBQ2hDLEtBQUssT0FBTyxPQUFPLEtBQUMsTUFBTSxJQUFFLEdBQUcsS0FBQyxNQUFNLElBQUUsR0FBRyxHQUFHOztrQkFFdEQsb0JBQVUsSUFBRyxJQUFHLE9BQUssS0FBQzs7OztjQUVUOzs7O1lBRVksU0FBUSxLQUFDOztZQUE5QixLQUFDLFdBQVc7O3VCQUVVLEtBQUs7O1lBQTNCLEtBQUssS0FBSzs7dUJBQ1ksS0FBSzs7WUFBM0IsS0FBSyxLQUFLOztZQUVjLFNBQVMsV0FBVyxVQUFTOztZQUFyRCxLQUFDLFNBQVMsS0FBSyxHQUFHOztZQUVmLEtBQUssS0FBSzs7Z0JBQ04sR0FBRyxNQUFNLE9BQU8sS0FBTSxHQUFHLE1BQU0sT0FBTzs7Z0JBQ3JDLEdBQUcsU0FBUyxLQUFRO2dCQUNwQixHQUFHLFNBQVMsUUFBUTtnQkFDcEIsR0FBRyxXQUFTLGNBQU0sTUFBTSxPQUFPLE1BQU07Z0JBQ3JDLEdBQUcsTUFBTSxhQUFhLEVBQUUsRUFBRSxHQUFHO2dCQUM3QixHQUFHOzs7NkJBRUUsS0FBSzs7O1lBQWQ7WUFDQSxLQUFDLFNBQVMsR0FBRyxHQUFHOztrQkFFeEIsb0JBQVUsTUFBSyxJQUFHOzs7O1FBRWQsUUFBTyxLQUFLLGVBQUwsS0FBSyxLQUFNO2NBQ1Q7Ozs7UUFFVCxRQUFRLFNBQVMsWUFBWTtRQUM3QixLQUFRLEtBQUssSUFBSSxLQUFDLEVBQUUsS0FBSztRQUN6QixLQUFRLEtBQUssSUFBSSxLQUFDLEVBQUUsS0FBSztRQUN6QiwwQkFBa0IsS0FBSyxJQUFFLG1CQUFjLEtBQUMsTUFBTSxPQUFLLE1BQUk7WUFFbEQsS0FBSyxLQUFLLEtBQUssS0FBSyxPQUFPLEtBQUssS0FBRyxRQUFRLEtBQUMsTUFBTTs7OztRQUV2RCxLQUFDLFdBQVc7UUFDWixLQUFDO1FBRUQsa0JBQWUsS0FBSyxRQUFNLEtBQUMsZ0JBQWM7UUFDekMsU0FBUyxRQUFRLFFBQVE7UUFDekIsS0FBUyxNQUFNLE9BQU87UUFDdEIsT0FBUyxLQUFLLGtCQUFMLEtBQUssUUFBUyxlQUFNOzttQkFBTSxFQUFFLE9BQU0sS0FBSzs7NEJBRWxDLFFBQVEsTUFBTSxTQUFTLFVBQVUsTUFBTSxLQUFLLEtBQUs7YUFBdEQ7O1lBQUw7WUFDQSxJQUFJLEtBQUssSUFBRTtpQkFDQyxtQkFBYyxJQUFJLE1BQU0sS0FBSyxJQUFFLElBQUUsU0FBVCxLQUFLLElBQUUsSUFBRSxRQUFRLElBQUk7O2dCQUF6RDs7Z0JBQ0csUUFBUTs7Z0JBQ1AsS0FBQyxNQUFNLFdBQVcsRUFBRSxHQUFHLEtBQUssS0FBSyxLQUFLLEdBQUcsR0FBRzs7OztnQkFFNUMsS0FBQyxNQUFNLElBQUksRUFBRSxHQUFHLEtBQUssS0FBSyxLQUFLLEdBQUc7OztrQkFFOUM7O3VCQUFvQixFQUFFLE9BQU8sSUFBSSxzQkFBc0I7a0JBRXZEOzthQUVTLEtBQUM7Ozs7UUFFTixLQUFDLFlBQVksWUFBWSxLQUFDLGFBQWEsT0FBSyxLQUFDO3VCQUM3QyxLQUFDLFVBQVUsdUJBQVgsS0FBQyxVQUFVO2tCQUVmOzthQUVXLEtBQUM7O1lBQ0osY0FBYyxLQUFDO1lBQ2YsS0FBQyxZQUFZOzs7UUFHakIsS0FBQyxXQUFXO2VBQ1osS0FBSyxLQUFLO2tCQUVkLDRCQUFrQjs7OztRQUVkLE9BQU8sS0FBQyxNQUFNO2dCQUNkLGlCQUFVLEtBQUssSUFBSSxLQUFNLEtBQUssSUFBSSxNQUFVO2tCQUVoRCx1QkFBYSxNQUFLLE9BQU07Ozs7YUFFakIsa0JBQVUsS0FBQywrQkFBZ0IsTUFBUyxLQUFDLE1BQU07O21CQUN4QyxLQUFDLGFBQWEsTUFBTTs7UUFFMUIsTUFBTSxLQUFDO2VBQ0EsS0FBQzthQUVMOztZQUNDLEtBQUMsTUFBTSxXQUFXO1lBQ2xCLEtBQUMsYUFBYSxNQUFNO21CQUNwQixLQUFDLE1BQU0sZUFBZTs7OztZQUV0QixLQUFDLE1BQU0sY0FBYzttQkFDckIsS0FBQyxhQUFhLE1BQU07O2tCQUU1Qix3QkFBYyxPQUFNOzthQUVULEtBQUMsaUJBQWlCOztZQUNyQixLQUFDLE1BQU0sZUFBZSxLQUFDOzBCQUNoQixLQUFDOzttQkFDQSxLQUFDLGlDQUFvQixPQUFVLEtBQUM7O1lBQ3hDLEtBQUMsTUFBTSxlQUFlLEtBQUM7WUFDdkIsS0FBQyxhQUFhO21CQUNkLEtBQUMsYUFBYSxLQUFDLE1BQU0sZUFBZSxLQUFDLE1BQU0sU0FBUzs7a0JBRTVELHVCQUFhLE9BQUssS0FBQyxTQUFROzs7O2NBRVY7O21CQUFYOzthQUNlLEtBQUs7O1lBQXRCLElBQUksS0FBSzs7OEJBQ0ksS0FBSzs7O1lBQWQ7WUFDQSxLQUFDLFlBQVksTUFBTTs7ZUFDdkI7a0JBRUosOEJBQW9COzs7OzBCQUFTLEtBQUMsdUJBQXVCLDJCQUFRO2tCQUU3RCxrQ0FBd0I7Ozs7NEJBRVIsS0FBQyxjQUFjOzs7WUFBdkI7Z0JBQ1UsS0FBSyxPQUFPLE1BQU0sY0FBYzs7dUJBQXhDOzs7a0JBRVYsK0JBQXFCOzs7OzRCQUVMLEtBQUMsY0FBYzs7O1lBQXZCO2lCQUNVLEtBQUssZUFBTCxLQUFLLEtBQU0sb0JBQVEsT0FBTyxNQUFNLEtBQUs7O3VCQUE3Qzs7O2tCQUVWOzs7OzRCQUVnQixLQUFDOzs7WUFBVDtnQkFDVSxLQUFLLE9BQU87O3VCQUFwQjs7O2tCQUVWOzs7O1lBRU8sT0FBTyxLQUFDOzttQkFDTCxLQUFLOztrQkFFZiwrQkFBcUIsTUFBSzs7OztRQUV0QixPQUFRLEtBQUssS0FBSztRQUNsQixLQUFRLEtBQUssT0FBTztVQUNuQixFQUFFLEtBQUssR0FBRyxXQUFXLElBQUksS0FBRyxLQUFLLEVBQUUsSUFBSSxLQUFHLEtBQUs7UUFDaEQsY0FBYyxFQUFFLEdBQUcsRUFBRSxNQUFNLFNBQU8sRUFBRTswQkFDN0IsRUFBRSxHQUFHLEVBQUUsTUFBTSxHQUFHLE9BQU8sR0FBRztrQkFFckMsK0JBQXFCLE1BQUs7Ozs7UUFFdEIsT0FBVyxLQUFLLEtBQUs7VUFDcEIsR0FBRyxPQUFPLEtBQUssT0FBTyxRQUFRLElBQUksR0FBRyxJQUFJO1FBQzFDLFFBQVcsS0FBSyxPQUFPLE1BQU0sVUFBVSxJQUFJO2dCQUMxQyxLQUFLLElBQUUsR0FBRyxLQUFLLElBQUUsTUFBSSxRQUFNO2tCQUVoQyxtQkFBUzs7WUFFRixPQUFPLFFBQVEsS0FBRTs7WUFDaEIsS0FBQzs7ZUFDTDtrQkFFSixtQkFBUzs7OztRQUVMLFFBQVEsS0FBQyxjQUFjLGlCQUFROztvQkFBUyxLQUFLLGVBQUwsS0FBSyxLQUFNOztZQUVoRCxPQUFPLE9BQU8sUUFBUSxNQUFNLEtBQUMsYUFBYTs7WUFDekMsT0FBTyxLQUFLLEtBQUs7WUFDakIsS0FBQyxjQUFjLEtBQUssRUFBRSxLQUFLOztlQUMvQjtrQkFFSjs7OztZQUVPLE9BQU8sS0FBQyxvQkFBb0IsS0FBQzs7WUFDNUIsS0FBSyxPQUFPLE1BQU0sWUFBWSxLQUFDLG9CQUFvQixLQUFLLEtBQUM7WUFDekQsS0FBSyxPQUFPO1lBQ1osS0FBSyxLQUFLLGNBQWM7O2VBQzVCO2tCQUVKOzs7O1lBRU8sT0FBTyxLQUFDOzttQkFDUCxLQUFDLGNBQWMsS0FBQyxvQkFBb0IsS0FBSyxLQUFLLE9BQU8sTUFBTTs7a0JBRW5FLHFCQUFXOzs7OzBCQUFRLEtBQUssMkJBQU87a0JBRS9CLHlCQUFlLE9BQUssS0FBQzs7OztjQUVSOzs7O1lBQ04sU0FBUyxXQUFXLFVBQVM7O1lBQzVCLEtBQUMsbUJBQW1COzs4QkFFWCxLQUFLOzs7WUFBZDtZQUNBLEtBQUMsY0FBYzs7ZUFFbkI7a0JBRUosOEJBQW9COzs7O2NBRVQsS0FBSzs7WUFDUixLQUFDO1lBQ0QsU0FBUyxPQUFPLEtBQUMsTUFBTSxlQUFlLEtBQUMsYUFBYSxjQUFjLE9BQU87WUFDekUsR0FBRyxZQUFZO1lBQ2YsS0FBSyxHQUFHO1lBQ1IsR0FBRyxVQUFVO1lBQ2IsR0FBRyxPQUFPLE9BQU8sS0FBQyxVQUFVO2lCQUV6QixLQUFLOztnQkFDSixHQUFHLElBQUksS0FBSztnQkFDWixHQUFHLFFBQVEsS0FBSyxFQUFFLE1BQU07Z0JBQ3hCLEdBQUcsT0FBTyxTQUFTLEtBQUssRUFBRTtnQkFDMUIsR0FBRzs7OztnQkFFSCxHQUFHLHFCQUFVLEtBQUssNkJBQVM7O21CQUV4QixLQUFLO21CQUNMLEtBQUs7WUFFWixLQUFLLFNBQVM7WUFFZCxHQUFHLEdBQUc7O3VCQUFtQixLQUFDLFFBQVE7OztRQUV0QyxLQUFLLEtBQUssT0FBTztZQUNkLEdBQUcsT0FBTyxRQUFPLEtBQUMsVUFBVTs7WUFDM0IsR0FBRyxPQUFPLE9BQU8sS0FBQyxVQUFVO1lBQzVCLEdBQUcsT0FBTyxTQUFTLEdBQUcsRUFBRTs7UUFFNUIsUUFBUSxTQUFTLFlBQVk7WUFDMUIsR0FBRyxjQUFhOztZQUNmLEdBQUcsWUFBWTtZQUNmLEdBQUcsV0FBWTs7ZUFFbkIsS0FBSyJ9
