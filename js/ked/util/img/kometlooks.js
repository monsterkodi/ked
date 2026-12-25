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
    kometlooks["POWER"] = 0.05
    kometlooks["LOOKS"] = [{name:'14%',text:'black line',water:0.07,joint:'gap'},{name:'14%',text:'bright ring',water:0.07,joint:'ring'},{name:'14%',text:'coloured sleeve',water:0.07,joint:'sleeve'},{name:'18%',text:'black line',water:0.09,joint:'gap'},{name:'18%',text:'bright ring',water:0.09,joint:'ring'},{name:'18%',text:'coloured sleeve',water:0.09,joint:'sleeve'}]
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
        return this.pipe(d,t,this.RED,this.POWER,0.06,this.LOOKS[look - 1].joint)
    }

    kometlooks["water"] = function (d, t, look)
    {
        return this.pipe(d,t,this.BLUE,this.LOOKS[look - 1].water,0.09,this.LOOKS[look - 1].joint)
    }

    kometlooks["pipe"] = function (d, t, color, r, h, joint)
    {
        if (t < 0.045 && this[joint](d,t,color,r,h))
        {
            return this[joint](d,t,color,r,h)
        }
        if (d > r)
        {
            return null
        }
        return [this.glow(color,Math.exp(-(d * d) / (r * r * 0.28))),this.soft(d - r,h,r),1]
    }

    kometlooks["gap"] = function (d, t, color, r, h)
    {
        if (t > 0.008 || d > r)
        {
            return null
        }
        return [this.BLACK,h - 0.04]
    }

    kometlooks["ring"] = function (d, t, color, r, h)
    {
        if (t > 0.022 || d > r)
        {
            return null
        }
        return [color.map(function (c)
        {
            return c + (255 - c) * 0.25
        }),this.soft(d - r,h,r),1]
    }

    kometlooks["sleeve"] = function (d, t, color, r, h)
    {
        if (d > r + 0.012)
        {
            return null
        }
        return [color,this.soft(d - r - 0.012,h + 0.004,0.03)]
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
        var d, _87_41_

        d = this.square(u,v,this.HAB,this.HAB * 0.37)
        if (d > 0)
        {
            return null
        }
        return ((_87_41_=this.eye(u,v,this.TUBE - 0.016,0.016,0.13)) != null ? _87_41_ : [this.SNOW,this.soft(d,0.15,0.06)])
    }

    return kometlooks
})()

export default kometlooks;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRsb29rcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcva29tZXRsb29rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sYUFBQTs7O0FBRUwsY0FBRDs7Ozs7SUFFSSxZQUFDLFNBQVEsUUFBUSxNQUFNLElBQUksS0FBSyxLQUFLLEVBQUUsS0FBSyxJQUFJLE1BQU0sR0FBRyxLQUFLLE9BQU8sTUFBTTtJQUUzRSxZQUFDLFVBQVEsSUFBSSxJQUFJO0lBQ2pCLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFdBQVEsR0FBRyxHQUFHO0lBQ2YsWUFBQyxTQUFRLElBQUksR0FBRztJQUNoQixZQUFDLFVBQVEsR0FBRyxJQUFJO0lBQ2hCLFlBQUMsVUFBUSxJQUFJLElBQUk7SUFFakIsWUFBQyxRQUFPO0lBQ1IsWUFBQyxTQUFPO0lBQ1IsWUFBQyxVQUFPO0lBRVIsWUFBQyxZQUNJLEtBQUssTUFBTSxLQUFLLGFBQWtCLE1BQU0sS0FBSyxNQUFNLFFBQ25ELEtBQUssTUFBTSxLQUFLLGNBQWtCLE1BQU0sS0FBSyxNQUFNLFNBQ25ELEtBQUssTUFBTSxLQUFLLGtCQUFrQixNQUFNLEtBQUssTUFBTSxXQUNuRCxLQUFLLE1BQU0sS0FBSyxhQUFrQixNQUFNLEtBQUssTUFBTSxRQUNuRCxLQUFLLE1BQU0sS0FBSyxjQUFrQixNQUFNLEtBQUssTUFBTSxTQUNuRCxLQUFLLE1BQU0sS0FBSyxrQkFBa0IsTUFBTSxLQUFLLE1BQU07SUFLeEQsWUFBQyxtQkFBTSxHQUFFLEdBQUU7Ozs7UUFFUCxjQUFVLEVBQUUsRUFBRSxJQUFFLElBQUU7ZUFDbEIsSUFBRSxLQUFLLEtBQUssSUFBRSxJQUFFOzs7SUFFcEIsWUFBQyxxQkFBUSxHQUFFLEdBQUUsR0FBRTs7ZUFBSyxPQUFPLElBQUksRUFBRSxFQUFFLEVBQUUsRUFBRTs7O0lBRXZDLFlBQUMsbUJBQU0sT0FBTTs7ZUFBUSxNQUFNLGNBQUs7O21CQUFNLE1BQUksSUFBRSxNQUFJOzs7O0lBRWhELFlBQUMsa0JBQUssR0FBRSxHQUFFLEdBQUUsS0FBSTs7OztRQUVaLElBQUksS0FBQyxPQUFPLEVBQUUsRUFBRSxJQUFFLEtBQUssSUFBRSxPQUFLO1lBQ0ssSUFBSTs7bUJBQXJDOztZQUNpQyxLQUFDLE9BQU8sRUFBRSxFQUFFLEVBQUUsSUFBRSxRQUFROztvQkFBeEQsS0FBQyxNQUFNLEVBQUUsRUFBRTs7UUFFZCxLQUFLLElBQUUsSUFBRSxJQUFFLE1BQUksSUFBRTtZQUNrQixJQUFJOztxQkFBbkMsSUFBSSxJQUFJLEtBQUssRUFBRTs7UUFDbkIsT0FBTyxLQUFLLEtBQUssSUFBRTtpQkFDakIsS0FBRyxNQUFJLEtBQUssSUFBRSxLQUFHLE9BQUssS0FBSyxJQUFFLEtBQUcsT0FBSyxNQUFNLEVBQUU7OztJQUluRCxZQUFDLG9CQUFPLEdBQUUsR0FBRTs7ZUFBUSxLQUFDLEtBQUssRUFBRSxFQUFFLEtBQUMsSUFBSyxLQUFDLE1BQXFCLEtBQUssS0FBQyxNQUFNLE9BQUssR0FBRzs7O0lBQzlFLFlBQUMsb0JBQU8sR0FBRSxHQUFFOztlQUFRLEtBQUMsS0FBSyxFQUFFLEVBQUUsS0FBQyxLQUFLLEtBQUMsTUFBTSxPQUFLLEdBQUcsTUFBTyxLQUFLLEtBQUMsTUFBTSxPQUFLLEdBQUc7OztJQUU5RSxZQUFDLG1CQUFNLEdBQUUsR0FBRSxPQUFNLEdBQUUsR0FBRTs7WUFFVyxJQUFJLFNBQVUsS0FBRSxPQUFPLEVBQUUsRUFBRSxNQUFNLEVBQUU7O21CQUE3RCxLQUFFLE9BQU8sRUFBRSxFQUFFLE1BQU0sRUFBRTs7WUFDSyxJQUFJOzttQkFBOUI7O2dCQUNELEtBQUMsS0FBSyxNQUFNLEtBQUssTUFBTSxJQUFFLE1BQUksSUFBRSxJQUFFLFFBQVEsS0FBQyxLQUFLLElBQUUsRUFBRSxFQUFFLEdBQUc7OztJQUU3RCxZQUFDLGtCQUFLLEdBQUUsR0FBRSxPQUFNLEdBQUU7O1lBRUosSUFBSSxTQUFTLElBQUk7O21CQUF6Qjs7Z0JBQ0QsS0FBQyxNQUFNLElBQUU7OztJQUVkLFlBQUMsbUJBQU0sR0FBRSxHQUFFLE9BQU0sR0FBRTs7WUFFTCxJQUFJLFNBQVMsSUFBSTs7bUJBQXpCOztnQkFDRCxNQUFNLGNBQUs7O21CQUFNLEtBQUcsTUFBSSxLQUFHO1dBQU0sS0FBQyxLQUFLLElBQUUsRUFBRSxFQUFFLEdBQUc7OztJQUVyRCxZQUFDLHFCQUFRLEdBQUUsR0FBRSxPQUFNLEdBQUU7O1lBRUksSUFBSSxJQUFFOzttQkFBekI7O2dCQUNELE1BQU0sS0FBQyxLQUFLLElBQUUsSUFBRSxNQUFNLElBQUUsTUFBTTs7O0lBRW5DLFlBQUMsbUJBQU0sR0FBRTs7WUFFZ0IsSUFBSSxLQUFDOzttQkFBeEI7O1lBQ21CLElBQUk7O29CQUF0QixLQUFDLE1BQU07O2dCQUNULEtBQUMsS0FBSyxLQUFDLEtBQUssSUFBRSxLQUFDLEtBQUssS0FBSzs7O0lBSTlCLFlBQUMsa0JBQUssTUFBSyxHQUFFOzs7O1FBRVQsSUFBSSxLQUFDLE9BQU8sRUFBRSxFQUFFLEtBQUMsSUFBSSxLQUFDLE1BQUk7WUFDaEIsSUFBSTs7bUJBQVo7O3lCQUNGLEtBQUMsSUFBSSxFQUFFLEVBQUUsS0FBQyxPQUFLLE1BQU0sTUFBTSw0QkFBUyxLQUFDLEtBQUssS0FBQyxLQUFLLEVBQUUsS0FBSzs7O1dBcEY5RDs7O2VBc0ZNIn0=
