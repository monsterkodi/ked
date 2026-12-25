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
    kometlooks["GEMS"] = [[-0.12,-0.1,0.075,0.4],[0.1,-0.14,0.055,1.1],[0.16,0.06,0.08,0.7],[-0.02,0.12,0.09,0.15],[-0.2,0.09,0.05,1.0],[0.02,-0.03,0.045,0.6],[-0.16,0.22,0.04,0.3],[0.15,0.22,0.05,1.3],[-0.24,-0.2,0.035,0.9],[0.23,-0.08,0.035,0.2],[-0.01,-0.24,0.04,0.5]]
    kometlooks["LOOKS"] = [{name:'terraces',text:'steps into the rock'},{name:'crusher',text:'two rollers with teeth'},{name:'crystals',text:'glowing ore in a pit'},{name:'crane',text:'an eye above the pit'},{name:'spiral',text:'one long ramp down'},{name:'throat',text:'hot at the bottom'}]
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
        var _97_50_

        return ((_97_50_=this.eye(u,v,this.TUBE - 0.016,0.016,0.13)) != null ? _97_50_ : this.body(u,v))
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
        var d, edge

        d = this.square(x,y,this.HAB,this.HAB * 0.37)
        if (d > 0)
        {
            return null
        }
        edge = d / 0.025 + 1
        if (d > -0.05)
        {
            return [this.SNOW,0.11 - 0.02 * edge * edge]
        }
        return this[`mine${look}`](x,y,-d - 0.05)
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

    kometlooks["lava"] = function (f, h, glow = 1)
    {
        return [[30 + 225 * f,8 + 125 * f,4 + 40 * f * f],h,glow]
    }

    kometlooks["stair"] = function (s)
    {
        return Math.floor(s) + _k_.min(1,(s - Math.floor(s)) / 0.6)
    }

    kometlooks["mine1"] = function (x, y, q)
    {
        if (q > 0.247)
        {
            return this.lava(Math.exp(-(x * x + y * y) / 0.012),-0.23)
        }
        return this.rock(x,y,-0.01 - 0.047 * this.stair(q / 0.062))
    }

    kometlooks["mine2"] = function (x, y, q)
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

    kometlooks["mine3"] = function (x, y, q)
    {
        var cos, cx, cy, m, sin, size, turn, u, v

        var list = _k_.list(this.GEMS)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            cx = list[_a_][0]
            cy = list[_a_][1]
            size = list[_a_][2]
            turn = list[_a_][3]
            cos = Math.cos(turn)
            sin = Math.sin(turn)
            u = (x - cx) * cos + (y - cy) * sin
            v = (y - cy) * cos - (x - cx) * sin
            m = _k_.max(Math.abs(u),Math.abs(v))
            if (m > size)
            {
                continue
            }
            return this.lava(0.9,-0.12 + size * 1.3 * _k_.min(1,(1 - m / size) * 2.2),0.4)
        }
        return this.rock(x,y,-0.12)
    }

    kometlooks["mine4"] = function (x, y, q)
    {
        var base, dark, slope, spot, t, z, _245_33_, _245_47_

        base = (q > 0.21 ? this.lava(0.75 * Math.exp(-(x * x + y * y) / 0.02),-0.21) : this.rock(x,y,-0.02 - 0.065 * this.stair(q / 0.07)))
        z = base[1]
        spot = this.eye(x - 0.08,y,0.034,0.012,0.17)
        if (spot)
        {
            return [spot[0],0.17,(((_245_33_=spot[2]) != null ? _245_33_ : 0)),(((_245_47_=spot[3]) != null ? _245_47_ : 0)),1,z]
        }
        if (this.square(x - 0.08,y,0.072,0.025) < 0)
        {
            return [this.SNOW,0.15,0,0,1,z]
        }
        if (Math.abs(Math.abs(y) - 0.04) < 0.011)
        {
            return [this.SNOW,0.11,0,0,1,z]
        }
        if (q > 0.21)
        {
            return base
        }
        slope = this.SUN.drop * this.SUN.grid
        t = (0.15 - z) / slope
        dark = this.square(x - 0.61 * t - 0.08,y - 0.79 * t,0.072,0.025) < 0
        t = (0.11 - z) / slope
        if (Math.abs(Math.abs(y - 0.79 * t) - 0.04) < 0.011)
        {
            dark = true
        }
        return (dark ? [[2,2,2],z] : base)
    }

    kometlooks["mine5"] = function (x, y, q)
    {
        var turn

        turn = Math.atan2(y,x) / (Math.PI * 2) + 0.5
        return this.rock(x,y,-0.01 - 0.055 * (this.stair(q / 0.075 - turn + 1) + turn - 1))
    }

    kometlooks["mine6"] = function (x, y, q)
    {
        var step, warm

        step = Math.floor(q / 0.045)
        if (step > 3)
        {
            return this.lava(Math.exp(-(x * x + y * y) / 0.022),-0.17)
        }
        warm = step / 3
        return [[236,238 - 120 * warm,242 - 200 * warm],0.05 - 0.05 * step,0.12 * warm]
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
        var along, at, dark, dx, dy, off, rise, s, slope, spot, t, z, _289_37_, _289_51_

        z = dish[1]
        if (r < this.LAMP)
        {
            s = this.LAMP - 0.013
            spot = (r > s ? [this.GLASS,high,0,0.4] : this.ember(r * r / (s * s),high))
            return [spot[0],high,(((_289_37_=spot[2]) != null ? _289_37_ : 0)),(((_289_51_=spot[3]) != null ? _289_51_ : 0)),1,z]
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRsb29rcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcva29tZXRsb29rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sYUFBQTs7O0FBRUwsY0FBRDs7Ozs7SUFFSSxZQUFDLFNBQVEsUUFBUSxNQUFNLElBQUksS0FBSyxLQUFLLEVBQUUsS0FBSyxJQUFJLE1BQU0sR0FBRyxLQUFLLElBQUksS0FBSyxPQUFPLE1BQU0sSUFBSSxPQUFPO0lBRS9GLFlBQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsWUFBQyxXQUFRLEdBQUcsR0FBRztJQUNmLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFNBQVEsSUFBSSxHQUFHO0lBQ2hCLFlBQUMsVUFBUSxHQUFHLElBQUk7SUFDaEIsWUFBQyxVQUFRLElBQUksSUFBSTtJQUNqQixZQUFDLFdBQVEsSUFBSSxJQUFJO0lBQ2pCLFlBQUMsVUFBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFNBQVEsSUFBSSxJQUFJO0lBQ2pCLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFdBQVEsR0FBRyxHQUFHO0lBRWYsWUFBQyxRQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxVQUFPO0lBQ1IsWUFBQyxVQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxRQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxXQUFRLE1BQU0sT0FBTztJQUV0QixZQUFDLFlBQVMsT0FBTyxPQUFPO0lBRXhCLFlBQUMsU0FBTztJQUVSLFlBQUMsV0FDSSxNQUFNLEtBQUssTUFBTSxNQUFNLElBQUksTUFBTSxNQUFNLE1BQU0sS0FBSyxLQUFLLEtBQUssTUFBTSxNQUFNLEtBQUssS0FBSyxPQUNsRixLQUFLLEtBQUssS0FBSyxNQUFNLEtBQUssTUFBTSxNQUFNLE1BQU0sTUFBTSxLQUFLLEtBQUssTUFBTSxLQUFLLEtBQUssS0FBSyxNQUNqRixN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
