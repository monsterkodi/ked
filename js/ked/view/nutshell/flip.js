var _k_ = {min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isArr: function (o) {return Array.isArray(o)}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, last: function (o) {return o != null ? o.length ? o[o.length-1] : undefined : o}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var flip

import color from "../../theme/color.js"


flip = (function ()
{
    function flip ()
    {}

    flip["LEVELS"] = ['head','body','tail']
    flip["SHADE"] = {head:0,body:1,tail:2}
    flip["HEAD"] = {seq:'head'}
    flip["cache"] = new WeakMap()
    flip["player"] = function (rec)
    {
        return function (run)
        {
            return flip.play(rec,run)
        }
    }

    flip["play"] = function (rec, run)
    {
        var _12_48_

        return (((_12_48_=flip.renders[rec.render]) != null ? _12_48_ : flip.renders.cells))(rec,run)
    }

    flip["renders"] = {cells:function (rec, run)
    {
        return (function() { var r = []; for (var i = 0; i < run.cols; i++){ r.push(i); } return r; }).apply(this).map(function (i)
        {
            return {char:flip.at(rec.glyph,run,i,'glyph'),fg:flip.at(rec.color,run,i,'color')}
        })
    },equalizer:function (rec, run)
    {
        return (function() { var r = []; for (var i = 0; i < run.cols; i++){ r.push(i); } return r; }).apply(this).map(function (i)
        {
            var bars, h, k

            h = (Math.sin(run.step * 0.11 + i * 1.9) + Math.sin(run.step * 0.23 * (1 + i % 3) + i * 0.7) + 2) / 4
            bars = flip.values(rec.glyph,run,i,0,'glyph')
            k = _k_.min(bars.length - 1,parseInt(h * bars.length))
            return {char:bars[k],fg:flip.at(rec.color,run,i,'color',k)}
        })
    },tide:function (rec, run)
    {
        var head, parts

        parts = flip.values(rec.glyph,run,0,0,'glyph')
        head = (run.cols - 1) * (1 - Math.cos(run.step * Math.PI / 30)) / 2
        return (function() { var r = []; for (var i = 0; i < run.cols; i++){ r.push(i); } return r; }).apply(this).map(function (i)
        {
            var k

            k = _k_.max(0,Math.round(parts.length - 1 - Math.abs(i - head) * 5))
            return {char:parts[k],fg:flip.at(rec.color,run,i,'color')}
        })
    }}
    flip["at"] = function (layer, run, i, kind, k)
    {
        var set

        layer = (layer != null ? layer : flip.HEAD)
        k = (k != null ? k : flip.time(layer,run,i))
        set = flip.values(layer,run,i,k,kind)
        return set[flip.index(layer.order,set.length,k)]
    }

    flip["values"] = function (layer, run, i, k, kind)
    {
        var set

        if (kind === 'glyph')
        {
            return flip.pick(layer,flip.sets(layer,flip.glyphSets),i,k)
        }
        set = flip.pick(layer,flip.sets(layer,flip.colorSets),i,k)
        return flip.fade(set.map(function (c)
        {
            return flip.color(c,run.colors)
        }),layer.fade)
    }

    flip["time"] = function (layer, run, i)
    {
        var phase, speed, _53_28_, _55_90_

        if (layer.by === 'cell')
        {
            return i
        }
        if (layer.by === 'edge')
        {
            return run.cols - 1 - i
        }
        speed = ((_53_28_=layer.speed) != null ? _53_28_ : 1)
        if (_k_.isArr(speed))
        {
            speed = speed[0] + (speed[1] - speed[0]) * flip.rand(i * 2 + 1)
        }
        phase = (layer.phase === 'random' ? Math.floor(flip.rand(i * 2) * 997) : i * (((_55_90_=layer.phase) != null ? _55_90_ : 0)))
        return Math.floor(run.step * speed + phase)
    }

    flip["index"] = function (order, n, k)
    {
        var m

        if (n < 2)
        {
            return 0
        }
        if (order === 'reverse')
        {
            return n - 1 - flip.mod(k,n)
        }
        if (order === 'random')
        {
            return Math.floor(flip.rand(k) * n)
        }
        if (order === 'clamp')
        {
            return _k_.max(0,_k_.min(n - 1,k))
        }
        if (order === 'flipflop')
        {
            m = flip.mod(k,2 * n - 2)
            return (m < n ? m : 2 * n - 2 - m)
        }
        return flip.mod(k,n)
    }

    flip["pick"] = function (layer, sets, i, k)
    {
        var p, seed

        p = layer.pick
        if (sets.length < 2 || !(p != null))
        {
            return sets[0]
        }
        if (p === 'cell')
        {
            return sets[i % sets.length]
        }
        if (typeof(p) === 'number')
        {
            return sets[flip.mod(Math.floor(k / p),sets.length)]
        }
        seed = Math.floor(k / sets[0].length) * 101 + i * 7 + 1
        return sets[Math.floor(flip.rand(seed) * sets.length)]
    }

    flip["sets"] = function (layer, split)
    {
        if (!flip.cache.has(layer))
        {
            flip.cache.set(layer,split(layer))
        }
        return flip.cache.get(layer)
    }

    flip["glyphSets"] = function (layer)
    {
        var seq

        seq = layer.seq
        if (_k_.isStr(seq) || flip.isRange(seq))
        {
            seq = [seq]
        }
        return seq.map(function (s)
        {
            return flip.glyphs(s,layer.filter)
        })
    }

    flip["colorSets"] = function (layer)
    {
        var seq

        seq = layer.seq
        if (flip.isColor(seq))
        {
            return [[seq]]
        }
        if (seq.every(function (c)
            {
                return flip.isColor(c)
            }))
        {
            return [seq]
        }
        return seq.map(function (s)
        {
            return (flip.isColor(s) ? [s] : s)
        })
    }

    flip["glyphs"] = function (item, filter)
    {
        var chars

        chars = (_k_.isStr(item) ? [...item] : (function() { var r = []; for (var i = item[0]; i <= item[1]; i++){ r.push(i); } return r; }).apply(this).map(function (c)
        {
            return String.fromCodePoint(c)
        }))
        return (filter ? chars.filter(function (g)
        {
            return filter.test(g)
        }) : chars)
    }

    flip["isRange"] = function (s)
    {
        return _k_.isArr(s) && s.length === 2 && typeof(s[0]) === 'number'
    }

    flip["isColor"] = function (c)
    {
        return _k_.isStr(c) || (_k_.isArr(c) && c.length === 3 && typeof(c[0]) === 'number')
    }

    flip["color"] = function (c, colors)
    {
        return ((flip.SHADE[c] != null) ? colors[flip.SHADE[c]] : color.values(c))
    }

    flip["fade"] = function (set, n)
    {
        var a, b, i, out, s

        if (!(n > 1) || set.length < 2)
        {
            return set
        }
        out = []
        for (i = 0; i < set.length - 1; i++)
        {
            a = set[i]
            b = set[i + 1]
            for (s = 0; s < n; s++)
            {
                out.push(a.map(function (v, j)
                {
                    return Math.round(v + (b[j] - v) * s / n)
                }))
            }
        }
        out.push(_k_.last(set))
        return out
    }

    flip["rand"] = function (n)
    {
        var x

        x = Math.sin(n * 12.9898 + 78.233) * 43758.5453
        return x - Math.floor(x)
    }

    flip["mod"] = function (k, n)
    {
        return ((k % n) + n) % n
    }

    flip["braille"] = function (dots, cols, colors)
    {
        var bits, cell, cells, level, x, y

        bits = [[0x01,0x08],[0x02,0x10],[0x04,0x20],[0x40,0x80]]
        cells = (function() { var r = []; for (var i = 0; i < cols; i++){ r.push(i); } return r; }).apply(this).map(function ()
        {
            return {bits:0,level:colors.length - 1}
        })
        var list = _k_.list(dots)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            x = list[_a_][0]
            y = list[_a_][1]
            level = list[_a_][2]
            cell = cells[parseInt(x / 2)]
            if (!cell || y < 0 || y > 3)
            {
                continue
            }
            cell.bits |= bits[y][x % 2]
            cell.level = _k_.min(cell.level,level)
        }
        return cells.map(function (c)
        {
            return {char:((c.bits ? String.fromCharCode(0x2800 + c.bits) : ' ')),fg:colors[c.level]}
        })
    }

    flip["bake"] = function (cells, frames, play)
    {
        var cs, glyph, i, level

        glyph = []
        level = []
        for (i = 0; i < cells; i++)
        {
            cs = (function() { var r = []; for (var i = 0; i < frames; i++){ r.push(i); } return r; }).apply(this).map(function (f)
            {
                return flip.braille(play(f,i),1,flip.LEVELS)[0]
            })
            glyph.push(cs.map(function (c)
            {
                return c.char
            }).join(''))
            level.push(cs.map(function (c)
            {
                return c.fg
            }))
        }
        return {glyph:glyph,level:level}
    }

    flip["track"] = function (spec, frame, i)
    {
        var dots, gx, k, s, x, y

        dots = []
        for (x = 0; x < 2; x++)
        {
            gx = i * 2 + x
            var list = _k_.list(spec.strands)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                s = list[_a_]
                y = Math.round(1.5 + 1.5 * Math.sin(2 * Math.PI * gx / spec.period + s.phase))
                for (k = 0; k < s.trail; k++)
                {
                    if ((((gx + k * s.dir - frame * s.dir) % s.gap) + s.gap) % s.gap === 0)
                    {
                        dots.push([x,y,_k_.min(k,2)])
                    }
                }
            }
        }
        return dots
    }

    flip["rain"] = function (frame, shade, drops)
    {
        var dots

        dots = flip.falling(0,frame,drops).concat(flip.falling(1,frame + 7,drops))
        return dots.map(function (d)
        {
            return [d[0],d[1],_k_.min(d[2] + shade,2)]
        })
    }

    flip["falling"] = function (x, frame, drops)
    {
        var d, gap, head, len, t, total

        total = 0
        gap = 4
        var list = _k_.list(drops)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            d = list[_a_]
            total += (4 + d.tail) * d.div + gap
        }
        t = flip.mod(frame,total)
        var list1 = _k_.list(drops)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            d = list1[_b_]
            len = (4 + d.tail) * d.div
            if (t < len)
            {
                head = Math.floor(t / d.div)
                return (function() { var r = []; for (var i = 0; i <= d.tail; i++){ r.push(i); } return r; }).apply(this).map(function (k)
                {
                    return [x,head - k,k]
                }).filter(function (p)
                {
                    return p[1] >= 0 && p[1] < 4
                })
            }
            t -= len + gap
            if (t < 0)
            {
                return []
            }
        }
        return []
    }

    return flip
})()

export default flip;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmxpcC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9udXRzaGVsbC9mbGlwLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBa0IsWUFBUjs7O0FBRVQsUUFBRDs7Ozs7SUFFSSxNQUFDLFlBQVMsT0FBTyxPQUFPO0lBQ3hCLE1BQUMsV0FBUSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUs7SUFDNUIsTUFBQyxVQUFRLElBQUk7SUFDYixNQUFDLGNBQVk7SUFFYixNQUFDLHFCQUFROzt5QkFBUTs7bUJBQVEsS0FBSyxLQUFLLElBQUk7Ozs7SUFFdkMsTUFBQyxtQkFBTSxLQUFJOzs7OzBCQUFRLEtBQUssUUFBUSxJQUFJLDZCQUFVLEtBQUssUUFBUSxRQUFPLElBQUk7OztJQUV0RSxNQUFDLGFBRUcsZ0JBQU8sS0FBSTs7c0RBRU4sT0FBSSxJQUFJLGtEQUFNLGNBQUs7O29CQUFNLEtBQUssS0FBSyxHQUFHLElBQUksTUFBTSxJQUFJLEVBQUUsU0FBUyxHQUFHLEtBQUssR0FBRyxJQUFJLE1BQU0sSUFBSSxFQUFFOztNQUUvRixvQkFBVyxLQUFJOztzREFFVixPQUFJLElBQUksa0RBQU0sY0FBSzs7OztZQUNoQixLQUFRLEtBQUssSUFBSSxJQUFJLE9BQUssT0FBTyxJQUFFLE9BQU8sS0FBSyxJQUFJLElBQUksT0FBSyxRQUFNLElBQUUsSUFBRSxLQUFLLElBQUUsT0FBTyxLQUFLO1lBQ3pGLE9BQU8sS0FBSyxPQUFPLElBQUksTUFBTSxJQUFJLEVBQUUsRUFBRTtZQUNyQyxZQUFXLEtBQUssU0FBTyxXQUFNLElBQUUsS0FBSztvQkFDcEMsS0FBSyxLQUFLLEdBQUcsR0FBRyxLQUFLLEdBQUcsSUFBSSxNQUFNLElBQUksRUFBRSxRQUFROztNQUV4RCxlQUFNLEtBQUk7Ozs7UUFFTixRQUFRLEtBQUssT0FBTyxJQUFJLE1BQU0sSUFBSSxFQUFFLEVBQUU7UUFDdEMsUUFBUyxJQUFJLE9BQUssTUFBSSxJQUFFLEtBQUssSUFBSSxJQUFJLE9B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
