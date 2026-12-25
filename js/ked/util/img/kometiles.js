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

    kometiles["hab"] = function (u, v)
    {
        return kometlooks.hab(u,v)
    }

    kometiles["farm"] = function (u, v, r, level, live, x, y)
    {
        return kometlooks.farm(x,y,r)
    }

    kometiles["reactor"] = function (u, v, r, level, live, x, y)
    {
        return kometlooks.reactor(level,x,y,r)
    }

    kometiles["solar"] = function (u, v, r, level, live, x, y)
    {
        return kometlooks.solar(x,y)
    }

    kometiles["mine"] = function (u, v, r, level, live, x, y)
    {
        return kometlooks.mine(x,y)
    }

    kometiles["factory"] = function (u, v, r, level, live, x, y)
    {
        return kometlooks.factory(x,y,live)
    }

    kometiles["tank"] = function (u, v, r, level, live, x, y)
    {
        return kometlooks.tank(x,y)
    }

    kometiles["dock"] = function (u, v, r, level, live, x, y)
    {
        return kometlooks.dock(u,v,x,y,live)
    }

    kometiles["hub"] = function (u, v, r)
    {
        return kometlooks.hub(u,v,r)
    }

    kometiles["line"] = function ()
    {
        return null
    }

    kometiles["tile"] = function (size, kind, edges, turn, level = 1, live = true, lights = 'pw')
    {
        var hot, pipes, shape, tubes, wet, wires

        pipes = this.pathsFor(kind,edges,'w')
        wires = this.pathsFor(kind,edges,'p')
        tubes = this.pathsFor(kind,edges,'h')
        wet = _k_.in('w',lights)
        hot = _k_.in('p',lights)
        shape = (function (x, y)
        {
            var d, i, lit, paths, r, spot, t, top, type, u, v

            u = x
            v = y
            for (i = 0; i < turn; i++)
            {
                ;[u,v] = [v,-u]
            }
            r = Math.hypot(u,v)
            top = this[kind](u,v,r,level,live,x,y)
            if (top)
            {
                return ((live ? top : kometlooks.asleep(top)))
            }
            var list = [[pipes,'water',wet],[wires,'power',hot],[tubes,'hull',true]]
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                paths = list[_a_][0]
                type = list[_a_][1]
                lit = list[_a_][2]
                if (_k_.empty((paths)))
                {
                    continue
                }
                ;[d,t] = this.nearest(paths,u,v)
                spot = kometlooks[type](d,t)
                if (spot)
                {
                    return ((lit ? spot : kometlooks.asleep(spot)))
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
            var e, u, v

            u = Math.abs((x + 0.5) / size - 0.5)
            v = Math.abs((y + 0.5) / size - 0.5)
            e = Math.hypot(sprite.box(u,v,0.42,0.42,0.15),_k_.max(0,0.23 - _k_.min(u,v))) - 0.011
            return [color,1,_k_.max(sprite.cover(e * size),0.4 * Math.exp(-_k_.max(0,e) / 0.02))]
        }).bind(this))
    }

    kometiles["card"] = function (size, lit)
    {
        return sprite.paint(size,size,'card',(function (x, y)
        {
            var d, e, shine, tone

            d = sprite.box((x + 0.5) / size - 0.5,(y + 0.5) / size - 0.5,0.46,0.46,0.12)
            e = Math.abs(d) - 0.006
            shine = _k_.max(sprite.cover(e * size),((lit ? 0.4 * Math.exp(-_k_.max(0,e) / 0.014) : 0)))
            tone = 240 * shine * ((lit ? 1 : 0.42))
            return [[10 + tone,11 + tone,14 + tone],1,_k_.max(sprite.cover(d * size),shine)]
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRpbGVzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC91dGlsL2ltZy9rb21ldGlsZXMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFNLGlCQUFBO09BQVcsZ0JBQUE7T0FBVSxhQUFBOzs7QUFFMUIsYUFBRDs7Ozs7SUFFSSxXQUFDLFdBQVEsRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLElBQUksR0FBRztJQUkvQixXQUFDLHVCQUFVLE1BQUssT0FBTTs7OztRQUVsQixpQkFBYyxpQkFBUTs7bUJBQU0sTUFBTSxPQUFNOztzQkFDMUI7Ozs7WUFFWCxTQUFRLFVBQVcsS0FBSyxXQUFVLEtBQU0sS0FBSyxLQUFHLEtBQUssT0FBTTs7Y0FDekQsR0FBRyxNQUFNLEtBQUMsS0FBSyxLQUFLO2NBQ3BCLEdBQUcsTUFBTSxLQUFDLEtBQUssS0FBSztxQkFDakIsR0FBRyxLQUFHLE1BQUksRUFBRSxHQUFHLEtBQUcsTUFBSTs7ZUFFOUIsS0FBSyxlQUFLOztvQkFBTyxJQUFJLEtBQUMsS0FBSzs7OztJQUUvQixXQUFDLHNCQUFTLE9BQU0sR0FBRTs7OztRQUVkLE9BQU87UUFDUCxLQUFPOzRCQUVLOzs7WUFBUjtnQkFDRyxLQUFLOztrQkFDSCxHQUFHLE1BQU0sS0FBSztnQkFDZixJQUFJLElBQUUsS0FBRyxJQUFFO2dCQUNYLEtBQUksSUFBSSxJQUFJLEtBQUssTUFBTSxFQUFFLGNBQVMsSUFBRSxLQUFHLElBQUU7Z0JBQ3pDLElBQUksTUFBSTs7OztnQkFFUixhQUFRLEtBQUssTUFBTSxJQUFFLEtBQUssRUFBRSxJQUFFLEtBQUssS0FBRztnQkFDdEMsSUFBSSxLQUFLLGVBQVUsSUFBRSxLQUFLLFlBQU8sSUFBRSxLQUFLLE1BQUk7Z0JBQzVDLFlBQVEsRUFBRSxLQUFLLEtBQUcsSUFBRTs7Z0JBQ3JCLElBQUk7O2dCQUNILE9BQU87Z0JBQ1AsS0FBTzs7O2dCQUVkLEtBQUs7OztJQUlWLFdBQUMsa0JBQUssR0FBRTs7ZUFBSyxXQUFXLElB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
