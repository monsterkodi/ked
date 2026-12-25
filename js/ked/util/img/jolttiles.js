var _k_ = {max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }}

var jolttiles

import sprite from "./sprite.js"


jolttiles = (function ()
{
    function jolttiles ()
    {}

    jolttiles["INK"] = [22,22,32]
    jolttiles["ball"] = function (d, color)
    {
        return sprite.disc(d,'ball',function (u, v, r)
        {
            var light, nz

            nz = Math.sqrt(_k_.max(0,1 - _k_.min(1,r * r)))
            light = _k_.max(0,-0.45 * u - 0.6 * v + 0.66 * nz)
            return [color,0.45 + 0.6 * light + 0.4 * Math.pow(light,16)]
        })
    }

    jolttiles["paddle"] = function (w, h, color)
    {
        return sprite.paint(w,h,'paddle',function (x, y)
        {
            var dx, dy, r

            r = h / 2
            dx = _k_.max(0,(r - x - 0.5),(x + 0.5 - w + r))
            dy = y + 0.5 - r
            return [color,1.15 - 0.6 * (y + 0.5) / h,sprite.cover(Math.hypot(dx,dy) - r)]
        })
    }

    jolttiles["sign"] = function (kind, u, v)
    {
        var arch, bend, side

        side = Math.abs(u)
        switch (kind)
        {
            case 'multi':
                return _k_.min(sprite.dot(u,v,0,-0.36,0.23),sprite.dot(side,v,0.38,0.27,0.23))

            case 'wide':
                return _k_.min(sprite.bar(side,Math.abs(v),[0,0,0.58,0],0.09),sprite.bar(side,Math.abs(v),[0.58,0,0.3,0.28],0.09))

            case 'net':
                return _k_.min(sprite.dot(u,v,0,-0.26,0.23),sprite.bar(side,v,[0,0.34,0.08,0.34],0.09),sprite.bar(side,v,[0.42,0.34,0.52,0.34],0.09))

            case 'fire':
                if (v > 0.2)
                {
                    return sprite.dot(u,v,0,0.2,0.4)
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
        return sprite.disc(d,kind,(function (u, v, r)
        {
            var ink, light

            light = 0.95 - 0.2 * v - 0.35 * Math.pow(_k_.min(1,r),6)
            ink = sprite.cover(this.sign(kind,u,v) * d / 2)
            return [color.map((function (c, i)
            {
                return c * light * (1 - ink) + this.INK[i] * ink
            }).bind(this)),1]
        }).bind(this))
    }

    jolttiles["get"] = function (t, kind, w, h, color)
    {
        return sprite.get(t,`jolt ${kind} ${w} ${h} ${color}`,(function ()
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

        }).bind(this))
    }

    return jolttiles
})()

export default jolttiles;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiam9sdHRpbGVzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC91dGlsL2ltZy9qb2x0dGlsZXMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFNLGFBQUE7OztBQUVMLGFBQUQ7Ozs7O0lBRUksV0FBQyxTQUFNLEdBQUcsR0FBRztJQUViLFdBQUMsbUJBQU0sR0FBRTs7ZUFFTCxPQUFPLEtBQUssRUFBRSxpQkFBUSxHQUFFLEdBQUU7Ozs7WUFFdEIsS0FBUSxLQUFLLGFBQVMsRUFBRSxZQUFNLEVBQUUsSUFBRTtZQUNsQyxnQkFBWSxFQUFFLFFBQU0sSUFBRSxNQUFJLElBQUUsT0FBSztvQkFDaEMsTUFBTSxPQUFLLE1BQUksUUFBTSxNQUFJLEtBQUssSUFBSSxNQUFNOzs7O0lBRWpELFdBQUMscUJBQVEsR0FBRSxHQUFFOztlQUVULE9BQU8sTUFBTSxFQUFFLEVBQUUsbUJBQVUsR0FBRTs7OztZQUV6QixJQUFLLElBQUU7WUFDUCxhQUFTLEdBQUcsSUFBRSxJQUFFLE1BQU0sSUFBRSxNQUFJLElBQUU7WUFDOUIsS0FBSyxJQUFFLE1BQUk7b0JBQ1YsTUFBTSxPQUFLLE9BQUssSUFBRSxPQUFLLEVBQUUsT0FBTyxNQUFNLEtBQUssTUFBTSxHQUFHLE1BQUk7Ozs7SUFFakUsV0FBQyxtQkFBTSxNQUFLLEdBQUU7Ozs7UUFFVixnQkFBVztnQkFFSjs7aUJBRUg7K0JBQWdCLE9BQU8sSUFBSSxFQUFFLEVBQUUsRUFBRSxNQUFNLE1BQU0sT0FBTyxJQUFJLEtBQUssRUFBRSxLQUFLLEtBQUs7O2lCQUN6RTsrQkFBZ0IsT0FBTyxJQUFJLGNBQVMsSUFBSSxFQUFFLEVBQUUsS0FBSyxHQUFHLE1BQU0sT0FBTyxJQUFJLGNBQVMsSUFBSSxLQUFLLEVBQUUsSUFBSSxNQUFNOztpQkFDbkc7K0JBQWdCLE9BQU8sSUFBSSxFQUFFLEVBQUUsRUFBRSxNQUFNLE1BQU0sT0FBTyxJQUFJLEtBQUssR0FBRyxFQUFFLEtBQUssS0FBSyxNQUFNLE1BQU0sT0FBTyxJQUFJLEtBQUssR0FBRyxLQUFLLEtBQUssS0FBSyxNQUFNOztpQkFFaEk7b0JBQ21DLElBQUk7OzJCQUFqQyxPQUFPLElBQUksRUFBRSxFQUFFLEVBQUUsSUFBSTs7b0JBQ1YsSUFBSTs7MkJBQWYsUUFBTTs7Z0JBQ1IsT0FBTyxNQUFJLEtBQUssSUFBSSxNQUFJLEVBQUU7Z0NBQ3BCLElBQUUsUUFBTSxNQUFJLEtBQUssS0FBSyxJQUFFLE9BQUssTUFBSSxLQUFLLEtBQUc7O2lCQUVuRDtnQkFDSSxRQUFPLElBQUksT0FBTyxLQUFLLE1BQU0sRUFBRSxJQUFFLE9BQUssT0FBTyxPQUFLO3VCQUNoRCxLQUFLLE1BQU0sYUFBUyxFQUFFLElBQUUsU0FBTzs7Ozs7O0lBRTdDLFdBQUMsb0JBQU8sR0FBRSxNQUFLOztlQUVYLE9BQU8sS0FBSyxFQUFFLGdCQUFNLEdBQUUsR0FBRTs7OztZQUVwQixRQUFRLE9BQUssTUFBSSxJQUFFLE9BQUssS0FBSyxZQUFRLEVBQUUsR0FBRztZQUMxQyxNQUFRLE9BQU8sTUFBTSxLQUFDLEtBQUssS0FBSyxFQUFFLEtBQUcsSUFBRTtvQkFDdEMsTUFBTSxlQUFLLEdBQUU7O3VCQUFNLElBQUUsU0FBTyxJQUFFLE9BQUssS0FBQyxJQUFJLEtBQUc7MkJBQUs7Ozs7SUFFekQsV0FBQyxrQkFBSyxHQUFFLE1BQUssR0FBRSxHQUFFOztlQUViLE9BQU8sSUFBSSxVQUFVLFFBQVEsS0FBSyxLQUFLOztvQkFFNUI7O3FCQUNIOzJCQUFXLEtBQUMsS0FBSyxFQUFFOztxQkFDbkI7MkJBQVcsS0FBQyxPQUFPLEVBQUUsRUFBRTs7OzJCQUNaLEtBQUMsTUFBTSxFQUFFLEtBQUs7Ozs7OztXQXhEeEM7OztlQTBETSJ9
