var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var titlemsg

import kxk from "../../../kxk.js"
let post = kxk.post

import color from "../../theme/color.js"
import theme from "../../theme/theme.js"

import view from "../base/view.js"


titlemsg = (function ()
{
    _k_.extend(titlemsg, view)
    function titlemsg (screen, name)
    {
        this["onMouse"] = this["onMouse"].bind(this)
        this["minWidth"] = this["minWidth"].bind(this)
        this["want"] = this["want"].bind(this)
        this["clear"] = this["clear"].bind(this)
        this["onMessage"] = this["onMessage"].bind(this)
        this["stop"] = this["stop"].bind(this)
        titlemsg.__super__.constructor.call(this,screen,name)
        this.text = ''
        post.on('message',this.onMessage)
    }

    titlemsg.prototype["stop"] = function ()
    {
        clearTimeout(this.timer)
        return post.removeListener('message',this.onMessage)
    }

    titlemsg.prototype["onMessage"] = function (text, opt)
    {
        var timeout, _27_28_, _28_29_, _31_20_, _34_30_

        opt = (opt != null ? opt : {})
        this.text = text
        this.level = ((_27_28_=opt.level) != null ? _27_28_ : 'error')
        this.symbol = ((_28_29_=opt.symbol) != null ? _28_29_ : ((this.level === 'info' ? 'ℹ' : '⚠')))
        this.fg = (_k_.isStr(opt.fg) ? color.values(opt.fg) : opt.fg)
        ;(ked != null ? (_31_20_=ked.logfile) != null ? _31_20_.write(`${this.symbol} ${text}`) : undefined : undefined)
        clearTimeout(this.timer)
        timeout = ((_34_30_=opt.timeout) != null ? _34_30_ : ((this.level === 'info' ? 4000 : 0)))
        if (timeout)
        {
            this.timer = setTimeout(this.clear,timeout)
        }
        return post.emit('redraw')
    }

    titlemsg.prototype["clear"] = function ()
    {
        clearTimeout(this.timer)
        this.text = ''
        return post.emit('redraw')
    }

    titlemsg.prototype["want"] = function ()
    {
        return (_k_.empty((this.text)) ? 0 : this.text.length + 4)
    }

    titlemsg.prototype["minWidth"] = function ()
    {
        return (_k_.empty((this.text)) ? 0 : 4)
    }

    titlemsg.prototype["onMouse"] = function (event)
    {
        if (_k_.empty((this.text)) || !this.cells.isInsideEvent(event))
        {
            return false
        }
        if (event.type === 'press')
        {
            this.clear()
        }
        return true
    }

    titlemsg.prototype["draw"] = function (x, y, w)
    {
        var ch, colors, content, fg, i, _66_31_

        this.layout(x,y,w,1)
        if (_k_.empty((this.text)) || w < 4)
        {
            return
        }
        colors = theme.message[this.level]
        content = `${this.symbol} ${this.text}`
        if (content.length > w - 2)
        {
            content = content.slice(0, w - 3) + '…'
        }
        this.cells.set(0,0,'',colors.bg,theme.title.dark)
        var list = _k_.list(content)
        for (i = 0; i < list.length; i++)
        {
            ch = list[i]
            fg = (i === 0 ? (((_66_31_=this.fg) != null ? _66_31_ : colors.symbol)) : colors.fg)
            this.cells.set(i + 1,0,ch,fg,colors.bg)
        }
        return this.cells.set(w - 1,0,'',colors.bg,theme.title.dark)
    }

    return titlemsg
})()

export default titlemsg;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGVtc2cuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvdGl0bGUvdGl0bGVtc2cua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBTTs7T0FDQSxZQUFUO09BQWUsWUFBZjs7T0FDUyxXQUFaOzs7QUFFTixZQUFEOzt5QkFBVTthQUdOLFVBQUcsUUFBTzs7Ozs7Ozs7aURBRUEsT0FBTztRQUViLEtBQUMsT0FBTztRQUVSLEtBQUssR0FBRyxVQUFVLEtBQUM7Ozt3QkFFdkI7O1FBRUksYUFBYSxLQUFDO2VBQ2QsS0FBSyxlQUFlLFVBQVUsS0FBQzs7O3dCQUVuQyx3QkFBVyxNQUFLOzs7O1FBRVosT0FBQSxjQUFBO1FBRUEsS0FBQyxPQUFTO1FBQ1YsS0FBQyxrQkFBUyxJQUFJLDJCQUFRO1FBQ3RCLEtBQUMsbUJBQVMsSUFBSSw4QkFBVSxLQUFDLFVBQVMsU0FBUyxNQUFNO1FBQ2pELEtBQUMsTUFBbUIsVUFBVixJQUFJLE1BQVksTUFBTSxPQUFPLElBQUksTUFBTSxJQUFJO1VBRXJELHVCQUFBLElBQUssMkJBQVMsU0FBUyxLQUFDLFVBQVU7UUFFbEMsYUFBYSxLQUFDO1FBQ2Qsb0JBQVUsSUFBSSwrQkFBVyxLQUFDLFVBQVMsU0FBUyxPQUFPO1lBQ2I7O1lBQXRDLEtBQUMsUUFBUSxXQUFXLEtBQUMsTUFBTTs7ZUFFM0IsS0FBSyxLQUFLOzs7d0JBRWQ7O1FBRUksYUFBYSxLQUFDO1FBQ2QsS0FBQyxPQUFPO2VBQ1IsS0FBSyxLQUFLOzs7d0JBRWQ7OzJCQUFtQixLQUFDLFNBQVEsSUFBSSxLQUFDLEtBQUssU0FBUzs7O3dCQUMvQzs7MkJBQW1CLEtBQUMsU0FBUSxJQUFJOzs7d0JBRWhDLHNCQUFTOzt1QkFFWSxLQUFDLFdBQWEsS0FBQyxNQUFNLGNBQWM7O21CQUFsRDs7WUFDVSxNQUFNLFNBQVE7O1lBQTFCLEtBQUM7O2VBQ0Q7Ozt3QkFFSixtQkFBTSxHQUFFLEdBQUU7Ozs7UUFFTixLQUFDLE9BQU8sRUFBRSxFQUFFLEVBQUU7dUJBRUgsS0FBQyxVQUFTLElBQUk7Ozs7UUFFekIsU0FBVSxNQUFNLFFBQVEsS0FBQztRQUN6QixhQUFhLEtBQUMsVUFBVSxLQUFDO1lBQ1csUUFBUSxTQUFTLElBQUU7O1lBQXZELFVBQVUsY0FBUSxHQUFJLElBQUUsS0FBSzs7UUFFN0IsS0FBQyxNQUFNLElBQUksRUFBRSxFQUFFLElBQUksT0FBTyxHQUFHLE1BQU0sTUFBTTs0QkFDN0I7YUFBTDs7WUFBSDtZQUNBLE1BQUssTUFBSyxlQUFLLEtBQUMsd0JBQUssT0FBTyxXQUFVLE9BQU87WUFDN0MsS0FBQyxNQUFNLElBQUksSUFBRSxFQUFFLEVBQUUsR0FBRyxHQUFHLE9BQU87O2VBQ2xDLEtBQUMsTUFBTSxJQUFJLElBQUUsRUFBRSxFQUFFLElBQUksT0FBTyxHQUFHLE1BQU0sTUFBTTs7O1dBOURsRDs7O2VBZ0VNIn0=
