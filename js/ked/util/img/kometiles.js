var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var kometiles

import kometcrew from "./kometcrew.js"
import kometlooks from "./kometlooks.js"
import kometrock from "./kometrock.js"
import sprite from "./sprite.js"


kometiles = (function ()
{
    function kometiles ()
    {}

    kometiles["DIRS"] = [[0,-1],[1,0],[0,1],[-1,0]]
    kometiles["pathsFor"] = function (kind, edges, links, type)
    {
        var ax, ay, bx, by, level, list, upright

        list = [0,1,2,3].filter(function (i)
        {
            return edges[i] === type
        })
        if (kind !== 'line')
        {
            list = list.filter(function (i)
            {
                return links[i] !== 'x'
            })
        }
        if (_k_.empty(list))
        {
            return []
        }
        if (kind === 'line' && list.length === 2 && list[1] - list[0] !== 2)
        {
            ;[ax,ay] = this.DIRS[list[0]]
            ;[bx,by] = this.DIRS[list[1]]
            upright = (list[0] % 2 === 0 ? list[0] : list[1])
            level = (list[0] % 2 === 0 ? list[1] : list[0])
            return [{x:(ax + bx) / 2,y:(ay + by) / 2,upright:links[upright] !== '1',level:links[level] !== '1'}]
        }
        return list.map((function (i)
        {
            return {dir:this.DIRS[i],shut:links[i] !== '1'}
        }).bind(this))
    }

    kometiles["nearest"] = function (paths, u, v)
    {
        var at, best, d, dx, dy, ends, path, shut, t

        best = 9
        at = 0
        ends = false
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
                shut = path.shut
            }
            else
            {
                d = Math.abs(Math.hypot(u - path.x,v - path.y) - 0.5)
                t = Math.atan2(Math.abs(v - path.y),Math.abs(u - path.x)) * 0.5
                shut = (t < Math.PI / 8 ? path.upright : path.level)
                t = _k_.min(t,Math.PI / 4 - t)
            }
            if (d < best)
            {
                best = d
                at = t
                ends = shut
            }
        }
        return [best,at,ends]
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

    kometiles["tile"] = function (size, kind, edges, turn, level = 1, live = true, lights = 'pw', links = '1111')
    {
        var gap, hot, over, pipes, port, shape, tubes, wet, wires

        pipes = this.pathsFor(kind,edges,links,'w')
        wires = this.pathsFor(kind,edges,links,'p')
        tubes = this.pathsFor(kind,edges,links,'h')
        wet = _k_.in('w',lights)
        hot = _k_.in('p',lights)
        over = kind === 'line' && !_k_.empty(tubes)
        port = !(_k_.in(kind,['line','solar']))
        gap = _k_.in(kind,(kometlooks.LARGE ? 0.006 : 0.035))
        shape = (function (x, y)
        {
            var d, ends, i, lit, paths, r, spot, t, top, type, u, v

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
                ;[d,t,ends] = this.nearest(paths,u,v)
                spot = (ends ? kometlooks.ending(type,d,t,gap,port) : kometlooks[type](d,t))
                if (spot && over && type !== 'hull')
                {
                    spot[1] += kometlooks.bridge(t)
                }
                if (spot)
                {
                    return ((lit ? spot : kometlooks.unlit(spot)))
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

    kometiles["asteroid"] = function (size, span, seed, shape)
    {
        return kometrock.asteroid(size,span,seed,shape)
    }

    kometiles["ground"] = function (size, span)
    {
        return kometrock.ground(size,span)
    }

    kometiles["stand"] = function (size)
    {
        return kometcrew.stand(size)
    }

    kometiles["float"] = function (size, frame)
    {
        return kometcrew.float(size,frame)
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

    kometiles["plate"] = function (w, h)
    {
        return sprite.paint(w,h,'plate',(function (x, y)
        {
            return [[10,11,14],1,0.9 * sprite.cover(sprite.box(x + 0.5 - w / 2,y + 0.5 - h / 2,w / 2,h / 2,h * 0.3))]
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRpbGVzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC91dGlsL2ltZy9rb21ldGlsZXMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFNLGdCQUFBO09BQVUsaUJBQUE7T0FBVyxnQkFBQTtPQUFVLGFBQUE7OztBQUVwQyxhQUFEOzs7OztJQUVJLFdBQUMsV0FBUSxFQUFFLEtBQUssRUFBRSxJQUFJLEVBQUUsSUFBSSxHQUFHO0lBSS9CLFdBQUMsdUJBQVUsTUFBSyxPQUFNLE9BQU07Ozs7UUFFeEIsaUJBQWMsaUJBQVE7O21CQUFNLE1BQU0sT0FBTTs7WUFDTSxTQUFROztZQUF0RCxPQUFPLEtBQUssaUJBQVE7O3VCQUFNLE1BQU0sT0FBTTs7O3NCQUN4Qjs7OztZQUVYLFNBQVEsVUFBVyxLQUFLLFdBQVUsS0FBTSxLQUFLLEtBQUcsS0FBSyxPQUFNOztjQUN6RCxHQUFHLE1BQU0sS0FBQyxLQUFLLEtBQUs7Y0FDcEIsR0FBRyxNQUFNLEtBQUMsS0FBSyxLQUFLO1lBQ3JCLFdBQVUsS0FBSyxLQUFHLE1BQUssSUFBSSxLQUFLLEtBQUssS0FBSztZQUMxQyxTQUFVLEtBQUssS0FBRyxNQUFLLElBQUksS0FBSyxLQUFLLEtBQUs7cUJBQ3RDLEdBQUcsS0FBRyxNQUFJLEVBQUUsR0FBRyxLQUFHLE1BQUksRUFBRSxRQUFRLE1BQU0sYUFBVSxJQUFJLE1BQU0sTUFBTSxXQUFROztlQUVoRixLQUFLLGVBQUs7O29CQUFPLElBQUksS0FBQyxLQUFLLEdBQUcsS0FBSyxNQUFNLE9BQUk7Ozs7SUFFakQsV0FBQyxzQkFBUyxPQUFNLEdBQUU7Ozs7UUFFZCxPQUFPO1FBQ1AsS0FBTztRQUNQLE9BQU87NEJBRUs7OztZQUFSO2dCQUNHLEtBQUs7O2tCQUNILEdBQUcsTUFBTSxLQUFLO2dCQUNmLElBQUksSUFBRSxLQUFHLElBQUU7Z0JBQ1gsS0FBSSxJQUFJLElBQUksS0FBSyxNQUFNLEVBQUUsY0FBUyxJQUFFLEtBQUcsSUFBRTtnQkFDekMsSUFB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
