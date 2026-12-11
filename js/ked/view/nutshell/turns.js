var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var turns

import kxk from "../../../kxk.js"
let post = kxk.post
let kseg = kxk.kseg
let kstr = kxk.kstr

import theme from "../../theme/theme.js"

import editor from "../../edit/editor.js"
import mode from "../../edit/mode.js"

import msgbubble from "../base/msgbubble.js"

import cocoTrans from "../../util/cocoTrans.js"
import syntax from "../../util/syntax.js"


turns = (function ()
{
    _k_.extend(turns, editor)
    turns["MAX"] = 200
    turns["MAX_BODY_LINES"] = 100
    turns["INDENT"] = 3
    turns["OPEN_SYMBOLS"] = ['❯','❮']
    function turns (screen, name)
    {
        this["onMouse"] = this["onMouse"].bind(this)
        this["partsOf"] = this["partsOf"].bind(this)
        this["rowList"] = this["rowList"].bind(this)
        this["bodyOf"] = this["bodyOf"].bind(this)
        this["hasBody"] = this["hasBody"].bind(this)
        this["entries"] = this["entries"].bind(this)
        this["setMsgs"] = this["setMsgs"].bind(this)
        this["toggle"] = this["toggle"].bind(this)
        this["sync"] = this["sync"].bind(this)
        this["layout"] = this["layout"].bind(this)
        this["clear"] = this["clear"].bind(this)
        this["onMessage"] = this["onMessage"].bind(this)
        this["onModeStart"] = this["onModeStart"].bind(this)
        this["stop"] = this["stop"].bind(this)
        turns.__super__.constructor.call(this,screen,name,['mouse','scrllr','bubbly'])
        this.msgs = []
        this.items = []
        this.setColor('bg',theme.nutshell.bg)
        this.setColor('empty',theme.nutshell.bg)
        this.scroll.setColor('bg',theme.nutshell.bg)
        post.on('nutshell.message',this.onMessage)
        post.on('mode.start',this.onModeStart)
    }

    turns.prototype["stop"] = function ()
    {
        post.removeListener('nutshell.message',this.onMessage)
        post.removeListener('mode.start',this.onModeStart)
        return this.del()
    }

    turns.prototype["onModeStart"] = function (state, name)
    {
        if (state === this.state && name === 'bubbly')
        {
            return this.sync()
        }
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
        this.sync(true)
        return post.emit('redraw')
    }

    turns.prototype["clear"] = function ()
    {
        this.msgs = []
        return this.sync()
    }

    turns.prototype["layout"] = function (x, y, w, h)
    {
        turns.__super__.layout.call(this,x,y,w,h)
    
        var cols

        cols = this.cells.cols
        if (cols !== this.syncedCols)
        {
            this.syncedCols = cols
            return this.sync()
        }
    }

    turns.prototype["sync"] = function (follow)
    {
        var atEnd, bubbly, cx, cy, inner, span, top, was, x, y

        bubbly = mode.get(this.state,'bubbly')
        if (!bubbly || this.cells.cols < 1)
        {
            return
        }
        ;[cx,cy] = this.state.mainCursor()
        atEnd = cy >= this.items.length - 1
        was = this.items[cy]
        inner = 0
        while (cy - inner > 0 && (this.items[cy - inner - 1] != null ? this.items[cy - inner - 1].msg : undefined) === (was != null ? was.msg : undefined) && (was != null))
        {
            inner += 1
        }
        this.items = this.rowList()
        bubbly.setRows(this.items,this.cells.cols,turns.INDENT,this.toggle)
        y = _k_.max(0,this.items.length - 1)
        if (was && !(follow && (atEnd || !this.hasFocus())))
        {
            top = this.items.findIndex(function (item)
            {
                return item.msg === was.msg
            })
            if (top >= 0)
            {
                span = 1
                while ((this.items[top + span] != null ? this.items[top + span].msg : undefined) === was.msg)
                {
                    span += 1
                }
                y = top + _k_.min(inner,span - 1)
            }
        }
        x = _k_.min(cx,this.state.s.lines[y].length)
        this.state.setCursors([[x,y]])
        this.state.setSelections([])
        if (follow)
        {
            return this.state.setView([0,_k_.max(0,this.items.length - this.cells.rows)],0)
        }
    }

    turns.prototype["toggle"] = function (msg)
    {
        if (!this.hasBody(msg))
        {
            return
        }
        msg.expanded = !msg.expanded
        this.sync()
        return post.emit('redraw')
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
        return this.sync(true)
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
        var key, list, msg, row, w

        list = []
        w = _k_.max(1,this.cells.cols - turns.INDENT)
        var list1 = _k_.list(this.msgs)
        for (var _a_ = 0; _a_ < list1.length; _a_++)
        {
            msg = list1[_a_]
            list.push({msg:msg,body:this.hasBody(msg)})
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
        var classes, colors, left, li, lines, more, part, pi, plain, rows, segl, segls, syn, _190_46_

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
                classes = ((_190_46_=(syn != null ? syn.getClasses(li) : undefined)) != null ? _190_46_ : [])
                colors = segl.map(function (seg, i)
                {
                    var _191_87_, _191_97_

                    return (part.ext ? (((_191_97_=syntax.themeColor(((_191_87_=classes[i]) != null ? _191_87_ : 'text'))) != null ? _191_97_ : plain)) : plain)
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
        var click, col, item, plain, ret, y, _220_56_

        if (this.hidden() || this.collapsed())
        {
            return
        }
        plain = event.button === 'left' && (((_220_56_=event.count) != null ? _220_56_ : 1)) < 2 && !(event.shift || event.alt || event.cmd || event.ctrl)
        if (event.type === 'press' && plain && this.cells.isInsideEvent(event))
        {
            ;[col,y] = this.eventCell(event)
            this.pressed = {col:col,y:y}
        }
        ret = turns.__super__.onMouse.call(this,event)
        if (event.type === 'release' && this.pressed)
        {
            click = this.pressed
            delete this.pressed
            ;[col,y] = this.eventCell(event)
            item = this.items[this.state.posForCell(col,y)[1]]
            if (col === click.col && y === click.y && _k_.empty((this.state.s.selections)) && item && !(item.line != null) && item.body)
            {
                this.toggle(item.msg)
                return {redraw:true}
            }
        }
        return ret
    }

    return turns
})()

export default turns;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidHVybnMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvdHVybnMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTtJQUFLO0lBQUs7O09BQ1YsWUFBVDs7T0FDUyxhQUFUO09BQWdCLFdBQWhCOztPQUNTLGdCQUFaOztPQUNZLGdCQUFSO09BQWtCLGFBQWxCOzs7QUFFVixTQUFEOztzQkFBTztJQVVILE9BQUMsUUFBZ0I7SUFDakIsT0FBQyxtQkFBZ0I7SUFDakIsT0FBQyxXQUFnQjtJQUNqQixPQUFDLGtCQUFpQixJQUFJO2FBRXRCLE9BQUcsUUFBTzs7Ozs7Ozs7Ozs7Ozs7Ozs4Q0FFQSxPQUFPLE1BQU0sUUFBUSxTQUFTO1FBRXBDLEtBQUM7UUFDRCxLQUFDO1FBRUQsS0FBQyxTQUFTLEtBQVEsTUFBTSxTQUFTO1FBQ2pDLEtBQUMsU0FBUyxRQUFRLE1BQU0sU0FBUztRQUNqQyxLQUFDLE9BQU8sU0FBUyxLQUFLLE1BQU0sU0FBUztRQUVyQyxLQUFLLEdBQUcsbUJBQW1CLEtBQUM7UUFDNUIsS0FBSyxHQUFHLGFBQW1CLEtBQUM7OztxQkFFaEM7O1FBRUksS0FBSyxlQUFlLG1CQUFtQixLQUFDO1FBQ3hDLEtBQUssZUFBZSxhQUFtQixLQUFDO2VBQ3hDLEtBQUM7OztxQkFFTCwwQkFBYSxPQUFNOztZQUFtQixVQUFTLEtBQUMsU0FBVSxTQUFROzttQkFBdkMsS0FBQzs7OztxQkFFNUIsd0JBQVcsTUFBSzs7OztRQUVaLE1BQU0sVUFBVSxLQUFLLEtBQUs7UUFDMUIsSUFBSSxRQUFvQixXQUFiLGNBQUEsSUFBSyxxQkFBYyxJQUFJLE9BQU8sS0FBSztRQUM5QyxNQUFXLE1BQU0sY0FBYSxjQUFBLElBQUs7WUFDakI7O1lBQWxCLElBQUksTUFBTzs7bUJBQ1ksSUFBSSxPQUFVLE1BQU07O1lBQTNDLElBQUksV0FBVzs7UUFDZixLQUFDLEtBQUssS0FBSztlQUNTLEtBQUMsS0FBSyxTQUFTLE1BQU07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
