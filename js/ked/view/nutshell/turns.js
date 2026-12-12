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
    turns["SYMBOL_TYPES"] = {'❯':'ask','❮':'answer','⚙':'tool'}
    function turns (screen, name)
    {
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
        turns.__super__.constructor.call(this,screen,name,['mouse','scrllr'])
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

        if (key === 'return')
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
            return _k_.isObj(m) && _k_.isStr(m.text) && ((msg.ICONS[m.type] != null) || _k_.in(m.level,['info','error']))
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
        var out, ref, type, _212_80_

        type = m.type
        if (!(msg.ICONS[type] != null))
        {
            type = (m.level === 'error' ? 'error' : (((_212_80_=turns.SYMBOL_TYPES[m.symbol]) != null ? _212_80_ : 'info')))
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
        var classes, colors, left, li, lines, more, part, pi, plain, rows, segl, segls, syn, _300_46_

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
                classes = ((_300_46_=(syn != null ? syn.getClasses(li) : undefined)) != null ? _300_46_ : [])
                colors = segl.map(function (seg, i)
                {
                    var _301_87_, _301_97_

                    return (part.ext ? (((_301_97_=syntax.themeColor(((_301_87_=classes[i]) != null ? _301_87_ : 'text'))) != null ? _301_97_ : plain)) : plain)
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
        var m, plain, res, ret, _331_56_

        if (this.hidden() || this.collapsed())
        {
            return
        }
        ret = turns.__super__.onMouse.call(this,event)
        plain = event.button === 'left' && (((_331_56_=event.count) != null ? _331_56_ : 1)) < 2 && !(event.shift || event.alt || event.cmd || event.ctrl)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidHVybnMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvdHVybnMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTtJQUFLO0lBQUs7O09BQ1YsWUFBVDs7T0FDUyxhQUFUOztPQUNTLFVBQVo7O09BQ1ksZ0JBQVI7T0FBa0IsYUFBbEI7OztBQUVWLFNBQUQ7O3NCQUFPO0lBV0gsT0FBQyxRQUFnQjtJQUNqQixPQUFDLG1CQUFnQjtJQUNqQixPQUFDLFdBQWdCO0lBQ2pCLE9BQUMsZ0JBQWlCLE1BQU07SUFDeEIsT0FBQyxrQkFBaUIsSUFBSSxNQUFNLElBQUksU0FBUyxJQUFJO2FBRTdDLE9BQUcsUUFBTzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs4Q0FFQSxPQUFPLE1BQU0sUUFBUTtRQUUzQixLQUFDLE1BQU0sV0FBVztRQUVsQixLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUM7UUFFRCxLQUFDLFNBQVMsS0FBUSxNQUFNLFNBQVM7UUFDakMsS0FBQyxTQUFTLFFBQVEsTUFBTSxTQUFTO1FBQ2pDLEtBQUMsT0FBTyxTQUFTLEtBQUssTUFBTSxTQUFTO1FBRXJDLEtBQUssR0FBRyxtQkFBbUIsS0FBQzs7O3FCQUVoQzs7UUFFSSxLQUFLLGVBQWUsbUJBQW1CLEtBQUM7ZUFDeEMsS0FBQzs7O3FCQUVMLHNCQUFTLE1BQUs7Ozs7UUFFVixRQUFRLElBQUksS0FBQyxVQUFVLEtBQUM7UUFDeEIsRUFBRSxLQUFLLEtBQUs7UUFDWixFQUFFLFFBQW9CLFdBQWIsY0FBQSxJQUFLLHFCQUFjLElBQUksT0FBTyxLQUFLO1FBQzVDLE1BQVMsTUFBTSxjQUFhLGNBQUEsSUFBSztZQUNqQjs7WUFBaEIsRUFBRSxNQUFPOztRQUNULEVBQUUsUUFBTyxpQkFBVSxFQUFFLEtBQVEsTUFBTTtRQUNuQyxFQUFFLGFBQWE7UUFDZixFQUFFLFNBQVMsUUFBUSxNQUFNLFNBQVM7UUFDbEMsRUFBRSxHQUFHLG9CQUFVOzttQkFBVyxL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
