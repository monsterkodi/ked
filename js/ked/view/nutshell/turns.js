var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }}

var turns

import kxk from "../../../kxk.js"
let post = kxk.post
let kseg = kxk.kseg
let kstr = kxk.kstr

import theme from "../../theme/theme.js"

import view from "../base/view.js"
import msgbubble from "../base/msgbubble.js"
import scroll from "../base/scroll.js"

import cocoTrans from "../../util/cocoTrans.js"
import syntax from "../../util/syntax.js"


turns = (function ()
{
    _k_.extend(turns, view)
    turns["MAX"] = 200
    turns["MAX_BODY_LINES"] = 100
    turns["INDENT"] = 3
    turns["OPEN_SYMBOLS"] = ['❯','❮']
    function turns (screen, name)
    {
        this["onWheel"] = this["onWheel"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["partsOf"] = this["partsOf"].bind(this)
        this["rowList"] = this["rowList"].bind(this)
        this["bodyOf"] = this["bodyOf"].bind(this)
        this["hasBody"] = this["hasBody"].bind(this)
        this["setScrollTop"] = this["setScrollTop"].bind(this)
        this["viewTopRow"] = this["viewTopRow"].bind(this)
        this["totalRows"] = this["totalRows"].bind(this)
        this["owner"] = this["owner"].bind(this)
        this["entries"] = this["entries"].bind(this)
        this["setMsgs"] = this["setMsgs"].bind(this)
        this["clear"] = this["clear"].bind(this)
        this["onMessage"] = this["onMessage"].bind(this)
        this["stop"] = this["stop"].bind(this)
        turns.__super__.constructor.call(this,screen,name)
        this.msgs = []
        this.offset = 0
        this.setColor('bg',theme.nutshell.bg)
        this.scroll = new scroll(screen,this,'right')
        this.scroll.setColor('bg',theme.nutshell.bg)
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
        if (_k_.in(msg.symbol,turns.OPEN_SYMBOLS))
        {
            msg.expanded = true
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
        var msg, usable

        usable = function (m)
        {
            return _k_.isObj(m) && _k_.isStr(m.text) && _k_.in(m.level,['info','error'])
        }
        this.msgs = ((list != null ? list : [])).filter(usable).slice(-turns.MAX).map(turns.sanitized)
        var list = _k_.list(this.msgs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            msg = list[_a_]
            if (_k_.in(msg.symbol,turns.OPEN_SYMBOLS))
            {
                msg.expanded = true
            }
        }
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

    turns.prototype["owner"] = function ()
    {
        return this.name
    }

    turns.prototype["totalRows"] = function ()
    {
        return this.rowList().length
    }

    turns.prototype["viewTopRow"] = function ()
    {
        return _k_.max(0,this.totalRows() - this.cells.rows - this.offset)
    }

    turns.prototype["setScrollTop"] = function (row)
    {
        var most

        most = _k_.max(0,this.totalRows() - this.cells.rows)
        return this.offset = most - _k_.clamp(0,most,row)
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
        var key, list, msg, row, w

        list = []
        w = _k_.max(1,this.cells.cols - turns.INDENT)
        var list1 = _k_.list(this.msgs)
        for (var _a_ = 0; _a_ < list1.length; _a_++)
        {
            msg = list1[_a_]
            list.push({msg:msg})
            if (msg.expanded && this.hasBody(msg))
            {
                key = `${w}:${(msg.ref != null ? msg.ref.resOffset : undefined)}`
                if (msg.bodyKey !== key)
                {
                    msg.bodyRows = turns.bodyRows(this.partsOf(msg),w,msg.level)
                    msg.bodyKey = key
                }
                var list2 = _k_.list(msg.bodyRows)
                for (var _b_ = 0; _b_ < list2.length; _b_++)
                {
                    row = list2[_b_]
                    list.push({msg:msg,line:row.line,fgs:row.fgs})
                }
            }
            else if (msg.bodyRows)
            {
                delete msg.bodyRows
                delete msg.bodyKey
            }
        }
        return list
    }

    turns.prototype["partsOf"] = function (msg)
    {
        if (msg.ref)
        {
            return cocoTrans.partsOf(msg.ref)
        }
        return (!_k_.empty((msg.body)) ? [{text:msg.body}] : [])
    }

    turns["bodyRows"] = function (parts, w, level)
    {
        var classes, colors, left, li, lines, more, part, pi, plain, rows, segl, segls, syn, _151_46_

        rows = []
        left = turns.MAX_BODY_LINES
        more = 0
        plain = (theme.message[level] != null ? theme.message[level].fg : undefined)
        var list = _k_.list(parts)
        for (pi = 0; pi < list.length; pi++)
        {
            part = list[pi]
            lines = part.text.split('\n').map(function (l)
            {
                return kstr.detab(l)
            })
            if (lines.length > left)
            {
                more += lines.length - left
                lines = lines.slice(0,left)
            }
            if (_k_.empty(lines))
            {
                continue
            }
            left -= lines.length
            if (rows.length)
            {
                rows.push({line:'',fgs:[]})
            }
            segls = kseg.segls(lines)
            syn = null
            if (part.ext)
            {
                syn = new syntax('turns')
                syn.setExt(part.ext)
                syn.setSegls(segls)
            }
            var list1 = _k_.list(segls)
            for (li = 0; li < list1.length; li++)
            {
                segl = list1[li]
                classes = ((_151_46_=(syn != null ? syn.getClasses(li) : undefined)) != null ? _151_46_ : [])
                colors = segl.map(function (seg, i)
                {
                    var _152_87_, _152_97_

                    return (part.ext ? (((_152_97_=syntax.themeColor(((_152_87_=classes[i]) != null ? _152_87_ : 'text'))) != null ? _152_97_ : plain)) : plain)
                })
                rows = rows.concat(turns.chunks(segl,colors,w))
            }
        }
        if (more)
        {
            rows.push({line:`… ${more} more lines`,fgs:[]})
        }
        return rows
    }

    turns["chunks"] = function (segl, colors, w)
    {
        var cur, cw, fgs, i, out, seg, sw

        out = []
        cur = []
        fgs = []
        cw = 0
        var list = _k_.list(segl)
        for (i = 0; i < list.length; i++)
        {
            seg = list[i]
            sw = kseg.segWidth(seg)
            if (cw + sw > w && cur.length)
            {
                out.push({line:kseg.str(cur),fgs:fgs})
                cur = []
                fgs = []
                cw = 0
            }
            cur.push(seg)
            fgs.push(colors[i])
            cw += sw
        }
        out.push({line:kseg.str(cur),fgs:fgs})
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
        var cx, end, item, list, msg, plain, rows, seg, start, w, x, y, _219_64_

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
                plain = theme.message[msg.level].fg
                cx = turns.INDENT
                var list2 = _k_.list(kseg(item.line))
                for (x = 0; x < list2.length; x++)
                {
                    seg = list2[x]
                    this.cells.set(cx,y,kseg.str(seg),(((_219_64_=(item.fgs != null ? item.fgs[x] : undefined)) != null ? _219_64_ : plain)),this.color.bg)
                    cx += kseg.segWidth(seg)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidHVybnMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvdHVybnMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTtJQUFLO0lBQUs7O09BQ1YsWUFBVDs7T0FDUyxXQUFaO09BQWlCLGdCQUFqQjtPQUEyQixhQUEzQjs7T0FDWSxnQkFBUjtPQUFrQixhQUFsQjs7O0FBRVYsU0FBRDs7c0JBQU87SUFTSCxPQUFDLFFBQWdCO0lBQ2pCLE9BQUMsbUJBQWdCO0lBQ2pCLE9BQUMsV0FBZ0I7SUFDakIsT0FBQyxrQkFBaUIsSUFBSTthQUV0QixPQUFHLFFBQU87Ozs7Ozs7Ozs7Ozs7Ozs7OzhDQUVBLE9BQU87UUFFYixLQUFDO1FBQ0QsS0FBQyxTQUFTO1FBRVYsS0FBQyxTQUFTLEtBQUssTUFBTSxTQUFTO1FBRTlCLEtBQUMsYUFBYSxPQUFPLE9BQU8sS0FBRTtRQUM5QixLQUFDLE9BQU8sU0FBUyxLQUFLLE1BQU0sU0FBUztRQUVyQyxLQUFLLEdBQUcsbUJBQW1CLEtBQUM7OztxQkFFaEM7O2VBQVMsS0FBSyxlQUFlLG1CQUFtQixLQUFDOzs7cUJBRWpELHdCQUFXLE1BQUs7Ozs7UUFFWixNQUFNLFVBQVUsS0FBSyxLQUFLO1FBQzFCLElBQUksUUFBb0IsV0FBYixjQUFBLElBQUsscUJBQWMsSUFBSSxPQUFPLEtBQUs7UUFDOUMsTUFBVyxNQUFNLGNBQWEsY0FBQSxJQUFLO1lBQ2pCOztZQUFsQixJQUFJLE1BQU87O21CQUNZLElBQUksT0FBVSxNQUFNOztZQUEzQyxJQUFJLFdBQVc7O1FBQ2YsS0FBQyxLQUFLLEtBQUs7ZUFDUyxLQUFDLEtBQUssU0FBUyxNQUFNOztZQUF6QyxLQUFDLEtBQUs7O1FBQ04sS0FBQyxTQUFTO2VBQ1YsS0FBSyxLQUFLOzs7cUJBRWQ7O1FBRUksS0FBQztlQUNELEtBQUMsU0FBUzs7O3FCQUVkLHNCQUFTOzs7O1FBRUwsbUJBQVU7O21CQUFXLFVBQUwsTUFBdUIsVUFBVixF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
