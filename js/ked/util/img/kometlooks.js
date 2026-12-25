var _k_ = {clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var kometlooks

import sprite from "./sprite.js"


kometlooks = (function ()
{
    function kometlooks ()
    {}

    kometlooks["SUN"] = {ambient:0.012,sun:1.58,dark:1,hard:200,steps:20,drop:0.0135,flare:0.3}
    kometlooks["SNOW"] = [236,238,242]
    kometlooks["BLACK"] = [10,11,14]
    kometlooks["GLASS"] = [22,24,30]
    kometlooks["RED"] = [255,38,22]
    kometlooks["BLUE"] = [40,120,255]
    kometlooks["GOLD"] = [255,196,60]
    kometlooks["HAB"] = 0.375
    kometlooks["TUBE"] = 0.15
    kometlooks["LOOKS"] = [{name:'core',text:'thin, coloured core'},{name:'inlay',text:'light in a black slot'},{name:'glass',text:'dark glass, no casing'},{name:'beads',text:'a row of small eyes'},{name:'twin',text:'power twin, water wide'}]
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

    kometlooks["power"] = function (d, t, look)
    {
        return this[`line${look}`](d,t,this.RED,0.06,true)
    }

    kometlooks["water"] = function (d, t, look)
    {
        return this[`line${look}`](d,t,this.BLUE,0.09,false)
    }

    kometlooks["line1"] = function (d, t, color, h)
    {
        if (d > 0.055)
        {
            return null
        }
        if (t < 0.035)
        {
            return [this.SNOW,this.soft(d - 0.055,h + 0.015,0.04)]
        }
        if (d < 0.018)
        {
            return [color,h,1]
        }
        if (d < 0.04)
        {
            return [this.SNOW,this.soft(d - 0.04,h,0.02)]
        }
        return null
    }

    kometlooks["line2"] = function (d, t, color, h)
    {
        if (d > 0.07)
        {
            return null
        }
        if (t < 0.007)
        {
            return [this.BLACK,h - 0.03]
        }
        if (d > 0.038)
        {
            return [this.SNOW,this.soft(d - 0.07,h,0.025)]
        }
        return [this.glow(color,Math.exp(-(d * d) / 0.0004)),h - 0.01,1]
    }

    kometlooks["line3"] = function (d, t, color, h)
    {
        if (d > 0.064)
        {
            return null
        }
        if (t < 0.035)
        {
            return [this.SNOW,this.soft(d - 0.064,h + 0.015,0.04)]
        }
        if (d > 0.05)
        {
            return null
        }
        return [this.glow(color,Math.exp(-(d * d) / 0.0007)),this.soft(d - 0.05,h,0.05),1]
    }

    kometlooks["line4"] = function (d, t, color, h)
    {
        var a

        if (d > 0.07)
        {
            return null
        }
        if (t < 0.007)
        {
            return [this.BLACK,h - 0.03]
        }
        a = t % 0.125 - 0.0625
        if (this.square(a,d,0.04,0.016) < 0)
        {
            if (this.square(a,d,0.03,0.012) > 0)
            {
                return [this.GLASS,h - 0.01,0,0.4]
            }
            return [this.glow(color,Math.exp(-(a * a + d * d) / 0.0007)),h - 0.01,1]
        }
        return [this.SNOW,this.soft(d - 0.07,h,0.03)]
    }

    kometlooks["line5"] = function (d, t, color, h, twin)
    {
        if (d > 0.07)
        {
            return null
        }
        if (t < 0.007)
        {
            return [this.BLACK,h - 0.03]
        }
        if (((twin ? Math.abs(d - 0.028) < 0.011 : d < 0.028)))
        {
            return [color,h - 0.01,1]
        }
        return [this.SNOW,this.soft(d - 0.07,h,0.025)]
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

    kometlooks["hab"] = function (look, u, v)
    {
        var d, _106_41_

        d = this.square(u,v,this.HAB,this.HAB * 0.37)
        if (d > 0)
        {
            return null
        }
        return ((_106_41_=this.eye(u,v,this.TUBE - 0.016,0.016,0.13)) != null ? _106_41_ : [this.SNOW,this.soft(d,0.15,0.06)])
    }

    return kometlooks
})()

export default kometlooks;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRsb29rcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcva29tZXRsb29rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sYUFBQTs7O0FBRUwsY0FBRDs7Ozs7SUFFSSxZQUFDLFNBQVEsUUFBUSxNQUFNLElBQUksS0FBSyxLQUFLLEVBQUUsS0FBSyxJQUFJLE1BQU0sR0FBRyxLQUFLLE9BQU8sTUFBTTtJQUUzRSxZQUFDLFVBQVEsSUFBSSxJQUFJO0lBQ2pCLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFdBQVEsR0FBRyxHQUFHO0lBQ2YsWUFBQyxTQUFRLElBQUksR0FBRztJQUNoQixZQUFDLFVBQVEsR0FBRyxJQUFJO0lBQ2hCLFlBQUMsVUFBUSxJQUFJLElBQUk7SUFFakIsWUFBQyxRQUFPO0lBQ1IsWUFBQyxTQUFPO0lBRVIsWUFBQyxZQUNJLEtBQUssT0FBUSxLQUFLLHdCQUNsQixLQUFLLFFBQVEsS0FBSywwQkFDbEIsS0FBSyxRQUFRLEtBQUssMEJBQ2xCLEtBQUssUUFBUSxLQUFLLHdCQUNsQixLQUFLLE9BQVEsS0FBSztJQUt2QixZQUFDLG1CQUFNLEdBQUUsR0FBRTs7OztRQUVQLGNBQVUsRUFBRSxFQUFFLElBQUUsSUFBRTtlQUNsQixJQUFFLEtBQUssS0FBSyxJQUFFLElBQUU7OztJQUVwQixZQUFDLHFCQUFRLEdBQUUsR0FBRSxHQUFFOztlQUFLLE9BQU8sSUFBSSxFQUFFLEVBQUUsRUFBRSxFQUFFOzs7SUFFdkMsWUFBQyxtQkFBTSxPQUFNOztlQUFRLE1BQU0sY0FBSzs7bUJBQU0sTUFBSSxJQUFFLE1BQUk7Ozs7SUFFaEQsWUFBQyxrQkFBSyxHQUFFLEdBQUUsR0FBRSxLQUFJOzs7O1FBRVosSUFBSSxLQUFDLE9BQU8sRUFBRSxFQUFFLElBQUUsS0FBSyxJQUFFLE9BQUs7WUFDSyxJQUFJOzttQkFBckM7O1lBQ2lDLEtBQUMsT0FBTyxFQUFFLEVBQUUsRUFBRSxJQUFFLFFBQVE7O29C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
