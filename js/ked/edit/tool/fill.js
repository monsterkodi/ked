var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }}

var fill


fill = (function ()
{
    function fill ()
    {}

    fill["pattern"] = function (node, region)
    {
        var cells, i, n, out, rng, row, width, _5_40_

        cells = Array.from(((_5_40_=node.pattern) != null ? _5_40_ : ''))
        if (_k_.empty(cells))
        {
            return fill.blanks(region)
        }
        n = cells.length
        out = []
        var list = _k_.list(region)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rng = list[_a_]
            width = rng[2] - rng[0]
            if (width <= 0)
            {
                out.push('')
                continue
            }
            row = ''
            for (i = 0; i < width; i++)
            {
                row += cells[((rng[0] + i) % n + n) % n]
            }
            out.push(row)
        }
        return out
    }

    fill["intersect"] = function (a, b)
    {
        var a1, a2, b1, b2, out, x1, x2

        out = []
        var list = _k_.list(a)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            a1 = list[_a_][0]
            a2 = list[_a_][1]
            var list1 = _k_.list(b)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                b1 = list1[_b_][0]
                b2 = list1[_b_][1]
                x1 = _k_.max(a1,b1)
                x2 = _k_.min(a2,b2)
                if (x1 < x2)
                {
                    out.push([x1,x2])
                }
            }
        }
        return out.sort(function (p, q)
        {
            return p[0] - q[0]
        })
    }

    fill["bands"] = function (node, region, rect)
    {
        var b, k, out, rng, rows, scale, spans, x1, x2, y, _41_37_, _53_28_, _56_56_

        scale = _k_.max(1,parseInt(((_41_37_=node.scale) != null ? _41_37_ : 1)))
        rows = {}
        var list = _k_.list(region)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rng = list[_a_]
            if (!(rows[rng[1]] != null))
            {
                rows[rng[1]] = []
            }
            rows[rng[1]].push([rng[0],rng[2]])
        }
        out = []
        for (b = 0; b < Math.floor(rect.h / scale); b++)
        {
            y = rect.y + b * scale
            spans = ((_53_28_=rows[y]) != null ? _53_28_ : [])
            for (k = 1; k < scale; k++)
            {
                spans = fill.intersect(spans,(((_56_56_=rows[y + k]) != null ? _56_56_ : [])))
            }
            var list1 = _k_.list(spans)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                x1 = list1[_b_][0]
                x2 = list1[_b_][1]
                if (x2 - x1 >= scale)
                {
                    out.push([y,x1,x2])
                }
            }
        }
        return out
    }

    fill["fillBlank"] = function (width)
    {
        var row

        row = []
        while (row.length < width)
        {
            row.push(' ')
        }
        return row.join('')
    }

    fill["fillBlanks"] = function (region)
    {
        var out, rng

        out = []
        var list = _k_.list(region)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rng = list[_a_]
            out.push('')
        }
        return out
    }

    return fill
})()

export default fill;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlsbC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC90b29sL2ZpbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7QUFBQyxRQUFEOzs7OztJQUVJLE1BQUMsc0JBQVMsTUFBSzs7OztRQUVYLFFBQVEsTUFBTSxjQUFLLEtBQUssNEJBQVU7c0JBQ0g7O21CQUE3QixLQUFLLE9BQU87O1FBRWQsSUFBSSxNQUFNO1FBQ1Y7NEJBRVc7OztZQUFQO1lBRUEsUUFBUSxJQUFJLEtBQUssSUFBSTtnQkFFbEIsU0FBUzs7Z0JBQ1IsSUFBSSxLQUFLO2dCQUNUOztZQUVKLE1BQU07aUJBQ0YsSUFBSyxPQUFJOztnQkFDVCxPQUFPLFFBQVEsSUFBSSxLQUFLLEtBQUssSUFBSSxLQUFLOztZQUUxQyxJQUFJLEtBQUs7O2VBRWI7OztJQUVKLE1BQUMsd0JBQVcsR0FBRTs7OztRQUVWOzRCQUVlOzs7WUFBVjtZQUFHO2lDQUNXOzs7Z0JBQVY7Z0JBQUc7Z0JBQ0osYUFBUyxHQUFHO2dCQUNaLGFBQVMsR0FBRztvQkFDUSxLQUFLOztvQkFBekIsSUFBSSxNQUFNLEdBQUc7Ozs7ZUFFckIsSUFBSSxlQUFNLEdBQUU7O21CQUFNLEVBQUUsS0FBSyxFQUFFOzs7O0lBRS9CLE1BQUMsb0JBQU8sTUFBSyxRQUFPOzs7O1FBRWhCLGdCQUFZLHFCQUFNLEtBQUssMkJBQVE7UUFDL0I7NEJBRVc7OztZQUFQO2tCQUN5QixLQUFLLElBQUk7O2dCQUFsQyxLQUFLLElBQUk7O1lBQ1QsS0FBSyxJQUFJLElBQUksTUFBTSxJQUFJLEdBQUcsSUFBSTs7UUFFbEM7YUFFSSxJQUFLLGtCQUFVLEtBQUssSUFBSTs7WUFFeEIsSUFBUSxLQUFLLElBQUksSUFBRTtZQUNuQixrQkFBUSxLQUFLO2lCQUVULElBQUssT0FBSTs7Z0JBQ1QsUUFBUSxLQUFLLFVBQVUsaUJBQU8sS0FBSyxJQUFFOztpQ0FFMUI7OztnQkFBVjtnQkFBRztvQkFDa0IsS0FBSyxNQUFNOztvQkFBakMsSUFBSSxNQUFNLEVBQUUsR0FBRzs7OztlQUV2Qjs7O0lBRUosTUFBQyx3QkFBVzs7OztRQUVSO2VBQ00sSUFBSSxTQUFTOztZQUNmLElBQUksS0FBSzs7ZUFDYixJQUFJLEtBQUs7OztJQUViLE1BQUMseUJBQVk7Ozs7UUFFVDs0QkFDVzs7O1lBQVA7WUFDQSxJQUFJLEtBQUs7O2VBQ2I7OztXQTFFUDs7O2VBNEVNIn0=
//# sourceURL=../../../../kode/ked/edit/tool/fill.kode
