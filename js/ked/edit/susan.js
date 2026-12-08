var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var susan

import color from "../theme/color.js"
import theme from "../theme/theme.js"

import config from "../util/config.js"

import sue from "./tool/sue.js"
import layout from "./tool/layout.js"

import mode from "./mode.js"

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
        this["drawLinkPreviews"] = this["drawLinkPreviews"].bind(this)
        this["previewsLinks"] = this["previewsLinks"].bind(this)
        this["draw"] = this["draw"].bind(this)
        this.state = this.editor.state
    }

    susan.prototype["draw"] = function ()
    {
        var area, areas, sues, _25_29_, _26_41_

        sues = ((_25_29_=this.state.s.sue) != null ? _25_29_ : [])
        areas = sues.concat(((_26_41_=this.state.s.sul) != null ? _26_41_ : []))
        if (_k_.empty(areas))
        {
            return
        }
        if (this.previewsLinks())
        {
            this.drawLinkPreviews(sues)
        }
        var list = _k_.list(areas)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
            this.drawArea(area)
        }
    }

    susan.prototype["previewsLinks"] = function ()
    {
        return mode.isActive(this.state,'links') && config.get('links.preview',true)
    }

    susan.prototype["drawLinkPreviews"] = function (areas)
    {
        var area

        var list = _k_.list(areas)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
            if (area.value[0] !== sue.LINK)
            {
                continue
            }
            this.drawArea({x:area.x,y:area.y,value:[sue.BG_COLOR,area.value[1],area.value[2],theme.link.bg]})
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3VzYW4uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL2VkaXQvc3VzYW4ua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFlLFlBQVI7T0FBYyxZQUFkOztPQUNRLGFBQVI7O09BQ08sVUFBUjtPQUFZLGFBQVo7O09BQ1EsV0FBQTs7T0FDSSxhQUFBOztPQUNDLFdBQVA7OztBQUVYLFNBQUQ7O0lBT0ksT0FBQyxhQUFhLElBQUk7SUFDbEIsT0FBQyxhQUFhLElBQUk7SUFDbEIsT0FBQyxnQkFBYSxJQUFJO0lBQ2xCLE9BQUMsVUFBYSxJQUFJO0lBQ2xCLE9BQUMsZUFBYSxJQUFJO2FBRWxCLE9BQUk7O1FBQUQ7Ozs7OztRQUFXLEtBQUMsUUFBUSxLQUFDLE9BQU87OztxQkFFL0I7Ozs7UUFFSSxpQkFBUSxLQUFDLE1BQU0sRUFBRTtRQUNqQixRQUFRLEtBQUssaUJBQU8sS0FBQyxNQUFNLEVBQUU7c0JBQ2xCOzs7O1lBRWUsS0FBQzs7WUFBM0IsS0FBQyxpQkFBaUI7OzRCQUNTOzs7WUFBUjtZQUFuQixLQUFDLFNBQVM7Ozs7cUJBRWQ7O2VBRUksS0FBSyxTQUFTLEtBQUMsTUFBTSxZQUFhLE9BQU8sSUFBSSxnQkFBZ0I7OztxQkFFakUsK0JBQWtCOzs7OzRCQUVGOzs7WUFBUjtnQkFDWSxLQUFLLE1BQU0sT0FBTSxJQUFJOztnQkFBakM7O1lBQ0EsS0FBQyxVQUFTLEVBQUUsS0FBSyxFQUFFLEVBQUUsS0FBSyxFQUFFLE9BQU8sSUFBSSxTQUFTLEtBQUssTUFBTSxHQUFHLEtBQUssTUFBTSxHQUFHLE1BQU0sS0FBSzs7OztxQkFFL0YsdUJBQVU7Ozs7UUFFTixRQUFRLEtBQUMsTUFBTSxFQUFFO1FBQ2pCLE9BQVEsS0FBSyxNQUFNO1lBRUcsU0FBUSxJQUFJOzttQkFBaEMsS0FBQyxVQUFVOztRQUViLE1BQU0sSUFBSSxtQkFBbUIsS0FBSztjQUN6Qjs7OztRQUVULElBQUksSUFBSTtZQUNILElBQUksS0FBSyxLQUFLLE1BQU07Ozs7UUFFekIsS0FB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
