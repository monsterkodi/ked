var _k_ = {min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var koaltiles

import sprite from "./sprite.js"


koaltiles = (function ()
{
    function koaltiles ()
    {}

    koaltiles["STONES"] = [[178,150,112],[172,104,76],[124,142,172],[122,150,104],[158,122,164],[160,156,150],[196,168,92]]
    koaltiles["SPINS"] = 4
    koaltiles["rock"] = function (w, h, stone, spin)
    {
        var color, cos, radius, seed, sin, turn

        color = this.STONES[stone]
        radius = _k_.min(w,h) / 2
        turn = spin * Math.PI * 2 / this.SPINS
        cos = Math.cos(turn)
        sin = Math.sin(turn)
        seed = 11 + stone * 7
        return sprite.paint(w,h,'rock',function (x, y)
        {
            var a, alpha, bu, bv, edge, grain, len, light, nx, ny, nz, r, shade, tu, tv, u, v

            u = (x + 0.5 - w / 2) / radius
            v = (y + 0.5 - h / 2) / radius
            tu = u * cos + v * sin
            tv = v * cos - u * sin
            a = Math.atan2(tv,tu)
            edge = 0.93 + 0.035 * Math.sin(3 * a + stone) + 0.025 * Math.sin(5 * a + 2 * stone)
            r = Math.sqrt(u * u + v * v) / edge
            alpha = sprite.cover((r - 1) * radius)
            if (alpha <= 0)
            {
                return [color,0,0]
            }
            grain = sprite.grain(tu * 2.6 + 9,tv * 2.6 + 9,seed)
            bu = sprite.grain(tu * 2.6 + 9.12,tv * 2.6 + 9,seed) - grain
            bv = sprite.grain(tu * 2.6 + 9,tv * 2.6 + 9.12,seed) - grain
            nx = u * 0.95 - (bu * cos - bv * sin) * 3.2
            ny = v * 0.95 - (bv * cos + bu * sin) * 3.2
            nz = Math.sqrt(_k_.max(0.02,1 - _k_.min(1,r * r)))
            len = Math.sqrt(nx * nx + ny * ny + nz * nz)
            light = _k_.max(0,(-0.48 * nx - 0.62 * ny + 0.62 * nz) / len)
            shade = (0.26 + 0.92 * light) * (0.72 + 0.56 * grain)
            shade = shade + 0.5 * Math.pow(light,14)
            return [color,shade,alpha]
        })
    }

    koaltiles["steel"] = function (w, h, variant, color)
    {
        var cx, rim, rr

        rim = _k_.max(1,Math.round(w / 16))
        cx = w * 0.2
        rr = _k_.max(1,w * 0.065)
        return sprite.paint(w,h,'steel',function (x, y)
        {
            var d, dx, dy, light, px, py, stain, streak

            streak = sprite.noise(x / w * 3,y / h * 22,variant * 13 + 3)
            stain = sprite.grain(x / w * 3 + variant * 5,y / h * 3,variant * 17 + 5)
            light = 0.5 + 0.2 * streak + 0.45 * stain
            if (x < rim || y < rim)
            {
                light *= 1.45
            }
            if (x >= w - rim || y >= h - rim)
            {
                light *= 0.45
            }
            var list = [cx,w - cx]
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                px = list[_a_]
                var list1 = [cx,h - cx]
                for (var _b_ = 0; _b_ < list1.length; _b_++)
                {
                    py = list1[_b_]
                    dx = x + 0.5 - px
                    dy = y + 0.5 - py
                    d = Math.sqrt(dx * dx + dy * dy)
                    if (d <= rr)
                    {
                        light = 0.95 - 0.5 * (dx + dy) / rr
                    }
                    else if (d <= rr * 1.5)
                    {
                        light *= 0.6
                    }
                }
            }
            return [color,light,1]
        })
    }

    koaltiles["brick"] = function (w, h, variant, color)
    {
        var course, gap, length

        course = h / 4
        length = w / 2
        gap = _k_.max(1,Math.round(h / 28))
        return sprite.paint(w,h,'brick',function (x, y)
        {
            var bx, by, col, grain, light, row, shift

            row = Math.floor(y / course)
            shift = (row % 2 ? length / 2 : 0)
            col = Math.floor((x + shift) / length)
            bx = (x + shift) - col * length
            by = y - row * course
            grain = sprite.grain(x / w * 7,y / h * 7,variant * 3 + row)
            if (bx < gap || by < gap)
            {
                return [[58,52,50],0.7 + 0.5 * grain,1]
            }
            light = 0.72 + 0.4 * sprite.hash(col % 2,row,3) + 0.35 * (grain - 0.5)
            if (by < gap * 2)
            {
                light *= 1.25
            }
            if (by >= course - gap)
            {
                light *= 0.72
            }
            return [color,light,1]
        })
    }

    koaltiles["slime"] = function (w, h, variant, color)
    {
        var bottom, bubbles, frame, layout, left, mask, right, round, top

        frame = variant % 4
        layout = Math.floor(variant / 4) % 2
        mask = Math.floor(variant / 8)
        round = 0.34
        top = (mask & 1 ? -1 : 0.04)
        right = (mask & 2 ? 2 : 0.96)
        bottom = (mask & 4 ? 2 : 0.96)
        left = (mask & 8 ? -1 : 0.04)
        bubbles = [0,1,2,3,4,5].map(function (i)
        {
            var phase

            phase = (frame / 4 + sprite.hash(i,layout,3)) % 1
            return {x:0.16 + 0.68 * sprite.hash(i,layout,1),y:0.16 + 0.68 * sprite.hash(i,layout,2),r:0.04 + 0.11 * phase}
        })
        return sprite.paint(w,h,'slime',function (x, y)
        {
            var b, bx, by, d, dx, dy, light, r, u, v

            u = (x + 0.5) / w
            v = (y + 0.5) / h
            dx = _k_.max(left + round - u,u - right + round)
            dy = _k_.max(top + round - v,v - bottom + round)
            d = ((dx > 0 && dy > 0) ? Math.sqrt(dx * dx + dy * dy) : _k_.max(dx,dy))
            d -= round
            light = 0.55 + 0.4 * _k_.clamp(0,1,-d / 0.14)
            var list = _k_.list(bubbles)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                b = list[_a_]
                bx = u - b.x
                by = v - b.y
                r = Math.sqrt(bx * bx + by * by)
                if (r > b.r + 0.025)
                {
                    continue
                }
                light += (Math.abs(r - b.r) <= 0.025 ? 0.4 : 0.14)
                if (Math.sqrt((bx + b.r * 0.4) ** 2 + (by + b.r * 0.4) ** 2) < b.r * 0.25)
                {
                    light += 0.5
                }
            }
            return [color,light,sprite.cover(d * w)]
        })
    }

    koaltiles["get"] = function (t, kind, variant, color, cols, rows)
    {
        var h, w

        w = cols * t.cellsz[0]
        h = rows * t.cellsz[1]
        return sprite.get(t,`koal ${kind} ${variant} ${color} ${w} ${h}`,(function ()
        {
            switch (kind)
            {
                case 'rock':
                    return this.rock(w,h,Math.floor(variant / this.SPINS),variant % this.SPINS)

                case 'steel':
                    return this.steel(w,h,variant,color)

                case 'brick':
                    return this.brick(w,h,variant,color)

                case 'slime':
                    return this.slime(w,h,variant,color)

            }

        }).bind(this))
    }

    return koaltiles
})()

export default koaltiles;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29hbHRpbGVzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC91dGlsL2ltZy9rb2FsdGlsZXMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFNLGFBQUE7OztBQUVMLGFBQUQ7Ozs7O0lBRUksV0FBQyxhQUFVLElBQUksSUFBSSxNQUFNLElBQUksSUFBSSxLQUFLLElBQUksSUFBSSxNQUFNLElBQUksSUFBSSxNQUFNLElBQUksSUFBSSxNQUFNLElBQUksSUFBSSxNQUFNLElBQUksSUFBSTtJQUN0RyxXQUFDLFVBQVE7SUFFVCxXQUFDLG1CQUFNLEdBQUUsR0FBRSxPQUFNOzs7O1FBRWIsUUFBUyxLQUFDLE9BQU87UUFDakIsaUJBQWEsRUFBRSxLQUFHO1FBQ2xCLE9BQVMsT0FBSyxLQUFLLEtBQUcsSUFBRSxLQUFDO1FBQ3pCLE1BQVMsS0FBSyxJQUFJO1FBQ2xCLE1BQVMsS0FBSyxJQUFJO1FBQ2xCLE9BQVMsS0FBRyxRQUFNO2VBRWxCLE9BQU8sTUFBTSxFQUFFLEVBQUUsaUJBQVEsR0FBRTs7OztZQUV2QixLQUFRLElBQUUsTUFBSSxJQUFFLEtBQUc7WUFDbkIsS0FBUSxJQUFFLE1BQUksSUFBRSxLQUFHO1lBQ25CLEtBQU8sSUFBRSxNQUFNLElBQUU7WUFDakIsS0FBTyxJQUFFLE1BQU0sSUFBRTtZQUNqQixJQUFPLEtBQUssTUFBTSxHQUFHO1lBQ3JCLE9BQU8sT0FBTyxRQUFNLEtBQUssSUFBSSxJQUFFLElBQUUsU0FBUyxRQUFNLEtBQUssSUFBSSxJQUFFLElBQUUsSUFBRTtZQUMvRCxJQUFPLEtBQUssS0FBSyxJQUFFLElBQUUsSUFBRSxLQUFHO1lBRTFCLFFBQVEsT0FBTyxPQUFPLElBQUUsS0FBRztnQkFDVixTQUFTOzt3QkFBdkIsTUFBTSxFQUFFOztZQUVYLFFBQVEsT0FBTyxNQUFNLEtBQUcsTUFBSSxFQUFFLEtBQUcsTUFBSSxFQUFFO1lBQ3ZDLEtBQVEsT0FBTyxNQUFNLEtBQUcsTUFBSSxLQUFLLEtBQUcsTUFBSSxFQUFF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
