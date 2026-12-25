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

    jolttiles["get"] = function (t, kind, w, h, color)
    {
        var img, key, _41_20_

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
        return this.cache[key] = ((_41_20_=this.cache[key]) != null ? _41_20_ : ((function ()
        {
            switch (kind)
            {
                case 'ball':
                    return this.ball(w,color)

                case 'paddle':
                    return this.paddle(w,h,color)

            }

        }).bind(this))())
    }

    return jolttiles
})()

export default jolttiles;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiam9sdHRpbGVzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC91dGlsL2ltZy9qb2x0dGlsZXMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFNLGdCQUFBOzs7QUFFTCxhQUFEOzs7OztJQUVJLFdBQUM7SUFDRCxXQUFDLFdBQVE7SUFFVCxXQUFDLG1CQUFNLEdBQUU7O2VBRUwsVUFBVSxNQUFNLEVBQUUsRUFBRSxpQkFBUSxHQUFFOzs7O1lBRTFCLEtBQVMsSUFBRSxPQUFLLElBQUUsSUFBRTtZQUNwQixLQUFTLElBQUUsT0FBSyxJQUFFLElBQUU7WUFDcEIsSUFBUSxLQUFLLE1BQU0sRUFBRTtZQUNyQixrQkFBYyxFQUFFLEdBQUcsSUFBRSxLQUFHLElBQUUsSUFBRTtnQkFDWCxTQUFTOzt3QkFBdkIsTUFBTSxFQUFFOztZQUVYLEtBQVEsS0FBSyxhQUFTLEVBQUUsWUFBTSxFQUFFLElBQUU7WUFDbEMsZ0JBQVksRUFBRSxRQUFNLElBQUUsTUFBSSxJQUFFLE9BQUs7b0JBQ2hDLE1BQU0sT0FBSyxNQUFJLFFBQU0sTUFBSSxLQUFLLElBQUksTUFBTSxJQUFJOzs7O0lBRXJELFdBQUMscUJBQVEsR0FBRSxHQUFFOztlQUVULFVBQVUsTUFBTSxFQUFFLEVBQUUsbUJBQVUsR0FBRTs7OztZQUU1QixJQUFRLElBQUU7WUFDVixhQUFZLEdBQUcsSUFBRSxJQUFFLE1BQU0sSUFBRSxNQUFJLElBQUU7WUFDakMsS0FBUSxJQUFFLE1BQUk7WUFDZCxrQkFBYyxFQUFFLEVBQUUsSUFBRSxLQUFLLE1BQU0sR0FBRyxNQUFJO29CQUNyQyxNQUFNLE9BQUssT0FBSyxJQUFFLE9BQUssRUFBRTs7OztJQUVsQyxXQUFDLGtCQUFLLEdBQUUsTUFBSyxHQUFFLEdBQUU7Ozs7c0JBRUwsRUFBRSxRQUFXLEtBQUM7O2lCQUNkLE9BQVcsS0FBQzs7Z0JBQVIsTUFBTyxLQUFDO29CQUNZLElBQUk7O29CQUE1QixFQUFFLFlBQVksSUFBSTs7O1lBQ3RCLEtBQUM7WUFDRCxLQUFDLFVBQVUsRUFBRSxPQUFPLEdBQUcsRUFBRSxPQUFPOztRQUVwQyxTQUFTLFFBQVEsS0FBSyxLQUFLO2VBQzNCLEtBQUMsTUFBTSxpQkFBUCxLQUFDLE1BQU07O29CQUFlOztxQkFDbEI7MkJBQVcsS0FBQyxLQUFLLEVBQUU7O3FCQUNuQjsyQkFBVyxLQUFDLE9BQU8sRUFBRSxFQUFFOzs7Ozs7O1dBeENsQzs7O2VBMENNIn0=
