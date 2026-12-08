var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var susan

import color from "../theme/color.js"

import sue from "./tool/sue.js"
import layout from "./tool/layout.js"

import loader from "../util/img/loader.js"

import view from "../view/base/view.js"


susan = (function ()
{
    susan["FG_COLOR"] = sue.FG_COLOR
    susan["BG_COLOR"] = sue.BG_COLOR
    susan["FG_BG_COLOR"] = sue.FG_BG_COLOR
    susan["STYLE"] = sue.STYLE
    susan["LINE_SCALE"] = sue.LINE_SCALE
    function susan (editor)
    {
        this.editor = editor
    
        this["drawArea"] = this["drawArea"].bind(this)
        this["draw"] = this["draw"].bind(this)
        this.state = this.editor.state
    }

    susan.prototype["draw"] = function ()
    {
        var area, areas, _23_30_, _23_56_

        areas = (((_23_30_=this.state.s.sue) != null ? _23_30_ : [])).concat(((_23_56_=this.state.s.sul) != null ? _23_56_ : []))
        if (_k_.empty(areas))
        {
            return
        }
        var list = _k_.list(areas)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
            this.drawArea(area)
        }
    }

    susan.prototype["drawArea"] = function (area)
    {
        var attr, bg, box, cells, code, cols, cr, cx, fg, gx, gxe, li, lines, pos, r, scale, style, ul, x, x0, x1, y

        lines = this.state.s.lines
        code = area.value[0]
        if (code === sue.IMAGE)
        {
            return this.drawImage(area)
        }
        box = sue.boxForAreaAndLines(area,lines)
        if (!(box != null))
        {
            return
        }
        y = box.y
        if (y < 0 || y >= lines.length)
        {
            return
        }
        fg = null
        bg = null
        attr = null
        ul = null
        if (code === sue.FG_COLOR)
        {
            fg = box.values[0]
        }
        else if (code === sue.BG_COLOR)
        {
            bg = box.values[0]
        }
        else if (code === sue.FG_BG_COLOR)
        {
            fg = box.values[0]
            bg = box.values[1]
        }
        else if (code === sue.STYLE)
        {
            ;[attr,ul] = sue.styleOfValues(box.values)
        }
        else
        {
            return
        }
        if ((fg != null))
        {
            fg = color.values(fg)
        }
        if ((bg != null))
        {
            bg = color.values(bg)
        }
        if ((ul != null))
        {
            ul = color.values(ul)
        }
        style = {y:y,fg:fg,bg:bg,attr:attr,ul:ul,seen:{}}
        cols = this.editor.cells.cols
        for (li = y; li < _k_.min(y + box.h,lines.length); li++)
        {
            if (!this.editor.lineFits(li))
            {
                continue
            }
            scale = this.state.lineScale(li)
            cells = this.state.lineCells(li)
            pos = this.editor.linePosCell(li)
            style.y = li
            gxe = _k_.min(box.x + box.w,cells.length - 1)
            if (gxe <= box.x)
            {
                continue
            }
            if (scale === 1 && this.state.lineRows(li) === 1)
            {
                ;[cx,cr] = pos(box.x)
                x0 = _k_.max(0,cx)
                x1 = _k_.min(cols,cx + cells[gxe] - cells[box.x])
                if (x1 <= x0 || !this.editor.rowFits(cr,1))
                {
                    continue
                }
                if (!this.editor.cells.hasBlockIn(x0,x1 - 1,cr))
                {
                    this.styleSpan(x0,x1,cr,style)
                    continue
                }
            }
            for (gx = box.x; gx < gxe; gx++)
            {
                ;[cx,cr] = pos(gx)
                if (!this.editor.rowFits(cr,scale))
                {
                    continue
                }
                for (r = cr; r < cr + scale; r++)
                {
                    for (x = _k_.max(0,cx); x < _k_.min(cols,cx + (cells[gx + 1] - cells[gx]) * scale); x++)
                    {
                        this.styleCell(x,r,style)
                    }
                }
            }
        }
    }

    susan.prototype["drawImage"] = function (area)
    {
        var box, cells, code, cols, cr, csz, cx, img, lines, node, ox, oy, path, rect, spec, t, x, y

        if ((view.currentPopup != null ? view.currentPopup.visible() : undefined))
        {
            return
        }
        if (ked.loadingFile)
        {
            return
        }
        ;[code,cols,lines,path,spec] = area.value
        y = area.y
        if (y < 0 || y >= this.state.s.lines.length)
        {
            return
        }
        if (!this.editor.lineFits(y))
        {
            return
        }
        cells = this.editor.cells
        t = cells.screen.t
        if (!(t.cellsz != null))
        {
            return
        }
        ;[cx,cr] = this.editor.linePosCell(y)(area.x)
        box = {x:cx,y:cr,w:cells.cols - cx,h:cells.rows - cr}
        spec = (spec != null ? spec : {})
        node = {x:spec.x,y:spec.y,w:spec.w,h:spec.h,r:spec.r,b:spec.b}
        layout.inBox(box,node)
        rect = node.rect.abs
        if (rect.w < 1 || rect.h < 1)
        {
            return
        }
        csz = t.cellsz
        img = loader.get(t,path,rect.w * csz[0],rect.h * csz[1])
        if (!(img != null))
        {
            return
        }
        cells.erase_scaled(rect.x,rect.y,rect.x + rect.w - 1,rect.y + rect.h - 1)
        ox = Math.floor((rect.w * csz[0] - img.w) / 2)
        oy = Math.floor((rect.h * csz[1] - img.h) / 2)
        x = rect.x + Math.floor(ox / csz[0])
        y = rect.y + Math.floor(oy / csz[1])
        return t.placeImg(img,cells.wx(x),cells.wy(y),(ox % csz[0]),(oy % csz[1]),img.w,img.h)
    }

    susan.prototype["styleSpan"] = function (x0, x1, r, style)
    {
        var attr, bg, c, fg, have, hul, ul, x

        ;({fg, bg, attr, ul} = style)
        c = this.editor.cells
        for (x = x0; x < x1; x++)
        {
            if ((bg != null))
            {
                c.set_bg(x,r,bg)
            }
            if ((fg != null))
            {
                c.set_fg(x,r,fg)
            }
            if ((attr != null) || (ul != null))
            {
                ;[have,hul] = c.get_attr(x,r)
                c.set_attr(x,r,(sue.addFlags(have,attr)),((ul != null ? ul : hul)))
            }
        }
    }

    susan.prototype["styleCell"] = function (x, r, style)
    {
        var attr, bg, block, fg, have, hul, key, seen, ul, y

        ;({y, fg, bg, attr, ul, seen} = style)
        block = this.editor.cells.blockAt(x,r)
        if ((block != null))
        {
            if (block[4] !== y)
            {
                return
            }
            key = `${block[0]},${block[1]}`
            if (seen[key])
            {
                return
            }
            seen[key] = true
            if ((bg != null))
            {
                this.editor.cells.bg_block(block,bg)
            }
            if ((fg != null))
            {
                this.editor.cells.set_fg(block[0],block[1],fg)
            }
            if ((attr != null) || (ul != null))
            {
                ;[have,hul] = this.editor.cells.get_attr(block[0],block[1])
                this.editor.cells.set_attr(block[0],block[1],(sue.addFlags(have,attr)),((ul != null ? ul : hul)))
            }
            return
        }
        if ((bg != null))
        {
            this.editor.cells.set_bg(x,r,bg)
        }
        if ((fg != null))
        {
            this.editor.cells.set_fg(x,r,fg)
        }
        if ((attr != null) || (ul != null))
        {
            ;[have,hul] = this.editor.cells.get_attr(x,r)
            return this.editor.cells.set_attr(x,r,(sue.addFlags(have,attr)),((ul != null ? ul : hul)))
        }
    }

    return susan
})()

export default susan;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3VzYW4uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL2VkaXQvc3VzYW4ua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFlLFlBQVI7O09BQ08sVUFBUjtPQUFZLGFBQVo7O09BQ1ksYUFBQTs7T0FDQyxXQUFQOzs7QUFFWCxTQUFEOztJQU9JLE9BQUMsYUFBYSxJQUFJO0lBQ2xCLE9BQUMsYUFBYSxJQUFJO0lBQ2xCLE9BQUMsZ0JBQWEsSUFBSTtJQUNsQixPQUFDLFVBQWEsSUFBSTtJQUNsQixPQUFDLGVBQWEsSUFBSTthQUVsQixPQUFJOztRQUFEOzs7O1FBQVcsS0FBQyxRQUFRLEtBQUMsT0FBTzs7O3FCQUUvQjs7OztRQUVJLG1CQUFTLEtBQUMsTUFBTSxFQUFFLDhCQUFVLGlCQUFPLEtBQUMsTUFBTSxFQUFFO3NCQUNqQzs7Ozs0QkFFZ0I7OztZQUFSO1lBQW5CLEtBQUMsU0FBUzs7OztxQkFFZCx1QkFBVTs7OztRQUVOLFFBQVEsS0FBQyxNQUFNLEVBQUU7UUFDakIsT0FBUSxLQUFLLE1BQU07WUFFRyxTQUFRLElBQUk7O21CQUFoQyxLQUFDLFVBQVU7O1FBRWIsTUFBTSxJQUFJLG1CQUFtQixLQUFLO2NBQ3pCOzs7O1FBRVQsSUFBSSxJQUFJO1lBQ0gsSUFBSSxLQUFLLEtBQUssTUFBTTs7OztRQUV6QixLQUFPO1FBQ1AsS0FBTztRQUNQLE9BQU87UUFDUCxLQUFPO1lBRUosU0FBUSxJQUFJOztZQUNYLEtBQUssSUFBSSxPQUFPOztpQkFDWixTQUFRLElBQUk7O1lBQ2hCLEtBQUssSUFBSSxPQUFPOztpQkFDWixTQUFRLElBQUk7O1lBQ2hCLEtBQUssSUFBSSxPQUFPO1lBQ2hCLEtBQUssSUFBSSxPQUFPOztpQkFDWixTQUFRLElBQUk7O2NBQ2YsS0FBSyxNQUFNLElBQUksY0FBYyxJQUFJOzs7Ozs7YUFJZDs7WUFBeEIsS0FBSyxNQUFNLE9BQU87O2FBQ007O1lBQXhCLEtBQUssTUFBTSxPQUFPOzthQUNNOztZQUF4QixLQUFLLE1BQU0sT0FBTzs7UUFFbEIsU0FBUSxFQUFFLEVBQUUsR0FBRyxHQUFHLEdBQUcsR0FBRyxLQUFLLEtBQUssR0FBRyxHQUFHO1FBRXhDLE9BQU8sS0FBQyxPQUFPLE1BQU07YUFFakIsS0FBTSxnQkFBUSxJQUFFLElBQUksRUFBRSxNQUFNOztpQkFFWixLQUFDLE9BQU8sU0FBUzs7Z0JBQWpDOztZQUVBLFFBQVEsS0FBQyxNQUFNLFVBQVU7WUFDekIsUUFBUSxLQUFDLE1BQU0sVUFBVTtZQUN6QixNQUFRLEtBQUMsT0FBTyxZQUFZO1lBQzVCLE1BQU0sSUFBSTtZQUVWLGNBQVUsSUFBSSxJQUFFLElBQUksRUFBRSxNQUFNLFNBQU87Z0JBQ3ZCLE9BQU8sSUFBSTs7Z0JBQXZCOztnQkFFRyxVQUFTLEtBQU0sS0FBQyxNQUFNLFNBQVMsUUFBTzs7a0JBQ3BDLEdBQUcsTUFBTSxJQUFJLElBQUk7Z0JBQ2xCLGFBQVMsRUFBRTtnQkFDWCxhQUFTLEtBQUssS0FBRyxNQUFNLE9BQUssTUFBTSxJQUFJO29CQUMxQixNQUFNLE9BQVUsS0FBQyxPQUFPLFFBQVEsR0FBRzs7b0JBQS9DOztxQkFDTyxLQUFDLE9BQU8sTUFBTSxXQUFXLEdBQUcsS0FBRyxFQUFFOztvQkFDcEMsS0FBQyxVQUFVLEdBQUcsR0FBRyxHQUFHO29CQUNwQjs7O2lCQUVKLEtBQU0sSUFBSSxRQUFJOztrQkFDYixHQUFHLE1BQU0sSUFBSTtxQkFDRSxLQUFDLE9BQU8sUUFBUSxHQUFHOztvQkFBbkM7O3FCQUNJLElBQUssUUFBSyxLQUFHOzt5QkFDVCxZQUFTLEVBQUUsaUJBQVUsS0FBSyxNQUFJLE1BQU0sS0FBRyxLQUFHLE1BQU0sT0FBSzs7d0JBQ3JELEtBQUMsVUFBVSxFQUFFLEVBQUU7Ozs7Ozs7cUJBRW5DLHdCQUFXOzs7O2FBRUYsS0FBSyx1QkFBTCxLQUFLLGFBQWM7Ozs7WUFDbkIsSUFBSTs7OztVQUVSLEtBQUssS0FBSyxNQUFNLEtBQUssUUFBUSxLQUFLO1FBRW5DLElBQUksS0FBSztZQUNKLElBQUksS0FBSyxLQUFLLEtBQUMsTUFBTSxFQUFFLE1BQU07Ozs7YUFDekIsS0FBQyxPQUFPLFNBQVM7Ozs7UUFFMUIsUUFBUSxLQUFDLE9BQU87UUFDaEIsSUFBUSxNQUFNLE9BQU87Y0FFWixFQUFFOzs7O1VBRVYsR0FBRyxNQUFNLEtBQUMsT0FBTyxZQUFZLEdBQUcsS0FBSztRQUV0QyxPQUFPLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxNQUFNLE9BQUssR0FBRyxFQUFFLE1BQU0sT0FBSztRQUM5QyxRQUFPLGVBQUE7UUFDUCxRQUFPLEVBQUUsS0FBSyxFQUFFLEVBQUUsS0FBSyxFQUFFLEVBQUUsS0FBSyxFQUFFLEVBQUUsS0FBSyxFQUFFLEVBQUUsS0FBSyxFQUFFLEVBQUUsS0FBSztRQUUzRCxPQUFPLE1BQU0sSUFBSTtRQUVqQixPQUFPLEtBQUssS0FBSztZQUNaLEtBQUssSUFBSSxLQUFLLEtBQUssSUFBSTs7OztRQUU1QixNQUFNLEVBQUU7UUFDUixNQUFNLE9BQU8sSUFBSSxFQUFFLEtBQUssS0FBSyxJQUFFLElBQUksR0FBRyxLQUFLLElBQUUsSUFBSTtjQUN4Qzs7OztRQUVULE1BQU0sYUFBYSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssSUFBRSxLQUFLLElBQUUsRUFBRSxLQUFLLElBQUUsS0FBSyxJQUFFO1FBRS9ELGlCQUFZLEtBQUssSUFBRSxJQUFJLEtBQUssSUFBSSxLQUFLO1FBQ3JDLGlCQUFZLEtBQUssSUFBRSxJQUFJLEtBQUssSUFBSSxLQUFLO1FBRXJDLElBQUksS0FBSyxlQUFVLEtBQUssSUFBSTtRQUM1QixJQUFJLEtBQUssZUFBVSxLQUFLLElBQUk7ZUFFNUIsRUFBRSxTQUFTLElBQUksTUFBTSxHQUFHLEdBQUcsTUFBTSxHQUFHLElBQUksS0FBRyxJQUFJLEtBQUssS0FBRyxJQUFJLElBQUksSUFBSSxFQUFFLElBQUk7OztxQkFFN0Usd0JBQVksSUFBRyxJQUFHLEdBQUU7Ozs7V0FFZixJQUFHLElBQUcsTUFBSyxNQUFNO1FBQ2xCLElBQUksS0FBQyxPQUFPO2FBRVIsSUFBSyxRQUFLOztpQkFDUzs7Z0JBQW5CLEVBQUUsT0FBTyxFQUFFLEVBQUU7O2lCQUNNOztnQkFBbkIsRUFBRSxPQUFPLEVBQUUsRUFBRTs7aUJBQ1Ysa0JBQVM7O2tCQUNQLEtBQUssT0FBTyxFQUFFLFNBQVMsRUFBRTtnQkFDMUIsRUFBRSxTQUFTLEVBQUUsR0FBRyxJQUFJLFNBQVMsS0FBSyxTQUFRLGFBQUEsS0FBSzs7Ozs7cUJBRTNELHdCQUFZLEdBQUUsR0FBRTs7OztXQUVYLEdBQUUsSUFBRyxJQUFHLE1BQUssSUFBRyxRQUFRO1FBRXpCLFFBQVEsS0FBQyxPQUFPLE1BQU0sUUFBUSxFQUFFO2FBRTdCOztnQkFDTSxNQUFNLE9BQU07Ozs7WUFDakIsU0FBUyxNQUFNLE1BQU0sTUFBTTtnQkFDdEIsS0FBSzs7OztZQUNWLEtBQUssT0FBTztpQkFDdUI7O2dCQUFuQyxLQUFDLE9BQU8sTUFBTSxTQUFTLE1BQU07O2lCQUNnQjs7Z0JBQTdDLEtBQUMsT0FBTyxNQUFNLE9BQU8sTUFBTSxHQUFHLE1BQU0sR0FBRzs7aUJBQ3BDLGtCQUFTOztrQkFDUCxLQUFLLE9BQU8sS0FBQyxPQUFPLE1BQU0sU0FBUyxNQUFNLEdBQUcsTUFBTTtnQkFDbkQsS0FBQyxPQUFPLE1BQU0sU0FBUyxNQUFNLEdBQUcsTUFBTSxJQUFJLElBQUksU0FBUyxLQUFLLFNBQVEsYUFBQSxLQUFLOzs7O2FBR2xEOztZQUEvQixLQUFDLE9BQU8sTUFBTSxPQUFPLEVBQUUsRUFBRTs7YUFDTTs7WUFBL0IsS0FBQyxPQUFPLE1BQU0sT0FBTyxFQUFFLEVBQUU7O2FBQ3RCLGtCQUFTOztjQUNQLEtBQUssT0FBTyxLQUFDLE9BQU8sTUFBTSxTQUFTLEVBQUU7bUJBQ3RDLEtBQUMsT0FBTyxNQUFNLFNBQVMsRUFBRSxHQUFHLElBQUksU0FBUyxLQUFLLFNBQVEsYUFBQSxLQUFLOzs7O1dBbkt0RTs7O2VBcUtNIn0=
