var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }}

var turns

import kxk from "../../../kxk.js"
let post = kxk.post
let kseg = kxk.kseg
let kstr = kxk.kstr

import theme from "../../theme/theme.js"

import view from "../base/view.js"
import msgbubble from "../base/msgbubble.js"


turns = (function ()
{
    _k_.extend(turns, view)
    turns["MAX"] = 200
    turns["MAX_BODY_LINES"] = 100
    turns["INDENT"] = 3
    function turns (screen, name)
    {
        this["onWheel"] = this["onWheel"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["rowList"] = this["rowList"].bind(this)
        this["bodyOf"] = this["bodyOf"].bind(this)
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

    turns.prototype["bodyOf"] = function (msg)
    {
        return msg.body
    }

    turns.prototype["rowList"] = function ()
    {
        var body, line, list, msg, w

        list = []
        w = _k_.max(1,this.cells.cols - turns.INDENT)
        var list1 = _k_.list(this.msgs)
        for (var _a_ = 0; _a_ < list1.length; _a_++)
        {
            msg = list1[_a_]
            list.push({msg:msg})
            if (msg.expanded && (body = this.bodyOf(msg)))
            {
                var list2 = _k_.list(turns.bodyLines(body,w))
                for (var _b_ = 0; _b_ < list2.length; _b_++)
                {
                    line = list2[_b_]
                    list.push({msg:msg,line:line})
                }
            }
        }
        return list
    }

    turns["bodyLines"] = function (body, w)
    {
        var lines, more, text

        lines = []
        var list = _k_.list(body.split('\n'))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            text = list[_a_]
            lines = lines.concat(turns.chunks(kstr.detab(text),w))
        }
        if (lines.length > turns.MAX_BODY_LINES)
        {
            more = lines.length - turns.MAX_BODY_LINES
            lines = lines.slice(0,turns.MAX_BODY_LINES).concat([`… ${more} more lines`])
        }
        return lines
    }

    turns["chunks"] = function (text, w)
    {
        var cur, cw, out, seg, sw

        out = []
        cur = []
        cw = 0
        var list = _k_.list(kseg(text))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            seg = list[_a_]
            sw = kseg.segWidth(seg)
            if (cw + sw > w && cur.length)
            {
                out.push(kseg.str(cur))
                cur = []
                cw = 0
            }
            cur.push(seg)
            cw += sw
        }
        out.push(kseg.str(cur))
        return out
    }

    turns.prototype["onMouse"] = function (event)
    {
        var col, end, item, list, y

        if (this.hidden() || this.collapsed())
        {
            return
        }
        if (event.type !== 'press' || event.button !== 'left' || !this.cells.isInsideEvent(event))
        {
            return
        }
        ;[col,y] = this.eventCell(event)
        list = this.rowList()
        end = list.length - this.offset
        item = list[_k_.max(0,end - this.cells.rows) + y]
        if (!item || (item.line != null) || !this.bodyOf(item.msg))
        {
            return
        }
        item.msg.expanded = !item.msg.expanded
        return {redraw:true}
    }

    turns.prototype["onWheel"] = function (event)
    {
        var most, offset

        if (this.hidden() || this.collapsed() || !this.cells.isInsideEvent(event))
        {
            return
        }
        most = _k_.max(0,this.rowList().length - this.cells.rows)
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
        var end, fg, item, list, msg, rows, seg, start, w, x, y

        if (this.hidden() || this.collapsed())
        {
            return
        }
        this.cells.fill_rect(0,0,this.cells.cols - 1,this.cells.rows - 1,' ',this.color.bg,this.color.bg)
        rows = this.cells.rows
        list = this.rowList()
        end = list.length - this.offset
        start = _k_.max(0,end - rows)
        var list1 = _k_.list(list.slice(start, typeof end === 'number' ? end : -1))
        for (y = 0; y < list1.length; y++)
        {
            item = list1[y]
            msg = item.msg
            if ((item.line != null))
            {
                fg = theme.message[msg.level].fg
                var list2 = _k_.list(kseg(item.line))
                for (x = 0; x < list2.length; x++)
                {
                    seg = list2[x]
                    this.cells.set(turns.INDENT + x,y,kseg.str(seg),fg,this.color.bg)
                }
            }
            else
            {
                w = _k_.min(this.cells.cols,msgbubble.width(msg))
                msgbubble.draw(this.cells,0,y,w,msg,this.color.bg)
                if (this.bodyOf(msg) && w + 2 <= this.cells.cols)
                {
                    this.cells.set(w + 1,y,((msg.expanded ? '▾' : '▸')),theme.message[msg.level].fg,this.color.bg)
                }
            }
        }
    }

    return turns
})()

export default turns;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidHVybnMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvdHVybnMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTtJQUFLO0lBQUs7O09BQ1YsWUFBVDs7T0FDUyxXQUFaO09BQWlCLGdCQUFqQjs7O0FBRU4sU0FBRDs7c0JBQU87SUFTSCxPQUFDLFFBQWdCO0lBQ2pCLE9BQUMsbUJBQWdCO0lBQ2pCLE9BQUMsV0FBZ0I7YUFFakIsT0FBRyxRQUFPOzs7Ozs7Ozs7Ozs4Q0FFQSxPQUFPO1FBRWIsS0FBQztRQUNELEtBQUMsU0FBUztRQUVWLEtBQUMsU0FBUyxLQUFLLE1BQU0sU0FBUztRQUU5QixLQUFLLEdBQUcsbUJBQW1CLEtBQUM7OztxQkFFaEM7O2VBQVMsS0FBSyxlQUFlLG1CQUFtQixLQUFDOzs7cUJBRWpELHdCQUFXLE1BQUs7Ozs7UUFFWixNQUFNLFVBQVUsS0FBSyxLQUFLO1FBQzFCLElBQUksT0FBTyxLQUFLO1FBQ2hCLEtBQUMsS0FBSyxLQUFLO2VBQ1MsS0FBQyxLQUFLLFNBQVMsTUFBTTs7WUFBekMsS0FBQyxLQUFLOztRQUNOLEtBQUMsU0FBUztlQUNWLEtBQUssS0FBSzs7O3FCQUVkOztRQUVJLEtBQUM7ZUFDRCxLQUFDLFNBQVM7OztxQkFFZCxzQkFBUzs7OztRQUVMLG1CQUFVOzttQkFBVyxVQUFMLE1BQXVCLFVBQVYsRUFBRSxnQkFBZ0IsRUFBRSxPQUFVLE9BQU87O1FBQ2xFLEtBQUMsU0FBVSxlQUFBLFlBQVcsT0FBTyxRQUFRLE9BQU8sTUFBTSxLQUFLLElBQUksTUFBTTtlQUNqRSxLQUFDLFNBQVM7OztJQUVkLE9BQUMsd0JBQVc7Ozs7UUFFUixPQUFNLEtBQUssRUFBRSxLQUFLLE1BQU0sRUFBRSxNQUFNLFNBQW9CLFVBQVosRUFBRSxVQUFnQixFQUFFLFNBQVMsS0FBSSxPQUFnQixVQUFWLEVBQUUsUUFBYyxFQUFFLE9BQU87WUFDbEYsTUFBTSxRQUFRLEVBQUUsT0FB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
