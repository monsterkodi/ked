var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }}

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
        this["entries"] = this["entries"].bind(this)
        this["setMsgs"] = this["setMsgs"].bind(this)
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

    turns.prototype["setMsgs"] = function (list)
    {
        var usable

        usable = function (m)
        {
            return _k_.isObj(m) && _k_.isStr(m.text) && _k_.in(m.level,['info','error'])
        }
        this.msgs = ((list != null ? list : [])).filter(usable).slice(-turns.MAX).map(turns.sanitized)
        return this.offset = 0
    }

    turns["sanitized"] = function (m)
    {
        var msg

        msg = {text:m.text,level:m.level,symbol:((_k_.isStr(m.symbol) ? m.symbol : '')),time:((_k_.isNum(m.time) ? m.time : 0))}
        if (Array.isArray(m.fg) && m.fg.length === 3 && m.fg.every(function (c)
            {
                return _k_.isNum(c)
            }))
        {
            msg.fg = m.fg
        }
        if (_k_.isStr(m.body) && !_k_.empty((m.body)) && m.body !== 'undefined')
        {
            msg.body = m.body
        }
        if (_k_.isNum(m.timeout))
        {
            msg.timeout = m.timeout
        }
        return msg
    }

    turns.prototype["entries"] = function ()
    {
        return this.msgs.map(function (m)
        {
            var entry, k

            entry = {}
            var list = ['symbol','text','level','fg','body','timeout','time']
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                k = list[_a_]
                if ((m[k] != null))
                {
                    entry[k] = m[k]
                }
            }
            return entry
        })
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidHVybnMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvdHVybnMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTs7T0FDQSxZQUFUOztPQUNTLFdBQVo7T0FBaUIsZ0JBQWpCOzs7QUFFTixTQUFEOztzQkFBTztJQVNILE9BQUMsUUFBSzthQUVOLE9BQUcsUUFBTzs7Ozs7Ozs7OENBRUEsT0FBTztRQUViLEtBQUM7UUFDRCxLQUFDLFNBQVM7UUFFVixLQUFDLFNBQVMsS0FBSyxNQUFNLFNBQVM7UUFFOUIsS0FBSyxHQUFHLG1CQUFtQixLQUFDOzs7cUJBRWhDOztlQUFTLEtBQUssZUFBZSxtQkFBbUIsS0FBQzs7O3FCQUVqRCx3QkFBVyxNQUFLOzs7O1FBRVosTUFBTSxVQUFVLEtBQUssS0FBSztRQUMxQixJQUFJLE9BQU8sS0FBSztRQUNoQixLQUFDLEtBQUssS0FBSztlQUNTLEtBQUMsS0FBSyxTQUFTLE1BQU07O1lBQXpDLEtBQUMsS0FBSzs7UUFDTixLQUFDLFNBQVM7ZUFDVixLQUFLLEtBQUs7OztxQkFFZDs7UUFFSSxLQUFDO2VBQ0QsS0FBQyxTQUFTOzs7cUJBRWQsc0JBQVM7Ozs7UUFFTCxtQkFBVTs7bUJBQVcsVUFBTCxNQUF1QixVQUFWLEVBQUUsZ0JBQWdCLEVBQUUsT0FBVSxPQUFPOztRQUNsRSxLQUFDLFNBQVUsZUFBQSxZQUFXLE9BQU8sUUFBUSxPQUFPLE1BQU0sS0FBSyxJQUFJLE1BQU07ZUFDakUsS0FBQyxTQUFTOzs7SUFFZCxPQUFDLHdCQUFXOzs7O1FBRVIsT0FBTSxLQUFLLEVBQUUsS0FBSyxNQUFNLEVBQUUsTUFBTSxTQUFvQixVQUFaLEVBQUUsVUFBZ0IsRUFBRSxTQUFTLEtBQUksT0FBZ0IsVUFBVixFQUFFLFFBQWMsRUFBRSxPQUFPO1lBQ2xGLE1BQU0sUUFBUSxFQUFFLE9BQVEsRUFBRSxHQUFHLFdBQVUsS0FBTSxFQUFFLEdBQUcsZ0JBQU87O3VCQUFXLFVBQUw7OztZQUFyRixJQUFJLEtBQVUsRUFBRTs7WUFDa0IsVUFBVixFQUFFLHFCQUFzQixFQUFFLFVBQVUsRUFBRSxTQUFROztZQUF0RSxJQUFJLE9BQVUsRUFBRTs7WUFDd0IsVUFBYixFQUFFOztZQUE3QixJQUFJLFVBQVUsRUFBRTs7ZUFDaEI7OztxQkFFSjs7ZUFFSSxLQUFDLEtBQUssY0FBSzs7OztZQUNQO3dCQUNVLFNBQVMsT0FBTyxRQUFRLEtBQUssT0FBTyxVQUFVOzs7Z0JBQXBEO3FCQUNtQixFQUFFOztvQkFBckIsTUFBTSxLQUFLLEVBQUU7OzttQkFDakI7Ozs7cUJBRVIsc0JBQVM7Ozs7WUFFQSxLQUFDLFlBQVksS0FBQyxnQkFBbUIsS0FBQyxNQUFNLGNBQWM7Ozs7UUFFM0QsZUFBYSxFQUFFLEtBQUMsS0FBSyxTQUFTLEtBQUMsTUFBTTtRQUNyQyxtQkFBZSxFQUFFLEtBQUssS0FBQyxXQUFVLE1BQU0sUUFBTyxPQUFPLEtBQUksTUFBTSxRQUFPLFNBQVMsS0FBSztZQUMvRSxXQUFVLEtBQUM7Ozs7UUFDaEIsS0FBQyxTQUFTO2dCQUNWLE9BQU87OztxQkFFWDs7OztZQUVTLEtBQUMsWUFBWSxLQUFDOzs7O1FBRW5CLEtBQUMsTUFBTSxVQUFVLEVBQUUsRUFBRSxLQUFDLE1BQU0sT0FBSyxFQUFFLEtBQUMsTUFBTSxPQUFLLEVBQUUsSUFBSSxLQUFDLE1BQU0sR0FBRyxLQUFDLE1BQU07UUFFdEUsT0FBUSxLQUFDLE1BQU07UUFDZixNQUFRLEtBQUMsS0FBSyxTQUFTLEtBQUM7UUFDeEIsZ0JBQVksRUFBRSxNQUFNOzRCQUVQLEtBQUMsV0FBSyxjQUFRLG1CQUFBO2FBQW5COztZQUFKO1lBQ0EsVUFBVSxLQUFLLEtBQUMsTUFBTSxFQUFFLFVBQU0sS0FBQyxNQUFNLEtBQUssVUFBVSxNQUFNLE1BQU0sSUFBSSxLQUFDLE1BQU07Ozs7V0FqRnRGOzs7ZUFtRk0ifQ==
