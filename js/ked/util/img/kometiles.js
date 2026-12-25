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
    kometiles["pathsFor"] = function (kind, edges, links, type)
    {
        var ax, ay, bx, by, level, list, upright

        list = [0,1,2,3].filter(function (i)
        {
            return edges[i] === type
        })
        if (type === 'h' && kind !== 'line')
        {
            list = list.filter(function (i)
            {
                return links[i] === '1'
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
            return [{x:(ax + bx) / 2,y:(ay + by) / 2,upright:links[upright] === '0',level:links[level] === '0'}]
        }
        return list.map((function (i)
        {
            return {dir:this.DIRS[i],shut:links[i] === '0'}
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
        var gap, hot, over, pipes, shape, tubes, wet, wires

        pipes = this.pathsFor(kind,edges,links,'w')
        wires = this.pathsFor(kind,edges,links,'p')
        tubes = this.pathsFor(kind,edges,links,'h')
        wet = _k_.in('w',lights)
        hot = _k_.in('p',lights)
        gap = kometlooks.gap(kind)
        over = kind === 'line' && !_k_.empty(tubes)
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
                spot = (ends ? kometlooks.ending(type,d,t,gap) : kometlooks[type](d,t))
                if (spot && over && type !== 'hull')
                {
                    spot[1] += kometlooks.bridge(t)
                }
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRpbGVzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC91dGlsL2ltZy9rb21ldGlsZXMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFNLGlCQUFBO09BQVcsZ0JBQUE7T0FBVSxhQUFBOzs7QUFFMUIsYUFBRDs7Ozs7SUFFSSxXQUFDLFdBQVEsRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLElBQUksR0FBRztJQUkvQixXQUFDLHVCQUFVLE1BQUssT0FBTSxPQUFNOzs7O1FBRXhCLGlCQUFjLGlCQUFROzttQkFBTSxNQUFNLE9BQU07O1lBQ00sU0FBUSxPQUFRLFNBQVE7O1lBQXRFLE9BQU8sS0FBSyxpQkFBUTs7dUJBQU0sTUFBTSxPQUFNOzs7c0JBQ3hCOzs7O1lBRVgsU0FBUSxVQUFXLEtBQUssV0FBVSxLQUFNLEtBQUssS0FBRyxLQUFLLE9BQU07O2NBQ3pELEdBQUcsTUFBTSxLQUFDLEtBQUssS0FBSztjQUNwQixHQUFHLE1BQU0sS0FBQyxLQUFLLEtBQUs7WUFDckIsV0FBVSxLQUFLLEtBQUcsTUFBSyxJQUFJLEtBQUssS0FBSyxLQUFLO1lBQzFDLFNBQVUsS0FBSyxLQUFHLE1BQUssSUFBSSxLQUFLLEtBQUssS0FBSztxQkFDdEMsR0FBRyxLQUFHLE1BQUksRUFBRSxHQUFHLEtBQUcsTUFBSSxFQUFFLFFBQVEsTUFBTSxhQUFVLElBQUksTUFBTSxNQUFNLFdBQVE7O2VBRWhGLEtBQUssZUFBSzs7b0JBQU8sSUFBSSxLQUFDLEtBQUssR0FBRyxLQUFLLE1BQU0sT0FBSTs7OztJQUVqRCxXQUFDLHNCQUFTLE9BQU0sR0FBRTs7OztRQUVkLE9BQU87UUFDUCxLQUFPO1FBQ1AsT0FBTzs0QkFFSzs7O1lBQVI7Z0JBQ0csS0FBSzs7a0JBQ0gsR0FBRyxNQUFNLEtBQUs7Z0JBQ2YsSUFBSSxJQUFFLEtBQUcsSUFBRTtnQkFDWCxLQUFJLElBQUksSUFBSSxLQUFLLE1BQU0sRUFBRSxjQUFTLElBQUUsS0FBRyxJQUFFO2dCQUN6QyxJQUFJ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
