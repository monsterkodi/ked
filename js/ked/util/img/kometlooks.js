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
    kometlooks["LOOKS"] = [{name:'bloom',text:'eighteen beams',count:18,reach:0.29,wide:0.038,twigs:0,inner:[255,150,50],outer:[255,110,24]},{name:'needles',text:'fifty thin ones',count:50,reach:0.29,wide:0.016,twigs:0,inner:[255,170,70],outer:[255,110,24]},{name:'star',text:'eight heavy beams',count:8,reach:0.31,wide:0.062,twigs:0,inner:[255,150,50],outer:[255,110,24]},{name:'tree',text:'beams that branch',count:9,reach:0.31,wide:0.024,twigs:4,inner:[255,150,50],outer:[255,110,24]},{name:'quartz',text:'orange heart, white tips',count:18,reach:0.29,wide:0.038,twigs:0,inner:[255,110,24],outer:[250,246,240]},{name:'giant',text:'fills the whole pit',count:24,reach:0.41,wide:0.046,twigs:0,inner:[255,150,50],outer:[255,110,24]}]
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
    kometlooks["beams"] = function (look)
    {
        var _218_33_

        return this.GROWN[look] = ((_218_33_=this.GROWN[look]) != null ? _218_33_ : this.grow(this.LOOKS[look - 1]))
    }

    kometlooks["grow"] = function (opt)
    {
        var age, at, beam, count, i, list, long, n, reach, side, turn, twigs, wide

        ;({count, reach, wide, twigs} = opt)
        list = []
        for (n = 0; n < count; n++)
        {
            age = (n + 0.6) / count
            turn = n * 2.39996 + 0.5 * (sprite.hash(n,1,5) - 0.5)
            long = reach * (0.3 + 0.7 * Math.sqrt(age)) * (0.78 + 0.3 * sprite.hash(n,2,5))
            beam = this.ray(0,0,-0.15,turn,long,1.15 - 0.65 * age,wide * (0.8 + 0.4 * sprite.hash(n,3,5)))
            list.push(beam)
            for (i = 0; i < twigs; i++)
            {
                at = long * (0.4 + 0.14 * i)
                side = (i % 2 ? 1 : -1)
                list.push(this.ray(beam.dx * at,beam.dy * at,beam.z + beam.rise * at,turn + side * 0.75,long * (0.42 - 0.06 * i),beam.rise + 0.15,wide * 0.62))
            }
        }
        return list
    }

    kometlooks["ray"] = function (x, y, z, turn, long, rise, wide)
    {
        return {x:x,y:y,z:z,dx:Math.cos(turn),dy:Math.sin(turn),long:long,rise:rise,wide:wide}
    }

    kometlooks["taper"] = function (beam, at)
    {
        return beam.wide * _k_.min(1,(beam.long - at) / (beam.wide * 2.4))
    }

    kometlooks["crystal"] = function (look, x, y, base)
    {
        var at, beam, best, color, dark, far, h, inner, off, outer, side, slope, t, u, v, wide, z

        ;({inner, outer} = this.LOOKS[look - 1])
        z = base[1]
        slope = this.SUN.drop * this.SUN.grid
        best = null
        dark = false
        var list = _k_.list(this.beams(look))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            beam = list[_a_]
            u = x - beam.x
            v = y - beam.y
            at = u * beam.dx + v * beam.dy
            off = u * beam.dy - v * beam.dx
            if ((0 < at && at < beam.long))
            {
                wide = this.taper(beam,at)
                side = Math.abs(off) / wide
                if (side < 1)
                {
                    h = beam.z + beam.rise * at + 0.9 * wide * ((side < 0.3 ? 1 : 1 - (side - 0.3) / 0.7))
                    if (h > z && (!best || h > best[1]))
                    {
                        far = at / beam.long
                        color = inner.map(function (c, i)
                        {
                            return c + (outer[i] - c) * far
                        })
                        best = [color,h,0.42 - 0.2 * far,0.5,1,z]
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
        var along, at, dark, dx, dy, off, rise, s, slope, spot, t, z, _310_37_, _310_51_

        z = dish[1]
        if (r < this.LAMP)
        {
            s = this.LAMP - 0.013
            spot = (r > s ? [this.GLASS,high,0,0.4] : this.ember(r * r / (s * s),high))
            return [spot[0],high,(((_310_37_=spot[2]) != null ? _310_37_ : 0)),(((_310_51_=spot[3]) != null ? _310_51_ : 0)),1,z]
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRsb29rcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcva29tZXRsb29rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sYUFBQTs7O0FBRUwsY0FBRDs7Ozs7SUFFSSxZQUFDLFNBQVEsUUFBUSxNQUFNLElBQUksS0FBSyxLQUFLLEVBQUUsS0FBSyxJQUFJLE1BQU0sR0FBRyxLQUFLLElBQUksS0FBSyxPQUFPLE1BQU0sSUFBSSxPQUFPO0lBRS9GLFlBQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsWUFBQyxXQUFRLEdBQUcsR0FBRztJQUNmLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFNBQVEsSUFBSSxHQUFHO0lBQ2hCLFlBQUMsVUFBUSxHQUFHLElBQUk7SUFDaEIsWUFBQyxVQUFRLElBQUksSUFBSTtJQUNqQixZQUFDLFdBQVEsSUFBSSxJQUFJO0lBQ2pCLFlBQUMsVUFBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFNBQVEsSUFBSSxJQUFJO0lBQ2pCLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFdBQVEsR0FBRyxHQUFHO0lBRWYsWUFBQyxRQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxVQUFPO0lBQ1IsWUFBQyxVQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxRQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxXQUFRLE1BQU0sT0FBTztJQUV0QixZQUFDLFlBQVMsT0FBTyxPQUFPO0lBRXhCLFlBQUMsU0FBTztJQUVSLFlBQUMsWUFDSSxLQUFLLFFBQVUsS0FBSyxpQkFBMEIsTUFBTSxHQUFHLE1BQU0sS0FBSyxLQUFLLE1BQU0sTUFBTSxFQUFFLE9BQU8sSUFBSSxJQUFJLElBQUssT0FBTyxJQUFJLElBQUksTUFDeEgsS0FBSyxVQUFVLEtBQUssa0JBQTBCLE1BQU0sR0FBRyxNQUFNLEtBQUssS0FBSyxNQUFNLE1BQU0sRUFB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
