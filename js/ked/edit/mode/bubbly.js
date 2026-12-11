var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }}

var bubbly

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import msgbubble from "../../view/base/msgbubble.js"

import theme from "../../theme/theme.js"


bubbly = (function ()
{
    bubbly["autoStart"] = true
    function bubbly (state)
    {
        this.state = state
    
        this.name = 'bubbly'
        this.items = []
        this.ends = []
        this.fit = []
        this.toggle = null
    }

    bubbly.prototype["start"] = function ()
    {
        return this.state.readOnly = true
    }

    bubbly.prototype["stop"] = function ()
    {
        this.state.readOnly = false
        this.items = []
        return this.ends = []
    }

    bubbly.prototype["setRows"] = function (items, cols, indent, toggle)
    {
        var colors, fg, i, item, level, limit, lines, mark, msg, n, pad, plain, runs, seg, segs, width, y, _71_62_

        this.items = items
        this.toggle = toggle
        this.ends = []
        this.fit = []
        pad = ' '.repeat(indent)
        lines = []
        colors = []
        var list = _k_.list(items)
        for (y = 0; y < list.length; y++)
        {
            item = list[y]
            msg = item.msg
            level = theme.message[msg.level]
            if ((item.line != null))
            {
                plain = level.fg
                lines.push(pad + item.line)
                runs = [{x:0,w:indent,fg:plain}]
                var list1 = _k_.list(item.fgs)
                for (i = 0; i < list1.length; i++)
                {
                    fg = list1[i]
                    runs.push({x:indent + i,w:1,fg:((fg != null ? fg : plain))})
                }
                if (kseg(item.line).length > item.fgs.length)
                {
                    runs.push({x:indent + item.fgs.length,w:kseg(item.line).length - item.fgs.length,fg:plain})
                }
                colors.push(runs)
                continue
            }
            limit = _k_.max(1,cols - 2 - ((item.body ? 3 : 0)))
            segs = kseg(msgbubble.symbolText(msg))
            if (segs.length > limit)
            {
                segs = segs.slice(0,limit - 1).concat(['…'])
            }
            n = segs.length
            width = 0
            var list2 = _k_.list(segs)
            for (var _c_ = 0; _c_ < list2.length; _c_++)
            {
                seg = list2[_c_]
                width += kseg.segWidth(seg)
            }
            mark = ''
            if (item.body)
            {
                mark = ' ' + ((msg.expanded ? '▾' : '▸'))
            }
            lines.push(' ' + kseg.str(segs) + ' ' + mark)
            this.ends[y] = 1 + width
            this.fit[y] = n
            runs = [{x:0,w:1,fg:level.bg},{x:1,w:1,fg:(((_71_62_=msg.fg) != null ? _71_62_ : level.symbol))}]
            if (n > 1)
            {
                runs.push({x:2,w:n - 1,fg:level.fg})
            }
            runs.push({x:n + 1,w:1,fg:level.bg})
            if (mark.length)
            {
                runs.push({x:n + 2,w:3,fg:level.fg})
            }
            colors.push(runs)
        }
        if (_k_.empty(lines))
        {
            lines = ['']
        }
        this.state.syntax.setColors(colors)
        this.state.loadLines(lines)
        return this.state.clearHistory()
    }

    bubbly.prototype["itemAt"] = function (y)
    {
        return this.items[y]
    }

    bubbly.prototype["bgSpans"] = function (y)
    {
        var item

        item = this.items[y]
        if (!item || (item.line != null))
        {
            return []
        }
        return [[1,this.fit[y] + 1,theme.message[item.msg.level].bg]]
    }

    bubbly.prototype["postDraw"] = function ()
    {
        var cells, colors, edge, item, top, y

        cells = this.state.cells
        top = this.state.s.view[1]
        edge = theme.nutshell.bg
        for (y = top; y < _k_.min(this.items.length,top + cells.rows); y++)
        {
            item = this.items[y]
            if ((item.line != null))
            {
                continue
            }
            colors = theme.message[item.msg.level]
            cells.set(0,y - top,msgbubble.CAP_L,colors.bg,edge)
            cells.set(this.ends[y],y - top,msgbubble.CAP_R,colors.bg,edge)
        }
    }

    bubbly.prototype["handleKey"] = function (key, event)
    {
        var item, x, y

        if (key === 'return')
        {
            ;[x,y] = this.state.mainCursor()
            item = this.items[y]
            if ((item != null ? item.msg : undefined) && this.toggle)
            {
                this.toggle(item.msg)
                return true
            }
        }
        return 'unhandled'
    }

    return bubbly
})()

export default bubbly;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYnViYmx5LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC9lZGl0L21vZGUvYnViYmx5LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU07O09BQ0csZ0JBQVA7O09BQ0csWUFBUjs7O0FBRVQsVUFBRDs7SUFRSSxRQUFDLGNBQVc7YUFFWixRQUFJOztRQUFEOztRQUVDLEtBQUMsT0FBUztRQUNWLEtBQUM7UUFDRCxLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUMsU0FBUzs7O3NCQUVkOztlQUFVLEtBQUMsTUFBTSxXQUFXOzs7c0JBRTVCOztRQUVJLEtBQUMsTUFBTSxXQUFXO1FBQ2xCLEtBQUM7ZUFDRCxLQUFDOzs7c0JBRUwsc0JBQVMsT0FBTSxNQUFLLFFBQU87Ozs7UUFFdkIsS0FBQyxRQUFTO1FBQ1YsS0FBQyxTQUFTO1FBQ1YsS0FBQztRQUNELEtBQUM7UUFDRCxNQUFVLElBQUksT0FBTztRQUNyQjtRQUNBOzRCQUVjO2FBQUw7O1lBQUw7WUFFQSxNQUFRLEtBQUs7WUFDYixRQUFRLE1BQU0sUUFBUSxJQUFJO2lCQUV2QixLQUFLOztnQkFFSixRQUFRLE1BQU07Z0JBQ2QsTUFBTSxLQUFLLE1BQU0sS0FBSztnQkFDdEIsU0FBUyxFQUFFLEVBQUUsRUFBRSxPQUFPLEdBQUc7cUNBQ2IsS0FBSztxQkFBVjs7b0JBQUg7b0JBQ0EsS0FBSyxNQUFNLEVBQUUsU0FBTyxFQUFFLEVBQUUsRUFBRSxLQUFJLGFBQUEsS0FBSzs7b0JBQ21ELEtBQUssS0FBSyxNQUFNLFNBQVMsS0FBSyxJQUFJOztvQkFBNUgsS0FBSyxNQUFNLEVBQUUsU0FBTyxLQUFLLElBQUksT0FBTyxFQUFFLEtBQUssS0FBSyxNQUFNLFNBQU8sS0FBSyxJQUFJLE9BQU8sR0FBRzs7Z0JBQ2hGLE9BQU8sS0FBSztnQkFDWjs7WUFFSixnQkFBWSxFQUFFLE9BQUssTUFBRyxLQUFLLE9BQU8sSUFBSTtZQUN0QyxPQUFRLEtBQUssVUFBVSxXQUFXO2dCQUNhLEtBQUssU0FBUzs7Z0JBQTdELE9BQVEsS0FBSyxNQUFNLEVBQUUsUUFBTSxHQUFHLFFBQVE7O1lBQ3RDLElBQVEsS0FBSztZQUNiLFFBQVE7aUNBQ0c7OztnQkFBUDtnQkFDQSxTQUFTLEtBQUssU0FBUzs7WUFDM0IsT0FBUTtnQkFDb0MsS0FBSzs7Z0JBQWpELE9BQVEsUUFBTyxJQUFJLFdBQVcsTUFBTTs7WUFFcEMsTUFBTSxLQUFLLE1BQU0sS0FBSyxJQUFJLFFBQVEsTUFBTTtZQUN4QyxLQUFDLEtBQUssS0FBSyxJQUFJO1lBQ2YsS0FBQyxJQUFJLEtBQU07WUFFWCxTQUFTLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRyxNQUFNLEtBQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxjQUFJLElBQUksd0JBQUssTUFBTTtnQkFDckIsSUFBSTs7Z0JBQXpDLEtBQUssTUFBTSxFQUFFLEVBQUUsRUFBRSxJQUFFLEVBQUUsR0FBRyxNQUFNOztZQUM5QixLQUFLLE1BQU0sRUFBRSxJQUFFLEVBQUUsRUFBRSxFQUFFLEdBQUcsTUFBTTtnQkFDTyxLQUFLOztnQkFBMUMsS0FBSyxNQUFNLEVBQUUsSUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHLE1BQU07O1lBQzlCLE9BQU8sS0FBSzs7c0JBRU07O1lBQXRCLFNBQVM7O1FBQ1QsS0FBQyxNQUFNLE9BQU8sVUFBVTtRQUN4QixLQUFDLE1BQU0sVUFBVTtlQUNqQixLQUFDLE1BQU07OztzQkFFWCxxQkFBUTs7ZUFBSyxLQUFDLE1BQU07OztzQkFFcEIsc0JBQVM7Ozs7UUFFTCxPQUFPLEtBQUMsTUFBTTthQUNGLFNBQVEsS0FBSzs7OztpQkFDdkIsRUFBRSxLQUFDLElBQUksS0FBRyxFQUFFLE1BQU0sUUFBUSxLQUFLLElBQUksT0FBTzs7O3NCQUVoRDs7OztRQUVJLFFBQVEsS0FBQyxNQUFNO1FBQ2YsTUFBUSxLQUFDLE1BQU0sRUFBRSxLQUFLO1FBQ3RCLE9BQVEsTUFBTSxTQUFTO2FBRW5CLElBQUssaUJBQVUsS0FBQyxNQUFNLE9BQU8sTUFBSSxNQUFNOztZQUN2QyxPQUFPLEtBQUMsTUFBTTtpQkFDRixLQUFLOztnQkFBakI7O1lBQ0EsU0FBUyxNQUFNLFFBQVEsS0FBSyxJQUFJO1lBQ2hDLE1BQU0sSUFBSSxFQUFFLElBQUUsSUFBSSxVQUFVLE1BQU0sT0FBTyxHQUFHO1lBQzVDLE1BQU0sSUFBSSxLQUFDLEtBQUssR0FBRyxJQUFFLElBQUksVUFBVSxNQUFNLE9BQU8sR0FBRzs7OztzQkFFM0Qsd0JBQVcsS0FBSTs7OztZQUVSLFFBQU87O2NBQ0wsRUFBRSxLQUFLLEtBQUMsTUFBTTtZQUNmLE9BQVEsS0FBQyxNQUFNO2lCQUNaLGVBQUEsS0FBTSxvQkFBUSxLQUFDOztnQkFDZCxLQUFDLE9BQU8sS0FBSzt1QkFDWDs7O2VBRVY7OztXQTNHUDs7O2VBNkdNIn0=
