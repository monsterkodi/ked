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
    
        this["draw"] = this["draw"].bind(this)
        this.state = this.editor.state
    }

    susan.prototype["draw"] = function ()
    {
        var area, areas, attr, bg, box, cells, code, cols, cr, cx, fg, gx, gxe, li, lines, pos, r, scale, style, ul, x, x0, x1, y, _23_30_, _23_56_

        areas = (((_23_30_=this.state.s.sue) != null ? _23_30_ : [])).concat(((_23_56_=this.state.s.sul) != null ? _23_56_ : []))
        if (_k_.empty(areas))
        {
            return
        }
        lines = this.state.s.lines
        var list = _k_.list(areas)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
            code = area.value[0]
            if (code === sue.IMAGE)
            {
                this.drawImage(area)
                continue
            }
            box = sue.boxForAreaAndLines(area,lines)
            if (!(box != null))
            {
                continue
            }
            y = box.y
            if (y < 0 || y >= lines.length)
            {
                continue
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
                continue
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3VzYW4uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL2VkaXQvc3VzYW4ua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFlLFlBQVI7O09BQ08sVUFBUjtPQUFZLGFBQVo7O09BQ1ksYUFBQTs7T0FDQyxXQUFQOzs7QUFFWCxTQUFEOztJQU9JLE9BQUMsYUFBYSxJQUFJO0lBQ2xCLE9BQUMsYUFBYSxJQUFJO0lBQ2xCLE9BQUMsZ0JBQWEsSUFBSTtJQUNsQixPQUFDLFVBQWEsSUFBSTtJQUNsQixPQUFDLGVBQWEsSUFBSTthQUVsQixPQUFJOztRQUFEOzs7UUFBVyxLQUFDLFFBQVEsS0FBQyxPQUFPOzs7cUJBRS9COzs7O1FBRUksbUJBQVMsS0FBQyxNQUFNLEVBQUUsOEJBQVUsaUJBQU8sS0FBQyxNQUFNLEVBQUU7c0JBQ2pDOzs7O1FBRVgsUUFBUSxLQUFDLE1BQU0sRUFBRTs0QkFFTDs7O1lBQVI7WUFFQSxPQUFPLEtBQUssTUFBTTtnQkFDZixTQUFRLElBQUk7O2dCQUNYLEtBQUMsVUFBVTtnQkFDWDs7WUFFSixNQUFNLElBQUksbUJBQW1CLEtBQUs7a0JBQ2xCOztnQkFBaEI7O1lBRUEsSUFBSSxJQUFJO2dCQUNJLElBQUksS0FBSyxLQUFLLE1BQU07O2dCQUFoQzs7WUFFQSxLQUFPO1lBQ1AsS0FBTztZQUNQLE9BQU87WUFDUCxLQUFPO2dCQUVKLFNBQVEsSUFBSTs7Z0JBQ1gsS0FBSyxJQUFJLE9BQU87O3FCQUNaLFNBQVEsSUFBSTs7Z0JBQ2hCLEtBQUssSUFBSSxPQUFPOztxQkFDWixTQUFRLElBQUk7O2dCQUNoQixLQUFLLElBQUksT0FBTztnQkFDaEIsS0FBSyxJQUFJLE9BQU87O3FCQUNaLFNBQVEsSUFBSTs7a0JBQ2YsS0FBSyxNQUFNLElBQUksY0FBYyxJQUFJOzs7O2dCQUVsQzs7aUJBRW9COztnQkFBeEIsS0FBSyxNQUFNLE9BQU87O2lCQUNNOztnQkFBeEIsS0FBSyxNQUFNLE9BQU87O2lCQUNNOztnQkFBeEIsS0FBSyxNQUFNLE9BQU87O1lBRWxCLFNBQVEsRUFBRSxFQUFFLEdBQUcsR0FBRyxHQUFHLEdBQUcsS0FBSyxLQUFLLEdBQUcsR0FBRztZQUV4QyxPQUFPLEtBQUMsT0FBTyxNQUFNO2lCQUVqQixLQUFNLGdCQUFRLElBQUUsSUFBSSxFQUFFLE1BQU07O3FCQUVaLEtBQUMsT0FBTyxTQUFTOztvQkFBakM7O2dCQUVBLFFBQVEsS0FBQyxNQUFNLFVBQVU7Z0JBQ3pCLFFBQVEsS0FBQyxNQUFNLFVBQVU7Z0JBQ3pCLE1BQVEsS0FBQyxPQUFPLFlBQVk7Z0JBQzVCLE1BQU0sSUFBSTtnQkFFVixjQUFVLElBQUksSUFBRSxJQUFJLEVBQUUsTUFBTSxTQUFPO29CQUN2QixPQUFPLElBQUk7O29CQUF2Qjs7b0JBRUcsVUFBUyxLQUFNLEtBQUMsTUFBTSxTQUFTLFFBQU87O3NCQUNwQyxHQUFHLE1BQU0sSUFBSSxJQUFJO29CQUNsQixhQUFTLEVBQUU7b0JBQ1gsYUFBUyxLQUFLLEtBQUcsTUFBTSxPQUFLLE1BQU0sSUFBSTt3QkFDMUIsTUFBTSxPQUFVLEtBQUMsT0FBTyxRQUFRLEdBQUc7O3dCQUEvQzs7eUJBQ08sS0FBQyxPQUFPLE1BQU0sV0FBVyxHQUFHLEtBQUcsRUFBRTs7d0JBQ3BDLEtBQUMsVUFBVSxHQUFHLEdBQUcsR0FBRzt3QkFDcEI7OztxQkFFSixLQUFNLElBQUksUUFBSTs7c0JBQ2IsR0FBRyxNQUFNLElBQUk7eUJBQ0UsS0FBQyxPQUFPLFFBQVEsR0FBRzs7d0JBQW5DOzt5QkFDSSxJQUFLLFFBQUssS0FBRzs7NkJBQ1QsWUFBUyxFQUFFLGlCQUFVLEtBQUssTUFBSSxNQUFNLEtBQUcsS0FBRyxNQUFNLE9BQUs7OzRCQUNyRCxLQUFDLFVBQVUsRUFBRSxFQUFFOzs7Ozs7OztxQkFFdkMsd0JBQVc7Ozs7YUFFRixLQUFLLHVCQUFMLEtBQUssYUFBYzs7OztZQUNuQixJQUFJOzs7O1VBRVIsS0FBSyxLQUFLLE1BQU0sS0FBSyxRQUFRLEtBQUs7UUFFbkMsSUFBSSxLQUFLO1lBQ0osSUFBSSxLQUFLLEtBQUssS0FBQyxNQUFNLEVBQUUsTUFBTTs7OzthQUN6QixLQUFDLE9BQU8sU0FBUzs7OztRQUUxQixRQUFRLEtBQUMsT0FBTztRQUNoQixJQUFRLE1BQU0sT0FBTztjQUVaLEVBQUU7Ozs7VUFFVixHQUFHLE1BQU0sS0FBQyxPQUFPLFlBQVksR0FBRyxLQUFLO1FBRXRDLE9BQU8sRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLE1BQU0sT0FBSyxHQUFHLEVBQUUsTUFBTSxPQUFLO1FBQzlDLFFBQU8sZUFBQTtRQUNQLFFBQU8sRUFBRSxLQUFLLEVBQUUsRUFBRSxLQUFLLEVBQUUsRUFBRSxLQUFLLEVBQUUsRUFBRSxLQUFLLEVBQUUsRUFBRSxLQUFLLEVBQUUsRUFBRSxLQUFLO1FBRTNELE9BQU8sTUFBTSxJQUFJO1FBRWpCLE9BQU8sS0FBSyxLQUFLO1lBQ1osS0FBSyxJQUFJLEtBQUssS0FBSyxJQUFJOzs7O1FBRTVCLE1BQU0sRUFBRTtRQUNSLE1BQU0sT0FBTyxJQUFJLEVBQUUsS0FBSyxLQUFLLElBQUUsSUFBSSxHQUFHLEtBQUssSUFBRSxJQUFJO2NBQ3hDOzs7O1FBRVQsTUFBTSxhQUFhLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxJQUFFLEtBQUssSUFBRSxFQUFFLEtBQUssSUFBRSxLQUFLLElBQUU7UUFFL0QsaUJBQVksS0FBSyxJQUFFLElBQUksS0FBSyxJQUFJLEtBQUs7UUFDckMsaUJBQVksS0FBSyxJQUFFLElBQUksS0FBSyxJQUFJLEtBQUs7UUFFckMsSUFBSSxLQUFLLGVBQVUsS0FBSyxJQUFJO1FBQzVCLElBQUksS0FBSyxlQUFVLEtBQUssSUFBSTtlQUU1QixFQUFFLFNBQVMsSUFBSSxNQUFNLEdBQUcsR0FBRyxNQUFNLEdBQUcsSUFBSSxLQUFHLElBQUksS0FBSyxLQUFHLElBQUksSUFBSSxJQUFJLEVBQUUsSUFBSTs7O3FCQUU3RSx3QkFBWSxJQUFHLElBQUcsR0FBRTs7OztXQUVmLElBQUcsSUFBRyxNQUFLLE1BQU07UUFDbEIsSUFBSSxLQUFDLE9BQU87YUFFUixJQUFLLFFBQUs7O2lCQUNTOztnQkFBbkIsRUFBRSxPQUFPLEVBQUUsRUFBRTs7aUJBQ007O2dCQUFuQixFQUFFLE9BQU8sRUFBRSxFQUFFOztpQkFDVixrQkFBUzs7a0JBQ1AsS0FBSyxPQUFPLEVBQUUsU0FBUyxFQUFFO2dCQUMxQixFQUFFLFNBQVMsRUFBRSxHQUFHLElBQUksU0FBUyxLQUFLLFNBQVEsYUFBQSxLQUFLOzs7OztxQkFFM0Qsd0JBQVksR0FBRSxHQUFFOzs7O1dBRVgsR0FBRSxJQUFHLElBQUcsTUFBSyxJQUFHLFFBQVE7UUFFekIsUUFBUSxLQUFDLE9BQU8sTUFBTSxRQUFRLEVBQUU7YUFFN0I7O2dCQUNNLE1BQU0sT0FBTTs7OztZQUNqQixTQUFTLE1BQU0sTUFBTSxNQUFNO2dCQUN0QixLQUFLOzs7O1lBQ1YsS0FBSyxPQUFPO2lCQUN1Qjs7Z0JBQW5DLEtBQUMsT0FBTyxNQUFNLFNBQVMsTUFBTTs7aUJBQ2dCOztnQkFBN0MsS0FBQyxPQUFPLE1BQU0sT0FBTyxNQUFNLEdBQUcsTUFBTSxHQUFHOztpQkFDcEMsa0JBQVM7O2tCQUNQLEtBQUssT0FBTyxLQUFDLE9BQU8sTUFBTSxTQUFTLE1BQU0sR0FBRyxNQUFNO2dCQUNuRCxLQUFDLE9BQU8sTUFBTSxTQUFTLE1BQU0sR0FBRyxNQUFNLElBQUksSUFBSSxTQUFTLEtBQUssU0FBUSxhQUFBLEtBQUs7Ozs7YUFHbEQ7O1lBQS9CLEtBQUMsT0FBTyxNQUFNLE9BQU8sRUFBRSxFQUFFOzthQUNNOztZQUEvQixLQUFDLE9BQU8sTUFBTSxPQUFPLEVBQUUsRUFBRTs7YUFDdEIsa0JBQVM7O2NBQ1AsS0FBSyxPQUFPLEtBQUMsT0FBTyxNQUFNLFNBQVMsRUFBRTttQkFDdEMsS0FBQyxPQUFPLE1BQU0sU0FBUyxFQUFFLEdBQUcsSUFBSSxTQUFTLEtBQUssU0FBUSxhQUFBLEtBQUs7Ozs7V0FuS3RFOzs7ZUFxS00ifQ==
