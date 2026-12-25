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
    kometlooks["HAB"] = 0.375
    kometlooks["LOOKS"] = [{name:'30%',text:'tube and eye',tube:0.15},{name:'31%',text:'tube and eye',tube:0.155},{name:'32%',text:'tube and eye',tube:0.16},{name:'33%',text:'tube and eye',tube:0.165},{name:'34%',text:'tube and eye',tube:0.17},{name:'35%',text:'tube and eye',tube:0.175}]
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

    kometlooks["hull"] = function (d, t, look)
    {
        var tube

        ;({tube} = this.LOOKS[look - 1])
        if (d > tube)
        {
            return null
        }
        if (t < 0.007)
        {
            return [this.BLACK,0.05]
        }
        return [this.SNOW,this.soft(d - tube,0.09,0.05)]
    }

    kometlooks["hab"] = function (look, u, v)
    {
        var d, tube, _75_40_

        ;({tube} = this.LOOKS[look - 1])
        d = this.square(u,v,this.HAB,this.HAB * 0.37)
        if (d > 0)
        {
            return null
        }
        return ((_75_40_=this.eye(u,v,tube - 0.016,0.016,0.13)) != null ? _75_40_ : [this.SNOW,this.soft(d,0.15,0.06)])
    }

    return kometlooks
})()

export default kometlooks;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRsb29rcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcva29tZXRsb29rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sYUFBQTs7O0FBRUwsY0FBRDs7Ozs7SUFFSSxZQUFDLFNBQVEsUUFBUSxNQUFNLElBQUksS0FBSyxLQUFLLEVBQUUsS0FBSyxJQUFJLE1BQU0sR0FBRyxLQUFLLE9BQU8sTUFBTTtJQUUzRSxZQUFDLFVBQVEsSUFBSSxJQUFJO0lBQ2pCLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFdBQVEsR0FBRyxHQUFHO0lBQ2YsWUFBQyxVQUFRLEdBQUcsSUFBSTtJQUNoQixZQUFDLFVBQVEsSUFBSSxJQUFJO0lBRWpCLFlBQUMsUUFBTztJQUVSLFlBQUMsWUFDSSxLQUFLLE1BQU0sS0FBSyxlQUFlLEtBQUssT0FDcEMsS0FBSyxNQUFNLEtBQUssZUFBZSxLQUFLLFFBQ3BDLEtBQUssTUFBTSxLQUFLLGVBQWUsS0FBSyxPQUNwQyxLQUFLLE1BQU0sS0FBSyxlQUFlLEtBQUssUUFDcEMsS0FBSyxNQUFNLEtBQUssZUFBZSxLQUFLLE9BQ3BDLEtBQUssTUFBTSxLQUFLLGVBQWUsS0FBSztJQUt6QyxZQUFDLG1CQUFNLEdBQUUsR0FBRTs7OztRQUVQLGNBQVUsRUFBRSxFQUFFLElBQUUsSUFBRTtlQUNsQixJQUFFLEtBQUssS0FBSyxJQUFFLElBQUU7OztJQUVwQixZQUFDLHFCQUFRLEdBQUUsR0FBRSxHQUFFOztlQUFLLE9BQU8sSUFBSSxFQUFFLEVBQUUsRUFBRSxFQUFFOzs7SUFFdkMsWUFBQyxrQkFBSyxHQUFFLEdBQUUsR0FBRSxLQUFJOzs7O1FBRVosSUFBSSxLQUFDLE9BQU8sRUFBRSxFQUFFLElBQUUsS0FBSyxJQUFFLE9BQUs7WUFDSyxJQUFJOzttQkFBckM7O1lBQ2lDLEtBQUMsT0FBTyxFQUFFLEVBQUUsRUFBRSxJQUFFLFFBQVE7O29CQUF4RCxLQUFDLE1BQU0sRUFBRSxFQUFFOztRQUVkLEtBQUssSUFBRSxJQUFFLElBQUUsTUFBSSxJQUFFO1lBQ2tCLElBQUk7O3FCQUFuQyxJQUFJLElBQUksS0FBSyxFQUFFOztRQUNuQixPQUFPLEtBQUssS0FBSyxJQUFFO2lCQUNqQixLQUFHLE1BQUksS0FBSyxJQUFFLEtBQUcsT0FBSyxLQUFLLElBQUUsS0FBRyxPQUFLLE1BQU0sRUFBRTs7O0lBSW5ELFlBQUMsb0JBQU8sR0FBRTs7WUFFc0MsSUFBSTs7bUJBQTlDOztZQUMwQyxJQUFJOztvQkFBN0MsS0FBQyxLQUFLLEtBQUMsS0FBSyxJQUFFLE1BQU0sTUFBTTs7WUFDZSxJQUFJOztvQkFBN0MsS0FBQyxLQUFLLEtBQUs7O1lBQzhCLElBQUk7O29CQUE3QyxLQUFDLEtBQUssS0FBQyxLQUFLLElBQUUsTUFBTSxLQUFLOztlQUM1Qjs7O0lBRUosWUFBQyxvQkFBTyxHQUFFOztZQUVzQyxJQUFJOzttQkFBOUM7O1lBQzBDLElBQUk7O29CQUE3QyxLQUFDLEtBQUssS0FBQyxLQUFLLElBQUUsTUFBTSxNQUFNOztZQUNlLElBQUk7O29CQUE3QyxLQUFDLEtBQUssS0FBQyxLQUFLLElBQUUsTUFBTSxLQUFLLE9BQU87O2VBQ25DOzs7SUFFSixZQUFDLG1CQUFNLEdBQUUsR0FBRTs7OztXQUVOLFFBQVEsS0FBQyxNQUFNLE9BQUs7WUFDRixJQUFJOzttQkFBckI7O1lBQ2lCLElBQUk7O29CQUFwQixLQUFDLE1BQU07O2dCQUNULEtBQUMsS0FBSyxLQUFDLEtBQUssSUFBRSxLQUFLLEtBQUs7OztJQUk3QixZQUFDLGtCQUFLLE1BQUssR0FBRTs7OztXQUVSLFFBQVEsS0FBQyxNQUFNLE9BQUs7UUFDckIsSUFBSSxLQUFDLE9BQU8sRUFBRSxFQUFFLEtBQUMsSUFBSSxLQUFDLE1BQUk7WUFDaEIsSUFBSTs7bUJBQVo7O3lCQUNGLEtBQUMsSUFBSSxFQUFFLEVBQUUsT0FBSyxNQUFNLE1BQU0sNEJBQVMsS0FBQyxLQUFLLEtBQUMsS0FBSyxFQUFFLEtBQUs7OztXQXhFN0Q7OztlQTBFTSJ9
