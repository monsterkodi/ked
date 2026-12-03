var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var palette

import color from "../../theme/color.js"

import radio from "./radio.js"


palette = (function ()
{
    _k_.extend(palette, radio)
    function palette (screen, name)
    {
        this.screen = screen
        this.name = name
    
        this["drawCell"] = this["drawCell"].bind(this)
        this["draw"] = this["draw"].bind(this)
        this["setColors"] = this["setColors"].bind(this)
        palette.__super__.constructor.call(this,this.screen,this.name)
        this.setFocusable()
    }

    palette.prototype["setColors"] = function (hexes)
    {
        var hex, rgb

        this.options = []
        var list = _k_.list(hexes)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            hex = list[_a_]
            rgb = color.values(hex)
            if ((rgb != null))
            {
                this.options.push({color:rgb,label:hex})
            }
        }
        if (_k_.empty(this.options))
        {
            this.selectedIndex = 0
            return
        }
    }

    palette.prototype["draw"] = function ()
    {
        var ends, idx, n, starts, w, x

        if (this.hidden() || this.collapsed())
        {
            return
        }
        w = this.cells.cols
        if (w < 1)
        {
            return
        }
        n = this.options.length
        if (n < 1)
        {
            return
        }
        this.cells.fill_rect(0,0,-1,-1,' ',null,this.color.bg)
        starts = []
        ends = []
        for (idx = 0; idx < n; idx++)
        {
            starts.push(parseInt(idx * w / n))
            ends.push(parseInt((idx + 1) * w / n))
            for (x = starts[idx]; x < ends[idx]; x++)
            {
                this.cells.set_bg(x,0,this.options[idx].color)
            }
        }
        this.cells.set(0,0,'◖',this.options[0].color,this.color.bg)
        for (idx = 0; idx < n; idx++)
        {
            this.drawCell(idx,starts[idx],ends[idx] - starts[idx])
        }
        return this.cells.set(w - 1,0,'◗',this.options.slice(-1)[0].color,this.color.bg)
    }

    palette.prototype["drawCell"] = function (idx, start, segw)
    {
        var fg, x

        if (this.focused && idx === this.selectedIndex)
        {
            fg = color.subtle(this.options[idx].color,35)
            x = start + _k_.max(0,parseInt((segw - 1) / 2))
            return this.cells.set(x,0,'●',fg,this.options[idx].color)
        }
    }

    return palette
})()

export default palette;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicGFsZXR0ZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9iYXNlL3BhbGV0dGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNrQixZQUFSOztPQUNRLFlBQUE7OztBQUNqQixXQUFEOzt3QkFBUzthQUdMLFNBQUksUUFBUTs7UUFBVDtRQUFROzs7OztnREFFRCxLQUFDLE9BQU8sS0FBQztRQUVmLEtBQUM7Ozt1QkFFTCx3QkFBVzs7OztRQUVQLEtBQUM7NEJBRVU7OztZQUFQO1lBQ0EsTUFBTSxNQUFNLE9BQU87aUJBQ3NCOztnQkFBekMsS0FBQyxRQUFRLE1BQU0sTUFBTyxJQUFJLE1BQU87OztzQkFFNUIsS0FBQzs7WUFDTixLQUFDLGdCQUFnQjs7Ozs7dUJBR3pCOzs7O1lBRVMsS0FBQyxZQUFZLEtBQUM7Ozs7UUFFbkIsSUFBSSxLQUFDLE1BQU07WUFDTixJQUFJOzs7O1FBRVQsSUFBSSxLQUFDLFFBQVE7WUFDUixJQUFJOzs7O1FBRVQsS0FBQyxNQUFNLFVBQVUsRUFBRSxFQUFFLEdBQUcsR0FBRyxJQUFJLEtBQUssS0FBQyxNQUFNO1FBRTNDO1FBQ0E7YUFFSSxNQUFPLFNBQUk7O1lBQ1gsT0FBTyxjQUFTLE1BQUksSUFBRTtZQUN0QixLQUFLLGVBQVksTUFBSSxLQUFHLElBQUU7aUJBQ3RCLElBQUssT0FBTyxVQUFPLEtBQUs7O2dCQUN4QixLQUFDLE1BQU0sT0FBTyxFQUFFLEVBQUUsS0FBQyxRQUFRLEtBQUs7OztRQUV4QyxLQUFDLE1BQU0sSUFBSSxFQUFFLEVBQUUsSUFBSSxLQUFDLFFBQVEsR0FBRyxNQUFPLEtBQUMsTUFBTTthQUV6QyxNQUFPLFNBQUk7O1lBQ1gsS0FBQyxTQUFTLElBQUksT0FBTyxLQUFLLEtBQUssT0FBSyxPQUFPOztlQUUvQyxLQUFDLE1BQU0sSUFBSSxJQUFFLEVBQUUsRUFBRSxJQUFJLEtBQUMscUJBQVksTUFBTSxLQUFDLE1BQU07Ozt1QkFFbkQsdUJBQVUsS0FBSSxPQUFNOzs7O1lBRWIsS0FBQyxXQUFZLFFBQU8sS0FBQzs7WUFDcEIsS0FBSyxNQUFNLE9BQU8sS0FBQyxRQUFRLEtBQUssTUFBTTtZQUN0QyxJQUFJLGdCQUFZLFlBQU8sT0FBTyxLQUFHO21CQUNqQyxLQUFDLE1BQU0sSUFBSSxFQUFFLEVBQUUsSUFBSSxHQUFHLEtBQUMsUUFBUSxLQUFLOzs7O1dBdEQvQzs7O2VBd0RNIn0=
//# sourceURL=../../../../kode/ked/view/base/palette.kode
