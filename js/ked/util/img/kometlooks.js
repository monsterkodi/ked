var _k_ = {clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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
    kometlooks["TITLE"] = 'greenhouse'
    kometlooks["KIND"] = 'farm'
    kometlooks["EDGES"] = 'h-hw'
    kometlooks["LOOKS"] = [{name:'glint',text:'thin rim, two spots',rim:0.022,shine:'glint'},{name:'crescent',text:'thin rim, narrow arc',rim:0.022,shine:'crescent'},{name:'window',text:'thin rim, bent window',rim:0.022,shine:'window'},{name:'sheen',text:'thin rim, large soft',rim:0.022,shine:'sheen'},{name:'hairline',text:'thinnest rim, arc',rim:0.011,shine:'crescent'},{name:'solid',text:'twice the rim, arc',rim:0.044,shine:'crescent'}]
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
        var _83_50_

        return ((_83_50_=this.eye(u,v,this.TUBE - 0.016,0.016,0.13)) != null ? _83_50_ : this.body(u,v))
    }

    kometlooks["farm"] = function (look, u, v, r)
    {
        var color, edge, glow, h, lit, rim, shine, wide, x, y

        if (r > this.HAB)
        {
            return null
        }
        ;({rim, shine} = this.LOOKS[look - 1])
        wide = this.HAB - rim
        if (r > wide)
        {
            return this.dish(r / this.HAB,0.17,0,rim / this.HAB,2)
        }
        ;[color,h,glow] = this.rosette(u / 1.15,v / 1.15)
        x = u / wide
        y = v / wide
        edge = 0.3 * (r / wide) ** 8
        lit = _k_.clamp(0,1,edge + this[shine](x,y,Math.hypot(x,y),Math.atan2(x * 0.79 - y * 0.61,-x * 0.61 - y * 0.79)))
        return [color.map((function (c, i)
        {
            return c + (this.SNOW[i] - c) * lit
        }).bind(this)),h,_k_.max(lit,((glow != null ? glow : 0)))]
    }

    kometlooks["clear"] = function ()
    {
        return 0
    }

    kometlooks["glint"] = function (x, y, r, a)
    {
        if (((r - 0.7) / 0.085) ** 2 + (a / 0.2) ** 2 < 1)
        {
            return 0.95
        }
        if (((r - 0.7) / 0.045) ** 2 + ((a - 0.36) / 0.06) ** 2 < 1)
        {
            return 0.95
        }
        return 0
    }

    kometlooks["crescent"] = function (x, y, r, a)
    {
        return (Math.abs(r - 0.86) < 0.06 * (1 - (a / 0.95) ** 2) ? 0.85 : 0)
    }

    kometlooks["window"] = function (x, y, r, a)
    {
        return (sprite.box(r - 0.7,a * 0.7,0.13,0.24,0.05) < 0 && Math.abs(a) > 0.018 ? 0.6 : 0)
    }

    kometlooks["sheen"] = function (x, y, r, a)
    {
        return (r < 0.93 && Math.hypot(x + 0.5,y + 0.62) < 0.85 ? 0.06 + 0.34 * _k_.max(0,r * Math.cos(a)) : 0)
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
        var along, at, dark, dx, dy, off, rise, s, slope, spot, t, z, _155_37_, _155_51_

        z = dish[1]
        if (r < this.LAMP)
        {
            s = this.LAMP - 0.013
            spot = (r > s ? [this.GLASS,high,0,0.4] : this.ember(r * r / (s * s),high))
            return [spot[0],high,(((_155_37_=spot[2]) != null ? _155_37_ : 0)),(((_155_51_=spot[3]) != null ? _155_51_ : 0)),1,z]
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRsb29rcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcva29tZXRsb29rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sYUFBQTs7O0FBRUwsY0FBRDs7Ozs7SUFFSSxZQUFDLFNBQVEsUUFBUSxNQUFNLElBQUksS0FBSyxLQUFLLEVBQUUsS0FBSyxJQUFJLE1BQU0sR0FBRyxLQUFLLElBQUksS0FBSyxPQUFPLE1BQU0sSUFBSSxPQUFPO0lBRS9GLFlBQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsWUFBQyxXQUFRLEdBQUcsR0FBRztJQUNmLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFNBQVEsSUFBSSxHQUFHO0lBQ2hCLFlBQUMsVUFBUSxHQUFHLElBQUk7SUFDaEIsWUFBQyxVQUFRLElBQUksSUFBSTtJQUVqQixZQUFDLFFBQU87SUFDUixZQUFDLFNBQU87SUFDUixZQUFDLFVBQU87SUFDUixZQUFDLFVBQU87SUFDUixZQUFDLFNBQU87SUFDUixZQUFDLFNBQU87SUFDUixZQUFDLFNBQU87SUFFUixZQUFDLFVBQU87SUFDUixZQUFDLFNBQU87SUFDUixZQUFDLFVBQU87SUFFUixZQUFDLFlBQ0ksS0FBSyxRQUFXLEtBQUssc0JBQTBCLElBQUksTUFBTSxNQUFNLFVBQy9ELEtBQUssV0FBVyxLQUFLLHVCQUEwQixJQUFJLE1BQU0sTUFBTSxhQUMvRCxLQUFLLFNBQVcsS0FBSyx3QkFBMEIsSUFBSSxNQUFNLE1BQU0sV0FDL0QsS0FBSyxRQUFXLEtBQUssdUJBQTBCLElBQUksTUFBTSxNQUFNLFVBQy9ELEtBQUssV0FBVyxLQUFLLG9CQUEwQixJQUFJLE1BQU0sTUFBTSxhQUMvRCxLQUFLLFFBQVcsS0FBSyxxQkFBMEIsSUFBSSxNQUFNLE1BQU07SUFLcEUsWUFBQyxtQkFBTSxHQUFFLEdBQUU7Ozs7UUFFUCxjQUFVLEVBQUUsRUFBRSxJQUFFLElBQUU7ZUFDbEIsSUFBRSxLQUFLLEtBQUssSUFBRSxJQUFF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
