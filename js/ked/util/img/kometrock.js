var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var kometrock

import sprite from "./sprite.js"


kometrock = (function ()
{
    function kometrock ()
    {}

    kometrock["GRID"] = 60
    kometrock["TONE"] = [66,65,63]
    kometrock["CRATERS"] = {some:[[2.6,0.8,0.22,0.46],[1.1,0.7,0.18,0.42],[0.45,0.5,0.18,0.42]],few:[[3.2,0.6,0.18,0.36],[1.3,0.35,0.16,0.36],[0.6,0.18,0.18,0.36]],many:[[2.6,0.8,0.22,0.42],[1,0.9,0.2,0.44],[0.45,0.85,0.2,0.44],[0.22,0.6,0.2,0.42]]}
    kometrock["LOOKS"] = [{name:'coal',text:'as before',craters:'some',depth:1.1,soft:0,hard:80,dark:1},{name:'worn',text:'same, soft rims',craters:'some',depth:1.1,soft:1,hard:40,dark:1},{name:'shallow',text:'same, half as deep',craters:'some',depth:0.55,soft:1,hard:40,dark:1},{name:'lonely',text:'few craters, soft rims',craters:'few',depth:0.9,soft:1,hard:40,dark:1},{name:'crowded',text:'many, soft rims',craters:'many',depth:0.8,soft:1,hard:40,dark:1},{name:'velvet',text:'few, shallow, softest',craters:'few',depth:0.6,soft:2.2,hard:10,dark:0.8}]
    kometrock["sun"] = function (look, span)
    {
        var dark, hard

        ;({hard, dark} = this.LOOKS[look - 1])
        return {ambient:0.02,sun:1.5,dark:dark,hard:hard * span,steps:120,grid:this.GRID * span,drop:0.7 / (this.GRID * span),flare:0,smooth:true}
    }

    kometrock["field"] = function (look, span, seed)
    {
        return this.CRATERS[this.LOOKS[look - 1].craters].map(function (layer, index)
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

    kometrock["crater"] = function (q, soft)
    {
        var h, rim, w

        rim = (q - 1) / (0.22 + 0.12 * soft)
        h = 0.1 * Math.exp(-rim * rim)
        if (q >= 1)
        {
            return h
        }
        w = 1 - q * q
        return h - 0.34 * (w * (1.9 - 0.9 * w)) ** (1 + soft)
    }

    kometrock["height"] = function (field, span, soft, x, y)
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
                        h += c.r * this.crater(Math.sqrt(q),soft)
                    }
                }
            }
        }
        return h
    }

    kometrock["paint"] = function (size, name, look, span, seed, shape)
    {
        var depth, field, soft, spot

        field = this.field(look,span,seed)
        ;({depth, soft} = this.LOOKS[look - 1])
        spot = (function (u, v)
        {
            var dome, solid

            ;[dome,solid] = shape(u,v)
            return [this.TONE,dome + depth * this.height(field,span,soft,u * span,v * span) / span,0,0,solid]
        }).bind(this)
        return sprite.relief(size,name,spot,1,0,this.sun(look,span))
    }

    kometrock["ground"] = function (size, span, look)
    {
        return this.paint(size,'ground',look,span,3,(function (u, v)
        {
            var d, r

            r = 0.28 / span
            d = sprite.box(u,v,0.49,0.49,_k_.min(0.1,r))
            return [0,_k_.clamp(0,1,0.5 - d * size)]
        }).bind(this))
    }

    kometrock["asteroid"] = function (size, span, seed, look)
    {
        return this.paint(size,'asteroid',look,span,seed,(function (u, v)
        {
            var cos, edge, r, sin

            r = Math.hypot(u,v)
            cos = u / _k_.max(r,0.0001)
            sin = v / _k_.max(r,0.0001)
            edge = 0.445 + 0.07 * (sprite.noise(cos * 1.6 + 5,sin * 1.6 + 5,seed) - 0.5) + 0.022 * (sprite.noise(cos * 6 + 9,sin * 6 + 9,seed) - 0.5)
            return [0.13 * Math.sqrt(_k_.max(0,1 - (r / edge) ** 6)),_k_.clamp(0,1,(edge - r) * size + 0.5)]
        }).bind(this))
    }

    return kometrock
})()

export default kometrock;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRyb2NrLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC91dGlsL2ltZy9rb21ldHJvY2sua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFNLGFBQUE7OztBQUVMLGFBQUQ7Ozs7O0lBRUksV0FBQyxTQUFNO0lBQ1AsV0FBQyxVQUFPLEdBQUcsR0FBRztJQUVkLFdBQUMsYUFDRyxPQUFRLElBQUksSUFBSSxLQUFLLE9BQU8sSUFBSSxJQUFLLEtBQUssT0FBTyxLQUFLLElBQUssS0FBSyxPQUNoRSxNQUFRLElBQUksSUFBSSxLQUFLLE9BQU8sSUFBSSxLQUFLLEtBQUssT0FBTyxJQUFLLEtBQUssS0FBSyxPQUNoRSxPQUFRLElBQUksSUFBSSxLQUFLLE9BQU8sRUFBSSxJQUFLLElBQUssT0FBTyxLQUFLLEtBQUssSUFBSyxPQUFPLEtBQUssSUFBSSxJQUFJO0lBR3hGLFdBQUMsWUFDSSxLQUFLLE9BQVUsS0FBSyxZQUF5QixRQUFRLE9BQU8sTUFBTSxJQUFLLEtBQUssRUFBSSxLQUFLLEdBQUcsS0FBSyxJQUM3RixLQUFLLE9BQVUsS0FBSyxrQkFBeUIsUUFBUSxPQUFPLE1BQU0sSUFBSyxLQUFLLEVBQUksS0FBSyxHQUFHLEtBQUssSUFDN0YsS0FBSyxVQUFVLEtBQUsscUJBQXlCLFFBQVEsT0FBTyxNQUFNLEtBQUssS0FBSyxFQUFJLEtBQUssR0FBRyxLQUFLLElBQzdGLEtBQUssU0FBVSxLQUFLLHlCQUF5QixRQUFRLE1BQU8sTUFBTSxJQUFLLEtBQUssRUFBSSxLQUFLLEdBQUcsS0FBSyxJQUM3RixLQUFLLFVBQVUsS0FBSyxrQkFBeUIsUUFBUSxPQUFPLE1BQU0sSUFBSyxLQUFLLEVBQUksS0FBSyxHQUFHLEtBQUssSUFDN0YsS0FBSyxTQUFVLEtBQUssd0JBQXlCLFFBQVEsTUFBTyxNQUFNLElBQUssS0FBSyxJQUFJLEtBQUssR0FBRyxLQUFLO0lBR2xHLFdBQUMsa0JBQUssTUFBSzs7OztXQUVOLE1BQUssUUFBUSxLQUFDLE1BQU0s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
