var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var turns

import kxk from "../../../kxk.js"
let post = kxk.post
let kseg = kxk.kseg
let kstr = kxk.kstr

import theme from "../../theme/theme.js"

import editor from "../../edit/editor.js"

import msg from "../base/msg.js"

import cocoTrans from "../../util/cocoTrans.js"
import syntax from "../../util/syntax.js"


turns = (function ()
{
    _k_.extend(turns, editor)
    turns["MAX"] = 200
    turns["MAX_BODY_LINES"] = 100
    turns["INDENT"] = 3
    turns["OPEN_TYPES"] = ['ask','answer']
    function turns (screen, name)
    {
        this.screen = screen
        this.name = name
    
        this["onMouse"] = this["onMouse"].bind(this)
        this["partsOf"] = this["partsOf"].bind(this)
        this["rowList"] = this["rowList"].bind(this)
        this["bodyItems"] = this["bodyItems"].bind(this)
        this["bodyWidth"] = this["bodyWidth"].bind(this)
        this["bodyOf"] = this["bodyOf"].bind(this)
        this["entries"] = this["entries"].bind(this)
        this["setMsgs"] = this["setMsgs"].bind(this)
        this["toggle"] = this["toggle"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["postDraw"] = this["postDraw"].bind(this)
        this["spliceRows"] = this["spliceRows"].bind(this)
        this["loadRows"] = this["loadRows"].bind(this)
        this["sync"] = this["sync"].bind(this)
        this["layout"] = this["layout"].bind(this)
        this["clear"] = this["clear"].bind(this)
        this["onMessage"] = this["onMessage"].bind(this)
        this["onMsgAction"] = this["onMsgAction"].bind(this)
        this["makeMsg"] = this["makeMsg"].bind(this)
        this["stop"] = this["stop"].bind(this)
        turns.__super__.constructor.call(this,this.screen,this.name,['mouse','scrllr','focusCursor'])
        this.state.readOnly = true
        this.msgs = []
        this.items = []
        this.shown = []
        this.setColor('bg',theme.nutshell.bg)
        this.setColor('empty',theme.nutshell.bg)
        this.scroll.setColor('bg',theme.nutshell.bg)
        post.on('nutshell.message',this.onMessage)
    }

    turns.prototype["stop"] = function ()
    {
        post.removeListener('nutshell.message',this.onMessage)
        return this.del()
    }

    turns.prototype["makeMsg"] = function (text, opt)
    {
        var m, ref

        m = new msg(this.screen,`${this.name}_msg`)
        m.fill(text,opt)
        m.time = (_k_.isNum((opt != null ? opt.time : undefined)) ? opt.time : Date.now())
        ref = turns.sanitizedRef((opt != null ? opt.ref : undefined))
        if (ref)
        {
            m.ref = ref
        }
        m.item = {expanded:(_k_.in(m.type,turns.OPEN_TYPES))}
        m.pointerOut = 'text'
        m.setColor('empty',theme.nutshell.bg)
        m.on('action',(function (action)
        {
            return this.onMsgAction(m,action)
        }).bind(this))
        return m
    }

    turns.prototype["onMsgAction"] = function (m, action)
    {
        if (action === 'click')
        {
            return this.toggle(m)
        }
    }

    turns.prototype["onMessage"] = function (text, opt)
    {
        this.msgs.push(this.makeMsg(text,opt))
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
        var atEnd, cx, cy, inner, span, top, was, x, y

        if (this.cells.cols < 1)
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
        this.loadRows()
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

    turns["lineOf"] = function (item)
    {
        return ((item.line != null) ? ' '.repeat(turns.INDENT) + item.line : '')
    }

    turns["runsOf"] = function (item)
    {
        var fg, i, indent, len, plain, runs

        if (!(item.line != null))
        {
            return []
        }
        indent = turns.INDENT
        plain = theme.message[item.msg.type].fg
        runs = [{x:0,w:indent,fg:plain}]
        var list = _k_.list(item.fgs)
        for (i = 0; i < list.length; i++)
        {
            fg = list[i]
            runs.push({x:indent + i,w:1,fg:((fg != null ? fg : plain))})
        }
        len = kseg(item.line).length
        if (len > item.fgs.length)
        {
            runs.push({x:indent + item.fgs.length,w:len - item.fgs.length,fg:plain})
        }
        return runs
    }

    turns.prototype["loadRows"] = function ()
    {
        var colors, lines

        lines = this.items.map(function (item)
        {
            return turns.lineOf(item)
        })
        colors = this.items.map(function (item)
        {
            return turns.runsOf(item)
        })
        if (_k_.empty(lines))
        {
            lines = ['']
        }
        this.state.syntax.setColors(colors)
        this.state.loadLines(lines)
        return this.state.clearHistory()
    }

    turns.prototype["spliceRows"] = function (at, count, rows)
    {
        var cx, cy, lines, runs, segls, x

        ;[cx,cy] = this.state.mainCursor()
        lines = Array.from(this.state.s.lines)
        segls = (!_k_.empty((rows)) ? kseg.segls(rows.map(function (item)
        {
            return turns.lineOf(item)
        })) : [])
        runs = rows.map(function (item)
        {
            return turns.runsOf(item)
        })
        lines.splice(at,count,...segls)
        this.state.syntax.colors.splice(at,count,...runs)
        if (cy >= at + count)
        {
            cy += rows.length - count
        }
        else if (cy >= at)
        {
            cy = at - 1
        }
        this.state.setSelections([])
        this.state.setSegls(lines)
        this.state.clearHistory()
        x = _k_.min(cx,this.state.s.lines[cy].length)
        this.state.setCursors([[x,cy]])
        return this.state.initView()
    }

    turns.prototype["postDraw"] = function ()
    {
        var item, m, shown, top, y

        top = this.state.s.view[1]
        shown = []
        for (y = top; y < _k_.min(this.items.length,top + this.cells.rows); y++)
        {
            item = this.items[y]
            if ((item.line != null))
            {
                continue
            }
            m = item.msg
            m.layout(this.cells.x,this.cells.y + y - top,_k_.min(this.cells.cols,m.want()),1)
            m.draw()
            shown.push(m)
        }
        var list = _k_.list(this.shown)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            m = list[_a_]
            if (!(_k_.in(m,shown)))
            {
                m.layout(0,0,0,0)
                m.hover = false
            }
        }
        return this.shown = shown
    }

    turns.prototype["onKey"] = function (key, event)
    {
        var item

        if (_k_.in(key,['return','cmd+return']))
        {
            item = this.items[this.state.mainCursor()[1]]
            if ((item != null ? item.msg : undefined))
            {
                this.toggle(item.msg)
                return true
            }
        }
        return turns.__super__.onKey.call(this,key,event)
    }

    turns.prototype["toggle"] = function (m)
    {
        var count, rows, y

        if (!m.hasBody())
        {
            return
        }
        y = this.items.findIndex(function (item)
        {
            return item.msg === m && !(item.line != null)
        })
        if (y < 0)
        {
            return
        }
        m.item.expanded = !m.item.expanded
        m.mark = turns.markOf(m)
        count = 0
        while ((this.items[y + 1 + count] != null ? this.items[y + 1 + count].msg : undefined) === m)
        {
            count += 1
        }
        rows = this.bodyItems(m,this.bodyWidth())
        this.items.splice(y + 1,count,...rows)
        this.spliceRows(y + 1,count,rows)
        return post.emit('redraw')
    }

    turns.prototype["setMsgs"] = function (list)
    {
        var plains, usable

        usable = function (m)
        {
            return _k_.isObj(m) && _k_.isStr(m.text) && (msg.ICONS[m.type] != null)
        }
        plains = ((list != null ? list : [])).filter(usable).slice(-turns.MAX).map(turns.sanitized)
        this.msgs = plains.map((function (p)
        {
            return this.makeMsg(p.text,p)
        }).bind(this))
        return this.sync(true)
    }

    turns["sanitized"] = function (m)
    {
        var out, ref, type

        type = m.type
        if (!(msg.ICONS[type] != null))
        {
            console.error("unknown message type",m)
            type = 'error'
        }
        out = {text:m.text,type:type,time:((_k_.isNum(m.time) ? m.time : 0))}
        if (_k_.isStr(m.symbol))
        {
            out.symbol = m.symbol
        }
        if (Array.isArray(m.fg) && m.fg.length === 3 && m.fg.every(function (c)
            {
                return _k_.isNum(c)
            }))
        {
            out.fg = m.fg
        }
        if (_k_.isStr(m.body) && !_k_.empty((m.body)) && m.body !== 'undefined')
        {
            out.body = m.body
        }
        if (_k_.isNum(m.timeout))
        {
            out.timeout = m.timeout
        }
        ref = turns.sanitizedRef(m.ref)
        if (ref)
        {
            out.ref = ref
        }
        return out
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
            var list = ['type','symbol','text','fg','body','timeout','time','ref']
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

    turns.prototype["bodyOf"] = function (m)
    {
        return (m.ref ? cocoTrans.bodyOf(m.ref) : m.body)
    }

    turns["markOf"] = function (m)
    {
        return (m.hasBody() ? ((m.item.expanded ? '▾' : '▸')) : '')
    }

    turns.prototype["bodyWidth"] = function ()
    {
        return _k_.max(1,this.cells.cols - turns.INDENT)
    }

    turns.prototype["bodyItems"] = function (m, w)
    {
        var key

        if (!m.item.expanded || !m.hasBody())
        {
            return []
        }
        key = `${w}:${(m.ref != null ? m.ref.resOffset : undefined)}`
        if (m.item.bodyKey !== key)
        {
            m.item.bodyRows = turns.bodyRows(this.partsOf(m),w,m.type)
            m.item.bodyKey = key
        }
        return m.item.bodyRows.map(function (row)
        {
            return {msg:m,line:row.line,fgs:row.fgs}
        })
    }

    turns.prototype["rowList"] = function ()
    {
        var list, m, rows, w

        list = []
        w = this.bodyWidth()
        var list1 = _k_.list(this.msgs)
        for (var _a_ = 0; _a_ < list1.length; _a_++)
        {
            m = list1[_a_]
            m.mark = turns.markOf(m)
            list.push({msg:m})
            rows = this.bodyItems(m,w)
            if (_k_.empty(rows))
            {
                delete m.item.bodyRows
                delete m.item.bodyKey
            }
            list = list.concat(rows)
        }
        return list
    }

    turns.prototype["partsOf"] = function (m)
    {
        if (m.ref)
        {
            return cocoTrans.partsOf(m.ref)
        }
        return (!_k_.empty((m.body)) ? [{text:m.body}] : [])
    }

    turns["bodyRows"] = function (parts, w, level)
    {
        var classes, colors, left, li, lines, more, part, pi, plain, rows, segl, segls, syn, _297_46_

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
                classes = ((_297_46_=(syn != null ? syn.getClasses(li) : undefined)) != null ? _297_46_ : [])
                colors = segl.map(function (seg, i)
                {
                    var _298_87_, _298_97_

                    return (part.ext ? (((_298_97_=syntax.themeColor(((_298_87_=classes[i]) != null ? _298_87_ : 'text'))) != null ? _298_97_ : plain)) : plain)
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
        var m, plain, res, ret, _328_56_

        if (this.hidden() || this.collapsed())
        {
            return
        }
        ret = turns.__super__.onMouse.call(this,event)
        plain = event.button === 'left' && (((_328_56_=event.count) != null ? _328_56_ : 1)) < 2 && !(event.shift || event.alt || event.cmd || event.ctrl)
        var list = _k_.list(this.shown.slice())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            m = list[_a_]
            if (event.type === 'press' && !plain)
            {
                continue
            }
            res = m.onMouse(event)
            if ((res != null ? res.redraw : undefined))
            {
                ret = res
            }
        }
        return ret
    }

    return turns
})()

export default turns;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidHVybnMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvdHVybnMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTtJQUFLO0lBQUs7O09BQ1YsWUFBVDs7T0FDUyxhQUFUOztPQUNTLFVBQVo7O09BQ1ksZ0JBQVI7T0FBa0IsYUFBbEI7OztBQUVWLFNBQUQ7O3NCQUFPO0lBT0gsT0FBQyxRQUFnQjtJQUNqQixPQUFDLG1CQUFnQjtJQUNqQixPQUFDLFdBQWdCO0lBQ2pCLE9BQUMsZ0JBQWlCLE1BQU07YUFFeEIsT0FBSSxRQUFROztRQUFUO1FBQVE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OENBRUQsS0FBQyxPQUFPLEtBQUMsTUFBTSxRQUFRLFNBQVM7UUFFdEMsS0FBQyxNQUFNLFdBQVc7UUFFbEIsS0FBQztRQUNELEtBQUM7UUFDRCxLQUFDO1FBRUQsS0FBQyxTQUFnQixLQUFRLE1BQU0sU0FBUztRQUN4QyxLQUFDLFNBQWdCLFFBQVEsTUFBTSxTQUFTO1FBQ3hDLEtBQUMsT0FBTyxTQUFTLEtBQVEsTUFBTSxTQUFTO1FBRXhDLEtBQUssR0FBRyxtQkFBbUIsS0FBQzs7O3FCQUVoQzs7UUFFSSxLQUFLLGVBQWUsbUJBQW1CLEtBQUM7ZUFDeEMsS0FBQzs7O3FCQUVMLHNCQUFTLE1BQUs7Ozs7UUFFVixRQUFRLElBQUksS0FBQyxVQUFVLEtBQUM7UUFDeEIsRUFBRSxLQUFLLEtBQUs7UUFDWixFQUFFLFFBQW9CLFdBQWIsY0FBQSxJQUFLLHFCQUFjLElBQUksT0FBTyxLQUFLO1FBQzVDLE1BQVMsTUFBTSxjQUFhLGNBQUEsSUFBSztZQUNqQjs7WUFBaEIsRUFBRSxNQUFPOztRQUNULEVBQUUsUUFBTyxpQkFBVSxFQUFFLEtBQVEsTUFBTTtRQUNuQyxFQUFFLGFBQWE7UUFDZixFQUFFLFNBQVMsUUFBUSxNQUFNLFNBQVM7UUFDbEMsRUFBRSxHQUFHLG9CQUFVOzttQkFBVyxLQUFDLFlBQVksRUFBRTs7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
