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
    spinner["SCRIPTS"] = [[0x1000,0x1020],[0x0c15,0x0c39],[0x0b15,0x0b39],[0x0d9a,0x0dc6],[0x1a20,0x1a54],[0x4dc0,0x4dff]]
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
            return {char:glyph,fg:a.colors[(i === a.cols - 1 ? 0 : (i >= a.cols - 3 ? 1 : 2))]}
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
        var _188_24_, _188_43_

        return ((_188_43_=(ked != null ? (_188_24_=ked.nutshell) != null ? _188_24_.prompt.bgColor() : undefined : undefined)) != null ? _188_43_ : theme.nutshell.prompt)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3Bpbm5lci5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9udXRzaGVsbC9zcGlubmVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU07O09BQ0EsWUFBVDtPQUFlLFlBQWY7O09BQ1MsYUFBUjs7T0FDUSxXQUFaOzs7QUFFTixXQUFEOzt3QkFBUztJQVFMLFNBQUMsY0FBVyxPQUFPLFNBQVMsT0FBTyxTQUFTLE9BQU8sU0FBUyxPQUFPLFNBQVMsT0FBTyxTQUFTLE9BQU87SUFFbkcsU0FBQyxlQUFVLFNBQVMsU0FBUyxLQUFLLFFBQVEsS0FBSztJQUUvQyxTQUFDLGdCQUVHLGlCQUFTOzs7O1FBRUwsSUFBTyxFQUFFLE9BQUs7UUFDZCxZQUFXLEVBQUUsS0FBRyxJQUFFO1FBQ2xCLGFBQVcsRUFBRSxPQUFLLEtBQUs7UUFDdkIsUUFBTyxJQUFJLElBQUksSUFBSSxJQUFFO1FBQ3JCLFFBQU8sSUFBSSxJQUFJLEtBQUs7UUFDcEI7YUFDSSxJQUFLLE9BQUk7O1lBQ1QsSUFBSSxPQUFPLE9BQUs7Z0JBQ0osSUFBSSxLQUFLLEtBQUs7O2dCQUExQjs7aUJBQzZCLElBQUssT0FBSTs7Z0JBQXRDLEtBQUssTUFBTSxFQUFFLFVBQU0sRUFBRTs7O2VBQ3pCLFFBQVEsUUFBUSxLQUFLLEVBQUUsS0FBSyxFQUFFO01BRWxDLGlCQUFTOzs7O1FBRUwsSUFBTyxFQUFFLE9BQUs7UUFDZDthQUN3QixJQUFLLE9BQUk7O1lBQWpDLEtBQUssTUFBTSxFQUFFOzthQUNXLElBQUssT0FBSTs7WUFBakMsS0FBSyxNQUFNLElBQUUsRUFBRTs7YUFDUyxJQUFLLFFBQUcsSUFBRTs7WUFBbEMsS0FBSyxNQUFNLElBQUUsSUFBRSxFQUFFOzthQUNPLElBQUssUUFBRzs7WUFBaEMsS0FBSyxNQUFNLEVBQUU7O1FBQ2I7YUFDSSxJQUFLLGVBQVEsRUFBRSxLQUFLOztjQUNuQixFQUFFLEtBQUssT0FBTyxFQUFFLE9BQUssS0FBSyxLQUFLLFNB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
