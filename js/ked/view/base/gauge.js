var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var gauge

import sds from "../../../kxk/sds.js"

import theme from "../../theme/theme.js"
import color from "../../theme/color.js"

import view from "./view.js"
import label from "./label.js"


gauge = (function ()
{
    _k_.extend(gauge, view)
    gauge["EIGHTHS"] = ' ▏▎▍▌▋▊▉█'
    function gauge (screen, name, opt)
    {
        this.screen = screen
        this.name = name
        this.opt = opt
    
        var _18_13_, _19_16_

        this["fill"] = this["fill"].bind(this)
        this["labelText"] = this["labelText"].bind(this)
        this["setLaber"] = this["setLaber"].bind(this)
        this["set"] = this["set"].bind(this)
        gauge.__super__.constructor.call(this,this.screen,this.name)
        this.opt = ((_18_13_=this.opt) != null ? _18_13_ : {})
        this.opt.fg = ((_19_16_=this.opt.fg) != null ? _19_16_ : 'label.fg')
        this.value = 0
        this.barX = 0
        this.barCols = 0
        this.setColor('fg',sds.get(theme,this.opt.fg))
        this.setColor('rest',color.darken(this.color.fg,0.3))
        this.label = new label(this.screen,`${this.name}_label`,{fg:this.opt.fg,text:this.labelText(),fgc:{'%':'dim'}})
        this.laber = new label(this.screen,`${this.name}_laber`,{fg:this.opt.fg,fgs:this.opt.laberFgs,fgc:this.opt.laberFgc})
    }

    gauge.prototype["set"] = function (value)
    {
        this.value = _k_.clamp(0,100,((_k_.isNum(value) ? value : 0)))
        return this.label.set(this.labelText())
    }

    gauge.prototype["setLaber"] = function (text)
    {
        return this.laber.set((text != null ? text : ''))
    }

    gauge.prototype["labelText"] = function ()
    {
        return `${Math.round(this.value)}%`.padStart(4)
    }

    gauge.prototype["layout"] = function (x, y, w, h)
    {
        gauge.__super__.layout.call(this,x,y,w,h)
    
        var bar, lw, rw

        if (w <= 0)
        {
            this.label.layout(x,y,0,0)
            this.laber.layout(x,y,0,0)
            this.barCols = 0
            return
        }
        lw = this.label.width()
        rw = this.laber.width()
        bar = w - ((lw ? lw + 1 : 0)) - ((rw ? rw + 1 : 0))
        if (rw && bar < 10)
        {
            rw = 0
            bar = w - ((lw ? lw + 1 : 0))
        }
        if (lw && bar < 10)
        {
            lw = 0
            bar = w
        }
        this.label.layout(x,y,lw,1)
        this.laber.layout(x + w - rw,y,rw,1)
        this.barX = (lw ? lw + 1 : 0)
        return this.barCols = _k_.max(0,bar)
    }

    gauge.prototype["fill"] = function (bar)
    {
        var eighths

        eighths = Math.round(this.value / 100 * bar * 8)
        return [parseInt(eighths / 8),eighths % 8]
    }

    gauge.prototype["draw"] = function ()
    {
        var full, i, part, x

        if (this.hidden() || this.collapsed())
        {
            return
        }
        gauge.__super__.draw.call(this)
        this.label.draw()
        this.laber.draw()
        if (this.barCols < 1)
        {
            return
        }
        this.setColor('rest',color.darken(this.color.fg,0.3))
        ;[full,part] = this.fill(this.barCols)
        for (i = 0; i < this.barCols; i++)
        {
            x = this.barX + i
            if (i < full)
            {
                this.cells.set_ch_fg(x,0,'█',this.color.fg)
            }
            else if (i === full && part)
            {
                this.cells.set(x,0,gauge.EIGHTHS[part],this.color.fg,this.color.rest)
            }
            else
            {
                this.cells.set_ch_fg(x,0,'█',this.color.rest)
            }
        }
    }

    return gauge
})()

export default gauge;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ2F1Z2UuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvYmFzZS9nYXVnZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQW1CLFVBQU47O09BQ00sWUFBVDtPQUFlLFlBQWY7O09BQ1MsV0FBQTtPQUFLLFlBQUE7OztBQUV2QixTQUFEOztzQkFBTztJQU9ILE9BQUMsWUFBUzthQUVWLE9BQUksUUFBUSxNQUFNOztRQUFmO1FBQVE7UUFBTTs7Ozs7Ozs7OENBRVAsS0FBQyxPQUFPLEtBQUM7UUFFZixLQUFDLGdCQUFELEtBQUM7UUFDRCxLQUFDLElBQUksZUFBTCxLQUFDLElBQUksd0JBQU07UUFDWCxLQUFDLFFBQVM7UUFDVixLQUFDLE9BQVM7UUFDVixLQUFDLFVBQVU7UUFFWCxLQUFDLFNBQVMsS0FBTyxJQUFJLElBQUksTUFBTSxLQUFDLElBQUk7UUFDcEMsS0FBQyxTQUFTLE9BQU8sTUFBTSxPQUFPLEtBQUMsTUFBTSxHQUFHO1FBRXhDLEtBQUMsWUFBWSxNQUFNLEtBQUMsVUFBVSxLQUFDLGNBQWEsR0FBRyxLQUFDLElBQUksR0FBUSxLQUFLLEtBQUMsWUFBWSxLQUFLLElBQUk7UUFDdkYsS0FBQyxZQUFZLE1BQU0sS0FBQyxVQUFVLEtBQUMsY0FBYSxHQUFHLEtBQUMsSUFBSSxHQUFHLElBQUksS0FBQyxJQUFJLFNBQVMsSUFBSSxLQUFDLElBQUk7OztxQkFFdEYsa0JBQUs7O1FBRUQsS0FBQyxrQkFBYyxFQUFFLE1BQWMsVUFBVCxTQUFlLFFBQVE7ZUFDN0MsS0FBQyxNQUFNLElBQUksS0FBQzs7O3FCQUVoQix1QkFBVTs7ZUFBUSxLQUFDLE1BQU0sS0FBSSxlQUFBLE9BQU87OztxQkFFcEM7O2tCQUFpQixLQUFLLE1BQU0sS0FBQyxVQUFVLFNBQVM7OztxQkFFaEQscUJBQVEsR0FBRSxHQUFFLEdBQUU7O3lDQUVKLEVBQUUsRUFBRSxFQUFFOzs7O1lBRVQsS0FBSzs7WUFDSixLQUFDLE1BQU0sT0FBTyxFQUFFLEVBQUUsRUFBRTtZQUNwQixLQUFDLE1BQU0sT0FBTyxFQUFFLEVBQUUsRUFBRTtZQUNwQixLQUFDLFVBQVU7OztRQUdmLEtBQU0sS0FBQyxNQUFNO1FBQ2IsS0FBTSxLQUFDLE1BQU07UUFDYixNQUFNLE1BQUssS0FBSyxLQUFHLElBQUksUUFBTSxLQUFLLEtBQUcsSUFBSTtZQUN0QyxNQUFPLE1BQU07O1lBQ1osS0FBTTtZQUNOLE1BQU0sTUFBSyxLQUFLLEtBQUcsSUFBSTs7WUFDeEIsTUFBTyxNQUFNOztZQUNaLEtBQU07WUFDTixNQUFNOztRQUVWLEtBQUMsTUFBTSxPQUFPLEVBQUUsRUFBRSxHQUFHO1FBQ3JCLEtBQUMsTUFBTSxPQUFPLElBQUUsSUFBRSxHQUFHLEVBQUUsR0FBRztRQUMxQixLQUFDLFFBQVUsS0FBSyxLQUFHLElBQUk7ZUFDdkIsS0FBQyxrQkFBYyxFQUFFOzs7cUJBRXJCLG1CQUFNOzs7O1FBRUYsVUFBVSxLQUFLLE1BQU0sS0FBQyxRQUFRLE1BQU0sTUFBTTt5QkFDckMsVUFBVSxHQUFHLFVBQVU7OztxQkFFaEM7Ozs7WUFFVSxLQUFDLFlBQVksS0FBQzs7Ozs7UUFJcEIsS0FBQyxNQUFNO1FBQ1AsS0FBQyxNQUFNO1lBQ0QsS0FBQyxVQUFVOzs7O1FBRWpCLEtBQUMsU0FBUyxPQUFPLE1BQU0sT0FBTyxLQUFDLE1BQU0sR0FBRztVQUN2QyxLQUFLLFFBQVEsS0FBQyxLQUFLLEtBQUM7YUFDakIsSUFBSyxPQUFJLEtBQUM7O1lBQ1YsSUFBSSxLQUFDLE9BQU87Z0JBQ1QsSUFBSTs7Z0JBQ0gsS0FBQyxNQUFNLFVBQVUsRUFBRSxFQUFFLElBQUksS0FBQyxNQUFNOztxQkFDNUIsTUFBSyxRQUFTOztnQkFDbEIsS0FBQyxNQUFNLElBQUksRUFBRSxFQUFFLE1BQU0sUUFBUSxNQUFNLEtBQUMsTUFBTSxHQUFHLEtBQUMsTUFBTTs7OztnQkFFcEQsS0FBQyxNQUFNLFVBQVUsRUFBRSxFQUFFLElBQUksS0FBQyxNQUFNOzs7OztXQW5GL0M7OztlQXFGTSJ9
