var _k_ = {clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var kometlooks

import sprite from "./sprite.js"


kometlooks = (function ()
{
    function kometlooks ()
    {}

    kometlooks["SUN"] = {ambient:0.012,sun:1.58,dark:1,hard:200,steps:60,grid:240,drop:0.0045,flare:0.3,smooth:true}
    kometlooks["SNOW"] = [236,238,242]
    kometlooks["SEAM"] = [120,122,128]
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
    kometlooks["LOOKS"] = [{name:'wide',text:'as before, round light',dish:0.44,deep:0.1,seams:true},{name:'larger',text:'fills the square',dish:0.49,deep:0.11,seams:true},{name:'smaller',text:'as wide as the body',dish:0.38,deep:0.09,seams:true},{name:'plain',text:'no crosshair, no circle',dish:0.44,deep:0.1,seams:false},{name:'deeper',text:'steep bowl',dish:0.44,deep:0.16,seams:true}]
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
        var _78_50_

        return ((_78_50_=this.eye(u,v,this.TUBE - 0.016,0.016,0.13)) != null ? _78_50_ : this.body(u,v))
    }

    kometlooks["hub"] = function (look, u, v, r)
    {
        var deep, dish, line, seams, spot

        ;({dish, deep, seams} = this.LOOKS[look - 1])
        if (r > dish)
        {
            return this.body(u,v)
        }
        spot = this.dish(r / dish,0.17,deep,0.04)
        line = _k_.min(Math.abs(u),Math.abs(v)) < 0.003 || Math.abs(r - dish * 0.55) < 0.003
        if (seams && line && (0.09 < r && r < dish - 0.02))
        {
            spot = [this.SEAM,spot[1]]
        }
        return this.mast(u,v,r,spot,dish - 0.02,0.17,0.24)
    }

    kometlooks["dish"] = function (q, rim, deep, lip)
    {
        var edge

        edge = (q - 1 + lip / 2) / (lip / 2)
        if (q > 1 - lip)
        {
            return [this.SNOW,rim - 0.006 * edge * edge]
        }
        return [this.SNOW,rim - 0.006 - deep * (1 - (q / (1 - lip)) ** 2)]
    }

    kometlooks["mast"] = function (u, v, r, dish, reach, low, high)
    {
        var along, at, dark, dx, dy, off, rise, s, slope, spot, t, z, _105_37_, _105_51_

        z = dish[1]
        if (r < this.LAMP)
        {
            s = this.LAMP - 0.013
            spot = (r > s ? [this.GLASS,high,0,0.4] : this.ember(r * r / (s * s),high))
            return [spot[0],high,(((_105_37_=spot[2]) != null ? _105_37_ : 0)),(((_105_51_=spot[3]) != null ? _105_51_ : 0)),1,z]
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRsb29rcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcva29tZXRsb29rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sYUFBQTs7O0FBRUwsY0FBRDs7Ozs7SUFFSSxZQUFDLFNBQVEsUUFBUSxNQUFNLElBQUksS0FBSyxLQUFLLEVBQUUsS0FBSyxJQUFJLE1BQU0sR0FBRyxLQUFLLElBQUksS0FBSyxPQUFPLE1BQU0sSUFBSSxPQUFPO0lBRS9GLFlBQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsWUFBQyxVQUFRLElBQUksSUFBSTtJQUNqQixZQUFDLFdBQVEsR0FBRyxHQUFHO0lBQ2YsWUFBQyxXQUFRLEdBQUcsR0FBRztJQUNmLFlBQUMsU0FBUSxJQUFJLEdBQUc7SUFDaEIsWUFBQyxVQUFRLEdBQUcsSUFBSTtJQUNoQixZQUFDLFVBQVEsSUFBSSxJQUFJO0lBRWpCLFlBQUMsUUFBTztJQUNSLFlBQUMsU0FBTztJQUNSLFlBQUMsVUFBTztJQUNSLFlBQUMsVUFBTztJQUNSLFlBQUMsU0FBTztJQUNSLFlBQUMsU0FBTztJQUVSLFlBQUMsWUFDSSxLQUFLLE9BQVUsS0FBSyx5QkFBeUIsS0FBSyxLQUFLLEtBQUssSUFBSyxNQUFNLE9BQ3ZFLEtBQUssU0FBVSxLQUFLLG1CQUF5QixLQUFLLEtBQUssS0FBSyxLQUFLLE1BQU0sT0FDdkUsS0FBSyxVQUFVLEtBQUssc0JBQXlCLEtBQUssS0FBSyxLQUFLLEtBQUssTUFBTSxPQUN2RSxLQUFLLFFBQVUsS0FBSywwQkFBMEIsS0FBSyxLQUFLLEtBQUssSUFBSyxNQUFNLFFBQ3hFLEtBQUssU0FBVSxLQUFLLGFBQXlCLEtBQUssS0FBSyxLQUFLLEtBQUssTUFBTTtJQUs1RSxZQUFDLG1CQUFNLEdBQUUsR0FBRTs7OztRQUVQLGNBQVUsRUFBRSxFQUFFLElBQUUsSUFBRTtlQUNsQixJQUFFLEtBQUssS0FBSyxJQUFFLElBQUU7OztJQUVwQixZQUFDLHFCQUFRLEdBQUUsR0FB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
