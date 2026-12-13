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
    spinner["ANIMATION"] = {thinking:'raider',bash:'radar',edit:'bolide'}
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
    },tide:function (a)
    {
        var fill, front, full, n, parts

        parts = ' ▏▎▍▌▋▊▉█'
        full = a.cols * 8
        n = a.step % (2 * full)
        fill = (n < full ? n : 2 * full - n)
        front = Math.floor(fill / 8)
        return (function() { var r = []; for (var i = 0; i < a.cols; i++){ r.push(i); } return r; }).apply(this).map(function (i)
        {
            var units

            units = _k_.max(0,_k_.min(8,fill - i * 8))
            return {char:parts[units],fg:a.colors[(i >= front - 1 ? 0 : (i >= front - 3 ? 1 : 2))]}
        })
    },pulse:function (a)
    {
        var behind, dots, mid, r, w, x, y

        w = a.cols * 2
        mid = (w - 1) / 2
        r = (a.step * 0.25) % (Math.ceil(w / 2) + 3)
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

        var list = [(this.tool != null ? this.tool.toLowerCase() : undefined),this.action]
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
        var _152_55_

        return ((_152_55_=spinner.animations[this.animationName()]) != null ? _152_55_ : spinner.animations.comet)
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
        var _175_24_, _175_43_

        return ((_175_43_=(ked != null ? (_175_24_=ked.nutshell) != null ? _175_24_.prompt.bgColor() : undefined : undefined)) != null ? _175_43_ : theme.nutshell.prompt)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3Bpbm5lci5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9udXRzaGVsbC9zcGlubmVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU07O09BQ0EsWUFBVDtPQUFlLFlBQWY7O09BQ1MsYUFBUjs7T0FDUSxXQUFaOzs7QUFFTixXQUFEOzt3QkFBUztJQVFMLFNBQUMsZUFBVyxTQUFTLFNBQVMsS0FBSyxRQUFRLEtBQUs7SUFFaEQsU0FBQyxnQkFFRyxpQkFBUzs7OztRQUVMLElBQU8sRUFBRSxPQUFLO1FBQ2QsWUFBVyxFQUFFLEtBQUcsSUFBRTtRQUNsQixhQUFXLEVBQUUsT0FBSyxLQUFLO1FBQ3ZCLFFBQU8sSUFBSSxJQUFJLElBQUksSUFBRTtRQUNyQixRQUFPLElBQUksSUFBSSxLQUFLO1FBQ3BCO2FBQ0ksSUFBSyxPQUFJOztZQUNULElBQUksT0FBTyxPQUFLO2dCQUNKLElBQUksS0FBSyxLQUFLOztnQkFBMUI7O2lCQUM2QixJQUFLLE9BQUk7O2dCQUF0QyxLQUFLLE1BQU0sRUFBRSxVQUFNLEVBQUU7OztlQUN6QixRQUFRLFFBQVEsS0FBSyxFQUFFLEtBQUssRUFBRTtNQUVsQyxpQkFBUzs7OztRQUVMLElBQU8sRUFBRSxPQUFLO1FBQ2Q7YUFDd0IsSUFBSyxPQUFJOztZQUFqQyxLQUFLLE1BQU0sRUFBRTs7YUFDVyxJQUFLLE9BQUk7O1lBQWpDLEtBQUssTUFBTSxJQUFFLEVBQUU7O2FBQ1MsSUFBSyxRQUFHLElBQUU7O1lBQWxDLEtBQUssTUFBTSxJQUFFLElBQUUsRUFBRTs7YUFDTyxJQUFLLFFBQUc7O1lBQWhDLEtBQUssTUFBTSxFQUFFOztRQUNiO2FBQ0ksSUFBSyxlQUFRLEVBQUUsS0FBSzs7Y0FDbkIsRUFBRSxLQUFLLE9BQU8sRUFBRSxPQUFLLEtBQUssS0FBSyxTQUFTLEtBQUssVUFBVSxLQUFLO1lBQzdELFNBQVEsTUFBSyxJQUFJLEtBQUksSUFBSSxJQUFJLElBQUk7WUFDakMsS0FBSyxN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
