var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}}

var label

import sds from "../../../kxk/sds.js"

import theme from "../../theme/theme.js"

import view from "./view.js"


label = (function ()
{
    _k_.extend(label, view)
    function label (screen, name, opt)
    {
        this.screen = screen
        this.name = name
        this.opt = opt
    
        label.__super__.constructor.call(this,this.screen,this.name)
    
        var _11_13_, _12_16_, _13_26_

        this.opt = ((_11_13_=this.opt) != null ? _11_13_ : {})
        this.opt.fg = ((_12_16_=this.opt.fg) != null ? _12_16_ : 'label.fg')
        this.text = ((_13_26_=this.opt.text) != null ? _13_26_ : '')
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

    label.prototype["draw"] = function ()
    {
        var x, _31_41_, _33_47_

        if (this.hidden() || this.collapsed())
        {
            return
        }
        label.__super__.draw.call(this)
        for (x = 0; x < this.cells.cols; x++)
        {
            if (this.color.bg)
            {
                this.cells.set(x,0,(((_31_41_=this.text[x]) != null ? _31_41_ : ' ')),this.color.fg,this.color.bg)
            }
            else
            {
                this.cells.set_ch_fg(x,0,(((_33_47_=this.text[x]) != null ? _33_47_ : ' ')),this.color.fg)
            }
        }
    }

    return label
})()

export default label;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGFiZWwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvYmFzZS9sYWJlbC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQW1CLFVBQU47O09BQ00sWUFBVDs7T0FDUyxXQUFBOzs7QUFFbEIsU0FBRDs7c0JBQU87YUFFSCxPQUFJLFFBQVEsTUFBTTs7UUFBZjtRQUFRO1FBQU07OzhDQUVQLEtBQUMsT0FBTyxLQUFDOzs7O1FBRWYsS0FBQyxnQkFBRCxLQUFDO1FBQ0QsS0FBQyxJQUFJLGVBQUwsS0FBQyxJQUFJLHdCQUFNO1FBQ1gsS0FBQyxpQkFBTyxLQUFDLElBQUksMEJBQU87WUFFakIsSUFBSTs7WUFDSCxLQUFDLFNBQVMsS0FBSyxJQUFJLElBQUksTUFBTSxJQUFJOztRQUNyQyxLQUFDLFNBQVMsS0FBSyxJQUFJLElBQUksTUFBTSxJQUFJOzs7cUJBRXJDLGtCQUFNOztRQUFEOzs7cUJBRUw7O2VBQVUsS0FBQyxLQUFLOzs7cUJBRWhCOzs7O1lBRVMsS0FBQyxZQUFZLEtBQUM7Ozs7O2FBSWYsSUFBSyxPQUFJLEtBQUMsTUFBTTs7Z0JBQ2IsS0FBQyxNQUFNOztnQkFDTixLQUFDLE1BQU0sSUFBSSxFQUFFLGFBQUcsS0FBQyxLQUFLLHdCQUFLLE1BQUssS0FBQyxNQUFNLEdBQUcsS0FBQyxNQUFNOzs7O2dCQUVqRCxLQUFDLE1BQU0sVUFBVSxFQUFFLGFBQUcsS0FBQyxLQUFLLHdCQUFLLE1BQUssS0FBQyxNQUFNOzs7OztXQTVCNUQ7OztlQThCTSJ9
//# sourceURL=../../../../kode/ked/view/base/label.kode
