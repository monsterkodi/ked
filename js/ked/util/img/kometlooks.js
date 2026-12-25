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
    kometlooks["LOOKS"] = [{name:'deep',text:'the gradient as it was',edge:0.62,fall:0.56},{name:'gentle',text:'half the gradient',edge:0.54,fall:0.3},{name:'abyss',text:'darker from the edge on',edge:0.48,fall:0.48}]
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
        var _88_50_

        return ((_88_50_=this.eye(u,v,this.TUBE - 0.016,0.016,0.13)) != null ? _88_50_ : this.body(u,v))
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

    kometlooks["tank"] = function (look, x, y)
    {
        var d, _188_18_

        d = this.square(x,y,this.HAB,this.HAB * 0.37)
        if (d > 0)
        {
            return null
        }
        return ((_188_18_=this.frame(d)) != null ? _188_18_ : this.pool(look,x,y))
    }

    kometlooks["aqua"] = function (f, h, glow = 0.7, gloss = 0)
    {
        return [[8 + 150 * f ** 3,30 + 165 * f,95 + 160 * f ** 0.8],h,glow,gloss]
    }

    kometlooks["pool"] = function (look, x, y)
    {
        var edge, fall, water

        ;({edge, fall} = this.LOOKS[look - 1])
        water = edge - fall * (1 - (x / 0.33) ** 2) * (1 - (y / 0.33) ** 2)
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
        var d, _228_31_

        d = this.square(x,y,this.HAB,this.HAB * 0.37)
        if (d > 0)
        {
            return null
        }
        return this.crystal(x,y,((_228_31_=this.frame(d)) != null ? _228_31_ : this.spiral(x,y,-d - 0.05)))
    }

    kometlooks["factory"] = function (x, y)
    {
        var d, _234_18_

        d = this.square(x,y,this.HAB,this.HAB * 0.37)
        if (d > 0)
        {
            return null
        }
        return ((_234_18_=this.frame(d)) != null ? _234_18_ : this.crusher(x,y))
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
        var _253_22_

        return this.grown = ((_253_22_=this.grown) != null ? _253_22_ : this.ring(8,0.24,0.6,0).concat(this.ring(5,0.13,1.3,0.4)))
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
        var along, at, dark, dx, dy, off, rise, s, slope, spot, t, z, _343_37_, _343_51_

        z = dish[1]
        if (r < this.LAMP)
        {
            s = this.LAMP - 0.013
            spot = (r > s ? [this.GLASS,high,0,0.4] : this.ember(r * r / (s * s),high))
            return [spot[0],high,(((_343_37_=spot[2]) != null ? _343_37_ : 0)),(((_343_51_=spot[3]) != null ? _343_51_ : 0)),1,z]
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRsb29rcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcva29tZXRsb29rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sYUFBQTs7O0FBRUwsY0FBRDs7Ozs7SUFFSSxZQUFDLFNBQVEsUUFBUSxNQUFNLElBQUksS0FBSyxLQUFLLEVBQUUsS0FBSyxJQUFJLE1BQU0sR0FBRyxLQUFLLElBQUksS0FBSyxPQUFPLE1BQU0sSUFBSSxPQUFPO0lBRS9GLFlBQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsWUFBQyxXQUFRLEdBQUcsR0FBRztJQUNmLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFNBQVEsSUFBSSxHQUFHO0lBQ2hCLFlBQUMsVUFBUSxHQUFHLElBQUk7SUFDaEIsWUFBQyxVQUFRLElBQUksSUFBSTtJQUNqQixZQUFDLFdBQVEsSUFBSSxJQUFJO0lBQ2pCLFlBQUMsVUFBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFNBQVEsSUFBSSxJQUFJO0lBQ2pCLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFdBQVEsR0FBRyxHQUFHO0lBRWYsWUFBQyxRQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxVQUFPO0lBQ1IsWUFBQyxVQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxRQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxXQUFRLE1BQU0sT0FBTztJQUV0QixZQUFDLFlBQVMsT0FBTyxPQUFPO0lBRXhCLFlBQUMsU0FBTztJQUVSLFlBQUMsWUFDSSxLQUFLLE9BQVUsS0FBSyx5QkFBMEIsS0FBSyxLQUFLLEtBQUssT0FDN0QsS0FBSyxTQUFVLEtBQUssb0JBQTBCLEtBQUssS0FBSyxLQUFLLE1BQzdELEtBQUssUUFBVSxLQUFLLDBCQUEwQixLQUFLLEtBQUssS0FBSztJQUtsRSxZQUFDLG1CQUFNLEdBQUUsR0FBRTs7OztRQUVQLGNBQVUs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
