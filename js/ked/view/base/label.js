var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var label

import sds from "../../../kxk/sds.js"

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
    
        var _17_13_, _18_16_, _19_26_

        this["colors"] = this["colors"].bind(this)
        this["shade"] = this["shade"].bind(this)
        label.__super__.constructor.call(this,this.screen,this.name)
        this.opt = ((_17_13_=this.opt) != null ? _17_13_ : {})
        this.opt.fg = ((_18_16_=this.opt.fg) != null ? _18_16_ : 'label.fg')
        this.text = ((_19_26_=this.opt.text) != null ? _19_26_ : '')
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
        return this.text.length
    }

    label.prototype["shade"] = function (section)
    {
        var _33_84_

        if (section === 'dim')
        {
            return color.darken(this.color.fg,0.5)
        }
        if (section === 'bright')
        {
            return color.brighten(this.color.fg,0.5)
        }
        return ((_33_84_=((_k_.isStr(section) && section.startsWith('#') ? color.values(section) : null))) != null ? _33_84_ : this.color.fg)
    }

    label.prototype["colors"] = function ()
    {
        var clr, colors, fgs, i, j, part, pos, sections, splitter, _38_23_

        colors = (function() { var r = []; for (var i = 0; i < this.text.length; i++){ r.push(i); } return r; }).apply(this).map((function ()
        {
            return this.color.fg
        }).bind(this))
        fgs = ((_38_23_=this.opt.fgs) != null ? _38_23_ : {})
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
                for (j = 0; j < part.length; j++)
                {
                    colors[pos + j] = clr
                }
                pos += part.length + splitter.length
            }
            break
        }
        return colors
    }

    label.prototype["draw"] = function ()
    {
        var colors, fg, x, _58_27_, _60_41_, _62_47_

        if (this.hidden() || this.collapsed())
        {
            return
        }
        label.__super__.draw.call(this)
        colors = this.colors()
        for (x = 0; x < this.cells.cols; x++)
        {
            fg = ((_58_27_=colors[x]) != null ? _58_27_ : this.color.fg)
            if (this.color.bg)
            {
                this.cells.set(x,0,(((_60_41_=this.text[x]) != null ? _60_41_ : ' ')),fg,this.color.bg)
            }
            else
            {
                this.cells.set_ch_fg(x,0,(((_62_47_=this.text[x]) != null ? _62_47_ : ' ')),fg)
            }
        }
    }

    return label
})()

export default label;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGFiZWwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvYmFzZS9sYWJlbC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQW1CLFVBQU47O09BQ00sWUFBVDtPQUFlLFlBQWY7O09BQ1MsV0FBQTs7O0FBRWxCLFNBQUQ7O3NCQUFPO2FBUUgsT0FBSSxRQUFRLE1BQU07O1FBQWY7UUFBUTtRQUFNOzs7Ozs7OENBRVAsS0FBQyxPQUFPLEtBQUM7UUFFZixLQUFDLGdCQUFELEtBQUM7UUFDRCxLQUFDLElBQUksZUFBTCxLQUFDLElBQUksd0JBQU07UUFDWCxLQUFDLGlCQUFPLEtBQUMsSUFBSSwwQkFBTztZQUVqQixJQUFJOztZQUNILEtBQUMsU0FBUyxLQUFLLElBQUksSUFBSSxNQUFNLElBQUk7O1FBQ3JDLEtBQUMsU0FBUyxLQUFLLElBQUksSUFBSSxNQUFNLElBQUk7OztxQkFFckMsa0JBQU07O1FBQUQ7OztxQkFFTDs7ZUFBVSxLQUFDLEtBQUs7OztxQkFFaEIsb0JBQU87Ozs7WUFFOEIsWUFBVzs7bUJBQTFDLE1BQU0sT0FBTyxLQUFDLE1BQU0sR0FBRzs7WUFDVSxZQUFXOzttQkFBNUMsTUFBTSxTQUFTLEtBQUMsTUFBTSxHQUFHOzsyQkFDZixVQUFYLFlBQW1CLFFBQVEsV0FBVyxPQUFPLE1BQU0sT0FBTyxXQUFXLDRCQUFRLEtBQUMsTUFBTTs7O3FCQUV6Rjs7OztRQUVJLGdEQUFVLE9BQUksS0FBQyxLQUFLLG9EQUFROzttQkFBTyxLQUFDLE1BQU07O1FBQzFDLGdCQUFNLEtBQUMsSUFBSTthQUNQLFlBQXFCOztZQUFaLFdBQVk7aUJBQ0wsS0FBQyxLQUFLLFNBQVM7O2dCQUEvQjs7WUFDQSxNQUFNO2dDQUNRLEtBQUMsS0FBSyxNQUFNO2lCQUFqQjs7Z0JBQUw7Z0JBQ0EsTUFBTSxLQUFDLE1BQU0sU0FBUztxQkFDbEIsSUFBSyxPQUFJLEtBQUs7O29CQUNkLE9BQU8sTUFBSSxLQUFLOztnQkFDcEIsT0FBTyxLQUFLLFNBQVMsU0FBUzs7WUFDbEM7O2VBQ0o7OztxQkFFSjs7OztZQUVTLEtBQUMsWUFBWSxLQUFDOzs7OztRQUluQixTQUFTLEtBQUM7YUFDTixJQUFLLE9BQUksS0FBQyxNQUFNOztZQUNoQixlQUFLLE9BQU8sd0JBQUssS0FBQyxNQUFNO2dCQUNyQixLQUFDLE1BQU07O2dCQUNOLEtBQUMsTUFBTSxJQUFJLEVBQUUsYUFBRyxLQUFDLEtBQUssd0JBQUssTUFBSyxHQUFHLEtBQUMsTUFBTTs7OztnQkFFMUMsS0FBQyxNQUFNLFVBQVUsRUFBRSxhQUFHLEtBQUMsS0FBSyx3QkFBSyxNQUFLOzs7OztXQXpEckQ7OztlQTJETSJ9
