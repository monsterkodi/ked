var _k_ = {clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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
    kometlooks["KIND"] = 'solar'
    kometlooks["LOOKS"] = [{name:'wings',text:'black cells, thin frame'},{name:'monolith',text:'two seamless slabs'},{name:'gold',text:'like the space station'},{name:'quad',text:'four squares and an eye'},{name:'fan',text:'round, twelve segments'},{name:'slats',text:'tilted toward the sun'}]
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
        var _87_50_

        return ((_87_50_=this.eye(u,v,this.TUBE - 0.016,0.016,0.13)) != null ? _87_50_ : this.body(u,v))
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

    kometlooks["solar"] = function (look, u, v, r, x, y)
    {
        return this[`solar${look}`](u,v,r,x * 0.61 + y * 0.79)
    }

    kometlooks["sheen"] = function (color, at, wide, power)
    {
        var lit

        lit = power * Math.exp(-(((at + 0.1) / wide) ** 2))
        return color.map((function (c, i)
        {
            return c + ([150,185,235][i] - c) * lit
        }).bind(this))
    }

    kometlooks["panel"] = function (u, v, w, h, opt, at)
    {
        var color, cols, cx, cy, d, frame, gx, gy, line, rows, shine

        ;({cols, rows, frame, color, line, shine} = opt)
        d = sprite.box(u,v,w,h,0.025)
        if (d > 0)
        {
            return null
        }
        if (d > -frame)
        {
            return [this.SNOW,0.08]
        }
        cx = (u + w) / (2 * w) * cols
        cy = (v + h) / (2 * h) * rows
        gx = Math.abs(cx - Math.round(cx)) * 2 * w / cols
        gy = Math.abs(cy - Math.round(cy)) * 2 * h / rows
        if (_k_.min(gx,gy) < 0.0035 && d < -frame - 0.004)
        {
            return [line,0.072]
        }
        return [this.sheen(color,at,0.12,shine),0.072]
    }

    kometlooks["arm"] = function (u, v)
    {
        return (Math.abs(Math.abs(v) - 0.22) < 0.035 && (0.04 < Math.abs(u) && Math.abs(u) < 0.1) ? [this.SNOW,0.05] : null)
    }

    kometlooks["solar1"] = function (u, v, r, at)
    {
        var opt, _192_48_

        opt = {cols:3,rows:7,frame:0.012,color:this.BLACK,line:[70,76,92],shine:0.4}
        return ((_192_48_=this.panel(Math.abs(u) - 0.265,v,0.19,0.44,opt,at)) != null ? _192_48_ : this.arm(u,v))
    }

    kometlooks["solar2"] = function (u, v, r, at)
    {
        var opt, _197_48_

        opt = {cols:1,rows:1,frame:0.009,color:this.BLACK,line:this.BLACK,shine:0.75}
        return ((_197_48_=this.panel(Math.abs(u) - 0.265,v,0.19,0.44,opt,at)) != null ? _197_48_ : this.arm(u,v))
    }

    kometlooks["solar3"] = function (u, v, r, at)
    {
        var opt, _202_48_

        opt = {cols:4,rows:9,frame:0.012,color:[176,104,26],line:[46,22,4],shine:0.45}
        return ((_202_48_=this.panel(Math.abs(u) - 0.265,v,0.19,0.44,opt,at)) != null ? _202_48_ : this.arm(u,v))
    }

    kometlooks["solar4"] = function (u, v, r, at)
    {
        var d, opt, spot

        spot = this.eye(u,v,0.042,0.012,0.14)
        if (spot)
        {
            return spot
        }
        d = this.square(u,v,0.115,0.042)
        if (d < 0)
        {
            return [this.SNOW,this.soft(d,0.13,0.03)]
        }
        opt = {cols:3,rows:3,frame:0.012,color:this.BLACK,line:[70,76,92],shine:0.4}
        return this.panel(Math.abs(u) - 0.255,Math.abs(v) - 0.255,0.185,0.185,opt,at)
    }

    kometlooks["solar5"] = function (u, v, r, at)
    {
        var a, side, step, turn

        if (r > 0.44)
        {
            return null
        }
        if (r > 0.42)
        {
            return this.dish(r / 0.44,0.1,0,0.045,2)
        }
        if (r < 0.042)
        {
            return this.ember(r * r / 0.0018,0.15)
        }
        if (r < 0.055)
        {
            return [this.GLASS,0.15,0,0.4]
        }
        if (r < 0.1)
        {
            return [this.SNOW,0.14]
        }
        step = Math.PI / 6
        a = Math.atan2(v,u) / step
        side = Math.floor(a)
        if (Math.abs(a - Math.round(a)) * step * r < 0.0045)
        {
            return [[150,155,168],0.085]
        }
        turn = _k_.max(0,Math.cos((side + 0.5) * step - 4.05))
        return [this.sheen([10,11,14],-0.1,1,0.5 * turn ** 3),0.075]
    }

    kometlooks["solar6"] = function (u, v, r, at)
    {
        var cell, part, pitch, x

        x = Math.abs(u) - 0.265
        if (Math.abs(x) > 0.19 || Math.abs(v) > 0.44)
        {
            return null
        }
        if (Math.abs(x) > 0.178)
        {
            return [this.SNOW,0.09]
        }
        pitch = 0.88 / 7
        cell = (v + 0.44) / pitch
        part = cell - Math.floor(cell)
        if (part > 0.8)
        {
            return null
        }
        if (part < 0.07)
        {
            return [this.SNOW,0.085]
        }
        return [this.sheen(this.BLACK,-0.1,1,0.8 * (1 - part / 0.8) ** 1.5),0.08 - 0.02 * part]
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
        var along, at, dark, dx, dy, off, rise, s, slope, spot, t, z, _259_37_, _259_51_

        z = dish[1]
        if (r < this.LAMP)
        {
            s = this.LAMP - 0.013
            spot = (r > s ? [this.GLASS,high,0,0.4] : this.ember(r * r / (s * s),high))
            return [spot[0],high,(((_259_37_=spot[2]) != null ? _259_37_ : 0)),(((_259_51_=spot[3]) != null ? _259_51_ : 0)),1,z]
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRsb29rcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcva29tZXRsb29rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sYUFBQTs7O0FBRUwsY0FBRDs7Ozs7SUFFSSxZQUFDLFNBQVEsUUFBUSxNQUFNLElBQUksS0FBSyxLQUFLLEVBQUUsS0FBSyxJQUFJLE1BQU0sR0FBRyxLQUFLLElBQUksS0FBSyxPQUFPLE1BQU0sSUFBSSxPQUFPO0lBRS9GLFlBQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsWUFBQyxXQUFRLEdBQUcsR0FBRztJQUNmLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFNBQVEsSUFBSSxHQUFHO0lBQ2hCLFlBQUMsVUFBUSxHQUFHLElBQUk7SUFDaEIsWUFBQyxVQUFRLElBQUksSUFBSTtJQUNqQixZQUFDLFdBQVEsSUFBSSxJQUFJO0lBRWpCLFlBQUMsUUFBTztJQUNSLFlBQUMsU0FBTztJQUNSLFlBQUMsVUFBTztJQUNSLFlBQUMsVUFBTztJQUNSLFlBQUMsU0FBTztJQUNSLFlBQUMsU0FBTztJQUNSLFlBQUMsU0FBTztJQUNSLFlBQUMsUUFBTztJQUNSLFlBQUMsU0FBTztJQUNSLFlBQUMsV0FBUSxNQUFNLE9BQU87SUFFdEIsWUFBQyxZQUFTLE9BQU8sT0FBTztJQUV4QixZQUFDLFNBQU87SUFFUixZQUFDLFlBQ0ksS0FBSyxRQUFXLEtBQUssNEJBQ3JCLEtBQUssV0FBVyxLQUFLLHVCQUNyQixLQUFLLE9BQVcsS0FBSywyQkFDckIsS0FBSyxPQUFXLEtBQUssNEJBQ3JCLEtBQUssTUFBVyxLQUFLLDJCQUNyQixLQUFLLFFBQVcsS0FBSztJQUsxQixZQUFDLG1CQUFNLEdBQUUsR0FBRTs7OztRQUVQLGNBQVUsRUFBRSxFQUFFLElBQUUsSUFBRTtlQUNsQixJQUFFLEtBQUssS0FBSyxJQUFFLElBQUU7OztJQUVwQixZQUFDLHFCQUFRLEdBQUUsR0FBRSxHQUFFOztlQUFLLE9BQU8sSUFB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
