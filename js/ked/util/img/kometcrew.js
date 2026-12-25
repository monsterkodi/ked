var _k_ = {max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var kometcrew

import astronaut from "./astronaut.js"
import kometlooks from "./kometlooks.js"
import sprite from "./sprite.js"


kometcrew = (function ()
{
    function kometcrew ()
    {}

    kometcrew["SPAN"] = 11.2
    kometcrew["FRAMES"] = 60
    kometcrew["stand"] = function (size)
    {
        return this.figure(size,astronaut.still(),0.75,-0.5)
    }

    kometcrew["float"] = function (size, frame)
    {
        return this.figure(size,astronaut.float(1 + frame * 0.2),2.8,0)
    }

    kometcrew["figure"] = function (size, pose, lift, rise)
    {
        var outline, shape, view

        view = astronaut.view(0,0)
        outline = astronaut.outline(pose,view)
        shape = (function (x, y)
        {
            var spot

            spot = astronaut.spot(x * this.SPAN,y * this.SPAN - rise,pose,view,outline)
            if (!spot)
            {
                return null
            }
            spot[1] = _k_.max(0.05,spot[1] + lift) / this.SPAN
            return spot
        }).bind(this)
        return sprite.relief(size,'komet crew',shape,2,0.94,kometlooks.SUN)
    }

    return kometcrew
})()

export default kometcrew;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29tZXRjcmV3LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC91dGlsL2ltZy9rb21ldGNyZXcua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFNLGdCQUFBO09BQVUsaUJBQUE7T0FBVyxhQUFBOzs7QUFFMUIsYUFBRDs7Ozs7SUFFSSxXQUFDLFNBQVE7SUFDVCxXQUFDLFdBQVE7SUFFVCxXQUFDLG9CQUFPOztlQUFjLEtBQUMsT0FBTyxLQUFLLFVBQVUsUUFBUSxLQUFLOzs7SUFDMUQsV0FBQyxvQkFBTyxNQUFLOztlQUFTLEtBQUMsT0FBTyxLQUFLLFVBQVUsTUFBTSxJQUFFLFFBQU0sS0FBSyxJQUFJOzs7SUFFcEUsV0FBQyxxQkFBUSxNQUFLLE1BQUssTUFBSzs7OztRQUVwQixPQUFVLFVBQVUsS0FBSyxFQUFFO1FBQzNCLFVBQVUsVUFBVSxRQUFRLEtBQUs7UUFFakMsbUJBQVMsR0FBRTs7OztZQUNQLE9BQU8sVUFBVSxLQUFLLElBQUUsS0FBQyxLQUFLLElBQUUsS0FBQyxPQUFLLEtBQUssS0FBSyxLQUFLO2lCQUN2Qzs7dUJBQVo7O1lBQ0YsS0FBSyxhQUFTLEtBQUssS0FBSyxLQUFHLFFBQU0sS0FBQzttQkFDbEM7O2VBRUosT0FBTyxPQUFPLEtBQUssYUFBYSxNQUFNLEVBQUUsS0FBSyxXQUFXOzs7V0FuQi9EOzs7ZUFxQk0ifQ==
