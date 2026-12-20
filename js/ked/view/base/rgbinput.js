var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var rgbinput

import kxk from "../../../kxk.js"
let post = kxk.post

import theme from "../../theme/theme.js"

import number from "./number.js"


rgbinput = (function ()
{
    _k_.extend(rgbinput, number)
    function rgbinput (screen, name)
    {
        this.screen = screen
        this.name = name
    
        this["onKey"] = this["onKey"].bind(this)
        rgbinput.__super__.constructor.call(this,this.screen,this.name,{min:0,max:255})
        this.drawUnfocusedCursors = false
        this.setColor('bg',theme.colorpicker.bg)
        this.setColor('bg_blur',theme.colorpicker.bg)
        this.setColor('bg_focus',theme.selection.line)
        this.setColor('empty',theme.colorpicker.bg)
        this.textColor = theme.colorpicker.fg
        this.value = 0
        this.set('0')
        this.state.skipAdjustViewForMainCursor = true
        this.pointerType = 'text'
    }

    rgbinput.prototype["draw"] = function ()
    {
        rgbinput.__super__.draw.call(this)
    
        var ch, x

        if (this.hidden() || this.collapsed())
        {
            return
        }
        var list = _k_.list(this.current())
        for (x = 0; x < list.length; x++)
        {
            ch = list[x]
            this.cells.set_fg(x,0,this.textColor)
        }
    }

    rgbinput.prototype["onKey"] = function (key, event)
    {
        if (!this.hasFocus())
        {
            return false
        }
        if (this.hidden() || this.collapsed())
        {
            return false
        }
        switch (event.combo)
        {
            case 'cmd+a':
            case 'cmd+left':
            case 'cmd+right':
            case 'shift+left':
            case 'shift+right':
            case 'left':
            case 'right':
            case 'delete':
            case 'backspace':
            case '1':
            case '2':
            case '3':
            case '4':
            case '5':
            case '6':
            case '7':
            case '8':
            case '9':
            case '0':
                return rgbinput.__super__.onKey.call(this,key,event)

        }

        return false
    }

    return rgbinput
})()

export default rgbinput;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmdiaW5wdXQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvYmFzZS9yZ2JpbnB1dC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNOztPQUNBLFlBQVQ7O09BQ1MsYUFBQTs7O0FBRWxCLFlBQUQ7O3lCQUFVO2FBSU4sVUFBSSxRQUFROztRQUFUO1FBQVE7OztpREFFRCxLQUFDLE9BQU8sS0FBQyxNQUFLLElBQUksRUFBRSxJQUFJO1FBRTlCLEtBQUMsdUJBQXVCO1FBRXhCLEtBQUMsU0FBUyxLQUFXLE1BQU0sWUFBWTtRQUN2QyxLQUFDLFNBQVMsVUFBVyxNQUFNLFlBQVk7UUFDdkMsS0FBQyxTQUFTLFdBQVcsTUFBTSxVQUFVO1FBQ3JDLEtBQUMsU0FBUyxRQUFXLE1BQU0sWUFBWTtRQUV2QyxLQUFDLFlBQVksTUFBTSxZQUFZO1FBQy9CLEtBQUMsUUFBWTtRQUNiLEtBQUMsSUFBSTtRQUVMLEtBQUMsTUFBTSw4QkFBOEI7UUFFckMsS0FBQyxjQUFpQjs7O3dCQUV0Qjs7Ozs7O1lBSVUsS0FBQyxZQUFZLEtBQUM7Ozs7NEJBRVAsS0FBQzthQUFOOztZQUFKO1lBQ0EsS0FBQyxNQUFNLE9BQU8sRUFBRSxFQUFFLEtBQUM7Ozs7d0JBRTNCLG9CQUFPLEtBQUk7O2FBRVEsS0FBQzs7bUJBQWQ7O1lBQ1MsS0FBQyxZQUFZLEtBQUM7O21CQUF2Qjs7Z0JBRUssTUFBTTs7aUJBQ1Q7aUJBQVE7aUJBQVc7aUJBQVk7aUJBQWE7aUJBQzVDO2lCQUFPO2lCQUFRO2lCQUFTO2lCQUN4QjtpQkFBRztpQkFBRztpQkFBRztpQkFBRztpQkFBRztpQkFBRztpQkFBRztpQkFBRztpQkFBRzswREFDZixJQUFJOzs7O2VBQ3BCOzs7V0ExQ1A7OztlQTRDTSJ9
