var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var kometiles

import kometlooks from "./kometlooks.js"
import kometrock from "./kometrock.js"
import sprite from "./sprite.js"


kometiles = (function ()
{
    function kometiles ()
    {}

    kometiles["DIRS"] = [[0,-1],[1,0],[0,1],[-1,0]]
    kometiles["pathsFor"] = function (kind, edges, type)
    {
        var ax, ay, bx, by, list

        list = [0,1,2,3].filter(function (i)
        {
            return edges[i] === type
        })
        if (_k_.empty(list))
        {
            return []
        }
        if (kind === 'line' && list.length === 2 && list[1] - list[0] !== 2)
        {
            ;[ax,ay] = this.DIRS[list[0]]
            ;[bx,by] = this.DIRS[list[1]]
            return [{x:(ax + bx) / 2,y:(ay + by) / 2}]
        }
        return list.map((function (i)
        {
            return {dir:this.DIRS[i]}
        }).bind(this))
    }

    kometiles["nearest"] = function (paths, u, v)
    {
        var at, best, d, dx, dy, path, t

        best = 9
        at = 0
        var list = _k_.list(paths)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            path = list[_a_]
            if (path.dir)
            {
                ;[dx,dy] = path.dir
                t = u * dx + v * dy
                d = (t < 0 ? Math.hypot(u,v) : Math.abs(u * dy - v * dx))
                t = 0.5 - t
            }
            else
            {
                d = Math.abs(Math.hypot(u - path.x,v - path.y) - 0.5)
                t = Math.atan2(Math.abs(v - path.y),Math.abs(u - path.x)) * 0.5
                t = _k_.min(t,Math.PI / 4 - t)
            }
            if (d < best)
            {
                best = d
                at = t
            }
        }
        return [best,at]
    }

    kometiles["box"] = function (u, v, w, h, r)
    {
        return sprite.box(u,v,w,h,r)
    }

    kometiles["hab"] = function (u, v)
    {
        return kometlooks.hab(u,v)
    }

    kometiles["farm"] = function (u, v, r, a, look, x, y)
    {
        return kometlooks.farm(x,y,r)
    }

    kometiles["reactor"] = function (u, v, r, a, look, x, y)
    {
        return kometlooks.reactor(look,x,y,r)
    }

    kometiles["solar"] = function (u, v, r, a, look, x, y)
    {
        return kometlooks.solar(x,y)
    }

    kometiles["mine"] = function (u, v, r, a, look, x, y)
    {
        return kometlooks.mine(x,y)
    }

    kometiles["factory"] = function (u, v, r, a, look, x, y)
    {
        return kometlooks.factory(x,y)
    }

    kometiles["tank"] = function (u, v, r, a, look, x, y)
    {
        return kometlooks.tank(x,y)
    }

    kometiles["dock"] = function (u, v, r, a, look, x, y)
    {
        return kometlooks.dock(look,u,v,x,y)
    }

    kometiles["hub"] = function (u, v, r)
    {
        return kometlooks.hub(u,v,r)
    }

    kometiles["line"] = function (u, v, r, a)
    {
        return null
    }

    kometiles["tile"] = function (size, kind, edges, turn, look)
    {
        var pipes, shape, tubes, wires

        pipes = this.pathsFor(kind,edges,'w')
        wires = this.pathsFor(kind,edges,'p')
        tubes = this.pathsFor(kind,edges,'h')
        shape = (function (x, y)
        {
            var a, d, i, paths, r, spot, t, top, type, u, v

            u = x
            v = y
            for (i = 0; i < turn; i++)
            {
                ;[u,v] = [v,-u]
            }
            r = Math.hypot(u,v)
            a = Math.atan2(v,u)
            top = this[kind](u,v,r,a,look,x,y)
            if (top)
            {
                return top
            }
            var list = [[pipes,'water'],[wires,'power'],[tubes,'hull']]
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                paths = list[_a_][0]
                type = list[_a_][1]
                if (_k_.empty((paths)))
                {
                    continue
                }
                ;[d,t] = this.nearest(paths,u,v)
                spot = kometlooks[type](d,t)
                if (spot)
                {
                    return spot
                }
            }
            return null
        }).bind(this)
        if (_k_.in(kind,kometlooks.LARGE))
        {
            return this.spread(size,kind,shape)
        }
        return sprite.relief(size,`komet ${kind}`,shape,2,0.94,kometlooks.SUN)
    }

    kometiles["spread"] = function (size, kind, shape)
    {
        var inside, look, span, spot, sun, wide

        wide = size + 2 * Math.round(size * 0.15)
        span = wide / size
        sun = kometlooks.SUN
        look = {ambient:sun.ambient,sun:sun.sun,dark:sun.dark,hard:sun.hard * span,steps:sun.steps,grid:sun.grid * span,drop:sun.drop / span,flare:sun.flare,smooth:true}
        inside = function (q)
        {
            return (Math.abs(q) > 0.5 ? 0.48 * Math.sign(q) : q)
        }
        spot = (function (x, y)
        {
            var color, gloss, glow, high, low, part, solid, u, v

            u = x * span
            v = y * span
            part = shape(inside(u),inside(v))
            if (!part)
            {
                return null
            }
            ;[color,high,glow,gloss,solid,low] = part
            if (_k_.max(Math.abs(u),Math.abs(v)) > 0.5)
            {
                return [color,high / span,0,0,0,0]
            }
            return [color,high / span,glow,gloss,1,((low != null ? low : high)) / span]
        }).bind(this)
        return sprite.relief(wide,`komet ${kind}`,spot,2,0.94,look)
    }

    kometiles["asteroid"] = function (size, span, seed)
    {
        return kometrock.asteroid(size,span,seed)
    }

    kometiles["ground"] = function (size, span)
    {
        return kometrock.ground(size,span)
    }

    kometiles["star"] = function (size, color)
    {
        return sprite.paint(size,size,'star',function (x, y)
        {
            var r

            r = Math.hypot((x + 0.5) / size * 2 - 1,(y + 0.5) / size * 2 - 1)
            return [color,1,_k_.min(1,1.3 * Math.exp(-r * r * 5) * _k_.clamp(0,1,(1.2 - r) * 3))]
        })
    }

    kometiles["frame"] = function (size, color)
    {
        return sprite.paint(size,size,'frame',(function (x, y)
        {
            var d, line, u, v

            d = this.box((x + 0.5) / size - 0.5,(y + 0.5) / size - 0.5,0.485,0.485,0.09)
            u = Math.abs((x + 0.5) / size - 0.5)
            v = Math.abs((y + 0.5) / size - 0.5)
            line = _k_.clamp(0,1,0.5 - d * size) * _k_.clamp(0,1,0.5 + (d + 0.03) * size)
            if (_k_.min(u,v) < 0.22)
            {
                line = 0
            }
            return [color,1,_k_.max(line,0.14 * _k_.clamp(0,1,0.5 - d * size))]
        }).bind(this))
    }

    kometiles["card"] = function (size, color, lit)
    {
        return sprite.paint(size,size,'card',(function (x, y)
        {
            var back, d, edge, fill, rim, tone, u, v

            u = (x + 0.5) / size - 0.5
            v = (y + 0.5) / size - 0.5
            d = this.box(u,v,0.495,0.495,0.07)
            fill = sprite.cover(d * size)
            rim = _k_.clamp(0,1,0.5 + (d + 0.016) * size)
            tone = 0.9 - 0.5 * v
            back = [26,28,40].map(function (c)
            {
                return c * tone
            })
            edge = color.map(function (c)
            {
                return c * ((lit ? 1 : 0.45))
            })
            return [back.map(function (c, i)
            {
                return c * (1 - rim) + edge[i] * rim
            }),1,fill]
        }).bind(this))
    }

    kometiles["get"] = function (t, kind, args)
    {
        return sprite.get(t,`komet ${kind} ${args.join(' ')}`,(function ()
        {
            return this[kind].apply(this,args)
        }).bind(this))
    }

    return kometiles
})()

export default kometiles;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRpbGVzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC91dGlsL2ltZy9rb21ldGlsZXMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFNLGlCQUFBO09BQVcsZ0JBQUE7T0FBVSxhQUFBOzs7QUFFMUIsYUFBRDs7Ozs7SUFFSSxXQUFDLFdBQVEsRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLElBQUksR0FBRztJQUkvQixXQUFDLHVCQUFVLE1BQUssT0FBTTs7OztRQUVsQixpQkFBYyxpQkFBUTs7bUJBQU0sTUFBTSxPQUFNOztzQkFDMUI7Ozs7WUFFWCxTQUFRLFVBQVcsS0FBSyxXQUFVLEtBQU0sS0FBSyxLQUFHLEtBQUssT0FBTTs7Y0FDekQsR0FBRyxNQUFNLEtBQUMsS0FBSyxLQUFLO2NBQ3BCLEdBQUcsTUFBTSxLQUFDLEtBQUssS0FBSztxQkFDakIsR0FBRyxLQUFHLE1BQUksRUFBRSxHQUFHLEtBQUcsTUFBSTs7ZUFFOUIsS0FBSyxlQUFLOztvQkFBTyxJQUFJLEtBQUMsS0FBSzs7OztJQUUvQixXQUFDLHNCQUFTLE9BQU0sR0FBRTs7OztRQUVkLE9BQU87UUFDUCxLQUFPOzRCQUVLOzs7WUFBUjtnQkFDRyxLQUFLOztrQkFDSCxHQUFHLE1BQU0sS0FBSztnQkFDZixJQUFJLElBQUUsS0FBRyxJQUFFO2dCQUNYLEtBQUksSUFBSSxJQUFJLEtBQUssTUFBTSxFQUFFLGNBQVMsSUFBRSxLQUFHLElBQUU7Z0JBQ3pDLElBQUksTUFBSTs7OztnQkFFUixhQUFRLEtBQUssTUFBTSxJQUFFLEtBQUssRUFBRSxJQUFFLEtBQUssS0FBRztnQkFDdEMsSUFBSSxLQUFLLGVBQVUsSUFBRSxLQUFLLFlBQU8sSUFBRSxLQUFLLE1BQUk7Z0JBQzVDLFlBQVEsRUFBRSxLQUFLLEtBQUcsSUFBRTs7Z0JBQ3JCLElBQUk7O2dCQUNILE9BQU87Z0JBQ1AsS0FBTzs7O2dCQUVkLEtBQUs7OztJQUlWLFdBQUMsa0JBQUssR0FBRSxHQUFFLEdBQUUsR0FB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
