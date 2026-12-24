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
            var _99_45_

            return ((_99_45_=sum[Math.round(t * synth.RATE)]) != null ? _99_45_ : 0)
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
            var _112_21_, _113_36_

            kit.data = ((_112_21_=kit.data) != null ? _112_21_ : {})
            return kit.data[`${name}${v}`] = ((_113_36_=kit.data[`${name}${v}`]) != null ? _113_36_ : kit.make(name,v))
        }
    }

    synth["variant"] = function (kit, name)
    {
        return `${name}${Math.floor(Math.random() * kit.VARIANTS[name])}`
    }

    return synth
})()

export default synth;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3ludGguanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3V0aWwvc3ludGgua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7QUFDQyxTQUFEOzs7OztJQUVJLE9BQUMsU0FBTTtJQUVQLE9BQUMsbUJBQU07O2VBQUssTUFBSSxLQUFLLElBQUksRUFBRSxJQUFFOzs7SUFFN0IsT0FBQyxtQkFBTTs7ZUFBUyxLQUFLLElBQUksUUFBTSxLQUFLLEtBQUc7OztJQUV2QyxPQUFDLHFCQUFRLFNBQVEsTUFBSzs7OztRQUVsQixVQUFVLGFBQWEsS0FBSyxNQUFNLFVBQVEsTUFBTTthQUU1QyxJQUFLLE9BQUksSUFBSTs7WUFDYixJQUFTLElBQUUsTUFBTTtZQUNqQixJQUFJLEtBQUssS0FBSyxhQUFPLEVBQUUsSUFBRSxPQUFPLFVBQVEsS0FBRzs7ZUFFL0MsTUFBTSxLQUFLLElBQUk7OztJQUVuQixPQUFDLHNCQUFTLFNBQVEsTUFBSzs7OztRQUVuQixJQUFPLEtBQUssTUFBTSxVQUFRLE1BQU07UUFDaEMsT0FBTyxLQUFLLE1BQU0sT0FBSyxNQUFNO1FBQzdCLFVBQVcsYUFBYTthQUVwQixJQUFLLE9BQUk7O1lBQ1QsSUFBSSxLQUFLLEtBQUssSUFBRSxNQUFNOzthQUV0QixJQUFLLE9BQUk7O1lBQ1QsSUFBUyxJQUFFLE9BQUssS0FBSyxLQUFHO1lBQ3hCLElBQUksS0FBSyxJQUFJLEtBQUcsS0FBSyxJQUFJLEtBQUssTUFBTSxJQUFFLEtBQUcsTUFBTSxRQUFNLEtBQUssSUFBSTs7ZUFFbEUsTUFBTSxLQUFLLElBQUk7OztJQUVuQixPQUFDLG1CQUFNLEtBQUk7Ozs7UUFFUCxNQUFNO2FBQ0YsSUFBSyxPQUFJLElBQUk7O1lBQ2IsY0FBVSxJQUFJLEtBQUssSUFBSSxJQUFJOztRQUUvQixPQUFPLE9BQU8sTUFBTSxJQUFJLFNBQU87YUFDM0IsSUFBSyxPQUFJLElBQUk7O1lBQ2IsS0FBSyxhQUFhLEtBQUssTUFBTSxJQUFJLEtBQUcsTUFBSSxPQUFLLE9BQU8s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
