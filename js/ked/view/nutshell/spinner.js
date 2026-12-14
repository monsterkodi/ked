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
        var pos, _78_27_

        spinner.glyphs = ((_78_27_=spinner.glyphs) != null ? _78_27_ : spinner.SCRIPTS.map(function (span)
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
    }}
    spinner["BITS"] = [[0x01,0x08],[0x02,0x10],[0x04,0x20],[0x40,0x80]]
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
        this.step = 0
        this.started = Date.now()
        this.timer = null
        this.drawn = []
    }

    spinner["braille"] = function (dots, cols, colors)
    {
        var cell, cells, level, x, y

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
            cell.bits |= spinner.BITS[y][x % 2]
            cell.level = _k_.min(cell.level,level)
        }
        return cells.map(function (c)
        {
            return {char:((c.bits ? String.fromCharCode(0x2800 + c.bits) : ' ')),fg:colors[c.level]}
        })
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
        var _165_55_

        return ((_165_55_=spinner.animations[this.animationName()]) != null ? _165_55_ : spinner.animations.comet)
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
        var _189_24_, _189_43_

        return ((_189_43_=(ked != null ? (_189_24_=ked.nutshell) != null ? _189_24_.prompt.bgColor() : undefined : undefined)) != null ? _189_43_ : theme.nutshell.prompt)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3Bpbm5lci5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9udXRzaGVsbC9zcGlubmVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU07O09BQ0EsWUFBVDtPQUFlLFlBQWY7O09BQ1MsYUFBUjs7T0FDUSxXQUFaOzs7QUFFTixXQUFEOzt3QkFBUztJQVFMLFNBQUMsY0FBVyxPQUFPLFNBQVMsT0FBTyxTQUFTLE9BQU8sU0FBUyxPQUFPO0lBRW5FLFNBQUMsZUFBVyxTQUFTLFNBQVMsS0FBSyxRQUFRLEtBQUssU0FBUyxRQUFRO0lBRWpFLFNBQUMsZ0JBRUcsaUJBQVM7Ozs7UUFFTCxJQUFPLEVBQUUsT0FBSztRQUNkLFlBQVcsRUFBRSxLQUFHLElBQUU7UUFDbEIsYUFBVyxFQUFFLE9BQUssS0FBSztRQUN2QixRQUFPLElBQUksSUFBSSxJQUFJLElBQUU7UUFDckIsUUFBTyxJQUFJLElBQUksS0FBSztRQUNwQjthQUNJLElBQUssT0FBSTs7WUFDVCxJQUFJLE9BQU8sT0FBSztnQkFDSixJQUFJLEtBQUssS0FBSzs7Z0JBQTFCOztpQkFDNkIsSUFBSyxPQUFJOztnQkFBdEMsS0FBSyxNQUFNLEVBQUUsVUFBTSxFQUFFOzs7ZUFDekIsUUFBUSxRQUFRLEtBQUssRUFBRSxLQUFLLEVBQUU7TUFFbEMsaUJBQVM7Ozs7UUFFTCxJQUFPLEVBQUUsT0FBSztRQUNkO2FBQ3dCLElBQUssT0FBSTs7WUFBakMsS0FBSyxNQUFNLEVBQUU7O2FBQ1csSUFBSyxPQUFJOztZQUFqQyxLQUFLLE1BQU0sSUFBRSxFQUFFOzthQUNTLElBQUssUUFBRyxJQUFFOztZQUFsQyxLQUFLLE1BQU0sSUFBRSxJQUFFLEVBQUU7O2FBQ08sSUFBSyxRQUFHOztZQUFoQyxLQUFLLE1BQU0sRUFBRTs7UUFDYjthQUNJLElBQUssZUFBUSxFQUFFLEtBQUs7O2NBQ25CLEVBQUUsS0FBSyxPQUFPLEVBQUUsT0FBSyxLQUFLLEtBQUssU0FBUyxLQUFLLFVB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
