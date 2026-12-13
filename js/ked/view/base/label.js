var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var label

import sds from "../../../kxk/sds.js"

import kxk from "../../../kxk.js"
let kseg = kxk.kseg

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

    label.prototype["shade"] = function (section)
    {
        var _36_84_

        if (section === 'dim')
        {
            return color.darken(this.color.fg,0.5)
        }
        if (section === 'bright')
        {
            return color.brighten(this.color.fg,0.5)
        }
        return ((_36_84_=((_k_.isStr(section) && section.startsWith('#') ? color.values(section) : null))) != null ? _36_84_ : this.color.fg)
    }

    label.prototype["colors"] = function ()
    {
        var chars, clr, colors, fgc, fgs, i, j, part, plen, pos, section, sections, seg, segs, splitter, _42_23_, _53_23_

        segs = kseg(this.text)
        colors = segs.map((function ()
        {
            return this.color.fg
        }).bind(this))
        fgs = ((_42_23_=this.opt.fgs) != null ? _42_23_ : {})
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
        fgc = ((_53_23_=this.opt.fgc) != null ? _53_23_ : {})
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
        var colors, fg, seg, segs, si, x, _70_27_, _71_29_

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
            seg = ((_70_27_=segs[si]) != null ? _70_27_ : ' ')
            fg = ((_71_29_=colors[si]) != null ? _71_29_ : this.color.fg)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGFiZWwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvYmFzZS9sYWJlbC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQW1CLFVBQU47O09BQ0EsVUFBQTtJQUFNOztPQUNBLFlBQVQ7T0FBZSxZQUFmOztPQUNTLFdBQUE7OztBQUVsQixTQUFEOztzQkFBTzthQVVILE9BQUksUUFBUSxNQUFNOztRQUFmO1FBQVE7UUFBTTs7Ozs7OzhDQUVQLEtBQUMsT0FBTyxLQUFDO1FBRWYsS0FBQyxnQkFBRCxLQUFDO1FBQ0QsS0FBQyxJQUFJLGVBQUwsS0FBQyxJQUFJLHdCQUFNO1FBQ1gsS0FBQyxpQkFBTyxLQUFDLElBQUksMEJBQU87WUFFakIsSUFBSTs7WUFDSCxLQUFDLFNBQVMsS0FBSyxJQUFJLElBQUksTUFBTSxJQUFJOztRQUNyQyxLQUFDLFNBQVMsS0FBSyxJQUFJLElBQUksTUFBTSxJQUFJOzs7cUJBRXJDLGtCQUFNOztRQUFEOzs7cUJBRUw7O2VBQVUsS0FBSyxNQUFNLEtBQUM7OztxQkFFdEIsb0JBQU87Ozs7WUFFOEIsWUFBVzs7bUJBQTFDLE1BQU0sT0FBTyxLQUFDLE1BQU0sR0FBRzs7WUFDVSxZQUFXOzttQkFBNUMsTUFBTSxTQUFTLEtBQUMsTUFBTSxHQUFHOzsyQkFDZixVQUFYLFlBQW1CLFFBQVEsV0FBVyxPQUFPLE1BQU0sT0FBTyxXQUFXLDRCQUFRLEtBQUMsTUFBTTs7O3FCQUV6Rjs7OztRQUVJLE9BQVMsS0FBSyxLQUFDO1FBQ2YsU0FBUyxLQUFLOzttQkFBTyxLQUFDLE1BQU07O1FBQzVCLGdCQUFNLEtBQUMsSUFBSTthQUNQLFlBQXFCOztZQUFaLFdBQVk7aUJBQ0wsS0FBQyxLQUFLLFNBQVM7O2dCQUEvQjs7WUFDQSxNQUFNO2dDQUNRLEtBQUMsS0FBSyxNQUFNO2lCQUFqQjs7Z0JBQUw7Z0JBQ0EsTUFBTyxLQUFDLE1BQU0sU0FBUztnQkFDdkIsT0FBTyxLQUFLLE1BQU07cUJBQ2QsSUFBSyxPQUFJOztvQkFDVCxPQUFPLE1BQUksS0FBSzs7Z0JBQ3BCLE9BQU8sT0FBTyxLQUFLLFVBQVU7O1lBQ2pDOztRQUNKLGdCQUFNLEtBQUMsSUFBSTthQUNQLFNBQWlCOztZQUFYLFVBQVc7WUFDakIsTUFBTSxLQUFDLE1BQU07aUNBQ0E7aUJBQUw7O2dCQUFKO29CQUNtQixNQUFNLFNBQVM7O29CQUFsQyxPQUFPLEtBQUs7Ozs7ZUFDcEI7OztxQkFFSjs7OztZQUVTLEtBQUMsWUFBWSxLQUFDOzs7OztRQUluQixTQUFTLEtBQUM7UUFDVixPQUFTLEtBQUssS0FBQztRQUNmLElBQUksS0FBSztlQUNILElBQUksS0FBQyxNQUFNOztZQUNiLGdCQUFNLEtBQUsseUJBQU07WUFDakIsZUFBTSxPQUFPLHlCQUFNLEtBQUMsTUFBTTtnQkFDdkIsS0FBQyxNQUFNOztnQkFDTixLQUFDLE1BQU0sSUFBSSxFQUFFLEVBQUUsSUFBSSxHQUFHLEtBQUMsTUFBTTs7OztnQkFFN0IsS0FBQyxNQUFNLFVBQVUsRUFBRSxFQUFFLElBQUk7O1lBQzdCLGFBQVUsRUFBRSxLQUFLLFNBQVM7WUFDMUIsTUFBTTs7OztXQXZFakI7OztlQXlFTSJ9
