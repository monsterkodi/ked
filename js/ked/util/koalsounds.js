var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }}

var koalsounds

import synth from "./synth.js"
let RATE = synth.RATE
let note = synth.note
let sine = synth.sine
let render = synth.render
let pack = synth.pack
let rumble = synth.rumble
let soften = synth.soften
let sweep = synth.sweep
let bell = synth.bell
let tune = synth.tune


koalsounds = (function ()
{
    function koalsounds ()
    {}

    koalsounds["VARIANTS"] = {start:1,life:1,step:2,dig:6,push:2,thud:3,ting:5,gem:1,boom:2,open:1,extra:1,tick:1,count:8,simmer:1,boil:1,shimmer:1,diamonds:1,rocks:1,over:1}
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

    koalsounds["bubbles"] = function (seconds, count, low, high, short, long)
    {
        var i, loud, n, offset, out, pitch, size, t, tone

        out = new Float32Array(Math.floor(seconds * RATE))
        for (i = 0; i < count; i++)
        {
            pitch = low + (high - low) * Math.random() ** 1.5
            size = short + (long - short) * Math.random()
            loud = 0.3 + 0.7 * Math.random()
            tone = sweep(function (t)
            {
                return pitch * (1 + 1.5 * (t / size) ** 2)
            })
            offset = Math.floor((i + Math.random()) / count * out.length)
            for (n = 0; n < Math.floor(size * RATE); n++)
            {
                t = n / RATE
                out[(offset + n) % out.length] += loud * tone(t) * Math.sin(Math.PI * Math.pow(t / size,0.6))
            }
        }
        return pack(out,0.45)
    }

    koalsounds["shimmer"] = function (seconds, chord, sparkles)
    {
        var fade, i, loud, n, offset, out, pitch, s, t

        out = new Float32Array(Math.floor(seconds * RATE))
        var list = _k_.list(chord)
        for (i = 0; i < list.length; i++)
        {
            n = list[i]
            pitch = Math.round(note(n) * seconds) / seconds
            for (s = 0; s < out.length; s++)
            {
                t = s / RATE
                out[s] += 0.12 * sine(pitch * t) * (0.55 + 0.45 * sine((i + 1) * t,/seconds+i/,chord.length))
            }
        }
        for (i = 0; i < sparkles; i++)
        {
            pitch = note(24 + this.SCALE[Math.floor(Math.random() * 10)])
            fade = 0.05 + 0.08 * Math.random()
            loud = 0.1 + 0.25 * Math.random()
            offset = Math.floor((i + Math.random()) / sparkles * out.length)
            for (s = 0; s < Math.floor(fade * 6 * RATE); s++)
            {
                t = s / RATE
                out[(offset + s) % out.length] += loud * sine(pitch * t) * Math.exp(-t / fade) * _k_.min(1,t / 0.004)
            }
        }
        return pack(out,0.3)
    }

    koalsounds["make"] = function (name, v)
    {
        var body, low, pitch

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

            case 'simmer':
                return this.bubbles(5,16,120,330,0.09,0.2)

            case 'boil':
                return this.bubbles(7,170,200,750,0.04,0.11)

            case 'shimmer':
                return this.shimmer(4,[12,19,24,28],40)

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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29hbHNvdW5kcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9rb2Fsc291bmRzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBTSxZQUFBO0lBQVE7SUFBSztJQUFLO0lBQUs7SUFBTztJQUFLO0lBQU87SUFBTztJQUFNO0lBQUs7OztBQUVqRSxjQUFEOzs7OztJQUVJLFlBQUMsY0FBVyxNQUFNLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxJQUFJLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsTUFBTSxFQUFFLEtBQUssRUFBRSxNQUFNLEVBQUUsT0FBTyxFQUFFLEtBQUssRUFBRSxRQUFRLEVBQUMsU0FBUyxFQUFFLE1BQU0sRUFBRSxLQUFLO0lBQ3pKLFlBQUMsV0FBVyxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHO0lBRTlDLFlBQUMsb0JBQU87O2VBQUssS0FBSyxRQUFRLElBQUUsU0FBTyxVQUFRLE1BQU0sT0FBSyxLQUFLLFFBQVEsSUFBRSxRQUFNLFVBQVE7OztJQUVuRixZQUFDLG1CQUFNLFNBQVEsTUFBSzs7OztRQUVoQixRQUFTLGlCQUFROzttQkFBTTs7UUFDdkIsT0FBUyxPQUFPO1FBQ2hCLFNBQVMsT0FBTztRQUNoQixNQUFTLE9BQU87UUFDaEIsU0FBUyxPQUFPO1FBQ2hCLE9BQVMsZ0JBQU87O21CQUFNLEtBQUcsS0FBRyxLQUFLLEtBQUssSUFBRTs7ZUFFeEMsT0FBTyxRQUFRLGdCQUFNOzs7O1lBQ2pCLE9BQVEsT0FBTyxLQUFLLE1BQU07WUFDMUIsUUFBUSxJQUFJO1lBQ1osUUFBUSxJQUFFLElBQUUsT0FBTyxLQUFLLFdBQVMsSUFBRTttQkFDbkMsS0FBSyxNQUFNLE9BQUssUUFBTSxJQUFFLE9BQUssS0FBSyxNQUFJLEtBQUMsTUFBTTs7OztJQUVyRCxZQUFDLHNCQUFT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
