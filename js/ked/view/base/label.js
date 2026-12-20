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
        this["showText"] = this["showText"].bind(this)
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

    label.prototype["showText"] = function (text)
    {
        return this.set(text)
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
        over = this.hover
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
        var _58_84_

        if (section === 'dim')
        {
            return color.darken(this.color.fg,0.5)
        }
        if (section === 'bright')
        {
            return color.brighten(this.color.fg,0.5)
        }
        return ((_58_84_=((_k_.isStr(section) && section.startsWith('#') ? color.values(section) : null))) != null ? _58_84_ : this.color.fg)
    }

    label.prototype["colors"] = function ()
    {
        var chars, clr, colors, fgc, fgs, i, j, part, plen, pos, section, sections, seg, segs, splitter, _64_23_, _75_23_

        segs = kseg(this.text)
        colors = segs.map((function ()
        {
            return this.color.fg
        }).bind(this))
        fgs = ((_64_23_=this.opt.fgs) != null ? _64_23_ : {})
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
        fgc = ((_75_23_=this.opt.fgc) != null ? _75_23_ : {})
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
        var colors, fg, seg, segs, si, x, _92_27_, _93_29_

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
            seg = ((_92_27_=segs[si]) != null ? _92_27_ : ' ')
            fg = ((_93_29_=colors[si]) != null ? _93_29_ : this.color.fg)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGFiZWwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvYmFzZS9sYWJlbC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQW1CLFVBQU47O09BQ0EsVUFBQTtJQUFNO0lBQUs7O09BQ0wsWUFBVDtPQUFlLFlBQWY7O09BQ1MsV0FBQTs7O0FBRWxCLFNBQUQ7O3NCQUFPO2FBVUgsT0FBSSxRQUFRLE1BQU07O1FBQWY7UUFBUTtRQUFNOzs7Ozs7Ozs4Q0FFUCxLQUFDLE9BQU8sS0FBQztRQUVmLEtBQUMsZ0JBQUQsS0FBQztRQUNELEtBQUMsSUFBSSxlQUFMLEtBQUMsSUFBSSx3QkFBTTtRQUNYLEtBQUMsaUJBQU8sS0FBQyxJQUFJLDBCQUFPO1lBRWpCLElBQUk7O1lBQ0gsS0FBQyxTQUFTLEtBQUssSUFBSSxJQUFJLE1BQU0sSUFBSTs7UUFDckMsS0FBQyxTQUFTLEtBQUssSUFBSSxJQUFJLE1BQU0sSUFBSTs7O3FCQUVyQyxrQkFBTTs7UUFBRDs7O3FCQUVMLHVCQUFVOztlQUFRLEtBQUMsSUFBSTs7O3FCQUV2Qjs7ZUFBVSxLQUFLLE1BQU0sS0FBQzs7O3FCQUV0QixzQkFBUzs7OztZQUVDLEtBQUMsWUFBWSxLQUFDOzs7O1FBRXBCLHdDQUFZO2FBQ0MsS0FBQyxJQUFJOzttQkFBaEI7O1FBRUYsT0FBTyxLQUFDO1lBRUwsU0FBUSxLQUFDOztZQUNSLEtBQUMsT0FBTztZQUNSLEtBQUssS0FBSyxZQUFXLE9BQU8sWUFBWTtZQUN4QyxLQUFDOztZQUVGLFFBQVMsTUFBTSxTQUFRLFdBQVksTUFBTSxXQUFVOztZQUNsRCxLQUFDLEtBQUssUUFBUTtvQkFDWixPQUFPOztlQUViOzs7cUJBRUosb0JBQU87Ozs7WUFFOEIsWUFBVzs7bUJBQTFDLE1BQU0sT0FBTyxLQUFDLE1BQU0sR0FBRzs7WUFDVSxZQUFXOzttQkFBNUMsTUFBTSxTQUFTLEtBQUMsTUFBTSxHQUFHOzsyQkFDZixVQUFYLFlBQW1CLFFBQVEsV0FBVyxPQUFPLE1BQU0sT0FBTyxXQUFXLDRCQUFRLEtBQUMsTUFBTTs7O3FCQUV6Rjs7OztRQUVJLE9BQVMsS0FBSyxLQUFDO1FBQ2YsU0FBUyxLQUFLOzttQkFBTyxLQUFDLE1BQU07O1FBQzVCLGdCQUFNLEtBQUMsSUFBSTthQUNQLFlBQXFCOztZQUFaLFdBQVk7aUJBQ0wsS0FBQyxLQUFLLFNBQVM7O2dCQUEvQjs7WUFDQSxNQUFNO2dDQUNRLEtBQUMsS0FBSyxNQUFNO2lCQUFqQjs7Z0JBQUw7Z0JBQ0EsTUFBTyxLQUFDLE1BQU0sU0FBUztnQkFDdkIsT0FBTyxLQUFLLE1BQU07cUJBQ2QsSUFBSyxPQUFJOztvQkFDVCxPQUFPLE1BQUksS0FBSzs7Z0JBQ3BCLE9BQU8sT0FBTyxLQUFLLFVBQVU7O1lBQ2pDOztRQUNKLGdCQUFNLEtBQUMsSUFBSTthQUNQLFNBQWlCOztZQUFYLFVBQVc7WUFDakIsTUFBTSxLQUFDLE1BQU07aUNBQ0E7aUJBQUw7O2dCQUFKO29CQUNtQixNQUFNLFNBQVM7O29CQUFsQyxPQUFPLEtBQUs7Ozs7ZUFDcEI7OztxQkFFSjs7OztZQUVVLEtBQUMsWUFBWSxLQUFDOzs7OztRQUlwQixTQUFTLEtBQUM7UUFDVixPQUFTLEtBQUssS0FBQztRQUNmLElBQUksS0FBSztlQUNILElBQUksS0FBQyxNQUFNOztZQUNiLGdCQUFNLEtBQUsseUJBQU07WUFDakIsZUFBTSxPQUFPLHlCQUFNLEtBQUMsTUFBTTtnQkFDQyxLQUFDLFFBQVMsS0FBSyxLQUFLOztnQkFBL0MsS0FBTSxNQUFNLFNBQVM7O2dCQUNsQixLQUFDLE1BQU07O2dCQUNOLEtBQUMsTUFBTSxJQUFJLEVBQUUsRUFBRSxJQUFJLEdBQUcsS0FBQyxNQUFNOzs7O2dCQUU3QixLQUFDLE1BQU0sVUFBVSxFQUFFLEVBQUUsSUFBSTs7WUFDN0IsYUFBVSxFQUFFLEtBQUssU0FBUztZQUMxQixNQUFNOzs7O1dBOUZqQjs7O2VBZ0dNIn0=
