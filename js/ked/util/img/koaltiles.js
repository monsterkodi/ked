var _k_ = {clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var koaltiles


koaltiles = (function ()
{
    function koaltiles ()
    {}

    koaltiles["STONES"] = [[178,150,112],[172,104,76],[124,142,172],[122,150,104],[158,122,164],[160,156,150],[196,168,92]]
    koaltiles["SPINS"] = 4
    koaltiles["cache"] = {}
    koaltiles["cellsz"] = null
    koaltiles["hash"] = function (x, y, seed)
    {
        var h

        h = Math.imul(x | 0,374761393) + Math.imul(y | 0,668265263) + Math.imul(seed | 0,974711)
        h = Math.imul(h ^ (h >>> 13),1274126177)
        return ((h ^ (h >>> 16)) >>> 0) / 4294967295
    }

    koaltiles["noise"] = function (x, y, seed)
    {
        var a, b, c, d, fx, fy, ix, iy

        ix = Math.floor(x)
        iy = Math.floor(y)
        fx = x - ix
        fy = y - iy
        fx = fx * fx * (3 - 2 * fx)
        fy = fy * fy * (3 - 2 * fy)
        a = this.hash(ix,iy,seed)
        b = this.hash(ix + 1,iy,seed)
        c = this.hash(ix,iy + 1,seed)
        d = this.hash(ix + 1,iy + 1,seed)
        return (a + (b - a) * fx) * (1 - fy) + (c + (d - c) * fx) * fy
    }

    koaltiles["grain"] = function (x, y, seed)
    {
        return this.noise(x,y,seed) * 0.6 + this.noise(x * 2.3,y * 2.3,seed + 1) * 0.28 + this.noise(x * 5.1,y * 5.1,seed + 2) * 0.12
    }

    koaltiles["paint"] = function (w, h, name, shade)
    {
        var alpha, c, color, i, light, rgba, x, y

        rgba = Buffer.alloc(w * h * 4)
        for (y = 0; y < h; y++)
        {
            for (x = 0; x < w; x++)
            {
                ;[color,light,alpha] = shade(x,y)
                i = (y * w + x) * 4
                for (c = 0; c <= 2; c++)
                {
                    rgba[i + c] = _k_.clamp(0,255,Math.round(color[c] * light))
                }
                rgba[i + 3] = _k_.clamp(0,255,Math.round(255 * alpha))
            }
        }
        return {w:w,h:h,rgba:rgba,name:name}
    }

    koaltiles["rock"] = function (w, h, stone, spin)
    {
        var color, cos, radius, seed, sin, turn

        color = this.STONES[stone]
        radius = _k_.min(w,h) / 2
        turn = spin * Math.PI * 2 / this.SPINS
        cos = Math.cos(turn)
        sin = Math.sin(turn)
        seed = 11 + stone * 7
        return this.paint(w,h,'rock',(function (x, y)
        {
            var a, alpha, bu, bv, edge, grain, len, light, nx, ny, nz, r, shade, tu, tv, u, v

            u = (x + 0.5 - w / 2) / radius
            v = (y + 0.5 - h / 2) / radius
            tu = u * cos + v * sin
            tv = v * cos - u * sin
            a = Math.atan2(tv,tu)
            edge = 0.93 + 0.035 * Math.sin(3 * a + stone) + 0.025 * Math.sin(5 * a + 2 * stone)
            r = Math.sqrt(u * u + v * v) / edge
            alpha = _k_.clamp(0,1,(1 - r) * radius + 0.5)
            if (alpha <= 0)
            {
                return [color,0,0]
            }
            grain = this.grain(tu * 2.6 + 9,tv * 2.6 + 9,seed)
            bu = this.grain(tu * 2.6 + 9.12,tv * 2.6 + 9,seed) - grain
            bv = this.grain(tu * 2.6 + 9,tv * 2.6 + 9.12,seed) - grain
            nx = u * 0.95 - (bu * cos - bv * sin) * 3.2
            ny = v * 0.95 - (bv * cos + bu * sin) * 3.2
            nz = Math.sqrt(_k_.max(0.02,1 - _k_.min(1,r * r)))
            len = Math.sqrt(nx * nx + ny * ny + nz * nz)
            light = _k_.max(0,(-0.48 * nx - 0.62 * ny + 0.62 * nz) / len)
            shade = (0.26 + 0.92 * light) * (0.72 + 0.56 * grain)
            shade = shade + 0.5 * Math.pow(light,14)
            return [color,shade,alpha]
        }).bind(this))
    }

    koaltiles["steel"] = function (w, h, variant, color)
    {
        var cx, rim, rr

        rim = _k_.max(1,Math.round(w / 16))
        cx = w * 0.2
        rr = _k_.max(1,w * 0.065)
        return this.paint(w,h,'steel',(function (x, y)
        {
            var d, dx, dy, light, px, py, stain, streak

            streak = this.noise(x / w * 3,y / h * 22,variant * 13 + 3)
            stain = this.grain(x / w * 3 + variant * 5,y / h * 3,variant * 17 + 5)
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
        }).bind(this))
    }

    koaltiles["brick"] = function (w, h, variant, color)
    {
        var course, gap, length

        course = h / 4
        length = w / 2
        gap = _k_.max(1,Math.round(h / 28))
        return this.paint(w,h,'brick',(function (x, y)
        {
            var bx, by, col, grain, light, row, shift

            row = Math.floor(y / course)
            shift = (row % 2 ? length / 2 : 0)
            col = Math.floor((x + shift) / length)
            bx = (x + shift) - col * length
            by = y - row * course
            grain = this.grain(x / w * 7,y / h * 7,variant * 3 + row)
            if (bx < gap || by < gap)
            {
                return [[58,52,50],0.7 + 0.5 * grain,1]
            }
            light = 0.72 + 0.4 * this.hash(col % 2,row,3) + 0.35 * (grain - 0.5)
            if (by < gap * 2)
            {
                light *= 1.25
            }
            if (by >= course - gap)
            {
                light *= 0.72
            }
            return [color,light,1]
        }).bind(this))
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
        bubbles = [0,1,2,3,4,5].map((function (i)
        {
            var phase

            phase = (frame / 4 + this.hash(i,layout,3)) % 1
            return {x:0.16 + 0.68 * this.hash(i,layout,1),y:0.16 + 0.68 * this.hash(i,layout,2),r:0.04 + 0.11 * phase}
        }).bind(this))
        return this.paint(w,h,'slime',(function (x, y)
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
            return [color,light,_k_.clamp(0,1,0.5 - d * w)]
        }).bind(this))
    }

    koaltiles["get"] = function (t, kind, variant, color, w, h)
    {
        var img, key, _186_20_

        if (!(_k_.eql(t.cellsz, this.cellsz)))
        {
            for (key in this.cache)
            {
                img = this.cache[key]
                if (img.id)
                {
                    t.deleteImage(img.id)
                }
            }
            this.cache = {}
            this.cellsz = [t.cellsz[0],t.cellsz[1]]
        }
        w = w * this.cellsz[0]
        h = h * this.cellsz[1]
        key = `${kind} ${variant} ${color} ${w} ${h}`
        return this.cache[key] = ((_186_20_=this.cache[key]) != null ? _186_20_ : ((function ()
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

        }).bind(this))())
    }

    return koaltiles
})()

export default koaltiles;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29hbHRpbGVzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC91dGlsL2ltZy9rb2FsdGlsZXMua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7QUFDQyxhQUFEOzs7OztJQUVJLFdBQUMsYUFBVSxJQUFJLElBQUksTUFBTSxJQUFJLElBQUksS0FBSyxJQUFJLElBQUksTUFBTSxJQUFJLElBQUksTUFBTSxJQUFJLElBQUksTUFBTSxJQUFJLElBQUksTUFBTSxJQUFJLElBQUk7SUFDdEcsV0FBQyxVQUFRO0lBRVQsV0FBQztJQUNELFdBQUMsV0FBUTtJQUlULFdBQUMsbUJBQU0sR0FBRSxHQUFFOzs7O1FBRVAsSUFBSSxLQUFLLEtBQUssSUFBRSxFQUFFLGFBQWEsS0FBSyxLQUFLLElBQUUsRUFBRSxhQUFhLEtBQUssS0FBSyxPQUFLLEVBQUU7UUFDM0UsSUFBSSxLQUFLLEtBQUssS0FBRyxNQUFJLElBQUk7aUJBQ3ZCLEtBQUcsTUFBSSxTQUFPLEtBQUs7OztJQUV6QixXQUFDLG9CQUFPLEdBQUUsR0FBRTs7OztRQUVSLEtBQUssS0FBSyxNQUFNO1FBQ2hCLEtBQUssS0FBSyxNQUFNO1FBQ2hCLEtBQUssSUFBRTtRQUNQLEtBQUssSUFBRTtRQUNQLEtBQUssS0FBRyxNQUFJLElBQUUsSUFBRTtRQUNoQixLQUFLLEtBQUcsTUFBSSxJQUFFLElBQUU7UUFDaEIsSUFBSyxLQUFDLEtBQUssR0FBRyxHQUFLO1FBQ25CLElBQUssS0FBQyxLQUFLLEtBQUcsRUFBRSxHQUFHO1FBQ25CLElBQUssS0FBQyxLQUFLLEdBQUcsS0FBRyxFQUFFO1FBQ25CLElBQUssS0FBQyxLQUFLLEtBQUcsRUFBRSxLQUFHLEVBQUU7Z0JBQ3BCLEtBQUcsSUFBRSxLQUFHLE9BQUssSUFBRSxPQUFPLEtBQUcsSUFBRSxLQUFHLE1BQUk7OztJQUV2QyxXQUFDLG9CQUFPLEdBQUUsR0FBRTs7ZUFBUSxLQUFDLE1BQU0sRUFBRSxFQUFFLFFBQU0sTUFBTSxLQUFDLE1BQU0sSUFBRSxJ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
