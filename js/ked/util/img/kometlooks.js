var _k_ = {clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var kometlooks

import sprite from "./sprite.js"


kometlooks = (function ()
{
    function kometlooks ()
    {}

    kometlooks["SUN"] = {ambient:0.012,sun:1.58,dark:1,hard:200,steps:20,grid:80,drop:0.0135,flare:0.3}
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

    kometlooks["hab"] = function (u, v)
    {
        var d, _64_41_

        d = this.square(u,v,this.HAB,this.HAB * 0.37)
        if (d > 0)
        {
            return null
        }
        return ((_64_41_=this.eye(u,v,this.TUBE - 0.016,0.016,0.13)) != null ? _64_41_ : [this.SNOW,this.soft(d,0.15,0.06)])
    }

    return kometlooks
})()

export default kometlooks;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRsb29rcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcva29tZXRsb29rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sYUFBQTs7O0FBRUwsY0FBRDs7Ozs7SUFFSSxZQUFDLFNBQVEsUUFBUSxNQUFNLElBQUksS0FBSyxLQUFLLEVBQUUsS0FBSyxJQUFJLE1BQU0sR0FBRyxLQUFLLEdBQUcsS0FBSyxPQUFPLE1BQU07SUFFbkYsWUFBQyxVQUFRLElBQUksSUFBSTtJQUNqQixZQUFDLFdBQVEsR0FBRyxHQUFHO0lBQ2YsWUFBQyxXQUFRLEdBQUcsR0FBRztJQUNmLFlBQUMsU0FBUSxJQUFJLEdBQUc7SUFDaEIsWUFBQyxVQUFRLEdBQUcsSUFBSTtJQUNoQixZQUFDLFVBQVEsSUFBSSxJQUFJO0lBRWpCLFlBQUMsUUFBTztJQUNSLFlBQUMsU0FBTztJQUNSLFlBQUMsVUFBTztJQUNSLFlBQUMsVUFBTztJQUlSLFlBQUMsbUJBQU0sR0FBRSxHQUFFOzs7O1FBRVAsY0FBVSxFQUFFLEVBQUUsSUFBRSxJQUFFO2VBQ2xCLElBQUUsS0FBSyxLQUFLLElBQUUsSUFBRTs7O0lBRXBCLFlBQUMscUJBQVEsR0FBRSxHQUFFLEdBQUU7O2VBQUssT0FBTyxJQUFJLEVBQUUsRUFBRSxFQUFFLEVBQUU7OztJQUV2QyxZQUFDLG1CQUFNLE9BQU07O2VBQVEsTUFBTSxjQUFLOzttQkFBTSxNQUFJLElBQUUsTUFBSTs7OztJQUVoRCxZQUFDLGtCQUFLLEdBQUUsR0FBRSxHQUFFLEtBQUk7Ozs7UUFFWixJQUFJLEtBQUMsT0FBTyxFQUFFLEVBQUUsSUFBRSxLQUFLLElBQUUsT0FBSztZQUNLLElBQUk7O21CQUFyQzs7WUFDaUMsS0FBQyxPQUFPLEVBQUUsRUFBRSxFQUFFLElBQUUsUUFBUTs7b0JBQXhELEtBQUMsTUFBTSxFQUFFLEVBQUU7O1FBRWQsS0FBSyxJQUFFLElBQUUsSUFBRSxNQUFJLElBQUU7WUFDa0IsSUFBSTs7cUJBQW5DLElBQUksSUFBSSxLQUFLLEVBQUU7O1FBQ25CLE9BQU8sS0FBSyxLQUFLLElBQUU7aUJBQ2pCLEtBQUcsTUFBSSxLQUFLLElBQUUsS0FBRyxPQUFLLEtBQUssSUFBRSxLQUFHLE9BQUssTUFBTSxFQUFFOzs7SUFJbkQsWUFBQyxvQkFBTyxHQUFFOztlQUFLLEtBQUMsS0FBSyxFQUFFLEVBQUUsS0FBQyxJQUFLLEtBQUMsTUFBTTs7O0lBQ3RDLFlBQUMsb0JBQU8sR0FBRTs7ZUFBSyxLQUFDLEtBQUssRUFBRSxFQUFFLEtBQUMsS0FBSyxLQUFDLE1BQU07OztJQUV0QyxZQUFDLG1CQUFNLEdBQUUsR0FBRSxPQUFNLEdBQUU7O1lBRU0sSUFBSTs7bUJBQXZCOztZQUNtQixJQUFJOztvQkFBdEIsS0FBQyxNQUFNLElBQUU7O2dCQUNYLEtBQUMsS0FBSyxNQUFNLEtBQUssTUFBTSxJQUFFLE1BQUksSUFBRSxJQUFFLFFBQVEsS0FBQyxLQUFLLElBQUUsRUFBRSxFQUFFLEdBQUc7OztJQUU3RCxZQUFDLG1CQUFNLEdBQUU7O1lBRWdCLElBQUksS0FBQzs7bUJBQXhCOztZQUNtQixJQUFJOztvQkFBdEIsS0FBQyxNQUFNOztnQkFDVCxLQUFDLEtBQUssS0FBQyxLQUFLLElBQUUsS0FBQyxLQUFLLEtBQUs7OztJQUk5QixZQUFDLGtCQUFLLEdBQUU7Ozs7UUFFSixJQUFJLEtBQUMsT0FBTyxFQUFFLEVBQUUsS0FBQyxJQUFJLEtBQUMsTUFBSTtZQUNoQixJQUFJOzttQkFBWjs7eUJBQ0YsS0FBQyxJQUFJLEVBQUUsRUFBRSxLQUFDLE9BQUssTUFBTSxNQUFNLDRCQUFTLEtBQUMsS0FBSyxLQUFDLEtBQUssRUFBRSxLQUFLOzs7V0E3RDlEOzs7ZUErRE0ifQ==
