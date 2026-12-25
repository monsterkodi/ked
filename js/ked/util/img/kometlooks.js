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
    kometlooks["KIND"] = 'mine'
    kometlooks["LOOKS"] = [{name:'pillar',text:'small ones at its base'},{name:'leaning',text:'the pillar tilts'},{name:'crown',text:'two even rings'},{name:'castle',text:'seven pillars, small base'},{name:'basalt',text:'hexagons with flat caps'},{name:'capped',text:'flat caps in all directions'}]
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

    kometlooks["mine"] = function (look, x, y)
    {
        var d, _191_36_

        d = this.square(x,y,this.HAB,this.HAB * 0.37)
        if (d > 0)
        {
            return null
        }
        return this.crystal(look,x,y,((_191_36_=this.frame(d)) != null ? _191_36_ : this.spiral(x,y,-d - 0.05)))
    }

    kometlooks["factory"] = function (x, y)
    {
        var d, _197_18_

        d = this.square(x,y,this.HAB,this.HAB * 0.37)
        if (d > 0)
        {
            return null
        }
        return ((_197_18_=this.frame(d)) != null ? _197_18_ : this.crusher(x,y))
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

    kometlooks["GROWN"] = {}
    kometlooks["grown"] = function (look)
    {
        var _218_33_

        return this.GROWN[look] = ((_218_33_=this.GROWN[look]) != null ? _218_33_ : this[`mine${look}`]())
    }

    kometlooks["mine1"] = function ()
    {
        return {pillars:[{x:0,y:0,size:0.088,top:0.14,point:1.1}],beams:this.ring(9,0.25,0.5,0.032,0).concat(this.ring(7,0.18,0.9,0.026,0.35))}
    }

    kometlooks["mine2"] = function ()
    {
        return {pillars:[],beams:this.ring(9,0.24,0.5,0.032,0).concat(this.ring(6,0.15,0.9,0.026,0.35),[this.ray(-0.05,-0.07,-0.27,0.95,0.27,1.65,0.078)])}
    }

    kometlooks["mine3"] = function ()
    {
        return {pillars:[],beams:this.ring(9,0.29,0.5,0.05,0).concat(this.ring(6,0.17,1,0.046,0.3))}
    }

    kometlooks["mine4"] = function ()
    {
        var far, i, pillars, turn

        pillars = [{x:0,y:0,size:0.062,top:0.12,point:1.1}]
        for (i = 0; i < 6; i++)
        {
            turn = i * Math.PI / 3 + 0.35
            far = 0.098 + 0.012 * sprite.hash(i,1,8)
            pillars.push({x:far * Math.cos(turn),y:far * Math.sin(turn),size:0.036 + 0.014 * sprite.hash(i,2,8),top:-0.06 + 0.13 * sprite.hash(i,3,8),point:1.1})
        }
        return {pillars:pillars,beams:this.ring(11,0.27,0.5,0.028,0.1)}
    }

    kometlooks["mine5"] = function ()
    {
        var far, i, j, pillars, px, py, top

        pillars = []
        for (j = -4; j <= 4; j++)
        {
            for (i = -5; i <= 5; i++)
            {
                px = (i + j / 2) * 0.074
                py = j * 0.0641
                far = Math.hypot(px,py)
                if (far > 0.17 + 0.1 * sprite.hash(i + 5,j + 5,9))
                {
                    continue
                }
                top = 0.12 - 0.8 * far + 0.2 * (sprite.hash(i + 5,j + 5,8) - 0.6)
                pillars.push({x:px,y:py,size:0.0365,top:top,point:0})
            }
        }
        return {pillars:pillars,beams:[]}
    }

    kometlooks["mine6"] = function ()
    {
        var beam, beams

        beams = this.ring(8,0.24,0.6,0.046,0).concat(this.ring(5,0.13,1.3,0.046,0.4))
        var list = _k_.list(beams)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            beam = list[_a_]
            beam.flat = true
        }
        return {pillars:[{x:0,y:0,size:0.045,top:0.08,point:0}],beams:beams}
    }

    kometlooks["ring"] = function (count, reach, rise, wide, turn)
    {
        return (function() { var r = []; for (var i = 0; i < count; i++){ r.push(i); } return r; }).apply(this).map((function (i)
        {
            var a, long

            a = turn + (i + 0.35 * (sprite.hash(i,count,5) - 0.5)) * Math.PI * 2 / count
            long = reach * (0.85 + 0.25 * sprite.hash(i,count,6))
            return this.ray(0,0,-0.15,a,long,rise,wide * (0.85 + 0.3 * sprite.hash(i,count,7)))
        }).bind(this))
    }

    kometlooks["ray"] = function (x, y, z, turn, long, rise, wide)
    {
        return {x:x,y:y,z:z,dx:Math.cos(turn),dy:Math.sin(turn),long:long,rise:rise,wide:wide,tilt:rise / Math.hypot(1,rise)}
    }

    kometlooks["taper"] = function (beam, at)
    {
        return (beam.flat ? beam.wide : beam.wide * _k_.min(1,(beam.long - at) / (beam.wide * 2.4)))
    }

    kometlooks["amber"] = function (far, tone)
    {
        return [255 * tone,(150 - 40 * far) * tone,(50 - 26 * far) * tone]
    }

    kometlooks["pillar"] = function (pillar, x, y)
    {
        var d, u, v

        u = Math.abs(x - pillar.x)
        v = Math.abs(y - pillar.y)
        d = pillar.size - _k_.max(u * 0.866 + v * 0.5,v)
        if (d < 0)
        {
            return null
        }
        if (pillar.point)
        {
            return pillar.top + pillar.point * d
        }
        return pillar.top - 1.2 * _k_.max(0,0.007 - d)
    }

    kometlooks["tip"] = function (beam, at, off)
    {
        var u, v

        if (!beam.flat)
        {
            return null
        }
        u = Math.abs(at - beam.long) / (beam.wide * beam.tilt)
        v = Math.abs(off) / beam.wide
        if (_k_.max(u,u * 0.5 + v * 0.866) > 0.866)
        {
            return null
        }
        return beam.z + beam.rise * beam.long - (at - beam.long) / beam.rise
    }

    kometlooks["crystal"] = function (look, x, y, base)
    {
        var at, beam, beams, best, dark, edge, far, h, i, off, pillar, pillars, side, slope, t, u, v, wide, z

        ;({pillars, beams} = this.grown(look))
        z = base[1]
        slope = this.SUN.drop * this.SUN.grid
        best = null
        dark = false
        var list = _k_.list(pillars)
        for (i = 0; i < list.length; i++)
        {
            pillar = list[i]
            h = this.pillar(pillar,x,y)
            if (!(h != null) || h < z || best && best[1] > h)
            {
                continue
            }
            best = [this.amber(0.3,_k_.clamp(0.55,1.15,0.88 + 1.9 * pillar.top) + 0.12 * sprite.hash(i,4,8)),h,0.25,0.5,1,h]
        }
        var list1 = _k_.list(beams)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            beam = list1[_b_]
            u = x - beam.x
            v = y - beam.y
            at = u * beam.dx + v * beam.dy
            off = u * beam.dy - v * beam.dx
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
                wide = this.taper(beam,at)
                side = Math.abs(off) / wide
                if (side < 1)
                {
                    edge = (beam.flat ? 0.5 : 0.3)
                    h = beam.z + beam.rise * at + 0.9 * wide * ((side < edge ? 1 : 1 - (side - edge) / (1 - edge)))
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
            t = (beam.z + beam.rise * at - z) / (slope + beam.rise * (0.61 * beam.dx + 0.79 * beam.dy))
            if (t <= 0)
            {
                continue
            }
            at -= t * (0.61 * beam.dx + 0.79 * beam.dy)
            off -= t * (0.61 * beam.dy - 0.79 * beam.dx)
            dark = (0 < at && at < beam.long) && Math.abs(off) < this.taper(beam,at)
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
        var along, at, dark, dx, dy, off, rise, s, slope, spot, t, z, _370_37_, _370_51_

        z = dish[1]
        if (r < this.LAMP)
        {
            s = this.LAMP - 0.013
            spot = (r > s ? [this.GLASS,high,0,0.4] : this.ember(r * r / (s * s),high))
            return [spot[0],high,(((_370_37_=spot[2]) != null ? _370_37_ : 0)),(((_370_51_=spot[3]) != null ? _370_51_ : 0)),1,z]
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRsb29rcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcva29tZXRsb29rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sYUFBQTs7O0FBRUwsY0FBRDs7Ozs7SUFFSSxZQUFDLFNBQVEsUUFBUSxNQUFNLElBQUksS0FBSyxLQUFLLEVBQUUsS0FBSyxJQUFJLE1BQU0sR0FBRyxLQUFLLElBQUksS0FBSyxPQUFPLE1BQU0sSUFBSSxPQUFPO0lBRS9GLFlBQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsWUFBQyxXQUFRLEdBQUcsR0FBRztJQUNmLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFNBQVEsSUFBSSxHQUFHO0lBQ2hCLFlBQUMsVUFBUSxHQUFHLElBQUk7SUFDaEIsWUFBQyxVQUFRLElBQUksSUFBSTtJQUNqQixZQUFDLFdBQVEsSUFBSSxJQUFJO0lBQ2pCLFlBQUMsVUFBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFNBQVEsSUFBSSxJQUFJO0lBQ2pCLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFdBQVEsR0FBRyxHQUFHO0lBRWYsWUFBQyxRQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxVQUFPO0lBQ1IsWUFBQyxVQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxRQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxXQUFRLE1BQU0sT0FBTztJQUV0QixZQUFDLFlBQVMsT0FBTyxPQUFPO0lBRXhCLFlBQUMsU0FBTztJQUVSLFlBQUMsWUFDSSxLQUFLLFNBQVUsS0FBSywyQkFDcEIsS0FBSyxVQUFVLEtBQUsscUJBQ3BCLEtBQUssUUFBVSxLQUFLLG1CQUNwQixLQUFLLFNBQVUsS0FBSyw4QkFDcEIsS0FBSyxTQUFVLEtBQUssNEJBQ3BCLEtBQUssU0FBVSxLQUFLO0lBS3pCLFlBQUMsbUJBQU0sR0FBRSxHQUFFOzs7O1FBRVAsY0FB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
