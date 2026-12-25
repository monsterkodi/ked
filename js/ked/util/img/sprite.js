var _k_ = {clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var sprite


sprite = (function ()
{
    function sprite ()
    {}

    sprite["cache"] = {}
    sprite["cellsz"] = null
    sprite["hash"] = function (x, y, seed)
    {
        var h

        h = Math.imul(x | 0,374761393) + Math.imul(y | 0,668265263) + Math.imul(seed | 0,974711)
        h = Math.imul(h ^ (h >>> 13),1274126177)
        return ((h ^ (h >>> 16)) >>> 0) / 4294967295
    }

    sprite["noise"] = function (x, y, seed)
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

    sprite["grain"] = function (x, y, seed)
    {
        return this.noise(x,y,seed) * 0.6 + this.noise(x * 2.3,y * 2.3,seed + 1) * 0.28 + this.noise(x * 5.1,y * 5.1,seed + 2) * 0.12
    }

    sprite["dot"] = function (u, v, x, y, r)
    {
        return Math.hypot(u - x,v - y) - r
    }

    sprite["bar"] = function (u, v, line, r)
    {
        var dx, dy, t, x1, x2, y1, y2

        ;[x1,y1,x2,y2] = line
        dx = x2 - x1
        dy = y2 - y1
        t = _k_.clamp(0,1,((u - x1) * dx + (v - y1) * dy) / (dx * dx + dy * dy))
        return Math.hypot(u - x1 - t * dx,v - y1 - t * dy) - r
    }

    sprite["box"] = function (u, v, w, h, r)
    {
        var dx, dy

        dx = Math.abs(u) - w + r
        dy = Math.abs(v) - h + r
        return Math.hypot(_k_.max(0,dx),_k_.max(0,dy)) + _k_.min(0,_k_.max(dx,dy)) - r
    }

    sprite["cover"] = function (distance)
    {
        return _k_.clamp(0,1,0.5 - distance)
    }

    sprite["paint"] = function (w, h, name, shade)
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

    sprite["disc"] = function (d, name, shade)
    {
        return this.paint(d,d,name,(function (x, y)
        {
            var alpha, color, light, r, u, v

            u = (x + 0.5) / d * 2 - 1
            v = (y + 0.5) / d * 2 - 1
            r = Math.hypot(u,v)
            alpha = this.cover((r - 1) * d / 2)
            if (alpha <= 0)
            {
                return [[0,0,0],0,0]
            }
            ;[color,light] = shade(u,v,r)
            return [color,light,alpha]
        }).bind(this))
    }

    sprite["SUN"] = {ambient:0.3,sun:1,dark:0.75,hard:40,steps:12,grid:80,drop:0.0107,flare:0}
    sprite["relief"] = function (size, name, sample, fine = 2, ground = 0.6, look = null)
    {
        var a, ambient, c, color, dark, drop, flare, g, gloss, glow, grid, h, halo, hard, high, i, len, light, lit, low, n, nx, ny, o, out, part, peak, q, rise, s, shade, shine, skin, smooth, solid, spot, steps, sun, sx, sy, tall, v, x, y, _105_35_, _106_35_, _107_35_, _108_35_

        ;({ambient, sun, dark, hard, steps, grid, drop, flare, smooth} = (look != null ? look : this.SUN))
        n = size * fine
        color = new Float32Array(n * n * 3)
        high = new Float32Array(n * n)
        low = new Float32Array(n * n)
        solid = new Float32Array(n * n)
        glow = new Float32Array(n * n)
        gloss = new Float32Array(n * n)
        for (y = 0; y < n; y++)
        {
            for (x = 0; x < n; x++)
            {
                spot = sample((x + 0.5) / n - 0.5,(y + 0.5) / n - 0.5)
                if (!spot)
                {
                    continue
                }
                i = y * n + x
                color[i * 3] = spot[0][0]
                color[i * 3 + 1] = spot[0][1]
                color[i * 3 + 2] = spot[0][2]
                high[i] = spot[1]
                low[i] = ((_105_35_=spot[5]) != null ? _105_35_ : spot[1])
                glow[i] = ((_106_35_=spot[2]) != null ? _106_35_ : 0)
                gloss[i] = ((_107_35_=spot[3]) != null ? _107_35_ : 0)
                solid[i] = ((_108_35_=spot[4]) != null ? _108_35_ : 1)
            }
        }
        out = new Float32Array(size * size * 4)
        halo = new Float32Array(size * size * 3)
        part = 1 / (fine * fine)
        peak = low.reduce((function (a, b)
        {
            return _k_.max(a,b)
        }),0)
        for (y = 0; y < n; y++)
        {
            for (x = 0; x < n; x++)
            {
                i = y * n + x
                h = high[i]
                shade = 0
                for (s = 1; s <= steps; s++)
                {
                    q = s * n / grid
                    sx = Math.round(x - 0.61 * q)
                    sy = Math.round(y - 0.79 * q)
                    if (sx < 0 || sy < 0 || h + s * drop > peak)
                    {
                        break
                    }
                    tall = (smooth ? this.between(low,n,x - 0.61 * q,y - 0.79 * q) : low[sy * n + sx])
                    rise = tall - h - s * drop
                    if (rise > 0)
                    {
                        shade = _k_.max(shade,_k_.min(1,rise * hard))
                    }
                }
                o = (Math.floor(y / fine) * size + Math.floor(x / fine)) * 4
                a = solid[i]
                out[o + 3] += (a + (1 - a) * shade * ground) * part
                if (a === 0)
                {
                    continue
                }
                skin = (low[i] === h ? low : high)
                nx = (skin[(x > 0 ? i - 1 : i)] - skin[(x < n - 1 ? i + 1 : i)]) * n / 2
                ny = (skin[(y > 0 ? i - n : i)] - skin[(y < n - 1 ? i + n : i)]) * n / 2
                len = Math.sqrt(nx * nx + ny * ny + 1)
                light = _k_.max(0,(-0.46 * nx - 0.6 * ny + 0.655) / len) * (1 - dark * shade)
                shine = gloss[i] * (1 - shade) * Math.pow(_k_.max(0,(-0.253 * nx - 0.33 * ny + 0.91) / len),50) * 150
                g = glow[i]
                lit = (ambient + sun * light) * (1 - g) + 1.15 * g
                for (c = 0; c <= 2; c++)
                {
                    v = color[i * 3 + c]
                    out[o + c] += _k_.min(255,v * lit + shine) * a * part
                    halo[o / 4 * 3 + c] += (v * g + flare * _k_.max(0,v * lit - 255) * (1 - g)) * part
                }
            }
        }
        this.bloom(halo,size)
        return this.develop(size,name,out,halo)
    }

    sprite["between"] = function (high, n, x, y)
    {
        var a, b, fx, fy, i, ix, iy

        ix = _k_.max(0,Math.floor(x))
        iy = _k_.max(0,Math.floor(y))
        fx = _k_.max(0,x - ix)
        fy = _k_.max(0,y - iy)
        i = iy * n + ix
        a = high[i] + (high[i + 1] - high[i]) * fx
        b = high[i + n] + (high[i + n + 1] - high[i + n]) * fx
        return a + (b - a) * fy
    }

    sprite["bloom"] = function (halo, size)
    {
        var c, i, jump, line, pass, r, reach, step, sum

        reach = _k_.max(1,Math.round(size * 0.035))
        line = new Float32Array(size)
        for (pass = 0; pass < 4; pass++)
        {
            step = (pass % 2 ? size : 1)
            jump = (pass % 2 ? 1 : size)
            for (c = 0; c <= 2; c++)
            {
                for (r = 0; r < size; r++)
                {
                    sum = 0
                    for (i = -reach; i < size; i++)
                    {
                        if (i + reach < size)
                        {
                            sum += halo[(r * jump + (i + reach) * step) * 3 + c]
                        }
                        if (i - reach > 0)
                        {
                            sum -= halo[(r * jump + (i - reach - 1) * step) * 3 + c]
                        }
                        if (i >= 0)
                        {
                            line[i] = sum / (2 * reach + 1)
                        }
                    }
                    for (i = 0; i < size; i++)
                    {
                        halo[(r * jump + i * step) * 3 + c] = line[i]
                    }
                }
            }
        }
    }

    sprite["develop"] = function (size, name, out, halo)
    {
        var a, bare, c, full, i, rgba

        rgba = Buffer.alloc(size * size * 4)
        for (i = 0; i < size * size; i++)
        {
            a = _k_.min(1,out[i * 4 + 3])
            bare = _k_.max(halo[i * 3],halo[i * 3 + 1],halo[i * 3 + 2]) / 255
            full = _k_.max(a,_k_.min(1,a + (1 - a) * bare))
            if (full <= 0)
            {
                continue
            }
            for (c = 0; c <= 2; c++)
            {
                rgba[i * 4 + c] = _k_.clamp(0,255,Math.round((out[i * 4 + c] + halo[i * 3 + c] * 0.55) / full))
            }
            rgba[i * 4 + 3] = Math.round(255 * full)
        }
        return {w:size,h:size,rgba:rgba,name:name}
    }

    sprite["get"] = function (t, key, make)
    {
        var img, name, _208_20_

        if (!(_k_.eql(t.cellsz, this.cellsz)))
        {
            for (name in this.cache)
            {
                img = this.cache[name]
                if (img.id)
                {
                    t.deleteImage(img.id)
                }
            }
            this.cache = {}
            this.cellsz = [t.cellsz[0],t.cellsz[1]]
        }
        return this.cache[key] = ((_208_20_=this.cache[key]) != null ? _208_20_ : make())
    }

    return sprite
})()

export default sprite;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3ByaXRlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC91dGlsL2ltZy9zcHJpdGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7QUFDQyxVQUFEOzs7OztJQUVJLFFBQUM7SUFDRCxRQUFDLFdBQVE7SUFJVCxRQUFDLG1CQUFNLEdBQUUsR0FBRTs7OztRQUVQLElBQUksS0FBSyxLQUFLLElBQUUsRUFBRSxhQUFhLEtBQUssS0FBSyxJQUFFLEVBQUUsYUFBYSxLQUFLLEtBQUssT0FBSyxFQUFFO1FBQzNFLElBQUksS0FBSyxLQUFLLEtBQUcsTUFBSSxJQUFJO2lCQUN2QixLQUFHLE1BQUksU0FBTyxLQUFLOzs7SUFFekIsUUFBQyxvQkFBTyxHQUFFLEdBQUU7Ozs7UUFFUixLQUFLLEtBQUssTUFBTTtRQUNoQixLQUFLLEtBQUssTUFBTTtRQUNoQixLQUFLLElBQUU7UUFDUCxLQUFLLElBQUU7UUFDUCxLQUFLLEtBQUcsTUFBSSxJQUFFLElBQUU7UUFDaEIsS0FBSyxLQUFHLE1BQUksSUFBRSxJQUFFO1FBQ2hCLElBQUssS0FBQyxLQUFLLEdBQUcsR0FBSztRQUNuQixJQUFLLEtBQUMsS0FBSyxLQUFHLEVBQUUsR0FBRztRQUNuQixJQUFLLEtBQUMsS0FBSyxHQUFHLEtBQUcsRUFBRTtRQUNuQixJQUFLLEtBQUMsS0FBSyxLQUFHLEVBQUUsS0FBRyxFQUFFO2dCQUNwQixLQUFHLElBQUUsS0FBRyxPQUFLLElBQUUsT0FBTyxLQUFHLElBQUUsS0FBRyxNQUFJOzs7SUFFdkMsUUFBQyxvQkFBTyxHQUFFLEdBQUU7O2VBQVEsS0FBQyxNQUFNLEVBQUUsRUFBRSxRQUFNLE1BQU0sS0FBQyxNQUFNLElBQUUsSUFBSSxJQUFFLElBQUksT0FBSyxLQUFHLE9BQU8sS0FBQyxNQUFNLElBQUUsSUFBSSxJQUFFLElBQUksT0FBSyxLQUFHOzs7SUFJeEcsUUFBQyxrQkFBSyxHQUFFLEdBQUUsR0FBRSxHQUFFOztlQUFLLEtBQUssTUFBTSxJQUFFLEVBQUUsSUFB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
