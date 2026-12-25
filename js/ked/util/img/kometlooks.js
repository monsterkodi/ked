var _k_ = {clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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

    kometlooks["unlit"] = function (spot)
    {
        var color, glow, h

        ;[color,h,glow] = spot
        if (!glow)
        {
            return spot
        }
        return [color.map(function (c)
        {
            return c * 0.55
        }),h,0.9]
    }

    kometlooks["ending"] = function (type, d, t, gap, port)
    {
        var color, e, h, q, r

        r = {water:this.WATER,power:this.POWER,hull:this.TUBE}[type]
        q = this.round(d - r,gap - t,_k_.min(0.05,r * 0.7))
        if (q > 0)
        {
            return null
        }
        e = _k_.max(d,r + q)
        if (!port)
        {
            return this[type](e,1)
        }
        if (type !== 'hull')
        {
            return this[type](e * 0.6,1)
        }
        ;[color,h] = this.hull(e,1)
        return [color,h,0.6]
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
        var _109_50_

        return ((_109_50_=this.eye(u,v,this.TUBE - 0.016,0.016,0.13)) != null ? _109_50_ : this.body(u,v))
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
        var d, ship, _210_18_

        d = this.square(x,y,this.HAB,this.HAB * 0.37)
        if (d > 0)
        {
            return null
        }
        ship = (live ? this.shuttle(Math.abs(u),v) : null)
        return ((_210_18_=this.frame(d)) != null ? _210_18_ : (ship != null ? ship : this.corners(Math.abs(u),v)))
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

    kometlooks["dozer"] = function (x, y)
    {
        var d, eye, u

        u = Math.abs(x)
        d = sprite.box(u,y + 0.3,0.33,0.05,0.03)
        if (d < 0)
        {
            return [this.AMBER,0.1 + 0.03 * Math.cos((y + 0.3) / 0.05 * 1.5)]
        }
        eye = this.eye(x,y - 0.06,0.072,0.014,0.17)
        if (eye)
        {
            return eye
        }
        d = sprite.box(u,y - 0.07,0.15,0.25,0.05)
        if (d < 0)
        {
            return [this.SNOW,this.soft(d,0.15,0.05)]
        }
        d = sprite.box(u - 0.225,y - 0.05,0.07,0.29,0.05)
        if (d < 0)
        {
            return [(((y + 1) % 0.058 < 0.018 ? this.BLACK : this.STEEL)),this.soft(d,0.08,0.03)]
        }
        d = sprite.box(u - 0.12,y + 0.22,0.022,0.06,0.01)
        return (d < 0 ? [this.SNOW,0.05] : null)
    }

    kometlooks["tank"] = function (x, y)
    {
        var d, _262_18_

        d = this.square(x,y,this.HAB,this.HAB * 0.37)
        if (d > 0)
        {
            return null
        }
        return ((_262_18_=this.frame(d)) != null ? _262_18_ : this.pool(x,y))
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
        var d, _301_31_

        d = this.square(x,y,this.HAB,this.HAB * 0.37)
        if (d > 0)
        {
            return null
        }
        return this.crystal(x,y,((_301_31_=this.frame(d)) != null ? _301_31_ : this.spiral(x,y,-d - 0.05)))
    }

    kometlooks["factory"] = function (x, y, live)
    {
        var d, _307_18_

        d = this.square(x,y,this.HAB,this.HAB * 0.37)
        if (d > 0)
        {
            return null
        }
        return ((_307_18_=this.frame(d)) != null ? _307_18_ : this.crusher(x,y,live))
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
        var _326_22_

        return this.grown = ((_326_22_=this.grown) != null ? _326_22_ : this.ring(8,0.24,0.6,0).concat(this.ring(5,0.13,1.3,0.4)))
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
        var along, at, dark, dx, dy, off, rise, s, slope, spot, t, z, _416_37_, _416_51_

        z = dish[1]
        if (r < this.LAMP)
        {
            s = this.LAMP - 0.013
            spot = (r > s ? [this.GLASS,high,0,0.4] : this.ember(r * r / (s * s),high))
            return [spot[0],high,(((_416_37_=spot[2]) != null ? _416_37_ : 0)),(((_416_51_=spot[3]) != null ? _416_51_ : 0)),1,z]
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
