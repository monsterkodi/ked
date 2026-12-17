var _k_ = {isFunc: function (o) {return typeof o === 'function'}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var Pos


function clamp (r1, r2, v)
{
    var s1, s2

    if (!Number.isFinite(v))
    {
        v = r1
    }
    ;[s1,s2] = [Math.min(r1,r2),Math.max(r1,r2)]
    if (v < s1)
    {
        v = s1
    }
    if (v > s2)
    {
        v = s2
    }
    if (!Number.isFinite(v))
    {
        v = r1
    }
    return v
}

Pos = (function ()
{
    function Pos (x, y)
    {
        this.x = x
        this.y = y
    
        var br, event

        if (((this.x != null ? this.x.clientX : undefined) != null))
        {
            event = this.x
            if (isNaN(window.scrollX))
            {
                this.x = event.clientX + document.documentElement.scrollLeft + document.body.scrollLeft
                this.y = event.clientY + document.documentElement.scrollTop + document.body.scrollTop
            }
            else
            {
                this.x = event.clientX + window.scrollX + 1
                this.y = event.clientY + window.scrollY + 1
            }
        }
        else if (_k_.isFunc((this.x != null ? this.x.getBoundingClientRect : undefined)))
        {
            br = this.x.getBoundingClientRect()
            this.x = br.left
            this.y = br.top
        }
        else if (!(this.y != null) && Pos.isPos(this.x))
        {
            this.y = this.x.y
            this.x = this.x.x
        }
        if (isNaN(this.x))
        {
            this.x = 0
        }
        if (isNaN(this.y))
        {
            this.y = 0
        }
    }

    Pos.prototype["copy"] = function (o)
    {
        this.x = o.x
        this.y = o.y
        return this
    }

    Pos.prototype["clone"] = function ()
    {
        return new Pos(this.x,this.y)
    }

    Pos.prototype["reset"] = function ()
    {
        return this.x = this.y = 0
    }

    Pos.prototype["plus"] = function (val)
    {
        var newPos

        newPos = this.clone()
        if ((val != null))
        {
            if (!isNaN(val.x))
            {
                newPos.x += val.x
            }
            if (!isNaN(val.y))
            {
                newPos.y += val.y
            }
        }
        return newPos
    }

    Pos.prototype["minus"] = function (val)
    {
        var newPos

        newPos = this.clone()
        if ((val != null))
        {
            if (!isNaN(val.x))
            {
                newPos.x -= val.x
            }
            if (!isNaN(val.y))
            {
                newPos.y -= val.y
            }
        }
        return newPos
    }

    Pos.prototype["times"] = function (val)
    {
        return this.clone().scale(val)
    }

    Pos.prototype["clamped"] = function (lower, upper)
    {
        return this.clone().clamp(lower,upper)
    }

    Pos.prototype["rounded"] = function (v = 1.0)
    {
        return new Pos(Math.round(this.x / v) * v,Math.round(this.y / v) * v)
    }

    Pos.prototype["to"] = function (other)
    {
        return other.minus(this)
    }

    Pos.prototype["mid"] = function (other)
    {
        return this.plus(other).scale(0.5)
    }

    Pos.prototype["interpolate"] = function (other, f)
    {
        return this.plus(this.to(other).scale(f))
    }

    Pos.prototype["min"] = function (val)
    {
        var newPos

        newPos = this.clone()
        if (!(val != null))
        {
            return newPos
        }
        if (!isNaN(val.x) && this.x > val.x)
        {
            newPos.x = val.x
        }
        if (!isNaN(val.y) && this.y > val.y)
        {
            newPos.y = val.y
        }
        return newPos
    }

    Pos.prototype["max"] = function (val)
    {
        var newPos

        newPos = this.clone()
        if (!(val != null))
        {
            return newPos
        }
        if (!isNaN(val.x) && this.x < val.x)
        {
            newPos.x = val.x
        }
        if (!isNaN(val.y) && this.y < val.y)
        {
            newPos.y = val.y
        }
        return newPos
    }

    Pos.prototype["normal"] = function ()
    {
        return this.clone().normalize()
    }

    Pos.prototype["neg"] = function ()
    {
        return this.clone().negate()
    }

    Pos.prototype["length"] = function ()
    {
        return Math.sqrt(this.square())
    }

    Pos.prototype["dot"] = function (o)
    {
        return this.x * o.x + this.y * o.y
    }

    Pos.prototype["cross"] = function (o)
    {
        return this.x * o.y - this.y * o.x
    }

    Pos.prototype["square"] = function ()
    {
        return (this.x * this.x) + (this.y * this.y)
    }

    Pos.prototype["distSquare"] = function (o)
    {
        return this.minus(o).square()
    }

    Pos.prototype["dist"] = function (o)
    {
        return Math.sqrt(this.distSquare(o))
    }

    Pos.prototype["equals"] = function (o)
    {
        return this.x === (o != null ? o.x : undefined) && this.y === (o != null ? o.y : undefined)
    }

    Pos.prototype["deg2rad"] = function (d)
    {
        return Math.PI * d / 180.0
    }

    Pos.prototype["rad2deg"] = function (r)
    {
        return r * 180.0 / Math.PI
    }

    Pos.prototype["isClose"] = function (o, dist = 0.1)
    {
        return Math.abs(this.x - o.x) + Math.abs(this.y - o.y) < dist
    }

    Pos.prototype["isZero"] = function (e = 0.000001)
    {
        return Math.abs(this.x) < e && Math.abs(this.y) < e
    }

    Pos.prototype["angle"] = function (o = new Pos(0,1))
    {
        return this.rad2deg(Math.acos(this.normal().dot(o.normal())))
    }

    Pos.prototype["perp"] = function ()
    {
        return new Pos(-this.y,this.x)
    }

    Pos.prototype["rotation"] = function (o)
    {
        var d, s

        d = o.dot(this.perp())
        if (Math.abs(d) < 0.0001)
        {
            if (this.dot(o) > 0)
            {
                return 0
            }
            return 180
        }
        s = d > 0 && -1 || 1
        return s * this.angle(o)
    }

    Pos.prototype["check"] = function ()
    {
        var newPos

        newPos = this.clone()
        if (isNaN(newPos.x))
        {
            newPos.x = 0
        }
        if (isNaN(newPos.y))
        {
            newPos.y = 0
        }
        return newPos
    }

    Pos.prototype["_str"] = function ()
    {
        var s

        s = (this.x ? `<x:${this.x} ` : "<NaN ")
        return s += (this.y ? `y:${this.y}>` : "NaN>")
    }

    Pos["isPos"] = function (o)
    {
        return (o != null) && (o.x != null) && (o.y != null) && Number.isFinite(o.x) && Number.isFinite(o.y)
    }

    Pos.prototype["fade"] = function (o, val)
    {
        this.x = this.x * (1 - val) + o.x * val
        this.y = this.y * (1 - val) + o.y * val
        return this
    }

    Pos.prototype["scale"] = function (val)
    {
        this.x *= val
        this.y *= val
        return this
    }

    Pos.prototype["mul"] = function (other)
    {
        this.x *= other.x
        this.y *= other.y
        return this
    }

    Pos.prototype["div"] = function (other)
    {
        this.x /= other.x
        this.y /= other.y
        return this
    }

    Pos.prototype["add"] = function (other)
    {
        this.x += other.x
        this.y += other.y
        return this
    }

    Pos.prototype["sub"] = function (other)
    {
        this.x -= other.x
        this.y -= other.y
        return this
    }

    Pos.prototype["clamp"] = function (lower, upper)
    {
        if ((lower != null) && (upper != null))
        {
            this.x = _k_.clamp(lower.x,upper.x,this.x)
            this.y = _k_.clamp(lower.y,upper.y,this.y)
        }
        return this
    }

    Pos.prototype["normalize"] = function ()
    {
        var l

        l = this.length()
        if (l)
        {
            l = 1.0 / l
            this.x *= l
            this.y *= l
        }
        return this
    }

    Pos.prototype["negate"] = function ()
    {
        this.x *= -1
        this.y *= -1
        return this
    }

    Pos.prototype["rotate"] = function (angle)
    {
        var cos, rad, sin, x

        while (angle > 360)
        {
            angle -= 360
        }
        while (angle < -360)
        {
            angle += 360
        }
        if (angle === 0)
        {
            return this
        }
        rad = this.deg2rad(angle)
        cos = Math.cos(rad)
        sin = Math.sin(rad)
        x = this.x
        this.x = cos * this.x - sin * this.y
        this.y = sin * x + cos * this.y
        return this
    }

    return Pos
})()

export default function (x, y)
{
    return new Pos(x,y)
};

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia3Bvcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4va29kZS9reGsva3Bvcy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztTQUNBLE9BQVMsSUFBSSxJQUFJOzs7O1NBRUMsT0FBTyxTQUFTOztRQUE5QixJQUFJOztNQUNILEdBQUksT0FBTyxLQUFLLElBQUksR0FBRyxJQUFLLEtBQUssSUFBSSxHQUFHO1FBQy9CLElBQUk7O1FBQWQsSUFBSTs7UUFDTSxJQUFJOztRQUFkLElBQUk7O1NBQ1UsT0FBTyxTQUFTOztRQUE5QixJQUFJOztXQUNKOzs7QUFFSCxPQUFEOzthQUVJLEtBQUksR0FBRzs7UUFBSjtRQUFHOzs7O2NBQ0MsS0FBQyxZQUFELEtBQUMsRUFBRzs7WUFDSCxRQUFRLEtBQUM7Z0JBQ04sTUFBTSxPQUFPOztnQkFDWixLQUFDLElBQUksTUFBTSxVQUFVLFNBQVMsZ0JBQWdCLGFBQWEsU0FBUyxLQUFLO2dCQUN6RSxLQUFDLElBQUksTUFBTSxVQUFVLFNBQVMsZ0JBQWdCLFlBQVksU0FBUyxLQUFLOzs7O2dCQUV4RSxLQUFDLElBQUksTUFBTSxVQUFVLE9BQU8sVUFBVTtnQkFDdEMsS0FBQyxJQUFJLE1BQU0sVUFBVSxPQUFPLFVBQVU7OztpQkFDVCxZQUE3QixLQUFDLFlBQUQsS0FBQyxFQUFHOztZQUNSLEtBQUssS0FBQyxFQUFFO1lBQ1IsS0FBQyxJQUFJLEdBQUc7WUFDUixLQUFDLElBQUksR0FBRzs7bUJBQ0EsS0FBQyxjQUFPLElBQUksTUFBTSxLQUFDOztZQUMzQixLQUFDLElBQUksS0FBQyxFQUFFO1lBQ1IsS0FBQyxJQUFJLEtBQUMsRUFBRTs7WUFDRixNQUFNLEtBQUM7O1lBQWpCLEtBQUMsSUFBSTs7WUFDSyxNQUFNLEtBQUM7O1lBQWpCLEtBQUMsSUFBSTs7OzttQkFFVCxtQkFBTTs7UUFBSyxLQUFDLElBQUksRUFBRTtRQUFHLEtBQUMsSUFBSSxFQUFFO2VBQUc7OzttQkFDL0I7O21CQUFjLElBQUksS0FBQyxFQUFFLEtBQUM7OzttQkFFdEI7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
