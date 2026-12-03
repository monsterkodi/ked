var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var susan

import color from "../theme/color.js"

import sue from "./tool/sue.js"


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
        var area, areas, attr, bg, box, cells, code, cols, cr, cx, fg, gx, li, lines, pos, r, scale, style, ul, x, y, _21_29_

        areas = ((_21_29_=this.state.s.sue) != null ? _21_29_ : [])
        if (_k_.empty(areas))
        {
            return
        }
        lines = this.state.s.lines
        var list = _k_.list(areas)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            area = list[_a_]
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
            code = area.value[0]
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
                for (gx = box.x; gx < _k_.min(box.x + box.w,cells.length - 1); gx++)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3VzYW4uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL2VkaXQvc3VzYW4ua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFlLFlBQVI7O09BQ08sVUFBUjs7O0FBRUwsU0FBRDs7SUFPSSxPQUFDLGFBQWEsSUFBSTtJQUNsQixPQUFDLGFBQWEsSUFBSTtJQUNsQixPQUFDLGdCQUFhLElBQUk7SUFDbEIsT0FBQyxVQUFhLElBQUk7SUFDbEIsT0FBQyxlQUFhLElBQUk7YUFFbEIsT0FBSTs7UUFBRDs7O1FBQVcsS0FBQyxRQUFRLEtBQUMsT0FBTzs7O3FCQUUvQjs7OztRQUVJLGtCQUFRLEtBQUMsTUFBTSxFQUFFO3NCQUNOOzs7O1FBRVgsUUFBUSxLQUFDLE1BQU0sRUFBRTs0QkFFTDs7O1lBQVI7WUFFQSxNQUFNLElBQUksbUJBQW1CLEtBQUs7a0JBQ2xCOztnQkFBaEI7O1lBRUEsSUFBSSxJQUFJO2dCQUNJLElBQUksS0FBSyxLQUFLLE1BQU07O2dCQUFoQzs7WUFFQSxPQUFPLEtBQUssTUFBTTtZQUVsQixLQUFPO1lBQ1AsS0FBTztZQUNQLE9BQU87WUFDUCxLQUFPO2dCQUVKLFNBQVEsSUFBSTs7Z0JBQ1gsS0FBSyxJQUFJLE9BQU87O3FCQUNaLFNBQVEsSUFBSTs7Z0JBQ2hCLEtBQUssSUFBSSxPQUFPOztxQkFDWixTQUFRLElBQUk7O2dCQUNoQixLQUFLLElBQUksT0FBTztnQkFDaEIsS0FBSyxJQUFJLE9BQU87O3FCQUNaLFNBQVEsSUFBSTs7a0JBQ2YsS0FBSyxNQUFNLElBQUksY0FBYyxJQUFJOzs7O2dCQUVsQzs7aUJBRW9COztnQkFBeEIsS0FBSyxNQUFNLE9BQU87O2lCQUNNOztnQkFBeEIsS0FBSyxNQUFNLE9BQU87O2lCQUNNOztnQkFBeEIsS0FBSyxNQUFNLE9BQU87O1lBRWxCLFNBQVMsRUFBRSxFQUFFLEdBQUcsR0FBRyxHQUFHLEdBQUcsS0FBSyxLQUFLLEdBQUcsR0FBRztZQUV6QyxPQUFPLEtBQUMsT0FBTyxNQUFNO2lCQUVqQixLQUFNLGdCQUFRLElBQUUsSUFBSSxFQUFFLE1BQU07O3FCQUVaLEtBQUMsT0FBTyxTQUFTOztvQkFBakM7O2dCQUVBLFFBQVEsS0FBQyxNQUFNLFVBQVU7Z0JBQ3pCLFFBQVEsS0FBQyxNQUFNLFVBQVU7Z0JBQ3pCLE1BQVEsS0FBQyxPQUFPLFlBQVk7Z0JBQzVCLE1BQU0sSUFBSTtxQkFFTixLQUFNLElBQUksZ0JBQVEsSUFBSSxJQUFFLElBQUksRUFBRSxNQUFNLFNBQU87O3NCQUMxQyxHQUFHLE1BQU0sSUFBSTt5QkFDRSxLQUFDLE9BQU8sUUFBUSxHQUFHOzt3QkFBbkM7O3lCQUNJLElBQUssUUFBSyxLQUFHOzs2QkFDVCxZQUFTLEVBQUUsaUJBQVUsS0FBSyxNQUFJLE1BQU0sS0FBRyxLQUFHLE1BQU0sT0FBSzs7NEJBQ3JELEtBQUMsVUFBVSxFQUFFLEVBQUU7Ozs7Ozs7O3FCQUV2Qyx3QkFBWSxHQUFFLEdBQUU7Ozs7V0FFWCxHQUFFLElBQUcsSUFBRyxNQUFLLElBQUcsUUFBUTtRQUV6QixRQUFRLEtBQUMsT0FBTyxNQUFNLFFBQVEsRUFBRTthQUU3Qjs7Z0JBQ00sTUFBTSxPQUFNOzs7O1lBQ2pCLFNBQVMsTUFBTSxNQUFNLE1BQU07Z0JBQ3RCLEtBQUs7Ozs7WUFDVixLQUFLLE9BQU87aUJBQ3VCOztnQkFBbkMsS0FBQyxPQUFPLE1BQU0sU0FBUyxNQUFNOztpQkFDZ0I7O2dCQUE3QyxLQUFDLE9BQU8sTUFBTSxPQUFPLE1BQU0sR0FBRyxNQUFNLEdBQUc7O2lCQUNwQyxrQkFBUzs7a0JBQ1AsS0FBSyxPQUFPLEtBQUMsT0FBTyxNQUFNLFNBQVMsTUFBTSxHQUFHLE1BQU07Z0JBQ25ELEtBQUMsT0FBTyxNQUFNLFNBQVMsTUFBTSxHQUFHLE1BQU0sSUFBSSxJQUFJLFNBQVMsS0FBSyxTQUFRLGFBQUEsS0FBSzs7OzthQUdsRDs7WUFBL0IsS0FBQyxPQUFPLE1BQU0sT0FBTyxFQUFFLEVBQUU7O2FBQ007O1lBQS9CLEtBQUMsT0FBTyxNQUFNLE9BQU8sRUFBRSxFQUFFOzthQUN0QixrQkFBUzs7Y0FDUCxLQUFLLE9BQU8sS0FBQyxPQUFPLE1BQU0sU0FBUyxFQUFFO21CQUN0QyxLQUFDLE9BQU8sTUFBTSxTQUFTLEVBQUUsR0FBRyxJQUFJLFNBQVMsS0FBSyxTQUFRLGFBQUEsS0FBSzs7OztXQS9GdEU7OztlQWlHTSJ9
//# sourceURL=../../../kode/ked/edit/susan.kode
