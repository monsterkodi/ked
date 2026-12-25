var _k_ = {clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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
        var _75_50_

        return ((_75_50_=this.eye(u,v,this.TUBE - 0.016,0.016,0.13)) != null ? _75_50_ : this.body(u,v))
    }

    kometlooks["hub"] = function (look, u, v, r, a)
    {
        var _79_51_

        return ((_79_51_=this[`hub${look}`](u,v,r,a)) != null ? _79_51_ : this.body(u,v))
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

    kometlooks["feet"] = function (count, turn, reach, h)
    {
        return (function() { var r = []; for (var i = 0; i < count; i++){ r.push(i); } return r; }).apply(this).map(function (i)
        {
            var a

            a = turn + i * Math.PI * 2 / count
            return [reach * Math.cos(a),reach * Math.sin(a),h]
        })
    }

    kometlooks["mast"] = function (u, v, dish, feet, tip)
    {
        var along, at, dark, dx, dy, foot, fx, fy, fz, h, off, rim, rise, s, size, slope, spot, t, x, y, z, _101_30_, _101_44_

        if (!dish)
        {
            return null
        }
        ;[x,y,s,rim,h] = tip
        z = dish[1]
        spot = this.eye(u - x,v - y,s,rim,h)
        if (spot)
        {
            return [spot[0],h,(((_101_30_=spot[2]) != null ? _101_30_ : 0)),(((_101_44_=spot[3]) != null ? _101_44_ : 0)),1,z]
        }
        slope = this.SUN.drop * this.SUN.grid
        t = (h - z) / slope
        dark = this.square(u - 0.61 * t - x,v - 0.79 * t - y,s + rim,(s + rim) * 0.42) < 0
        var list = _k_.list(feet)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            foot = list[_a_]
            ;[fx,fy,fz] = foot
            dx = x - fx
            dy = y - fy
            size = Math.hypot(dx,dy)
            rise = (h - 0.01 - fz) / size
            dx = dx / size
            dy = dy / size
            at = (u - fx) * dx + (v - fy) * dy
            off = (u - fx) * dy - (v - fy) * dx
            if ((0 < at && at < size) && Math.abs(off) < this.BEAM)
            {
                return [this.SNOW,fz + rise * at,0,0,1,z]
            }
            along = 0.61 * dx + 0.79 * dy
            t = (fz + rise * at - z) / (slope + rise * along)
            at -= t * along
            off -= t * (0.61 * dy - 0.79 * dx)
            if (t > 0 && (0 < at && at < size) && Math.abs(off) < this.BEAM)
            {
                dark = true
            }
        }
        return (dark ? [[3,3,3],z] : dish)
    }

    kometlooks["hub1"] = function (u, v, r)
    {
        return this.mast(u,v,this.dish(r / 0.325,0.2,0.1,0.06),this.feet(3,-Math.PI / 2,0.31,0.2),[0,0,0.042,0.012,0.25])
    }

    kometlooks["hub2"] = function (u, v)
    {
        var q

        q = (u ** 4 + v ** 4) ** 0.25
        return this.mast(u,v,this.dish(q / 0.315,0.2,0.1,0.06),this.feet(4,Math.PI / 4,0.35,0.2),[0,0,0.05,0.014,0.25])
    }

    kometlooks["hub3"] = function (u, v, r)
    {
        var _138_35_

        return ((_138_35_=this.eye(u,v,0.075,0.014,0.06)) != null ? _138_35_ : this.dish(r / 0.33,0.21,0.16,0.07))
    }

    kometlooks["hub4"] = function (u, v)
    {
        var feet, p, s, spot

        p = (u - v) * 0.7071
        s = (u + v) * 0.7071
        spot = this.dish(Math.hypot(p / 0.26,s / 0.33),0.2,0.11,0.06)
        if (!spot)
        {
            return null
        }
        spot = [spot[0],spot[1] - 0.16 * p]
        feet = [[-0.2,-0.2,0.2],[0.2,0.2,0.2],[-0.17,0.17,0.238]]
        return this.mast(u,v,spot,feet,[0.085,-0.085,0.036,0.011,0.27])
    }

    kometlooks["hub5"] = function (u, v, r, a)
    {
        var seam, spot

        spot = this.dish(r / 0.44,0.17,0.1,0.04)
        if (!spot)
        {
            return null
        }
        seam = Math.abs(Math.sin(a * 4)) * r < 0.012 || Math.abs(r - 0.24) < 0.003
        if (seam && (0.09 < r && r < 0.42))
        {
            spot = [[120,122,128],spot[1]]
        }
        return this.mast(u,v,spot,this.feet(4,Math.PI / 4,0.42,0.17),[0,0,0.045,0.013,0.24])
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRsb29rcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcva29tZXRsb29rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sYUFBQTs7O0FBRUwsY0FBRDs7Ozs7SUFFSSxZQUFDLFNBQVEsUUFBUSxNQUFNLElBQUksS0FBSyxLQUFLLEVBQUUsS0FBSyxJQUFJLE1BQU0sR0FBRyxLQUFLLElBQUksS0FBSyxPQUFPLE1BQU0sSUFBSSxPQUFPO0lBRS9GLFlBQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsWUFBQyxXQUFRLEdBQUcsR0FBRztJQUNmLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFNBQVEsSUFBSSxHQUFHO0lBQ2hCLFlBQUMsVUFBUSxHQUFHLElBQUk7SUFDaEIsWUFBQyxVQUFRLElBQUksSUFBSTtJQUVqQixZQUFDLFFBQU87SUFDUixZQUFDLFNBQU87SUFDUixZQUFDLFVBQU87SUFDUixZQUFDLFVBQU87SUFDUixZQUFDLFNBQU87SUFFUixZQUFDLFlBQ0ksS0FBSyxVQUFVLEtBQUssNkJBQ3BCLEtBQUssU0FBVSxLQUFLLDhCQUNwQixLQUFLLE9BQVUsS0FBSyw0QkFDcEIsS0FBSyxRQUFVLEtBQUssc0JBQ3BCLEtBQUssT0FBVSxLQUFLLHdCQUNwQixLQUFLLE9BQVUsS0FBSztJQUt6QixZQUFDLG1CQUFNLEdBQUUsR0FBRTs7OztRQUVQLGNBQVUsRUFBRSxFQUFFLElBQUUsSUFBRTtlQUNsQixJQUFFLEtBQUssS0FBSyxJQUFFLElBQUU7OztJQUVwQixZQUFDLHFCQUFRLEdBQUUsR0FBRSxHQUFFOztlQUFLLE9BQU8sSUFBSSxFQUFFLEVBQUUsRUFBRSxFQUFFOzs7SUFFdkMsWUFBQyxtQkFBTSxPQUFNOztlQUFRLE1BQU0sY0FBSzs7bUJBQU0sTUFBSSxJQUFFLE1BQUk7Ozs7SUFFaEQsWUFBQyxrQkFBSyxHQUFFLEdBQUUsR0FBRSxLQUFJOzs7O1FBRVosSUFBSSxLQUFDLE9BQU8sRUFBRSxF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
