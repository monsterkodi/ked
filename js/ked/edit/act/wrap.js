var _k_ = {max: function () { var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, min: function () { var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

export default function ()
{
    return {wrapStarts:(function (line, cells, cols, word, indent = 0)
    {
        var brk, gi, limit, start, starts

        starts = [0]
        brk = -1
        limit = cols
        for (gi = 0; gi < line.length; gi++)
        {
            if (cells[gi + 1] - cells[starts.slice(-1)[0]] > limit && gi > starts.slice(-1)[0])
            {
                limit = _k_.max(1,cols - indent)
                start = gi
                if (word && brk > starts.slice(-1)[0])
                {
                    start = brk
                }
                if (cells[gi + 1] - cells[start] > limit)
                {
                    start = gi
                }
                starts.push(start)
                brk = -1
            }
            if (word && _k_.in(line[gi],[' ','\t']))
            {
                brk = gi + 1
            }
        }
        return starts
    }).bind(this),wrapLayout:(function (line, cells, cols, word, indent = 0)
    {
        indent = _k_.min(indent,parseInt(cols / 2))
        return {starts:this.wrapStarts(line,cells,cols,word,indent),cells:cells,indent:indent,len:line.length}
    }).bind(this),wrapRowEnd:(function (layout, k)
    {
        if (k + 1 < layout.starts.length)
        {
            return layout.starts[k + 1]
        }
        return layout.len
    }).bind(this),wrapRowIndent:(function (layout, k)
    {
        return (k > 0 ? layout.indent : 0)
    }).bind(this),wrapRowOf:(function (layout, x, dy = 0)
    {
        var k, starts

        starts = layout.starts
        k = starts.length - 1
        while (k > 0 && starts[k] > x)
        {
            k -= 1
        }
        if (dy < 0 && k > 0 && starts[k] === x)
        {
            k -= 1
        }
        return k
    }).bind(this),wrapCell:(function (layout, x, dx = 0, dy = 0)
    {
        var cells, col, k, len, starts

        ;({starts, cells, len} = layout)
        k = this.wrapRowOf(layout,x,dy)
        col = this.wrapRowIndent(layout,k) + cells[_k_.min(x,len)] - cells[starts[k]] + _k_.max(0,x - len) + dx
        return [col,k]
    }).bind(this),wrapPos:(function (layout, k, col)
    {
        var base, c, cells, e, gi, len, s, starts

        ;({starts, cells, len} = layout)
        k = _k_.clamp(0,starts.length - 1,k)
        s = starts[k]
        e = this.wrapRowEnd(layout,k)
        base = this.wrapRowIndent(layout,k)
        if (col < base)
        {
            return [s,col - base,0]
        }
        c = col - base + cells[s]
        gi = s
        while (gi < e && cells[gi + 1] <= c)
        {
            gi += 1
        }
        if (gi < e)
        {
            return [gi,0,0]
        }
        if (k === starts.length - 1)
        {
            return [len + c - cells[len],0,0]
        }
        return [e,c - cells[e],-1]
    }).bind(this),wrapIndent:(function (line, cols, clss, md)
    {
        var gi, i, indent, n

        gi = this.skipBlanks(line,0)
        if (clss)
        {
            while (true)
            {
                n = this.markerLength(line,gi,clss,md)
                if (n === 0)
                {
                    break
                }
                gi = this.skipBlanks(line,gi + n)
            }
        }
        indent = 0
        for (i = 0; i < gi; i++)
        {
            indent += _k_.max(1,kseg.segWidth(line[i]))
        }
        if (!(cols != null))
        {
            return indent
        }
        return _k_.min(indent,parseInt(cols / 2))
    }).bind(this),skipBlanks:(function (line, gi)
    {
        while (gi < line.length && _k_.in(line[gi],[' ','\t']))
        {
            gi += 1
        }
        return gi
    }).bind(this),markerLength:(function (line, gi, clss, md)
    {
        var c, n, words, _121_21_, _140_53_

        if (gi >= line.length)
        {
            return 0
        }
        c = ((_121_21_=clss(gi)) != null ? _121_21_ : '')
        words = c.split(' ')
        if (_k_.in('punct',words) && words.some(function (w)
            {
                return w === 'comment' || /^(li|h)\d$/.test(w)
            }))
        {
            n = 1
            while (gi + n < line.length && clss(gi + n) === c)
            {
                n += 1
            }
            return n
        }
        if (_k_.in('comment',words) && line[gi] === '*')
        {
            return 1
        }
        if (!md)
        {
            return 0
        }
        if (line[gi] === '>' && _k_.in('punct',words))
        {
            return 1
        }
        if (_k_.in(line[gi],['-','*','+']) && line[gi + 1] === ' ')
        {
            return 1
        }
        if (line[gi] === '[' && _k_.in(line[gi + 1],[' ','x','X']) && line[gi + 2] === ']')
        {
            return 3
        }
        if (_k_.in('number',words))
        {
            n = 1
            while (gi + n < line.length && (((_140_53_=clss(gi + n)) != null ? _140_53_ : '')).split(' ').includes('number'))
            {
                n += 1
            }
            if (_k_.in(line[gi + n],['.',')']) && line[gi + n + 1] === ' ')
            {
                return n + 1
            }
        }
        return 0
    }).bind(this)}
};

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid3JhcC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC9hY3Qvd3JhcC5rb2RlIl0sIm1hcHBpbmdzIjoiOztPQUFhLFVBQUE7SUFBTTs7OztZQVNmLHNCQUFZLE1BQUssT0FBTSxNQUFLLE1BQUssU0FBTzs7OztRQUVwQyxVQUFVO1FBQ1YsTUFBUztRQUNULFFBQVM7YUFFTCxLQUFNLFFBQUksS0FBSzs7Z0JBRVosTUFBTSxLQUFHLEtBQUssTUFBTSx1QkFBYyxTQUFVLEtBQUs7O2dCQUVoRCxnQkFBWSxFQUFFLE9BQUs7Z0JBQ25CLFFBQVE7b0JBQ08sUUFBUyxNQUFNOztvQkFBOUIsUUFBUTs7b0JBQ00sTUFBTSxLQUFHLEtBQUssTUFBTSxTQUFTOztvQkFBM0MsUUFBUTs7Z0JBRVIsT0FBTyxLQUFLO2dCQUNaLE1BQU07O2dCQUVJLGVBQVMsS0FBSyxLQUFRLElBQUk7O2dCQUF4QyxNQUFNLEtBQUc7OztlQUViO2tCQUVKLHNCQUFZLE1BQUssT0FBTSxNQUFLLE1BQUssU0FBTzs7UUFFcEMsaUJBQWEsZ0JBQVcsT0FBSztnQkFFN0IsT0FBUSxLQUFDLFdBQVcsS0FBSyxNQUFNLEtBQUssS0FBSyxRQUN6QyxNQUFRLE1BQ1IsT0FBUSxPQUNSLElBQVEsS0FBSztrQkFFakIsc0JBQVksUUFBTzs7WUFFUyxJQUFFLElBQUksT0FBTyxPQUFPOzttQkFBMUMsT0FBTyxPQUFPLElBQUU7O2VBQ2xCLE9BQU87a0JBRVgseUJBQWUsUUFBTzs7Z0JBQUssSUFBSSxJQUFJLE9BQU8sU0FBUztrQkFFbkQscUJBQVcsUUFBTyxHQUFFLEtBQUc7Ozs7UUFFbkIsU0FBUyxPQUFPO1FBQ2hCLElBQUksT0FBTyxTQUFPO2VBQ0wsSUFBSSxLQUFNLE9BQU8sS0FBSzs7WUFBbkMsS0FBSzs7WUFDSyxLQUFLLEtBQU0sSUFBSSxLQUFNLE9BQU8sT0FBTTs7WUFBNUMsS0FBSzs7ZUFDTDtrQkFFSixvQkFBVSxRQUFPLEdBQUUsS0FBRyxHQUFFLEtBQUc7Ozs7V0FFdEIsUUFBTyxPQUFNLE9BQU87UUFFckIsSUFBTSxLQUFDLFVBQVUsT0FBTyxFQUFFO1FBQzFCLE1BQU0sS0FBQyxjQUFjLE9BQU8sS0FBSyxjQUFVLEVBQUUsUUFBUSxNQUFNLE9BQU8sY0FBVSxFQUFFLElBQUUsT0FBTztnQkFFdEYsSUFBSTtrQkFFVCxtQkFBUyxRQUFPLEdBQUU7Ozs7V0FFYixRQUFPLE9BQU0sT0FBTztRQUVyQixjQUFhLEVBQUUsT0FBTyxTQUFPLEVBQUU7UUFDL0IsSUFBTyxPQUFPO1FBQ2QsSUFBTyxLQUFDLFdBQVcsT0FBTztRQUMxQixPQUFPLEtBQUMsY0FBYyxPQUFPO1lBRVQsTUFBTTs7b0JBQXZCLEVBQUUsTUFBSSxLQUFLOztRQUVkLElBQUssTUFBTSxPQUFPLE1BQU07UUFDeEIsS0FBSztlQUNTLEtBQUssS0FBTSxNQUFNLEtBQUcsTUFBTTs7WUFBeEMsTUFBTTs7WUFFUSxLQUFLOztvQkFBaEIsR0FBRyxFQUFFOztZQUN3QixNQUFLLE9BQU8sU0FBTzs7b0JBQWhELE1BQU0sSUFBSSxNQUFNLEtBQUssRUFBRTs7Z0JBRXpCLEVBQUUsSUFBRSxNQUFNLEdBQUc7a0JBT2xCLHNCQUFZLE1BQUssTUFBSyxNQUFLOzs7O1FBRXZCLEtBQUssS0FBQyxXQUFXLEtBQUs7WUFFbkI7O21CQUNPOztnQkFDRixJQUFJLEtBQUMsYUFBYSxLQUFLLEdBQUcsS0FBSztvQkFDdEIsTUFBSzs7b0JBQWQ7O2dCQUNBLEtBQUssS0FBQyxXQUFXLEtBQUssS0FBRzs7O1FBRWpDLFNBQVM7YUFDTCxJQUFLLE9BQUk7O1lBQ1Qsa0JBQWMsRUFBRSxLQUFLLFNBQVMsS0FBSzs7Y0FDdkI7O21CQUFkOzt1QkFDRSxnQkFBVyxPQUFLO2tCQUV4QixzQkFBWSxNQUFLOztlQUVQLEtBQUssS0FBSyxpQkFBVyxLQUFLLEtBQVEsSUFBSTs7WUFDeEMsTUFBTTs7ZUFDVjtrQkFPSix3QkFBYyxNQUFLLElBQUcsTUFBSzs7OztZQUVoQixNQUFNLEtBQUs7O21CQUFoQjs7UUFFRixlQUFJLEtBQUssMEJBQU07UUFDZixRQUFRLEVBQUUsTUFBTTttQkFFYixRQUFXLFVBQVUsTUFBTSxlQUFNOzt1QkFBTSxNQUFLLGFBQWEsYUFBYSxLQUFLOzs7WUFDMUUsSUFBSTttQkFDRSxLQUFHLElBQUksS0FBSyxVQUFXLEtBQUssS0FBRyxPQUFNOztnQkFDdkMsS0FBSzs7bUJBQ1A7O21CQUVDLFVBQWEsVUFBVSxLQUFLLFFBQU87O21CQUF4Qzs7YUFFUzs7bUJBQVQ7O1lBRUssS0FBSyxRQUFPLGNBQVEsUUFBVzs7bUJBQXBDOzttQkFDSyxLQUFLLEtBQVEsSUFBSSxJQUFJLFNBQVMsS0FBSyxLQUFHLE9BQU07O21CQUFqRDs7WUFDSyxLQUFLLFFBQU8sY0FBUSxLQUFLLEtBQUcsSUFBTyxJQUFJLElBQUksU0FBUyxLQUFLLEtBQUcsT0FBTTs7bUJBQXZFOzttQkFFQyxTQUFZOztZQUNYLElBQUk7bUJBQ0UsS0FBRyxJQUFJLEtBQUssc0JBQVksS0FBSyxLQUFHLHlCQUFLLEtBQUksTUFBTSxLQUFLLFNBQVM7O2dCQUMvRCxLQUFLOzt1QkFDQSxLQUFLLEtBQUcsSUFBTyxJQUFJLFNBQVMsS0FBSyxLQUFHLElBQUUsT0FBTTs7dUJBQW5ELElBQUU7OztlQUVSIn0=
//# sourceURL=../../../../kode/ked/edit/act/wrap.kode
