var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var kometrock

import sprite from "./sprite.js"


kometrock = (function ()
{
    function kometrock ()
    {}

    kometrock["GRID"] = 60
    kometrock["LOOKS"] = [{name:'dust',text:'few, shallow, soft',tone:150,light:{ambient:0.3,sun:0.95,dark:0.5,slope:0.87,hard:12},depth:0.6,craters:[[2.4,0.75,0.2,0.42],[0.9,0.45,0.15,0.38]]},{name:'luna',text:'all sizes, medium',tone:150,light:{ambient:0.12,sun:1.15,dark:0.85,slope:0.87,hard:30},depth:1,craters:[[2.6,0.8,0.22,0.46],[1.1,0.7,0.18,0.42],[0.45,0.6,0.18,0.42],[0.2,0.5,0.2,0.4]]},{name:'mare',text:'smooth plain, crisp rims',tone:165,light:{ambient:0.05,sun:1.3,dark:1,slope:0.8,hard:80},depth:0.9,craters:[[2.8,0.8,0.2,0.4],[0.9,0.22,0.16,0.34]]},{name:'dawn',text:'low sun, long shadows',tone:180,light:{ambient:0.01,sun:1.4,dark:1,slope:0.45,hard:80},depth:1.2,craters:[[2.6,0.8,0.22,0.44],[1,0.6,0.18,0.4],[0.4,0.4,0.2,0.4]]},{name:'coal',text:'dark rock, hard shadows',tone:66,light:{ambient:0.02,sun:1.5,dark:1,slope:0.7,hard:80},depth:1.1,craters:[[2.6,0.8,0.22,0.46],[1.1,0.7,0.18,0.42],[0.45,0.5,0.18,0.42]]},{name:'ink',text:'four tones, no gradients',tone:190,light:{ambient:0,sun:1.35,dark:1,slope:0.6,hard:400,bands:3},depth:1.2,craters:[[2.6,0.8,0.22,0.46],[1,0.55,0.18,0.4]]}]
    kometrock["sun"] = function (look, span)
    {
        var ambient, bands, dark, hard, slope, sun

        ;({ambient, sun, dark, slope, hard, bands} = this.LOOKS[look - 1].light)
        return {ambient:ambient,sun:sun,dark:dark,hard:hard * span,steps:120,grid:this.GRID * span,drop:slope / (this.GRID * span),flare:0,bands:bands,smooth:true}
    }

    kometrock["field"] = function (look, span, seed)
    {
        return this.LOOKS[look - 1].craters.map(function (layer, index)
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

    kometrock["height"] = function (field, span, x, y)
    {
        var c, cell, count, dx, dy, gx, gy, h, i, j, layer, list, q, w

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
                    if (q > 3.2)
                    {
                        continue
                    }
                    q = Math.sqrt(q)
                    if (q < 1)
                    {
                        w = 1 - q * q
                        h += c.r * (0.1 - 0.42 * w * (1.9 - 0.9 * w))
                    }
                    else
                    {
                        h += c.r * 0.1 * ((1.79 - q) / 0.79) ** 2
                    }
                }
            }
        }
        return h
    }

    kometrock["paint"] = function (size, name, look, span, seed, shape)
    {
        var color, depth, field, spot, tone

        field = this.field(look,span,seed)
        ;({tone, depth} = this.LOOKS[look - 1])
        color = [tone,tone * 0.985,tone * 0.955]
        spot = (function (u, v)
        {
            var dome, solid

            ;[dome,solid] = shape(u,v)
            return [color,dome + depth * this.height(field,span,u * span,v * span) / span,0,0,solid]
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRyb2NrLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC91dGlsL2ltZy9rb21ldHJvY2sua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFNLGFBQUE7OztBQUVMLGFBQUQ7Ozs7O0lBRUksV0FBQyxTQUFNO0lBRVAsV0FBQyxZQUVPLEtBQVMsT0FDVCxLQUFTLHFCQUNULEtBQVMsSUFDVCxPQUFVLFFBQVEsSUFBSSxJQUFJLEtBQUssS0FBSyxJQUFJLE1BQU0sS0FBSyxLQUFLLElBQ3hELE1BQVMsSUFDVCxVQUFXLElBQUksS0FBSyxJQUFJLE9BQU8sSUFBSSxLQUFLLEtBQUssU0FHN0MsS0FBUyxPQUNULEtBQVMsb0JBQ1QsS0FBUyxJQUNULE9BQVUsUUFBUSxLQUFLLElBQUksS0FBSyxLQUFLLEtBQUssTUFBTSxLQUFLLEtBQUssSUFDMUQsTUFBUyxFQUNULFVBQVcsSUFBSSxJQUFJLEtBQUssT0FBTyxJQUFJLElBQUksS0FBSyxPQUFPLEtBQUssSUFBSSxLQUFLLE9BQU8sSUFBSSxJQUFJLElBQUksUUFHcEYsS0FBUyxPQUNULEtBQVMsMkJBQ1QsS0FBUyxJQUNULE9BQVUsUUFBUSxLQUFLLElBQUksSUFBSSxLQUFLLEVBQUUsTUFBTSxJQUFJLEtBQUssSUFDckQsTUFBUyxJQUNULFVBQVcsSUFBSSxJQUFJLElBQUksTUFBTSxJQUFJLEtBQUssS0FBSyxTQUczQyxLQUFTLE9BQ1QsS0FBUyx3QkFDVCxLQUFTLElBQ1QsT0FBVSxRQUFRLEtBQUssSUFBSSxJQUFJLEtBQUssRUFBRSxNQUFNLEtBQUssS0FBSyxJQUN0RCxNQUFTLElBQ1QsVUFBVyxJQUFJLElBQUksS0FBSyxPQUFPLEVBQUUsSUFBSSxLQUFLLE1BQU0sSUFBSSxJQUFJLElBQUksUUFHNUQsS0FBUyxPQUNULEtBQVMsMEJBQ1QsS0FBUyxHQUNULE9BQVUsUUFBUSxLQUFLLElBQUksSUFBSSxLQUFLLEVBQUUsTUFBTSxJQUFJLEtBQUssSUFDckQsTUFBUyxJQUNULFVBQVcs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
