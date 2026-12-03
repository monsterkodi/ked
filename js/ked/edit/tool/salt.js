var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}}

var salt

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

import salter from "../../../kxk/salter.js"


salt = (function ()
{
    function salt ()
    {}

    salt["isSaltedLine"] = function (line)
    {
        var c, i, segs, trimmed

        segs = kseg(line)
        i = 0
        var list = [' ','#',' ']
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            c = list[_a_]
            while (segs[i] === c)
            {
                i += 1
            }
        }
        if (!segs[i] || !(_k_.in(segs[i],'█0')))
        {
            return
        }
        trimmed = kseg.trim(kseg.trim(kseg.trim(line),'#'))
        if (_k_.in(trimmed[0],'█0'))
        {
            return kseg.collectGraphemes(trimmed).length <= 3
        }
    }

    salt["findPositionsForSaltInsert"] = function (lines, pos)
    {
        var ey, posl, sy, y

        y = pos[1]
        if (!this.isSaltedLine(lines[y]))
        {
            return
        }
        sy = y
        while (this.isSaltedLine(lines[sy - 1]))
        {
            sy -= 1
            if (y - sy >= 4)
            {
                break
            }
        }
        ey = y
        while (this.isSaltedLine(lines[ey + 1]))
        {
            ey += 1
            if (ey - sy >= 4)
            {
                break
            }
        }
        posl = []
        if (ey - sy >= 4)
        {
            for (y = sy; y <= sy + 4; y++)
            {
                posl.push([pos[0],y])
            }
        }
        return posl
    }

    salt["insertAsciiHeaderForPositionsAndRanges"] = function (lines, posl, ranges)
    {
        var indt, salt, text

        if (_k_.empty(ranges))
        {
            ranges = posl.map((function (p)
            {
                return this.rangeOfClosestWordToPos(lines,p)
            }).bind(this))
        }
        text = this.joinLines(this.textForLineRanges(lines,ranges),' ')
        if (_k_.empty(text))
        {
            return [lines,posl,[]]
        }
        indt = _k_.lpad(this.lineIndentAtPos(lines,posl[0]))
        salt = salter(text,{prepend:indt + '# '}) + '\n'
        ;[lines,posl] = this.insertTextAtPositions(lines,salt,[[0,posl[0][1]]])
        return [lines,posl,[]]
    }

    return salt
})()

export default salt;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2FsdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvZWRpdC90b29sL3NhbHQua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBTTs7T0FDQSxhQUFOOzs7QUFFWixRQUFEOzs7OztJQUVJLE1BQUMsMkJBQWM7Ozs7UUFFWCxPQUFPLEtBQUs7UUFDWixJQUFJO29CQUNNLElBQUksSUFBSTs7O1lBQWQ7bUJBQ00sS0FBSyxPQUFNOztnQkFBSSxLQUFLOzs7YUFDckIsS0FBSyxlQUFNLEtBQUssR0FBVTs7OztRQUVuQyxVQUFVLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLE1BQU07bUJBQzNDLFFBQVEsR0FBTTs7bUJBQ2IsS0FBSyxpQkFBaUIsU0FBUyxVQUFVOzs7O0lBRWpELE1BQUMseUNBQTRCLE9BQU07Ozs7UUFFL0IsSUFBSSxJQUFJO2FBQ0MsS0FBQyxhQUFhLE1BQU07Ozs7UUFFN0IsS0FBSztlQUNDLEtBQUMsYUFBYSxNQUFNLEtBQUc7O1lBQ3pCLE1BQU07Z0JBQ0csSUFBRSxNQUFNOztnQkFBakI7OztRQUVKLEtBQUs7ZUFDQyxLQUFDLGFBQWEsTUFBTSxLQUFHOztZQUN6QixNQUFNO2dCQUNHLEtBQUcsTUFBTTs7Z0JBQWxCOzs7UUFFSjtZQUNHLEtBQUcsTUFBTTs7aUJBQ0osSUFBSyxTQUFJLEtBQUc7O2dCQUNaLEtBQUssTUFBTSxJQUFJLEdBQUc7OztlQUMxQjs7O0lBRUosTUFBQyxxREFBd0MsT0FBTSxNQUFLOzs7O3NCQUV2Qzs7WUFDTCxTQUFTLEtBQUssZUFBSzs7dUJBQU0sS0FBQyx3QkFBd0IsTUFBTTs7O1FBRTVELE9BQU8sS0FBQyxVQUFVLEtBQUMsa0JBQWtCLE1BQU0sUUFBUTtzQkFFeEI7O29CQUF4QixNQUFNOztRQUVULGdCQUFZLEtBQUMsZ0JBQWdCLE1BQU0sS0FBSztRQUV4QyxPQUFPLE9BQU8sTUFBSyxRQUFRLE9BQUssU0FBUTtVQUV2QyxNQUFNLFFBQVEsS0FBQyxzQkFBc0IsTUFBTSxPQUFPLEVBQUUsS0FBSyxHQUFHO2dCQUM1RCxNQUFNOzs7V0FqRGQ7OztlQW1ETSJ9
//# sourceURL=../../../../kode/ked/edit/tool/salt.kode
