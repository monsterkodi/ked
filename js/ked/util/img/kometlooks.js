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
    kometlooks["BLUE"] = [58,140,255]
    kometlooks["GOLD"] = [255,196,60]
    kometlooks["TUBE"] = 0.1
    kometlooks["LOOKS"] = [{name:'62%',text:'as before',half:0.31},{name:'69%',text:'a little wider',half:0.345},{name:'76%',text:'three quarters',half:0.38},{name:'83%',text:'short tubes',half:0.415},{name:'90%',text:'almost touching',half:0.45}]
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
        if (d > 0.046)
        {
            return null
        }
        if (t < 0.035)
        {
            return [this.SNOW,this.soft(d - 0.046,0.065,0.046)]
        }
        if (d < 0.013)
        {
            return [this.GOLD,0.05,1]
        }
        if (d < 0.034)
        {
            return [this.SNOW,this.soft(d - 0.034,0.05,0.02)]
        }
        return null
    }

    kometlooks["water"] = function (d, t)
    {
        if (d > 0.046)
        {
            return null
        }
        if (t < 0.035)
        {
            return [this.SNOW,this.soft(d - 0.046,0.065,0.046)]
        }
        if (d < 0.034)
        {
            return [this.BLUE,this.soft(d - 0.034,0.05,0.034),0.25]
        }
        return null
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
        var d, half, _73_41_

        half = this.LOOKS[look - 1].half
        d = this.square(u,v,half,half * 0.37)
        if (d > 0)
        {
            return null
        }
        return ((_73_41_=this.eye(u,v,this.TUBE - 0.016,0.016,0.13)) != null ? _73_41_ : [this.SNOW,this.soft(d,0.15,0.06)])
    }

    return kometlooks
})()

export default kometlooks;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRsb29rcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcva29tZXRsb29rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sYUFBQTs7O0FBRUwsY0FBRDs7Ozs7SUFFSSxZQUFDLFNBQVEsUUFBUSxNQUFNLElBQUksS0FBSyxLQUFLLEVBQUUsS0FBSyxJQUFJLE1BQU0sR0FBRyxLQUFLLE9BQU8sTUFBTTtJQUUzRSxZQUFDLFVBQVEsSUFBSSxJQUFJO0lBQ2pCLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFdBQVEsR0FBRyxHQUFHO0lBQ2YsWUFBQyxVQUFRLEdBQUcsSUFBSTtJQUNoQixZQUFDLFVBQVEsSUFBSSxJQUFJO0lBRWpCLFlBQUMsU0FBTztJQUVSLFlBQUMsWUFDSSxLQUFLLE1BQU0sS0FBSyxZQUFvQixLQUFLLE9BQ3pDLEtBQUssTUFBTSxLQUFLLGlCQUFvQixLQUFLLFFBQ3pDLEtBQUssTUFBTSxLQUFLLGlCQUFvQixLQUFLLE9BQ3pDLEtBQUssTUFBTSxLQUFLLGNBQW9CLEtBQUssUUFDekMsS0FBSyxNQUFNLEtBQUssa0JBQW9CLEtBQUs7SUFLOUMsWUFBQyxtQkFBTSxHQUFFLEdBQUU7Ozs7UUFFUCxjQUFVLEVBQUUsRUFBRSxJQUFFLElBQUU7ZUFDbEIsSUFBRSxLQUFLLEtBQUssSUFBRSxJQUFFOzs7SUFFcEIsWUFBQyxxQkFBUSxHQUFFLEdBQUUsR0FBRTs7ZUFBSyxPQUFPLElBQUksRUFBRSxFQUFFLEVBQUUsRUFBRTs7O0lBRXZDLFlBQUMsa0JBQUssR0FBRSxHQUFFLEdBQUUsS0FBSTs7OztRQUVaLElBQUksS0FBQyxPQUFPLEVBQUUsRUFBRSxJQUFFLEtBQUssSUFBRSxPQUFLO1lBQ0ssSUFBSTs7bUJBQXJDOztZQUNpQyxLQUFDLE9BQU8sRUFBRSxFQUFFLEVBQUUsSUFBRSxRQUFROztvQkFBeEQsS0FBQyxNQUFNLEVBQUUsRUFBRTs7UUFFZCxLQUFLLElBQUUsSUFBRSxJQUFFLE1BQUksSUFBRTtZQUNrQixJQUFJOztxQkFBbkMsSUFBSSxJQUFJLEtBQUssRUFBRTs7UUFDbkIsT0FBTyxLQUFLLEtBQUssSUFBRTtpQkFDakIsS0FBRyxNQUFJLEtBQUssSUFBRSxLQUFHLE9BQUssS0FBSyxJQUFFLEtBQUcsT0FBSyxNQUFNLEVBQUU7OztJQUluRCxZQUFDLG9CQUFPLEdBQUU7O1lBRXNDLElBQUk7O21CQUE5Qzs7WUFDMEMsSUFBSTs7b0JBQTdDLEtBQUMsS0FBSyxLQUFDLEtBQUssSUFBRSxNQUFNLE1BQU07O1lBQ2UsSUFBSTs7b0JBQTdDLEtBQUMsS0FBSyxLQUFLOztZQUM4QixJQUFJOztvQkFBN0MsS0FBQyxLQUFLLEtBQUMsS0FBSyxJQUFFLE1BQU0sS0FBSzs7ZUFDNUI7OztJQUVKLFlBQUMsb0JBQU8sR0FBRTs7WUFFc0MsSUFBSTs7bUJBQTlDOztZQUMwQyxJQUFJOztvQkFBN0MsS0FBQyxLQUFLLEtBQUMsS0FBSyxJQUFFLE1BQU0sTUFBTTs7WUFDZSxJQUFJOztvQkFBN0MsS0FBQyxLQUFLLEtBQUMsS0FBSyxJQUFFLE1BQU0sS0FBSyxPQUFPOztlQUNuQzs7O0lBRUosWUFBQyxtQkFBTSxHQUFFOztZQUVjLElBQUksS0FBQzs7bUJBQXRCOztZQUNpQixJQUFJOztvQkFBcEIsS0FBQyxNQUFNOztnQkFDVCxLQUFDLEtBQUssS0FBQyxLQUFLLElBQUUsS0FBQyxLQUFLLEtBQUs7OztJQUk5QixZQUFDLGtCQUFLLE1BQUssR0FBRTs7OztRQUVULE9BQU8sS0FBQyxNQUFNLE9BQUssR0FBRztRQUN0QixJQUFPLEtBQUMsT0FBTyxFQUFFLEVBQUUsS0FBSyxPQUFLO1lBQ25CLElBQUk7O21CQUFaOzt5QkFDRixLQUFDLElBQUksRUFBRSxFQUFFLEtBQUMsT0FBSyxNQUFNLE1BQU0sNEJBQVMsS0FBQyxLQUFLLEtBQUMsS0FBSyxFQUFFLEtBQUs7OztXQXRFOUQ7OztlQXdFTSJ9
