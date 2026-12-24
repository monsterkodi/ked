var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }}

var rainsounds

import synth from "./synth.js"
let render = synth.render
let rumble = synth.rumble
let soften = synth.soften
let sweep = synth.sweep
let grains = synth.grains


rainsounds = (function ()
{
    function rainsounds ()
    {}

    rainsounds["VARIANTS"] = {turn:2,drop:12,trickle:10,shower:8,knock:6,blast:2,hop:2,wind:3,brush:4,home:1,settle:1}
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

    rainsounds["whoosh"] = function (seconds, gain, low, high)
    {
        var hum, noise, soft

        noise = rumble(function (t)
        {
            return low + (high - low) * Math.sin(Math.PI * t / seconds)
        })
        soft = soften(high)
        hum = soften(140)
        return render(seconds,gain,function (t)
        {
            var air

            air = soft(noise(t))
            air -= hum(air)
            return air * Math.sin(Math.PI * Math.pow(t / seconds,0.7)) ** 2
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

            case 'hop':
                body = sweep(function (t)
                {
                    return 70 + (130 + v * 20) * t / 0.16
                })
                rain = grains(this.scatter(26,0.12,function (t)
                {
                    return 1
                }))
                return render(0.3,0.5,function (t)
                {
                    return body(t) * Math.sin(Math.PI * _k_.min(1,t / 0.18)) + 0.2 * rain(t)
                })

            case 'turn':
                air = rumble(function (t)
                {
                    return 500
                })
                rain = grains(this.scatter(70,0.6,function (t)
                {
                    return Math.sin(Math.PI * t / 0.6)
                }))
                return render(0.75,0.4,function (t)
                {
                    return 0.3 * air(t) * Math.sin(Math.PI * t / 0.75) ** 2 + 0.35 * rain(t)
                })

            case 'wind':
                return this.whoosh(0.45,0.4,260,900 + v * 200)

            case 'brush':
                return this.whoosh(0.16,0.25,1700,1700 + v * 250)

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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmFpbnNvdW5kcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9yYWluc291bmRzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBTSxZQUFBO0lBQVE7SUFBTztJQUFPO0lBQU87SUFBTTs7O0FBRXhDLGNBQUQ7Ozs7O0lBRUksWUFBQyxjQUFXLEtBQUssRUFBRSxLQUFLLEdBQUcsUUFBUSxHQUFHLE9BQU8sRUFBRSxNQUFNLEVBQUUsTUFBTSxFQUFFLElBQUksRUFBRSxLQUFLLEVBQUUsTUFBTSxFQUFFLEtBQUssRUFBRSxPQUFPO0lBQ2xHLFlBQUMsV0FBVyxLQUFLLEVBQUUsUUFBUSxFQUFFLE9BQU87SUFFcEMsWUFBQyxvQkFBTyxJQUFHOztZQUVKLEtBQUssV0FBVzs7b0JBQ2IsR0FBRyxHQUFHLEtBQUssT0FBSyxLQUFLLE1BQU0sT0FBSyxPQUFLLEtBQUssU0FBUyxLQUFLLFFBQU0sUUFBTSxLQUFLOztnQkFFL0UsR0FBRyxHQUFHLEtBQUssUUFBTSxNQUFJLE1BQUksS0FBSyxVQUFVLE1BQU0sT0FBSyxPQUFLLEtBQUssWUFBVSxJQUFJLEtBQUssU0FBTyxTQUFPLEtBQUs7OztJQUV2RyxZQUFDLHNCQUFTLE9BQU0sU0FBUTs7c0RBQVMsT0FBSSxtREFBTyxlQUFLOzs7O1lBRTdDLEtBQUssS0FBSyxXQUFTO21CQUNuQixLQUFDLE1BQU0sR0FBRyxLQUFLOzs7O0lBRW5CLFlBQUMscUJBQVEsU0FBUSxNQUFLLEtBQUk7Ozs7UUFFdEIsUUFBUSxpQkFBUTs7bUJBQU0sT0FBSyxPQUFLLE9BQUssS0FBSyxJQUFJLEtBQUssS0FBRyxJQUFFOztRQUN4RCxPQUFRLE9BQU87UUFDZixNQUFRLE9BQU87ZUFDZixPQUFPLFFBQVEsZUFBTTs7OztZQUNqQixNQUFPLEtBQUssTUFBTTtZQUNsQixPQUFPLElBQUk7bUJBQ1gsTUFBSSxLQUFLLElBQUksS0FBSyxLQUFHLEtBQUssSUFBSSxJQUFFLFFBQVEsU0FBTzs7OztJQUV2RCxZQUFDLG1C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
