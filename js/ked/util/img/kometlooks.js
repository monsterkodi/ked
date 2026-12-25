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
    kometlooks["LOOKS"] = [{name:'quad',text:'as before, no box',edges:'p-p-',near:0.07,low:0.07,far:0.44,cells:3},{name:'large',text:'larger, gap closed',edges:'p-p-',near:0.065,low:0.01,far:0.465,cells:3},{name:'full',text:'fills the square',edges:'p-p-',near:0.056,low:0.008,far:0.488,cells:4},{name:'cross',text:'larger, four outlets',edges:'pppp',near:0.065,low:0.065,far:0.465,cells:3},{name:'full cross',text:'fills it, four outlets',edges:'pppp',near:0.056,low:0.056,far:0.488,cells:3},{name:'black cross',text:'the same without cells',edges:'pppp',near:0.056,low:0.056,far:0.488,cells:1}]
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

    kometlooks["solar"] = function (look, u, v, x, y)
    {
        var cells, edges, far, h, line, low, near, opt, spot, w

        ;({near, low, far, cells, edges} = this.LOOKS[look - 1])
        w = (far - near) / 2
        h = (far - low) / 2
        line = (cells === 1 ? this.BLACK : [70,76,92])
        opt = {cols:cells,rows:cells,frame:0.012,color:this.BLACK,line:line,shine:((cells === 1 ? 0.7 : 0.4))}
        spot = this.panel(Math.abs(u) - near - w,Math.abs(v) - low - h,w,h,opt,x * 0.61 + y * 0.79)
        if (spot || near < 0.06 || edges === 'pppp')
        {
            return spot
        }
        return this.arm(u,v)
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
        var along, at, dark, dx, dy, off, rise, s, slope, spot, t, z, _219_37_, _219_51_

        z = dish[1]
        if (r < this.LAMP)
        {
            s = this.LAMP - 0.013
            spot = (r > s ? [this.GLASS,high,0,0.4] : this.ember(r * r / (s * s),high))
            return [spot[0],high,(((_219_37_=spot[2]) != null ? _219_37_ : 0)),(((_219_51_=spot[3]) != null ? _219_51_ : 0)),1,z]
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRsb29rcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcva29tZXRsb29rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sYUFBQTs7O0FBRUwsY0FBRDs7Ozs7SUFFSSxZQUFDLFNBQVEsUUFBUSxNQUFNLElBQUksS0FBSyxLQUFLLEVBQUUsS0FBSyxJQUFJLE1BQU0sR0FBRyxLQUFLLElBQUksS0FBSyxPQUFPLE1BQU0sSUFBSSxPQUFPO0lBRS9GLFlBQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsWUFBQyxXQUFRLEdBQUcsR0FBRztJQUNmLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFNBQVEsSUFBSSxHQUFHO0lBQ2hCLFlBQUMsVUFBUSxHQUFHLElBQUk7SUFDaEIsWUFBQyxVQUFRLElBQUksSUFBSTtJQUNqQixZQUFDLFdBQVEsSUFBSSxJQUFJO0lBRWpCLFlBQUMsUUFBTztJQUNSLFlBQUMsU0FBTztJQUNSLFlBQUMsVUFBTztJQUNSLFlBQUMsVUFBTztJQUNSLFlBQUMsU0FBTztJQUNSLFlBQUMsU0FBTztJQUNSLFlBQUMsU0FBTztJQUNSLFlBQUMsUUFBTztJQUNSLFlBQUMsU0FBTztJQUNSLFlBQUMsV0FBUSxNQUFNLE9BQU87SUFFdEIsWUFBQyxZQUFTLE9BQU8sT0FBTztJQUV4QixZQUFDLFNBQU87SUFFUixZQUFDLFlBQ0ksS0FBSyxPQUFTLEtBQUssb0JBQTBCLE1BQU0sT0FBTyxLQUFLLEtBQU0sSUFBSSxLQUFNLElBQUksS0FBTSxNQUFNLElBQy9GLEtBQUssUUFBUyxLQUFLLHFCQUEwQixNQUFNLE9BQU8sS0FBSyxNQUFNLElBQUksS0FBTSxJQUFJLE1BQU0sTUFBTSxJQUMvRixLQUFLLE9BQVMsS0FBSyxtQkFBMEIsTUFBTSxPQUFPLEtBQUssTUFBTSxJQUFJLE1BQU0sSUFBSSxNQUFNLE1BQU0sSUFDL0YsS0FBSyxRQUFTLEtBQUssdUJBQTBCLE1BQU0sT0FBTyxLQUFLLE1BQU0sSUFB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
