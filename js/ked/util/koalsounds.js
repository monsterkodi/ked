var _k_ = {min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var koalsounds


koalsounds = (function ()
{
    function koalsounds ()
    {}

    koalsounds["RATE"] = 44100
    koalsounds["VARIANTS"] = {start:1,life:1,step:2,dig:6,push:2,thud:3,ting:5,gem:1,boom:2,open:1,extra:1,tick:1,count:8,bubble:8,glitter:6,diamonds:1,rocks:1,over:1}
    koalsounds["SCALE"] = [0,2,4,7,9,12,14,16,19,21,24,26,28,31]
    koalsounds["data"] = {}
    koalsounds["note"] = function (n)
    {
        return 440 * Math.pow(2,n / 12)
    }

    koalsounds["sine"] = function (phase)
    {
        return Math.sin(phase * Math.PI * 2)
    }

    koalsounds["render"] = function (seconds, gain, wave)
    {
        var data, fade, i, n, out, t, top

        n = Math.floor(seconds * this.RATE)
        out = new Float32Array(n)
        top = 0.0001
        for (i = 0; i < n; i++)
        {
            t = i / this.RATE
            fade = _k_.min(1,t / 0.002,(seconds - t) / 0.01)
            out[i] = wave(t) * fade
            top = _k_.max(top,Math.abs(out[i]))
        }
        data = Buffer.alloc(n * 2)
        for (i = 0; i < n; i++)
        {
            data.writeInt16LE(Math.round(out[i] / top * gain * 32767),i * 2)
        }
        return data
    }

    koalsounds["rumble"] = function (cutoff)
    {
        var low

        low = 0
        return (function (t)
        {
            var c, k

            c = cutoff(t)
            k = 1 - Math.exp(-2 * Math.PI * c / this.RATE)
            low += (Math.random() * 2 - 1 - low) * k
            return low * Math.sqrt(this.RATE / c) * 0.2
        }).bind(this)
    }

    koalsounds["sweep"] = function (pitch)
    {
        var phase

        phase = 0
        return (function (t)
        {
            phase += pitch(t) / this.RATE
            return this.sine(phase)
        }).bind(this)
    }

    koalsounds["bell"] = function (t, f, decay)
    {
        var fall, ring

        if (t < 0)
        {
            return 0
        }
        fall = Math.exp(-t / decay)
        ring = this.sine(f * t)
        if (f < 5000)
        {
            ring += 0.35 * fall * fall * this.sine(f * 2.76 * t)
        }
        if (f < 2600)
        {
            ring += 0.2 * Math.pow(fall,4) * this.sine(f * 5.4 * t)
        }
        return ring * fall
    }

    koalsounds["tune"] = function (notes, gap, decay, gain)
    {
        return this.render(notes.length * gap + decay * 4,gain,(function (t)
        {
            var i, n, sum

            sum = 0
            var list = _k_.list(notes)
            for (i = 0; i < list.length; i++)
            {
                n = list[i]
                if (t >= i * gap)
                {
                    sum += this.bell(t - i * gap,this.note(n),decay)
                }
            }
            return sum
        }).bind(this))
    }

    koalsounds["tread"] = function (t)
    {
        return Math.exp(-(((t - 0.035) / 0.018) ** 2)) + 0.75 * Math.exp(-(((t - 0.09) / 0.024) ** 2))
    }

    koalsounds["soften"] = function (cutoff)
    {
        var k, low

        low = 0
        k = 1 - Math.exp(-2 * Math.PI * cutoff / this.RATE)
        return function (value)
        {
            return low += (value - low) * k
        }
    }

    koalsounds["sand"] = function (seconds, gain, bright)
    {
        var body, grains, hum, noise, soft, softer

        noise = this.rumble(function (t)
        {
            return bright
        })
        soft = this.soften(bright)
        softer = this.soften(bright)
        hum = this.soften(180)
        grains = this.soften(70)
        body = this.sweep(function (t)
        {
            return 95 + 50 * Math.exp(-t / 0.04)
        })
        return this.render(seconds,gain,(function (t)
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
        var body, long, low, tone

        switch (name)
        {
            case 'step':
                low = this.rumble(function (t)
                {
                    return 1400 + v * 500
                })
                return this.render(0.03,0.18,function (t)
                {
                    return low(t) * Math.exp(-t / 0.008)
                })

            case 'dig':
                return this.sand(0.16,0.24,Math.random() * 500 + 800 + v * 120)

            case 'push':
                low = this.rumble(function (t)
                {
                    return 420 + v * 120
                })
                return this.render(0.2,0.45,function (t)
                {
                    return low(t) * Math.sin(Math.PI * t / 0.2) * (0.55 + 0.45 * Math.sin(t * 240))
                })

            case 'thud':
                low = this.rumble(function (t)
                {
                    return 500
                })
                body = this.sweep(function (t)
                {
                    return 48 + (80 + v * 18) * Math.exp(-t / 0.035)
                })
                return this.render(0.3,0.8,function (t)
                {
                    return body(t) * Math.exp(-t / 0.08) + 0.7 * low(t) * Math.exp(-t / 0.025)
                })

            case 'ting':
                return this.render(0.35,0.3,(function (t)
                {
                    return this.bell(t,this.note(24 + this.SCALE[v]),0.07)
                }).bind(this))

            case 'gem':
                return this.tune([19,26],0.055,0.11,0.5)

            case 'extra':
                return this.tune([19,26,31],0.05,0.12,0.5)

            case 'boom':
                low = this.rumble(function (t)
                {
                    return 200 + (3200 - v * 900) * Math.exp(-t / 0.14)
                })
                body = this.sweep(function (t)
                {
                    return 34 + 90 * Math.exp(-t / 0.1)
                })
                return this.render(1.1,0.95,function (t)
                {
                    return low(t) * Math.exp(-t / 0.24) + 0.8 * body(t) * Math.exp(-t / 0.3)
                })

            case 'open':
                return this.tune([7,12,16,19,24,28],0.06,0.22,0.6)

            case 'tick':
                return this.render(0.07,0.35,(function (t)
                {
                    return this.sine(980 * t) * Math.exp(-t / 0.018)
                }).bind(this))

            case 'count':
                return this.render(0.09,0.5,(function (t)
                {
                    return this.sine(this.note(12 + this.SCALE[v]) * t) * Math.exp(-t / 0.03)
                }).bind(this))

            case 'bubble':
                long = 0.06 + 0.014 * ((v * 3) % 8)
                tone = this.sweep(function (t)
                {
                    return (170 + v * 42) * (1 + 1.5 * Math.pow(t / long,2))
                })
                return this.render(long,0.45,function (t)
                {
                    return tone(t) * Math.sin(Math.PI * Math.pow(t / long,0.6))
                })

            case 'glitter':
                return this.render(0.5,0.22,(function (t)
                {
                    return this.bell(t,this.note(12 + this.SCALE[v * 2]),0.1) + 0.5 * this.bell(t - 0.06,this.note(19 + this.SCALE[v]),0.09)
                }).bind(this))

            case 'diamonds':
                return this.tune([12,16,19,24,28,31,36,40,43],0.07,0.25,0.6)

            case 'rocks':
                low = this.rumble(function (t)
                {
                    return 110 + 260 * Math.abs(Math.sin(t * 19))
                })
                return this.render(1.4,0.9,function (t)
                {
                    return low(t) * _k_.min(1,t / 0.08) * Math.exp(-t / 0.5) * (0.6 + 0.4 * Math.sin(t * 47))
                })

            case 'life':
                return this.tune([12,16,19,16,19,24],0.1,0.2,0.55)

            case 'start':
                return this.tune([0,7,12,14,19],0.11,0.25,0.4)

            case 'over':
                return this.tune([12,8,7,3,0,-12],0.2,0.35,0.55)

        }

    }

    koalsounds["samples"] = function ()
    {
        var count, makers, name, v

        makers = {}
        for (name in this.VARIANTS)
        {
            count = this.VARIANTS[name]
            for (v = 0; v < count; v++)
            {
                makers[`${name}${v}`] = this.maker(name,v)
            }
        }
        return makers
    }

    koalsounds["maker"] = function (name, v)
    {
        return (function ()
        {
            var _166_46_

            return this.data[`${name}${v}`] = ((_166_46_=this.data[`${name}${v}`]) != null ? _166_46_ : this.make(name,v))
        }).bind(this)
    }

    return koalsounds
})()

export default koalsounds;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia29hbHNvdW5kcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9rb2Fsc291bmRzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O0FBQ0MsY0FBRDs7Ozs7SUFFSSxZQUFDLFNBQVU7SUFDWCxZQUFDLGNBQVcsTUFBTSxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLElBQUksRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLE1BQU0sRUFBRSxLQUFLLEVBQUUsTUFBTSxFQUFFLE9BQU8sRUFBRSxRQUFRLEVBQUUsU0FBUyxFQUFFLE1BQU0sRUFBRSxLQUFLO0lBQ25KLFlBQUMsV0FBVyxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHO0lBRTlDLFlBQUM7SUFFRCxZQUFDLG1CQUFNOztlQUFLLE1BQUksS0FBSyxJQUFJLEVBQUUsSUFBRTs7O0lBRTdCLFlBQUMsbUJBQU07O2VBQVMsS0FBSyxJQUFJLFFBQU0sS0FBSyxLQUFHOzs7SUFJdkMsWUFBQyxxQkFBUSxTQUFRLE1BQUs7Ozs7UUFFbEIsSUFBTSxLQUFLLE1BQU0sVUFBUSxLQUFDO1FBQzFCLFVBQVUsYUFBYTtRQUN2QixNQUFNO2FBRUYsSUFBSyxPQUFJOztZQUNULElBQVMsSUFBRSxLQUFDO1lBQ1osZUFBYSxFQUFFLElBQUUsT0FBTyxVQUFRLEtBQUc7WUFDbkMsSUFBSSxLQUFLLEtBQUssS0FBRztZQUNqQixjQUFhLElBQUksS0FBSyxJQUFJLElBQUk7O1FBRWxDLE9BQU8sT0FBTyxNQUFNLElBQUU7YUFDbEIsSUFBSyxPQUFJOztZQUNULEtBQUssYUFBYSxLQUFLLE1BQU0sSUFBSSxLQUFHLE1BQUksT0FBSyxPQUFPLElBQUU7O2VBQzFEOzs7SUFFSixZQUFDLHFCQUFROzs7O1FBRUwsTUFBTTswQkFDTDs7OztZQUNHLElBQU8sT0FBTztZQUNkLElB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
