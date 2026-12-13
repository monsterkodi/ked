var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var gauge

import sds from "../../../kxk/sds.js"

import theme from "../../theme/theme.js"
import color from "../../theme/color.js"

import view from "./view.js"


gauge = (function ()
{
    _k_.extend(gauge, view)
    gauge["EIGHTHS"] = ' ▏▎▍▌▋▊▉█'
    function gauge (screen, name, opt)
    {
        this.screen = screen
        this.name = name
        this.opt = opt
    
        var _17_13_, _18_16_

        this["fill"] = this["fill"].bind(this)
        this["label"] = this["label"].bind(this)
        this["set"] = this["set"].bind(this)
        gauge.__super__.constructor.call(this,this.screen,this.name)
        this.opt = ((_17_13_=this.opt) != null ? _17_13_ : {})
        this.opt.fg = ((_18_16_=this.opt.fg) != null ? _18_16_ : 'label.fg')
        this.value = 0
        this.setColor('fg',sds.get(theme,this.opt.fg))
        this.setColor('rest',color.darken(this.color.fg,0.3))
    }

    gauge.prototype["set"] = function (value)
    {
        return this.value = _k_.clamp(0,100,((_k_.isNum(value) ? value : 0)))
    }

    gauge.prototype["label"] = function ()
    {
        return `${Math.round(this.value)}%`.padStart(4)
    }

    gauge.prototype["fill"] = function (bar)
    {
        var eighths

        eighths = Math.round(this.value / 100 * bar * 8)
        return [parseInt(eighths / 8),eighths % 8]
    }

    gauge.prototype["draw"] = function ()
    {
        var bar, ch, full, i, part, text, x

        if (this.hidden() || this.collapsed())
        {
            return
        }
        gauge.__super__.draw.call(this)
        text = this.label()
        bar = this.cells.cols - text.length - 1
        var list = _k_.list(text)
        for (x = 0; x < list.length; x++)
        {
            ch = list[x]
            this.cells.set_ch_fg(x,0,ch,this.color.fg)
        }
        if (bar < 1)
        {
            return
        }
        ;[full,part] = this.fill(bar)
        for (i = 0; i < bar; i++)
        {
            x = text.length + 1 + i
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ2F1Z2UuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvYmFzZS9nYXVnZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQW1CLFVBQU47O09BQ00sWUFBVDtPQUFlLFlBQWY7O09BQ1MsV0FBQTs7O0FBRWxCLFNBQUQ7O3NCQUFPO0lBTUgsT0FBQyxZQUFTO2FBRVYsT0FBSSxRQUFRLE1BQU07O1FBQWY7UUFBUTtRQUFNOzs7Ozs7OzhDQUVQLEtBQUMsT0FBTyxLQUFDO1FBRWYsS0FBQyxnQkFBRCxLQUFDO1FBQ0QsS0FBQyxJQUFJLGVBQUwsS0FBQyxJQUFJLHdCQUFNO1FBQ1gsS0FBQyxRQUFRO1FBRVQsS0FBQyxTQUFTLEtBQU8sSUFBSSxJQUFJLE1BQU0sS0FBQyxJQUFJO1FBQ3BDLEtBQUMsU0FBUyxPQUFPLE1BQU0sT0FBTyxLQUFDLE1BQU0sR0FBRzs7O3FCQUU1QyxrQkFBSzs7ZUFFRCxLQUFDLGtCQUFjLEVBQUUsTUFBYyxVQUFULFNBQWUsUUFBUTs7O3FCQUVqRDs7a0JBQWEsS0FBSyxNQUFNLEtBQUMsVUFBVSxTQUFTOzs7cUJBRTVDLG1CQUFNOzs7O1FBRUYsVUFBVSxLQUFLLE1BQU0sS0FBQyxRQUFRLE1BQU0sTUFBTTt5QkFDckMsVUFBVSxHQUFHLFVBQVU7OztxQkFFaEM7Ozs7WUFFUyxLQUFDLFlBQVksS0FBQzs7Ozs7UUFJbkIsT0FBTyxLQUFDO1FBQ1IsTUFBTyxLQUFDLE1BQU0sT0FBTyxLQUFLLFNBQVM7NEJBQ3ZCO2FBQUw7O1lBQUg7WUFDQSxLQUFDLE1BQU0sVUFBVSxFQUFFLEVBQUUsR0FBRyxLQUFDLE1BQU07O1lBQzlCLE1BQU07Ozs7VUFFVixLQUFLLFFBQVEsS0FBQyxLQUFLO2FBQ2hCLElBQUssT0FBSTs7WUFDVCxJQUFJLEtBQUssU0FBUyxJQUFJO2dCQUNuQixJQUFJOztnQkFDSCxLQUFDLE1BQU0sVUFBVSxFQUFFLEVBQUUsSUFBSSxLQUFDLE1BQU07O3FCQUM1QixNQUFLLFFBQVM7O2dCQUNsQixLQUFDLE1BQU0sSUFBSSxFQUFFLEVBQUUsTUFBTSxRQUFRLE1BQU0sS0FBQyxNQUFNLEdBQUcsS0FBQyxNQUFNOzs7O2dCQUVwRCxLQUFDLE1BQU0sVUFBVSxFQUFFLEVBQUUsSUFBSSxLQUFDLE1BQU07Ozs7O1dBbEQvQzs7O2VBb0RNIn0=
