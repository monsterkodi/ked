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
    
        this["styleRunsBelow"] = this["styleRunsBelow"].bind(this)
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
                if (!_k_.empty(this.state.lineRuns(li)))
                {
                    this.styleRunsBelow(li,box,style)
                }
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
                if (cr + scale <= 0 || cr >= this.editor.cells.rows)
                {
                    continue
                }
                for (r = _k_.max(0,cr); r < _k_.min(this.editor.cells.rows,cr + scale); r++)
                {
                    for (x = _k_.max(0,cx); x < _k_.min(cols,cx + cw); x++)
                    {
                        this.styleCell(x,r,style)
                    }
                }
            }
        }
    }

    susan.prototype["styleRunsBelow"] = function (li, box, style)
    {
        var block, cells, cr, cw, cx, gxe, r, x

        cells = this.state.lineCells(li)
        gxe = _k_.min(box.x + box.w,cells.length - 1)
        if (gxe <= box.x)
        {
            return
        }
        style.y = li
        r = this.editor.cells.rows - 1
        var list = _k_.list(this.editor.screenCells(li,box.x,gxe))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            cx = list[_a_][0]
            cr = list[_a_][1]
            cw = list[_a_][2]
            for (x = _k_.max(0,cx); x < _k_.min(this.editor.cells.cols,cx + cw); x++)
            {
                block = this.editor.cells.blockAt(x,r)
                if ((block != null ? block[4] : undefined) === li)
                {
                    this.styleCell(x,r,style)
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
                this.editor.cells.set_block_fg(x,r,fg)
            }
            if ((attr != null) || (ul != null))
            {
                ;[have,hul] = this.editor.cells.get_block_attr(x,r)
                this.editor.cells.set_block_attr(x,r,(sue.addFlags(have,attr)),((ul != null ? ul : hul)))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3VzYW4uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL2VkaXQvc3VzYW4ua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFlLFlBQVI7T0FBYyxZQUFkOztPQUNRLGFBQVI7O09BQ08sVUFBUjtPQUFZLGFBQVo7O09BQ1EsV0FBQTs7T0FDSSxhQUFBOztPQUNDLFdBQVA7OztBQUVYLFNBQUQ7O0lBT0ksT0FBQyxhQUFhLElBQUk7SUFDbEIsT0FBQyxhQUFhLElBQUk7SUFDbEIsT0FBQyxnQkFBYSxJQUFJO0lBQ2xCLE9BQUMsVUFBYSxJQUFJO0lBQ2xCLE9BQUMsZUFBYSxJQUFJO2FBRWxCLE9BQUk7O1FBQUQ7Ozs7Ozs7UUFBVyxLQUFDLFFBQVEsS0FBQyxPQUFPOzs7cUJBRS9COzs7O1FBRUksaUJBQVEsS0FBQyxNQUFNLEVBQUU7UUFDakIsUUFBUSxLQUFLLGlCQUFPLEtBQUMsTUFBTSxFQUFFO3NCQUNqQjs7OztZQUVjLEtBQUM7O1lBQTNCLEtBQUMsaUJBQWlCOzs0QkFDUzs7O1lBQVI7WUFBbkIsS0FBQyxTQUFTOzs7O3FCQUVkOztlQUVJLEtBQUssU0FBUyxLQUFDLE1BQU0sWUFBYSxPQUFPLElBQUksZ0JBQWdCOzs7cUJBRWpFLCtCQUFrQjs7Ozs0QkFFRjs7O1lBQVI7Z0JBQ1ksS0FBSyxNQUFNLE9BQU0sSUFBSTs7Z0JBQWpDOztZQUNBLEtBQUMsVUFBUyxFQUFFLEtBQUssRUFBRSxFQUFFLEtBQUssRUFBRSxPQUFPLElBQUksU0FBUyxLQUFLLE1BQU0sR0FBRyxLQUFLLE1BQU0sR0FBRyxNQUFNLEtBQUs7Ozs7cUJBRS9GLHVCQUFVOzs7O1FBRU4sUUFBUSxLQUFDLE1BQU0sRUFBRTtRQUNqQixPQUFRLEtBQUssTUFBTTtZQUVHLFNBQVEsSUFBSTs7bUJBQWhDLEtBQUMsVUFBVTs7UUFFYixNQUFNLElBQUksbUJBQW1CLEtBQUs7Y0FDeEI7Ozs7UUFFVixJQUFJLElBQUk7WUFDRixJQUFJLEtBQUssS0FBSyxNQUFNOzs7O1FBRTFCLEtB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
