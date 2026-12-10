var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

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
        this["symbolText"] = this["symbolText"].bind(this)
        this["minWidth"] = this["minWidth"].bind(this)
        this["want"] = this["want"].bind(this)
        this["noText"] = this["noText"].bind(this)
        this["clear"] = this["clear"].bind(this)
        this["onMessage"] = this["onMessage"].bind(this)
        this["onMessageClear"] = this["onMessageClear"].bind(this)
        this["stop"] = this["stop"].bind(this)
        titlemsg.__super__.constructor.call(this,screen,name)
        this.text = undefined
        post.on('message',this.onMessage)
        post.on('message.clear',this.onMessageClear)
    }

    titlemsg.prototype["stop"] = function ()
    {
        clearTimeout(this.timer)
        post.removeListener('message',this.onMessage)
        return post.removeListener('message.clear',this.onMessageClear)
    }

    titlemsg.prototype["onMessageClear"] = function (text)
    {
        if (this.text === text)
        {
            return this.clear()
        }
    }

    titlemsg.prototype["onMessage"] = function (text, opt)
    {
        var k, level, symbol, timeout, _38_27_, _39_28_, _42_24_, _52_24_, _55_30_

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
        level = ((_38_27_=opt.level) != null ? _38_27_ : 'info')
        symbol = ((_39_28_=opt.symbol) != null ? _39_28_ : ((level === 'info' ? '⦿' : '⚠')))
        if (!_k_.empty(opt.body))
        {
            ;(ked != null ? (_42_24_=ked.logfile) != null ? _42_24_.write(`${symbol} ${text}\n${opt.body}`) : undefined : undefined)
            post.emit('message.tab',text,opt.body)
            return
        }
        this.text = text
        this.level = level
        this.symbol = symbol
        this.fg = (_k_.isStr(opt.fg) ? color.values(opt.fg) : opt.fg)
        if (this.level === 'error')
        {
            ;(ked != null ? (_52_24_=ked.logfile) != null ? _52_24_.write(`${this.symbol} ${text}`) : undefined : undefined)
        }
        clearTimeout(this.timer)
        timeout = ((_55_30_=opt.timeout) != null ? _55_30_ : ((this.level === 'info' ? 4000 : 0)))
        if (timeout)
        {
            this.timer = setTimeout(this.clear,timeout)
        }
        return post.emit('redraw')
    }

    titlemsg.prototype["clear"] = function ()
    {
        clearTimeout(this.timer)
        delete this.text
        return post.emit('redraw')
    }

    titlemsg.prototype["noText"] = function ()
    {
        return !(_k_.isStr(this.text))
    }

    titlemsg.prototype["want"] = function ()
    {
        return (this.noText() ? 0 : this.symbolText().length + 2)
    }

    titlemsg.prototype["minWidth"] = function ()
    {
        return (this.noText() ? 0 : 3)
    }

    titlemsg.prototype["symbolText"] = function ()
    {
        return _k_.trim(`${this.symbol} ${this.text}`)
    }

    titlemsg.prototype["onMouse"] = function (event)
    {
        if (this.noText() || !this.cells.isInsideEvent(event))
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
        var ch, colors, content, fg, i, _90_31_

        this.layout(x,y,w,1)
        if (this.noText() || w < 3)
        {
            return
        }
        colors = theme.message[this.level]
        content = this.symbolText()
        if (content.length > w - 2)
        {
            content = (w > 3 ? content.slice(0, w - 3) + '…' : content[0])
        }
        this.cells.set(0,0,'',colors.bg,theme.title.dark)
        var list = _k_.list(content)
        for (i = 0; i < list.length; i++)
        {
            ch = list[i]
            fg = (i === 0 ? (((_90_31_=this.fg) != null ? _90_31_ : colors.symbol)) : colors.fg)
            this.cells.set(i + 1,0,ch,fg,colors.bg)
        }
        return this.cells.set(w - 1,0,'',colors.bg,theme.title.dark)
    }

    return titlemsg
})()

export default titlemsg;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGVtc2cuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvdGl0bGUvdGl0bGVtc2cua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBTTs7T0FDQSxZQUFUO09BQWUsWUFBZjs7T0FDUyxXQUFaOzs7QUFFTixZQUFEOzt5QkFBVTthQUdOLFVBQUcsUUFBTzs7Ozs7Ozs7Ozs7aURBRUEsT0FBTztRQUViLEtBQUMsT0FBTztRQUVSLEtBQUssR0FBRyxVQUFnQixLQUFDO1FBQ3pCLEtBQUssR0FBRyxnQkFBZ0IsS0FBQzs7O3dCQUU3Qjs7UUFFSSxhQUFhLEtBQUM7UUFDZCxLQUFLLGVBQWUsVUFBZ0IsS0FBQztlQUNyQyxLQUFLLGVBQWUsZ0JBQWdCLEtBQUM7Ozt3QkFFekMsNkJBQWdCOztZQUFvQixLQUFDLFNBQVE7O21CQUFyQixLQUFDOzs7O3dCQUV6Qix3QkFBVyxNQUFLOzs7O1lBRUQsVUFBUjs7d0JBQ1csUUFBTzs7O2dCQUFiO3FCQUNHLEtBQUs7OzBCQUNjOzt3QkFBbEIsTUFBTTs7b0JBQ04sSUFBSSxRQUFRO29CQUNaLE9BQU8sS0FBSztvQkFDWjs7OztRQUVaLE9BQUEsY0FBQTtRQUVBLGtCQUFTLElBQUksMkJBQVE7UUFDckIsbUJBQVMsSUFBSSw4QkFBVSxVQUFTLFNBQVMsTUFBTTt1QkFFdEMsSUFBSTs7Y0FDVCx1QkFBQSxJQUFLLDJCQUFTLFNBQVMsVUFBVSxTQUFTLElBQUk7WUFDOUMsS0FBSyxLQUFLLGNBQWMsS0FBSyxJQUFJOzs7UUFHckMsS0FBQyxPQUFTO1FBQ1YsS0FBQyxRQUFTO1FBQ1YsS0FBQyxTQUFTO1FBQ1YsS0FBQyxNQUFtQixVQUFWLElBQUksTUFBWSxNQUFNLE9BQU8sSUFBSSxNQUFNLElBQUk7WUFFbEQsS0FBQyxVQUFTOztjQUNULHVCQUFBLElBQUssMkJBQVMsU0FBUyxLQUFDLFVBQVU7O1FBRXRDLGFBQWEsS0FBQztRQUNkLG9CQUFVLElBQUksK0JBQVcsS0FBQyxVQUFTLFNBQVMsT0FBTztZQUNiOztZQUF0QyxLQUFDLFFBQVEsV0FBVyxLQUFDLE1BQU07O2VBRTNCLEtBQUssS0FBSzs7O3dCQUVkOztRQUVJLGFBQWEsS0FBQztlQUNQLEtBQUM7ZUFDUixLQUFLLEtBQUs7Ozt3QkFFZDs7aUJBQTRCLFVBQVQsS0FBQzs7O3dCQUNwQjs7Z0JBQWUsS0FBQyxXQUFXLElBQUksS0FBQyxhQUFhLFNBQVM7Ozt3QkFDdEQ7O2dCQUFlLEtBQUMsV0FBVyxJQUFJOzs7d0JBQy9COzsyQkFBdUIsS0FBQyxVQUFVLEtBQUM7Ozt3QkFFbkMsc0JBQVM7O1lBRU0sS0FBQyxhQUFnQixLQUFDLE1BQU0sY0FBYzs7bUJBQS9DOztZQUNVLE1BQU0sU0FBUTs7WUFBMUIsS0FBQzs7ZUFDRDs7O3dCQUVKLG1CQUFNLEdBQUUsR0FBRTs7OztRQUVOLEtBQUMsT0FBTyxFQUFFLEVBQUUsRUFBRTtZQUVULEtBQUMsWUFBWSxJQUFJOzs7O1FBRXRCLFNBQVUsTUFBTSxRQUFRLEtBQUM7UUFDekIsVUFBVSxLQUFDO1lBQ1IsUUFBUSxTQUFTLElBQUU7O1lBQ2xCLFdBQVUsSUFBSSxJQUFJLGNBQVEsR0FBSSxJQUFFLEtBQUssTUFBTSxRQUFROztRQUV2RCxLQUFDLE1BQU0sSUFBSSxFQUFFLEVBQUUsSUFBSSxPQUFPLEdBQUcsTUFBTSxNQUFNOzRCQUM3QjthQUFMOztZQUFIO1lBQ0EsTUFBSyxNQUFLLGVBQUssS0FBQyx3QkFBSyxPQUFPLFdBQVUsT0FBTztZQUM3QyxLQUFDLE1BQU0sSUFBSSxJQUFFLEVBQUUsRUFBRSxHQUFHLEdBQUcsT0FBTzs7ZUFDbEMsS0FBQyxNQUFNLElBQUksSUFBRSxFQUFFLEVBQUUsSUFBSSxPQUFPLEdBQUcsTUFBTSxNQUFNOzs7V0F0RmxEOzs7ZUF3Rk0ifQ==
