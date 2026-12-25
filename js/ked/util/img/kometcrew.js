var _k_ = {max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var kometcrew

import astronaut from "./astronaut.js"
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
    kometcrew["TIMES"] = [36,1,8.5,33.5,28.5,23.5,38.5]
    kometcrew["LOOKS"] = [{name:'yours',text:'your astronaut, standing',span:11.2,y:-0.5},{name:'float',text:'your floating pose',span:10.6,pose:1},{name:'orange',text:'in the orange suit',span:10.6,pose:4,suit:'ORANGE'},{name:'tilt',text:'seen half from above',span:10.6,pose:3,pitch:-35,yaw:20},{name:'mixed',text:'white and orange crew',span:10.6,pose:5,mixed:true},{name:'face',text:'only the head',span:4.4,y:2.6,bare:true},{name:'helmet',text:'only the helmet'},{name:'bust',text:'helmet and shoulders'},{name:'poole',text:'white suit, standing'},{name:'bowman',text:'orange suit, standing'},{name:'drift',text:'floating in space'},{name:'above',text:'seen from above'}]
    kometcrew["crew"] = function (size, look, spin = 0)
    {
        var cos, draw, o, sin

        o = this.LOOKS[look - 1]
        cos = Math.cos(spin * Math.PI / 180)
        sin = Math.sin(spin * Math.PI / 180)
        draw = (o.span ? this.figure(o,spin) : (function (x, y)
        {
            return this[o.name](x,y)
        }).bind(this))
        return sprite.relief(size,'komet crew',((function (x, y)
        {
            return draw(x * cos + y * sin,y * cos - x * sin)
        }).bind(this)),2,0.94,kometlooks.SUN)
    }

    kometcrew["figure"] = function (o, spin)
    {
        var lift, line, pose, rise, step, suit, view, _42_39_, _42_51_, _43_72_, _45_19_

        step = Math.round(Math.abs(spin) / 5)
        pose = (o.pose ? astronaut.float(this.TIMES[(o.pose + step) % this.TIMES.length]) : astronaut.still())
        view = astronaut.view((((_42_39_=o.pitch) != null ? _42_39_ : 0)),(((_42_51_=o.yaw) != null ? _42_51_ : 0)))
        suit = (o.mixed && step % 2 ? astronaut.ORANGE : astronaut[((_43_72_=o.suit) != null ? _43_72_ : 'WHITE')])
        if (o.bare)
        {
            pose = astronaut.bare(pose)
        }
        rise = ((_45_19_=o.y) != null ? _45_19_ : 0)
        lift = (o.bare ? 0.1 : ((o.pose ? 2.8 : 0.75)))
        line = astronaut.outline(pose,view)
        return (function (x, y)
        {
            var spot

            spot = astronaut.spot(x * o.span,y * o.span - rise,pose,view,line,suit)
            if (!spot)
            {
                return null
            }
            spot[1] = _k_.max(0.05,spot[1] + lift) / o.span
            return spot
        }).bind(this)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRjcmV3LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC91dGlsL2ltZy9rb21ldGNyZXcua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFNLGdCQUFBO09BQVUsaUJBQUE7T0FBVyxhQUFBOzs7QUFFMUIsYUFBRDs7Ozs7SUFFSSxXQUFDLFdBQVMsSUFBSSxJQUFJO0lBQ2xCLFdBQUMsVUFBUyxJQUFJLElBQUk7SUFDbEIsV0FBQyxVQUFTLEdBQUcsR0FBRztJQUNoQixXQUFDLFdBQVMsR0FBRyxHQUFHO0lBQ2hCLFdBQUMsV0FBUyxJQUFJLElBQUk7SUFDbEIsV0FBQyxZQUFTLElBQUksR0FBRztJQUVqQixXQUFDLFdBQVEsR0FBRyxFQUFFLElBQUksS0FBSyxLQUFLLEtBQUs7SUFFakMsV0FBQyxZQUNJLEtBQUssUUFBVSxLQUFLLDJCQUEyQixLQUFLLEtBQUssRUFBRSxPQUMzRCxLQUFLLFFBQVUsS0FBSyxxQkFBMkIsS0FBSyxLQUFLLEtBQUssSUFDOUQsS0FBSyxTQUFVLEtBQUsscUJBQTJCLEtBQUssS0FBSyxLQUFLLEVBQUUsS0FBSyxXQUNyRSxLQUFLLE9BQVUsS0FBSyx1QkFBMkIsS0FBSyxLQUFLLEtBQUssRUFBRSxNQUFNLElBQUksSUFBSSxLQUM5RSxLQUFLLFFBQVUsS0FBSyx3QkFBMkIsS0FBSyxLQUFLLEtBQUssRUFBRSxNQUFNLE9BQ3RFLEtBQUssT0FBVSxLQUFLLGdCQUEyQixLQUFLLElBQUssRUFBRSxJQUFJLEtBQUssT0FDcEUsS0FBSyxTQUFTLEtBQUssb0JBQ25CLEtBQUssT0FBUyxLQUFLLHlCQUNuQixLQUFLLFFBQVMsS0FBSyx5QkFDbkIsS0FBSyxTQUFTLEtBQUssMEJBQ25CLEtBQUssUUFBUyxLQUFLLHNCQUNuQixLQUFLLFFBQVMsS0FBSztJQUd4QixXQUFDLG1CQUFNLE1BQUssTUFBSyxPQUFLOzs7O1FBRWxCLElBQU8sS0FBQyxNQUFNLE9BQUs7UUFDbkIsTUFBTyxLQUFLLElBQUksT0FBSyxLQUFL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
