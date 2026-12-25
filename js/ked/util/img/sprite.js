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

    sprite["SUN"] = {ambient:0.3,sun:1,dark:0.75,hard:40,steps:12,drop:0.0107,flare:0}
    sprite["relief"] = function (size, name, sample, fine = 2, ground = 0.6, look = null)
    {
        var a, ambient, c, color, dark, drop, flare, g, gloss, glow, h, halo, hard, high, i, len, light, lit, n, nx, ny, o, out, part, q, rise, s, shade, shine, solid, spot, steps, sun, sx, sy, v, x, y, _104_35_, _105_35_, _106_35_

        ;({ambient, sun, dark, hard, steps, drop, flare} = (look != null ? look : this.SUN))
        n = size * fine
        color = new Float32Array(n * n * 3)
        high = new Float32Array(n * n)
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
                glow[i] = ((_104_35_=spot[2]) != null ? _104_35_ : 0)
                gloss[i] = ((_105_35_=spot[3]) != null ? _105_35_ : 0)
                solid[i] = ((_106_35_=spot[4]) != null ? _106_35_ : 1)
            }
        }
        out = new Float32Array(size * size * 4)
        halo = new Float32Array(size * size * 3)
        part = 1 / (fine * fine)
        for (y = 0; y < n; y++)
        {
            for (x = 0; x < n; x++)
            {
                i = y * n + x
                h = high[i]
                shade = 0
                for (s = 1; s <= steps; s++)
                {
                    q = s * n / 80
                    sx = Math.round(x - 0.61 * q)
                    sy = Math.round(y - 0.79 * q)
                    if (sx < 0 || sy < 0)
                    {
                        break
                    }
                    rise = high[sy * n + sx] - h - s * drop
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
                nx = (high[(x > 0 ? i - 1 : i)] - high[(x < n - 1 ? i + 1 : i)]) * n / 2
                ny = (high[(y > 0 ? i - n : i)] - high[(y < n - 1 ? i + n : i)]) * n / 2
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
        var img, name, _192_20_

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
        return this.cache[key] = ((_192_20_=this.cache[key]) != null ? _192_20_ : make())
    }

    return sprite
})()

export default sprite;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3ByaXRlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC91dGlsL2ltZy9zcHJpdGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7QUFDQyxVQUFEOzs7OztJQUVJLFFBQUM7SUFDRCxRQUFDLFdBQVE7SUFJVCxRQUFDLG1CQUFNLEdBQUUsR0FBRTs7OztRQUVQLElBQUksS0FBSyxLQUFLLElBQUUsRUFBRSxhQUFhLEtBQUssS0FBSyxJQUFFLEVBQUUsYUFBYSxLQUFLLEtBQUssT0FBSyxFQUFFO1FBQzNFLElBQUksS0FBSyxLQUFLLEtBQUcsTUFBSSxJQUFJO2lCQUN2QixLQUFHLE1BQUksU0FBTyxLQUFLOzs7SUFFekIsUUFBQyxvQkFBTyxHQUFFLEdBQUU7Ozs7UUFFUixLQUFLLEtBQUssTUFBTTtRQUNoQixLQUFLLEtBQUssTUFBTTtRQUNoQixLQUFLLElBQUU7UUFDUCxLQUFLLElBQUU7UUFDUCxLQUFLLEtBQUcsTUFBSSxJQUFFLElBQUU7UUFDaEIsS0FBSyxLQUFHLE1BQUksSUFBRSxJQUFFO1FBQ2hCLElBQUssS0FBQyxLQUFLLEdBQUcsR0FBSztRQUNuQixJQUFLLEtBQUMsS0FBSyxLQUFHLEVBQUUsR0FBRztRQUNuQixJQUFLLEtBQUMsS0FBSyxHQUFHLEtBQUcsRUFBRTtRQUNuQixJQUFLLEtBQUMsS0FBSyxLQUFHLEVBQUUsS0FBRyxFQUFFO2dCQUNwQixLQUFHLElBQUUsS0FBRyxPQUFLLElBQUUsT0FBTyxLQUFHLElBQUUsS0FBRyxNQUFJOzs7SUFFdkMsUUFBQyxvQkFBTyxHQUFFLEdBQUU7O2VBQVEsS0FBQyxNQUFNLEVBQUUsRUFBRSxRQUFNLE1BQU0sS0FBQyxNQUFNLElBQUUsSUFBSSxJQUFFLElBQUksT0FBSyxLQUFHLE9BQU8sS0FBQyxNQUFNLElBQUUsSUFBSSxJQUFFLElBQUksT0FBSyxLQUFHOzs7SUFJeEcsUUFBQyxrQkFBSyxHQUFFLEdBQUUsR0FBRSxHQUFFOztlQUFLLEtBQUssTUFBTSxJQUFFLEVBQUUsSUFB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
