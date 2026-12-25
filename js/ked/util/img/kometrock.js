var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var kometrock

import kometmap from "../kometmap.js"

import sprite from "./sprite.js"


kometrock = (function ()
{
    function kometrock ()
    {}

    kometrock["GRID"] = 60
    kometrock["TONE"] = [66,65,63]
    kometrock["DEPTH"] = 0.6
    kometrock["SOFT"] = 2.2
    kometrock["CRATERS"] = [[2.6,0.67,0.22,0.45],[1.1,0.55,0.18,0.42],[0.45,0.37,0.2,0.44]]
    kometrock["sun"] = function (span)
    {
        return {ambient:0.02,sun:1.5,dark:0.8,hard:10 * span,steps:120,grid:this.GRID * span,drop:0.7 / (this.GRID * span),flare:0,smooth:true}
    }

    kometrock["field"] = function (span, seed)
    {
        return this.CRATERS.map(function (layer, index)
        {
            var cell, chance, count, high, i, j, list, low, r, s, x, y

            ;[cell,chance,low,high] = layer
            count = Math.ceil(span / cell) + 2
            list = []
            for (j = 0; j < count; j++)
            {
                for (i = 0; i < count; i++)
                {
                    s = seed * 7 + index * 50
                    if (sprite.hash(i,j,s) > chance)
                    {
                        list.push(null)
                        continue
                    }
                    x = (i - 1 + sprite.hash(i,j,s + 1)) * cell - span / 2
                    y = (j - 1 + sprite.hash(i,j,s + 2)) * cell - span / 2
                    r = cell * (low + (high - low) * sprite.hash(i,j,s + 3) ** 2)
                    list.push({x:x,y:y,r:r})
                }
            }
            return {cell:cell,count:count,list:list}
        })
    }

    kometrock["crater"] = function (q)
    {
        var h, rim, w

        rim = (q - 1) / (0.22 + 0.12 * this.SOFT)
        h = 0.1 * Math.exp(-rim * rim)
        if (q >= 1)
        {
            return h
        }
        w = 1 - q * q
        return h - 0.34 * (w * (1.9 - 0.9 * w)) ** (1 + this.SOFT)
    }

    kometrock["height"] = function (field, span, x, y)
    {
        var c, cell, count, dx, dy, gx, gy, h, i, j, layer, list, q

        h = 0
        var list1 = _k_.list(field)
        for (var _a_ = 0; _a_ < list1.length; _a_++)
        {
            layer = list1[_a_]
            ;({cell, count, list} = layer)
            gx = Math.floor((x + span / 2) / cell) + 1
            gy = Math.floor((y + span / 2) / cell) + 1
            var list2 = [gy - 1,gy,gy + 1]
            for (var _b_ = 0; _b_ < list2.length; _b_++)
            {
                j = list2[_b_]
                if (j < 0 || j >= count)
                {
                    continue
                }
                var list3 = [gx - 1,gx,gx + 1]
                for (var _c_ = 0; _c_ < list3.length; _c_++)
                {
                    i = list3[_c_]
                    if (i < 0 || i >= count)
                    {
                        continue
                    }
                    c = list[j * count + i]
                    if (!c)
                    {
                        continue
                    }
                    dx = x - c.x
                    dy = y - c.y
                    q = (dx * dx + dy * dy) / (c.r * c.r)
                    if (q < 4.4)
                    {
                        h += c.r * this.crater(Math.sqrt(q))
                    }
                }
            }
        }
        return h
    }

    kometrock["paint"] = function (size, name, span, seed, shape)
    {
        var field, spot

        field = this.field(span,seed)
        spot = (function (u, v)
        {
            var dome, solid

            ;[dome,solid] = shape(u,v)
            return [this.TONE,dome + this.DEPTH * this.height(field,span,u * span,v * span) / span,0,0,solid]
        }).bind(this)
        return sprite.relief(size,name,spot,1,0,this.sun(span))
    }

    kometrock["ground"] = function (size, span)
    {
        return this.paint(size,'ground',span,3,(function (u, v)
        {
            var d, r

            r = 0.28 / span
            d = sprite.box(u,v,0.49,0.49,_k_.min(0.1,r))
            return [0,_k_.clamp(0,1,0.5 - d * size)]
        }).bind(this))
    }

    kometrock["outline"] = function (x, y, r, shape)
    {
        var a, b, one, two

        ;[one,two] = kometmap.SHAPES[shape]
        a = sprite.box(x,y,one[0] + 0.5,one[1] + 0.5,r)
        b = sprite.box(x,y,two[0] + 0.5,two[1] + 0.5,r)
        return _k_.max(r,_k_.min(a,b)) - Math.hypot(_k_.max(0,r - a),_k_.max(0,r - b))
    }

    kometrock["asteroid"] = function (size, span, seed, shape)
    {
        return this.paint(size,'asteroid',span,seed,(function (u, v)
        {
            var d, t

            d = this.outline(u * span,v * span,0.28,shape)
            t = _k_.clamp(0,1,-d / 0.12)
            return [0.05 * Math.sqrt(1 - (1 - t) * (1 - t)) / span,_k_.clamp(0,1,0.5 - d * size / span)]
        }).bind(this))
    }

    return kometrock
})()

export default kometrock;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRyb2NrLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC91dGlsL2ltZy9rb21ldHJvY2sua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFVLGVBQUE7O09BQ0EsYUFBQTs7O0FBRVQsYUFBRDs7Ozs7SUFFSSxXQUFDLFNBQU07SUFDUCxXQUFDLFVBQU8sR0FBRyxHQUFHO0lBRWQsV0FBQyxVQUFPO0lBQ1IsV0FBQyxTQUFPO0lBRVIsV0FBQyxjQUFXLElBQUksS0FBSyxLQUFLLE9BQU8sSUFBSSxLQUFLLEtBQUssT0FBTyxLQUFLLEtBQUssSUFBSTtJQUVwRSxXQUFDLGtCQUFLOztnQkFBUyxRQUFRLEtBQUssSUFBSSxJQUFJLEtBQUssSUFBSSxLQUFLLEtBQUcsS0FBSyxNQUFNLElBQUksS0FBSyxLQUFDLE9BQUssS0FBSyxLQUFLLE9BQUssS0FBQyxPQUFLLE1BQU0sTUFBTSxFQUFFLE9BQU87OztJQUV6SCxXQUFDLG9CQUFPLE1BQUs7O2VBRVQsS0FBQyxRQUFRLGNBQUssT0FBTTs7OztjQUVmLEtBQUssT0FBTyxJQUFJLFFBQVE7WUFDekIsUUFBUSxLQUFLLEtBQUssT0FBSyxRQUFNO1lBQzdCO2lCQUVJLElBQUssT0FBSTs7cUJBQ0wsSUFBSyxPQUFJOztvQkFDVCxJQUFJLE9BQUssSUFBRSxRQUFNO3dCQUNkLE9BQU8sS0FBSyxFQUFFLEVBQUUsS0FBSzs7d0JBQ3BCLEtBQUssS0FBSzt3QkFDVjs7b0JBQ0osS0FBSyxJQUFFLElBQUUsT0FBTyxLQUFLLEVBQUUsRUFBRSxJQUFFLE1BQUksT0FBSyxPQUFLO29CQUN6QyxLQUFLLElBQUUsSUFBRSxPQUFPLEtBQUssRUFBRSxFQUFFLElBQUUsTUFBSSxPQUFLLE9BQUs7b0JBQ3pDLElBQUksUUFBTSxPQUFLLE9BQUssT0FBSyxPQUFPLEtBQUssRUFBRSxFQUFFLElBQUUsTUFBSTtvQkFDL0MsS0FBSyxNQUFNLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRTs7O29CQUU1QixLQUFLLEtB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
