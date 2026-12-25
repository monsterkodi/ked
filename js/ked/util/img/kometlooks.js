var _k_ = {clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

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
    kometlooks["CLEAR"] = [[0,0,0],0,0,0,0]
    kometlooks["WARM"] = [255,132,56]
    kometlooks["RED"] = [255,38,22]
    kometlooks["BLUE"] = [58,140,255]
    kometlooks["GOLD"] = [255,196,60]
    kometlooks["LOOKS"] = [{name:'monolith',text:'one slab, one slot'},{name:'aries',text:'soft pillow, bellows'},{name:'clavius',text:'terraces, red shaft'},{name:'station 5',text:'open ring, twin rails'},{name:'hal',text:'black, with an eye'}]
    kometlooks["slab"] = function (d, h, w)
    {
        return h * _k_.clamp(0,1,-d / w)
    }

    kometlooks["square"] = function (u, v, s, r)
    {
        return sprite.box(u,v,s,s,r)
    }

    kometlooks["tick"] = function (x, step, wide)
    {
        return Math.abs((x + 10) % step - step / 2) < wide
    }

    kometlooks["power"] = function (d, t)
    {
        if (d > 0.05)
        {
            return null
        }
        if (t < 0.035)
        {
            return [this.SNOW,this.slab(d - 0.05,0.07,0.02)]
        }
        if (d < 0.013)
        {
            return [this.GOLD,0.05,1]
        }
        if (d < 0.034)
        {
            return [this.SNOW,this.slab(d - 0.034,0.05,0.012)]
        }
        return null
    }

    kometlooks["water"] = function (d, t)
    {
        if (d > 0.05)
        {
            return null
        }
        if (t < 0.035)
        {
            return [this.SNOW,this.slab(d - 0.05,0.07,0.02)]
        }
        if (d < 0.034)
        {
            return [this.BLUE,this.slab(d - 0.034,0.05,0.016),0.25]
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
        var d, slot

        d = this.square(u,v,0.31,0.075)
        if (d > 0)
        {
            return null
        }
        slot = sprite.box(u,v,0.17,0.026,0.012)
        if (slot < 0)
        {
            if (slot < -0.009 && this.tick(u,0.068,0.022))
            {
                return [this.WARM,0.12,1]
            }
            return [this.BLACK,0.12]
        }
        return [this.SNOW,this.slab(d,0.16,0.035)]
    }

    kometlooks["tube1"] = function (d, t)
    {
        if (d > 0.1)
        {
            return null
        }
        if (t < 0.008)
        {
            return [this.BLACK,0.05]
        }
        return [this.SNOW,this.slab(d - 0.1,0.09,0.03)]
    }

    kometlooks["hab2"] = function (u, v)
    {
        var d, h, lit, q, side

        q = (u / 0.32) ** 4 + (v / 0.32) ** 4
        if (q > 1)
        {
            return null
        }
        h = 0.03 + 0.2 * Math.sqrt(1 - q)
        d = this.square(u,v,0.2,0.06)
        side = (Math.abs(u) > Math.abs(v) ? v : u)
        if (Math.abs(d) < 0.017 && Math.abs(side) < 0.15 && this.tick(side,0.06,0.018))
        {
            lit = sprite.hash(Math.floor((u + 1) / 0.06),Math.floor((v + 1) / 0.06),4) > 0.45
            return (lit ? [this.WARM,h,1] : [this.BLACK,h])
        }
        return [this.SNOW,h]
    }

    kometlooks["tube2"] = function (d, t)
    {
        var fold, h, r

        fold = t > 0.03 && this.tick(t,0.0833,0.011)
        r = (fold ? 0.088 : 0.108)
        if (d > r)
        {
            return null
        }
        h = 0.01 + 0.9 * Math.sqrt(r * r - d * d)
        return [((fold ? this.BLACK : this.SNOW)),h]
    }

    kometlooks["hab3"] = function (u, v)
    {
        var d, glow, h, well

        d = this.square(u,v,0.33,0.08)
        if (d > 0)
        {
            return null
        }
        well = this.square(u,v,0.125,0.03)
        if (well < 0)
        {
            if (_k_.min(Math.abs(u),Math.abs(v)) < 0.007 && _k_.max(Math.abs(u),Math.abs(v)) < 0.06)
            {
                return [this.SNOW,0.03,0.9]
            }
            glow = 0.55 + 0.45 * _k_.clamp(0,1,-well / 0.09)
            return [this.RED.map(function (c)
            {
                return c * glow
            }),0.02,1]
        }
        h = this.slab(d,0.06,0.018)
        h += this.slab(this.square(u,v,0.262,0.06),0.05,0.018)
        h += this.slab(this.square(u,v,0.194,0.045),0.05,0.018)
        return [this.SNOW,h]
    }

    kometlooks["tube3"] = function (d, t)
    {
        if (d > 0.125)
        {
            return null
        }
        if (t < 0.008)
        {
            return [this.BLACK,0.02]
        }
        return [this.SNOW,this.slab(d - 0.125,0.045,0.016) + this.slab(d - 0.065,0.05,0.016)]
    }

    kometlooks["hab4"] = function (u, v)
    {
        var core, d, side, x, y

        x = Math.abs(u)
        y = Math.abs(v)
        core = this.square(u,v,0.085,0.025)
        if (core < 0)
        {
            if (_k_.max(x,y) < 0.022)
            {
                return [this.WARM,0.14,1]
            }
            return [this.SNOW,this.slab(core,0.15,0.025)]
        }
        d = Math.abs(this.square(u,v,0.265,0.07)) - 0.062
        if (d < 0)
        {
            side = (x > y ? v : u)
            if (d < -0.05 && Math.abs(side) < 0.2 && this.tick(side,0.05,0.014))
            {
                return [this.WARM,0.12,1]
            }
            return [this.SNOW,this.slab(d,0.13,0.024)]
        }
        if (_k_.min(x,y) < 0.02 && _k_.max(x,y) < 0.27)
        {
            return [this.SNOW,this.slab(_k_.min(x,y) - 0.02,0.07,0.012)]
        }
        return (_k_.max(x,y) < 0.27 ? this.CLEAR : null)
    }

    kometlooks["tube4"] = function (d, t)
    {
        var rail

        rail = Math.abs(d - 0.085) - 0.022
        if (rail < 0)
        {
            return [this.SNOW,this.slab(rail,0.09,0.012)]
        }
        if (d > 0.085)
        {
            return null
        }
        if (t < 0.02 || this.tick(t,0.125,0.01))
        {
            return [this.SNOW,0.05]
        }
        return null
    }

    kometlooks["hab5"] = function (u, v)
    {
        var d, eye, fall, r

        d = this.square(u,v,0.31,0.075)
        if (d > 0)
        {
            return null
        }
        if (d > -0.03)
        {
            return [this.SNOW,this.slab(d,0.15,0.016)]
        }
        eye = this.square(u,v,0.12,0.045)
        if (eye > 0)
        {
            return [this.GLASS,0.12,0,0.4]
        }
        if (eye > -0.014)
        {
            return [this.SNOW,0.14]
        }
        r = Math.hypot(u,v)
        if (r < 0.02)
        {
            return [[255,226,150],0.12,1]
        }
        fall = Math.exp(-r * r * 230)
        return [[20 + 235 * fall,4 + 52 * fall * fall,4 + 20 * fall * fall],0.11,1]
    }

    kometlooks["tube5"] = function (d, t)
    {
        if (d > 0.11)
        {
            return null
        }
        if (d > 0.082 || t < 0.02)
        {
            return [this.SNOW,this.slab(d - 0.11,0.09,0.012)]
        }
        if (d < 0.011 && this.tick(t,0.125,0.02))
        {
            return [this.RED,0.07,1]
        }
        return [this.GLASS,0.07,0,0.4]
    }

    return kometlooks
})()

export default kometlooks;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRsb29rcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdXRpbC9pbWcva29tZXRsb29rcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQU0sYUFBQTs7O0FBRUwsY0FBRDs7Ozs7SUFFSSxZQUFDLFNBQVEsUUFBUSxNQUFNLElBQUksS0FBSyxLQUFLLEVBQUUsS0FBSyxJQUFJLE1BQU0sR0FBRyxLQUFLLE9BQU8sTUFBTTtJQUUzRSxZQUFDLFVBQVEsSUFBSSxJQUFJO0lBQ2pCLFlBQUMsV0FBUSxHQUFHLEdBQUc7SUFDZixZQUFDLFdBQVEsR0FBRyxHQUFHO0lBQ2YsWUFBQyxZQUFTLEVBQUUsRUFBRSxHQUFHLEVBQUUsRUFBRSxFQUFFO0lBQ3ZCLFlBQUMsVUFBUSxJQUFJLElBQUk7SUFDakIsWUFBQyxTQUFRLElBQUksR0FBRztJQUNoQixZQUFDLFVBQVEsR0FBRyxJQUFJO0lBQ2hCLFlBQUMsVUFBUSxJQUFJLElBQUk7SUFFakIsWUFBQyxZQUNJLEtBQUssV0FBWSxLQUFLLHVCQUN0QixLQUFLLFFBQVksS0FBSyx5QkFDdEIsS0FBSyxVQUFZLEtBQUssd0JBQ3RCLEtBQUssWUFBWSxLQUFLLDBCQUN0QixLQUFLLE1BQVksS0FBSztJQUszQixZQUFDLG1CQUFNLEdBQUUsR0FBRTs7ZUFBSyxjQUFRLEVBQUUsR0FBRyxJQUFFOzs7SUFFL0IsWUFBQyxxQkFBUSxHQUFFLEdBQUUsR0FBRTs7ZUFBSyxPQUFPLElBQUksRUFBRSxFQUFFLEVBQUUsRUFBRTs7O0lBRXZDLFlBQUMsbUJBQU0sR0FBRSxNQUFLOzt5QkFBYSxJQUFFLE1BQUksT0FBSyxPQUFLLEtBQUs7OztJQUloRCxZQUFDLG9CQUFPLEdBQUU7O1lBRXlDLElBQUk7O21CQUFqRDs7WUFDNkMsSUFBSTs7b0JBQWhELEtBQUMsS0FBSyxLQUFDLEtBQUssSUFBRSxLQUFLLEtBQUs7O1lBQ29CLElBQUk7O29CQUFoRCxLQUFDLEtBQUssS0FBSzs7WUFDaUMsSUFBSTs7b0JBQWhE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
