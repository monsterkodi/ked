var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var anim, name, rec, rx, spinner, toolAnim

import kxk from "../../../kxk.js"
let post = kxk.post

import theme from "../../theme/theme.js"
import color from "../../theme/color.js"

import config from "../../util/config.js"

import view from "../base/view.js"

import flip from "./flip.js"
import flips from "./flips.js"


spinner = (function ()
{
    _k_.extend(spinner, view)
    spinner["ANIMATION"] = {thinking:'raider',bash:'radar',edit:'bolide',compact:'pulse'}
    spinner["FALLBACK"] = 'comet'
    spinner["TOOL"] = {toolTest:[/\btests?\b/i,'square'],toolRead:[/\b(read|inspect)\b/i,'colon'],toolFind:[/\b(find|look)\b/i,'radar'],commit:[/\b(commit)\b/i]}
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
        return flip.braille(dots,a.cols,a.colors)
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
        return flip.braille(dots,a.cols,a.colors)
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
        return flip.braille(dots,a.cols,a.colors)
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
        return flip.braille(dots,a.cols,a.colors)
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
        return flip.braille(dots,a.cols,a.colors)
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
        return flip.braille(dots,a.cols,a.colors)
    }}
    function spinner (screen, name = 'nutshell_spinner', opt = {})
    {
        this.opt = opt
    
        this["tick"] = this["tick"].bind(this)
        this["draw"] = this["draw"].bind(this)
        this["bg"] = this["bg"].bind(this)
        this["setBusy"] = this["setBusy"].bind(this)
        this["setAction"] = this["setAction"].bind(this)
        this["frame"] = this["frame"].bind(this)
        this["animation"] = this["animation"].bind(this)
        this["animationName"] = this["animationName"].bind(this)
        this["colors"] = this["colors"].bind(this)
        spinner.__super__.constructor.call(this,screen,name)
        this.busy = false
        this.action = null
        this.tool = null
        this.mode = null
        this.timer = null
        this.started = Date.now()
        this.step = 0
        this.drawn = []
    }

    spinner["toolRules"] = function ()
    {
        var name, own, rule, rules, rx

        rules = []
        own = config.get('nutshell.spinner.tool',{})
        for (name in own)
        {
            rx = own[name]
            try
            {
                rules.push([name,((_k_.isStr(rx) ? new RegExp(rx,'i') : rx))])
            }
            catch (err)
            {
                continue
            }
        }
        for (name in spinner.TOOL)
        {
            rule = spinner.TOOL[name]
            if (!(own[name] != null))
            {
                rules.push([name,rule[0],rule[1]])
            }
        }
        return rules
    }

    spinner["toolAnimation"] = function (title, tool, type)
    {
        var alias, key, name, rx, text

        text = (title != null ? title : '')
        var list = _k_.list(spinner.toolRules())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            name = list[_a_][0]
            rx = list[_a_][1]
            alias = list[_a_][2]
            if (!(rx instanceof RegExp) || !rx.test(text))
            {
                continue
            }
            if (spinner.animations[name])
            {
                return name
            }
            if (alias && spinner.animations[alias])
            {
                return alias
            }
        }
        var list1 = [(tool != null ? tool.toLowerCase() : undefined),type]
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            key = list1[_b_]
            if (!key)
            {
                continue
            }
            name = config.get(`nutshell.spinner.animation.${key}`,spinner.ANIMATION[key])
            if (name && spinner.animations[name])
            {
                return name
            }
        }
        return spinner.FALLBACK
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
        var _168_34_

        return (((_168_34_=spinner.animations[name]) != null ? _168_34_ : spinner.animations.comet))({step:step,t:step / 30,cols:cols,colors:colors})
    }

    spinner.prototype["colors"] = function ()
    {
        var m

        if (this.opt.colors)
        {
            return this.opt.colors
        }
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

        if (this.opt.animation)
        {
            return this.opt.animation
        }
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
        var _187_55_

        return ((_187_55_=spinner.animations[this.animationName()]) != null ? _187_55_ : spinner.animations.comet)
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
        var _214_21_, _214_40_

        if (this.opt.bg)
        {
            return this.opt.bg
        }
        return ((_214_40_=(ked != null ? (_214_21_=ked.nutshell) != null ? _214_21_.prompt.bgColor() : undefined : undefined)) != null ? _214_40_ : theme.nutshell.prompt)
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

for (name in flips)
{
    rec = flips[name]
    spinner.animations[name] = flip.player(rec)
}
var list = _k_.list(spinner.TOOL)
for (rx = 0; rx < list.length; rx++)
{
    toolAnim = list[rx]
    anim = spinner.animations[animName]
    if (rx[1] && anim)
    {
        spinner.animations[toolAnim] = anim
    }
}
export default spinner;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3Bpbm5lci5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9udXRzaGVsbC9zcGlubmVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU07O09BQ0EsWUFBVDtPQUFlLFlBQWY7O09BQ1MsYUFBUjs7T0FDUSxXQUFaOztPQUNZLFdBQUE7T0FBSyxZQUFBOzs7QUFFdkIsV0FBRDs7d0JBQVM7SUFXTCxTQUFDLGVBQVcsU0FBUyxTQUFTLEtBQUssUUFBUSxLQUFLLFNBQVMsUUFBUTtJQUVqRSxTQUFDLGFBQVU7SUFFWCxTQUFDLFVBQ0csVUFBVyxjQUFzQixVQUNqQyxVQUFXLHNCQUFzQixTQUNqQyxVQUFXLG1CQUFzQixTQUNqQyxRQUFXO0lBRWYsU0FBQyxnQkFFRyxpQkFBUzs7OztRQUVMLElBQU8sRUFBRSxPQUFLO1FBQ2QsWUFBVyxFQUFFLEtBQUcsSUFBRTtRQUNsQixhQUFXLEVBQUUsT0FBSyxLQUFLO1FBQ3ZCLFFBQU8sSUFBSSxJQUFJLElBQUksSUFBRTtRQUNyQixRQUFPLElBQUksSUFBSSxLQUFLO1FBQ3BCO2FBQ0ksSUFBSyxPQUFJOztZQUNULElBQUksT0FBTyxPQUFLO2dCQUNKLElBQUksS0FBSyxLQUFLOztnQkFBMUI7O2lCQUM2QixJQUFLLE9BQUk7O2dCQUF0QyxLQUFLLE1BQU0sRUFBRSxVQUFNLEVBQUU7OztlQUN6QixLQUFLLFFBQVEsS0FBSyxFQUFFLEtBQUssRUFBRTtNQUUvQixlQUFPOzs7O1FBRUgsSUFBTyxFQUFFLE9BQUs7UUFDZCxZQUFXLEVBQUUsS0FBRyxJQUFFO1FBQ2xCLGFBQVcsRUFBRSxPQUFLLEtBQUs7UUFDdkIsUUFBTyxJQUFJLElBQUksSUFBSSxJQUFFO1FBQ3JCLFFBQU8sSUFBSSxJQUFJLEtBQUs7UUFDcEI7YUFDSSxJQUFLLE9BQUk7O1lBQ1QsSUFBSSxPQUFPLE9BQUs7Z0JBQ0osSUFBSSxLQUFLLEtBQUs7O2dCQUExQjs7aUJBQzZCLElBQUssT0FBSTs7Z0JBQXRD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
