var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var name, rec, spinner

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
    spinner["ANIMATION"] = {thinking:'raider',bash:'kitt',edit:'bolide',compact:'pulse'}
    spinner["FALLBACK"] = 'comet'
    spinner["TOOL"] = {show:[/\b(show|check)\b/i,'critter'],verify:[/\b(confirm|verify)\b/i,'subset'],read:[/\b(read|inspect)\b/i,'tails'],list:[/\b(list|identify)\b/i,'colon'],find:[/\b(find|look|locate)\b/i,'radar'],compile:[/\b(compile|transpile)\b/i],commit:[/\b(commit)\b/i],test:[/\btests?\b/i],run:[/\b(run|running)\b/i,'rain'],WebSearch:['websearch']}
    spinner["animations"] = {raider:function (a)
    {
        var back, dots, head, i, n, p, w, x, y

        w = a.cols * 2
        n = _k_.max(1,2 * (w - 1))
        p = parseInt(a.frame / 2) % n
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
        p = parseInt(a.frame / 2) % n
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
            ;[x,y] = path[((a.frame - i) % path.length + path.length) % path.length]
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

        front = a.frame * Math.PI / 24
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
        r = span - (a.frame * 0.25) % span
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
            ;[x,y] = path[((a.frame - i) % path.length + path.length) % path.length]
            dots.push([x,y,((i === 0 ? 0 : (i < 4 ? 1 : 2)))])
        }
        return flip.braille(dots,a.cols,a.colors)
    }}
    function spinner (screen, name = 'nutshell_spinner', opt = {})
    {
        this.opt = opt
    
        this["tickOut"] = this["tickOut"].bind(this)
        this["tick"] = this["tick"].bind(this)
        this["draw"] = this["draw"].bind(this)
        this["bg"] = this["bg"].bind(this)
        this["setBusy"] = this["setBusy"].bind(this)
        this["animationFrame"] = this["animationFrame"].bind(this)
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
        this.frame = 0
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
        var alias, name, rx, text

        text = (title != null ? title : '')
        var list = _k_.list(spinner.toolRules())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            name = list[_a_][0]
            rx = list[_a_][1]
            alias = list[_a_][2]
            if (name === tool)
            {
                return rx
            }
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
        var _173_34_

        return (((_173_34_=spinner.animations[name]) != null ? _173_34_ : spinner.animations.comet))({step:step,frame:step,t:step / 30,cols:cols,colors:colors})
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
        var _192_55_

        return ((_192_55_=spinner.animations[this.animationName()]) != null ? _192_55_ : spinner.animations.comet)
    }

    spinner.prototype["animationFrame"] = function ()
    {
        return this.animation()({step:this.step,frame:this.frame,t:(Date.now() - this.started) / 1000,cols:this.cells.cols,colors:this.colors()})
    }

    spinner["busy"] = new Set
    spinner["clock"] = null
    spinner["fps"] = function ()
    {
        return _k_.max(1,config.get('nutshell.spinnerFps',30))
    }

    spinner["tickAll"] = function ()
    {
        var out, s, spins, _208_37_

        spins = Array.from(spinner.busy)
        if (_k_.empty(spins))
        {
            return
        }
        if ((ked != null ? typeof ked.frameDue === "function" ? ked.frameDue() : undefined : undefined))
        {
            var list = _k_.list(spins)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                s = list[_a_]
                s.step += ((_208_37_=s.stepSize) != null ? _208_37_ : 1)
                s.frame++
            }
            return
        }
        out = ''
        var list1 = _k_.list(spins)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            s = list1[_b_]
            out += s.tickOut()
        }
        if (!out.length)
        {
            return
        }
        spins[0].screen.t.write(`\x1b7${out}\x1b[0m\x1b8`)
        return (ked != null ? typeof ked.framed === "function" ? ked.framed() : undefined : undefined)
    }

    spinner["startClock"] = function ()
    {
        if (spinner.clock)
        {
            return
        }
        spinner.clock = setInterval(spinner.tickAll,1000 / spinner.fps())
        return (typeof spinner.clock.unref === "function" ? spinner.clock.unref() : undefined)
    }

    spinner["stopClock"] = function ()
    {
        if (spinner.busy.size)
        {
            return
        }
        if (spinner.clock)
        {
            clearInterval(spinner.clock)
        }
        return spinner.clock = null
    }

    spinner.prototype["setBusy"] = function (busy)
    {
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
            this.stepSize = _k_.max(1,Math.round(30 / spinner.fps()))
            spinner.busy.add(this)
            return spinner.startClock()
        }
        else
        {
            spinner.busy.delete(this)
            spinner.stopClock()
            return post.emit('redraw')
        }
    }

    spinner.prototype["bg"] = function ()
    {
        var _250_21_, _250_40_

        if (this.opt.bg)
        {
            return this.opt.bg
        }
        return ((_250_40_=(ked != null ? (_250_21_=ked.nutshell) != null ? _250_21_.prompt.bgColor() : undefined : undefined)) != null ? _250_40_ : theme.nutshell.prompt)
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
        var list = _k_.list(this.animationFrame())
        for (i = 0; i < list.length; i++)
        {
            cell = list[i]
            this.cells.set(i,0,cell.char,cell.fg,bg)
            this.drawn[i] = cell.char
        }
    }

    spinner.prototype["tick"] = function ()
    {
        var out

        out = this.tickOut()
        if (out.length)
        {
            return this.screen.t.write(`\x1b7${out}\x1b[0m\x1b8`)
        }
    }

    spinner.prototype["tickOut"] = function ()
    {
        var bg, cell, i, out, x, y, _269_27_

        if (!this.busy || this.hidden() || this.cells.cols < 1 || _k_.empty((this.drawn)))
        {
            return ''
        }
        this.step += ((_269_27_=this.stepSize) != null ? _269_27_ : 1)
        this.frame++
        bg = color.bg_rgb(this.bg())
        out = ''
        var list = _k_.list(this.animationFrame())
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
        return out
    }

    return spinner
})()

for (name in flips)
{
    rec = flips[name]
    spinner.animations[name] = flip.player(rec)
}
export default spinner;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3Bpbm5lci5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9udXRzaGVsbC9zcGlubmVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU07O09BQ0EsWUFBVDtPQUFlLFlBQWY7O09BQ1MsYUFBUjs7T0FDUSxXQUFaOztPQUNZLFdBQUE7T0FBSyxZQUFBOzs7QUFFdkIsV0FBRDs7d0JBQVM7SUFXTCxTQUFDLGVBQVcsU0FBUyxTQUFTLEtBQUssT0FBTyxLQUFLLFNBQVMsUUFBUTtJQUVoRSxTQUFDLGFBQVU7SUFFWCxTQUFDLFVBQ0csTUFBWSxvQkFBNEIsV0FDeEMsUUFBWSx3QkFBNEIsVUFDeEMsTUFBWSxzQkFBNEIsU0FDeEMsTUFBWSx1QkFBNEIsU0FDeEMsTUFBWSwwQkFBNEIsU0FDeEMsU0FBWSw0QkFDWixRQUFZLGlCQUNaLE1BQVksZUFDWixLQUFZLHFCQUE0QixRQUN4QyxXQUFZO0lBRWhCLFNBQUMsZ0JBRUcsaUJBQVM7Ozs7UUFFTCxJQUFPLEVBQUUsT0FBSztRQUNkLFlBQVcsRUFBRSxLQUFHLElBQUU7UUFDbEIsYUFBVyxFQUFFLFFBQU0sS0FBSztRQUN4QixRQUFPLElBQUksSUFBSSxJQUFJLElBQUU7UUFDckIsUUFBTyxJQUFJLElBQUksS0FBSztRQUNwQjthQUNJLElBQUssT0FBSTs7WUFDVCxJQUFJLE9BQU8sT0FBSztnQkFDSixJQUFJLEtBQUssS0FBSzs7Z0JBQTFCOztpQkFDNkIsSUFBSyxPQUFJOztnQkFBdEMsS0FBSyxNQUFNLEVBQUUsVUFBTSxFQUFFOzs7ZUFDekIsS0FBSyxRQUFRLEtBQUssRUFBRSxLQUFLLEVBQUU7TUFFL0IsZUFBTzs7OztRQUVILElBQU8sRUFBRSxPQUFLO1FBQ2QsWUFBVyxFQUFFLEtBQUcsSUFBRTtRQUNsQixhQUFXLEVBQUUsUUFBTSxLQUFLO1FBQ3hCLFFBQU8sSUFBSSxJQUFJLElBQUksSUFBRTtRQUNyQixRQUFPLElBQUksSUFBSSxLQUFLO1FBQ3BCO2FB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
