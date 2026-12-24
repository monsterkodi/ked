var _k_ = {min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }}

var koalsounds

import synth from "./synth.js"
let note = synth.note
let sine = synth.sine
let render = synth.render
let rumble = synth.rumble
let soften = synth.soften
let sweep = synth.sweep
let bell = synth.bell
let tune = synth.tune


koalsounds = (function ()
{
    function koalsounds ()
    {}

    koalsounds["VARIANTS"] = {start:1,life:1,step:2,dig:6,push:2,thud:3,ting:5,gem:1,boom:2,open:1,extra:1,tick:1,count:8,bubble:8,glitter:6,diamonds:1,rocks:1,over:1}
    koalsounds["SCALE"] = [0,2,4,7,9,12,14,16,19,21,24,26,28,31]
    koalsounds["tread"] = function (t)
    {
        return Math.exp(-(((t - 0.035) / 0.018) ** 2)) + 0.75 * Math.exp(-(((t - 0.09) / 0.024) ** 2))
    }

    koalsounds["sand"] = function (seconds, gain, bright)
    {
        var body, grains, hum, noise, soft, softer

        noise = rumble(function (t)
        {
            return bright
        })
        soft = soften(bright)
        softer = soften(bright)
        hum = soften(180)
        grains = soften(70)
        body = sweep(function (t)
        {
            return 95 + 50 * Math.exp(-t / 0.04)
        })
        return render(seconds,gain,(function (t)
        {
            var grain, sand

            sand = softer(soft(noise(t)))
            sand -= hum(sand)
            grain = 1 + 3 * grains(Math.random() * 2 - 1)
            return Math.tanh((sand * grain * 5 + 0.18 * body(t)) * this.tread(t))
        }).bind(this))
    }

    koalsounds["make"] = function (name, v)
    {
        var body, high, long, low, pitch, tone

        switch (name)
        {
            case 'step':
                low = rumble(function (t)
                {
                    return 1400 + v * 500
                })
                return render(0.03,0.18,function (t)
                {
                    return low(t) * Math.exp(-t / 0.008)
                })

            case 'dig':
                return this.sand(0.16,0.24,Math.random() * 500 + 800 + v * 120)

            case 'push':
                low = rumble(function (t)
                {
                    return 420 + v * 120
                })
                return render(0.2,0.45,function (t)
                {
                    return low(t) * Math.sin(Math.PI * t / 0.2) * (0.55 + 0.45 * Math.sin(t * 240))
                })

            case 'thud':
                low = rumble(function (t)
                {
                    return 500
                })
                body = sweep(function (t)
                {
                    return 48 + (80 + v * 18) * Math.exp(-t / 0.035)
                })
                return render(0.3,0.8,function (t)
                {
                    return body(t) * Math.exp(-t / 0.08) + 0.7 * low(t) * Math.exp(-t / 0.025)
                })

            case 'ting':
                pitch = note(24 + this.SCALE[v])
                return render(0.35,0.3,function (t)
                {
                    return bell(t,pitch,0.07)
                })

            case 'gem':
                return tune([19,26],0.055,0.11,0.5)

            case 'extra':
                return tune([19,26,31],0.05,0.12,0.5)

            case 'boom':
                low = rumble(function (t)
                {
                    return 200 + (3200 - v * 900) * Math.exp(-t / 0.14)
                })
                body = sweep(function (t)
                {
                    return 34 + 90 * Math.exp(-t / 0.1)
                })
                return render(1.1,0.95,function (t)
                {
                    return low(t) * Math.exp(-t / 0.24) + 0.8 * body(t) * Math.exp(-t / 0.3)
                })

            case 'open':
                return tune([7,12,16,19,24,28],0.06,0.22,0.6)

            case 'tick':
                return render(0.07,0.35,function (t)
                {
                    return sine(980 * t) * Math.exp(-t / 0.018)
                })

            case 'count':
                pitch = note(12 + this.SCALE[v])
                return render(0.09,0.5,function (t)
                {
                    return sine(pitch * t) * Math.exp(-t / 0.03)
                })

            case 'bubble':
                long = 0.06 + 0.014 * ((v * 3) % 8)
                tone = sweep(function (t)
                {
                    return (170 + v * 42) * (1 + 1.5 * Math.pow(t / long,2))
                })
                return render(long,0.45,function (t)
                {
                    return tone(t) * Math.sin(Math.PI * Math.pow(t / long,0.6))
                })

            case 'glitter':
                low = note(12 + this.SCALE[v * 2])
                high = note(19 + this.SCALE[v])
                return render(0.5,0.22,function (t)
                {
                    return bell(t,low,0.1) + 0.5 * bell(t - 0.06,high,0.09)
                })

            case 'diamonds':
                return tune([12,16,19,24,28,31,36,40,43],0.07,0.25,0.6)

            case 'rocks':
                low = rumble(function (t)
                {
                    return 110 + 260 * Math.abs(Math.sin(t * 19))
                })
                return render(1.4,0.9,function (t)
                {
                    return low(t) * _k_.min(1,t / 0.08) * Math.exp(-t / 0.5) * (0.6 + 0.4 * Math.sin(t * 47))
                })

            case 'life':
                return tune([12,16,19,16,19,24],0.1,0.2,0.55)

            case 'start':
                return tune([0,7,12,14,19],0.11,0.25,0.4)

            case 'over':
                return tune([12,8,7,3,0,-12],0.2,0.35,0.55)

        }

    }

    return koalsounds
})()

export default koalsounds;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29hbHNvdW5kcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9rb2Fsc291bmRzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBTSxZQUFBO0lBQVE7SUFBSztJQUFLO0lBQU87SUFBTztJQUFPO0lBQU07SUFBSzs7O0FBRXZELGNBQUQ7Ozs7O0lBRUksWUFBQyxjQUFXLE1BQU0sRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLElBQUksRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxJQUFJLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxNQUFNLEVBQUUsS0FBSyxFQUFFLE1BQU0sRUFBRSxPQUFPLEVBQUUsUUFBUSxFQUFFLFNBQVMsRUFBRSxNQUFNLEVBQUUsS0FBSztJQUNuSixZQUFDLFdBQVcsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRztJQUU5QyxZQUFDLG9CQUFPOztlQUFLLEtBQUssUUFBUSxJQUFFLFNBQU8sVUFBUSxNQUFNLE9BQUssS0FBSyxRQUFRLElBQUUsUUFBTSxVQUFROzs7SUFFbkYsWUFBQyxtQkFBTSxTQUFRLE1BQUs7Ozs7UUFFaEIsUUFBUyxpQkFBUTs7bUJBQU07O1FBQ3ZCLE9BQVMsT0FBTztRQUNoQixTQUFTLE9BQU87UUFDaEIsTUFBUyxPQUFPO1FBQ2hCLFNBQVMsT0FBTztRQUNoQixPQUFTLGdCQUFPOzttQkFBTSxLQUFHLEtBQUcsS0FBSyxLQUFLLElBQUU7O2VBRXhDLE9BQU8sUUFBUSxnQkFBTTs7OztZQUNqQixPQUFRLE9BQU8sS0FBSyxNQUFNO1lBQzFCLFFBQVEsSUFBSTtZQUNaLFFBQVEsSUFBRSxJQUFFLE9BQU8sS0FBSyxXQUFTLElBQUU7bUJBQ25DLEtBQUssTUFBTSxPQUFLLFFBQU0sSUFBRSxPQUFLLEtBQUssTUFBSSxLQUFDLE1BQU07Ozs7SUFFckQsWUFBQyxtQkFBTSxNQUFLOzs7O2dCQUVEOztpQkFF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
