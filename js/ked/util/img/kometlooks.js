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
    kometlooks["GOLD"] = [255,196,60]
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
    kometlooks["KIND"] = 'tank'
    kometlooks["LOOKS"] = [{name:'pool',text:'open water, moving light'},{name:'cells',text:'four glowing windows'},{name:'levels',text:'three gauges'},{name:'capsules',text:'three pressure tanks'},{name:'cube',text:'a block of blue glass'},{name:'ice',text:'frozen and cracked'}]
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

    kometlooks["body"] = function (u, v)
    {
        var d

        d = this.square(u,v,this.HAB,this.HAB * 0.37)
        return (d > 0 ? null : [this.SNOW,this.soft(d,0.15,0.06)])
    }

    kometlooks["hab"] = function (u, v)
    {
        var _91_50_

        return ((_91_50_=this.eye(u,v,this.TUBE - 0.016,0.016,0.13)) != null ? _91_50_ : this.body(u,v))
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

    kometlooks["tank"] = function (look, u, v, x, y)
    {
        return this[`tank${look}`](u,v,x,y,this.square(x,y,this.HAB,this.HAB * 0.37))
    }

    kometlooks["aqua"] = function (f, h, glow = 0.7, gloss = 0)
    {
        return [[8 + 150 * f ** 3,30 + 165 * f,95 + 160 * f ** 0.8],h,glow,gloss]
    }

    kometlooks["tank1"] = function (u, v, x, y, d)
    {
        var bx, by, gap, spot

        if (d > 0)
        {
            return null
        }
        spot = this.frame(d)
        if (spot)
        {
            return spot
        }
        bx = 0.07 * (sprite.noise(x * 9 + 20,y * 9 + 20,3) - 0.5)
        by = 0.07 * (sprite.noise(x * 9 + 40,y * 9 + 20,4) - 0.5)
        ;[gap] = this.cells(x + bx,y + by,0.15)
        return this.aqua(0.42 + 0.5 * Math.exp(-gap / 0.014),0.02,0.6)
    }

    kometlooks["cells"] = function (x, y, size)
    {
        var cell, e, gx, gy, i, j, near, next, px, py

        near = 9
        next = 9
        cell = null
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
                    cell = [i + 9,j + 9,x - px,y - py]
                }
                else if (e < next)
                {
                    next = e
                }
            }
        }
        return [next - near,cell]
    }

    kometlooks["tank2"] = function (u, v, x, y, d)
    {
        var e, px, py

        if (d > 0)
        {
            return null
        }
        px = Math.abs(x) - 0.15
        py = Math.abs(y) - 0.15
        e = this.square(px,py,0.118,0.036)
        if (e > 0)
        {
            return this.body(x,y)
        }
        if (e > -0.013)
        {
            return [this.GLASS,0.13,0,0.4]
        }
        return this.aqua(0.35 + 0.6 * Math.exp(-(px * px + py * py) / 0.007),0.12,1)
    }

    kometlooks["tank3"] = function (u, v, x, y, d)
    {
        var deep, e, i

        if (d > 0)
        {
            return null
        }
        i = _k_.clamp(-1,1,Math.round(x / 0.19))
        e = sprite.box(x - i * 0.19,y,0.066,0.255,0.066)
        if (e > 0)
        {
            return this.body(x,y)
        }
        if (e > -0.013)
        {
            return [this.GLASS,0.13,0,0.4]
        }
        deep = y - [0.02,-0.13,-0.05][i + 1]
        if (deep < 0)
        {
            return [this.BLACK,0.12]
        }
        if (deep < 0.012)
        {
            return this.aqua(1,0.12,1)
        }
        return this.aqua(0.75 - 0.9 * deep,0.12,1)
    }

    kometlooks["tank4"] = function (u, v, x, y, d)
    {
        var h, i, q, w

        i = _k_.clamp(-1,1,Math.round(v / 0.245))
        w = v - i * 0.245
        q = Math.hypot(_k_.max(0,Math.abs(u) - 0.26),w)
        if (q > 0.112)
        {
            return null
        }
        h = 0.03 + Math.sqrt(0.112 * 0.112 - q * q)
        if (Math.abs(Math.abs(u) - 0.125) < 0.008)
        {
            return [this.BLACK,h - 0.006]
        }
        if (Math.abs(u) < 0.125)
        {
            return this.aqua(0.45 + 0.5 * Math.exp(-w * w / 0.002),h,0.85)
        }
        return [this.SNOW,h]
    }

    kometlooks["tank5"] = function (u, v, x, y, d)
    {
        var at, lit, q

        if (d > 0)
        {
            return null
        }
        if (d > -0.016)
        {
            return [this.SNOW,0.08]
        }
        q = _k_.min(1,(-d - 0.016) / 0.075)
        at = x * 0.61 + y * 0.79
        lit = (q < 1 ? 0.55 : 0.3 + 0.45 * Math.exp(-(x * x + y * y) / 0.03) + 0.45 * Math.exp(-(((at + 0.17) / 0.05) ** 2)))
        return this.aqua(_k_.min(1,lit),0.08 + 0.09 * q,((q < 1 ? 0.35 : 0.8)))
    }

    kometlooks["tank6"] = function (u, v, x, y, d)
    {
        var cell, dx, dy, gap, i, j, lean, spot, tone

        if (d > 0)
        {
            return null
        }
        spot = this.frame(d)
        if (spot)
        {
            return spot
        }
        ;[gap,cell] = this.cells(x,y,0.17)
        if (gap < 0.012)
        {
            return this.aqua(0.5,-0.02,0.9)
        }
        ;[i,j,dx,dy] = cell
        tone = 0.8 + 0.2 * sprite.hash(i,j,4)
        lean = 0.6 * (dx * (sprite.hash(i,j,5) - 0.5) + dy * (sprite.hash(i,j,6) - 0.5))
        return [[120 * tone,195 * tone,255 * tone],0.03 + lean + 0.03 * sprite.hash(i,j,7),0.25,0.6]
    }

    kometlooks["mine"] = function (x, y)
    {
        var d, _281_31_

        d = this.square(x,y,this.HAB,this.HAB * 0.37)
        if (d > 0)
        {
            return null
        }
        return this.crystal(x,y,((_281_31_=this.frame(d)) != null ? _281_31_ : this.spiral(x,y,-d - 0.05)))
    }

    kometlooks["factory"] = function (x, y)
    {
        var d, _287_18_

        d = this.square(x,y,this.HAB,this.HAB * 0.37)
        if (d > 0)
        {
            return null
        }
        return ((_287_18_=this.frame(d)) != null ? _287_18_ : this.crusher(x,y))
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
        var _306_22_

        return this.grown = ((_306_22_=this.grown) != null ? _306_22_ : this.ring(8,0.24,0.6,0).concat(this.ring(5,0.13,1.3,0.4)))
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

    kometlooks["crusher"] = function (x, y)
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
            return [this.SNOW,h + 0.03]
        }
        return [this.STEEL,h]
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
        var along, at, dark, dx, dy, off, rise, s, slope, spot, t, z, _396_37_, _396_51_

        z = dish[1]
        if (r < this.LAMP)
        {
            s = this.LAMP - 0.013
            spot = (r > s ? [this.GLASS,high,0,0.4] : this.ember(r * r / (s * s),high))
            return [spot[0],high,(((_396_37_=spot[2]) != null ? _396_37_ : 0)),(((_396_51_=spot[3]) != null ? _396_51_ : 0)),1,z]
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRsb29rcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcva29tZXRsb29rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sYUFBQTs7O0FBRUwsY0FBRDs7Ozs7SUFFSSxZQUFDLFNBQVEsUUFBUSxNQUFNLElBQUksS0FBSyxLQUFLLEVBQUUsS0FBSyxJQUFJLE1BQU0sR0FBRyxLQUFLLElBQUksS0FBSyxPQUFPLE1BQU0sSUFBSSxPQUFPO0lBRS9GLFlBQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsWUFBQyxXQUFRLEdBQUcsR0FBRztJQUNmLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFNBQVEsSUFBSSxHQUFHO0lBQ2hCLFlBQUMsVUFBUSxHQUFHLElBQUk7SUFDaEIsWUFBQyxVQUFRLElBQUksSUFBSTtJQUNqQixZQUFDLFdBQVEsSUFBSSxJQUFJO0lBQ2pCLFlBQUMsVUFBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFNBQVEsSUFBSSxJQUFJO0lBQ2pCLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFdBQVEsR0FBRyxHQUFHO0lBRWYsWUFBQyxRQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxVQUFPO0lBQ1IsWUFBQyxVQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxRQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxXQUFRLE1BQU0sT0FBTztJQUV0QixZQUFDLFlBQVMsT0FBTyxPQUFPO0lBRXhCLFlBQUMsU0FBTztJQUVSLFlBQUMsWUFDSSxLQUFLLE9BQVcsS0FBSyw2QkFDckIsS0FBSyxRQUFXLEtBQUsseUJBQ3JCLEtBQUssU0FBVyxLQUFLLGlCQUNyQixLQUFLLFdBQVcsS0FBSyx5QkFDckIsS0FBSyxPQUFXLEtBQUssMEJBQ3JCLEtBQUssTUFBVyxLQUFLO0lBSzFCLFlBQUMsbUJBQU0sR0FBRSxHQUFFOzs7O1FBRVAsY0FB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
