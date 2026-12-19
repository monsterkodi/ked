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

        this.items = []
        var list = _k_.list(hexes)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            hex = list[_a_]
            rgb = color.values(hex)
            if ((rgb != null))
            {
                this.items.push({color:rgb,label:hex})
            }
        }
        if (_k_.empty(this.items))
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
        n = this.items.length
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
                this.cells.set_bg(x,0,this.items[idx].color)
            }
        }
        this.cells.set(0,0,'◖',this.items[0].color,this.color.bg)
        for (idx = 0; idx < n; idx++)
        {
            this.drawCell(idx,starts[idx],ends[idx] - starts[idx])
        }
        return this.cells.set(w - 1,0,'◗',this.items.slice(-1)[0].color,this.color.bg)
    }

    palette.prototype["drawCell"] = function (idx, start, segw)
    {
        var fg, x

        if (this.focused && idx === this.selectedIndex)
        {
            fg = color.subtle(this.items[idx].color,35)
            x = start + _k_.max(0,parseInt((segw - 1) / 2))
            return this.cells.set(x,0,'●',fg,this.items[idx].color)
        }
    }

    return palette
})()

export default palette;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicGFsZXR0ZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4va29kZS9rZWQvdmlldy9iYXNlL3BhbGV0dGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNrQixZQUFSOztPQUNRLFlBQUE7OztBQUNqQixXQUFEOzt3QkFBUzthQUdMLFNBQUksUUFBUTs7UUFBVDtRQUFROzs7OztnREFFRCxLQUFDLE9BQU8sS0FBQztRQUVmLEtBQUM7Ozt1QkFFTCx3QkFBVzs7OztRQUVQLEtBQUM7NEJBRVU7OztZQUFQO1lBQ0EsTUFBTSxNQUFNLE9BQU87aUJBQ29COztnQkFBdkMsS0FBQyxNQUFNLE1BQU0sTUFBTyxJQUFJLE1BQU87OztzQkFFMUIsS0FBQzs7WUFDTixLQUFDLGdCQUFnQjs7Ozs7dUJBR3pCOzs7O1lBRVUsS0FBQyxZQUFZLEtBQUM7Ozs7UUFFcEIsSUFBSSxLQUFDLE1BQU07WUFDTCxJQUFJOzs7O1FBRVYsSUFBSSxLQUFDLE1BQU07WUFDTCxJQUFJOzs7O1FBRVYsS0FBQyxNQUFNLFVBQVUsRUFBRSxFQUFFLEdBQUcsR0FBRyxJQUFJLEtBQUssS0FBQyxNQUFNO1FBRTNDO1FBQ0E7YUFFSSxNQUFPLFNBQUk7O1lBQ1gsT0FBTyxjQUFTLE1BQUksSUFBRTtZQUN0QixLQUFLLGVBQVksTUFBSSxLQUFHLElBQUU7aUJBQ3RCLElBQUssT0FBTyxVQUFPLEtBQUs7O2dCQUN4QixLQUFDLE1BQU0sT0FBTyxFQUFFLEVBQUUsS0FBQyxNQUFNLEtBQUs7OztRQUV0QyxLQUFDLE1BQU0sSUFBSSxFQUFFLEVBQUUsSUFBSSxLQUFDLE1BQU0sR0FBRyxNQUFPLEtBQUMsTUFBTTthQUV2QyxNQUFPLFNBQUk7O1lBQ1gsS0FBQyxTQUFTLElBQUksT0FBTyxLQUFLLEtBQUssT0FBSyxPQUFPOztlQUUvQyxLQUFDLE1BQU0sSUFBSSxJQUFFLEVBQUUsRUFBRSxJQUFJLEtBQUMsbUJBQVUsTUFBTSxLQUFDLE1BQU07Ozt1QkFFakQsdUJBQVUsS0FBSSxPQUFNOzs7O1lBRWIsS0FBQyxXQUFZLFFBQU8sS0FBQzs7WUFDcEIsS0FBSyxNQUFNLE9BQU8sS0FBQyxNQUFNLEtBQUssTUFBTTtZQUNwQyxJQUFJLGdCQUFZLFlBQU8sT0FBTyxLQUFHO21CQUNqQyxLQUFDLE1BQU0sSUFBSSxFQUFFLEVBQUUsSUFBSSxHQUFHLEtBQUMsTUFBTSxLQUFLOzs7O1dBdEQ3Qzs7O2VBd0RNIn0=
