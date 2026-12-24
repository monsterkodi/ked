var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }}

var rainsounds

import synth from "./synth.js"
let render = synth.render
let endless = synth.endless
let rumble = synth.rumble
let soften = synth.soften
let sweep = synth.sweep
let grains = synth.grains


rainsounds = (function ()
{
    function rainsounds ()
    {}

    rainsounds["VARIANTS"] = {drop:12,trickle:10,shower:8,knock:6,blast:2,wind:1,brush:1,home:1,settle:1}
    rainsounds["COUNT"] = {drop:1,trickle:5,shower:16}
    rainsounds["grain"] = function (at, loud)
    {
        if (Math.random() < 0.75)
        {
            return {at:at,loud:loud * 0.45,pitch:4200 + 3600 * Math.random(),fade:0.006 + 0.012 * Math.random()}
        }
        return {at:at,loud:loud * (0.4 + 0.6 * Math.random()),pitch:2300 + 2600 * Math.random() ** 1.5,fade:0.0016 + 0.0028 * Math.random()}
    }

    rainsounds["scatter"] = function (count, seconds, loud)
    {
        return (function() { var r = []; for (var i = 0; i < count; i++){ r.push(i); } return r; }).apply(this).map((function (i)
        {
            var at

            at = Math.random() * seconds
            return this.grain(at,loud(at))
        }).bind(this))
    }

    rainsounds["stream"] = function (bright, hollow)
    {
        var hum, noise

        noise = rumble(function (t)
        {
            return bright
        })
        hum = soften(hollow)
        return endless(3,0.9,function (t)
        {
            var air

            air = noise(t)
            return air - hum(air)
        })
    }

    rainsounds["make"] = function (name, v)
    {
        var air, body, g, list, long, low, pitch, rain, wood

        switch (name)
        {
            case 'drop':
            case 'trickle':
            case 'shower':
                long = (name === 'drop' ? 0.033 : 0.07)
                list = this.scatter(this.COUNT[name],long,function (t)
                {
                    return 1
                })
                var list1 = _k_.list(list)
                for (var _a_ = 0; _a_ < list1.length; _a_++)
                {
                    g = list1[_a_]
                    if (name !== 'drop')
                    {
                        g.at += Math.random() * long
                    }
                }
                return render(long * 2 + 0.09,0.3,grains(list))

            case 'knock':
                pitch = 190 + v * 70
                wood = grains([{at:0,loud:1,pitch:pitch,fade:0.03},{at:0,loud:0.5,pitch:pitch * 2.7,fade:0.012},{at:0,loud:0.25,pitch:pitch * 5.1,fade:0.005}])
                return render(0.2,0.5,wood)

            case 'blast':
                low = rumble(function (t)
                {
                    return 180 + 1500 * Math.exp(-t / 0.07)
                })
                body = sweep(function (t)
                {
                    return 45 + 90 * Math.exp(-t / 0.06)
                })
                rain = grains(this.scatter(50,0.6,function (t)
                {
                    return Math.exp(-t / 0.2)
                }))
                return render(0.9,0.8,function (t)
                {
                    return low(t) * Math.exp(-t / 0.11) + 0.9 * body(t) * Math.exp(-t / 0.14) + 0.16 * rain(t)
                })

            case 'wind':
                return this.stream(900,120)

            case 'brush':
                return this.stream(7000,700)

            case 'home':
                rain = grains(this.scatter(150,1.3,function (t)
                {
                    return 0.1 + (t / 1.3) ** 2
                }))
                air = rumble(function (t)
                {
                    return 300 + 900 * t
                })
                return render(1.45,0.4,function (t)
                {
                    return 0.5 * rain(t) + 0.3 * air(t) * _k_.min(1,t / 1.2) ** 2 * ((t > 1.3 ? (1.45 - t) / 0.15 : 1))
                })

            case 'settle':
                wood = grains([{at:0,loud:1,pitch:420,fade:0.025},{at:0,loud:0.4,pitch:1130,fade:0.01},{at:0.07,loud:0.6,pitch:560,fade:0.02}])
                return render(0.25,0.4,wood)

        }

    }

    return rainsounds
})()

export default rainsounds;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmFpbnNvdW5kcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9yYWluc291bmRzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBTSxZQUFBO0lBQVE7SUFBTztJQUFRO0lBQU87SUFBTztJQUFNOzs7QUFFaEQsY0FBRDs7Ozs7SUFFSSxZQUFDLGNBQVcsS0FBSyxHQUFHLFFBQVEsR0FBRyxPQUFPLEVBQUUsTUFBTSxFQUFFLE1BQU0sRUFBRSxLQUFLLEVBQUUsTUFBTSxFQUFFLEtBQUssRUFBRSxPQUFPO0lBQ3JGLFlBQUMsV0FBVyxLQUFLLEVBQUUsUUFBUSxFQUFFLE9BQU87SUFFcEMsWUFBQyxvQkFBTyxJQUFHOztZQUVKLEtBQUssV0FBVzs7b0JBQ2IsR0FBRyxHQUFHLEtBQUssT0FBSyxLQUFLLE1BQU0sT0FBSyxPQUFLLEtBQUssU0FBUyxLQUFLLFFBQU0sUUFBTSxLQUFLOztnQkFFL0UsR0FBRyxHQUFHLEtBQUssUUFBTSxNQUFJLE1BQUksS0FBSyxVQUFVLE1BQU0sT0FBSyxPQUFLLEtBQUssWUFBVSxJQUFJLEtBQUssU0FBTyxTQUFPLEtBQUs7OztJQUV2RyxZQUFDLHNCQUFTLE9BQU0sU0FBUTs7c0RBQVMsT0FBSSxtREFBTyxlQUFLOzs7O1lBRTdDLEtBQUssS0FBSyxXQUFTO21CQUNuQixLQUFDLE1BQU0sR0FBRyxLQUFLOzs7O0lBRW5CLFlBQUMscUJBQVEsUUFBTzs7OztRQUVaLFFBQVEsaUJBQVE7O21CQUFNOztRQUN0QixNQUFRLE9BQU87ZUFFZixRQUFRLEVBQUUsY0FBSzs7OztZQUNYLE1BQU0sTUFBTTttQkFDWixNQUFNLElBQUk7Ozs7SUFFbEIsWUFBQyxtQkFBTSxNQUFLOzs7O2dCQUVEOztpQkFFSDtpQkFBTztpQkFBVTtnQkFDYixRQUFPLFNBQVEsU0FBUyxRQUFRO2dCQUNoQyxPQUFPLEtBQUMsUUFBUSxLQUFDLE1BQU0sTUFBTSxlQUFNOzsyQkFBTTs7cUNBQ2hDOzs7b0JBQUw7d0JBQzhCLFNBQVE7O3dCQUF0QyxFQUFFLE1BQU0sS0FBSyxXQUFTOzs7dUJBQ3hCLE9BQU8sT0FBSyxJQUFFLEtBQUssSUFBSSxPQUFPOztpQkFFcEM7Z0JBQ0ksUUFBUSxNQUFJLElBQUU7Z0JBQ2QsT0FBUSxTQUFTLEdBQUcsRUFBRSxLQUFLLEVBQUUsTUFBTSxNQUFNLEtBQUssT0FBTyxHQUFHLEVBQUUsS0FBSyxJQUFJLE1BQU0sUUFBTSxJQUFJLEtBQUssUUFBUSxHQUFHLEVBQUUsS0FBSyxLQUFLLE1BQU0sUUFBTSxJQUFJLEtBQUs7dUJBQ2xJLE9BQU8sSUFBSSxJQUFJOztpQkFFckI7Z0JBQ0ksTUFBTyxpQkFBUTs7MkJBQU0sTUFBSSxPQUFLLEtBQUssS0FBSyxJQUFFOztnQkFDMUMsT0FBTyxnQkFBTzs7MkJBQU0sS0FBRyxLQUFHLEtBQUssS0FBSyxJQUFFOztnQkFDdEMsT0FBTyxPQUFPLEtBQUMsUUFBUSxHQUFHLGNBQUs7OzJCQUFNLEtBQUssS0FBSyxJQUFFOzt1QkFDL0MsT0FBTyxJQUFJLGNBQUs7OzJCQUFNLElBQUksS0FBRyxLQUFLLEtBQUssSUFBRSxRQUFNLE1BQUksS0FBSyxLQUFHLEtBQUssS0FBSyxJQUFFLFFBQU0sT0FBSyxLQUFLOzs7aUJBRTdGO3VCQUFZLEtBQUMsT0FBTyxJQUFJOztpQkFDeEI7dUJBQVksS0FBQyxPQUFPLEtBQUs7O2lCQUV6QjtnQkFDSSxPQUFPLE9BQU8sS0FBQyxRQUFRLElBQUksY0FBSzs7MkJBQU0sT0FBSyxJQUFFLFFBQU07O2dCQUNuRCxNQUFPLGlCQUFROzsyQkFBTSxNQUFJLE1BQUk7O3VCQUMzQixPQUFPLEtBQUssY0FBSzs7MkJBQU0sTUFBSSxLQUFLLEtBQUcsTUFBSSxJQUFJLGFBQU8sRUFBRSxJQUFFLFFBQU0sTUFBRyxJQUFJLE9BQU8sT0FBSyxLQUFHLE9BQU87OztpQkFFL0Y7Z0JBQ0ksT0FBTyxTQUFTLEdBQUcsRUFBRSxLQUFLLEVBQUUsTUFBTSxJQUFJLEtBQUssUUFBUSxHQUFHLEVBQUUsS0FBSyxJQUFJLE1BQU0sS0FBSyxLQUFLLE9BQU8sR0FBRyxLQUFLLEtBQUssSUFBSSxNQUFNLElBQUksS0FBSzt1QkFDdEgsT0FBTyxLQUFLLElBQUk7Ozs7OztXQTFEakM7OztlQTRETSJ9
