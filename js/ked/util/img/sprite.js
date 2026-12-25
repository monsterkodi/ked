var _k_ = {clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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

    sprite["get"] = function (t, key, make)
    {
        var img, name, _84_20_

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
        return this.cache[key] = ((_84_20_=this.cache[key]) != null ? _84_20_ : make())
    }

    return sprite
})()

export default sprite;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3ByaXRlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC91dGlsL2ltZy9zcHJpdGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7QUFDQyxVQUFEOzs7OztJQUVJLFFBQUM7SUFDRCxRQUFDLFdBQVE7SUFJVCxRQUFDLG1CQUFNLEdBQUUsR0FBRTs7OztRQUVQLElBQUksS0FBSyxLQUFLLElBQUUsRUFBRSxhQUFhLEtBQUssS0FBSyxJQUFFLEVBQUUsYUFBYSxLQUFLLEtBQUssT0FBSyxFQUFFO1FBQzNFLElBQUksS0FBSyxLQUFLLEtBQUcsTUFBSSxJQUFJO2lCQUN2QixLQUFHLE1BQUksU0FBTyxLQUFLOzs7SUFFekIsUUFBQyxvQkFBTyxHQUFFLEdBQUU7Ozs7UUFFUixLQUFLLEtBQUssTUFBTTtRQUNoQixLQUFLLEtBQUssTUFBTTtRQUNoQixLQUFLLElBQUU7UUFDUCxLQUFLLElBQUU7UUFDUCxLQUFLLEtBQUcsTUFBSSxJQUFFLElBQUU7UUFDaEIsS0FBSyxLQUFHLE1BQUksSUFBRSxJQUFFO1FBQ2hCLElBQUssS0FBQyxLQUFLLEdBQUcsR0FBSztRQUNuQixJQUFLLEtBQUMsS0FBSyxLQUFHLEVBQUUsR0FBRztRQUNuQixJQUFLLEtBQUMsS0FBSyxHQUFHLEtBQUcsRUFBRTtRQUNuQixJQUFLLEtBQUMsS0FBSyxLQUFHLEVBQUUsS0FBRyxFQUFFO2dCQUNwQixLQUFHLElBQUUsS0FBRyxPQUFLLElBQUUsT0FBTyxLQUFHLElBQUUsS0FBRyxNQUFJOzs7SUFFdkMsUUFBQyxvQkFBTyxHQUFFLEdBQUU7O2VBQVEsS0FBQyxNQUFNLEVBQUUsRUFBRSxRQUFNLE1BQU0sS0FBQyxNQUFNLElBQUUsSUFBSSxJQUFFLElBQUksT0FBSyxLQUFHLE9BQU8sS0FBQyxNQUFNLElBQUUsSUFBSSxJQUFFLElBQUksT0FBSyxLQUFHOzs7SUFJeEcsUUFBQyxrQkFBSyxHQUFFLEdBQUUsR0FBRSxHQUFFOztlQUFLLEtBQUssTUFBTSxJQUFFLEVBQUUsSUFBRSxLQUFHOzs7SUFFdkMsUUFBQyxrQkFBSyxHQUFFLEdBQUUsTUFBSzs7OztVQUVWLEdBQUcsR0FBRyxHQUFHLE1BQU07UUFDaEIsS0FBSyxLQUFHO1FBQ1IsS0FBSyxLQUFHO1FBQ1IsY0FBVyxFQUFFLElBQUksSUFBRSxNQUFJLE1BQUksSUFBRSxNQUFJLE9BQUssS0FBRyxLQUFHLEtBQUc7ZUFDL0MsS0FBSyxNQUFNLElBQUUsS0FBRyxJQUFFLEdBQUcsSUFBRSxLQUFHLElBQUUsTUFBSTs7O0lBRXBDLFFBQUMsb0JBQU87O3lCQUFrQixFQUFFLEVBQUUsTUFBSTs7O0lBSWxDLFFBQUMsb0JBQU8sR0FBRSxHQUFFLE1BQUs7Ozs7UUFFYixPQUFPLE9BQU8sTUFBTSxJQUFFLElBQUU7YUFFcEIsSUFBSyxPQUFJOztpQkFDTCxJQUFLLE9BQUk7O2tCQUNSLE1BQU0sTUFBTSxTQUFTLE1BQU0sRUFBRTtnQkFDOUIsS0FBSyxJQUFFLElBQUUsS0FBRztxQkFDUixJQUFLLFFBQUc7O29CQUNSLEtBQUssSUFBRSxlQUFXLEVBQUUsSUFBSSxLQUFLLE1BQU0sTUFBTSxLQUFHOztnQkFDaEQsS0FBSyxJQUFFLGVBQVcsRUFBRSxJQUFJLEtBQUssTUFBTSxNQUFJOzs7Z0JBRS9DLEVBQUUsRUFBRSxFQUFFLEVBQUUsS0FBSyxLQUFLLEtBQUs7OztJQUUzQixRQUFDLG1CQUFNLEdBQUUsTUFBSzs7ZUFFVixLQUFDLE1BQU0sRUFBRSxFQUFFLGdCQUFNLEdBQUU7Ozs7WUFFZixLQUFTLElBQUUsT0FBSyxJQUFFLElBQUU7WUFDcEIsS0FBUyxJQUFFLE9BQUssSUFBRSxJQUFFO1lBQ3BCLElBQVEsS0FBSyxNQUFNLEVBQUU7WUFDckIsUUFBUSxLQUFDLE9BQU8sSUFBRSxLQUFHLElBQUU7Z0JBQ0osU0FBUzs7eUJBQXhCLEVBQUUsRUFBRSxHQUFHLEVBQUU7O2NBRVosTUFBTSxTQUFTLE1BQU0sRUFBRSxFQUFFO29CQUN6QixNQUFNLE1BQU07Ozs7SUFJckIsUUFBQyxrQkFBSyxHQUFFLEtBQUk7Ozs7c0JBRUEsRUFBRSxRQUFXLEtBQUM7O2lCQUNkLFFBQVksS0FBQzs7Z0JBQVIsTUFBTyxLQUFDO29CQUNXLElBQUk7O29CQUE1QixFQUFFLFlBQVksSUFBSTs7O1lBQ3RCLEtBQUM7WUFDRCxLQUFDLFVBQVUsRUFBRSxPQUFPLEdBQUcsRUFBRSxPQUFPOztlQUVwQyxLQUFDLE1BQU0saUJBQVAsS0FBQyxNQUFNLDBCQUFROzs7V0FsRnRCOzs7ZUFvRk0ifQ==
