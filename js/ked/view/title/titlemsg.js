var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var titlemsg

import kxk from "../../../kxk.js"
let post = kxk.post

import theme from "../../theme/theme.js"

import view from "../base/view.js"
import msgbubble from "../base/msgbubble.js"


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
        var msg, timeout, _30_24_, _40_24_, _43_30_

        msg = msgbubble.make(text,opt)
        if (msg.body)
        {
            ;(ked != null ? (_30_24_=ked.logfile) != null ? _30_24_.write(`${msg.symbol} ${msg.text}\n${msg.body}`) : undefined : undefined)
            post.emit('message.tab',msg.text,msg.body)
            return
        }
        this.text = msg.text
        this.level = msg.level
        this.symbol = msg.symbol
        this.fg = msg.fg
        if (this.level === 'error')
        {
            ;(ked != null ? (_40_24_=ked.logfile) != null ? _40_24_.write(`${this.symbol} ${this.text}`) : undefined : undefined)
        }
        clearTimeout(this.timer)
        timeout = ((_43_30_=msg.timeout) != null ? _43_30_ : ((this.level === 'info' ? 4000 : 0)))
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
        return (this.noText() ? 0 : msgbubble.width(this))
    }

    titlemsg.prototype["minWidth"] = function ()
    {
        return (this.noText() ? 0 : 3)
    }

    titlemsg.prototype["symbolText"] = function ()
    {
        return msgbubble.symbolText(this)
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
        this.layout(x,y,w,1)
        if (this.noText() || w < 3)
        {
            return
        }
        return msgbubble.draw(this.cells,0,0,w,this,theme.title.dark)
    }

    return titlemsg
})()

export default titlemsg;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGVtc2cuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvdGl0bGUvdGl0bGVtc2cua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTs7T0FDQSxZQUFUOztPQUNTLFdBQVo7T0FBaUIsZ0JBQWpCOzs7QUFFTixZQUFEOzt5QkFBVTthQUdOLFVBQUcsUUFBTzs7Ozs7Ozs7Ozs7aURBRUEsT0FBTztRQUViLEtBQUMsT0FBTztRQUVSLEtBQUssR0FBRyxVQUFnQixLQUFDO1FBQ3pCLEtBQUssR0FBRyxnQkFBZ0IsS0FBQzs7O3dCQUU3Qjs7UUFFSSxhQUFhLEtBQUM7UUFDZCxLQUFLLGVBQWUsVUFBZ0IsS0FBQztlQUNyQyxLQUFLLGVBQWUsZ0JBQWdCLEtBQUM7Ozt3QkFFekMsNkJBQWdCOztZQUFvQixLQUFDLFNBQVE7O21CQUFyQixLQUFDOzs7O3dCQUV6Qix3QkFBVyxNQUFLOzs7O1FBRVosTUFBTSxVQUFVLEtBQUssS0FBSztZQUV2QixJQUFJOztjQUNILHVCQUFBLElBQUssMkJBQVMsU0FBUyxJQUFJLFVBQVUsSUFBSSxTQUFTLElBQUk7WUFDdEQsS0FBSyxLQUFLLGNBQWMsSUFBSSxLQUFLLElBQUk7OztRQUd6QyxLQUFDLE9BQVMsSUFBSTtRQUNkLEtBQUMsUUFBUyxJQUFJO1FBQ2QsS0FBQyxTQUFTLElBQUk7UUFDZCxLQUFDLEtBQVMsSUFBSTtZQUVYLEtBQUMsVUFBUzs7Y0FDVCx1QkFBQSxJQUFLLDJCQUFTLFNBQVMsS0FBQyxVQUFVLEtBQUM7O1FBRXZDLGFBQWEsS0FBQztRQUNkLG9CQUFVLElBQUksK0JBQVcsS0FBQyxVQUFTLFNBQVMsT0FBTztZQUNiOztZQUF0QyxLQUFDLFFBQVEsV0FBVyxLQUFDLE1BQU07O2VBRTNCLEtBQUssS0FBSzs7O3dCQUVkOztRQUVJLGFBQWEsS0FBQztlQUNQLEtBQUM7ZUFDUixLQUFLLEtBQUs7Ozt3QkFFZDs7aUJBQTRCLFVBQVQsS0FBQzs7O3dCQUNwQjs7Z0JBQWUsS0FBQyxXQUFXLElBQUksVUFBVSxNQUFNOzs7d0JBQy9DOztnQkFBZSxLQUFDLFdBQVcsSUFBSTs7O3dCQUMvQjs7ZUFBZSxVQUFVLFdBQVc7Ozt3QkFFcEMsc0JBQVM7O1lBRU0sS0FBQyxhQUFnQixLQUFDLE1BQU0sY0FBYzs7bUJBQS9DOztZQUNVLE1BQU0sU0FBUTs7WUFBMUIsS0FBQzs7ZUFDRDs7O3dCQUVKLG1CQUFNLEdBQUUsR0FBRTs7UUFFTixLQUFDLE9BQU8sRUFBRSxFQUFFLEVBQUU7WUFFVCxLQUFDLFlBQVksSUFBSTs7OztlQUV0QixVQUFVLEtBQUssS0FBQyxNQUFNLEVBQUUsRUFBRSxFQUFFLEtBQUUsTUFBTSxNQUFNOzs7V0FsRWpEOzs7ZUFvRU0ifQ==
