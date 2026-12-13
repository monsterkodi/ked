var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}}

var turns

import kxk from "../../../kxk.js"
let post = kxk.post
let kseg = kxk.kseg
let kstr = kxk.kstr
let slash = kxk.slash

import theme from "../../theme/theme.js"

import editor from "../../edit/editor.js"

import msg from "../base/msg.js"

import differfile from "../menu/differfile.js"

import gamma from "../../edit/mode/gamma.js"

import belt from "../../edit/tool/belt.js"

import cocoTrans from "../../util/cocoTrans.js"
import cocoTools from "../../util/cocoTools.js"
import syntax from "../../util/syntax.js"
import config from "../../util/config.js"


turns = (function ()
{
    _k_.extend(turns, editor)
    turns["MAX"] = 200
    turns["MAX_DELTA_ROWS"] = 1000
    turns["INDENT"] = 6
    turns["CODE_PAD"] = 2
    turns["OPEN_TYPES"] = ['ask','task','answer']
    turns["SPACED_TYPES"] = ['ask','task','answer']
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
        this["jumpTo"] = this["jumpTo"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["onFileAction"] = this["onFileAction"].bind(this)
        this["drawFile"] = this["drawFile"].bind(this)
        this["fileView"] = this["fileView"].bind(this)
        this["postDraw"] = this["postDraw"].bind(this)
        this["spliceRows"] = this["spliceRows"].bind(this)
        this["loadRows"] = this["loadRows"].bind(this)
        this["extAt"] = this["extAt"].bind(this)
        this["dissAt"] = this["dissAt"].bind(this)
        this["scrollToEnd"] = this["scrollToEnd"].bind(this)
        this["sync"] = this["sync"].bind(this)
        this["keepBottom"] = this["keepBottom"].bind(this)
        this["layout"] = this["layout"].bind(this)
        this["clear"] = this["clear"].bind(this)
        this["onUpdate"] = this["onUpdate"].bind(this)
        this["onMessage"] = this["onMessage"].bind(this)
        this["onMsgAction"] = this["onMsgAction"].bind(this)
        this["makeMsg"] = this["makeMsg"].bind(this)
        this["stop"] = this["stop"].bind(this)
        turns.__super__.constructor.call(this,this.screen,this.name,['wrap','mouse','scrllr','markd','focusCursor'])
        this.state.readOnly = true
        this.msgs = []
        this.items = []
        this.shown = []
        this.files = []
        this.state.setWrapRanges([[0,0]])
        this.state.syntax.setSpans(this.dissAt)
        this.state.syntax.setLineExt(this.extAt)
        this.setColor('bg',theme.nutshell.bg)
        this.setColor('empty',theme.nutshell.bg)
        this.scroll.setColor('bg',theme.nutshell.bg)
        post.on('nutshell.message',this.onMessage)
        post.on('nutshell.update',this.onUpdate)
    }

    turns.prototype["stop"] = function ()
    {
        post.removeListener('nutshell.message',this.onMessage)
        post.removeListener('nutshell.update',this.onUpdate)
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
        if (_k_.isStr((opt != null ? opt.root : undefined)))
        {
            m.root = opt.root
        }
        m.item = {expanded:(_k_.in(m.type,turns.OPEN_TYPES))}
        m.indent = turns.INDENT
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
        var m

        if (_k_.isStr(text))
        {
            text = cocoTools.unhexPrivate(text)
        }
        if (_k_.isStr((opt != null ? opt.body : undefined)) && opt.type !== 'delta')
        {
            opt = Object.assign({},opt,{body:cocoTools.unhexPrivate(opt.body)})
        }
        m = this.makeMsg(text,opt)
        m.type === 'delta' ? this.msgs.splice(turns.deltaIndex(this.msgs),0,m) : this.msgs.push(m)
        while (this.msgs.length > turns.MAX)
        {
            this.msgs.shift()
        }
        this.sync(true)
        return post.emit('redraw')
    }

    turns.prototype["onUpdate"] = function (update)
    {
        var m

        if ((update != null ? update.final : undefined))
        {
            m = this.msgs.find(function (m)
            {
                return (m.ref != null ? m.ref.file : undefined) === update.file && m.ref.offset === update.offset
            })
            if (!m)
            {
                return
            }
            m.symbol = msg.FINAL
            post.emit('redraw')
            return
        }
        m = this.msgs.find(function (m)
        {
            return ((m.ref != null ? m.ref.id : undefined) != null) && m.ref.id === (update != null ? update.update : undefined)
        })
        if (!m)
        {
            return
        }
        if (Number.isInteger(update.resOffset))
        {
            m.ref.resOffset = update.resOffset
            m.ref.resLength = update.resLength
        }
        if (_k_.isStr(update.body))
        {
            m.body = update.body
            if (_k_.isStr(update.root))
            {
                m.root = update.root
            }
        }
        delete m.item.bodyKey
        this.sync()
        return post.emit('redraw')
    }

    turns["deltaIndex"] = function (msgs)
    {
        var i

        i = msgs.length
        while (i > 0)
        {
            i -= 1
            if (_k_.in(msgs[i].type,['ask','task']))
            {
                return msgs.length
            }
            if (msgs[i].type === 'answer')
            {
                return i
            }
        }
        return msgs.length
    }

    turns.prototype["clear"] = function ()
    {
        this.msgs = []
        return this.sync()
    }

    turns.prototype["layout"] = function (x, y, w, h)
    {
        var bottom, cols, was

        was = this.cells.rows
        bottom = this.state.viewTopRow() + was
        turns.__super__.layout.call(this,x,y,w,h)
        cols = this.cells.cols
        if (cols !== this.syncedCols)
        {
            this.syncedCols = cols
            this.sync()
        }
        if (was > 0 && this.cells.rows > 0 && this.cells.rows !== was)
        {
            return this.keepBottom(bottom)
        }
    }

    turns.prototype["keepBottom"] = function (bottom)
    {
        var li, top

        top = _k_.clamp(0,this.state.maxTopRow(),bottom - this.cells.rows)
        li = this.state.lineAtAbsoluteRow(top)
        return this.state.setView([0,li],top - this.state.rowsBeforeLine(li))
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

    turns["lineOf"] = function (item)
    {
        var num, pre

        if (!(item.line != null))
        {
            return ''
        }
        num = (item.drow != null ? item.drow.num : undefined)
        pre = ((num != null) ? _k_.lpad(turns.INDENT - 1,`${num + 1}`) + ' ' : ' '.repeat(turns.INDENT))
        return pre + item.line
    }

    turns["runsOf"] = function (item)
    {
        var d, i, indent, runs, styled

        if (!(item.line != null))
        {
            return []
        }
        indent = turns.INDENT
        if (item.drow)
        {
            return [{x:0,w:indent,fg:theme.gutter.fg}]
        }
        if (!item.diss)
        {
            return [{x:0,w:indent + kseg(item.line).length,fg:theme.message[item.msg.type].fg}]
        }
        if (!item.fg)
        {
            return []
        }
        styled = []
        var list = _k_.list(item.diss)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            d = list[_a_]
            if (d.clss === 'text')
            {
                continue
            }
            for (i = d.start; i < d.start + d.length; i++)
            {
                styled[i] = true
            }
        }
        runs = []
        for (i = 0; i < kseg(item.line).length; i++)
        {
            if (styled[i])
            {
                continue
            }
            ;(runs.slice(-1)[0] != null ? runs.slice(-1)[0].x : undefined) + (runs.slice(-1)[0] != null ? runs.slice(-1)[0].w : undefined) === indent + i ? runs.slice(-1)[0].w += 1 : runs.push({x:indent + i,w:1,fg:item.fg})
        }
        return runs
    }

    turns.prototype["dissAt"] = function (y)
    {
        var indent, item

        item = this.items[y]
        if (!(item != null ? item.diss : undefined))
        {
            return []
        }
        indent = turns.INDENT
        return item.diss.map(function (d)
        {
            return {start:d.start + indent,length:d.length,clss:d.clss}
        })
    }

    turns.prototype["extAt"] = function (y)
    {
        return (this.items[y] != null ? this.items[y].ext : undefined)
    }

    turns.prototype["rowBg"] = function (y)
    {
        return (this.items[y] != null ? this.items[y].bg : undefined)
    }

    turns.prototype["bgSpans"] = function (y)
    {
        var indent, index, item

        item = this.items[y]
        if ((item != null ? item.ext : undefined) === 'md' && (this.state.markd != null ? this.state.markd.codeBg(y) : undefined))
        {
            return [[0,turns.INDENT - turns.CODE_PAD,theme.nutshell.bg]]
        }
        index = [[0,turns.INDENT,theme.nutshell.bg]]
        if (!(item != null ? item.bg : undefined))
        {
            return []
        }
        indent = turns.INDENT
        return index.concat(item.emph.map(function (s)
        {
            return [s[0] + indent,s[1] + indent,s[2]]
        }))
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
        this.state.setSegls(kseg.segls(lines))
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
        var cx, cy, dfile, item, m, row, shown, used, y

        shown = []
        used = 0
        ;[cx,cy] = this.state.mainCursor()
        for (y = this.state.s.view[1]; y < this.items.length; y++)
        {
            row = this.state.rowOfLine(y)
            if (row >= this.cells.rows)
            {
                break
            }
            if (row < 0)
            {
                continue
            }
            item = this.items[y]
            if ((item.drow != null ? item.drow.kind : undefined) === 'file')
            {
                this.drawFile(this.fileView(used),item,row,((this.hasFocus() && cy === y) ? cx : null))
                used += 1
            }
            if ((item.line != null))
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
        this.shown = shown
        var list1 = _k_.list(this.files.slice(used))
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            dfile = list1[_b_]
            dfile.hide()
        }
    }

    turns.prototype["fileView"] = function (index)
    {
        var dfile

        if (!this.files[index])
        {
            dfile = new differfile(this.screen,`${this.name}_file_${index}`)
            dfile.on('action',this.onFileAction)
            this.files[index] = dfile
        }
        return this.files[index]
    }

    turns.prototype["drawFile"] = function (dfile, item, row, cx)
    {
        var indent

        indent = turns.INDENT
        dfile.set(item.root,item.drow.text,item.status)
        dfile.layout(this.cells.x + indent,this.cells.y + row,this.cells.cols - indent,1)
        dfile.setCursorCol(((cx != null) ? _k_.max(0,cx - indent) : null))
        dfile.show()
        return dfile.draw()
    }

    turns.prototype["onFileAction"] = function (action, path)
    {
        switch (action)
        {
            case 'dir':
                post.emit('dircol.show')
                return post.emit('dircol.reveal',path)

            case 'file':
                return post.emit('file.open',path,0,0)

        }

    }

    turns.prototype["onKey"] = function (key, event)
    {
        var item, y

        if (_k_.in(key,['return','cmd+return']))
        {
            y = this.state.mainCursor()[1]
            item = this.items[y]
            if ((item != null ? item.drow : undefined))
            {
                return this.jumpTo(y)
            }
            if ((item != null ? item.msg : undefined))
            {
                this.toggle(item.msg)
                return true
            }
        }
        return turns.__super__.onKey.call(this,key,event)
    }

    turns.prototype["jumpTo"] = function (y)
    {
        var dy, item, num, r

        item = this.items[y]
        if (item.drow.kind === 'file')
        {
            post.emit('file.open',item.path,0,0)
            return true
        }
        num = null
        for (dy = 0; dy < this.items.length; dy++)
        {
            var list = [this.items[y + dy],this.items[y - dy]]
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                r = list[_a_]
                if ((r != null ? r.msg : undefined) === item.msg && (r.drow != null ? r.drow.fi : undefined) === item.drow.fi && (r.drow.num != null))
                {
                    num = r.drow.num
                    break
                }
            }
            if ((num != null))
            {
                break
            }
        }
        post.emit('file.open',item.path,((num != null ? num : 0)),0)
        return true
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
        if (_k_.isStr(m.root))
        {
            out.root = m.root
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
            var list = ['type','symbol','text','fg','body','timeout','time','ref','root']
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
        return ((m.ref && !turns.isDiff(m)) ? this.partsOf(m).map(function (p)
        {
            return p.text
        }).join('\n\n') : m.body)
    }

    turns["isDiff"] = function (m)
    {
        return _k_.in(m.type,['delta','edit','write']) && _k_.isStr(m.body) && !_k_.empty((m.body))
    }

    turns["markOf"] = function (m)
    {
        return (m.hasBody() ? ((m.item.expanded ? '▾' : '▸')) : '')
    }

    turns.prototype["bodyItems"] = function (m)
    {
        var key, rows

        if (!m.item.expanded || !m.hasBody())
        {
            return []
        }
        key = `${(m.ref != null ? m.ref.resOffset : undefined)}`
        if (m.item.bodyKey !== key)
        {
            m.item.bodyRows = (turns.isDiff(m) ? turns.deltaRows(m.body,m.root) : turns.bodyRows(this.partsOf(m),m.type))
            m.item.bodyKey = key
        }
        rows = m.item.bodyRows.map(function (row)
        {
            return Object.assign({msg:m},row)
        })
        if (!_k_.empty((rows)) && _k_.in(m.type,turns.SPACED_TYPES))
        {
            rows.push({msg:m,line:''})
        }
        return rows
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
        return (!_k_.empty((m.body)) ? [{text:m.body,ext:'md',plain:true}] : [])
    }

    turns["bodyRows"] = function (parts, level)
    {
        var fg, left, li, lines, more, part, pi, rows, segl, segls, syn, _453_65_

        rows = []
        left = config.get('nutshell.maxMessageRows',1000)
        more = 0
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
                rows.push({line:''})
            }
            segls = kseg.segls(lines)
            if (!part.ext)
            {
                rows = rows.concat(lines.map(function (line)
                {
                    return {line:line}
                }))
                continue
            }
            syn = new syntax('turns')
            syn.setExt(part.ext)
            syn.setSegls(segls)
            fg = (part.plain ? (theme.message[level] != null ? theme.message[level].fg : undefined) : undefined)
            var list1 = _k_.list(segls)
            for (li = 0; li < list1.length; li++)
            {
                segl = list1[li]
                rows.push({line:kseg.str(segl),diss:(((_453_65_=syn.diss[li]) != null ? _453_65_ : [])),ext:part.ext,fg:fg})
            }
        }
        if (more)
        {
            rows.push({line:`… ${more} more lines`})
        }
        return rows
    }

    turns["deltaRows"] = function (body, root)
    {
        var base, diss, drow, drows, fpatch, line, patch, path, rows, y, _470_36_, _475_32_

        patch = belt.patchForGitDiff(body)
        drows = belt.singleRowsForPatch(patch,true)
        diss = gamma.dissForRows(drows,patch,'new',null)
        rows = []
        var list = _k_.list(drows)
        for (y = 0; y < list.length; y++)
        {
            drow = list[y]
            if (rows.length >= turns.MAX_DELTA_ROWS)
            {
                rows.push({line:`… ${drows.length - y} more lines`})
                break
            }
            fpatch = patch[drow.fi]
            path = ((_470_36_=fpatch.newPath) != null ? _470_36_ : fpatch.oldPath)
            base = (path.startsWith('/') ? '' : root)
            line = (drow.kind === 'file' ? differfile.textForPath(drow.text) : drow.text)
            rows.push({line:line,diss:((_475_32_=diss[y]) != null ? _475_32_ : []),drow:drow,root:base,path:slash.path(base,path),status:fpatch.status,bg:gamma.rowBgOf(drow),emph:gamma.emphSpansOf(drow)})
        }
        return rows
    }

    turns.prototype["onMouse"] = function (event)
    {
        var m, plain, res, ret, _489_56_

        if (this.hidden() || this.collapsed())
        {
            return
        }
        ret = turns.__super__.onMouse.call(this,event)
        plain = event.button === 'left' && (((_489_56_=event.count) != null ? _489_56_ : 1)) < 2 && !(event.shift || event.alt || event.cmd || event.ctrl)
        var list = _k_.list(this.shown.concat(this.files.filter(function (f)
        {
            return f.visible()
        })))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidHVybnMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvdHVybnMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTtJQUFLO0lBQUs7SUFBSzs7T0FDZixZQUFUOztPQUNTLGFBQVQ7O09BQ1MsVUFBWjs7T0FDWSxpQkFBWjs7T0FDZSxZQUFOOztPQUNNLFdBQVA7O09BQ0ksZ0JBQVI7T0FBa0IsZ0JBQWxCO09BQTRCLGFBQTVCO09BQW1DLGFBQW5DOzs7QUFFVixTQUFEOztzQkFBTztJQU9ILE9BQUMsUUFBZ0I7SUFDakIsT0FBQyxtQkFBZ0I7SUFDakIsT0FBQyxXQUFnQjtJQUNqQixPQUFDLGFBQWdCO0lBQ2pCLE9BQUMsZ0JBQWlCLE1BQU0sT0FBTztJQUMvQixPQUFDLGtCQUFpQixNQUFNLE9BQU87YUFFL0IsT0FBSSxRQUFROztRQUFUO1FBQVE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs4Q0FFRCxLQUFDLE9BQU8sS0FBQyxNQUFNLE9BQU8sUUFBUSxTQUFTLFFBQVE7UUFFckQsS0FBQyxNQUFNLFdBQVc7UUFFbEIsS0FBQztRQUNELEtBQUM7UUFDRCxLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUMsTUFBTSxnQkFBZ0IsRUFBRTtRQUN6QixLQUFDLE1BQU0sT0FBTyxTQUFXLEtBQUM7UUFDMUIsS0FBQyxNQUFNLE9BQU8sV0FBVyxLQUFDO1FBRTFCLEtBQUMsU0FBZ0IsS0FBUSxNQUFNLFNBQVM7UUFDeEMsS0FBQyxTQUFnQixRQUFRLE1BQU0sU0FBUztRQUN4QyxLQUFDLE9BQU8sU0FBUyxLQUFRLE1BQU0sU0FBUztRQUV4QyxLQUFLLEdBQUcsbUJBQW1CLEtBQUM7UUFDNUIsS0FBSyxHQUFHLGtCQUFtQixLQUFDOzs7cUJBRWhDOztRQUVJLEtBQUssZUFBZSxtQkFBbUIsS0FBQztRQUN4QyxLQUFLLGVBQWUsa0JBQW1CLEtBQUM7ZUFDeEMsS0FBQzs7O3FCQUVMLHNCQUFTLE1BQUs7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
