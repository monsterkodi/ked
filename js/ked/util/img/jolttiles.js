var _k_ = {clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var jolttiles

import koaltiles from "./koaltiles.js"


jolttiles = (function ()
{
    function jolttiles ()
    {}

    jolttiles["cache"] = {}
    jolttiles["cellsz"] = null
    jolttiles["ball"] = function (d, color)
    {
        return koaltiles.paint(d,d,'ball',function (x, y)
        {
            var alpha, light, nz, r, u, v

            u = (x + 0.5) / d * 2 - 1
            v = (y + 0.5) / d * 2 - 1
            r = Math.hypot(u,v)
            alpha = _k_.clamp(0,1,(1 - r) * d / 2 + 0.5)
            if (alpha <= 0)
            {
                return [color,0,0]
            }
            nz = Math.sqrt(_k_.max(0,1 - _k_.min(1,r * r)))
            light = _k_.max(0,-0.45 * u - 0.6 * v + 0.66 * nz)
            return [color,0.45 + 0.6 * light + 0.4 * Math.pow(light,16),alpha]
        })
    }

    jolttiles["paddle"] = function (w, h, color)
    {
        return koaltiles.paint(w,h,'paddle',function (x, y)
        {
            var alpha, dx, dy, r

            r = h / 2
            dx = _k_.max(0,(r - x - 0.5),(x + 0.5 - w + r))
            dy = y + 0.5 - r
            alpha = _k_.clamp(0,1,r - Math.hypot(dx,dy) + 0.5)
            return [color,1.15 - 0.6 * (y + 0.5) / h,alpha]
        })
    }

    jolttiles["INK"] = [22,22,32]
    jolttiles["dot"] = function (u, v, x, y, r)
    {
        return Math.hypot(u - x,v - y) - r
    }

    jolttiles["bar"] = function (u, v, line, r)
    {
        var dx, dy, t, x1, x2, y1, y2

        ;[x1,y1,x2,y2] = line
        dx = x2 - x1
        dy = y2 - y1
        t = _k_.clamp(0,1,((u - x1) * dx + (v - y1) * dy) / (dx * dx + dy * dy))
        return Math.hypot(u - x1 - t * dx,v - y1 - t * dy) - r
    }

    jolttiles["sign"] = function (kind, u, v)
    {
        var arch, bend, side

        side = Math.abs(u)
        switch (kind)
        {
            case 'multi':
                return _k_.min(this.dot(u,v,0,-0.36,0.23),this.dot(side,v,0.38,0.27,0.23))

            case 'wide':
                return _k_.min(this.bar(side,Math.abs(v),[0,0,0.58,0],0.09),this.bar(side,Math.abs(v),[0.58,0,0.3,0.28],0.09))

            case 'net':
                return _k_.min(this.dot(u,v,0,-0.26,0.23),this.bar(side,v,[0,0.34,0.08,0.34],0.09),this.bar(side,v,[0.42,0.34,0.52,0.34],0.09))

            case 'fire':
                if (v > 0.2)
                {
                    return this.dot(u,v,0,0.2,0.4)
                }
                if (v < -0.65)
                {
                    return -0.65 - v
                }
                bend = 0.2 * Math.pow(0.2 - v,2)
                return Math.abs(u - bend) - 0.4 * Math.sin((v + 0.7) / 0.9 * Math.PI / 2)

            case 'glue':
                arch = (v < -0.1 ? Math.hypot(u,v + 0.1) - 0.36 : side - 0.36)
                return Math.hypot(arch,_k_.max(0,v - 0.42)) - 0.14

        }

    }

    jolttiles["badge"] = function (d, kind, color)
    {
        return koaltiles.paint(d,d,kind,function (x, y)
        {
            var alpha, ink, light, r, u, v

            u = (x + 0.5) / d * 2 - 1
            v = (y + 0.5) / d * 2 - 1
            r = Math.hypot(u,v)
            alpha = _k_.clamp(0,1,(1 - r) * d / 2 + 0.5)
            if (alpha <= 0)
            {
                return [color,0,0]
            }
            light = 0.95 - 0.2 * v - 0.35 * Math.pow(_k_.min(1,r),6)
            ink = _k_.clamp(0,1,0.5 - jolttiles.sign(kind,u,v) * d / 2)
            return [color.map(function (c, i)
            {
                return c * light * (1 - ink) + jolttiles.INK[i] * ink
            }),1,alpha]
        })
    }

    jolttiles["get"] = function (t, kind, w, h, color)
    {
        var img, key, _87_20_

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
        key = `${kind} ${w} ${h} ${color}`
        return this.cache[key] = ((_87_20_=this.cache[key]) != null ? _87_20_ : ((function ()
        {
            switch (kind)
            {
                case 'ball':
                    return this.ball(w,color)

                case 'paddle':
                    return this.paddle(w,h,color)

                default:
                    return this.badge(w,kind,color)
            }

        }).bind(this))())
    }

    return jolttiles
})()

export default jolttiles;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiam9sdHRpbGVzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC91dGlsL2ltZy9qb2x0dGlsZXMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFNLGdCQUFBOzs7QUFFTCxhQUFEOzs7OztJQUVJLFdBQUM7SUFDRCxXQUFDLFdBQVE7SUFFVCxXQUFDLG1CQUFNLEdBQUU7O2VBRUwsVUFBVSxNQUFNLEVBQUUsRUFBRSxpQkFBUSxHQUFFOzs7O1lBRTFCLEtBQVMsSUFBRSxPQUFLLElBQUUsSUFBRTtZQUNwQixLQUFTLElBQUUsT0FBSyxJQUFFLElBQUU7WUFDcEIsSUFBUSxLQUFLLE1BQU0sRUFBRTtZQUNyQixrQkFBYyxFQUFFLEdBQUcsSUFBRSxLQUFHLElBQUUsSUFBRTtnQkFDWCxTQUFTOzt3QkFBdkIsTUFBTSxFQUFFOztZQUVYLEtBQVEsS0FBSyxhQUFTLEVBQUUsWUFBTSxFQUFFLElBQUU7WUFDbEMsZ0JBQVksRUFBRSxRQUFNLElBQUUsTUFBSSxJQUFFLE9BQUs7b0JBQ2hDLE1BQU0sT0FBSyxNQUFJLFFBQU0sTUFBSSxLQUFLLElBQUksTUFBTSxJQUFJOzs7O0lBRXJELFdBQUMscUJBQVEsR0FBRSxHQUFFOztlQUVULFVBQVUsTUFBTSxFQUFFLEVBQUUsbUJBQVUsR0FBRTs7OztZQUU1QixJQUFRLElBQUU7WUFDVixhQUFZLEdBQUcsSUFBRSxJQUFFLE1BQU0sSUFBRSxNQUFJLElBQUU7WUFDakMsS0FBUSxJQUFFLE1BQUk7WUFDZCxrQkFBYyxFQUFFLEVBQUUsSUFBRSxLQUFLLE1BQU0sR0FBRyxNQUFJO29CQUNyQyxNQUFNLE9BQUssT0FBSyxJQUFFLE9BQUssRUFBRTs7OztJQUVsQyxXQUFDLFNBQU0sR0FBRyxHQUFHO0lBRWIsV0FBQyxrQkFBSyxHQUFFLEdBQUUsR0FBRSxHQUFFOztlQUFLLEtBQUssTUFBTSxJQUFFLEVBQUUsSUFBRSxLQUFHOzs7SUFFdkMsV0FBQyxrQkFBSyxHQUFFLEdBQUUsTUFBSzs7OztVQUVWLEdBQUcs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
