var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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
    kometiles["METAL"] = [150,157,172]
    kometiles["DARK"] = [52,57,70]
    kometiles["PLATE"] = [98,105,121]
    kometiles["POWER"] = [255,200,70]
    kometiles["WATER"] = [64,146,238]
    kometiles["LAMP"] = [255,178,74]
    kometiles["EMBER"] = [255,122,44]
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

    kometiles["panel"] = function (u, v, seed)
    {
        var px, py, seam, tone

        px = Math.floor((u + 0.5) / 0.25)
        py = Math.floor((v + 0.5) / 0.25)
        seam = _k_.min(Math.abs((u + 0.5) % 0.25 - 0.125),0.125)
        seam = _k_.max(seam,Math.abs((v + 0.5) % 0.25 - 0.125))
        tone = 0.86 + 0.24 * sprite.hash(px,py,seed)
        return [this.PLATE.map(function (c)
        {
            return c * tone
        }),((seam > 0.119 ? 0.012 : 0.02)),0,0.25]
    }

    kometiles["pad"] = function (u, v, seed)
    {
        var r

        r = Math.hypot(u,v)
        if (r > 0.4)
        {
            return null
        }
        if (r > 0.375)
        {
            return [this.METAL,0.026,0,0.3]
        }
        return this.panel(u,v,seed)
    }

    kometiles["hab"] = function (u, v)
    {
        return kometlooks.hab(u,v)
    }

    kometiles["farm"] = function (u, v, r, a)
    {
        var d, h, leaf, soil, tint

        d = this.box(u,v,0.34,0.28,0.05)
        if (d > 0)
        {
            return null
        }
        h = 0.05 + 0.17 * Math.sqrt(_k_.max(0,1 - (v / 0.29) ** 2))
        if (d > -0.022 || Math.abs(v) < 0.01 || Math.abs((u + 0.5) % 0.115 - 0.0575) < 0.009)
        {
            return [this.WHITE,h + 0.008,0,0.4]
        }
        leaf = sprite.grain(u * 34,v * 34,3)
        soil = Math.abs(Math.sin(v * 58)) < 0.35
        tint = (soil ? [84,62,40] : [36 + 70 * leaf,84 + 96 * leaf,40])
        return [tint,h,0.2,0.8]
    }

    kometiles["reactor"] = function (u, v, r, a)
    {
        var coil, q

        if (r > 0.33)
        {
            return null
        }
        if (r < 0.115)
        {
            return [[110,232,255],0.05 + 0.11 * Math.sqrt(1 - (r / 0.115) ** 2),1,0.5]
        }
        if (_k_.min(Math.abs(u),Math.abs(v)) < 0.026 && r < 0.26)
        {
            return [this.METAL,0.1,0,0.5]
        }
        q = Math.abs(r - 0.245)
        if (q < 0.062)
        {
            coil = Math.abs(Math.sin(a * 9)) < 0.45
            return [(coil ? [226,142,58] : this.WHITE),0.05 + 1.3 * Math.sqrt(0.062 ** 2 - q * q),0,0.7]
        }
        if (r < 0.15)
        {
            return [[84,190,220],0.045,0.35,0.3]
        }
        return [this.DARK,0.045,0,0.3]
    }

    kometiles["solar"] = function (u, v, r, a)
    {
        var cx, cy, fx, fy, slope, tone, x, y

        x = Math.abs(u)
        y = Math.abs(v)
        if (r < 0.06)
        {
            return [this.WHITE,0.13,0,0.6]
        }
        if (x < 0.03 || y < 0.018 && x < 0.45)
        {
            return [this.METAL,0.1,0,0.5]
        }
        if (x < 0.06 || x > 0.46 || y > 0.42 || y < 0.03)
        {
            return null
        }
        cx = (x - 0.06) / 0.1
        cy = (y - 0.03) / 0.0975
        fx = Math.abs(cx - Math.floor(cx) - 0.5)
        fy = Math.abs(cy - Math.floor(cy) - 0.5)
        if (fx > 0.44 || fy > 0.44)
        {
            return [[156,172,212],0.085,0,0.6]
        }
        tone = 0.75 + 0.5 * sprite.hash(Math.floor(u / 0.1),Math.floor(v / 0.0975),9)
        slope = 0.03 * (fx - 0.25)
        return [[34 * tone,66 * tone,168 * tone],0.08 + slope,0.08,1]
    }

    kometiles["mine"] = function (u, v, r, a)
    {
        var step, warn

        if (r < 0.05)
        {
            return [this.METAL,0.2,0,0.7]
        }
        if (Math.abs(Math.abs(u) - Math.abs(v)) < 0.03 && r < 0.33)
        {
            return [[236,134,48],0.15,0,0.4]
        }
        if (r > 0.3)
        {
            return null
        }
        if (r > 0.215)
        {
            warn = Math.floor(a / Math.PI * 10 + r * 8 + 20) % 2
            return [(warn ? [244,196,56] : [44,42,44]),0.07,0,0.3]
        }
        step = Math.floor((0.215 - r) / 0.04)
        if (step > 2)
        {
            return [this.EMBER,-0.2,0.9,0]
        }
        return [[104 - step * 16,84 - step * 14,66 - step * 12],-0.05 * step - 0.02,0,0]
    }

    kometiles["factory"] = function (u, v, r, a)
    {
        var cx, cy, d, fan, q

        var list = [[0.17,-0.12],[0.17,0.05]]
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            cx = list[_a_][0]
            cy = list[_a_][1]
            q = Math.hypot(u - cx,v - cy)
            if (q < 0.034)
            {
                return [this.EMBER,0.17,1,0]
            }
            if (q < 0.058)
            {
                return [this.METAL,0.23,0,0.5]
            }
        }
        d = this.box(u + 0.1,v + 0.04,0.19,0.23,0.02)
        if (d < 0)
        {
            if (d > -0.02)
            {
                return [[236,170,60],0.165,0,0.3]
            }
            fan = Math.hypot(u + 0.1,v + 0.15)
            if (fan < 0.075 && Math.abs(Math.sin(3 * Math.atan2(v + 0.15,u + 0.1))) > 0.5)
            {
                return [this.DARK,0.13,0,0.2]
            }
            if (fan < 0.09)
            {
                return [this.METAL,0.17,0,0.4]
            }
            if ((-0.02 < v && v < 0.15) && Math.abs(u + 0.1) < 0.14 && Math.abs((v + 0.5) % 0.04 - 0.02) < 0.009)
            {
                return [this.DARK,0.14,0,0.2]
            }
            return [[176,164,150],0.16,0,0.2]
        }
        d = this.box(u - 0.17,v - 0.04,0.12,0.25,0.02)
        if (d < 0)
        {
            if ((0.17 < v && v < 0.21) && Math.abs((u + 0.5) % 0.06 - 0.03) < 0.018)
            {
                return [this.LAMP,0.11,1,0]
            }
            return [[132,122,118],0.11,0,0.2]
        }
        return null
    }

    kometiles["tank"] = function (u, v, r, a)
    {
        var band, best, cx, cy, h, q, R

        best = null
        var list = [[-0.11,-0.09,0.19],[0.17,0.02,0.12],[-0.02,0.2,0.11]]
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            cx = list[_a_][0]
            cy = list[_a_][1]
            R = list[_a_][2]
            q = Math.hypot(u - cx,v - cy)
            if (q > R)
            {
                continue
            }
            h = 0.04 + 1.1 * Math.sqrt(R * R - q * q)
            if (best && best[1] > h)
            {
                continue
            }
            band = Math.abs(v - cy) < 0.016
            best = [(band ? this.WATER : [178,212,236]),h,((band ? 0.7 : 0)),1]
        }
        return best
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

    kometiles["hub"] = function (u, v, r, a, look)
    {
        return kometlooks.hub(look,u,v,r)
    }

    kometiles["line"] = function (u, v, r, a)
    {
        return null
    }

    kometiles["tile"] = function (size, kind, edges, turn, look)
    {
        var open, pipes, seed, shape, tubes, wires

        seed = kind.length * 7 + edges.charCodeAt(0)
        pipes = this.pathsFor(kind,edges,'w')
        wires = this.pathsFor(kind,edges,'p')
        tubes = this.pathsFor(kind,edges,'h')
        open = _k_.in(kind,['hub','hab','mine'])
        shape = (function (u, v)
        {
            var a, d, i, line, paths, r, spot, t, top, type

            for (i = 0; i < turn; i++)
            {
                ;[u,v] = [v,-u]
            }
            r = Math.hypot(u,v)
            a = Math.atan2(v,u)
            top = this[kind](u,v,r,a,look)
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
            if (top)
            {
                return top
            }
            if (_k_.in(kind,['reactor','mine']))
            {
                return this.pad(u,v,seed)
            }
            return null
        }).bind(this)
        if (kind === 'hub')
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRpbGVzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC91dGlsL2ltZy9rb21ldGlsZXMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFNLGlCQUFBO09BQVcsZ0JBQUE7T0FBVSxhQUFBOzs7QUFFMUIsYUFBRDs7Ozs7SUFFSSxXQUFDLFdBQVUsRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLElBQUksR0FBRztJQUNqQyxXQUFDLFdBQVMsSUFBSSxJQUFJO0lBQ2xCLFdBQUMsV0FBUyxJQUFJLElBQUk7SUFDbEIsV0FBQyxVQUFTLEdBQUcsR0FBRztJQUNoQixXQUFDLFdBQVMsR0FBRyxJQUFJO0lBQ2pCLFdBQUMsV0FBUyxJQUFJLElBQUk7SUFDbEIsV0FBQyxXQUFTLEdBQUcsSUFBSTtJQUNqQixXQUFDLFVBQVMsSUFBSSxJQUFJO0lBQ2xCLFdBQUMsV0FBUyxJQUFJLElBQUk7SUFJbEIsV0FBQyx1QkFBVSxNQUFLLE9BQU07Ozs7UUFFbEIsaUJBQWMsaUJBQVE7O21CQUFNLE1BQU0sT0FBTTs7c0JBQzFCOzs7O1lBRVgsU0FBUSxVQUFXLEtBQUssV0FBVSxLQUFNLEtBQUssS0FBRyxLQUFLLE9BQU07O2NBQ3pELEdBQUcsTUFBTSxLQUFDLEtBQUssS0FBSztjQUNwQixHQUFHLE1BQU0sS0FBQyxLQUFLLEtBQUs7cUJBQ2pCLEdBQUcsS0FBRyxNQUFJLEVBQUUsR0FBRyxLQUFHLE1BQUk7O2VBRTlCLEtBQUssZUFBSzs7b0JBQU8sSUFBSSxLQUFDLEtBQUs7Ozs7SUFFL0IsV0FBQyxzQkFBUyxPQUFNLEdBQUU7Ozs7UUFFZCxPQUFPO1FBQ1AsS0FBTzs0QkFFSzs7O1lBQVI7Z0JBQ0csS0FBSzs7a0JBQ0gsR0FBRyxNQUFNLEtBQUs7Z0JBQ2YsSUFBSSxJQUFFLEtBQUcsSUFBRTtnQkFDWCxLQUFJLElBQUksSUFBSSxLQUFLLE1BQU0sRUFBRSxjQUFTLElBQUUsS0FBRyxJQUFFO2dCQUN6QyxJQUFJLE1BQUk7Ozs7Z0JBRVIsYUFBUSxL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
