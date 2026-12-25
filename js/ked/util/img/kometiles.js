var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var kometiles

import kometlooks from "./kometlooks.js"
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
    kometiles["ROCK"] = [134,126,118]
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

    kometiles["water"] = function (d, t)
    {
        var r, ring

        if (d > 0.072)
        {
            return null
        }
        ring = t < 0.035 || Math.abs((t + 0.03) % 0.167 - 0.0835) < 0.014
        r = (ring ? 0.072 : 0.055)
        if (d > r)
        {
            return null
        }
        return [(ring ? this.METAL : this.WATER),0.03 + Math.sqrt(r * r - d * d),(ring ? 0 : 0.12),0.9]
    }

    kometiles["power"] = function (d, t)
    {
        var clip

        if (d > 0.075)
        {
            return null
        }
        clip = t < 0.035 || Math.abs((t + 0.03) % 0.167 - 0.0835) < 0.014
        if (d < 0.018 && !clip)
        {
            return [this.POWER,0.062,1,0]
        }
        if (clip)
        {
            return [[196,142,62],0.075,0,0.4]
        }
        if (d < 0.055)
        {
            return [this.DARK,0.05,0,0.3]
        }
        return null
    }

    kometiles["hull"] = function (d, t)
    {
        var h, off, r, rib

        if (d > 0.15)
        {
            return null
        }
        off = Math.abs((t + 0.03) % 0.167 - 0.0835)
        rib = t < 0.04 || off < 0.012
        r = (rib ? 0.15 : 0.13)
        if (d > r)
        {
            return null
        }
        h = 0.03 + 0.8 * Math.sqrt(r * r - d * d)
        if (rib)
        {
            return [this.METAL,h,0,0.4]
        }
        if (d < 0.03 && off > 0.04)
        {
            return [this.LAMP,h,0.95,0]
        }
        return [this.WHITE,h,0,0.35]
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

    kometiles["hab"] = function (u, v, r, a)
    {
        var h, lit, part, ring, slit

        if (r > 0.31)
        {
            return null
        }
        if (r > 0.28)
        {
            return [this.METAL,0.07,0,0.3]
        }
        h = 0.06 + 0.19 * Math.sqrt(1 - (r / 0.28) ** 2)
        part = a / Math.PI * 8
        slit = Math.abs(part - Math.floor(part) - 0.5)
        var list = [[0.2,0.235,1],[0.115,0.15,2]]
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            ring = list[_a_]
            if ((ring[0] < r && r < ring[1]) && slit < 0.33)
            {
                lit = sprite.hash(Math.floor(part),ring[2],5) > 0.3
                return (lit ? [this.LAMP,h,1,0] : [[70,84,110],h,0,1])
            }
        }
        if (r < 0.022)
        {
            return [[255,84,70],h + 0.02,1,0]
        }
        if (r < 0.05)
        {
            return [this.METAL,h + 0.01,0,0.4]
        }
        if (Math.abs(Math.sin(4 * a)) * r < 0.012)
        {
            return [[186,192,204],h,0,0.4]
        }
        return [this.WHITE,h,0,0.5]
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

    kometiles["hub"] = function (u, v, r, a)
    {
        var d, foil, x, y

        x = Math.abs(u)
        y = Math.abs(v)
        if (r < 0.022)
        {
            return [[255,84,70],0.27,1,0]
        }
        if (r < 0.13)
        {
            return [this.WHITE,0.18 + 0.5 * r,0,0.6]
        }
        d = _k_.max(x,y,(x + y) * 0.72)
        if (d < 0.25)
        {
            foil = sprite.noise(u * 26,v * 26,4)
            if (d < 0.235)
            {
                return [[226,178,86],0.13 + 0.035 * foil,0,0.9]
            }
            return [this.DARK,0.13,0,0.3]
        }
        if (Math.hypot(x - 0.31,y - 0.31) < 0.05)
        {
            return [this.METAL,0.06,0,0.5]
        }
        if (Math.abs(x - y) < 0.018 && r < 0.43)
        {
            return [this.METAL,0.08,0,0.5]
        }
        return null
    }

    kometiles["line"] = function (u, v, r, a)
    {
        return null
    }

    kometiles["sun"] = function (look)
    {
        return (look ? kometlooks.SUN : null)
    }

    kometiles["lineAt"] = function (look, type, d, t)
    {
        if (!look)
        {
            return this[type](d,t)
        }
        if (type === 'hull')
        {
            return kometlooks.tube(look,d,t)
        }
        return kometlooks[type](d,t)
    }

    kometiles["tile"] = function (size, kind, edges, turn, look = 0)
    {
        var open, pipes, seed, shape, slick, tubes, wires

        seed = kind.length * 7 + edges.charCodeAt(0)
        pipes = this.pathsFor(kind,edges,'w')
        wires = this.pathsFor(kind,edges,'p')
        tubes = this.pathsFor(kind,edges,'h')
        slick = look && kind === 'hab'
        open = slick || kind === 'mine'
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
            top = (slick ? kometlooks.hab(look,u,v) : this[kind](u,v,r,a))
            if (top && (open || top[1] > 0.17))
            {
                return top
            }
            var list = [[pipes,'water'],[wires,'power'],[tubes,'hull']]
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                paths = list[_a_][0]
                type = list[_a_][1]
                if (_k_.empty(paths))
                {
                    continue
                }
                ;[d,t] = this.nearest(paths,u,v)
                spot = this.lineAt(look,type,d,t)
                if (spot && (!top || spot[1] > top[1]))
                {
                    top = spot
                }
            }
            if (top)
            {
                return top
            }
            if (_k_.in(kind,['hub','reactor','mine']))
            {
                return this.pad(u,v,seed)
            }
            return null
        }).bind(this)
        return sprite.relief(size,`komet ${kind}`,shape,2,((look ? 0.94 : 0.6)),this.sun(look))
    }

    kometiles["asteroid"] = function (size, seed, look = 0)
    {
        var craters, shape

        craters = (function() { var r = []; for (var i = 0; i < 34; i++){ r.push(i); } return r; }).apply(this).map(function (i)
        {
            var a, q

            a = sprite.hash(i,1,seed) * Math.PI * 2
            q = Math.sqrt(sprite.hash(i,2,seed)) * 0.42
            return {x:Math.cos(a) * q,y:Math.sin(a) * q,r:0.016 + 0.07 * Math.pow(sprite.hash(i,3,seed),2.5)}
        })
        shape = (function (u, v)
        {
            var c, cos, edge, fine, grain, h, q, r, sin, tone

            r = Math.hypot(u,v)
            cos = u / _k_.max(r,0.0001)
            sin = v / _k_.max(r,0.0001)
            edge = 0.445 + 0.07 * (sprite.noise(cos * 1.6 + 5,sin * 1.6 + 5,seed) - 0.5) + 0.022 * (sprite.noise(cos * 6 + 9,sin * 6 + 9,seed) - 0.5)
            if (r > edge + 0.002)
            {
                return null
            }
            grain = sprite.grain(u * 13 + 20,v * 13 + 20,seed)
            fine = sprite.noise(u * 110 + 60,v * 110 + 60,seed)
            h = 0.16 * Math.sqrt(_k_.max(0,1 - (r / edge) ** 3)) + 0.022 * grain + 0.0022 * fine
            tone = 0.62 + 0.5 * grain + 0.12 * fine
            var list = _k_.list(craters)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                c = list[_a_]
                q = Math.hypot(u - c.x,v - c.y) / c.r
                if (q > 1.6)
                {
                    continue
                }
                if (q < 1)
                {
                    h -= c.r * 0.34 * (1 - q * q)
                    tone *= 0.86 + 0.14 * q
                }
                h += c.r * 0.13 * Math.exp(-20 * (q - 1) * (q - 1))
            }
            return [this.ROCK.map(function (c)
            {
                return c * tone
            }),h,0,0,_k_.clamp(0,1,(edge - r) * size + 0.5)]
        }).bind(this)
        return sprite.relief(size,'asteroid',shape,1,0,this.sun(look))
    }

    kometiles["ground"] = function (size, look = 0)
    {
        var shape

        shape = (function (u, v)
        {
            var d, fine, grain

            d = this.box(u,v,0.49,0.49,0.09)
            if (d > 0.01)
            {
                return null
            }
            grain = sprite.grain(u * 2.4 + 20,v * 2.4 + 20,5)
            fine = sprite.noise(u * 20 + 60,v * 20 + 60,5)
            return [this.ROCK.map(function (c)
            {
                return c * (0.5 + 0.42 * grain + 0.1 * fine)
            }),0.1 * grain + 0.012 * fine,0,0,_k_.clamp(0,1,0.5 - d * size)]
        }).bind(this)
        return sprite.relief(size,'ground',shape,1,0,this.sun(look))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRpbGVzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC91dGlsL2ltZy9rb21ldGlsZXMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFNLGlCQUFBO09BQVcsYUFBQTs7O0FBRWhCLGFBQUQ7Ozs7O0lBRUksV0FBQyxXQUFVLEVBQUUsS0FBSyxFQUFFLElBQUksRUFBRSxJQUFJLEdBQUc7SUFDakMsV0FBQyxXQUFTLElBQUksSUFBSTtJQUNsQixXQUFDLFdBQVMsSUFBSSxJQUFJO0lBQ2xCLFdBQUMsVUFBUyxHQUFHLEdBQUc7SUFDaEIsV0FBQyxXQUFTLEdBQUcsSUFBSTtJQUNqQixXQUFDLFdBQVMsSUFBSSxJQUFJO0lBQ2xCLFdBQUMsV0FBUyxHQUFHLElBQUk7SUFDakIsV0FBQyxVQUFTLElBQUksSUFBSTtJQUNsQixXQUFDLFdBQVMsSUFBSSxJQUFJO0lBQ2xCLFdBQUMsVUFBUyxJQUFJLElBQUk7SUFJbEIsV0FBQyx1QkFBVSxNQUFLLE9BQU07Ozs7UUFFbEIsaUJBQWMsaUJBQVE7O21CQUFNLE1BQU0sT0FBTTs7c0JBQzFCOzs7O1lBRVgsU0FBUSxVQUFXLEtBQUssV0FBVSxLQUFNLEtBQUssS0FBRyxLQUFLLE9BQU07O2NBQ3pELEdBQUcsTUFBTSxLQUFDLEtBQUssS0FBSztjQUNwQixHQUFHLE1BQU0sS0FBQyxLQUFLLEtBQUs7cUJBQ2pCLEdBQUcsS0FBRyxNQUFJLEVBQUUsR0FBRyxLQUFHLE1BQUk7O2VBRTlCLEtBQUssZUFBSzs7b0JBQU8sSUFBSSxLQUFDLEtBQUs7Ozs7SUFFL0IsV0FBQyxzQkFBUyxPQUFNLEdBQUU7Ozs7UUFFZCxPQUFPO1FBQ1AsS0FBTzs0QkFFSzs7O1lBQVI7Z0JBQ0csS0FBSzs7a0JBQ0gsR0FBRyxNQUFNLEtBQUs7Z0JBQ2YsSUFBSSxJQUFFLEtBQUcsSUFBRTtnQkFDWCxLQUFJLElBQUksSUFBSSxLQUFLLE1BQU0sRUFBRSxjQUFTLElBQUUsS0FBRyxJQUFFO2dCQUN6QyxJQUFJLE1BQUk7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
