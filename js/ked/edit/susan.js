var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var susan

import color from "../theme/color.js"

import sue from "./tool/sue.js"
import layout from "./tool/layout.js"

import loader from "../util/img/loader.js"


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
        var area, areas, attr, bg, box, cells, code, cols, cr, cx, fg, gx, gxe, li, lines, pos, r, scale, style, ul, x, x0, x1, y, _22_29_

        areas = ((_22_29_=this.state.s.sue) != null ? _22_29_ : [])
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
        var box, cells, code, cols, cr, csz, cx, img, lines, node, ox, oy, path, rect, spec, t, x, y, _104_25_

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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3VzYW4uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL2VkaXQvc3VzYW4ua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFlLFlBQVI7O09BQ08sVUFBUjtPQUFZLGFBQVo7O09BQ1ksYUFBQTs7O0FBRWpCLFNBQUQ7O0lBT0ksT0FBQyxhQUFhLElBQUk7SUFDbEIsT0FBQyxhQUFhLElBQUk7SUFDbEIsT0FBQyxnQkFBYSxJQUFJO0lBQ2xCLE9BQUMsVUFBYSxJQUFJO0lBQ2xCLE9BQUMsZUFBYSxJQUFJO2FBRWxCLE9BQUk7O1FBQUQ7OztRQUFXLEtBQUMsUUFBUSxLQUFDLE9BQU87OztxQkFFL0I7Ozs7UUFFSSxrQkFBUSxLQUFDLE1BQU0sRUFBRTtzQkFDTjs7OztRQUVYLFFBQVEsS0FBQyxNQUFNLEVBQUU7NEJBRUw7OztZQUFSO1lBRUEsT0FBTyxLQUFLLE1BQU07Z0JBQ2YsU0FBUSxJQUFJOztnQkFDWCxLQUFDLFVBQVU7Z0JBQ1g7O1lBRUosTUFBTSxJQUFJLG1CQUFtQixLQUFLO2tCQUNsQjs7Z0JBQWhCOztZQUVBLElBQUksSUFBSTtnQkFDSSxJQUFJLEtBQUssS0FBSyxNQUFNOztnQkFBaEM7O1lBRUEsS0FBTztZQUNQLEtBQU87WUFDUCxPQUFPO1lBQ1AsS0FBTztnQkFFSixTQUFRLElBQUk7O2dCQUNYLEtBQUssSUFBSSxPQUFPOztxQkFDWixTQUFRLElBQUk7O2dCQUNoQixLQUFLLElBQUksT0FBTzs7cUJBQ1osU0FBUSxJQUFJOztnQkFDaEIsS0FBSyxJQUFJLE9BQU87Z0JBQ2hCLEtBQUssSUFBSSxPQUFPOztxQkFDWixTQUFRLElBQUk7O2tCQUNmLEtBQUssTUFBTSxJQUFJLGNBQWMsSUFBSTs7OztnQkFFbEM7O2lCQUVvQjs7Z0JBQXhCLEtBQUssTUFBTSxPQUFPOztpQkFDTTs7Z0JBQXhCLEtBQUssTUFBTSxPQUFPOztpQkFDTTs7Z0JBQXhCLEtBQUssTUFBTSxPQUFPOztZQUVsQixTQUFRLEVBQUUsRUFBRSxHQUFHLEdBQUcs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
//# sourceURL=../../../kode/ked/edit/susan.kode
