var _k_ = {clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var kometlooks

import sprite from "./sprite.js"


kometlooks = (function ()
{
    function kometlooks ()
    {}

    kometlooks["SUN"] = {ambient:0.012,sun:1.58,dark:1,hard:200,steps:60,grid:240,drop:0.0045,flare:0.3,smooth:true}
    kometlooks["SNOW"] = [236,238,242]
    kometlooks["BLACK"] = [10,11,14]
    kometlooks["GLASS"] = [22,24,30]
    kometlooks["RED"] = [255,38,22]
    kometlooks["BLUE"] = [40,120,255]
    kometlooks["AMBER"] = [255,160,20]
    kometlooks["CELL"] = [70,76,92]
    kometlooks["SKY"] = [150,185,235]
    kometlooks["STEEL"] = [92,96,108]
    kometlooks["STONE"] = [78,76,73]
    kometlooks["HAB"] = 0.375
    kometlooks["TUBE"] = 0.15
    kometlooks["WATER"] = 0.09
    kometlooks["POWER"] = 0.05
    kometlooks["BEAM"] = 0.009
    kometlooks["LAMP"] = 0.058
    kometlooks["DISH"] = 0.44
    kometlooks["RIM"] = 0.044
    kometlooks["DOME"] = 0.42
    kometlooks["LARGE"] = ['hub','farm','reactor']
    kometlooks["LEVELS"] = ['star','nova','ball']
    kometlooks["asleep"] = function (spot)
    {
        var color, gloss, glow, h, low, solid

        ;[color,h,glow,gloss,solid,low] = spot
        if (!glow)
        {
            return spot
        }
        return [color.map(function (c)
        {
            return 6 + c * 0.16
        }),h,0,((gloss != null ? gloss : 0)),solid,low]
    }

    kometlooks["soft"] = function (d, h, w)
    {
        var q

        q = _k_.clamp(0,1,1 + d / w)
        return h * Math.sqrt(1 - q * q)
    }

    kometlooks["square"] = function (u, v, s, r)
    {
        return sprite.box(u,v,s,s,r)
    }

    kometlooks["glow"] = function (color, fall)
    {
        return color.map(function (c)
        {
            return 14 + (c - 14) * fall
        })
    }

    kometlooks["ember"] = function (q, h)
    {
        var fall

        if (q < 0.035)
        {
            return [[255,226,150],h,1]
        }
        fall = Math.exp(-q * 2.4)
        return [[20 + 235 * fall,4 + 52 * fall * fall,4 + 20 * fall * fall],h,1]
    }

    kometlooks["eye"] = function (u, v, s, rim, h)
    {
        var d

        d = this.square(u,v,s + rim,(s + rim) * 0.42)
        if (d > 0)
        {
            return null
        }
        if (this.square(u,v,s,s * 0.42) > 0)
        {
            return [this.GLASS,h,0,0.4]
        }
        return this.ember((u * u + v * v) / (s * s),h)
    }

    kometlooks["power"] = function (d, t)
    {
        return this.pipe(d,t,this.RED,this.POWER,0.06)
    }

    kometlooks["water"] = function (d, t)
    {
        return this.pipe(d,t,this.BLUE,this.WATER,0.09)
    }

    kometlooks["pipe"] = function (d, t, color, r, h)
    {
        if (d > r)
        {
            return null
        }
        if (t < 0.008)
        {
            return [this.BLACK,h - 0.04]
        }
        return [this.glow(color,Math.exp(-(d * d) / (r * r * 0.28))),this.soft(d - r,h,r),1]
    }

    kometlooks["hull"] = function (d, t)
    {
        if (d > this.TUBE)
        {
            return null
        }
        if (t < 0.007)
        {
            return [this.BLACK,0.05]
        }
        return [this.SNOW,this.soft(d - this.TUBE,0.09,0.05)]
    }

    kometlooks["gap"] = function (kind)
    {
        if (_k_.in(kind,['line','solar']))
        {
            return 0.04
        }
        return 0.47 - (_k_.in(kind,(this.LARGE ? this.DOME : this.HAB)))
    }

    kometlooks["ending"] = function (type, d, t, gap)
    {
        var q, r

        r = {water:this.WATER,power:this.POWER,hull:this.TUBE}[type]
        q = this.round(d - r,gap - t,r * 0.7)
        return (q > 0 ? null : this[type](_k_.max(d,r + q),1))
    }

    kometlooks["bridge"] = function (t)
    {
        var q

        q = _k_.clamp(0,1,(t - 0.2) / 0.12)
        return 0.09 * q * q * (3 - 2 * q)
    }

    kometlooks["body"] = function (u, v)
    {
        var d

        d = this.square(u,v,this.HAB,this.HAB * 0.37)
        return (d > 0 ? null : [this.SNOW,this.soft(d,0.15,0.06)])
    }

    kometlooks["hab"] = function (u, v)
    {
        var _101_50_

        return ((_101_50_=this.eye(u,v,this.TUBE - 0.016,0.016,0.13)) != null ? _101_50_ : this.body(u,v))
    }

    kometlooks["farm"] = function (u, v, r)
    {
        var s

        s = 0.288 / (this.DOME - this.RIM)
        return this.glass(u,v,r,this.DOME,this.rosette(u * s,v * s))
    }

    kometlooks["glass"] = function (u, v, r, dome, spot)
    {
        var a, arc, color, glow, h, lit, q, wide

        if (r > dome)
        {
            return null
        }
        wide = dome - this.RIM
        if (r > wide)
        {
            return this.dish(r / dome,0.17,0,this.RIM / dome,2)
        }
        ;[color,h,glow] = spot
        q = r / wide
        a = Math.atan2(u * 0.79 - v * 0.61,-u * 0.61 - v * 0.79)
        arc = (Math.abs(q - 0.86) < 0.06 * (1 - (a / 0.95) ** 2) ? 0.85 : 0)
        lit = _k_.min(1,arc + 0.3 * q ** 8)
        return [color.map((function (c, i)
        {
            return c + (this.SNOW[i] - c) * lit
        }).bind(this)),h,_k_.max(lit,((glow != null ? glow : 0)))]
    }

    kometlooks["rosette"] = function (u, v)
    {
        var age, cos, far, n, q, sin, size, tint, turn, vein, x, y

        for (n = 1; n <= 30; n++)
        {
            turn = n * 2.39996
            far = 0.042 * Math.sqrt(n) - 0.03
            cos = Math.cos(turn)
            sin = Math.sin(turn)
            size = 0.028 + 0.0011 * n
            x = (u * cos + v * sin - far) / (size * 1.35)
            y = (v * cos - u * sin) / size
            q = x * x + y * y
            if (q > 1)
            {
                continue
            }
            age = n / 30
            vein = (Math.abs(y) < 0.07 ? 0.75 : 1)
            tint = [(190 - 150 * age) * vein,(240 - 120 * age) * vein,(90 - 50 * age) * vein]
            return [tint,0.17 - 0.06 * age + 0.02 * Math.sqrt(1 - q),0.3]
        }
        return [this.BLACK,0.09]
    }

    kometlooks["reactor"] = function (level, u, v, r)
    {
        var color, f, mix, q

        if (r > this.DOME)
        {
            return null
        }
        q = r / (this.DOME - this.RIM)
        f = _k_.min(1,this[this.LEVELS[level - 1]](q,Math.atan2(v,u)))
        mix = _k_.min(1,f * 1.7)
        color = this.BLACK.map((function (c, i)
        {
            return c + (this.AMBER[i] * (0.4 + 0.6 * f) + 230 * f ** 7 - c) * mix
        }).bind(this))
        return this.glass(u,v,r,this.DOME,[color,0.09,mix])
    }

    kometlooks["rays"] = function (q, a, freq, sharp, core)
    {
        var beam, wave

        wave = Math.abs(sprite.grain(Math.cos(a) * freq + q * 1.3 + 20,Math.sin(a) * freq - q * 1.1 + 20,6) - 0.5)
        beam = 0.75 * Math.exp(-wave * q * sharp) * _k_.max(0,1 - q ** 4)
        return _k_.max(Math.exp(-core * q * q),beam * (1 - 0.35 * q)) + 0.12 * Math.exp(-5 * q * q)
    }

    kometlooks["star"] = function (q, a)
    {
        return this.rays(q,a,2.4,34,26)
    }

    kometlooks["ball"] = function (q, a)
    {
        var bend, cell, size, x, y

        size = 0.56
        x = Math.cos(a) * q
        y = Math.sin(a) * q
        if (q > size)
        {
            return 0.6 * Math.exp(-(q - size) * 9) * (0.5 + sprite.grain(Math.cos(a) * 5 + 20,Math.sin(a) * 5 + 20,3))
        }
        bend = 1 + 0.6 * (q / size) ** 2
        cell = Math.abs(sprite.grain(x * bend * 7 + 20,y * bend * 7 + 20,9) - 0.5)
        return 0.62 + 0.4 * Math.exp(-cell * 14) - 0.12 * (q / size) ** 4
    }

    kometlooks["nova"] = function (q, a)
    {
        var edge, ring

        edge = 0.72 + 0.16 * (sprite.grain(Math.cos(a) * 3 + 20,Math.sin(a) * 3 + 20,7) - 0.5)
        ring = 0.75 * Math.exp(-Math.abs(q - edge) * ((q > edge ? 45 : 14)))
        return _k_.max(ring,this.rays(q,a,5,38,30) * ((q < edge ? 1 : 0)))
    }

    kometlooks["solar"] = function (x, y)
    {
        var cell, d, gap, lit, u, v

        u = Math.abs(x) - 0.272
        v = Math.abs(y) - 0.272
        d = this.square(u,v,0.216,0.025)
        if (d > 0)
        {
            return null
        }
        if (d > -0.012)
        {
            return [this.SNOW,0.08]
        }
        cell = 0.144
        gap = _k_.min(Math.abs(Math.abs(u) - cell / 2),Math.abs(Math.abs(v) - cell / 2))
        if (gap < 0.0035 && d < -0.016)
        {
            return [this.CELL,0.072]
        }
        lit = 0.4 * Math.exp(-(((x * 0.61 + y * 0.79 + 0.1) / 0.12) ** 2))
        return [this.BLACK.map((function (c, i)
        {
            return c + (this.SKY[i] - c) * lit
        }).bind(this)),0.072]
    }

    kometlooks["dock"] = function (u, v, x, y, live)
    {
        var d, ship, _202_18_

        d = this.square(x,y,this.HAB,this.HAB * 0.37)
        if (d > 0)
        {
            return null
        }
        ship = (live ? this.shuttle(Math.abs(u),v) : null)
        return ((_202_18_=this.frame(d)) != null ? _202_18_ : (ship != null ? ship : this.corners(Math.abs(u),v)))
    }

    kometlooks["round"] = function (a, b, r)
    {
        return _k_.min(-r,_k_.max(a,b)) + Math.hypot(_k_.max(0,a + r),_k_.max(0,b + r))
    }

    kometlooks["shuttle"] = function (x, v)
    {
        var d, nose

        nose = 0.056 * Math.sqrt(_k_.clamp(0,1,(v + 0.255) / 0.16))
        if (x < nose && v < 0.2)
        {
            if ((-0.185 < v && v < -0.15) && x < nose - 0.012)
            {
                return [this.GLASS,0.03,0,1]
            }
            return [this.SNOW,-0.02 + Math.sqrt(nose * nose - x * x)]
        }
        d = this.round((x - 0.05 - 0.8 * (v + 0.075)) * 0.78,x - 0.195,0.03)
        d = this.round(d,v - 0.17,0.025)
        return (d < 0 ? [this.SNOW,-0.025 - 0.6 * _k_.max(0,0.01 + d)] : null)
    }

    kometlooks["corners"] = function (x, v)
    {
        var d, edge, gone, lit, off

        edge = Math.abs(this.square(x,v,0.275,this.HAB * 0.37 - 0.05))
        gone = _k_.max(0,0.155 - _k_.min(x,Math.abs(v)))
        d = Math.hypot(edge,gone)
        lit = (d < 0.0085 ? 1 : 0.55 * Math.exp((0.0085 - d) / 0.012))
        off = _k_.max(0,x - 0.035) / 0.012
        if (v >= 0.2)
        {
            lit = _k_.max(lit,0.95 * Math.exp(-off * off - (v - 0.2) / 0.03))
        }
        return [[16 + 239 * lit,18 + 20 * lit + 45 * lit ** 6,23 + 4 * lit + 20 * lit ** 6],-0.12,lit]
    }

    kometlooks["tank"] = function (x, y)
    {
        var d, _233_18_

        d = this.square(x,y,this.HAB,this.HAB * 0.37)
        if (d > 0)
        {
            return null
        }
        return ((_233_18_=this.frame(d)) != null ? _233_18_ : this.pool(x,y))
    }

    kometlooks["aqua"] = function (f, h, glow = 0.7, gloss = 0)
    {
        return [[8 + 150 * f ** 3,30 + 165 * f,95 + 160 * f ** 0.8],h,glow,gloss]
    }

    kometlooks["pool"] = function (x, y)
    {
        var water

        water = 0.48 - 0.48 * (1 - (x / 0.33) ** 2) * (1 - (y / 0.33) ** 2)
        return this.aqua(water + (0.92 - water) * this.net(x,y,0.15,0.014),0.02,0.6)
    }

    kometlooks["net"] = function (x, y, size, wide)
    {
        var bx, by

        bx = 0.07 * (sprite.noise(x * 9 + 20,y * 9 + 20,3) - 0.5)
        by = 0.07 * (sprite.noise(x * 9 + 40,y * 9 + 20,4) - 0.5)
        return Math.exp(-this.gap(x + bx,y + by,size) / wide)
    }

    kometlooks["gap"] = function (x, y, size)
    {
        var e, gx, gy, i, j, near, next, px, py

        near = 9
        next = 9
        gx = Math.floor(x / size)
        gy = Math.floor(y / size)
        var list = [gy - 1,gy,gy + 1]
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            j = list[_a_]
            var list1 = [gx - 1,gx,gx + 1]
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                i = list1[_b_]
                px = (i + 0.1 + 0.8 * sprite.hash(i + 9,j + 9,2)) * size
                py = (j + 0.1 + 0.8 * sprite.hash(i + 9,j + 9,3)) * size
                e = Math.hypot(x - px,y - py)
                if (e < near)
                {
                    next = near
                    near = e
                }
                else if (e < next)
                {
                    next = e
                }
            }
        }
        return next - near
    }

    kometlooks["mine"] = function (x, y)
    {
        var d, _272_31_

        d = this.square(x,y,this.HAB,this.HAB * 0.37)
        if (d > 0)
        {
            return null
        }
        return this.crystal(x,y,((_272_31_=this.frame(d)) != null ? _272_31_ : this.spiral(x,y,-d - 0.05)))
    }

    kometlooks["factory"] = function (x, y, live)
    {
        var d, _278_18_

        d = this.square(x,y,this.HAB,this.HAB * 0.37)
        if (d > 0)
        {
            return null
        }
        return ((_278_18_=this.frame(d)) != null ? _278_18_ : this.crusher(x,y,live))
    }

    kometlooks["frame"] = function (d)
    {
        var edge

        edge = d / 0.025 + 1
        return (d > -0.05 ? [this.SNOW,0.11 - 0.02 * edge * edge] : null)
    }

    kometlooks["rock"] = function (x, y, h)
    {
        var n

        n = sprite.grain(x * 14 + 20,y * 14 + 20,4)
        return [this.STONE.map(function (c)
        {
            return c * (0.75 + 0.5 * n)
        }),h + 0.012 * n]
    }

    kometlooks["stair"] = function (s)
    {
        return Math.floor(s) + _k_.min(1,(s - Math.floor(s)) / 0.6)
    }

    kometlooks["spiral"] = function (x, y, q)
    {
        var turn

        turn = Math.atan2(y,x) / (Math.PI * 2) + 0.5
        return this.rock(x,y,-0.01 - 0.045 * (this.stair(q / 0.075 - turn + 1) + turn - 1))
    }

    kometlooks["beams"] = function ()
    {
        var _297_22_

        return this.grown = ((_297_22_=this.grown) != null ? _297_22_ : this.ring(8,0.24,0.6,0).concat(this.ring(5,0.13,1.3,0.4)))
    }

    kometlooks["ring"] = function (count, reach, rise, turn)
    {
        return (function() { var r = []; for (var i = 0; i < count; i++){ r.push(i); } return r; }).apply(this).map((function (i)
        {
            var a, long, wide

            a = turn + (i + 0.35 * (sprite.hash(i,count,5) - 0.5)) * Math.PI * 2 / count
            long = reach * (0.85 + 0.25 * sprite.hash(i,count,6))
            wide = 0.046 * (0.85 + 0.3 * sprite.hash(i,count,7))
            return {dx:Math.cos(a),dy:Math.sin(a),long:long,rise:rise,wide:wide,tilt:rise / Math.hypot(1,rise)}
        }).bind(this))
    }

    kometlooks["amber"] = function (far, tone)
    {
        return [255 * tone,(150 - 40 * far) * tone,(50 - 26 * far) * tone]
    }

    kometlooks["tip"] = function (beam, at, off)
    {
        var u, v

        u = Math.abs(at - beam.long) / (beam.wide * beam.tilt)
        v = Math.abs(off) / beam.wide
        if (_k_.max(u,u * 0.5 + v * 0.866) > 0.866)
        {
            return null
        }
        return -0.15 + beam.rise * beam.long - (at - beam.long) / beam.rise
    }

    kometlooks["crystal"] = function (x, y, base)
    {
        var at, beam, best, d, dark, far, h, off, side, slope, t, z

        z = base[1]
        slope = this.SUN.drop * this.SUN.grid
        best = null
        dark = false
        d = 0.045 - _k_.max(Math.abs(x) * 0.866 + Math.abs(y) * 0.5,Math.abs(y))
        if (d > 0)
        {
            h = 0.08 - 1.2 * _k_.max(0,0.007 - d)
            best = [this.amber(0.3,1.06),h,0.25,0.5,1,h]
        }
        var list = _k_.list(this.beams())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            beam = list[_a_]
            at = x * beam.dx + y * beam.dy
            off = x * beam.dy - y * beam.dx
            h = this.tip(beam,at,off)
            if ((h != null))
            {
                if (h > z && (!best || h > best[1]))
                {
                    best = [this.amber(0,1.1),h,0.35,0.5,1,z]
                }
            }
            else if ((0 < at && at < beam.long))
            {
                side = Math.abs(off) / beam.wide
                if (side < 1)
                {
                    h = -0.15 + beam.rise * at + 0.9 * beam.wide * _k_.min(1,2 - 2 * side)
                    if (h > z && (!best || h > best[1]))
                    {
                        far = at / beam.long
                        best = [this.amber(far,1),h,0.42 - 0.2 * far,0.5,1,z]
                    }
                }
            }
            if (dark)
            {
                continue
            }
            t = (-0.15 + beam.rise * at - z) / (slope + beam.rise * (0.61 * beam.dx + 0.79 * beam.dy))
            if (t <= 0)
            {
                continue
            }
            at -= t * (0.61 * beam.dx + 0.79 * beam.dy)
            off -= t * (0.61 * beam.dy - 0.79 * beam.dx)
            dark = (0 < at && at < beam.long) && Math.abs(off) < beam.wide
        }
        if (best)
        {
            return best
        }
        if (!dark)
        {
            return base
        }
        return [[base[0][0] * 0.3,base[0][1] * 0.13,base[0][2] * 0.06],z]
    }

    kometlooks["crusher"] = function (x, y, live)
    {
        var at, h, R, row, tx, v

        R = 0.125
        v = Math.abs(y) - 0.137
        if (Math.abs(v) > R || Math.abs(x) > 0.3)
        {
            return [this.BLACK,-0.16]
        }
        at = Math.asin(v / R) / (Math.PI / 5)
        row = Math.round(at)
        tx = x / 0.085 + ((row % 2 ? 0.5 : 0))
        tx -= Math.round(tx)
        h = -0.1 + Math.sqrt(R * R - v * v)
        if (_k_.max(Math.abs(tx),Math.abs(at - row)) < 0.27)
        {
            return [((live ? this.SNOW : this.CELL)),h + 0.03]
        }
        return [((live ? this.STEEL : this.GLASS)),h]
    }

    kometlooks["hub"] = function (u, v, r)
    {
        if (r > this.DISH)
        {
            return this.body(u,v)
        }
        return this.mast(u,v,r,this.dish(r / this.DISH,0.17,0.1,0.04,4),this.DISH - 0.02,0.17,0.24)
    }

    kometlooks["dish"] = function (q, rim, deep, lip, curve)
    {
        var edge

        edge = (q - 1 + lip / 2) / (lip / 2)
        if (q > 1 - lip)
        {
            return [this.SNOW,rim - 0.006 * edge * edge]
        }
        return [this.SNOW,rim - 0.006 - deep * (1 - (q / (1 - lip)) ** curve)]
    }

    kometlooks["mast"] = function (u, v, r, dish, reach, low, high)
    {
        var along, at, dark, dx, dy, off, rise, s, slope, spot, t, z, _387_37_, _387_51_

        z = dish[1]
        if (r < this.LAMP)
        {
            s = this.LAMP - 0.013
            spot = (r > s ? [this.GLASS,high,0,0.4] : this.ember(r * r / (s * s),high))
            return [spot[0],high,(((_387_37_=spot[2]) != null ? _387_37_ : 0)),(((_387_51_=spot[3]) != null ? _387_51_ : 0)),1,z]
        }
        slope = this.SUN.drop * this.SUN.grid
        rise = (low - high + 0.01) / reach
        t = (high - z) / slope
        dark = Math.hypot(u - 0.61 * t,v - 0.79 * t) < this.LAMP
        var list = [[0.7071,0.7071],[-0.7071,0.7071],[-0.7071,-0.7071],[0.7071,-0.7071]]
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            dx = list[_a_][0]
            dy = list[_a_][1]
            at = u * dx + v * dy
            off = u * dy - v * dx
            if ((0 < at && at < reach) && Math.abs(off) < this.BEAM)
            {
                return [this.SNOW,high - 0.01 + rise * at,0,0,1,z]
            }
            along = 0.61 * dx + 0.79 * dy
            t = (high - 0.01 + rise * at - z) / (slope + rise * along)
            at -= t * along
            off -= t * (0.61 * dy - 0.79 * dx)
            if (t > 0 && (0 < at && at < reach) && Math.abs(off) < this.BEAM)
            {
                dark = true
            }
        }
        return (dark ? [[3,3,3],z] : dish)
    }

    return kometlooks
})()

export default kometlooks;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRsb29rcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcva29tZXRsb29rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sYUFBQTs7O0FBRUwsY0FBRDs7Ozs7SUFFSSxZQUFDLFNBQVEsUUFBUSxNQUFNLElBQUksS0FBSyxLQUFLLEVBQUUsS0FBSyxJQUFJLE1BQU0sR0FBRyxLQUFLLElBQUksS0FBSyxPQUFPLE1BQU0sSUFBSSxPQUFPO0lBRS9GLFlBQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsWUFBQyxXQUFRLEdBQUcsR0FBRztJQUNmLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFNBQVEsSUFBSSxHQUFHO0lBQ2hCLFlBQUMsVUFBUSxHQUFHLElBQUk7SUFDaEIsWUFBQyxXQUFRLElBQUksSUFBSTtJQUNqQixZQUFDLFVBQVEsR0FBRyxHQUFHO0lBQ2YsWUFBQyxTQUFRLElBQUksSUFBSTtJQUNqQixZQUFDLFdBQVEsR0FBRyxHQUFHO0lBQ2YsWUFBQyxXQUFRLEdBQUcsR0FBRztJQUVmLFlBQUMsUUFBTztJQUNSLFlBQUMsU0FBTztJQUNSLFlBQUMsVUFBTztJQUNSLFlBQUMsVUFBTztJQUNSLFlBQUMsU0FBTztJQUNSLFlBQUMsU0FBTztJQUNSLFlBQUMsU0FBTztJQUNSLFlBQUMsUUFBTztJQUNSLFlBQUMsU0FBTztJQUNSLFlBQUMsV0FBUSxNQUFNLE9BQU87SUFFdEIsWUFBQyxZQUFTLE9BQU8sT0FBTztJQUl4QixZQUFDLHFCQUFROzs7O1VBRUosTUFBTSxFQUFFLEtBQUssTUFBTSxNQUFNLE9BQU87YUFDbkI7O21CQUFaOztnQkFDRCxNQUFNLGNBQUs7O21CQUFNLElBQUUsSUFBRTtXQUFNLEVBQUUsSUFBRyxnQkFBQSxRQUFRLElBQUcsTUFBTTs7O0lBRXRELFlBQUMsbUJBQU0sR0FBRSxHQUFFOzs7O1FBRVAsY0FBVSxFQUFFLEVBQUUsSUFBRSxJQUFFO2VBQ2xCLElBQUUsS0FBSyxLQUFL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
