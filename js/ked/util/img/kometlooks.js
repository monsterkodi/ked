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
    kometlooks["LARGE"] = ['hub','farm','reactor']
    kometlooks["TITLE"] = 'reactor'
    kometlooks["KIND"] = 'reactor'
    kometlooks["EDGES"] = 'pppw'
    kometlooks["LOOKS"] = [{name:'cyan',text:'as before',inner:[0,235,235],outer:[0,235,235],plasma:'star'},{name:'violet',text:'',inner:[150,70,255],outer:[150,70,255],plasma:'star'},{name:'magenta',text:'',inner:[255,40,200],outer:[255,40,200],plasma:'star'},{name:'amber',text:'a small sun',inner:[255,160,20],outer:[255,160,20],plasma:'star'},{name:'white',text:'hardly any color',inner:[200,215,235],outer:[200,215,235],plasma:'star'},{name:'aurora',text:'cyan turns violet',inner:[0,235,235],outer:[170,40,255],plasma:'star'},{name:'fur',text:'many fine rays',inner:[0,235,235],outer:[0,235,235],plasma:'fur'},{name:'swirl',text:'rays bend like a galaxy',inner:[0,235,235],outer:[0,235,235],plasma:'swirl'},{name:'bolts',text:'seven lightning arms',inner:[0,235,235],outer:[0,235,235],plasma:'bolts'}]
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
        var _89_50_

        return ((_89_50_=this.eye(u,v,this.TUBE - 0.016,0.016,0.13)) != null ? _89_50_ : this.body(u,v))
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
        var color, f, far, inner, mix, outer, plasma, q

        if (r > this.DOME)
        {
            return null
        }
        ;({inner, outer, plasma} = this.LOOKS[look - 1])
        q = r / (this.DOME - this.RIM)
        f = _k_.min(1,this[plasma](q,Math.atan2(v,u)))
        far = _k_.clamp(0,1,q * 1.5 - 0.25)
        mix = _k_.min(1,f * 1.7)
        color = this.BLACK.map((function (c, i)
        {
            return c + ((inner[i] + (outer[i] - inner[i]) * far) * (0.4 + 0.6 * f) + 230 * f ** 7 - c) * mix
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

    kometlooks["fur"] = function (q, a)
    {
        return this.rays(q,a,7,40,34)
    }

    kometlooks["swirl"] = function (q, a)
    {
        return this.rays(q,a + q * 2.6,2.4,34,26)
    }

    kometlooks["bolts"] = function (q, a)
    {
        var f, i, off, path

        f = Math.exp(-40 * q * q)
        for (i = 0; i < 7; i++)
        {
            path = i * 0.8976 + 0.5 * sprite.hash(i,1,3) + 1.1 * (sprite.grain(q * 5 + i * 9,i,4) - 0.5)
            off = Math.atan2(Math.sin(a - path),Math.cos(a - path))
            f = _k_.max(f,Math.exp(-Math.abs(off) * q * 45) * _k_.max(0,1 - 0.6 * q - 0.4 * q ** 6))
        }
        return f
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
        var along, at, dark, dx, dy, off, rise, s, slope, spot, t, z, _184_37_, _184_51_

        z = dish[1]
        if (r < this.LAMP)
        {
            s = this.LAMP - 0.013
            spot = (r > s ? [this.GLASS,high,0,0.4] : this.ember(r * r / (s * s),high))
            return [spot[0],high,(((_184_37_=spot[2]) != null ? _184_37_ : 0)),(((_184_51_=spot[3]) != null ? _184_51_ : 0)),1,z]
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRsb29rcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcva29tZXRsb29rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sYUFBQTs7O0FBRUwsY0FBRDs7Ozs7SUFFSSxZQUFDLFNBQVEsUUFBUSxNQUFNLElBQUksS0FBSyxLQUFLLEVBQUUsS0FBSyxJQUFJLE1BQU0sR0FBRyxLQUFLLElBQUksS0FBSyxPQUFPLE1BQU0sSUFBSSxPQUFPO0lBRS9GLFlBQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsWUFBQyxXQUFRLEdBQUcsR0FBRztJQUNmLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFNBQVEsSUFBSSxHQUFHO0lBQ2hCLFlBQUMsVUFBUSxHQUFHLElBQUk7SUFDaEIsWUFBQyxVQUFRLElBQUksSUFBSTtJQUVqQixZQUFDLFFBQU87SUFDUixZQUFDLFNBQU87SUFDUixZQUFDLFVBQU87SUFDUixZQUFDLFVBQU87SUFDUixZQUFDLFNBQU87SUFDUixZQUFDLFNBQU87SUFDUixZQUFDLFNBQU87SUFDUixZQUFDLFFBQU87SUFDUixZQUFDLFNBQU87SUFDUixZQUFDLFdBQVEsTUFBTSxPQUFPO0lBRXRCLFlBQUMsVUFBTztJQUNSLFlBQUMsU0FBTztJQUNSLFlBQUMsVUFBTztJQUVSLFlBQUMsWUFDSSxLQUFLLE9BQVUsS0FBSyxZQUEwQixPQUFPLEVBQUUsSUFBSSxLQUFPLE9BQU8sRUFBRSxJQUFJLEtBQU8sT0FBTyxTQUM3RixLQUFLLFNBQVUsS0FBSyxHQUEwQixPQUFPLElBQUksR0FBRyxLQUFNLE9BQU8sSUFBSSxHQUFHLEtBQU0sT0FBTyxTQUM3RixLQUFLLFVBQVUsS0FBSyxHQUEwQixPQUFPLElBQUksR0FBRyxLQUFNLE9BQU8sSUFBSSxHQUFHLEtBQU0sT0FBTyxTQUM3RixLQUFLLFFBQVUsS0FBSyxjQUEwQixPQUFPLElBQUksSUFBSSxJQUFLLE9BQU8sSUFBSSxJQUFJLElBQUssT0FBTyxTQUM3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
