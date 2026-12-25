var _k_ = {min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var koalsounds

import synth from "./synth.js"
let RATE = synth.RATE
let note = synth.note
let sine = synth.sine
let render = synth.render
let stream = synth.stream
let pack = synth.pack
let rumble = synth.rumble
let sweep = synth.sweep
let bell = synth.bell
let tune = synth.tune
let grains = synth.grains


koalsounds = (function ()
{
    function koalsounds ()
    {}

    koalsounds["VARIANTS"] = {start:1,life:1,step:1,dig:1,push:5,thud:3,ting:5,gem:1,boom:2,open:1,extra:1,tick:1,count:8,simmer:1,boil:1,shimmer:1,diamonds:1,rocks:1,over:1}
    koalsounds["SCALE"] = [0,2,4,7,9,12,14,16,19,21,24,26,28,31]
    koalsounds["roll"] = function (seconds, fast, slow, weight)
    {
        var at, f, list, loud, pitch

        list = []
        at = 0
        while (at < seconds)
        {
            f = at / seconds
            loud = (0.6 + 0.4 * Math.random()) * _k_.min(1,0.5 + f * 4) * (1 - 0.5 * f)
            pitch = weight * (0.8 + 0.4 * Math.random())
            list.push({at:at,loud:loud,pitch:pitch,fade:0.022})
            list.push({at:at,loud:loud * 0.5,pitch:pitch * 2.3,fade:0.012})
            list.push({at:at,loud:loud * 0.35,pitch:pitch * 5.7,fade:0.005})
            at += (0.8 + 0.4 * Math.random()) / (fast + (slow - fast) * f)
        }
        return grains(list)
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
        var body, low, pitch, roll

        switch (name)
        {
            case 'step':
                return stream(900,120)

            case 'dig':
                return stream(7000,700)

            case 'push':
                roll = this.roll(0.20,30,32,65)
                low = rumble(function (t)
                {
                    return 130
                })
                return render(0.55,0.4,function (t)
                {
                    return Math.tanh(2.2 * roll(t) + 0.5 * low(t) * _k_.min(1,t / 0.03) * Math.exp(-t / 0.25))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29hbHNvdW5kcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9rb2Fsc291bmRzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBTSxZQUFBO0lBQVE7SUFBSztJQUFLO0lBQUs7SUFBTztJQUFPO0lBQUs7SUFBTztJQUFNO0lBQUs7SUFBSzs7O0FBRXRFLGNBQUQ7Ozs7O0lBRUksWUFBQyxjQUFXLE1BQU0sRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLElBQUksRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxJQUFJLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxNQUFNLEVBQUUsS0FBSyxFQUFFLE1BQU0sRUFBRSxPQUFPLEVBQUUsS0FBSyxFQUFFLFFBQVEsRUFBRSxTQUFTLEVBQUUsTUFBTSxFQUFFLEtBQUs7SUFDMUosWUFBQyxXQUFXLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUc7SUFFOUMsWUFBQyxtQkFBTSxTQUFRLE1BQUssTUFBSzs7OztRQUVyQjtRQUNBLEtBQU87ZUFDRCxLQUFLOztZQUNQLElBQVEsS0FBRztZQUNYLFFBQVMsTUFBSSxNQUFJLEtBQUssb0JBQWMsRUFBRSxNQUFJLElBQUUsTUFBSSxJQUFFLE1BQUk7WUFDdEQsUUFBUSxVQUFRLE1BQUksTUFBSSxLQUFLO1lBQzdCLEtBQUssTUFBSyxHQUFHLEdBQUcsS0FBSyxLQUFVLE1BQU0sTUFBVSxLQUFLO1lBQ3BELEtBQUssTUFBSyxHQUFHLEdBQUcsS0FBSyxPQUFLLElBQUssTUFBTSxRQUFNLElBQUksS0FBSztZQUNwRCxLQUFLLE1BQUssR0FBRyxHQUFHLEtBQUssT0FBSyxLQUFLLE1BQU0sUUFBTSxJQUFJLEtBQUs7WUFDcEQsT0FBTyxNQUFJLE1BQUksS0FBSyxhQUFXLFFBQU0sT0FBSyxRQUFNOztlQUNwRCxPQUFPOzs7SUFFWCxZQUFDLHNCQUFTLFNBQVEsT0FBTSxLQUFJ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
