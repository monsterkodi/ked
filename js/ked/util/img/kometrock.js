var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var kometrock

import kometlooks from "./kometlooks.js"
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

    kometrock["outline"] = function (x, y, r)
    {
        var a, b

        a = sprite.box(x,y,2.5,1.5,r)
        b = sprite.box(x,y,1.5,2.5,r)
        return _k_.max(r,_k_.min(a,b)) - Math.hypot(_k_.max(0,r - a),_k_.max(0,r - b))
    }

    kometrock["asteroid"] = function (size, span, seed, look)
    {
        var dome, groove, margin, plateau, rough, round, tall, wide

        ;({round, margin, rough, wide, tall, groove, plateau, dome} = kometlooks.LOOKS[look - 1])
        return this.paint(size,'asteroid',span,seed,(function (u, v)
        {
            var d, e, g, h, t, x, y

            x = u * span
            y = v * span
            e = this.outline(x,y,round)
            d = e - margin
            if (rough)
            {
                d += rough * (sprite.noise(x * 1.1 + 20,y * 1.1 + 20,seed) - 0.5 + 0.35 * (sprite.noise(x * 4 + 20,y * 4 + 20,seed) - 0.5))
            }
            t = _k_.clamp(0,1,-d / wide)
            h = tall * Math.sqrt(1 - (1 - t) * (1 - t))
            if (dome)
            {
                h -= dome * (x * x + y * y) / 9
            }
            if (plateau)
            {
                h += 0.07 * _k_.clamp(0,1,-e / 0.07)
            }
            if (groove)
            {
                g = _k_.min(Math.abs(x - 0.5 - Math.round(x - 0.5)),Math.abs(y - 0.5 - Math.round(y - 0.5)))
                h -= 0.035 * Math.exp(-g * g / 0.0008)
            }
            return [h / span,_k_.clamp(0,1,0.5 - d * size / span)]
        }).bind(this))
    }

    return kometrock
})()

export default kometrock;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRyb2NrLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC91dGlsL2ltZy9rb21ldHJvY2sua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFNLGlCQUFBO09BQVcsYUFBQTs7O0FBRWhCLGFBQUQ7Ozs7O0lBRUksV0FBQyxTQUFNO0lBQ1AsV0FBQyxVQUFPLEdBQUcsR0FBRztJQUVkLFdBQUMsVUFBTztJQUNSLFdBQUMsU0FBTztJQUVSLFdBQUMsY0FBVyxJQUFJLEtBQUssS0FBSyxPQUFPLElBQUksS0FBSyxLQUFLLE9BQU8sS0FBSyxLQUFLLElBQUk7SUFFcEUsV0FBQyxrQkFBSzs7Z0JBQVMsUUFBUSxLQUFLLElBQUksSUFBSSxLQUFLLElBQUksS0FBSyxLQUFHLEtBQUssTUFBTSxJQUFJLEtBQUssS0FBQyxPQUFLLEtBQUssS0FBSyxPQUFLLEtBQUMsT0FBSyxNQUFNLE1BQU0sRUFBRSxPQUFPOzs7SUFFekgsV0FBQyxvQkFBTyxNQUFLOztlQUVULEtBQUMsUUFBUSxjQUFLLE9BQU07Ozs7Y0FFZixLQUFLLE9BQU8sSUFBSSxRQUFRO1lBQ3pCLFFBQVEsS0FBSyxLQUFLLE9BQUssUUFBTTtZQUM3QjtpQkFFSSxJQUFLLE9BQUk7O3FCQUNMLElBQUssT0FBSTs7b0JBQ1QsSUFBSSxPQUFLLElBQUUsUUFBTTt3QkFDZCxPQUFPLEtBQUssRUFBRSxFQUFFLEtBQUs7O3dCQUNwQixLQUFLLEtBQUs7d0JBQ1Y7O29CQUNKLEtBQUssSUFBRSxJQUFFLE9BQU8sS0FBSyxFQUFFLEVBQUUsSUFBRSxNQUFJLE9BQUssT0FBSztvQkFDekMsS0FBSyxJQUFFLElBQUUsT0FBTyxLQUFLLEVBQUUsRUFBRSxJQUFFLE1BQUksT0FBSyxPQUFLO29CQUN6QyxJQUFJLFFBQU0sT0FBSyxPQUFLLE9BQUssT0FBTyxLQUFLLEVBQUUsRUFBRSxJQUFFLE1BQUk7b0JBQy9DLEtBQUssTUFBTSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUU7OztvQkFFNUIsS0FBSyxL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
