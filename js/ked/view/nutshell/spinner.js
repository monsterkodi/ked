var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var spinner

import kxk from "../../../kxk.js"
let post = kxk.post

import theme from "../../theme/theme.js"
import color from "../../theme/color.js"

import config from "../../util/config.js"

import view from "../base/view.js"


spinner = (function ()
{
    _k_.extend(spinner, view)
    spinner["SCRIPTS"] = [[0x1000,0x1020],[0x0c15,0x0c39],[0x0b15,0x0b39],[0x0d9a,0x0dc6]]
    spinner["ANIMATION"] = {thinking:'raider',bash:'radar',edit:'bolide',compact:'pulse'}
    spinner["animations"] = {raider:function (a)
    {
        var back, dots, head, i, n, p, w, x, y

        w = a.cols * 2
        n = _k_.max(1,2 * (w - 1))
        p = parseInt(a.step / 2) % n
        head = (p < w ? p : n - p)
        back = (p < w ? -1 : 1)
        dots = []
        for (i = 0; i < 4; i++)
        {
            x = head + back * i
            if (x < 0 || x >= w)
            {
                continue
            }
            for (y = 1; y < 3; y++)
            {
                dots.push([x,y,_k_.min(i,2)])
            }
        }
        return spinner.braille(dots,a.cols,a.colors)
    },kitt:function (a)
    {
        var back, dots, head, i, n, p, w, x, y

        w = a.cols * 2
        n = _k_.max(1,2 * (w - 1))
        p = parseInt(a.step / 2) % n
        head = (p < w ? p : n - p)
        back = (p < w ? -1 : 1)
        dots = []
        for (i = 0; i < 4; i++)
        {
            x = head + back * i
            if (x < 0 || x >= w)
            {
                continue
            }
            for (y = 0; y < 4; y++)
            {
                dots.push([x,y,_k_.min(i,2)])
            }
        }
        return spinner.braille(dots,a.cols,a.colors)
    },bolide:function (a)
    {
        var dots, i, level, path, w, x, y

        w = a.cols * 2
        path = []
        for (x = 0; x < w; x++)
        {
            path.push([x,0])
        }
        for (y = 1; y < 4; y++)
        {
            path.push([w - 1,y])
        }
        for (i = 0; i <= w - 2; i++)
        {
            path.push([w - 2 - i,3])
        }
        for (y = 2; y >= 1; y--)
        {
            path.push([0,y])
        }
        dots = []
        for (i = 0; i < _k_.min(8,path.length); i++)
        {
            ;[x,y] = path[((a.step - i) % path.length + path.length) % path.length]
            level = (i === 0 ? 0 : (i < 4 ? 1 : 2))
            dots.push([x,y,level])
            if (y === 0)
            {
                dots.push([x,1,level])
            }
            else if (y === 3)
            {
                dots.push([x,2,level])
            }
            else if (x === 0)
            {
                dots.push([1,y,level])
            }
            else
            {
                dots.push([x - 1,y,level])
            }
        }
        return spinner.braille(dots,a.cols,a.colors)
    },radar:function (a)
    {
        var behind, dots, front, mid, x, y

        front = a.step * Math.PI / 24
        mid = a.cols - 0.5
        dots = []
        for (x = 0; x < a.cols * 2; x++)
        {
            for (y = 0; y < 4; y++)
            {
                behind = ((front - Math.atan2(y - 1.5,x - mid)) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI)
                if (behind < 0.35)
                {
                    dots.push([x,y,0])
                }
                else if (behind < 1)
                {
                    dots.push([x,y,1])
                }
                else if (behind < 1.8)
                {
                    dots.push([x,y,2])
                }
            }
        }
        return spinner.braille(dots,a.cols,a.colors)
    },equalizer:function (a)
    {
        var bars

        bars = '▁▂▃▄▅▆▇█'
        return (function() { var r = []; for (var i = 0; i < a.cols; i++){ r.push(i); } return r; }).apply(this).map(function (i)
        {
            var h, l

            h = (Math.sin(a.step * 0.11 + i * 1.9) + Math.sin(a.step * 0.23 * (1 + i % 3) + i * 0.7) + 2) / 4
            l = _k_.min(7,parseInt(h * 8))
            return {char:bars[l],fg:a.colors[(l > 5 ? 0 : (l > 2 ? 1 : 2))]}
        })
    },crazy:function (a)
    {
        var pos, _92_27_

        spinner.glyphs = ((_92_27_=spinner.glyphs) != null ? _92_27_ : spinner.SCRIPTS.map(function (span)
        {
            return (function() { var r = []; for (var i = span[0]; i <= span[1]; i++){ r.push(i); } return r; }).apply(this).map(function (c)
            {
                return String.fromCharCode(c)
            }).filter(function (g)
            {
                return /^[\p{L}\p{So}]$/u.test(g)
            })
        }))
        pos = Math.floor(a.step / 4)
        return (function() { var r = []; for (var i = 0; i < a.cols; i++){ r.push(i); } return r; }).apply(this).map(function (i)
        {
            var glyph, k, set

            k = pos + i
            set = spinner.glyphs[Math.floor(k / 24) % spinner.glyphs.length]
            glyph = set[(Math.imul(k,2654435761) >>> 0) % set.length]
            return {char:glyph,fg:a.colors[(i === a.cols - 1 ? 0 : 1)]}
        })
    },tide:function (a)
    {
        var head, parts

        parts = ' ▏▎▍▌▋▊▉█'
        head = (a.cols - 1) * (1 - Math.cos(a.step * Math.PI / 30)) / 2
        return (function() { var r = []; for (var i = 0; i < a.cols; i++){ r.push(i); } return r; }).apply(this).map(function (i)
        {
            var d, level

            d = i - head
            level = _k_.max(0,Math.round(8 - Math.abs(d) * 5))
            return {char:parts[level],fg:a.colors[0]}
        })
    },pulse:function (a)
    {
        var behind, dots, mid, r, span, w, x, y

        w = a.cols * 2
        mid = (w - 1) / 2
        span = Math.ceil(w / 2) + 3
        r = span - (a.step * 0.25) % span
        dots = []
        for (x = 0; x < w; x++)
        {
            behind = r - Math.abs(x - mid)
            if ((0 <= behind && behind < 1))
            {
                for (y = 0; y < 4; y++)
                {
                    dots.push([x,y,0])
                }
            }
            else if ((1 <= behind && behind < 2))
            {
                for (y = 1; y < 3; y++)
                {
                    dots.push([x,y,1])
                }
            }
            else if ((2 <= behind && behind < 3))
            {
                dots.push([x,((x % 2 ? 1 : 2)),2])
            }
        }
        return spinner.braille(dots,a.cols,a.colors)
    },comet:function (a)
    {
        var dots, i, path, w, x, y

        w = a.cols * 2
        path = []
        for (x = 0; x < w; x++)
        {
            path.push([x,0])
        }
        for (y = 1; y < 4; y++)
        {
            path.push([w - 1,y])
        }
        for (i = 0; i <= w - 2; i++)
        {
            path.push([w - 2 - i,3])
        }
        for (y = 2; y >= 1; y--)
        {
            path.push([0,y])
        }
        dots = []
        for (i = 0; i < _k_.min(8,path.length); i++)
        {
            ;[x,y] = path[((a.step - i) % path.length + path.length) % path.length]
            dots.push([x,y,((i === 0 ? 0 : (i < 4 ? 1 : 2)))])
        }
        return spinner.braille(dots,a.cols,a.colors)
    },wave:function (a)
    {
        return spinner.cellular(a,spinner.CELLS.wave,{sync:true})
    },rain:function (a)
    {
        return spinner.cellular(a,spinner.CELLS.rain,{speed:[0.75,1]})
    },rainbands:function (a)
    {
        return spinner.cellular(a,spinner.CELLS.rainbands,{speed:[0.75,1]})
    },dna:function (a)
    {
        return spinner.cellular(a,spinner.CELLS.dna,{sync:true})
    }}
    spinner["CELLS"] = {rain:{frames:40,play:function (frame, i, round)
    {
        return spinner.rainCell(frame,Math.floor(spinner.rand(round * 101 + i * 7 + 1) * 3))
    }},rainbands:{frames:40,play:function (frame, i, round)
    {
        return spinner.rainCell(frame,(round + i) % 3)
    }},dna:{frames:8,play:function (frame, i)
    {
        return spinner.track(spinner.HELIX,frame,i)
    }},wave:{frames:8,play:function (frame, i)
    {
        return spinner.track(spinner.WAVE,frame,i)
    }}}
    spinner["WAVE"] = {period:12,strands:[{dir:1,gap:8,phase:0,trail:4}]}
    spinner["HELIX"] = {period:12,strands:[{dir:1,gap:8,phase:0,trail:4},{dir:1,gap:8,phase:Math.PI,trail:4}]}
    spinner["track"] = function (spec, frame, i)
    {
        var dots, gx, k, s, x, y, _169_82_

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
                    if ((((gx + k * s.dir - (frame - (((_169_82_=s.shift) != null ? _169_82_ : 0))) * s.dir) % s.gap) + s.gap) % s.gap === 0)
                    {
                        dots.push([x,y,_k_.min(k,2)])
                    }
                }
            }
        }
        return dots
    }

    spinner["rainCell"] = function (frame, shade)
    {
        var dots, drops

        drops = [{div:1,tail:2},{div:2,tail:1},{div:3,tail:0}]
        dots = spinner.falling(0,frame,drops).concat(spinner.falling(1,frame + 7,drops))
        return dots.map(function (d)
        {
            return [d[0],d[1],_k_.min(d[2] + shade,2)]
        })
    }

    spinner["rand"] = function (n)
    {
        var x

        x = Math.sin(n * 12.9898 + 78.233) * 43758.5453
        return x - Math.floor(x)
    }

    spinner["falling"] = function (x, frame, drops)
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
        t = ((frame % total) + total) % total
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

    spinner["cellular"] = function (a, cell, opt)
    {
        var dots, factor, frame, i, level, offset, raw, speed, x, y, _200_27_

        speed = ((_200_27_=(opt != null ? opt.speed : undefined)) != null ? _200_27_ : [1,1])
        dots = []
        for (i = 0; i < a.cols; i++)
        {
            offset = ((opt != null ? opt.sync : undefined) ? 0 : Math.floor(spinner.rand(i * 2) * cell.frames))
            factor = ((opt != null ? opt.sync : undefined) ? 1 : speed[0] + (speed[1] - speed[0]) * spinner.rand(i * 2 + 1))
            raw = Math.floor(a.step * factor) + offset
            frame = raw % cell.frames
            var list = _k_.list(cell.play(frame,i,Math.floor(raw / cell.frames)))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                x = list[_a_][0]
                y = list[_a_][1]
                level = list[_a_][2]
                dots.push([i * 2 + x,y,level])
            }
        }
        return spinner.braille(dots,a.cols,a.colors)
    }

    function spinner (screen)
    {
        this["tick"] = this["tick"].bind(this)
        this["draw"] = this["draw"].bind(this)
        this["bg"] = this["bg"].bind(this)
        this["setBusy"] = this["setBusy"].bind(this)
        this["setAction"] = this["setAction"].bind(this)
        this["frame"] = this["frame"].bind(this)
        this["animation"] = this["animation"].bind(this)
        this["animationName"] = this["animationName"].bind(this)
        this["colors"] = this["colors"].bind(this)
        spinner.__super__.constructor.call(this,screen,'nutshell_spinner')
        this.busy = false
        this.action = null
        this.tool = null
        this.mode = null
        this.timer = null
        this.started = Date.now()
        this.step = 0
        this.drawn = []
    }

    spinner["braille"] = function (dots, cols, colors)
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

    spinner["palette"] = function (fg)
    {
        if (_k_.empty(fg))
        {
            return [theme.nutshell.spinnerHead,theme.nutshell.spinnerBody,theme.nutshell.spinnerTail]
        }
        fg = color.values(fg)
        return [fg,color.darken(fg,0.75),color.darken(fg,0.4)]
    }

    spinner["cells"] = function (name, step, cols, colors)
    {
        var _244_34_

        return (((_244_34_=spinner.animations[name]) != null ? _244_34_ : spinner.animations.comet))({step:step,t:step / 30,cols:cols,colors:colors})
    }

    spinner.prototype["colors"] = function ()
    {
        var m

        if (this.action && config.get('nutshell.spinnerFollowsAction',true))
        {
            if (m = theme.message[this.action])
            {
                return [m.symbol,m.fg,color.darken(m.fg)]
            }
        }
        return [theme.nutshell.spinnerHead,theme.nutshell.spinnerBody,theme.nutshell.spinnerTail]
    }

    spinner.prototype["animationName"] = function ()
    {
        var key, name

        var list = [this.mode,(this.tool != null ? this.tool.toLowerCase() : undefined),this.action]
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            key = list[_a_]
            if (!key)
            {
                continue
            }
            name = config.get(`nutshell.spinner.animation.${key}`,spinner.ANIMATION[key])
            if (name)
            {
                return name
            }
        }
        return config.get('nutshell.spinner.animation.thinking',spinner.ANIMATION.thinking)
    }

    spinner.prototype["animation"] = function ()
    {
        var _261_55_

        return ((_261_55_=spinner.animations[this.animationName()]) != null ? _261_55_ : spinner.animations.comet)
    }

    spinner.prototype["frame"] = function ()
    {
        return this.animation()({step:this.step,t:(Date.now() - this.started) / 1000,cols:this.cells.cols,colors:this.colors()})
    }

    spinner.prototype["setAction"] = function (action, tool)
    {
        this.action = action
        this.tool = tool
    }

    spinner.prototype["setBusy"] = function (busy)
    {
        var fps

        busy = busy === true
        this.action = null
        this.tool = null
        if (!busy)
        {
            this.mode = null
        }
        if (busy === this.busy)
        {
            return
        }
        this.busy = busy
        if (this.busy)
        {
            this.started = Date.now()
            fps = _k_.max(1,config.get('nutshell.spinnerFps',30))
            this.timer = setInterval(this.tick,1000 / fps)
            return (typeof this.timer.unref === "function" ? this.timer.unref() : undefined)
        }
        else
        {
            if (this.timer)
            {
                clearInterval(this.timer)
            }
            this.timer = null
            return post.emit('redraw')
        }
    }

    spinner.prototype["bg"] = function ()
    {
        var _285_24_, _285_43_

        return ((_285_43_=(ked != null ? (_285_24_=ked.nutshell) != null ? _285_24_.prompt.bgColor() : undefined : undefined)) != null ? _285_43_ : theme.nutshell.prompt)
    }

    spinner.prototype["draw"] = function ()
    {
        var bg, cell, i

        this.drawn = []
        if (!this.busy || this.hidden() || this.cells.cols < 1)
        {
            return
        }
        bg = this.bg()
        var list = _k_.list(this.frame())
        for (i = 0; i < list.length; i++)
        {
            cell = list[i]
            this.cells.set(i,0,cell.char,cell.fg,bg)
            this.drawn[i] = cell.char
        }
    }

    spinner.prototype["tick"] = function ()
    {
        var bg, cell, i, out, x, y

        if (!this.busy || this.hidden() || this.cells.cols < 1 || _k_.empty((this.drawn)))
        {
            return
        }
        this.step += 1
        bg = color.bg_rgb(this.bg())
        out = ''
        var list = _k_.list(this.frame())
        for (i = 0; i < list.length; i++)
        {
            cell = list[i]
            x = this.cells.x + i
            y = this.cells.y
            if (this.screen.get_char(x,y) !== this.drawn[i])
            {
                continue
            }
            this.screen.set(x,y,cell.char,cell.fg,this.bg())
            this.drawn[i] = cell.char
            out += `\x1b[${y + 1};${x + 1}H` + color.fg_rgb(cell.fg) + bg + cell.char
        }
        if (out.length)
        {
            return this.screen.t.write(`\x1b7${out}\x1b[0m\x1b8`)
        }
    }

    return spinner
})()

export default spinner;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3Bpbm5lci5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9udXRzaGVsbC9zcGlubmVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU07O09BQ0EsWUFBVDtPQUFlLFlBQWY7O09BQ1MsYUFBUjs7T0FDUSxXQUFaOzs7QUFFTixXQUFEOzt3QkFBUztJQVFMLFNBQUMsY0FBVyxPQUFPLFNBQVMsT0FBTyxTQUFTLE9BQU8sU0FBUyxPQUFPO0lBRW5FLFNBQUMsZUFBVyxTQUFTLFNBQVMsS0FBSyxRQUFRLEtBQUssU0FBUyxRQUFRO0lBRWpFLFNBQUMsZ0JBRUcsaUJBQVM7Ozs7UUFFTCxJQUFPLEVBQUUsT0FBSztRQUNkLFlBQVcsRUFBRSxLQUFHLElBQUU7UUFDbEIsYUFBVyxFQUFFLE9BQUssS0FBSztRQUN2QixRQUFPLElBQUksSUFBSSxJQUFJLElBQUU7UUFDckIsUUFBTyxJQUFJLElBQUksS0FBSztRQUNwQjthQUNJLElBQUssT0FBSTs7WUFDVCxJQUFJLE9BQU8sT0FBSztnQkFDSixJQUFJLEtBQUssS0FBSzs7Z0JBQTFCOztpQkFDNkIsSUFBSyxPQUFJOztnQkFBdEMsS0FBSyxNQUFNLEVBQUUsVUFBTSxFQUFFOzs7ZUFDekIsUUFBUSxRQUFRLEtBQUssRUFBRSxLQUFLLEVBQUU7TUFFbEMsZUFBTzs7OztRQUVILElBQU8sRUFBRSxPQUFLO1FBQ2QsWUFBVyxFQUFFLEtBQUcsSUFBRTtRQUNsQixhQUFXLEVBQUUsT0FBSyxLQUFLO1FBQ3ZCLFFBQU8sSUFBSSxJQUFJLElBQUksSUFBRTtRQUNyQixRQUFPLElBQUksSUFBSSxLQUFLO1FBQ3BCO2FBQ0ksSUFBSyxPQUFJOztZQUNULElBQUksT0FBTyxPQUFLO2dCQUNKLElBQUksS0FBSyxLQUFLOztnQkFBMUI7O2lCQUM2QixJQUFLLE9BQUk7O2dCQUF0QyxLQUFLLE1BQU0sRUFBRSxVQUFNLEVBQUU7OztlQUN6QixRQUFRLFFBQVEsS0FBSyxFQUFFLEtBQUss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
