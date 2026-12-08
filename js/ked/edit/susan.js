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
        var attr, bg, box, cells, code, cols, cr, cw, cx, fg, gxe, li, lines, r, scale, style, ul, x, x0, x1, y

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
            style.y = li
            gxe = _k_.min(box.x + box.w,cells.length - 1)
            if (gxe <= box.x)
            {
                continue
            }
            if (scale === 1 && this.state.lineRows(li) === 1)
            {
                ;[cx,cr] = this.editor.posCell(box.x,li)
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
            var list = _k_.list(this.editor.screenCells(li,box.x,gxe))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                cx = list[_a_][0]
                cr = list[_a_][1]
                cw = list[_a_][2]
                if (!this.editor.rowFits(cr,scale))
                {
                    continue
                }
                for (r = cr; r < cr + scale; r++)
                {
                    for (x = _k_.max(0,cx); x < _k_.min(cols,cx + cw); x++)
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
        ;[cx,cr] = this.editor.posCell(area.x,y)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3VzYW4uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL2VkaXQvc3VzYW4ua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFlLFlBQVI7O09BQ08sVUFBUjtPQUFZLGFBQVo7O09BQ1ksYUFBQTs7T0FDQyxXQUFQOzs7QUFFWCxTQUFEOztJQU9JLE9BQUMsYUFBYSxJQUFJO0lBQ2xCLE9BQUMsYUFBYSxJQUFJO0lBQ2xCLE9BQUMsZ0JBQWEsSUFBSTtJQUNsQixPQUFDLFVBQWEsSUFBSTtJQUNsQixPQUFDLGVBQWEsSUFBSTthQUVsQixPQUFJOztRQUFEOzs7O1FBQVcsS0FBQyxRQUFRLEtBQUMsT0FBTzs7O3FCQUUvQjs7OztRQUVJLG1CQUFTLEtBQUMsTUFBTSxFQUFFLDhCQUFVLGlCQUFPLEtBQUMsTUFBTSxFQUFFO3NCQUNqQzs7Ozs0QkFFZ0I7OztZQUFSO1lBQW5CLEtBQUMsU0FBUzs7OztxQkFFZCx1QkFBVTs7OztRQUVOLFFBQVEsS0FBQyxNQUFNLEVBQUU7UUFDakIsT0FBUSxLQUFLLE1BQU07WUFFRyxTQUFRLElBQUk7O21CQUFoQyxLQUFDLFVBQVU7O1FBRWIsTUFBTSxJQUFJLG1CQUFtQixLQUFLO2NBQ3pCOzs7O1FBRVQsSUFBSSxJQUFJO1lBQ0gsSUFBSSxLQUFLLEtBQUssTUFBTTs7OztRQUV6QixLQUFPO1FBQ1AsS0FBTztRQUNQLE9BQU87UUFDUCxLQUFPO1lBRUosU0FBUSxJQUFJOztZQUNYLEtBQUssSUFBSSxPQUFPOztpQkFDWixTQUFRLElBQUk7O1lBQ2hCLEtBQUssSUFBSSxPQUFPOztpQkFDWixTQUFRLElBQUk7O1lBQ2hCLEtBQUssSUFBSSxPQUFPO1lBQ2hCLEtBQUssSUFBSSxPQUFPOztpQkFDWixTQUFRLElBQUk7O2NBQ2YsS0FBSyxNQUFNLElBQUksY0FBYyxJQUFJOzs7Ozs7YUFJZDs7WUFBeEIsS0FBSyxNQUFNLE9BQU87O2FBQ007O1lBQXhCLEtBQUssTUFBTSxPQUFPOzthQUNNOztZQUF4QixLQUFLLE1BQU0sT0FBTzs7UUFFbEIsU0FBUSxFQUFFLEVBQUUsR0FBRyxHQUFHLEdBQUcsR0FBRyxLQUFLLEtBQUssR0FBRyxHQUFHO1FBRXhDLE9BQU8sS0FBQyxPQUFPLE1BQU07YUFFakIsS0FBTSxnQkFBUSxJQUFFLElBQUksRUFBRSxNQUFNOztpQkFFWixLQUFDLE9BQU8sU0FBUzs7Z0JBQWpDOztZQUVBLFFBQVEsS0FBQyxNQUFNLFVBQVU7WUFDekIsUUFBUSxLQUFDLE1BQU0sVUFBVTtZQUN6QixNQUFNLElBQUk7WUFFVixjQUFVLElBQUksSUFBRSxJQUFJLEVBQUUsTUFBTSxTQUFPO2dCQUN2QixPQUFPLElBQUk7O2dCQUF2Qjs7Z0JBRUcsVUFBUyxLQUFNLEtBQUMsTUFBTSxTQUFTLFFBQU87O2tCQUNwQyxHQUFHLE1BQU0sS0FBQyxPQUFPLFFBQVEsSUFBSSxFQUFFO2dCQUNoQyxhQUFTLEVBQUU7Z0JBQ1gsYUFBUyxLQUFLLEtBQUcsTUFBTSxPQUFLLE1BQU0sSUFBSTtvQkFDMUIsTUFBTSxPQUFVLEtBQUMsT0FBTyxRQUFRLEdBQUc7O29CQUEvQzs7cUJBQ08sS0FBQyxPQUFPLE1BQU0sV0FBVyxHQUFHLEtBQUcsRUFBRTs7b0JBQ3BDLEtBQUMsVUFBVSxHQUFHLEdBQUcsR0FBRztvQkFDcEI7OztnQ0FFVSxLQUFDLE9BQU8sWUFBWSxHQUFHLElBQUksRUFBRTs7O2dCQUExQztnQkFBRztnQkFBRztxQkFDUyxLQUFDLE9BQU8sUUFBUSxHQUFHOztvQkFBbkM7O3FCQUNJLElBQUssUUFBSyxLQUFHOzt5QkFDVCxZQUFTLEVBQUUsaUJBQVUsS0FBSyxLQUFHOzt3QkFDN0IsS0FBQyxVQUFVLEVBQUUsRUFBRTs7Ozs7OztxQkFFbkMsd0JBQVc7Ozs7YUFFRixLQUFLLHVCQUFMLEtBQUssYUFBYzs7OztZQUNuQixJQUFJOzs7O1VBRVIsS0FBSyxLQUFLLE1BQU0sS0FBSyxRQUFRLEtBQUs7UUFFbkMsSUFBSSxLQUFLO1lBQ0osSUFBSSxLQUFLLEtBQUssS0FBQyxNQUFNLEVBQUUsTUFBTTs7OzthQUN6QixLQUFDLE9BQU8sU0FBUzs7OztRQUUxQixRQUFRLEtBQUMsT0FBTztRQUNoQixJQUFRLE1BQU0sT0FBTztjQUVaLEVBQUU7Ozs7VUFFVixHQUFHLE1BQU0sS0FBQyxPQUFPLFFBQVEsS0FBSyxFQUFFO1FBRWpDLE9BQU8sRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLE1BQU0sT0FBSyxHQUFHLEVBQUUsTUFBTSxPQUFLO1FBQzlDLFFBQU8sZUFBQTtRQUNQLFFBQU8sRUFBRSxLQUFLLEVBQUUsRUFBRSxLQUFLLEVBQUUsRUFBRSxLQUFLLEVBQUUsRUFBRSxLQUFLLEVBQUUsRUFBRSxLQUFLLEVBQUUsRUFBRSxLQUFLO1FBRTNELE9BQU8sTUFBTSxJQUFJO1FBRWpCLE9BQU8sS0FBSyxLQUFLO1lBQ1osS0FBSyxJQUFJLEtBQUssS0FBSyxJQUFJOzs7O1FBRTVCLE1BQU0sRUFBRTtRQUNSLE1BQU0sT0FBTyxJQUFJLEVBQUUsS0FBSyxLQUFLLElBQUUsSUFBSSxHQUFHLEtBQUssSUFBRSxJQUFJO2NBQ3hDOzs7O1FBRVQsTUFBTSxhQUFhLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxJQUFFLEtBQUssSUFBRSxFQUFFLEtBQUssSUFBRSxLQUFLLElBQUU7UUFFL0QsaUJBQVksS0FBSyxJQUFFLElBQUksS0FBSyxJQUFJLEtBQUs7UUFDckMsaUJBQVksS0FBSyxJQUFFLElBQUksS0FBSyxJQUFJLEtBQUs7UUFFckMsSUFBSSxLQUFLLGVBQVUsS0FBSyxJQUFJO1FBQzVCLElBQUksS0FBSyxlQUFVLEtBQUssSUFBSTtlQUU1QixFQUFFLFNBQVMsSUFBSSxNQUFNLEdBQUcsR0FBRyxNQUFNLEdBQUcsSUFBSSxLQUFHLElBQUksS0FBSyxLQUFHLElBQUksSUFBSSxJQUFJLEVBQUUsSUFBSTs7O3FCQUU3RSx3QkFBWSxJQUFHLElBQUcsR0FBRTs7OztXQUVmLElBQUcsSUFBRyxNQUFLLE1BQU07UUFDbEIsSUFBSSxLQUFDLE9BQU87YUFFUixJQUFLLFFBQUs7O2lCQUNTOztnQkFBbkIsRUFBRSxPQUFPLEVBQUUsRUFBRTs7aUJBQ007O2dCQUFuQixFQUFFLE9BQU8sRUFBRSxFQUFFOztpQkFDVixrQkFBUzs7a0JBQ1AsS0FBSyxPQUFPLEVBQUUsU0FBUyxFQUFFO2dCQUMxQixFQUFFLFNBQVMsRUFBRSxHQUFHLElBQUksU0FBUyxLQUFLLFNBQVEsYUFBQSxLQUFLOzs7OztxQkFFM0Qsd0JBQVksR0FBRSxHQUFFOzs7O1dBRVgsR0FBRSxJQUFHLElBQUcsTUFBSyxJQUFHLFFBQVE7UUFFekIsUUFBUSxLQUFDLE9BQU8sTUFBTSxRQUFRLEVBQUU7YUFFN0I7O2dCQUNNLE1BQU0sT0FBTTs7OztZQUNqQixTQUFTLE1BQU0sTUFBTSxNQUFNO2dCQUN0QixLQUFLOzs7O1lBQ1YsS0FBSyxPQUFPO2lCQUN1Qjs7Z0JBQW5DLEtBQUMsT0FBTyxNQUFNLFNBQVMsTUFBTTs7aUJBQ2dCOztnQkFBN0MsS0FBQyxPQUFPLE1BQU0sT0FBTyxNQUFNLEdBQUcsTUFBTSxHQUFHOztpQkFDcEMsa0JBQVM7O2tCQUNQLEtBQUssT0FBTyxLQUFDLE9BQU8sTUFBTSxTQUFTLE1BQU0sR0FBRyxNQUFNO2dCQUNuRCxLQUFDLE9BQU8sTUFBTSxTQUFTLE1BQU0sR0FBRyxNQUFNLElBQUksSUFBSSxTQUFTLEtBQUssU0FBUSxhQUFBLEtBQUs7Ozs7YUFHbEQ7O1lBQS9CLEtBQUMsT0FBTyxNQUFNLE9BQU8sRUFBRSxFQUFFOzthQUNNOztZQUEvQixLQUFDLE9BQU8sTUFBTSxPQUFPLEVBQUUsRUFBRTs7YUFDdEIsa0JBQVM7O2NBQ1AsS0FBSyxPQUFPLEtBQUMsT0FBTyxNQUFNLFNBQVMsRUFBRTttQkFDdEMsS0FBQyxPQUFPLE1BQU0sU0FBUyxFQUFFLEdBQUcsSUFBSSxTQUFTLEtBQUssU0FBUSxhQUFBLEtBQUs7Ozs7V0FqS3RFOzs7ZUFtS00ifQ==
