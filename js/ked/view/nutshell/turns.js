var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }}

var turns

import kxk from "../../../kxk.js"
let post = kxk.post
let kseg = kxk.kseg
let kstr = kxk.kstr

import theme from "../../theme/theme.js"

import view from "../base/view.js"
import msgbubble from "../base/msgbubble.js"

import cocoTrans from "../../util/cocoTrans.js"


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
        this["hasBody"] = this["hasBody"].bind(this)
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
        var msg, ref

        msg = msgbubble.make(text,opt)
        msg.time = (_k_.isNum((opt != null ? opt.time : undefined)) ? opt.time : Date.now())
        ref = turns.sanitizedRef((opt != null ? opt.ref : undefined))
        if (ref)
        {
            msg.ref = ref
        }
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
        var msg, ref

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
        ref = turns.sanitizedRef(m.ref)
        if (ref)
        {
            msg.ref = ref
        }
        return msg
    }

    turns["sanitizedRef"] = function (ref)
    {
        var out

        if (!(_k_.isObj(ref)) || !(_k_.isStr(ref.file)) || !(_k_.isStr(ref.kind)))
        {
            return
        }
        if (!Number.isInteger(ref.offset) || !Number.isInteger(ref.length))
        {
            return
        }
        out = {file:ref.file,offset:ref.offset,length:ref.length,kind:ref.kind}
        if (_k_.isStr(ref.id))
        {
            out.id = ref.id
        }
        if (Number.isInteger(ref.resOffset))
        {
            out.resOffset = ref.resOffset
        }
        if (Number.isInteger(ref.resLength))
        {
            out.resLength = ref.resLength
        }
        return out
    }

    turns.prototype["entries"] = function ()
    {
        return this.msgs.map(function (m)
        {
            var entry, k

            entry = {}
            var list = ['symbol','text','level','fg','body','timeout','time','ref']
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

    turns.prototype["hasBody"] = function (msg)
    {
        return (msg.body != null) || (msg.ref != null)
    }

    turns.prototype["bodyOf"] = function (msg)
    {
        return (msg.ref ? cocoTrans.bodyOf(msg.ref) : msg.body)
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
            if (msg.expanded && this.hasBody(msg) && (body = this.bodyOf(msg)))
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
        if (!item || (item.line != null) || !this.hasBody(item.msg))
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
                if (this.hasBody(msg) && w + 2 <= this.cells.cols)
                {
                    this.cells.set(w + 1,y,((msg.expanded ? '▾' : '▸')),theme.message[msg.level].fg,this.color.bg)
                }
            }
        }
    }

    return turns
})()

export default turns;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidHVybnMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvdHVybnMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTtJQUFLO0lBQUs7O09BQ1YsWUFBVDs7T0FDUyxXQUFaO09BQWlCLGdCQUFqQjs7T0FDWSxnQkFBUjs7O0FBRVYsU0FBRDs7c0JBQU87SUFTSCxPQUFDLFFBQWdCO0lBQ2pCLE9BQUMsbUJBQWdCO0lBQ2pCLE9BQUMsV0FBZ0I7YUFFakIsT0FBRyxRQUFPOzs7Ozs7Ozs7Ozs7OENBRUEsT0FBTztRQUViLEtBQUM7UUFDRCxLQUFDLFNBQVM7UUFFVixLQUFDLFNBQVMsS0FBSyxNQUFNLFNBQVM7UUFFOUIsS0FBSyxHQUFHLG1CQUFtQixLQUFDOzs7cUJBRWhDOztlQUFTLEtBQUssZUFBZSxtQkFBbUIsS0FBQzs7O3FCQUVqRCx3QkFBVyxNQUFLOzs7O1FBRVosTUFBTSxVQUFVLEtBQUssS0FBSztRQUMxQixJQUFJLFFBQW9CLFdBQWIsY0FBQSxJQUFLLHFCQUFjLElBQUksT0FBTyxLQUFLO1FBQzlDLE1BQVcsTUFBTSxjQUFhLGNBQUEsSUFBSztZQUNqQjs7WUFBbEIsSUFBSSxNQUFPOztRQUNYLEtBQUMsS0FBSyxLQUFLO2VBQ1MsS0FBQyxLQUFLLFNBQVMsTUFBTTs7WUFBekMsS0FBQyxLQUFLOztRQUNOLEtBQUMsU0FBUztlQUNWLEtBQUssS0FBSzs7O3FCQUVkOztRQUVJLEtBQUM7ZUFDRCxLQUFDLFNBQVM7OztxQkFFZCxzQkFBUzs7OztRQUVMLG1CQUFVOzttQkFBVyxVQUFMLE1BQXVCLFVBQVYsRUFBRSxnQkFBZ0IsRUFBRSxPQUFVLE9BQU87O1FBQ2xFLEtBQUMsU0FBVSxlQUFBLFlBQVcsT0FBTyxRQUFRLE9BQU8sTUFBTSxLQUFLLElBQUksTUFBTTtlQUNqRSxLQUFDLFNBQVM7OztJQUVkLE9BQUMsd0JBQVc7Ozs7UUFFUixPQUFNLEtBQUssRUFBRSxLQUFLLE1BQU0sRUFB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
