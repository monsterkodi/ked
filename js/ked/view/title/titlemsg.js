var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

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
        var k, timeout, _39_28_, _40_29_, _44_24_, _47_30_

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
        this.level = ((_39_28_=opt.level) != null ? _39_28_ : 'info')
        this.symbol = ((_40_29_=opt.symbol) != null ? _40_29_ : ((this.level === 'info' ? '⦿' : '⚠')))
        this.fg = (_k_.isStr(opt.fg) ? color.values(opt.fg) : opt.fg)
        if (this.level === 'error')
        {
            ;(ked != null ? (_44_24_=ked.logfile) != null ? _44_24_.write(`${this.symbol} ${text}`) : undefined : undefined)
        }
        clearTimeout(this.timer)
        timeout = ((_47_30_=opt.timeout) != null ? _47_30_ : ((this.level === 'info' ? 4000 : 0)))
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
        var ch, colors, content, fg, i, _82_31_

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
            fg = (i === 0 ? (((_82_31_=this.fg) != null ? _82_31_ : colors.symbol)) : colors.fg)
            this.cells.set(i + 1,0,ch,fg,colors.bg)
        }
        return this.cells.set(w - 1,0,'',colors.bg,theme.title.dark)
    }

    return titlemsg
})()

export default titlemsg;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGVtc2cuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvdGl0bGUvdGl0bGVtc2cua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNhLFVBQUE7SUFBTTs7T0FDQSxZQUFUO09BQWUsWUFBZjs7T0FDUyxXQUFaOzs7QUFFTixZQUFEOzt5QkFBVTthQUdOLFVBQUcsUUFBTzs7Ozs7Ozs7Ozs7aURBRUEsT0FBTztRQUViLEtBQUMsT0FBTztRQUVSLEtBQUssR0FBRyxVQUFnQixLQUFDO1FBQ3pCLEtBQUssR0FBRyxnQkFBZ0IsS0FBQzs7O3dCQUU3Qjs7UUFFSSxhQUFhLEtBQUM7UUFDZCxLQUFLLGVBQWUsVUFBZ0IsS0FBQztlQUNyQyxLQUFLLGVBQWUsZ0JBQWdCLEtBQUM7Ozt3QkFFekMsNkJBQWdCOztZQUFvQixLQUFDLFNBQVE7O21CQUFyQixLQUFDOzs7O3dCQUV6Qix3QkFBVyxNQUFLOzs7O1lBRUQsVUFBUjs7d0JBQ1csUUFBTzs7O2dCQUFiO3FCQUNHLEtBQUs7OzBCQUNjOzt3QkFBbEIsTUFBTTs7b0JBQ04sSUFBSSxRQUFRO29CQUNaLE9BQU8sS0FBSztvQkFDWjs7OztRQUVaLE9BQUEsY0FBQTtRQUVBLEtBQUMsT0FBUztRQUNWLEtBQUMsa0JBQVMsSUFBSSwyQkFBUTtRQUN0QixLQUFDLG1CQUFTLElBQUksOEJBQVUsS0FBQyxVQUFTLFNBQVMsTUFBTTtRQUNqRCxLQUFDLE1BQW1CLFVBQVYsSUFBSSxNQUFZLE1BQU0sT0FBTyxJQUFJLE1BQU0sSUFBSTtZQUVsRCxLQUFDLFVBQVM7O2NBQ1QsdUJBQUEsSUFBSywyQkFBUyxTQUFTLEtBQUMsVUFBVTs7UUFFdEMsYUFBYSxLQUFDO1FBQ2Qsb0JBQVUsSUFBSSwrQkFBVyxLQUFDLFVBQVMsU0FBUyxPQUFPO1lBQ2I7O1lBQXRDLEtBQUMsUUFBUSxXQUFXLEtBQUMsTUFBTTs7ZUFFM0IsS0FBSyxLQUFLOzs7d0JBRWQ7O1FBRUksYUFBYSxLQUFDO2VBQ1AsS0FBQztlQUNSLEtBQUssS0FBSzs7O3dCQUVkOztpQkFBNEIsVUFBVCxLQUFDOzs7d0JBQ3BCOztnQkFBZSxLQUFDLFdBQVcsSUFBSSxLQUFDLGFBQWEsU0FBUzs7O3dCQUN0RDs7Z0JBQWUsS0FBQyxXQUFXLElBQUk7Ozt3QkFDL0I7OzJCQUF1QixLQUFDLFVBQVUsS0FBQzs7O3dCQUVuQyxzQkFBUzs7WUFFTSxLQUFDLGFBQWdCLEtBQUMsTUFBTSxjQUFjOzttQkFBL0M7O1lBQ1UsTUFBTSxTQUFROztZQUExQixLQUFDOztlQUNEOzs7d0JBRUosbUJBQU0sR0FBRSxHQUFFOzs7O1FBRU4sS0FBQyxPQUFPLEVBQUUsRUFBRSxFQUFFO1lBRVQsS0FBQyxZQUFZLElBQUk7Ozs7UUFFdEIsU0FBVSxNQUFNLFFBQVEsS0FBQztRQUN6QixVQUFVLEtBQUM7WUFDUixRQUFRLFNBQVMsSUFBRTs7WUFDbEIsV0FBVSxJQUFJLElBQUksY0FBUSxHQUFJLElBQUUsS0FBSyxNQUFNLFFBQVE7O1FBRXZELEtBQUMsTUFBTSxJQUFJLEVBQUUsRUFBRSxJQUFJLE9BQU8sR0FBRyxNQUFNLE1BQU07NEJBQzdCO2FBQUw7O1lBQUg7WUFDQSxNQUFLLE1BQUssZUFBSyxLQUFDLHdCQUFLLE9BQU8sV0FBVSxPQUFPO1lBQzdDLEtBQUMsTUFBTSxJQUFJLElBQUUsRUFBRSxFQUFFLEdBQUcsR0FBRyxPQUFPOztlQUNsQyxLQUFDLE1BQU0sSUFBSSxJQUFFLEVBQUUsRUFBRSxJQUFJLE9BQU8sR0FBRyxNQUFNLE1BQU07OztXQTlFbEQ7OztlQWdGTSJ9
