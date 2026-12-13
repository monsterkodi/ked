var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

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
    spinner["animations"] = {comet:function (a)
    {
        var dots, i, path, x, y

        path = spinner.path(a.cols)
        dots = []
        for (i = 0; i < _k_.min(8,path.length); i++)
        {
            ;[x,y] = path[((a.step - i) % path.length + path.length) % path.length]
            dots.push([x,y,((i === 0 ? 0 : (i < 4 ? 1 : 2)))])
        }
        return spinner.braille(dots,a.cols,a.colors)
    },wave:function (a)
    {
        var dots, h, level, x, y

        dots = []
        for (x = 0; x < a.cols * 2; x++)
        {
            h = 1 + Math.round(1.5 + 1.5 * Math.sin(x * 0.7 - a.step * 0.2))
            level = (h === 4 ? 0 : (h === 3 ? 1 : 2))
            for (y = 4 - h; y < 4; y++)
            {
                dots.push([x,y,level])
            }
        }
        return spinner.braille(dots,a.cols,a.colors)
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
    }}
    spinner["ANIMATION"] = {thinking:'comet',bash:'wave',edit:'pulse'}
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

    spinner["path"] = function (cols)
    {
        var dots, i, w, x, y

        w = cols * 2
        dots = []
        for (x = 0; x < w; x++)
        {
            dots.push([x,0])
        }
        for (y = 1; y < 4; y++)
        {
            dots.push([w - 1,y])
        }
        for (i = 0; i <= w - 2; i++)
        {
            dots.push([w - 2 - i,3])
        }
        for (y = 2; y >= 1; y--)
        {
            dots.push([0,y])
        }
        return dots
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
        var _100_55_

        return ((_100_55_=spinner.animations[this.animationName()]) != null ? _100_55_ : spinner.animations.comet)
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
        var _123_24_, _123_43_

        return ((_123_43_=(ked != null ? (_123_24_=ked.nutshell) != null ? _123_24_.prompt.bgColor() : undefined : undefined)) != null ? _123_43_ : theme.nutshell.prompt)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3Bpbm5lci5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9udXRzaGVsbC9zcGlubmVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU07O09BQ0EsWUFBVDtPQUFlLFlBQWY7O09BQ1MsYUFBUjs7T0FDUSxXQUFaOzs7QUFFTixXQUFEOzt3QkFBUztJQVFMLFNBQUMsZ0JBRUcsZ0JBQVE7Ozs7UUFFSixPQUFPLFFBQVEsS0FBSyxFQUFFO1FBQ3RCO2FBQ0ksSUFBSyxlQUFRLEVBQUUsS0FBSzs7Y0FDbkIsRUFBRSxLQUFLLE9BQU8sRUFBRSxPQUFLLEtBQUssS0FBSyxTQUFTLEtBQUssVUFBVSxLQUFLO1lBQzdELEtBQUssTUFBTSxFQUFFLElBQUcsTUFBSyxJQUFJLEtBQUksSUFBSSxJQUFJLElBQUk7O2VBQzdDLFFBQVEsUUFBUSxLQUFLLEVBQUUsS0FBSyxFQUFFO01BRWxDLGVBQU87Ozs7UUFFSDthQUNJLElBQUssT0FBSSxFQUFFLE9BQUs7O1lBQ2hCLElBQUksSUFBSSxLQUFLLE1BQU0sTUFBTSxNQUFNLEtBQUssSUFBSSxJQUFFLE1BQU0sRUFBRSxPQUFLO1lBQ3ZELFNBQVEsTUFBSyxJQUFJLEtBQUksTUFBSyxJQUFJLElBQUk7aUJBQ1IsSUFBSyxJQUFFLE9BQUk7O2dCQUFyQyxLQUFLLE1BQU0sRUFBRSxFQUFFOzs7ZUFDbkIsUUFBUSxRQUFRLEtBQUssRUFBRSxLQUFLLEVBQUU7TUFFbEMsZ0JBQVE7Ozs7UUFFSixJQUFPLEVBQUUsT0FBSztRQUNkLE9BQVEsSUFBRSxLQUFHO1FBQ2IsS0FBUSxFQUFFLE9BQUssU0FBUyxLQUFLLEtBQUssSUFBRSxLQUFLO1FBQ3pDO2FBQ0ksSUFBSyxPQUFJOztZQUNULFNBQVMsSUFBSSxLQUFLLElBQUksSUFBRTtpQkFDckIsS0FBSyxVQUFBLFNBQVM7O3FCQUNTLElBQUssT0FBSTs7b0JBQS9CLEtBQUssTUFBTSxFQUFFLEVBQUU7OztzQkFDWCxLQUFLLFVBQUEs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
