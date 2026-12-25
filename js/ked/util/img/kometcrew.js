var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var kometcrew

import kometlooks from "./kometlooks.js"
import sprite from "./sprite.js"


kometcrew = (function ()
{
    function kometcrew ()
    {}

    kometcrew["WHITE"] = [236,238,242]
    kometcrew["GREY"] = [120,125,138]
    kometcrew["DARK"] = [44,47,56]
    kometcrew["VISOR"] = [12,13,17]
    kometcrew["SHINE"] = [190,212,245]
    kometcrew["ORANGE"] = [235,66,26]
    kometcrew["LOOKS"] = [{name:'helmet',text:'only the helmet'},{name:'bust',text:'helmet and shoulders'},{name:'poole',text:'white suit, standing'},{name:'bowman',text:'orange suit, standing'},{name:'drift',text:'floating in space'},{name:'above',text:'seen from above'}]
    kometcrew["crew"] = function (size, look, spin = 0)
    {
        var cos, name, sin

        name = this.LOOKS[look - 1].name
        cos = Math.cos(spin * Math.PI / 180)
        sin = Math.sin(spin * Math.PI / 180)
        return sprite.relief(size,'komet crew',((function (x, y)
        {
            return this[name](x * cos + y * sin,y * cos - x * sin)
        }).bind(this)),2,0.94,kometlooks.SUN)
    }

    kometcrew["top"] = function (parts)
    {
        var best, part

        best = null
        var list = _k_.list(parts)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            part = list[_a_]
            if (part && (!best || part[1] > best[1]))
            {
                best = part
            }
        }
        return best
    }

    kometcrew["bulge"] = function (d, color, base, tall, wide)
    {
        var q

        if (d > 0)
        {
            return null
        }
        q = 1 - _k_.min(1,-d / wide)
        return [color,base + tall * Math.sqrt(1 - q * q)]
    }

    kometcrew["block"] = function (x, y, w, h, r, color, base, tall)
    {
        return this.bulge(sprite.box(x,y,w,h,r),color,base,tall,r)
    }

    kometcrew["limb"] = function (x, y, ax, ay, bx, by, r, color, base, tall)
    {
        var dx, dy, t

        dx = bx - ax
        dy = by - ay
        t = _k_.clamp(0,1,((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy))
        return this.bulge(Math.hypot(x - ax - t * dx,y - ay - t * dy) - r,color,base,tall,r)
    }

    kometcrew["lamp"] = function (x, y, s, h)
    {
        var q

        if (sprite.box(x,y,s,s,s * 0.4) > 0)
        {
            return null
        }
        q = (x * x + y * y) / (s * s)
        if (q < 0.06)
        {
            return [[255,226,150],h,1]
        }
        return [[255,60 * (1 - q * 0.5),30 * (1 - q * 0.5)],h,1]
    }

    kometcrew["visor"] = function (x, y, w, h, r, high)
    {
        var arc, d, lit, mix, sky, u, v

        d = sprite.box(x,y,w,h,r)
        if (d > 0)
        {
            return null
        }
        if (d > -0.06 * w)
        {
            return [this.DARK,high - 0.01]
        }
        u = x / w
        v = y / h
        arc = Math.hypot(u * 0.8 + 0.1,v * 0.9 + 0.05)
        lit = (u + v < -0.25 && (0.56 < arc && arc < 0.74) ? 0.85 : 0)
        sky = 0.22 * _k_.max(0,-v) ** 2
        mix = _k_.max(lit,sky)
        return [this.VISOR.map((function (c, i)
        {
            return c + (this.SHINE[i] - c) * mix
        }).bind(this)),high,_k_.max(0.35,mix),0.3]
    }

    kometcrew["head"] = function (x, y, s, color)
    {
        return this.top([this.block(x,y,s,s * 0.94,s * 0.62,color,0.1,0.12),this.block(Math.abs(x) - s * 1.02,y,s * 0.16,s * 0.36,s * 0.12,this.GREY,0.08,0.03),this.visor(x,y - s * 0.06,s * 0.74,s * 0.52,s * 0.36,0.24)])
    }

    kometcrew["helmet"] = function (x, y)
    {
        return this.top([this.head(x,y + 0.04,0.36,this.WHITE),this.block(x,y - 0.345,0.24,0.06,0.04,this.GREY,0.04,0.05)])
    }

    kometcrew["bust"] = function (x, y)
    {
        var body

        body = (y > 0.44 ? null : this.block(x,y - 0.36,0.38,0.22,0.17,this.WHITE,0.02,0.09))
        return this.top([this.head(x,y + 0.14,0.25,this.WHITE),this.block(x,y - 0.12,0.17,0.045,0.03,this.GREY,0.08,0.04),this.lamp(x - 0.17,y - 0.3,0.036,0.125),body])
    }

    kometcrew["suit"] = function (x, y, color, glove)
    {
        var side

        side = Math.abs(x)
        return this.top([this.head(x,y + 0.28,0.155,color),this.block(x,y + 0.02,0.185,0.15,0.05,this.GREY,0,0.03),this.block(x,y + 0.01,0.135,0.155,0.06,color,0.03,0.07),this.block(x,y - 0.13,0.13,0.018,0.012,this.DARK,0.1,0.01),this.block(x,y + 0.02,0.07,0.05,0.018,this.GREY,0.1,0.02),this.lamp(x - 0.032,y + 0.02,0.017,0.13),this.limb(side,y,0.165,-0.085,0.2,0.1,0.048,color,0.03,0.05),this.limb(side,y,0.203,0.135,0.205,0.15,0.043,glove,0.03,0.055),this.limb(side,y,0.07,0.18,0.08,0.36,0.058,color,0.02,0.06),this.block(side - 0.084,y - 0.42,0.068,0.045,0.034,glove,0.02,0.07)])
    }

    kometcrew["poole"] = function (x, y)
    {
        return this.suit(x,y,this.WHITE,this.GREY)
    }

    kometcrew["bowman"] = function (x, y)
    {
        return this.suit(x,y,this.ORANGE,this.DARK)
    }

    kometcrew["drift"] = function (x, y)
    {
        var side, u, v

        u = x * 0.94 + y * 0.34
        v = y * 0.94 - x * 0.34
        side = Math.abs(u)
        return this.top([this.head(u,v + 0.24,0.145,this.WHITE),this.block(u,v + 0.02,0.175,0.14,0.05,this.GREY,0,0.03),this.block(u,v,0.125,0.145,0.06,this.WHITE,0.03,0.07),this.block(u,v + 0.02,0.065,0.045,0.018,this.GREY,0.1,0.02),this.lamp(u - 0.03,v + 0.02,0.016,0.13),this.limb(side,v,0.145,-0.08,0.27,-0.03,0.046,this.WHITE,0.03,0.05),this.limb(side,v,0.27,-0.03,0.34,-0.13,0.042,this.WHITE,0.03,0.05),this.limb(side,v,0.355,-0.155,0.365,-0.17,0.041,this.GREY,0.03,0.055),this.limb(side,v,0.07,0.15,0.14,0.26,0.055,this.WHITE,0.02,0.06),this.limb(side,v,0.14,0.26,0.12,0.37,0.05,this.WHITE,0.02,0.06),this.block(side - 0.12,v - 0.405,0.055,0.04,0.03,this.GREY,0.02,0.07)])
    }

    kometcrew["above"] = function (x, y)
    {
        var s, side

        side = Math.abs(x)
        s = 0.17
        return this.top([this.block(x,y + 0.2,0.2,0.12,0.05,this.GREY,0.05,0.07),this.block(side - 0.1,y + 0.2,0.05,0.08,0.03,this.WHITE,0.1,0.04),this.block(x,y + 0.03,0.33,0.13,0.12,this.WHITE,0.02,0.09),this.limb(side,y,0.3,0,0.27,0.2,0.062,this.WHITE,0,0.08),this.limb(side,y,0.262,0.235,0.255,0.255,0.055,this.GREY,0,0.085),this.block(x,y,s,s,s * 0.75,this.WHITE,0.1,0.13),this.visor(x,y - 0.115,0.12,0.05,0.04,0.235)])
    }

    return kometcrew
})()

export default kometcrew;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRjcmV3LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC91dGlsL2ltZy9rb21ldGNyZXcua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFNLGlCQUFBO09BQVcsYUFBQTs7O0FBRWhCLGFBQUQ7Ozs7O0lBRUksV0FBQyxXQUFTLElBQUksSUFBSTtJQUNsQixXQUFDLFVBQVMsSUFBSSxJQUFJO0lBQ2xCLFdBQUMsVUFBUyxHQUFHLEdBQUc7SUFDaEIsV0FBQyxXQUFTLEdBQUcsR0FBRztJQUNoQixXQUFDLFdBQVMsSUFBSSxJQUFJO0lBQ2xCLFdBQUMsWUFBUyxJQUFJLEdBQUc7SUFFakIsV0FBQyxZQUNJLEtBQUssU0FBUyxLQUFLLG9CQUNuQixLQUFLLE9BQVMsS0FBSyx5QkFDbkIsS0FBSyxRQUFTLEtBQUsseUJBQ25CLEtBQUssU0FBUyxLQUFLLDBCQUNuQixLQUFLLFFBQVMsS0FBSyxzQkFDbkIsS0FBSyxRQUFTLEtBQUs7SUFHeEIsV0FBQyxtQkFBTSxNQUFLLE1BQUssT0FBSzs7OztRQUVsQixPQUFPLEtBQUMsTUFBTSxPQUFLLEdBQUc7UUFDdEIsTUFBTyxLQUFLLElBQUksT0FBSyxLQUFLLEtBQUc7UUFDN0IsTUFBTyxLQUFLLElBQUksT0FBSyxLQUFLLEtBQUc7ZUFFN0IsT0FBTyxPQUFPLEtBQUsseUJBQWUsR0FBRTs7bUJBQU0sS0FBRSxNQUFNLElBQUUsTUFBSSxJQUFFLElBQUksSUFBRSxNQUFJLElBQUU7dUJBQUssRUFBRSxLQUFLLFdBQVc7OztJQUlqRyxXQUFDLGtCQUFLOzs7O1FBRUYsT0FBTzs0QkFDSzs7O1lBQVI7Z0JBQ2UsVUFBYyxRQUFRLEtBQUssS0FBSyxLQUFLOztnQkFBcEQsT0FBTzs7O2VBQ1g7OztJQUVKLFdBQUMsb0JBQU8sR0FBRSxPQUFNLE1BQUssTUFBSzs7OztZQUVaLElBQUk7O21CQUFaOztRQUNGLElBQUksWUFBTSxHQUFHLElBQUU7Z0JBQ2QsTUFBTSxPQUFLLE9BQUssS0FBSyxLQUFLLElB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
