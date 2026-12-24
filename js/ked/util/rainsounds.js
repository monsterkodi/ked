var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }}

var rainsounds

import synth from "./synth.js"
let note = synth.note
let render = synth.render
let endless = synth.endless
let rumble = synth.rumble
let soften = synth.soften
let bell = synth.bell
let grains = synth.grains


rainsounds = (function ()
{
    function rainsounds ()
    {}

    rainsounds["VARIANTS"] = {drop:12,trickle:10,shower:8,ting:10,blast:6,wind:1,brush:1,home:1,settle:1}
    rainsounds["COUNT"] = {drop:1,trickle:5,shower:16}
    rainsounds["SCALE"] = [0,2,4,7,9,12,14,16,19,21]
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

    rainsounds["cracks"] = function (bright = 3900)
    {
        var at, i, list, n

        list = []
        at = 0
        for (i = 0; i < 5; i++)
        {
            for (n = 0; n < 7; n++)
            {
                list.push({at:at + Math.random() * 0.004,loud:(0.3 + 0.7 * Math.random()) * Math.pow(0.72,i),pitch:bright + 4200 * Math.random(),fade:0.002 + 0.005 * Math.random()})
            }
            at += 0.015 + 0.05 * Math.random() * (i + 1)
        }
        return list
    }

    rainsounds["shards"] = function ()
    {
        return (function() { var r = []; for (var i = 0; i < 60; i++){ r.push(i); } return r; }).apply(this).map(function ()
        {
            var at

            at = 0.8 * Math.random() ** 2
            return {at:at,loud:0.3 * Math.random() * Math.exp(-at / 0.35),pitch:3000 + 5500 * Math.random(),fade:0.003 + 0.022 * Math.random() ** 2}
        })
    }

    rainsounds["flute"] = function (pitch, taps)
    {
        var at, i, last, list, loud, ring

        list = []
        var list1 = _k_.list(taps)
        for (i = 0; i < list1.length; i++)
        {
            at = list1[i]
            last = i === taps.length - 1
            loud = (last ? 1 : 0.6 + 0.07 * i)
            ring = (last ? 1 : 0.35)
            list.push({at:at,loud:loud,pitch:pitch,fade:0.32 * ring})
            list.push({at:at,loud:loud * 0.25,pitch:pitch * 1.0013,fade:0.32 * ring})
            list.push({at:at,loud:loud * 0.45,pitch:pitch * 2.32,fade:0.16 * ring})
            list.push({at:at,loud:loud * 0.25,pitch:pitch * 4.25,fade:0.05 * ring})
            list.push({at:at,loud:loud * 0.3,pitch:7300,fade:0.002})
        }
        return grains(list)
    }

    rainsounds["make"] = function (name, v)
    {
        var air, g, hiss, hum, ice, list, long, pitch, rain, sparse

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

            case 'ting':
                pitch = note(30 + this.SCALE[v])
                return render(0.5,0.4,function (t)
                {
                    return bell(t,pitch,0.11 + v * 0.004)
                })

            case 'blast':
                ice = grains(this.cracks().concat(this.shards()))
                hiss = rumble(function (t)
                {
                    return 9000
                })
                hum = soften(3000)
                sparse = soften(400)
                return render(1.1,0.5,function (t)
                {
                    var air, fizz

                    air = hiss(t)
                    air -= hum(air)
                    fizz = _k_.max(0,sparse(Math.random() * 2 - 1) * 12)
                    return Math.tanh(1.2 * ice(t) + 1.5 * air * fizz * _k_.min(1,t / 0.03) * Math.exp(-t / 0.15))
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
                return render(2.6,0.1,this.flute(note(32),[0,0.22,0.418,0.66,1.0]))

        }

    }

    return rainsounds
})()

export default rainsounds;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmFpbnNvdW5kcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9yYWluc291bmRzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBTSxZQUFBO0lBQVE7SUFBSztJQUFPO0lBQVE7SUFBTztJQUFPO0lBQUs7OztBQUVwRCxjQUFEOzs7OztJQUVJLFlBQUMsY0FBVyxLQUFLLEdBQUcsUUFBUSxHQUFHLE9BQU8sRUFBRSxLQUFLLEdBQUcsTUFBTSxFQUFFLEtBQUssRUFBRSxNQUFNLEVBQUUsS0FBSyxFQUFFLE9BQU87SUFDckYsWUFBQyxXQUFXLEtBQUssRUFBRSxRQUFRLEVBQUUsT0FBTztJQUNwQyxZQUFDLFdBQVcsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEdBQUcsR0FBRyxHQUFHLEdBQUc7SUFFbEMsWUFBQyxvQkFBTyxJQUFHOztZQUVKLEtBQUssV0FBVzs7b0JBQ2IsR0FBRyxHQUFHLEtBQUssT0FBSyxLQUFLLE1BQU0sT0FBSyxPQUFLLEtBQUssU0FBUyxLQUFLLFFBQU0sUUFBTSxLQUFLOztnQkFFL0UsR0FBRyxHQUFHLEtBQUssUUFBTSxNQUFJLE1BQUksS0FBSyxVQUFVLE1BQU0sT0FBSyxPQUFLLEtBQUssWUFBVSxJQUFJLEtBQUssU0FBTyxTQUFPLEtBQUs7OztJQUV2RyxZQUFDLHNCQUFTLE9BQU0sU0FBUTs7c0RBQVMsT0FBSSxtREFBTyxlQUFLOzs7O1lBRTdDLEtBQUssS0FBSyxXQUFTO21CQUNuQixLQUFDLE1BQU0sR0FBRyxLQUFLOzs7O0lBRW5CLFlBQUMscUJBQVEsUUFBTzs7OztRQUVaLFFBQVEsaUJBQVE7O21CQUFNOztRQUN0QixNQUFRLE9BQU87ZUFFZixRQUFRLEVBQUUsY0FBSzs7OztZQUNYLE1BQU0sTUFBTTttQkFDWixNQUFNLElBQUk7Ozs7SUFFbEIsWUFBQyxxQkFBUSxTQUFPOzs7O1FBRVo7UUFDQSxLQUFPO2FBQ0gsSUFBSyxPQUFJOztpQkFDTCxJQUFLLE9BQUk7O2dCQUNULEtBQUssTUFBSyxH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
