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
    kometlooks["HAB"] = 0.375
    kometlooks["TUBE"] = 0.15
    kometlooks["WATER"] = 0.09
    kometlooks["POWER"] = 0.05
    kometlooks["BEAM"] = 0.009
    kometlooks["LAMP"] = 0.058
    kometlooks["DISH"] = 0.44
    kometlooks["RIM"] = 0.044
    kometlooks["DOME"] = 0.42
    kometlooks["LARGE"] = ['hub','farm']
    kometlooks["TITLE"] = 'reactor'
    kometlooks["KIND"] = 'reactor'
    kometlooks["EDGES"] = 'pppw'
    kometlooks["LOOKS"] = [{name:'core',text:'one large light'},{name:'ring',text:'plasma in a circle'},{name:'rods',text:'fuel in glowing water'},{name:'turbine',text:'light behind blades'},{name:'maze',text:'nested square lines'},{name:'star',text:'plasma under glass'}]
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
        var _86_50_

        return ((_86_50_=this.eye(u,v,this.TUBE - 0.016,0.016,0.13)) != null ? _86_50_ : this.body(u,v))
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

    kometlooks["reactor"] = function (look, u, v, r)
    {
        var spot

        spot = this[`reactor${look}`](u,v,r)
        if (spot || look === 6)
        {
            return spot
        }
        return this.body(u,v)
    }

    kometlooks["cyan"] = function (f, h)
    {
        return [[2 + 225 * f ** 4,22 + 230 * f,28 + 212 * f ** 0.95],h,1]
    }

    kometlooks["reactor1"] = function (u, v, r)
    {
        if (r > 0.225)
        {
            return null
        }
        if (r > 0.205)
        {
            return [this.GLASS,0.13,0,0.4]
        }
        return this.cyan(Math.exp(-1.9 * (r / 0.205) ** 2),0.13)
    }

    kometlooks["reactor2"] = function (u, v, r)
    {
        var d

        d = Math.abs(r - 0.19)
        if (d > 0.066)
        {
            return null
        }
        if (d > 0.04)
        {
            return [this.BLACK,0.1]
        }
        return this.cyan(Math.exp(-2.2 * (d / 0.04) ** 2),0.1)
    }

    kometlooks["reactor3"] = function (u, v)
    {
        var d, q, x, y

        d = this.square(u,v,0.275,0.09)
        if (d > 0)
        {
            return null
        }
        if (d > -0.014)
        {
            return [this.GLASS,0.13,0,0.4]
        }
        x = _k_.clamp(-1.5,1.5,Math.round(u / 0.125 - 0.5) + 0.5) * 0.125
        y = _k_.clamp(-1.5,1.5,Math.round(v / 0.125 - 0.5) + 0.5) * 0.125
        q = Math.hypot(u - x,v - y) / 0.044
        if (q < 1)
        {
            return this.cyan(Math.exp(-0.9 * q * q),0.12)
        }
        return this.cyan(0.12 + 0.2 * Math.exp(-(q - 1) * 2.5),0.06)
    }

    kometlooks["reactor4"] = function (u, v, r)
    {
        var part, turn

        if (r > 0.285)
        {
            return null
        }
        if (r > 0.27)
        {
            return [this.GLASS,0.13,0,0.4]
        }
        if (r < 0.07)
        {
            return this.cyan(Math.exp(-1.6 * (r / 0.07) ** 2),0.13)
        }
        if (r < 0.084)
        {
            return [this.BLACK,0.12]
        }
        turn = Math.atan2(v,u) / (2 * Math.PI) * 9 + r * 7 + 18
        part = turn - Math.floor(turn)
        if (part < 0.68)
        {
            return [this.SNOW,0.08 + 0.06 * part]
        }
        return this.cyan(0.75 * Math.exp(-3 * (r / 0.27) ** 2) + 0.1,0.06)
    }

    kometlooks["reactor5"] = function (u, v)
    {
        var at, d, off

        d = -this.square(u,v,0.28,0.105)
        if (d < 0 || d > 0.255)
        {
            return null
        }
        at = d % 0.088
        if (at > 0.046)
        {
            return null
        }
        off = Math.abs(at - 0.023)
        if (off > 0.014)
        {
            return [this.BLACK,0.12]
        }
        return this.cyan(Math.exp(-1.2 * (off / 0.014) ** 2),0.12)
    }

    kometlooks["reactor6"] = function (u, v, r)
    {
        var beam, cos, q, sin, wave

        if (r > this.HAB)
        {
            return null
        }
        q = r / (this.HAB - this.RIM)
        cos = u / _k_.max(r,0.0001)
        sin = v / _k_.max(r,0.0001)
        wave = Math.abs(sprite.grain(cos * 2.4 + q * 1.3 + 20,sin * 2.4 - q * 1.1 + 20,6) - 0.5)
        beam = Math.exp(-wave * q * 34) * _k_.max(0,1 - q ** 4)
        return this.glass(u,v,r,this.HAB,this.cyan(_k_.min(1,Math.exp(-14 * q * q) + 0.7 * beam + 0.04),0.09))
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
        var along, at, dark, dx, dy, off, rise, s, slope, spot, t, z, _215_37_, _215_51_

        z = dish[1]
        if (r < this.LAMP)
        {
            s = this.LAMP - 0.013
            spot = (r > s ? [this.GLASS,high,0,0.4] : this.ember(r * r / (s * s),high))
            return [spot[0],high,(((_215_37_=spot[2]) != null ? _215_37_ : 0)),(((_215_51_=spot[3]) != null ? _215_51_ : 0)),1,z]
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRsb29rcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcva29tZXRsb29rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sYUFBQTs7O0FBRUwsY0FBRDs7Ozs7SUFFSSxZQUFDLFNBQVEsUUFBUSxNQUFNLElBQUksS0FBSyxLQUFLLEVBQUUsS0FBSyxJQUFJLE1BQU0sR0FBRyxLQUFLLElBQUksS0FBSyxPQUFPLE1BQU0sSUFBSSxPQUFPO0lBRS9GLFlBQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsWUFBQyxXQUFRLEdBQUcsR0FBRztJQUNmLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFNBQVEsSUFBSSxHQUFHO0lBQ2hCLFlBQUMsVUFBUSxHQUFHLElBQUk7SUFDaEIsWUFBQyxVQUFRLElBQUksSUFBSTtJQUVqQixZQUFDLFFBQU87SUFDUixZQUFDLFNBQU87SUFDUixZQUFDLFVBQU87SUFDUixZQUFDLFVBQU87SUFDUixZQUFDLFNBQU87SUFDUixZQUFDLFNBQU87SUFDUixZQUFDLFNBQU87SUFDUixZQUFDLFFBQU87SUFDUixZQUFDLFNBQU87SUFDUixZQUFDLFdBQVEsTUFBTTtJQUVmLFlBQUMsVUFBTztJQUNSLFlBQUMsU0FBTztJQUNSLFlBQUMsVUFBTztJQUVSLFlBQUMsWUFDSSxLQUFLLE9BQVUsS0FBSyxvQkFDcEIsS0FBSyxPQUFVLEtBQUssdUJBQ3BCLEtBQUssT0FBVSxLQUFLLDBCQUNwQixLQUFLLFVBQVUsS0FBSyx3QkFDcEIsS0FBSyxPQUFVLEtBQUssd0JBQ3BCLEtBQUssT0FBVSxLQUFLO0lBS3pCLFlBQUMsbUJBQU0sR0FBRSxHQUFFOzs7O1FBRVAsY0FBVSxFQUFFLEVBQUUsSUFBRSxJQUFFO2VBQ2xCLElBQUUsS0FBSyxLQUFLLElBQUUsSUFBRTs7O0lBRXBCLFlBQUMscUJBQVEsR0FBRSxHQUFFLEdBQUU7O2VBQUssT0FBTyxJQUFJLEVBQUUsRUFBRSxFQUFFLEVBQUU7OztJQUV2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
