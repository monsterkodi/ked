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
        spinner.__super__.constructor.call(this,screen,'nutshell_spinner')
        this.busy = false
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

    spinner["colorOf"] = function (age)
    {
        if (age === 0)
        {
            return theme.nutshell.spinnerHead
        }
        if (age < spinner.LENGTH / 2)
        {
            return theme.nutshell.spinnerBody
        }
        return theme.nutshell.spinnerTail
    }

    spinner.prototype["setBusy"] = function (busy)
    {
        var fps

        busy = busy === true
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
        var _65_24_, _65_43_

        return ((_65_43_=(ked != null ? (_65_24_=ked.nutshell) != null ? _65_24_.prompt.bgColor() : undefined : undefined)) != null ? _65_43_ : theme.nutshell.prompt)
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
        var list = _k_.list(spinner.frame(this.step,this.cells.cols))
        for (i = 0; i < list.length; i++)
        {
            cell = list[i]
            this.cells.set(i,0,cell.char,spinner.colorOf(cell.age),bg)
            this.drawn[i] = cell.char
        }
    }

    spinner.prototype["tick"] = function ()
    {
        var bg, cell, fg, i, out, x, y

        if (!this.busy || this.hidden() || this.cells.cols < 1 || _k_.empty((this.drawn)))
        {
            return
        }
        this.step += 1
        bg = color.bg_rgb(this.bg())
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
            fg = spinner.colorOf(cell.age)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3Bpbm5lci5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9udXRzaGVsbC9zcGlubmVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBYSxVQUFBO0lBQU07O09BQ0EsWUFBVDtPQUFlLFlBQWY7O09BQ1MsYUFBUjs7T0FDUSxXQUFaOzs7QUFFTixXQUFEOzt3QkFBUztJQU1MLFNBQUMsV0FBUTtJQUNULFNBQUMsV0FBUSxLQUFLLE9BQU8sS0FBSyxPQUFPLEtBQUssT0FBTyxLQUFLO2FBRWxELFNBQUc7Ozs7OztnREFFTyxPQUFPO1FBRWIsS0FBQyxPQUFRO1FBQ1QsS0FBQyxPQUFRO1FBQ1QsS0FBQyxRQUFRO1FBQ1QsS0FBQzs7O0lBRUwsU0FBQyxtQkFBTTs7OztRQUVILElBQUksT0FBSztRQUNUO2FBQ3NCLElBQUssT0FBSTs7WUFBL0IsS0FBSyxNQUFNLEVBQUU7O2FBQ1MsSUFBSyxPQUFJOztZQUEvQixLQUFLLE1BQU0sSUFBRSxFQUFFOzthQUNTLElBQUssUUFBRyxJQUFFOztZQUFsQyxLQUFLLE1BQU0sSUFBRSxJQUFFLEVBQUU7O2FBQ0ssSUFBSyxRQUFHOztZQUE5QixLQUFLLE1BQU0sRUFBRTs7ZUFDYjs7O0lBRUosU0FBQyxvQkFBTyxNQUFLOzs7O1FBRVQsT0FBUSxRQUFRLEtBQUs7UUFDckIsK0NBQVMsT0FBSSxrREFBTTs7b0JBQU8sS0FBSyxFQUFFLElBQUk7O2FBQ2pDLElBQUssZUFBUSxRQUFRLE9BQU8sS0FBSzs7Y0FDaEMsRUFBRSxLQUFLLE9BQU8sT0FBSyxLQUFLLEtBQUssU0FBUyxLQUFLLFVBQVUsS0FBSztZQUMzRCxPQUFPLGVBQVUsSUFBRTtZQUNuQixLQUFLLFFBQVEsUUFBUSxLQUFLLEdBQUcsSUFBRTtrQkFDWCxLQUFLOztnQkFBekIsS0FBSyxNQUFNOzs7ZUFDZixNQUFNLGNBQUs7O29CQUFNLE9BQU0sRUFBRSxPQUFPLE9BQU8sYUFBYSxTQUFPLEVBQUUsUUFBUSxNQUFLLElBQUksRUFBRTs7OztJQUVwRixTQUFDLHNCQUFTOztZQUUwQixRQUFPOzttQkFBckMsTUFBTSxTQUFTOztZQUNlLE1BQU0sUUFBUSxTQUFPOzttQkFBbkQsTUFBTSxTQUFTOztlQUNqQixNQUFNLFNBQVM7Ozt1QkFFbkIsc0JBQVM7Ozs7UUFFTCxPQUFPLFNBQVE7WUFDVixTQUFRLEtBQUM7Ozs7UUFDZCxLQUFDLE9BQU87WUFDTCxLQUFDOztZQUNBLGNBQWEsRUFBRSxPQUFPLElBQUksc0JBQXNCO1lBQ2hELEtBQUMsUUFBUSxZQUFZLEtBQUMsS0FBSyxPQUFLOzJCQUNoQyxLQUFDLE1BQU0sdUJBQVAsS0FBQyxNQUFNOzs7O2dCQUVpQixLQUFDOztnQkFBekIsY0FBYyxLQUFDOztZQUNmLEtBQUMsUUFBUTttQkFDVCxLQUFLLEtBQUs7Ozs7dUJBRWxCOzs7OzBCQUFPLHVCQUFBLElBQUssNEJBQVUsT0FBTyx3REFBWSxNQUFNLFNBQVM7Ozt1QkFFeEQ7Ozs7UUFFSSxLQUFDO2FBQ1EsS0FBQyxRQUFRLEtBQUMsWUFBWSxLQUFDLE1BQU0sT0FBTzs7OztRQUM3QyxLQUFLLEtBQUM7NEJBQ1EsUUFBUSxNQUFNLEtBQUMsS0FBSyxLQUFDLE1BQU07YUFBaEM7O1lBQUw7WUFDQSxLQUFDLE1BQU0sSUFBSSxFQUFFLEVBQUUsS0FBSyxLQUFLLFFBQVEsUUFBUSxLQUFLLEtBQUs7WUFDbkQsS0FBQyxNQUFNLEtBQUssS0FBSzs7Ozt1QkFFekI7Ozs7YUFFYSxLQUFDLFFBQVEsS0FBQyxZQUFZLEtBQUMsTUFBTSxPQUFPLGdCQUFXLEtBQUM7Ozs7UUFDekQsS0FBQyxRQUFRO1FBQ1QsS0FBTSxNQUFNLE9BQU8sS0FBQztRQUNwQixNQUFNOzRCQUNRLFFBQVEsTUFBTSxLQUFDLEtBQUssS0FBQyxNQUFNO2FBQWhDOztZQUFMO1lBQ0EsSUFBSSxLQUFDLE1BQU0sSUFBSTtZQUNmLElBQUksS0FBQyxNQUFNO2dCQUNDLEtBQUMsT0FBTyxTQUFTLEVBQUUsT0FBTSxLQUFDLE1BQU07O2dCQUE1Qzs7WUFDQSxLQUFLLFFBQVEsUUFBUSxLQUFLO1lBQzFCLEtBQUMsT0FBTyxJQUFJLEVBQUUsRUFBRSxLQUFLLEtBQUssR0FBRyxLQUFDO1lBQzlCLEtBQUMsTUFBTSxLQUFLLEtBQUs7WUFDakIsZUFBZSxJQUFFLEtBQUssSUFBRSxPQUFPLE1BQU0sT0FBTyxNQUFNLEtBQUssS0FBSzs7WUFDbkIsSUFBSTs7bUJBQWpELEtBQUMsT0FBTyxFQUFFLGNBQWM7Ozs7V0FwRi9COzs7ZUFzRk0ifQ==
