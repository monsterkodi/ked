var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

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
        return spinner.braille(spinner.cometDots(a.step,a.cols),a.cols,a.colors)
    },bolide:function (a)
    {
        var dots, level, x, y

        dots = []
        var list = _k_.list(spinner.cometDots(a.step,a.cols))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            x = list[_a_][0]
            y = list[_a_][1]
            level = list[_a_][2]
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
    },raider:function (a)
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
    }}
    spinner["ANIMATION"] = {thinking:'raider',bash:'comet',edit:'pulse'}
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

    spinner["cometDots"] = function (step, cols)
    {
        var dots, i, path, x, y

        path = spinner.path(cols)
        dots = []
        for (i = 0; i < _k_.min(8,path.length); i++)
        {
            ;[x,y] = path[((step - i) % path.length + path.length) % path.length]
            dots.push([x,y,((i === 0 ? 0 : (i < 4 ? 1 : 2)))])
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
        var _131_55_

        return ((_131_55_=spinner.animations[this.animationName()]) != null ? _131_55_ : spinner.animations.comet)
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
        var _154_24_, _154_43_

        return ((_154_43_=(ked != null ? (_154_24_=ked.nutshell) != null ? _154_24_.prompt.bgColor() : undefined : undefined)) != null ? _154_43_ : theme.nutshell.prompt)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3Bpbm5lci5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9udXRzaGVsbC9zcGlubmVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU07O09BQ0EsWUFBVDtPQUFlLFlBQWY7O09BQ1MsYUFBUjs7T0FDUSxXQUFaOzs7QUFFTixXQUFEOzt3QkFBUztJQVFMLFNBQUMsZ0JBRUcsZ0JBQVE7O2VBQU0sUUFBUSxRQUFRLFFBQVEsVUFBVSxFQUFFLEtBQUssRUFBRSxNQUFNLEVBQUUsS0FBSyxFQUFFO01BRXhFLGlCQUFTOzs7O1FBRUw7NEJBQ21CLFFBQVEsVUFBVSxFQUFFLEtBQUssRUFBRTs7O1lBQXpDO1lBQUU7WUFBRTtZQUNMLEtBQUssTUFBTSxFQUFFLEVBQUU7Z0JBQ1osTUFBSzs7Z0JBQVMsS0FBSyxNQUFNLEVBQUUsRUFBRTs7cUJBQ3hCLE1BQUs7O2dCQUFJLEtBQUssTUFBTSxFQUFFLEVBQUU7O3FCQUN4QixNQUFLOztnQkFBSSxLQUFLLE1BQU0sRUFBRSxFQUFFOzs7O2dCQUNmLEtBQUssTUFBTSxJQUFFLEVBQUUsRUFBRTs7O2VBQ3RDLFFBQVEsUUFBUSxLQUFLLEVBQUUsS0FBSyxFQUFFO01BRWxDLGdCQUFROzs7O1FBRUosSUFBTyxFQUFFLE9BQUs7UUFDZCxPQUFRLElBQUUsS0FBRztRQUNiLEtBQVEsRUFBRSxPQUFLLFNBQVMsS0FBSyxLQUFLLElBQUUsS0FBSztRQUN6QzthQUNJLElBQUssT0FBSTs7WUFDVCxTQUFTLElBQUksS0FBSyxJQUFJLElBQUU7aUJBQ3JCLEtBQUssVUFBQSxTQUFTOztxQkFDUyxJQUFLLE9BQUk7O29CQUEvQixLQUFLLE1BQU0sRUFBRSxFQUFFOzs7c0JBQ1gsS0FBSyxVQUFBLFNBQVM7O3FCQUNJLElBQUssT0FBSTs7b0JBQS9CLEtBQUssTUFBTSxFQUFFLEVBQUU7OztzQkFDWCxLQUFLLFVBQUEsU0FBUzs7Z0JBQ2xCLEtBQUssTUFBTSxJQUFHLElBQUUsSUFBSSxJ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
