var _k_ = {min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var synth


synth = (function ()
{
    function synth ()
    {}

    synth["RATE"] = 44100
    synth["note"] = function (n)
    {
        return 440 * Math.pow(2,n / 12)
    }

    synth["sine"] = function (phase)
    {
        return Math.sin(phase * Math.PI * 2)
    }

    synth["render"] = function (seconds, gain, wave)
    {
        var i, out, t

        out = new Float32Array(Math.floor(seconds * synth.RATE))
        for (i = 0; i < out.length; i++)
        {
            t = i / synth.RATE
            out[i] = wave(t) * _k_.min(1,t / 0.002,(seconds - t) / 0.01)
        }
        return synth.pack(out,gain)
    }

    synth["endless"] = function (seconds, gain, wave)
    {
        var f, i, n, out, seam

        n = Math.floor(seconds * synth.RATE)
        seam = Math.floor(0.25 * synth.RATE)
        out = new Float32Array(n)
        for (i = 0; i < n; i++)
        {
            out[i] = wave(i / synth.RATE)
        }
        for (i = 0; i < seam; i++)
        {
            f = i / seam * Math.PI / 2
            out[i] = out[i] * Math.sin(f) + wave((n + i) / synth.RATE) * Math.cos(f)
        }
        return synth.pack(out,gain)
    }

    synth["stream"] = function (bright, hollow)
    {
        var hum, noise

        noise = synth.rumble(function (t)
        {
            return bright
        })
        hum = synth.soften(hollow)
        return synth.endless(3,0.9,function (t)
        {
            var air

            air = noise(t)
            return air - hum(air)
        })
    }

    synth["pack"] = function (out, gain)
    {
        var data, i, top

        top = 0.0001
        for (i = 0; i < out.length; i++)
        {
            top = _k_.max(top,Math.abs(out[i]))
        }
        data = Buffer.alloc(out.length * 2)
        for (i = 0; i < out.length; i++)
        {
            data.writeInt16LE(Math.round(out[i] / top * gain * 32767),i * 2)
        }
        return data
    }

    synth["rumble"] = function (cutoff)
    {
        var low

        low = 0
        return function (t)
        {
            var c, k

            c = cutoff(t)
            k = 1 - Math.exp(-2 * Math.PI * c / synth.RATE)
            low += (Math.random() * 2 - 1 - low) * k
            return low * Math.sqrt(synth.RATE / c) * 0.2
        }
    }

    synth["soften"] = function (cutoff)
    {
        var k, low

        low = 0
        k = 1 - Math.exp(-2 * Math.PI * cutoff / synth.RATE)
        return function (value)
        {
            return low += (value - low) * k
        }
    }

    synth["sweep"] = function (pitch)
    {
        var phase

        phase = 0
        return function (t)
        {
            phase += pitch(t) / synth.RATE
            return synth.sine(phase)
        }
    }

    synth["bell"] = function (t, f, decay)
    {
        var fall, ring

        if (t < 0)
        {
            return 0
        }
        fall = Math.exp(-t / decay)
        ring = synth.sine(f * t)
        if (f < 5000)
        {
            ring += 0.35 * fall * fall * synth.sine(f * 2.76 * t)
        }
        if (f < 2600)
        {
            ring += 0.2 * Math.pow(fall,4) * synth.sine(f * 5.4 * t)
        }
        return ring * fall
    }

    synth["tune"] = function (notes, gap, decay, gain)
    {
        return synth.render(notes.length * gap + decay * 4,gain,function (t)
        {
            var i, n, sum

            sum = 0
            var list = _k_.list(notes)
            for (i = 0; i < list.length; i++)
            {
                n = list[i]
                if (t >= i * gap)
                {
                    sum += synth.bell(t - i * gap,synth.note(n),decay)
                }
            }
            return sum
        })
    }

    synth["grains"] = function (list)
    {
        var age, g, i, offset, sum, total

        total = 0
        var list = _k_.list(list)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            g = list[_a_]
            total = _k_.max(total,g.at + g.fade * 7)
        }
        sum = new Float32Array(Math.ceil(total * synth.RATE) + 2)
        var list1 = _k_.list(list)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            g = list1[_b_]
            offset = Math.round(g.at * synth.RATE)
            for (i = 0; i < Math.floor(g.fade * 7 * synth.RATE); i++)
            {
                age = i / synth.RATE
                sum[offset + i] += g.loud * synth.sine(g.pitch * age) * Math.exp(-age / g.fade) * _k_.min(1,age / 0.0003)
            }
        }
        return function (t)
        {
            var _108_45_

            return ((_108_45_=sum[Math.round(t * synth.RATE)]) != null ? _108_45_ : 0)
        }
    }

    synth["samples"] = function (kit)
    {
        var count, makers, name, v

        makers = {}
        for (name in kit.VARIANTS)
        {
            count = kit.VARIANTS[name]
            for (v = 0; v < count; v++)
            {
                makers[`${name}${v}`] = synth.maker(kit,name,v)
            }
        }
        return makers
    }

    synth["maker"] = function (kit, name, v)
    {
        return function ()
        {
            var _121_21_, _122_36_

            kit.data = ((_121_21_=kit.data) != null ? _121_21_ : {})
            return kit.data[`${name}${v}`] = ((_122_36_=kit.data[`${name}${v}`]) != null ? _122_36_ : kit.make(name,v))
        }
    }

    synth["variant"] = function (kit, name)
    {
        return `${name}${Math.floor(Math.random() * kit.VARIANTS[name])}`
    }

    return synth
})()

export default synth;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3ludGguanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3V0aWwvc3ludGgua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7QUFDQyxTQUFEOzs7OztJQUVJLE9BQUMsU0FBTTtJQUVQLE9BQUMsbUJBQU07O2VBQUssTUFBSSxLQUFLLElBQUksRUFBRSxJQUFFOzs7SUFFN0IsT0FBQyxtQkFBTTs7ZUFBUyxLQUFLLElBQUksUUFBTSxLQUFLLEtBQUc7OztJQUV2QyxPQUFDLHFCQUFRLFNBQVEsTUFBSzs7OztRQUVsQixVQUFVLGFBQWEsS0FBSyxNQUFNLFVBQVEsTUFBTTthQUU1QyxJQUFLLE9BQUksSUFBSTs7WUFDYixJQUFTLElBQUUsTUFBTTtZQUNqQixJQUFJLEtBQUssS0FBSyxhQUFPLEVBQUUsSUFBRSxPQUFPLFVBQVEsS0FBRzs7ZUFFL0MsTUFBTSxLQUFLLElBQUk7OztJQUVuQixPQUFDLHNCQUFTLFNBQVEsTUFBSzs7OztRQUVuQixJQUFPLEtBQUssTUFBTSxVQUFRLE1BQU07UUFDaEMsT0FBTyxLQUFLLE1BQU0sT0FBSyxNQUFNO1FBQzdCLFVBQVcsYUFBYTthQUVwQixJQUFLLE9BQUk7O1lBQ1QsSUFBSSxLQUFLLEtBQUssSUFBRSxNQUFNOzthQUV0QixJQUFLLE9BQUk7O1lBQ1QsSUFBUyxJQUFFLE9BQUssS0FBSyxLQUFHO1lBQ3hCLElBQUksS0FBSyxJQUFJLEtBQUcsS0FBSyxJQUFJLEtBQUssTUFBTSxJQUFFLEtBQUcsTUFBTSxRQUFNLEtBQUssSUFBSTs7ZUFFbEUsTUFBTSxLQUFLLElBQUk7OztJQUVuQixPQUFDLHFCQUFRLFFBQU87Ozs7UUFFWixRQUFRLE1BQU0saUJBQVE7O21CQUFNOztRQUM1QixNQUFRLE1BQU0sT0FBTztlQUVyQixNQUFNLFFBQVEsRUFBRSxjQUFLOzs7O1lBQ2pCLE1BQU0sTUFBTTttQkFDWixNQUFNLElBQUk7Ozs7SUFFbEIsT0FBQyxtQkFBTSxLQUFJOzs7O1FBRVAsTUFBTTthQUNGLElBQUssT0FBSSxJQUFJOztZQUNiLGNBQVUsSUFBSSxLQUFLLElBQUksSUFBSTs7UUFFL0IsT0FBTyxPQUFPLE1BQU0sSUFBSSxTQUFPO2FBQzNCLElBQUssT0FBSSxJQUFJOztZQUNiLEtBQUssYUFBYSxLQUFLLE1BQU0sSUFBSSxLQUFHLE1BQUksT0FBSyxPQUFPLElBQUU7O2VBQzFEOzs7SUFFSixPQUFDLHFCQUFROzs7O1FBRUwsTUFBTTt5QkFDTDs7OztZQUNHLElBQU8sT0FBTztZQUNkLElBQU8sSUFBRSxLQUFLLElBQUksS0FBRyxLQUFLLEtBQUcsSUFBRSxNQUFNO1lBQ3JDLFFBQVEsS0FBSyxXQUFTLElBQUUsSUFBRSxPQUFLO21CQUMvQixNQUFJLEtBQUssS0FBSyxNQUFNLE9BQUssS0FBRzs7OztJQUVwQyxPQUFDLHFCQUFROzs7O1FBRUwsTUFBTTtRQUNOLElBQU0sSUFBRSxLQUFLLElBQUksS0FBRyxLQUFLLEtBQUcsU0FBTyxNQUFNO3lCQUN4Qzs7bUJBQVUsUUFBUSxRQUFNLE9BQUs7Ozs7SUFFbEMsT0FBQyxvQkFBTzs7OztRQUVKLFFBQVE7eUJBQ1A7O1lBQ0csU0FBUyxNQUFNLEtBQUcsTUFBTTttQkFDeEIsTUFBTSxLQUFLOzs7O0lBRW5CLE9BQUMsbUJBQU0sR0FBRSxHQUFFOzs7O1lBRUEsSUFBSTs7bUJBQVQ7O1FBQ0YsT0FBTyxLQUFLLEtBQUssSUFBRTtRQUNuQixPQUFPLE1BQU0sS0FBSyxJQUFFO1lBQzJCLElBQUk7O1lBQW5ELFFBQVEsT0FBSyxPQUFLLE9BQUssTUFBTSxLQUFLLElBQUUsT0FBSzs7WUFDVyxJQUFJOztZQUF4RCxRQUFRLE1BQUksS0FBSyxJQUFJLEtBQUssS0FBRyxNQUFNLEtBQUssSUFBRSxNQUFJOztlQUM5QyxPQUFLOzs7SUFFVCxPQUFDLG1CQUFNLE9BQU0sS0FBSSxPQUFNOztlQUVuQixNQUFNLE9BQU8sTUFBTSxTQUFPLE1BQUksUUFBTSxFQUFFLGVBQU07Ozs7WUFDeEMsTUFBTTtnQ0FDSztpQkFBTDs7Z0JBQUY7b0JBQ2lELEtBQUssSUFBRTs7b0JBQXhELE9BQU8sTUFBTSxLQUFLLElBQUUsSUFBRSxJQUFJLE1BQU0sS0FBSyxHQUFHOzs7bUJBQzVDOzs7O0lBRVIsT0FBQyxxQkFBUTs7OztRQUVMLFFBQVE7NEJBQ0M7OztZQUFMO1lBQ0EsZ0JBQVksTUFBTSxFQUFFLEtBQUcsRUFBRSxPQUFLOztRQUVsQyxVQUFVLGFBQWEsS0FBSyxLQUFLLFFBQU0sTUFBTSxRQUFNOzZCQUUxQzs7O1lBQUw7WUFDQSxTQUFTLEtBQUssTUFBTSxFQUFFLEtBQUcsTUFBTTtpQkFDM0IsSUFBSyxPQUFJLEtBQUssTUFBTSxFQUFFLE9BQUssSUFBRSxNQUFNOztnQkFDbkMsTUFBTSxJQUFFLE1BQU07Z0JBQ2QsSUFBSSxTQUFPLE1BQU0sRUFBRSxPQUFLLE1BQU0sS0FBSyxFQUFFLFFBQU0sT0FBSyxLQUFLLEtBQUssTUFBSSxFQUFFLGdCQUFVLEVBQUUsTUFBSTs7O3lCQUV2Rjs7Ozs4QkFBTSxJQUFJLEtBQUssTUFBTSxJQUFFLE1BQU0sNkJBQVM7Ozs7SUFFM0MsT0FBQyxzQkFBUzs7OztRQUVOO2FBQ0ksUUFBYyxJQUFJOztZQUFiLFFBQVMsSUFBSTtpQkFDZCxJQUFLLE9BQUk7O2dCQUNULFVBQVUsT0FBTyxPQUFPLE1BQU0sTUFBTSxJQUFJLEtBQUs7OztlQUNyRDs7O0lBRUosT0FBQyxvQkFBTyxLQUFJLE1BQUs7Ozs7OztZQUdULElBQUksa0JBQUosSUFBSTttQkFDSixJQUFJLFFBQVEsT0FBTyxrQkFBbkIsSUFBSSxRQUFRLE9BQU8sMkJBQVEsSUFBSSxLQUFLLEtBQUs7Ozs7SUFFakQsT0FBQyxzQkFBUyxLQUFJOztrQkFBVyxPQUFPLEtBQUssTUFBTSxLQUFLLFdBQVMsSUFBSSxTQUFTOzs7V0ExSHpFOzs7ZUE0SE0ifQ==
