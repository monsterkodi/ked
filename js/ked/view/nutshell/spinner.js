var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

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
    spinner["LENGTH"] = 8
    spinner["BITS"] = [[0x01,0x08],[0x02,0x10],[0x04,0x20],[0x40,0x80]]
    function spinner (screen)
    {
        this["tick"] = this["tick"].bind(this)
        this["draw"] = this["draw"].bind(this)
        this["bg"] = this["bg"].bind(this)
        this["setBusy"] = this["setBusy"].bind(this)
        this["setAction"] = this["setAction"].bind(this)
        this["colors"] = this["colors"].bind(this)
        spinner.__super__.constructor.call(this,screen,'nutshell_spinner')
        this.busy = false
        this.action = null
        this.step = 0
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

    spinner["frame"] = function (step, cols)
    {
        var cell, cells, i, path, x, y

        path = spinner.path(cols)
        cells = (function() { var r = []; for (var i = 0; i < cols; i++){ r.push(i); } return r; }).apply(this).map(function ()
        {
            return {bits:0,age:null}
        })
        for (i = 0; i < _k_.min(spinner.LENGTH,path.length); i++)
        {
            ;[x,y] = path[((step - i) % path.length + path.length) % path.length]
            cell = cells[parseInt(x / 2)]
            cell.bits |= spinner.BITS[y][x % 2]
            if (!(cell.age != null))
            {
                cell.age = i
            }
        }
        return cells.map(function (c)
        {
            return {char:((c.bits ? String.fromCharCode(0x2800 + c.bits) : ' ')),age:c.age}
        })
    }

    spinner["colorOf"] = function (age, colors)
    {
        if (age === 0)
        {
            return colors[0]
        }
        if (age < spinner.LENGTH / 2)
        {
            return colors[1]
        }
        return colors[2]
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

    spinner.prototype["setAction"] = function (action)
    {
        this.action = action
    }

    spinner.prototype["setBusy"] = function (busy)
    {
        var fps

        busy = busy === true
        this.action = null
        if (busy === this.busy)
        {
            return
        }
        this.busy = busy
        if (this.busy)
        {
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
        var _76_24_, _76_43_

        return ((_76_43_=(ked != null ? (_76_24_=ked.nutshell) != null ? _76_24_.prompt.bgColor() : undefined : undefined)) != null ? _76_43_ : theme.nutshell.prompt)
    }

    spinner.prototype["draw"] = function ()
    {
        var bg, cell, colors, i

        this.drawn = []
        if (!this.busy || this.hidden() || this.cells.cols < 1)
        {
            return
        }
        bg = this.bg()
        colors = this.colors()
        var list = _k_.list(spinner.frame(this.step,this.cells.cols))
        for (i = 0; i < list.length; i++)
        {
            cell = list[i]
            this.cells.set(i,0,cell.char,spinner.colorOf(cell.age,colors),bg)
            this.drawn[i] = cell.char
        }
    }

    spinner.prototype["tick"] = function ()
    {
        var bg, cell, colors, fg, i, out, x, y

        if (!this.busy || this.hidden() || this.cells.cols < 1 || _k_.empty((this.drawn)))
        {
            return
        }
        this.step += 1
        bg = color.bg_rgb(this.bg())
        colors = this.colors()
        out = ''
        var list = _k_.list(spinner.frame(this.step,this.cells.cols))
        for (i = 0; i < list.length; i++)
        {
            cell = list[i]
            x = this.cells.x + i
            y = this.cells.y
            if (this.screen.get_char(x,y) !== this.drawn[i])
            {
                continue
            }
            fg = spinner.colorOf(cell.age,colors)
            this.screen.set(x,y,cell.char,fg,this.bg())
            this.drawn[i] = cell.char
            out += `\x1b[${y + 1};${x + 1}H` + color.fg_rgb(fg) + bg + cell.char
        }
        if (out.length)
        {
            return this.screen.t.write(`\x1b7${out}\x1b[0m\x1b8`)
        }
    }

    return spinner
})()

export default spinner;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3Bpbm5lci5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9udXRzaGVsbC9zcGlubmVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU07O09BQ0EsWUFBVDtPQUFlLFlBQWY7O09BQ1MsYUFBUjs7T0FDUSxXQUFaOzs7QUFFTixXQUFEOzt3QkFBUztJQU1MLFNBQUMsV0FBUTtJQUNULFNBQUMsV0FBUSxLQUFLLE9BQU8sS0FBSyxPQUFPLEtBQUssT0FBTyxLQUFLO2FBRWxELFNBQUc7Ozs7Ozs7O2dEQUVPLE9BQU87UUFFYixLQUFDLE9BQVM7UUFDVixLQUFDLFNBQVM7UUFDVixLQUFDLE9BQVM7UUFDVixLQUFDLFFBQVE7UUFDVCxLQUFDOzs7SUFFTCxTQUFDLG1CQUFNOzs7O1FBRUgsSUFBSSxPQUFLO1FBQ1Q7YUFDc0IsSUFBSyxPQUFJOztZQUEvQixLQUFLLE1BQU0sRUFBRTs7YUFDUyxJQUFLLE9BQUk7O1lBQS9CLEtBQUssTUFBTSxJQUFFLEVBQUU7O2FBQ1MsSUFBSyxRQUFHLElBQUU7O1lBQWxDLEtBQUssTUFBTSxJQUFFLElBQUUsRUFBRTs7YUFDSyxJQUFLLFFBQUc7O1lBQTlCLEtBQUssTUFBTSxFQUFFOztlQUNiOzs7SUFFSixTQUFDLG9CQUFPLE1BQUs7Ozs7UUFFVCxPQUFRLFFBQVEsS0FBSztRQUNyQiwrQ0FBUyxPQUFJLGtEQUFNOztvQkFBTyxLQUFLLEVBQUUsSUFBSTs7YUFDakMsSUFBSyxlQUFRLFFBQVEsT0FBTyxLQUFLOztjQUNoQyxFQUFFLEtBQUssT0FBTyxPQUFLLEtBQUssS0FBSyxTQUFTLEtBQUssVUFBVSxLQUFLO1lBQzNELE9BQU8sZUFBVSxJQUFFO1lBQ25CLEtBQUssUUFBUSxRQUFRLEtBQUssR0FBRyxJQUFFO2tCQUNYLEtBQUs7O2dCQUF6QixLQUFLLE1BQU07OztlQUNmLE1BQU0sY0FBSzs7b0JBQU0sT0FBTSxFQUFFLE9BQU8sT0FBTyxhQUFhLFNBQU8sRUFBRSxRQUFRLE1BQUssSUFBSSxFQUFFOzs7O0lBRXBGLFNBQUMsc0JBQVMsS0FBSTs7WUFFSyxRQUFPOzttQkFBcEIsT0FBTzs7WUFDTSxNQUFNLFFBQVEsU0FBTzs7bUJBQWxDLE9BQU87O2VBQ1QsT0FBTzs7O3VCQUVYOzs7O1lBRU8sS0FBQyxVQUFXLE9BQU8sSUFBSSxnQ0FBZ0M7O2dCQUNuRCxJQUFJLE1BQU0sUUFBUSxLQUFDOzt3QkFDZixFQUFFLE9BQU8sRUFBRSxHQUFHLE1BQU0sT0FBTyxFQUFFOzs7Z0JBQ3ZDLE1BQU0sU0FBUyxZQUFZLE1BQU0sU0FBUyxZQUFZLE1BQU0sU0FBUzs7O3VCQUUxRSx3QkFBWTs7UUFBRDs7O3VCQUVYLHNCQUFTOzs7O1FBRUwsT0FBTyxTQUFRO1FBQ2YsS0FBQyxTQUFTO1lBQ0wsU0FBUSxLQUFDOzs7O1FBQ2QsS0FBQyxPQUFPO1lBQ0wsS0FBQzs7WUFDQSxjQUFhLEVBQUUsT0FBTyxJQUFJLHNCQUFzQjtZQUNoRCxLQUFDLFFBQVEsWUFBWSxLQUFDLEtBQUssT0FBSzsyQkFDaEMsS0FBQyxNQUFNLHVCQUFQLEtBQUMsTUFBTTs7OztnQkFFaUIsS0FBQzs7Z0JBQXpCLGNBQWMsS0FBQzs7WUFDZixLQUFDLFFBQVE7bUJBQ1QsS0FBSyxLQUFLOzs7O3VCQUVsQjs7OzswQkFBTyx1QkFBQSxJQUFLLDRCQUFVLE9BQU8sd0RBQVksTUFBTSxTQUFTOzs7dUJBRXhEOzs7O1FBRUksS0FBQzthQUNRLEtBQUMsUUFBUSxLQUFDLFlBQVksS0FBQyxNQUFNLE9BQU87Ozs7UUFDN0MsS0FBUyxLQUFDO1FBQ1YsU0FBUyxLQUFDOzRCQUNJLFFBQVEsTUFBTSxLQUFDLEtBQUssS0FBQyxNQUFNO2FBQWhDOztZQUFMO1lBQ0EsS0FBQyxNQUFNLElBQUksRUFBRSxFQUFFLEtBQUssS0FBSyxRQUFRLFFBQVEsS0FBSyxJQUFJLFFBQVE7WUFDMUQsS0FBQyxNQUFNLEtBQUssS0FBSzs7Ozt1QkFFekI7Ozs7YUFFYSxLQUFDLFFBQVEsS0FBQyxZQUFZLEtBQUMsTUFBTSxPQUFPLGdCQUFXLEtBQUM7Ozs7UUFDekQsS0FBQyxRQUFRO1FBQ1QsS0FBUyxNQUFNLE9BQU8sS0FBQztRQUN2QixTQUFTLEtBQUM7UUFDVixNQUFTOzRCQUNLLFFBQVEsTUFBTSxLQUFDLEtBQUssS0FBQyxNQUFNO2FBQWhDOztZQUFMO1lBQ0EsSUFBSSxLQUFDLE1BQU0sSUFBSTtZQUNmLElBQUksS0FBQyxNQUFNO2dCQUNDLEtBQUMsT0FBTyxTQUFTLEVBQUUsT0FBTSxLQUFDLE1BQU07O2dCQUE1Qzs7WUFDQSxLQUFLLFFBQVEsUUFBUSxLQUFLLElBQUk7WUFDOUIsS0FBQyxPQUFPLElBQUksRUFBRSxFQUFFLEtBQUssS0FBSyxHQUFHLEtBQUM7WUFDOUIsS0FBQyxNQUFNLEtBQUssS0FBSztZQUNqQixlQUFlLElBQUUsS0FBSyxJQUFFLE9BQU8sTUFBTSxPQUFPLE1BQU0sS0FBSyxLQUFLOztZQUNuQixJQUFJOzttQkFBakQsS0FBQyxPQUFPLEVBQUUsY0FBYzs7OztXQWpHL0I7OztlQW1HTSJ9
