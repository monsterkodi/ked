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

    kometiles["farm"] = function (u, v, r, level, live, x, y, load)
    {
        return kometlooks.farm(x,y,r,load)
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

    kometiles["dozer"] = function (u, v, r, level, live, x, y)
    {
        return kometlooks.dozer(x,y)
    }

    kometiles["line"] = function ()
    {
        return null
    }

    kometiles["tile"] = function (size, kind, edges, turn, level = 1, live = true, lights = 'pw', links = '1111', load = 1)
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
            top = this[kind](u,v,r,level,live,x,y,load)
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
