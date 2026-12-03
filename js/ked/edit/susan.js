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
        var area, areas, attr, bg, box, cells, code, cols, cr, cx, fg, gx, gxe, li, lines, pos, r, scale, style, ul, x, x0, x1, y, _23_29_

        areas = ((_23_29_=this.state.s.sue) != null ? _23_29_ : [])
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3VzYW4uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL2VkaXQvc3VzYW4ua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFlLFlBQVI7O09BQ08sVUFBUjtPQUFZLGFBQVo7O09BQ1ksYUFBQTs7T0FDQyxXQUFQOzs7QUFFWCxTQUFEOztJQU9JLE9BQUMsYUFBYSxJQUFJO0lBQ2xCLE9BQUMsYUFBYSxJQUFJO0lBQ2xCLE9BQUMsZ0JBQWEsSUFBSTtJQUNsQixPQUFDLFVBQWEsSUFBSTtJQUNsQixPQUFDLGVBQWEsSUFBSTthQUVsQixPQUFJOztRQUFEOzs7UUFBVyxLQUFDLFFBQVEsS0FBQyxPQUFPOzs7cUJBRS9COzs7O1FBRUksa0JBQVEsS0FBQyxNQUFNLEVBQUU7c0JBQ047Ozs7UUFFWCxRQUFRLEtBQUMsTUFBTSxFQUFFOzRCQUVMOzs7WUFBUjtZQUVBLE9BQU8sS0FBSyxNQUFNO2dCQUNmLFNBQVEsSUFBSTs7Z0JBQ1gsS0FBQyxVQUFVO2dCQUNYOztZQUVKLE1BQU0sSUFBSSxtQkFBbUIsS0FBSztrQkFDbEI7O2dCQUFoQjs7WUFFQSxJQUFJLElBQUk7Z0JBQ0ksSUFBSSxLQUFLLEtBQUssTUFBTTs7Z0JBQWhDOztZQUVBLEtBQU87WUFDUCxLQUFPO1lBQ1AsT0FBTztZQUNQLEtBQU87Z0JBRUosU0FBUSxJQUFJOztnQkFDWCxLQUFLLElBQUksT0FBTzs7cUJBQ1osU0FBUSxJQUFJOztnQkFDaEIsS0FBSyxJQUFJLE9BQU87O3FCQUNaLFNBQVEsSUFBSTs7Z0JBQ2hCLEtBQUssSUFBSSxPQUFPO2dCQUNoQixLQUFLLElBQUksT0FBTzs7cUJBQ1osU0FBUSxJQUFJOztrQkFDZixLQUFLLE1BQU0sSUFBSSxjQUFjLElBQUk7Ozs7Z0JBRWxDOztpQkFFb0I7O2dCQUF4QixLQUFLLE1BQU0sT0FBTzs7aUJBQ007O2dCQUF4QixLQUFLLE1BQU0sT0FBTzs7aUJBQ007O2dCQUF4QixLQUFLLE1BQU0sT0FBTzs7WUFFbEIsU0FBUSxFQUFFLEVBQUUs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
//# sourceURL=../../../kode/ked/edit/susan.kode
