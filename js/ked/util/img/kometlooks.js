var _k_ = {clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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
    kometlooks["LOOKS"] = [{name:'eye',text:'the habitat in green'},{name:'slots',text:'three glowing slits'},{name:'panes',text:'nine small windows'},{name:'beds',text:'rows of plants'},{name:'dome',text:'glass over a garden'},{name:'rosette',text:'one big plant'}]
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

    kometlooks["farm"] = function (look, u, v, r, a)
    {
        var _87_53_

        return ((_87_53_=this[`farm${look}`](u,v,r,a)) != null ? _87_53_ : this.body(u,v))
    }

    kometlooks["green"] = function (spot)
    {
        var color, gloss, glow, h

        if (!spot)
        {
            return null
        }
        ;[color,h,glow,gloss] = spot
        return [[color[1],color[0],color[2]],h,((glow != null ? glow : 0)),((gloss != null ? gloss : 0))]
    }

    kometlooks["plants"] = function (x, y, cell, seed)
    {
        var best, d, gx, gy, i, j, px, py, tone

        best = 9
        tone = 0
        gx = Math.floor(x / cell)
        gy = Math.floor(y / cell)
        var list = [gy - 1,gy,gy + 1]
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            j = list[_a_]
            var list1 = [gx - 1,gx,gx + 1]
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                i = list1[_b_]
                px = (i + 0.25 + 0.5 * sprite.hash(i,j,seed)) * cell
                py = (j + 0.25 + 0.5 * sprite.hash(i,j,seed + 1)) * cell
                d = Math.hypot(x - px,y - py) / (cell * (0.5 + 0.25 * sprite.hash(i,j,seed + 2)))
                if (d < best)
                {
                    best = d
                    tone = sprite.hash(i,j,seed + 3)
                }
            }
        }
        if (best > 1)
        {
            return [[12,20,12],0]
        }
        return [[24 + 80 * tone,96 + 110 * tone,26 + 20 * tone],cell * 0.5 * Math.sqrt(1 - best * best)]
    }

    kometlooks["farm1"] = function (u, v)
    {
        return this.green(this.eye(u,v,this.TUBE - 0.016,0.016,0.13))
    }

    kometlooks["farm2"] = function (u, v)
    {
        var d, x

        x = (Math.abs(u) > 0.075 ? Math.abs(u) - 0.15 : u)
        d = sprite.box(x,v,0.046,0.22,0.046)
        if (d > 0)
        {
            return null
        }
        if (d > -0.012)
        {
            return [this.GLASS,0.13,0,0.4]
        }
        return this.green(this.ember(0.05 + (x / 0.034) ** 2 * 0.9,0.13))
    }

    kometlooks["farm3"] = function (u, v)
    {
        var d, i, j, x, y

        i = _k_.clamp(-1,1,Math.round(u / 0.175))
        j = _k_.clamp(-1,1,Math.round(v / 0.175))
        x = u - i * 0.175
        y = v - j * 0.175
        d = this.square(x,y,0.066,0.026)
        if (d > 0)
        {
            return null
        }
        if (d > -0.011)
        {
            return [this.GLASS,0.13,0,0.4]
        }
        return this.green(this.ember(0.05 + 0.35 * sprite.hash(i + 3,j + 3,4) + (x * x + y * y) / 0.009,0.13))
    }

    kometlooks["farm4"] = function (u, v)
    {
        var color, d, h, row

        d = this.square(u,v,0.275,0.09)
        if (d > 0)
        {
            return null
        }
        if (d > -0.014)
        {
            return [this.GLASS,0.13,0,0.4]
        }
        row = Math.abs((v + 0.3675) % 0.105 - 0.0525)
        if (row > 0.04)
        {
            return [this.BLACK,0.09]
        }
        ;[color,h] = this.plants(u,v,0.05,5)
        return [color,0.1 + h,0.3]
    }

    kometlooks["farm5"] = function (u, v, r)
    {
        var color, h

        if (r > 0.31)
        {
            return null
        }
        if (r > 0.285)
        {
            return this.dish(r / 0.31,0.17,0,0.08,2)
        }
        ;[color,h] = this.plants(u,v,0.075,8)
        return [color,0.13 + 0.12 * Math.sqrt(1 - (r / 0.285) ** 2) + h * 0.25,0.25,0.9]
    }

    kometlooks["farm6"] = function (u, v)
    {
        var age, cos, d, far, n, q, sin, size, tint, turn, vein, x, y

        d = this.square(u,v,0.275,0.09)
        if (d > 0)
        {
            return null
        }
        if (d > -0.014)
        {
            return [this.GLASS,0.13,0,0.4]
        }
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
        var along, at, dark, dx, dy, off, rise, s, slope, spot, t, z, _196_37_, _196_51_

        z = dish[1]
        if (r < this.LAMP)
        {
            s = this.LAMP - 0.013
            spot = (r > s ? [this.GLASS,high,0,0.4] : this.ember(r * r / (s * s),high))
            return [spot[0],high,(((_196_37_=spot[2]) != null ? _196_37_ : 0)),(((_196_51_=spot[3]) != null ? _196_51_ : 0)),1,z]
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRsb29rcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcva29tZXRsb29rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sYUFBQTs7O0FBRUwsY0FBRDs7Ozs7SUFFSSxZQUFDLFNBQVEsUUFBUSxNQUFNLElBQUksS0FBSyxLQUFLLEVBQUUsS0FBSyxJQUFJLE1BQU0sR0FBRyxLQUFLLElBQUksS0FBSyxPQUFPLE1BQU0sSUFBSSxPQUFPO0lBRS9GLFlBQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsWUFBQyxXQUFRLEdBQUcsR0FBRztJQUNmLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFNBQVEsSUFBSSxHQUFHO0lBQ2hCLFlBQUMsVUFBUSxHQUFHLElBQUk7SUFDaEIsWUFBQyxVQUFRLElBQUksSUFBSTtJQUVqQixZQUFDLFFBQU87SUFDUixZQUFDLFNBQU87SUFDUixZQUFDLFVBQU87SUFDUixZQUFDLFVBQU87SUFDUixZQUFDLFNBQU87SUFDUixZQUFDLFNBQU87SUFDUixZQUFDLFNBQU87SUFFUixZQUFDLFVBQU87SUFDUixZQUFDLFNBQU87SUFDUixZQUFDLFVBQU87SUFFUixZQUFDLFlBQ0ksS0FBSyxNQUFVLEtBQUsseUJBQ3BCLEtBQUssUUFBVSxLQUFLLHdCQUNwQixLQUFLLFFBQVUsS0FBSyx1QkFDcEIsS0FBSyxPQUFVLEtBQUssbUJBQ3BCLEtBQUssT0FBVSxLQUFLLHdCQUNwQixLQUFLLFVBQVUsS0FBSztJQUt6QixZQUFDLG1CQUFNLEdBQUUsR0FBRTs7OztRQUVQLGNBQVUsRUFBRSxFQUFFLElBQUUsSUFBRTtlQUNsQixJQUFFLEtBQUssS0FBSyxJQUFFLElBQUU7OztJQUVwQixZQUFDLHFCQUFRLEdBQUUsR0FBRSxHQUFFOztlQUFLLE9BQU8sSUFBSSxFQUFFLEVBQUUsRUFBRSxFQUFFOzs7SUFFdkMsWUFBQyxtQkFBTSxPQUFNOztlQUFRLE1BQU0sY0FBSzs7bUJBQU0sTUFBSSxJQUFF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
