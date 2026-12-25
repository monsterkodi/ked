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
    kometlooks["TITLE"] = 'reactor'
    kometlooks["KIND"] = 'reactor'
    kometlooks["EDGES"] = 'pppw'
    kometlooks["LOOKS"] = [{name:'star',text:'as before',plasma:'star'},{name:'swirl',text:'rays bend like a galaxy',plasma:'swirl'},{name:'corona',text:'soft flames',plasma:'corona'},{name:'magnet',text:'plasma on field lines',plasma:'magnet'},{name:'ball',text:'boiling surface',plasma:'ball'},{name:'nova',text:'rays inside a shell',plasma:'nova'},{name:'twelve',text:'twelve arms',plasma:'bolts',count:12,thin:45,wild:0.9,forks:0},{name:'twenty',text:'twenty fine arms',plasma:'bolts',count:20,thin:70,wild:0.7,forks:0},{name:'forked',text:'nine arms that split',plasma:'bolts',count:9,thin:50,wild:0.9,forks:2},{name:'thick',text:'nine heavy arms',plasma:'bolts',count:9,thin:22,wild:0.9,forks:0},{name:'wild',text:'twelve, strongly bent',plasma:'bolts',count:12,thin:50,wild:2.4,forks:0},{name:'storm',text:'fourteen, all split',plasma:'bolts',count:14,thin:60,wild:1.1,forks:3}]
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
        var _93_50_

        return ((_93_50_=this.eye(u,v,this.TUBE - 0.016,0.016,0.13)) != null ? _93_50_ : this.body(u,v))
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
        var color, f, mix, opt, q

        if (r > this.DOME)
        {
            return null
        }
        opt = this.LOOKS[look - 1]
        q = r / (this.DOME - this.RIM)
        f = _k_.min(1,this[opt.plasma](q,Math.atan2(v,u),opt))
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

    kometlooks["swirl"] = function (q, a)
    {
        return this.rays(q,a + q * 2.6,2.4,34,26)
    }

    kometlooks["corona"] = function (q, a)
    {
        var far, fire, lick, x, y

        x = Math.cos(a)
        y = Math.sin(a)
        far = 0.35 + 0.75 * sprite.grain(x * 3 + 20,y * 3 + 20,3)
        lick = sprite.grain(x * 5 + q * 3 + 30,y * 5 - q * 3 + 30,8)
        fire = _k_.max(0,1 - q / far) ** 0.8 * (0.25 + 1.1 * lick)
        return _k_.max(Math.exp(-22 * q * q),_k_.min(0.88,fire))
    }

    kometlooks["magnet"] = function (q, a)
    {
        var glow, line, off, side, x, y

        x = Math.cos(a) * q
        y = Math.sin(a) * q
        side = Math.sin(a - 0.6) ** 2 + 0.012
        line = Math.log(q / side + 0.001) * 1.7 + 0.5 * (sprite.grain(x * 4 + 20,y * 4 + 20,5) - 0.5)
        off = Math.abs(line - Math.round(line))
        glow = 0.8 * Math.exp(-off * q * 24) * _k_.max(0,1 - q ** 5) * (1 - 0.35 * q)
        return _k_.max(Math.exp(-26 * q * q),glow) + 0.12 * Math.exp(-5 * q * q)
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

    kometlooks["bolts"] = function (q, a, opt)
    {
        var away, base, count, f, fade, forks, from, i, n, near, off, side, step, thin, wild

        ;({count, thin, wild, forks} = opt)
        step = Math.PI * 2 / count
        near = 0.55 * wild + 5 / (thin * _k_.max(q,0.02)) + 0.8 * forks
        fade = _k_.max(0,1 - 0.6 * q - 0.4 * q ** 6)
        f = Math.exp(-40 * q * q) + 0.1 * Math.exp(-6 * q * q)
        for (i = 0; i < count; i++)
        {
            base = (i + 0.6 * sprite.hash(i,1,3)) * step
            off = this.turned(a - base)
            if (Math.abs(off) > near)
            {
                continue
            }
            off -= wild * (sprite.grain(q * 5 + i * 9,i,4) - 0.5)
            f = _k_.max(f,Math.exp(-Math.abs(off) * q * thin) * fade)
            for (n = 0; n < forks; n++)
            {
                from = 0.22 + 0.5 * sprite.hash(i,n,11)
                if (q < from)
                {
                    continue
                }
                side = ((n + i) % 2 ? 1 : -1)
                away = (q - from) * (side * 0.9 + 1.6 * (sprite.grain(q * 6 + i * 7,n * 5 + 40,13) - 0.5))
                f = _k_.max(f,0.8 * Math.exp(-Math.abs(off - away / q) * q * thin * 1.3) * fade)
            }
        }
        return f
    }

    kometlooks["turned"] = function (a)
    {
        return Math.atan2(Math.sin(a),Math.cos(a))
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
        var along, at, dark, dx, dy, off, rise, s, slope, spot, t, z, _236_37_, _236_51_

        z = dish[1]
        if (r < this.LAMP)
        {
            s = this.LAMP - 0.013
            spot = (r > s ? [this.GLASS,high,0,0.4] : this.ember(r * r / (s * s),high))
            return [spot[0],high,(((_236_37_=spot[2]) != null ? _236_37_ : 0)),(((_236_51_=spot[3]) != null ? _236_51_ : 0)),1,z]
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRsb29rcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcva29tZXRsb29rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sYUFBQTs7O0FBRUwsY0FBRDs7Ozs7SUFFSSxZQUFDLFNBQVEsUUFBUSxNQUFNLElBQUksS0FBSyxLQUFLLEVBQUUsS0FBSyxJQUFJLE1BQU0sR0FBRyxLQUFLLElBQUksS0FBSyxPQUFPLE1BQU0sSUFBSSxPQUFPO0lBRS9GLFlBQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsWUFBQyxXQUFRLEdBQUcsR0FBRztJQUNmLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFNBQVEsSUFBSSxHQUFHO0lBQ2hCLFlBQUMsVUFBUSxHQUFHLElBQUk7SUFDaEIsWUFBQyxVQUFRLElBQUksSUFBSTtJQUNqQixZQUFDLFdBQVEsSUFBSSxJQUFJO0lBRWpCLFlBQUMsUUFBTztJQUNSLFlBQUMsU0FBTztJQUNSLFlBQUMsVUFBTztJQUNSLFlBQUMsVUFBTztJQUNSLFlBQUMsU0FBTztJQUNSLFlBQUMsU0FBTztJQUNSLFlBQUMsU0FBTztJQUNSLFlBQUMsUUFBTztJQUNSLFlBQUMsU0FBTztJQUNSLFlBQUMsV0FBUSxNQUFNLE9BQU87SUFFdEIsWUFBQyxVQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxVQUFPO0lBRVIsWUFBQyxZQUNJLEtBQUssT0FBVSxLQUFLLFlBQXlCLE9BQU8sU0FDcEQsS0FBSyxRQUFVLEtBQUssMEJBQTBCLE9BQU8sVUFDckQsS0FBSyxTQUFVLEtBQUssY0FBeUIsT0FBTyxXQUNwRCxLQUFLLFNBQVUsS0FBSyx3QkFBeUIsT0FBTyxXQUNwRCxLQUFLLE9BQVUsS0FBSyxrQkFBeUIsT0FBTyxTQUNwRCxLQUFLLE9BQVUsS0FBSyxzQkFBeUIsT0FBTyxTQUNwRCxLQUFLLFNBQVUsS0FBSyxjQUF5QixPQUFPLFFBQVEsTUFBTSxHQUFHLEtBQUssR0FBRyxLQUFLLElBQUksTUFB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
