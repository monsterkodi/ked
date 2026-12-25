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
    kometlooks["LOOKS"] = [{name:'classic',text:'round dish on three legs'},{name:'square',text:'rounded square, four legs'},{name:'bowl',text:'deep, eye at the bottom'},{name:'aimed',text:'tilted, listening'},{name:'wide',text:'bigger than the hub'},{name:'lens',text:'black glass, white rim'}]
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

    kometlooks["eye"] = function (u, v, s, rim, h)
    {
        var d, fall, q

        d = this.square(u,v,s + rim,(s + rim) * 0.42)
        if (d > 0)
        {
            return null
        }
        if (this.square(u,v,s,s * 0.42) > 0)
        {
            return [this.GLASS,h,0,0.4]
        }
        q = (u * u + v * v) / (s * s)
        if (q < 0.035)
        {
            return [[255,226,150],h,1]
        }
        fall = Math.exp(-q * 2.4)
        return [[20 + 235 * fall,4 + 52 * fall * fall,4 + 20 * fall * fall],h,1]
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
        var _74_50_

        return ((_74_50_=this.eye(u,v,this.TUBE - 0.016,0.016,0.13)) != null ? _74_50_ : this.body(u,v))
    }

    kometlooks["hub"] = function (look, u, v, r, a)
    {
        var _78_51_

        return ((_78_51_=this[`hub${look}`](u,v,r,a)) != null ? _78_51_ : this.body(u,v))
    }

    kometlooks["dish"] = function (q, rim, deep, lip)
    {
        var edge

        if (q > 1)
        {
            return null
        }
        edge = (q - 1 + lip / 2) / (lip / 2)
        if (q > 1 - lip)
        {
            return [this.SNOW,rim - 0.006 * edge * edge]
        }
        return [this.SNOW,rim - 0.006 - deep * (1 - (q / (1 - lip)) ** 2)]
    }

    kometlooks["legs"] = function (u, v, count, turn, reach, low, high)
    {
        var a, i, r, x, y

        r = Math.hypot(u,v)
        if (r > reach)
        {
            return null
        }
        for (i = 0; i < count; i++)
        {
            a = turn + i * Math.PI * 2 / count
            x = Math.cos(a)
            y = Math.sin(a)
            if (u * x + v * y < 0)
            {
                continue
            }
            if (Math.abs(u * y - v * x) < 0.009)
            {
                return [this.SNOW,high + (low - high) * r / reach]
            }
        }
        return null
    }

    kometlooks["hub1"] = function (u, v, r)
    {
        var _101_35_, _101_75_

        return ((_101_35_=this.eye(u,v,0.042,0.012,0.25)) != null ? _101_35_ : ((_101_75_=this.legs(u,v,3,-Math.PI / 2,0.31,0.2,0.24)) != null ? _101_75_ : this.dish(r / 0.325,0.2,0.1,0.06)))
    }

    kometlooks["hub2"] = function (u, v)
    {
        var q, _106_34_, _106_73_

        q = (u ** 4 + v ** 4) ** 0.25
        return ((_106_34_=this.eye(u,v,0.05,0.014,0.25)) != null ? _106_34_ : ((_106_73_=this.legs(u,v,4,Math.PI / 4,0.35,0.2,0.24)) != null ? _106_73_ : this.dish(q / 0.315,0.2,0.1,0.06)))
    }

    kometlooks["hub3"] = function (u, v, r)
    {
        var _110_35_

        return ((_110_35_=this.eye(u,v,0.075,0.014,0.06)) != null ? _110_35_ : this.dish(r / 0.33,0.21,0.16,0.07))
    }

    kometlooks["hub4"] = function (u, v)
    {
        var bx, by, p, s, spot, x, y

        p = (u - v) * 0.7071
        s = (u + v) * 0.7071
        x = 0.085
        y = -0.085
        spot = this.eye(u - x,v - y,0.036,0.011,0.27)
        if (spot)
        {
            return spot
        }
        var list = [[-0.2,-0.2],[0.2,0.2],[-0.17,0.17]]
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            bx = list[_a_][0]
            by = list[_a_][1]
            if (sprite.bar(u,v,[bx,by,x,y],0.009) < 0)
            {
                return [this.SNOW,0.24]
            }
        }
        spot = this.dish(Math.hypot(p / 0.26,s / 0.33),0.2,0.11,0.06)
        if (!spot)
        {
            return null
        }
        return [spot[0],spot[1] - 0.16 * p]
    }

    kometlooks["hub5"] = function (u, v, r, a)
    {
        var seam, spot, _130_42_

        spot = ((_130_42_=this.eye(u,v,0.045,0.013,0.24)) != null ? _130_42_ : this.legs(u,v,4,Math.PI / 4,0.42,0.17,0.23))
        if (spot)
        {
            return spot
        }
        spot = this.dish(r / 0.44,0.17,0.1,0.04)
        if (!spot)
        {
            return null
        }
        seam = Math.abs(Math.sin(a * 4)) * r < 0.012 || Math.abs(r - 0.24) < 0.003
        return (seam && (0.09 < r && r < 0.42) ? [[120,122,128],spot[1]] : spot)
    }

    kometlooks["hub6"] = function (u, v, r)
    {
        var fall

        if (r > 0.33)
        {
            return null
        }
        if (r > 0.298)
        {
            return this.dish(r / 0.33,0.2,0,0.1)
        }
        if (r < 0.022)
        {
            return [[255,226,150],0.12,1]
        }
        if ((0.13 < r && r < 0.138))
        {
            return [this.SNOW,0.13]
        }
        fall = Math.exp(-r * r * 110)
        if (r < 0.13)
        {
            return [[20 + 235 * fall,4 + 52 * fall * fall,4 + 20 * fall * fall],0.12,1]
        }
        return [this.GLASS,0.1 + 0.6 * r * r,0,0.6]
    }

    return kometlooks
})()

export default kometlooks;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRsb29rcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcva29tZXRsb29rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sYUFBQTs7O0FBRUwsY0FBRDs7Ozs7SUFFSSxZQUFDLFNBQVEsUUFBUSxNQUFNLElBQUksS0FBSyxLQUFLLEVBQUUsS0FBSyxJQUFJLE1BQU0sR0FBRyxLQUFLLElBQUksS0FBSyxPQUFPLE1BQU0sSUFBSSxPQUFPO0lBRS9GLFlBQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsWUFBQyxXQUFRLEdBQUcsR0FBRztJQUNmLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFNBQVEsSUFBSSxHQUFHO0lBQ2hCLFlBQUMsVUFBUSxHQUFHLElBQUk7SUFDaEIsWUFBQyxVQUFRLElBQUksSUFBSTtJQUVqQixZQUFDLFFBQU87SUFDUixZQUFDLFNBQU87SUFDUixZQUFDLFVBQU87SUFDUixZQUFDLFVBQU87SUFFUixZQUFDLFlBQ0ksS0FBSyxVQUFVLEtBQUssNkJBQ3BCLEtBQUssU0FBVSxLQUFLLDhCQUNwQixLQUFLLE9BQVUsS0FBSyw0QkFDcEIsS0FBSyxRQUFVLEtBQUssc0JBQ3BCLEtBQUssT0FBVSxLQUFLLHdCQUNwQixLQUFLLE9BQVUsS0FBSztJQUt6QixZQUFDLG1CQUFNLEdBQUUsR0FBRTs7OztRQUVQLGNBQVUsRUFBRSxFQUFFLElBQUUsSUFBRTtlQUNsQixJQUFFLEtBQUssS0FBSyxJQUFFLElBQUU7OztJQUVwQixZQUFDLHFCQUFRLEdBQUUsR0FBRSxHQUFFOztlQUFLLE9BQU8sSUFBSSxFQUFFLEVBQUUsRUFBRSxFQUFFOzs7SUFFdkMsWUFBQyxtQkFBTSxPQUFNOztlQUFRLE1BQU0sY0FBSzs7bUJBQU0sTUFBSSxJQUFFLE1BQUk7Ozs7SUFFaEQsWUFBQyxrQkFBSyxHQUFFLEdBQUUsR0FBRSxLQUFJOzs7O1FBRVosSUFBSSxLQUFDLE9BQU8sRUFBRSxFQUFFLElBQUUsS0FBSyxJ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
