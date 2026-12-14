var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var label

import sds from "../../../kxk/sds.js"

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post

import theme from "../../theme/theme.js"
import color from "../../theme/color.js"

import view from "./view.js"


label = (function ()
{
    _k_.extend(label, view)
    function label (screen, name, opt)
    {
        this.screen = screen
        this.name = name
        this.opt = opt
    
        var _20_13_, _21_16_, _22_26_

        this["colors"] = this["colors"].bind(this)
        this["shade"] = this["shade"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        label.__super__.constructor.call(this,this.screen,this.name)
        this.opt = ((_20_13_=this.opt) != null ? _20_13_ : {})
        this.opt.fg = ((_21_16_=this.opt.fg) != null ? _21_16_ : 'label.fg')
        this.text = ((_22_26_=this.opt.text) != null ? _22_26_ : '')
        if (opt.bg)
        {
            this.setColor('bg',sds.get(theme,opt.bg))
        }
        this.setColor('fg',sds.get(theme,opt.fg))
    }

    label.prototype["set"] = function (text)
    {
        this.text = text
    }

    label.prototype["width"] = function ()
    {
        return kseg.width(this.text)
    }

    label.prototype["onMouse"] = function (event)
    {
        var over, ret

        if (this.hidden() || this.collapsed())
        {
            return
        }
        ret = label.__super__.onMouse.call(this,event)
        if (!this.opt.clickable)
        {
            return ret
        }
        over = this.hover && this.eventCell(event)[0] < this.width()
        if (over !== this.over)
        {
            this.over = over
            post.emit('pointer',((over ? 'pointer' : 'default')))
            this.redraw()
        }
        if (over && event.type === 'press' && event.button === 'left')
        {
            this.emit('click',event)
            return {redraw:true}
        }
        return over
    }

    label.prototype["shade"] = function (section)
    {
        var _56_84_

        if (section === 'dim')
        {
            return color.darken(this.color.fg,0.5)
        }
        if (section === 'bright')
        {
            return color.brighten(this.color.fg,0.5)
        }
        return ((_56_84_=((_k_.isStr(section) && section.startsWith('#') ? color.values(section) : null))) != null ? _56_84_ : this.color.fg)
    }

    label.prototype["colors"] = function ()
    {
        var chars, clr, colors, fgc, fgs, i, j, part, plen, pos, section, sections, seg, segs, splitter, _62_23_, _73_23_

        segs = kseg(this.text)
        colors = segs.map((function ()
        {
            return this.color.fg
        }).bind(this))
        fgs = ((_62_23_=this.opt.fgs) != null ? _62_23_ : {})
        for (splitter in fgs)
        {
            sections = fgs[splitter]
            if (!this.text.includes(splitter))
            {
                continue
            }
            pos = 0
            var list = _k_.list(this.text.split(splitter))
            for (i = 0; i < list.length; i++)
            {
                part = list[i]
                clr = this.shade(sections[i])
                plen = kseg(part).length
                for (j = 0; j < plen; j++)
                {
                    colors[pos + j] = clr
                }
                pos += plen + kseg(splitter).length
            }
            break
        }
        fgc = ((_73_23_=this.opt.fgc) != null ? _73_23_ : {})
        for (chars in fgc)
        {
            section = fgc[chars]
            clr = this.shade(section)
            var list1 = _k_.list(segs)
            for (i = 0; i < list1.length; i++)
            {
                seg = list1[i]
                if (chars.includes(seg))
                {
                    colors[i] = clr
                }
            }
        }
        return colors
    }

    label.prototype["draw"] = function ()
    {
        var colors, fg, seg, segs, si, x, _90_27_, _91_29_

        if (this.hidden() || this.collapsed())
        {
            return
        }
        label.__super__.draw.call(this)
        colors = this.colors()
        segs = kseg(this.text)
        x = si = 0
        while (x < this.cells.cols)
        {
            seg = ((_90_27_=segs[si]) != null ? _90_27_ : ' ')
            fg = ((_91_29_=colors[si]) != null ? _91_29_ : this.color.fg)
            if (this.over && si < segs.length)
            {
                fg = color.brighten(fg)
            }
            if (this.color.bg)
            {
                this.cells.set(x,0,seg,fg,this.color.bg)
            }
            else
            {
                this.cells.set_ch_fg(x,0,seg,fg)
            }
            x += _k_.max(1,kseg.segWidth(seg))
            si += 1
        }
    }

    return label
})()

export default label;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGFiZWwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvYmFzZS9sYWJlbC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQW1CLFVBQU47O09BQ0EsVUFBQTtJQUFNO0lBQUs7O09BQ0wsWUFBVDtPQUFlLFlBQWY7O09BQ1MsV0FBQTs7O0FBRWxCLFNBQUQ7O3NCQUFPO2FBVUgsT0FBSSxRQUFRLE1BQU07O1FBQWY7UUFBUTtRQUFNOzs7Ozs7OzhDQUVQLEtBQUMsT0FBTyxLQUFDO1FBRWYsS0FBQyxnQkFBRCxLQUFDO1FBQ0QsS0FBQyxJQUFJLGVBQUwsS0FBQyxJQUFJLHdCQUFNO1FBQ1gsS0FBQyxpQkFBTyxLQUFDLElBQUksMEJBQU87WUFFakIsSUFBSTs7WUFDSCxLQUFDLFNBQVMsS0FBSyxJQUFJLElBQUksTUFBTSxJQUFJOztRQUNyQyxLQUFDLFNBQVMsS0FBSyxJQUFJLElBQUksTUFBTSxJQUFJOzs7cUJBRXJDLGtCQUFNOztRQUFEOzs7cUJBRUw7O2VBQVUsS0FBSyxNQUFNLEtBQUM7OztxQkFFdEIsc0JBQVM7Ozs7WUFFQSxLQUFDLFlBQVksS0FBQzs7OztRQUVuQix3Q0FBWTthQUNDLEtBQUMsSUFBSTs7bUJBQWhCOztRQUVGLE9BQU8sS0FBQyxTQUFVLEtBQUMsVUFBVSxPQUFPLEtBQUssS0FBQztZQUV2QyxTQUFRLEtBQUM7O1lBQ1IsS0FBQyxPQUFPO1lBQ1IsS0FBSyxLQUFLLFlBQVcsT0FBTyxZQUFZO1lBQ3hDLEtBQUM7O1lBRUYsUUFBUyxNQUFNLFNBQVEsV0FBWSxNQUFNLFdBQVU7O1lBQ2xELEtBQUMsS0FBSyxRQUFRO29CQUNaLE9BQU87O2VBRWI7OztxQkFFSixvQkFBTzs7OztZQUU4QixZQUFXOzttQkFBMUMsTUFBTSxPQUFPLEtBQUMsTUFBTSxHQUFHOztZQUNVLFlBQVc7O21CQUE1QyxNQUFNLFNBQVMsS0FBQyxNQUFNLEdBQUc7OzJCQUNmLFVBQVgsWUFBbUIsUUFBUSxXQUFXLE9BQU8sTUFBTSxPQUFPLFdBQVcsNEJBQVEsS0FBQyxNQUFNOzs7cUJBRXpGOzs7O1FBRUksT0FBUyxLQUFLLEtBQUM7UUFDZixTQUFTLEtBQUs7O21CQUFPLEtBQUMsTUFBTTs7UUFDNUIsZ0JBQU0sS0FBQyxJQUFJO2FBQ1AsWUFBcUI7O1lBQVosV0FBWTtpQkFDTCxLQUFDLEtBQUssU0FBUzs7Z0JBQS9COztZQUNBLE1BQU07Z0NBQ1EsS0FBQyxLQUFLLE1BQU07aUJBQWpCOztnQkFBTDtnQkFDQSxNQUFPLEtBQUMsTUFBTSxTQUFTO2dCQUN2QixPQUFPLEtBQUssTUFBTTtxQkFDZCxJQUFLLE9BQUk7O29CQUNULE9BQU8sTUFBSSxLQUFLOztnQkFDcEIsT0FBTyxPQUFPLEtBQUssVUFBVTs7WUFDakM7O1FBQ0osZ0JBQU0sS0FBQyxJQUFJO2FBQ1AsU0FBaUI7O1lBQVgsVUFBVztZQUNqQixNQUFNLEtBQUMsTUFBTTtpQ0FDQTtpQkFBTDs7Z0JBQUo7b0JBQ21CLE1BQU0sU0FBUzs7b0JBQWxDLE9BQU8sS0FBSzs7OztlQUNwQjs7O3FCQUVKOzs7O1lBRVMsS0FBQyxZQUFZLEtBQUM7Ozs7O1FBSW5CLFNBQVMsS0FBQztRQUNWLE9BQVMsS0FBSyxLQUFDO1FBQ2YsSUFBSSxLQUFLO2VBQ0gsSUFBSSxLQUFDLE1BQU07O1lBQ2IsZ0JBQU0sS0FBSyx5QkFBTTtZQUNqQixlQUFNLE9BQU8seUJBQU0sS0FBQyxNQUFNO2dCQUNDLEtBQUMsUUFBUyxLQUFLLEtBQUs7O2dCQUEvQyxLQUFNLE1BQU0sU0FBUzs7Z0JBQ2xCLEtBQUMsTUFBTTs7Z0JBQ04sS0FBQyxNQUFNLElBQUksRUFBRSxFQUFFLElBQUksR0FBRyxLQUFDLE1BQU07Ozs7Z0JBRTdCLEtBQUMsTUFBTSxVQUFVLEVBQUUsRUFBRSxJQUFJOztZQUM3QixhQUFVLEVBQUUsS0FBSyxTQUFTO1lBQzFCLE1BQU07Ozs7V0E1RmpCOzs7ZUE4Rk0ifQ==
