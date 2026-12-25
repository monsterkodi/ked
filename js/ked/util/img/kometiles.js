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
        return kometlooks.dock(u,v,x,y)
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

    kometiles["frame"] = function (size, color, look)
    {
        var dots, fill, gap, glow, line

        ;({line, gap, dots, glow, fill} = kometlooks.LOOKS[look - 1])
        return sprite.paint(size,size,'frame',(function (x, y)
        {
            var d, e, u, v

            u = Math.abs((x + 0.5) / size - 0.5)
            v = Math.abs((y + 0.5) / size - 0.5)
            d = this.box(u,v,0.42,0.42,0.15)
            e = (dots ? this.box(u - 0.36,v - 0.36,dots,dots,dots * 0.4) : Math.hypot(d,_k_.max(0,gap - _k_.min(u,v))) - line)
            return [color,1,_k_.max(_k_.clamp(0,1,0.5 - e * size),glow * Math.exp(-_k_.max(0,e) / 0.02),fill * sprite.cover(d * size))]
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
