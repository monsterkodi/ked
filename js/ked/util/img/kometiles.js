var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var kometiles

import kometlooks from "./kometlooks.js"
import kometrock from "./kometrock.js"
import sprite from "./sprite.js"


kometiles = (function ()
{
    function kometiles ()
    {}

    kometiles["DIRS"] = [[0,-1],[1,0],[0,1],[-1,0]]
    kometiles["WHITE"] = [190,195,205]
    kometiles["DARK"] = [52,57,70]
    kometiles["POWER"] = [255,200,70]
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
        return kometlooks.tank(look,x,y)
    }

    kometiles["dock"] = function (u, v, r, a)
    {
        var nose, part, q, spot, x

        x = Math.abs(u)
        if (x < 0.03 && (0.13 < v && v < 0.155))
        {
            return [[96,180,255],0.13,1,0]
        }
        nose = 0.05 * Math.sqrt(_k_.clamp(0,1,(v + 0.2) / 0.13))
        if (x < nose && v < 0.13)
        {
            if ((-0.13 < v && v < -0.09))
            {
                return [[60,90,140],0.15,0,1]
            }
            return [this.WHITE,0.1 + Math.sqrt(_k_.max(0,nose * nose - x * x)),0,0.6]
        }
        if (x < (v + 0.04) * 0.9 && v < 0.12 && x > (v + 0.0) * 0.9)
        {
            return [[212,92,72],0.1,0,0.4]
        }
        if (x < (v + 0.04) * 0.9 && v < 0.12)
        {
            return [[204,210,220],0.1,0,0.4]
        }
        q = Math.abs(r - 0.32)
        if (q < 0.07)
        {
            part = a / Math.PI * 6
            spot = Math.abs(part - Math.floor(part) - 0.5) < 0.14 && q < 0.022
            if (spot)
            {
                return [((Math.floor(part) & 1 ? [255,76,66] : [90,255,140])),0.115,1,0]
            }
            return [this.WHITE,0.05 + Math.sqrt(0.07 ** 2 - q * q),0,0.5]
        }
        if (r > 0.32)
        {
            return null
        }
        if (_k_.min(x,Math.abs(v)) < 0.008 && r > 0.12)
        {
            return [this.POWER,0.032,0.7,0]
        }
        return [this.DARK,0.03,0,0.4]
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
        var open, pipes, shape, tubes, wires

        pipes = this.pathsFor(kind,edges,'w')
        wires = this.pathsFor(kind,edges,'p')
        tubes = this.pathsFor(kind,edges,'h')
        open = _k_.in(kind,['hub','hab','farm','reactor','solar','mine','factory','tank'])
        shape = (function (x, y)
        {
            var a, d, i, line, paths, r, spot, t, top, type, u, v

            u = x
            v = y
            for (i = 0; i < turn; i++)
            {
                ;[u,v] = [v,-u]
            }
            r = Math.hypot(u,v)
            a = Math.atan2(v,u)
            top = this[kind](u,v,r,a,look,x,y)
            if (top && (open || top[1] > 0.17))
            {
                return top
            }
            line = null
            var list = [[pipes,'water'],[wires,'power'],[tubes,'hull']]
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                paths = list[_a_][0]
                type = list[_a_][1]
                if (_k_.empty((paths)) || line)
                {
                    continue
                }
                ;[d,t] = this.nearest(paths,u,v)
                spot = kometlooks[type](d,t)
                if (spot && (!top || spot[1] > top[1]))
                {
                    top = spot
                    line = spot
                }
            }
            return top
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRpbGVzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC91dGlsL2ltZy9rb21ldGlsZXMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFNLGlCQUFBO09BQVcsZ0JBQUE7T0FBVSxhQUFBOzs7QUFFMUIsYUFBRDs7Ozs7SUFFSSxXQUFDLFdBQVUsRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLElBQUksR0FBRztJQUNqQyxXQUFDLFdBQVMsSUFBSSxJQUFJO0lBQ2xCLFdBQUMsVUFBUyxHQUFHLEdBQUc7SUFDaEIsV0FBQyxXQUFTLElBQUksSUFBSTtJQUlsQixXQUFDLHVCQUFVLE1BQUssT0FBTTs7OztRQUVsQixpQkFBYyxpQkFBUTs7bUJBQU0sTUFBTSxPQUFNOztzQkFDMUI7Ozs7WUFFWCxTQUFRLFVBQVcsS0FBSyxXQUFVLEtBQU0sS0FBSyxLQUFHLEtBQUssT0FBTTs7Y0FDekQsR0FBRyxNQUFNLEtBQUMsS0FBSyxLQUFLO2NBQ3BCLEdBQUcsTUFBTSxLQUFDLEtBQUssS0FBSztxQkFDakIsR0FBRyxLQUFHLE1BQUksRUFBRSxHQUFHLEtBQUcsTUFBSTs7ZUFFOUIsS0FBSyxlQUFLOztvQkFBTyxJQUFJLEtBQUMsS0FBSzs7OztJQUUvQixXQUFDLHNCQUFTLE9BQU0sR0FBRTs7OztRQUVkLE9BQU87UUFDUCxLQUFPOzRCQUVLOzs7WUFBUjtnQkFDRyxLQUFLOztrQkFDSCxHQUFHLE1BQU0sS0FBSztnQkFDZixJQUFJLElBQUUsS0FBRyxJQUFFO2dCQUNYLEtBQUksSUFBSSxJQUFJLEtBQUssTUFBTSxFQUFFLGNBQVMsSUFBRSxLQUFHLElBQUU7Z0JBQ3pDLElBQUksTUFBSTs7OztnQkFFUixhQUFRLEtBQUssTUFBTSxJQUFFLEtBQUssRUFBRSxJQUFFLEtBQUssS0FBRztnQkFDdEMsSUFBSSxLQUFLLGVBQVUsSUFBRSxLQUFLLFlBQU8sSUFBRSxLQUFLLE1BQUk7Z0JBQzVDLFlBQVEsRUFBRSxLQUFLLEtBQUcsSUFBRTs7Z0JBQ3JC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
