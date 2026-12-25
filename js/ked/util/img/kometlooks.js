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
    kometlooks["LARGE"] = ['hub','farm']
    kometlooks["TITLE"] = 'greenhouse'
    kometlooks["KIND"] = 'farm'
    kometlooks["EDGES"] = 'h-hw'
    kometlooks["LOOKS"] = [{name:'75%',text:'as before, like the habitat',dome:0.375},{name:'78%',text:'',dome:0.39},{name:'81%',text:'',dome:0.405},{name:'84%',text:'',dome:0.42},{name:'88%',text:'like the hub',dome:0.44},{name:'92%',text:'larger than the hub',dome:0.46}]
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
        var _85_50_

        return ((_85_50_=this.eye(u,v,this.TUBE - 0.016,0.016,0.13)) != null ? _85_50_ : this.body(u,v))
    }

    kometlooks["farm"] = function (look, u, v, r)
    {
        var a, arc, color, dome, glow, h, lit, q, wide

        dome = this.LOOKS[look - 1].dome
        if (r > dome)
        {
            return null
        }
        wide = dome - this.RIM
        if (r > wide)
        {
            return this.dish(r / dome,0.17,0,this.RIM / dome,2)
        }
        ;[color,h,glow] = this.rosette(u * 0.288 / wide,v * 0.288 / wide)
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
        var along, at, dark, dx, dy, off, rise, s, slope, spot, t, z, _143_37_, _143_51_

        z = dish[1]
        if (r < this.LAMP)
        {
            s = this.LAMP - 0.013
            spot = (r > s ? [this.GLASS,high,0,0.4] : this.ember(r * r / (s * s),high))
            return [spot[0],high,(((_143_37_=spot[2]) != null ? _143_37_ : 0)),(((_143_51_=spot[3]) != null ? _143_51_ : 0)),1,z]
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRsb29rcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcva29tZXRsb29rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sYUFBQTs7O0FBRUwsY0FBRDs7Ozs7SUFFSSxZQUFDLFNBQVEsUUFBUSxNQUFNLElBQUksS0FBSyxLQUFLLEVBQUUsS0FBSyxJQUFJLE1BQU0sR0FBRyxLQUFLLElBQUksS0FBSyxPQUFPLE1BQU0sSUFBSSxPQUFPO0lBRS9GLFlBQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsWUFBQyxXQUFRLEdBQUcsR0FBRztJQUNmLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFNBQVEsSUFBSSxHQUFHO0lBQ2hCLFlBQUMsVUFBUSxHQUFHLElBQUk7SUFDaEIsWUFBQyxVQUFRLElBQUksSUFBSTtJQUVqQixZQUFDLFFBQU87SUFDUixZQUFDLFNBQU87SUFDUixZQUFDLFVBQU87SUFDUixZQUFDLFVBQU87SUFDUixZQUFDLFNBQU87SUFDUixZQUFDLFNBQU87SUFDUixZQUFDLFNBQU87SUFDUixZQUFDLFFBQU87SUFDUixZQUFDLFdBQVEsTUFBTTtJQUVmLFlBQUMsVUFBTztJQUNSLFlBQUMsU0FBTztJQUNSLFlBQUMsVUFBTztJQUVSLFlBQUMsWUFDSSxLQUFLLE1BQU0sS0FBSyw4QkFBOEIsS0FBSyxRQUNuRCxLQUFLLE1BQU0sS0FBSyxHQUE4QixLQUFLLE9BQ25ELEtBQUssTUFBTSxLQUFLLEdBQThCLEtBQUssUUFDbkQsS0FBSyxNQUFNLEtBQUssR0FBOEIsS0FBSyxPQUNuRCxLQUFLLE1BQU0sS0FBSyxlQUE4QixLQUFLLE9BQ25ELEtBQUssTUFBTSxLQUFLLHNCQUE4QixLQUFLO0lBS3hELFlBQUMsbUJBQU0sR0FBRSxHQUFFOzs7O1FBRVAsY0FBVSxFQUFFLEVBQUUsSUFBRSxJQUFFO2VBQ2xCLElBQUUsS0FBSyxLQUFLLElBQUUsSUFBRTs7O0lBRXBCLFlBQUMscUJBQVEsR0FBRSxHQUFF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
