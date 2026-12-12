var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}}

var turns

import kxk from "../../../kxk.js"
let post = kxk.post
let kseg = kxk.kseg
let kstr = kxk.kstr

import theme from "../../theme/theme.js"

import editor from "../../edit/editor.js"

import msg from "../base/msg.js"

import cocoTrans from "../../util/cocoTrans.js"
import cocoTools from "../../util/cocoTools.js"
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
        if (_k_.isStr(text))
        {
            text = cocoTools.unhexPrivate(text)
        }
        if (_k_.isStr((opt != null ? opt.body : undefined)))
        {
            opt = Object.assign({},opt,{body:cocoTools.unhexPrivate(opt.body)})
        }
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
        return (m.ref ? this.partsOf(m).map(function (p)
        {
            return p.text
        }).join('\n\n') : m.body)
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
        var parts

        if (m.ref)
        {
            parts = cocoTrans.partsOf(m.ref)
            if (m.ref.kind === 'tool')
            {
                return parts
            }
            return parts.map(function (p)
            {
                return Object.assign({},p,{text:cocoTools.unhexPrivate(p.text)})
            })
        }
        return (!_k_.empty((m.body)) ? [{text:m.body}] : [])
    }

    turns["bodyRows"] = function (parts, w, level)
    {
        var classes, colors, left, li, lines, more, part, pi, plain, rows, segl, segls, syn, _304_46_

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
                classes = ((_304_46_=(syn != null ? syn.getClasses(li) : undefined)) != null ? _304_46_ : [])
                colors = segl.map(function (seg, i)
                {
                    var _305_87_, _305_97_

                    return (part.ext ? (((_305_97_=syntax.themeColor(((_305_87_=classes[i]) != null ? _305_87_ : 'text'))) != null ? _305_97_ : plain)) : plain)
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
        var at, blank, brk, cur, cw, fgs, i, lead, out, s, seg, sw

        out = []
        cur = []
        fgs = []
        cw = 0
        brk = 0
        lead = true
        blank = false
        var list = _k_.list(segl)
        for (i = 0; i < list.length; i++)
        {
            seg = list[i]
            sw = kseg.segWidth(seg)
            if (seg === ' ')
            {
                blank = true
            }
            else
            {
                if (blank && !lead)
                {
                    brk = cur.length
                }
                blank = false
                lead = false
                while (cw + sw > w && cur.length)
                {
                    at = (brk > 0 ? brk : cur.length)
                    out.push({line:kseg.str(cur.slice(0,at)),fgs:fgs.slice(0,at)})
                    cur = cur.slice(at)
                    fgs = fgs.slice(at)
                    cw = 0
                    var list1 = _k_.list(cur)
                    for (var _b_ = 0; _b_ < list1.length; _b_++)
                    {
                        s = list1[_b_]
                        cw += kseg.segWidth(s)
                    }
                    brk = 0
                }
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
        var m, plain, res, ret, _347_56_

        if (this.hidden() || this.collapsed())
        {
            return
        }
        ret = turns.__super__.onMouse.call(this,event)
        plain = event.button === 'left' && (((_347_56_=event.count) != null ? _347_56_ : 1)) < 2 && !(event.shift || event.alt || event.cmd || event.ctrl)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidHVybnMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvdHVybnMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTtJQUFLO0lBQUs7O09BQ1YsWUFBVDs7T0FDUyxhQUFUOztPQUNTLFVBQVo7O09BQ1ksZ0JBQVI7T0FBa0IsZ0JBQWxCO09BQTRCLGFBQTVCOzs7QUFFVixTQUFEOztzQkFBTztJQU9ILE9BQUMsUUFBZ0I7SUFDakIsT0FBQyxtQkFBZ0I7SUFDakIsT0FBQyxXQUFnQjtJQUNqQixPQUFDLGdCQUFpQixNQUFNO2FBRXhCLE9BQUksUUFBUTs7UUFBVDtRQUFROzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OzhDQUVELEtBQUMsT0FBTyxLQUFDLE1BQU0sUUFBUSxTQUFTO1FBRXRDLEtBQUMsTUFBTSxXQUFXO1FBRWxCLEtBQUM7UUFDRCxLQUFDO1FBQ0QsS0FBQztRQUVELEtBQUMsU0FBZ0IsS0FBUSxNQUFNLFNBQVM7UUFDeEMsS0FBQyxTQUFnQixRQUFRLE1BQU0sU0FBUztRQUN4QyxLQUFDLE9BQU8sU0FBUyxLQUFRLE1BQU0sU0FBUztRQUV4QyxLQUFLLEdBQUcsbUJBQW1CLEtBQUM7OztxQkFFaEM7O1FBRUksS0FBSyxlQUFlLG1CQUFtQixLQUFDO2VBQ3hDLEtBQUM7OztxQkFFTCxzQkFBUyxNQUFLOzs7O1FBRVYsUUFBUSxJQUFJLEtBQUMsVUFBVSxLQUFDO1FBQ3hCLEVBQUUsS0FBSyxLQUFLO1FBQ1osRUFBRSxRQUFvQixXQUFiLGNBQUEsSUFBSyxxQkFBYyxJQUFJLE9BQU8sS0FBSztRQUM1QyxNQUFTLE1BQU0sY0FBYSxjQUFBLElBQUs7WUFDakI7O1lBQWhCLEVBQUUsTUFBTzs7UUFDVCxFQUFFLFFBQU8saUJBQVUsRUFBRSxLQUFRLE1BQU07UUFDbkMsRUFBRSxhQUFhO1FBQ2YsRUFBRSxTQUFTLFFBQVEsTUFBTSxTQUFTO1FBQ2xDLEVBQUUsR0FBRyxvQkFBVTs7bUJBQVcsS0FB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
