var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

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
        var k, timeout, _35_28_, _36_29_, _39_20_, _42_30_

        if (_k_.isObj(text))
        {
            var list = ['error','info']
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                k = list[_a_]
                if ((text[k] != null))
                {
                    if (!(opt != null))
                    {
                        opt = text
                    }
                    opt.level = k
                    text = text[k]
                    break
                }
            }
        }
        opt = (opt != null ? opt : {})
        this.text = text
        this.level = ((_35_28_=opt.level) != null ? _35_28_ : 'info')
        this.symbol = ((_36_29_=opt.symbol) != null ? _36_29_ : ((this.level === 'info' ? '⦿' : '⚠')))
        this.fg = (_k_.isStr(opt.fg) ? color.values(opt.fg) : opt.fg)
        ;(ked != null ? (_39_20_=ked.logfile) != null ? _39_20_.write(`${this.symbol} ${text}`) : undefined : undefined)
        clearTimeout(this.timer)
        timeout = ((_42_30_=opt.timeout) != null ? _42_30_ : ((this.level === 'info' ? 4000 : 0)))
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
        var ch, colors, content, fg, i, _74_31_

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
            fg = (i === 0 ? (((_74_31_=this.fg) != null ? _74_31_ : colors.symbol)) : colors.fg)
            this.cells.set(i + 1,0,ch,fg,colors.bg)
        }
        return this.cells.set(w - 1,0,'',colors.bg,theme.title.dark)
    }

    return titlemsg
})()

export default titlemsg;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGVtc2cuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvdGl0bGUvdGl0bGVtc2cua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBTTs7T0FDQSxZQUFUO09BQWUsWUFBZjs7T0FDUyxXQUFaOzs7QUFFTixZQUFEOzt5QkFBVTthQUdOLFVBQUcsUUFBTzs7Ozs7Ozs7aURBRUEsT0FBTztRQUViLEtBQUMsT0FBTztRQUVSLEtBQUssR0FBRyxVQUFVLEtBQUM7Ozt3QkFFdkI7O1FBRUksYUFBYSxLQUFDO2VBQ2QsS0FBSyxlQUFlLFVBQVUsS0FBQzs7O3dCQUVuQyx3QkFBVyxNQUFLOzs7O1lBRUQsVUFBUjs7d0JBQ1csUUFBTzs7O2dCQUFiO3FCQUNHLEtBQUs7OzBCQUNjOzt3QkFBbEIsTUFBTTs7b0JBQ04sSUFBSSxRQUFRO29CQUNaLE9BQU8sS0FBSztvQkFDWjs7OztRQUVaLE9BQUEsY0FBQTtRQUVBLEtBQUMsT0FBUztRQUNWLEtBQUMsa0JBQVMsSUFBSSwyQkFBUTtRQUN0QixLQUFDLG1CQUFTLElBQUksOEJBQVUsS0FBQyxVQUFTLFNBQVMsTUFBTTtRQUNqRCxLQUFDLE1BQW1CLFVBQVYsSUFBSSxNQUFZLE1BQU0sT0FBTyxJQUFJLE1BQU0sSUFBSTtVQUVyRCx1QkFBQSxJQUFLLDJCQUFTLFNBQVMsS0FBQyxVQUFVO1FBRWxDLGFBQWEsS0FBQztRQUNkLG9CQUFVLElBQUksK0JBQVcsS0FBQyxVQUFTLFNBQVMsT0FBTztZQUNiOztZQUF0QyxLQUFDLFFBQVEsV0FBVyxLQUFDLE1BQU07O2VBRTNCLEtBQUssS0FBSzs7O3dCQUVkOztRQUVJLGFBQWEsS0FBQztRQUNkLEtBQUMsT0FBTztlQUNSLEtBQUssS0FBSzs7O3dCQUVkOzsyQkFBbUIsS0FBQyxTQUFRLElBQUksS0FBQyxLQUFLLFNBQVM7Ozt3QkFDL0M7OzJCQUFtQixLQUFDLFNBQVEsSUFBSTs7O3dCQUVoQyxzQkFBUzs7dUJBRVksS0FBQyxXQUFhLEtBQUMsTUFBTSxjQUFjOzttQkFBbEQ7O1lBQ1UsTUFBTSxTQUFROztZQUExQixLQUFDOztlQUNEOzs7d0JBRUosbUJBQU0sR0FBRSxHQUFFOzs7O1FBRU4sS0FBQyxPQUFPLEVBQUUsRUFBRSxFQUFFO3VCQUVILEtBQUMsVUFBUyxJQUFJOzs7O1FBRXpCLFNBQVUsTUFBTSxRQUFRLEtBQUM7UUFDekIsYUFBYSxLQUFDLFVBQVUsS0FBQztZQUNXLFFBQVEsU0FBUyxJQUFFOztZQUF2RCxVQUFVLGNBQVEsR0FBSSxJQUFFLEtBQUs7O1FBRTdCLEtBQUMsTUFBTSxJQUFJLEVBQUUsRUFBRSxJQUFJLE9BQU8sR0FBRyxNQUFNLE1BQU07NEJBQzdCO2FBQUw7O1lBQUg7WUFDQSxNQUFLLE1BQUssZUFBSyxLQUFDLHdCQUFLLE9BQU8sV0FBVSxPQUFPO1lBQzdDLEtBQUMsTUFBTSxJQUFJLElBQUUsRUFBRSxFQUFFLEdBQUcsR0FBRyxPQUFPOztlQUNsQyxLQUFDLE1BQU0sSUFBSSxJQUFFLEVBQUUsRUFBRSxJQUFJLE9BQU8sR0FBRyxNQUFNLE1BQU07OztXQXRFbEQ7OztlQXdFTSJ9
