var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}}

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
        this["bodyOf"] = this["bodyOf"].bind(this)
        this["entries"] = this["entries"].bind(this)
        this["setMsgs"] = this["setMsgs"].bind(this)
        this["toggle"] = this["toggle"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["postDraw"] = this["postDraw"].bind(this)
        this["spliceRows"] = this["spliceRows"].bind(this)
        this["loadRows"] = this["loadRows"].bind(this)
        this["wrapAll"] = this["wrapAll"].bind(this)
        this["scrollToEnd"] = this["scrollToEnd"].bind(this)
        this["sync"] = this["sync"].bind(this)
        this["layout"] = this["layout"].bind(this)
        this["clear"] = this["clear"].bind(this)
        this["onMessage"] = this["onMessage"].bind(this)
        this["onMsgAction"] = this["onMsgAction"].bind(this)
        this["makeMsg"] = this["makeMsg"].bind(this)
        this["stop"] = this["stop"].bind(this)
        turns.__super__.constructor.call(this,this.screen,this.name,['wrap','mouse','scrllr','focusCursor'])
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
            return this.scrollToEnd()
        }
    }

    turns.prototype["scrollToEnd"] = function ()
    {
        var li, top

        top = _k_.max(0,this.state.totalRows() - this.cells.rows)
        li = this.state.lineAtAbsoluteRow(top)
        return this.state.setView([0,li],top - this.state.rowsBeforeLine(li))
    }

    turns.prototype["wrapAll"] = function ()
    {
        var all

        all = [[0,this.state.s.lines.length - 1]]
        if (!(_k_.eql(this.state.wrap.ranges, all)))
        {
            return this.state.setWrapRanges(all)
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
        this.state.clearHistory()
        return this.wrapAll()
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
        this.wrapAll()
        x = _k_.min(cx,this.state.s.lines[cy].length)
        this.state.setCursors([[x,cy]])
        return this.state.initView()
    }

    turns.prototype["postDraw"] = function ()
    {
        var item, m, row, shown, y

        shown = []
        for (y = this.state.s.view[1]; y < this.items.length; y++)
        {
            row = this.state.rowOfLine(y)
            if (row >= this.cells.rows)
            {
                break
            }
            item = this.items[y]
            if ((item.line != null) || row < 0)
            {
                continue
            }
            m = item.msg
            m.layout(this.cells.x,this.cells.y + row,_k_.min(this.cells.cols,m.want()),1)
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
        rows = this.bodyItems(m)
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

    turns.prototype["bodyItems"] = function (m)
    {
        var key

        if (!m.item.expanded || !m.hasBody())
        {
            return []
        }
        key = `${(m.ref != null ? m.ref.resOffset : undefined)}`
        if (m.item.bodyKey !== key)
        {
            m.item.bodyRows = turns.bodyRows(this.partsOf(m),m.type)
            m.item.bodyKey = key
        }
        return m.item.bodyRows.map(function (row)
        {
            return {msg:m,line:row.line,fgs:row.fgs}
        })
    }

    turns.prototype["rowList"] = function ()
    {
        var list, m, rows

        list = []
        var list1 = _k_.list(this.msgs)
        for (var _a_ = 0; _a_ < list1.length; _a_++)
        {
            m = list1[_a_]
            m.mark = turns.markOf(m)
            list.push({msg:m})
            rows = this.bodyItems(m)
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

    turns["bodyRows"] = function (parts, level)
    {
        var classes, colors, left, li, lines, more, part, pi, plain, rows, segl, segls, syn, _315_46_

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
                classes = ((_315_46_=(syn != null ? syn.getClasses(li) : undefined)) != null ? _315_46_ : [])
                colors = segl.map(function (seg, i)
                {
                    var _316_87_, _316_97_

                    return (part.ext ? (((_316_97_=syntax.themeColor(((_316_87_=classes[i]) != null ? _316_87_ : 'text'))) != null ? _316_97_ : plain)) : plain)
                })
                rows.push({line:kseg.str(segl),fgs:colors})
            }
        }
        if (more)
        {
            rows.push({line:`… ${more} more lines`,fgs:[]})
        }
        return rows
    }

    turns.prototype["onMouse"] = function (event)
    {
        var m, plain, res, ret, _327_56_

        if (this.hidden() || this.collapsed())
        {
            return
        }
        ret = turns.__super__.onMouse.call(this,event)
        plain = event.button === 'left' && (((_327_56_=event.count) != null ? _327_56_ : 1)) < 2 && !(event.shift || event.alt || event.cmd || event.ctrl)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidHVybnMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvdHVybnMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTtJQUFLO0lBQUs7O09BQ1YsWUFBVDs7T0FDUyxhQUFUOztPQUNTLFVBQVo7O09BQ1ksZ0JBQVI7T0FBa0IsZ0JBQWxCO09BQTRCLGFBQTVCOzs7QUFFVixTQUFEOztzQkFBTztJQU9ILE9BQUMsUUFBZ0I7SUFDakIsT0FBQyxtQkFBZ0I7SUFDakIsT0FBQyxXQUFnQjtJQUNqQixPQUFDLGdCQUFpQixNQUFNO2FBRXhCLE9BQUksUUFBUTs7UUFBVDtRQUFROzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs4Q0FFRCxLQUFDLE9BQU8sS0FBQyxNQUFNLE9BQU8sUUFBUSxTQUFTO1FBRTdDLEtBQUMsTUFBTSxXQUFXO1FBRWxCLEtBQUM7UUFDRCxLQUFDO1FBQ0QsS0FBQztRQUVELEtBQUMsU0FBZ0IsS0FBUSxNQUFNLFNBQVM7UUFDeEMsS0FBQyxTQUFnQixRQUFRLE1BQU0sU0FBUztRQUN4QyxLQUFDLE9BQU8sU0FBUyxLQUFRLE1BQU0sU0FBUztRQUV4QyxLQUFLLEdBQUcsbUJBQW1CLEtBQUM7OztxQkFFaEM7O1FBRUksS0FBSyxlQUFlLG1CQUFtQixLQUFDO2VBQ3hDLEtBQUM7OztxQkFFTCxzQkFBUyxNQUFLOzs7O1FBRVYsUUFBUSxJQUFJLEtBQUMsVUFBVSxLQUFDO1FBQ3hCLEVBQUUsS0FBSyxLQUFLO1FBQ1osRUFBRSxRQUFvQixXQUFiLGNBQUEsSUFBSyxxQkFBYyxJQUFJLE9BQU8sS0FBSztRQUM1QyxNQUFTLE1BQU0sY0FBYSxjQUFBLElBQUs7WUFDakI7O1lBQWhCLEVBQUUsTUFBTzs7UUFDVCxFQUFFLFFBQU8saUJBQVUsRUFBRSxLQUFRLE1BQU07UUFDbkMsRUFBRSxhQUFhO1FBQ2YsRUFBRSxTQUFTLFFBQVEsTUFBTSxTQUFTO1FBQ2xDLEVBQUUsR0FBRyxvQkFBVTs7bUJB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
