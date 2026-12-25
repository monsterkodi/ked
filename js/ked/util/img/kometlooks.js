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
    kometlooks["LOOKS"] = [{name:'discovery',text:'soft edge, small eye'},{name:'pod',text:'pebble, eye in glass'},{name:'tycho',text:'eye in a shallow dish'},{name:'jupiter',text:'floating lid, dark gap'},{name:'odyssey',text:'one curve, tiny eye'}]
    kometlooks["soft"] = function (d, h, w)
    {
        var q

        q = _k_.clamp(0,1,1 + d / w)
        return h * Math.sqrt(1 - q * q)
    }

    kometlooks["ease"] = function (x)
    {
        x = _k_.clamp(0,1,x)
        return x * x * (3 - 2 * x)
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

    kometlooks["tube"] = function (look, d, t)
    {
        return this[`tube${look}`](d,t)
    }

    kometlooks["hab"] = function (look, u, v)
    {
        return this[`hab${look}`](u,v)
    }

    kometlooks["hab1"] = function (u, v)
    {
        var d, _73_35_

        d = this.square(u,v,0.31,0.115)
        if (d > 0)
        {
            return null
        }
        return ((_73_35_=this.eye(u,v,0.072,0.016,0.13)) != null ? _73_35_ : [this.SNOW,this.soft(d,0.15,0.06)])
    }

    kometlooks["tube1"] = function (d, t)
    {
        if (d > 0.1)
        {
            return null
        }
        if (t < 0.007)
        {
            return [this.BLACK,0.05]
        }
        return [this.SNOW,this.soft(d - 0.1,0.09,0.05)]
    }

    kometlooks["hab2"] = function (u, v)
    {
        var d, _87_35_

        d = this.square(u,v,0.31,0.16)
        if (d > 0)
        {
            return null
        }
        return ((_87_35_=this.eye(u,v,0.085,0.055,0.14)) != null ? _87_35_ : [this.SNOW,this.soft(d,0.17,0.13)])
    }

    kometlooks["tube2"] = function (d, t)
    {
        if (d > 0.095)
        {
            return null
        }
        if (t < 0.007)
        {
            return [this.BLACK,0.05]
        }
        return [this.SNOW,this.soft(d - 0.095,0.095,0.095)]
    }

    kometlooks["hab3"] = function (u, v)
    {
        var d, dish, _103_35_

        d = this.square(u,v,0.315,0.13)
        if (d > 0)
        {
            return null
        }
        dish = this.ease(-this.square(u,v,0.235,0.13) / 0.15)
        return ((_103_35_=this.eye(u,v,0.078,0.012,0.11)) != null ? _103_35_ : [this.SNOW,this.soft(d,0.16,0.075) - 0.036 * dish])
    }

    kometlooks["tube3"] = function (d, t)
    {
        if (d > 0.105)
        {
            return null
        }
        if (t < 0.007)
        {
            return [this.BLACK,0.04]
        }
        return [this.SNOW,this.soft(d - 0.105,0.09,0.045) - 0.014 * this.ease((0.065 - d) / 0.06)]
    }

    kometlooks["hab4"] = function (u, v)
    {
        var d, lid, _119_36_

        d = this.square(u,v,0.32,0.125)
        if (d > 0)
        {
            return null
        }
        lid = this.square(u,v,0.235,0.09)
        if (lid < 0)
        {
            return ((_119_36_=this.eye(u,v,0.07,0.016,0.15)) != null ? _119_36_ : [this.SNOW,0.08 + this.soft(lid,0.09,0.045)])
        }
        if (lid < 0.014)
        {
            return [this.BLACK,0.05]
        }
        return [this.SNOW,this.soft(d,0.11,0.045)]
    }

    kometlooks["tube4"] = function (d, t)
    {
        if (d > 0.105)
        {
            return null
        }
        if (t < 0.007 || Math.abs(d - 0.055) < 0.006)
        {
            return [this.BLACK,0.04]
        }
        if (d < 0.055)
        {
            return [this.SNOW,0.03 + this.soft(d - 0.049,0.06,0.035)]
        }
        return [this.SNOW,this.soft(d - 0.105,0.065,0.035)]
    }

    kometlooks["hab5"] = function (u, v)
    {
        var q, _136_35_

        q = Math.abs(u / 0.32) ** 3.4 + Math.abs(v / 0.32) ** 3.4
        if (q > 1)
        {
            return null
        }
        return ((_136_35_=this.eye(u,v,0.045,0.014,0.18)) != null ? _136_35_ : [this.SNOW,0.2 * Math.sqrt(1 - q)])
    }

    kometlooks["tube5"] = function (d, t)
    {
        var r

        r = 0.1 - 0.014 * this.ease(1 - t / 0.03)
        if (d > r)
        {
            return null
        }
        return [this.SNOW,1.05 * Math.sqrt(r * r - d * d)]
    }

    return kometlooks
})()

export default kometlooks;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRsb29rcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcva29tZXRsb29rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sYUFBQTs7O0FBRUwsY0FBRDs7Ozs7SUFFSSxZQUFDLFNBQVEsUUFBUSxNQUFNLElBQUksS0FBSyxLQUFLLEVBQUUsS0FBSyxJQUFJLE1BQU0sR0FBRyxLQUFLLE9BQU8sTUFBTTtJQUUzRSxZQUFDLFVBQVEsSUFBSSxJQUFJO0lBQ2pCLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFdBQVEsR0FBRyxHQUFHO0lBQ2YsWUFBQyxVQUFRLEdBQUcsSUFBSTtJQUNoQixZQUFDLFVBQVEsSUFBSSxJQUFJO0lBRWpCLFlBQUMsWUFDSSxLQUFLLFlBQVksS0FBSyx5QkFDdEIsS0FBSyxNQUFZLEtBQUsseUJBQ3RCLEtBQUssUUFBWSxLQUFLLDBCQUN0QixLQUFLLFVBQVksS0FBSywyQkFDdEIsS0FBSyxVQUFZLEtBQUs7SUFLM0IsWUFBQyxtQkFBTSxHQUFFLEdBQUU7Ozs7UUFFUCxjQUFVLEVBQUUsRUFBRSxJQUFFLElBQUU7ZUFDbEIsSUFBRSxLQUFLLEtBQUssSUFBRSxJQUFFOzs7SUFFcEIsWUFBQyxtQkFBTTs7UUFFSCxjQUFVLEVBQUUsRUFBRTtlQUNkLElBQUUsS0FBRyxJQUFFLElBQUU7OztJQUViLFlBQUMscUJBQVEsR0FBRSxHQUFFLEdBQUU7O2VBQUssT0FBTyxJQUFJLEVBQUUsRUFBRSxFQUFFLEVBQUU7OztJQUV2QyxZQUFDLGtCQUFLLEdBQUUsR0FBRSxHQUFFLEtBQUk7Ozs7UUFFWixJQUFJLEtBQUMsT0FBTyxFQUFFLEVBQUUsSUFBRSxLQUFLLElBQUUsT0FBSztZQUNLLElBQUk7O21CQUFyQzs7WUFDaUMsS0FBQyxPQUFPLEVBQUUsRUFBRSxFQUFFLElBQUUsUUFBUTs7b0JBQXhELEtBQUMsTUFBTSxFQUFFLEVBQUU7O1FBRWQsS0FBSyxJQUFFLElBQUUsSUFBRSxNQUFJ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
