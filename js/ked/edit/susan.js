var _k_ = {empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function () { var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function () { var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }}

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
        var area, areas, attr, bg, box, code, cpos, fg, lastIndex, lines, r, row, runs, scale, style, ul, view, x, x1, x2, y, _21_29_

        areas = ((_21_29_=this.state.s.sue) != null ? _21_29_ : [])
        if (_k_.empty(areas))
        {
            return
        }
        view = this.state.s.view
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
            row = this.state.rowOfLine(y)
            scale = this.state.lineScale(y)
            if (row < 0)
            {
                continue
            }
            if (row + this.state.lineHeight(y) > this.editor.cells.rows)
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
            runs = this.editor.runsForLine(y)
            cpos = sue.cellPositionsForLine(lines,y,runs)
            lastIndex = cpos.length - 1
            x1 = _k_.max(0,(cpos[_k_.min(box.x,lastIndex)] * scale - view[0]))
            x2 = _k_.min(this.editor.cells.cols,(cpos[_k_.min(box.x + box.w,lastIndex)] * scale - view[0]))
            if (x1 >= x2)
            {
                continue
            }
            for (r = row; r < _k_.min(this.editor.cells.rows,row + box.h * scale); r++)
            {
                for (x = x1; x < x2; x++)
                {
                    this.styleCell(x,r,style)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3VzYW4uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL2VkaXQvc3VzYW4ua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFlLFlBQVI7O09BQ08sVUFBUjs7O0FBRUwsU0FBRDs7SUFPSSxPQUFDLGFBQWEsSUFBSTtJQUNsQixPQUFDLGFBQWEsSUFBSTtJQUNsQixPQUFDLGdCQUFhLElBQUk7SUFDbEIsT0FBQyxVQUFhLElBQUk7SUFDbEIsT0FBQyxlQUFhLElBQUk7YUFFbEIsT0FBSTs7UUFBRDs7O1FBQVcsS0FBQyxRQUFRLEtBQUMsT0FBTzs7O3FCQUUvQjs7OztRQUVJLGtCQUFRLEtBQUMsTUFBTSxFQUFFO3NCQUNOOzs7O1FBRVgsT0FBUSxLQUFDLE1BQU0sRUFBRTtRQUNqQixRQUFRLEtBQUMsTUFBTSxFQUFFOzRCQUVMOzs7WUFBUjtZQUVBLE1BQU0sSUFBSSxtQkFBbUIsS0FBSztrQkFDbEI7O2dCQUFoQjs7WUFFQSxJQUFJLElBQUk7Z0JBQ0ksSUFBSSxLQUFLLEtBQUssTUFBTTs7Z0JBQWhDOztZQUVBLE1BQVEsS0FBQyxNQUFNLFVBQVU7WUFDekIsUUFBUSxLQUFDLE1BQU0sVUFBVTtnQkFFYixNQUFNOztnQkFBbEI7O2dCQUNZLE1BQU0sS0FBQyxNQUFNLFdBQVcsS0FBSyxLQUFDLE9BQU8sTUFBTTs7Z0JBQXZEOztZQUVBLE9BQU8sS0FBSyxNQUFNO1lBRWxCLEtBQU87WUFDUCxLQUFPO1lBQ1AsT0FBTztZQUNQLEtBQU87Z0JBRUosU0FBUSxJQUFJOztnQkFDWCxLQUFLLElBQUksT0FBTzs7cUJBQ1osU0FBUSxJQUFJOztnQkFDaEIsS0FBSyxJQUFJLE9BQU87O3FCQUNaLFNBQVEsSUFBSTs7Z0JBQ2hCLEtBQUssSUFBSSxPQUFPO2dCQUNoQixLQUFLLElBQUksT0FBTzs7cUJBQ1osU0FBUSxJQUFJOztrQkFDZixLQUFLLE1BQU0sSUFBSSxjQUFjLElBQUk7Ozs7Z0JBRWxDOztpQkFFb0I7O2dCQUF4QixLQUFLLE1BQU0sT0FBTzs7aUJBQ007O2dCQUF4QixLQUFLLE1BQU0sT0FBTzs7aUJBQ007O2dCQUF4QixLQUFLLE1BQU0sT0FBTzs7WUFFbEIsU0FBUyxFQUFFLEVBQUUsR0FBRyxHQUFHLEdBQUcsR0FBRyxLQUFLLEtBQUssR0FBRyxHQUFHO1lBRXpDLE9BQU8sS0FBQyxPQUFPLFlBQVk7WUFDM0IsT0FBTyxJQUFJLHFCQUFxQixNQUFNLEVBQUU7WUFDeEMsWUFBWSxLQUFLLFNBQU87WUFFeEIsYUFBUyxHQUFHLGFBQVMsSUFBSSxFQUFFLGNBQVksUUFBUSxLQUFLO1lBQ3BELGFBQVMsS0FBQyxPQUFPLE1BQU0sTUFBTSxhQUFTLElBQUksSUFBSSxJQUFJLEVBQUUsY0FBWSxRQUFRLEtBQUs7Z0JBQ2pFLE1BQU07O2dCQUFsQjs7aUJBRUksSUFBSyxpQkFBVSxLQUFDLE9BQU8sTUFBTSxLQUFLLE1BQU0sSUFBSSxJQUFFOztxQkFDMUMsSUFBSyxRQUFLOztvQkFDVixLQUFDLFVBQVUsRUFBRSxFQUFFOzs7Ozs7cUJBRS9CLHdCQUFZLEdBQUUsR0FBRTs7OztXQUVYLEdBQUUsSUFBRyxJQUFHLE1BQUssSUFBRyxRQUFRO1FBRXpCLFFBQVEsS0FBQyxPQUFPLE1BQU0sUUFBUSxFQUFFO2FBRTdCOztnQkFDTSxNQUFNLE9BQU07Ozs7WUFDakIsU0FBUyxNQUFNLE1BQU0sTUFBTTtnQkFDdEIsS0FBSzs7OztZQUNWLEtBQUssT0FBTztpQkFDdUI7O2dCQUFuQyxLQUFDLE9BQU8sTUFBTSxTQUFTLE1BQU07O2lCQUNnQjs7Z0JBQTdDLEtBQUMsT0FBTyxNQUFNLE9BQU8sTUFBTSxHQUFHLE1BQU0sR0FBRzs7aUJBQ3BDLGtCQUFTOztrQkFDUCxLQUFLLE9BQU8sS0FBQyxPQUFPLE1BQU0sU0FBUyxNQUFNLEdBQUcsTUFBTTtnQkFDbkQsS0FBQyxPQUFPLE1BQU0sU0FBUyxNQUFNLEdBQUcsTUFBTSxJQUFJLElBQUksU0FBUyxLQUFLLFNBQVEsYUFBQSxLQUFLOzs7O2FBR2xEOztZQUEvQixLQUFDLE9BQU8sTUFBTSxPQUFPLEVBQUUsRUFBRTs7YUFDTTs7WUFBL0IsS0FBQyxPQUFPLE1BQU0sT0FBTyxFQUFFLEVBQUU7O2FBQ3RCLGtCQUFTOztjQUNQLEtBQUssT0FBTyxLQUFDLE9BQU8sTUFBTSxTQUFTLEVBQUU7bUJBQ3RDLEtBQUMsT0FBTyxNQUFNLFNBQVMsRUFBRSxHQUFHLElBQUksU0FBUyxLQUFLLFNBQVEsYUFBQSxLQUFLOzs7O1dBaEd0RTs7O2VBa0dNIn0=
//# sourceURL=../../../kode/ked/edit/susan.kode
