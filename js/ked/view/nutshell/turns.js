var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var turns

import kxk from "../../../kxk.js"
let post = kxk.post

import theme from "../../theme/theme.js"

import view from "../base/view.js"
import msgbubble from "../base/msgbubble.js"


turns = (function ()
{
    _k_.extend(turns, view)
    turns["MAX"] = 200
    function turns (screen, name)
    {
        this["onWheel"] = this["onWheel"].bind(this)
        this["clear"] = this["clear"].bind(this)
        this["onMessage"] = this["onMessage"].bind(this)
        this["stop"] = this["stop"].bind(this)
        turns.__super__.constructor.call(this,screen,name)
        this.msgs = []
        this.offset = 0
        this.setColor('bg',theme.nutshell.bg)
        post.on('nutshell.message',this.onMessage)
    }

    turns.prototype["stop"] = function ()
    {
        return post.removeListener('nutshell.message',this.onMessage)
    }

    turns.prototype["onMessage"] = function (text, opt)
    {
        var msg

        msg = msgbubble.make(text,opt)
        msg.time = Date.now()
        this.msgs.push(msg)
        while (this.msgs.length > turns.MAX)
        {
            this.msgs.shift()
        }
        this.offset = 0
        return post.emit('redraw')
    }

    turns.prototype["clear"] = function ()
    {
        this.msgs = []
        return this.offset = 0
    }

    turns.prototype["onWheel"] = function (event)
    {
        var most, offset

        if (this.hidden() || this.collapsed() || !this.cells.isInsideEvent(event))
        {
            return
        }
        most = _k_.max(0,this.msgs.length - this.cells.rows)
        offset = _k_.clamp(0,most,this.offset + ((event.dir === 'up' ? 1 : (event.dir === 'down' ? -1 : 0))))
        if (offset === this.offset)
        {
            return
        }
        this.offset = offset
        return {redraw:true}
    }

    turns.prototype["draw"] = function ()
    {
        var end, msg, rows, start, y

        if (this.hidden() || this.collapsed())
        {
            return
        }
        this.cells.fill_rect(0,0,this.cells.cols - 1,this.cells.rows - 1,' ',this.color.bg,this.color.bg)
        rows = this.cells.rows
        end = this.msgs.length - this.offset
        start = _k_.max(0,end - rows)
        var list = _k_.list(this.msgs.slice(start, typeof end === 'number' ? end : -1))
        for (y = 0; y < list.length; y++)
        {
            msg = list[y]
            msgbubble.draw(this.cells,0,y,_k_.min(this.cells.cols,msgbubble.width(msg)),msg,this.color.bg)
        }
    }

    return turns
})()

export default turns;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidHVybnMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvdHVybnMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTs7T0FDQSxZQUFUOztPQUNTLFdBQVo7T0FBaUIsZ0JBQWpCOzs7QUFFTixTQUFEOztzQkFBTztJQVNILE9BQUMsUUFBSzthQUVOLE9BQUcsUUFBTzs7Ozs7OzhDQUVBLE9BQU87UUFFYixLQUFDO1FBQ0QsS0FBQyxTQUFTO1FBRVYsS0FBQyxTQUFTLEtBQUssTUFBTSxTQUFTO1FBRTlCLEtBQUssR0FBRyxtQkFBbUIsS0FBQzs7O3FCQUVoQzs7ZUFBUyxLQUFLLGVBQWUsbUJBQW1CLEtBQUM7OztxQkFFakQsd0JBQVcsTUFBSzs7OztRQUVaLE1BQU0sVUFBVSxLQUFLLEtBQUs7UUFDMUIsSUFBSSxPQUFPLEtBQUs7UUFDaEIsS0FBQyxLQUFLLEtBQUs7ZUFDUyxLQUFDLEtBQUssU0FBUyxNQUFNOztZQUF6QyxLQUFDLEtBQUs7O1FBQ04sS0FBQyxTQUFTO2VBQ1YsS0FBSyxLQUFLOzs7cUJBRWQ7O1FBRUksS0FBQztlQUNELEtBQUMsU0FBUzs7O3FCQUVkLHNCQUFTOzs7O1lBRUEsS0FBQyxZQUFZLEtBQUMsZ0JBQW1CLEtBQUMsTUFBTSxjQUFjOzs7O1FBRTNELGVBQWEsRUFBRSxLQUFDLEtBQUssU0FBUyxLQUFDLE1BQU07UUFDckMsbUJBQWUsRUFBRSxLQUFLLEtBQUMsV0FBVSxNQUFNLFFBQU8sT0FBTyxLQUFJLE1BQU0sUUFBTyxTQUFTLEtBQUs7WUFDL0UsV0FBVSxLQUFDOzs7O1FBQ2hCLEtBQUMsU0FBUztnQkFDVixPQUFPOzs7cUJBRVg7Ozs7WUFFUyxLQUFDLFlBQVksS0FBQzs7OztRQUVuQixLQUFDLE1BQU0sVUFBVSxFQUFFLEVBQUUsS0FBQyxNQUFNLE9BQUssRUFBRSxLQUFDLE1BQU0sT0FBSyxFQUFFLElBQUksS0FBQyxNQUFNLEdBQUcsS0FBQyxNQUFNO1FBRXRFLE9BQVEsS0FBQyxNQUFNO1FBQ2YsTUFBUSxLQUFDLEtBQUssU0FBUyxLQUFDO1FBQ3hCLGdCQUFZLEVBQUUsTUFBTTs0QkFFUCxLQUFDLFdBQUssY0FBUSxtQkFBQTthQUFuQjs7WUFBSjtZQUNBLFVBQVUsS0FBSyxLQUFDLE1BQU0sRUFBRSxVQUFNLEtBQUMsTUFBTSxLQUFLLFVBQVUsTUFBTSxNQUFNLElBQUksS0FBQyxNQUFNOzs7O1dBM0R0Rjs7O2VBNkRNIn0=
