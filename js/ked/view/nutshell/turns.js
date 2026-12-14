var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}}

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

import syntax from "../../util/syntax.js"
import config from "../../util/config.js"

import sessions from "../../coco/sessions.js"
import kedmcp from "../../coco/kedmcp.js"


turns = (function ()
{
    _k_.extend(turns, editor)
    turns["MAX"] = 200
    turns["MAX_DELTA_ROWS"] = 1000
    turns["INDENT"] = 6
    turns["CODE_PAD"] = 2
    turns["GROUP"] = {task:'ask',read:'edit',write:'edit'}
    turns["SPACED_TYPES"] = ['ask','task','answer','compact']
    turns["groupOf"] = function (type)
    {
        var _25_40_

        return ((_25_40_=turns.GROUP[type]) != null ? _25_40_ : type)
    }

    function turns (screen, name)
    {
        this.screen = screen
        this.name = name
    
        this["onMouse"] = this["onMouse"].bind(this)
        this["partsOf"] = this["partsOf"].bind(this)
        this["rowList"] = this["rowList"].bind(this)
        this["setHidden"] = this["setHidden"].bind(this)
        this["isHidden"] = this["isHidden"].bind(this)
        this["setExpanded"] = this["setExpanded"].bind(this)
        this["anyExpanded"] = this["anyExpanded"].bind(this)
        this["bodyItems"] = this["bodyItems"].bind(this)
        this["bodyOf"] = this["bodyOf"].bind(this)
        this["entries"] = this["entries"].bind(this)
        this["setMsgs"] = this["setMsgs"].bind(this)
        this["setTopRow"] = this["setTopRow"].bind(this)
        this["revealRows"] = this["revealRows"].bind(this)
        this["toggle"] = this["toggle"].bind(this)
        this["jumpTo"] = this["jumpTo"].bind(this)
        this["jumpToWord"] = this["jumpToWord"].bind(this)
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
        this.state.wrapGutter = turns.INDENT
        this.msgs = []
        this.hiddenTypes = {}
        this.expandNew = {ask:true,answer:true}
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
        m.item = {expanded:(this.expandNew[turns.groupOf(m.type)] === true)}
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
        var local, m, _82_19_

        if (_k_.isStr(text))
        {
            text = kedmcp.unhexPrivate(text)
        }
        if (_k_.isStr((opt != null ? opt.body : undefined)) && opt.type !== 'delta')
        {
            opt = Object.assign({},opt,{body:kedmcp.unhexPrivate(opt.body)})
        }
        if ((opt != null ? (_82_19_=opt.ref) != null ? _82_19_.kind : undefined : undefined) === 'prompt')
        {
            local = this.msgs.findLast(function (l)
            {
                return l.local && l.text === text
            })
            if (local)
            {
                local.ref = turns.sanitizedRef(opt.ref)
                local.local = false
                if (_k_.isNum(opt.time))
                {
                    local.time = opt.time
                }
                this.sync(true)
                post.emit('redraw')
                return
            }
        }
        m = this.makeMsg(text,opt)
        if ((opt != null ? opt.local : undefined))
        {
            m.local = true
        }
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
            if (_k_.in(msgs[i].type,['answer','compact']))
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
        return this.setTopRow(bottom - this.cells.rows)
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
            if (key === 'cmd+return' && ((item != null ? item.line : undefined) != null) && this.state.wordAtCursor())
            {
                this.state.jumpToWordAtCursor()
                return true
            }
            if ((item != null ? item.msg : undefined))
            {
                this.toggle(item.msg)
                return true
            }
        }
        return turns.__super__.onKey.call(this,key,event)
    }

    turns.prototype["jumpToWord"] = function (word)
    {
        post.emit('jumpToWord',word)
        return true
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
        var count, rows, view, y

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
        view = this.state.viewTopRow()
        this.items.splice(y + 1,count,...rows)
        this.spliceRows(y + 1,count,rows)
        if (m.item.expanded)
        {
            this.revealRows(y,y + 1 + rows.length,view)
        }
        return post.emit('redraw')
    }

    turns.prototype["revealRows"] = function (head, tail, view)
    {
        var bottom, top

        top = this.state.rowsBeforeLine(head)
        bottom = this.state.rowsBeforeLine(tail)
        if (bottom > view + this.cells.rows)
        {
            view = bottom - this.cells.rows
        }
        if (top < view)
        {
            view = top
        }
        return this.setTopRow(view)
    }

    turns.prototype["setTopRow"] = function (top)
    {
        var li

        top = _k_.clamp(0,this.state.maxTopRow(),top)
        li = this.state.lineAtAbsoluteRow(top)
        return this.state.setView([0,li],top - this.state.rowsBeforeLine(li))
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

    turns.prototype["anyExpanded"] = function (group)
    {
        return this.msgs.some(function (m)
        {
            return turns.groupOf(m.type) === group && m.expanded()
        })
    }

    turns.prototype["setExpanded"] = function (group, expanded)
    {
        var m

        var list = _k_.list(this.msgs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            m = list[_a_]
            if (turns.groupOf(m.type) !== group || !m.hasBody())
            {
                continue
            }
            m.item.expanded = expanded
        }
        this.sync()
        return post.emit('redraw')
    }

    turns.prototype["isHidden"] = function (m)
    {
        return this.hiddenTypes[turns.groupOf(m.type)] === true
    }

    turns.prototype["setHidden"] = function (group, hidden)
    {
        this.hiddenTypes[group] = hidden
        this.sync()
        return post.emit('redraw')
    }

    turns.prototype["rowList"] = function ()
    {
        var list, m, rows

        list = []
        var list1 = _k_.list(this.msgs)
        for (var _a_ = 0; _a_ < list1.length; _a_++)
        {
            m = list1[_a_]
            if (this.isHidden(m))
            {
                continue
            }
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
            parts = sessions.partsOf(m.ref)
            if (m.ref.kind === 'tool')
            {
                return parts
            }
            return parts.map(function (p)
            {
                return Object.assign({},p,{text:kedmcp.unhexPrivate(p.text)})
            })
        }
        return (!_k_.empty((m.body)) ? [{text:m.body,ext:'md',plain:true}] : [])
    }

    turns["bodyRows"] = function (parts, level)
    {
        var fg, left, li, lines, more, part, pi, rows, segl, segls, syn, _509_65_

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
                rows.push({line:kseg.str(segl),diss:(((_509_65_=syn.diss[li]) != null ? _509_65_ : [])),ext:part.ext,fg:fg})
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
        var base, diss, drow, drows, fpatch, line, patch, path, rows, y, _526_36_, _531_32_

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
            path = ((_526_36_=fpatch.newPath) != null ? _526_36_ : fpatch.oldPath)
            base = (path.startsWith('/') ? '' : root)
            line = (drow.kind === 'file' ? differfile.textForPath(drow.text) : drow.text)
            rows.push({line:line,diss:((_531_32_=diss[y]) != null ? _531_32_ : []),drow:drow,root:base,path:slash.path(base,path),status:fpatch.status,bg:gamma.rowBgOf(drow),emph:gamma.emphSpansOf(drow)})
        }
        return rows
    }

    turns.prototype["onMouse"] = function (event)
    {
        var m, plain, res, ret, _545_56_

        if (this.hidden() || this.collapsed())
        {
            return
        }
        ret = turns.__super__.onMouse.call(this,event)
        plain = event.button === 'left' && (((_545_56_=event.count) != null ? _545_56_ : 1)) < 2 && !(event.shift || event.alt || event.cmd || event.ctrl)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidHVybnMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvdHVybnMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTtJQUFLO0lBQUs7SUFBSzs7T0FDZixZQUFUOztPQUNTLGFBQVQ7O09BQ1MsVUFBWjs7T0FDWSxpQkFBWjs7T0FDZSxZQUFOOztPQUNNLFdBQVA7O09BQ0ksYUFBUjtPQUFlLGFBQWY7O09BQ1EsZUFBVDtPQUFrQixhQUFsQjs7O0FBRVQsU0FBRDs7c0JBQU87SUFPSCxPQUFDLFFBQWdCO0lBQ2pCLE9BQUMsbUJBQWdCO0lBQ2pCLE9BQUMsV0FBZ0I7SUFDakIsT0FBQyxhQUFnQjtJQUNqQixPQUFDLFdBQWdCLEtBQUssTUFBTSxLQUFLLE9BQU8sTUFBTTtJQUM5QyxPQUFDLGtCQUFpQixNQUFNLE9BQU8sU0FBUztJQUV4QyxPQUFDLHNCQUFTOzs7O3lCQUFRLE1BQU0sTUFBTSwyQkFBUTs7O2FBRXRDLE9BQUksUUFBUTs7UUFBVDtRQUFROzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OzhDQUVELEtBQUMsT0FBTyxLQUFDLE1BQU0sT0FBTyxRQUFRLFNBQVMsUUFBUTtRQUVyRCxLQUFDLE1BQU0sV0FBVztRQUNsQixLQUFDLE1BQU0sYUFBYSxNQUFNO1FBRTFCLEtBQUM7UUFDRCxLQUFDO1FBQ0QsS0FBQyxhQUFZLElBQUksS0FBSyxPQUFPO1FBQzdCLEtBQUM7UUFDRCxLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUMsTUFBTSxnQkFBZ0IsRUFBRTtRQUN6QixLQUFDLE1BQU0sT0FBTyxTQUFXLEtBQUM7UUFDMUIsS0FBQyxNQUFNLE9BQU8sV0FBVyxLQUFDO1FBRTFCLEtBQUMsU0FBZ0IsS0FBUSxNQUFNLFNBQVM7UUFDeEMsS0FBQyxTQUFnQixRQUFRLE1BQU0sU0FBUztRQUN4QyxLQUFDLE9BQU8sU0FBUyxLQUFRLE1BQU0sU0FBUztRQUV4QyxLQUFLLEdBQUcsbUJBQW1CLEtBQUM7UUFDNUIsS0FBSyxHQUFHLGtCQUFtQixLQUFDOzs7cUJBRWhDOztRQUVJLEtBQUssZUFBZSxtQkFBbUIsS0FBQztRQUN4QyxLQUFLLGVBQWUsa0JBQW1CLEtBQUM7ZUFDeEMsS0FBQzs7O3FCQUVMLHNCQUFTLE1BQUs7Ozs7UUFFVixRQUFRLElBQUksS0FBQyxVQUFVLEtBQUM7UUFDeEIsRUFBRSxLQUFLLEtBQUs7UUFDWixFQUFFLFFBQW9CLFdBQWIsY0FBQSxJQUFLLHFCQUFjLElBQUksT0FBTyxLQUFLO1FBQzVDLE1BQVMsTUFBTSxjQUFhLGNBQUEsSUFBSztZQUNqQjs7WUFBaEIsRUFBRSxNQUFPOztZQUN5QixXQUFiLGNBQUEsSUFBSzs7WUFBMUIsRUFBRSxPQUFPLElBQUk7O1FBQ2IsRUFBRSxRQUFPLFVBQVUsS0FBQyxVQUFVLE1BQU0sUUFBUSxFQUFFLFdBQVU7UUFDeEQsRUFBRSxTQUFTLE1BQU07UUFDakIsRUFBRSxhQUFhO1FBQ2YsRUFBRSxTQUFTLFFBQVEsTUFBTSxTQUFTO1FBQ2xDLEVBQUUsR0FBRyxvQkFBVTs7bUJBQVcsS0FBQyxZQUFZLEVBQUU7O2VBQ3pDOzs7cUJBRUosMEJBQWEsR0FBRTs7WUFFRSxXQUFVOzttQkFBdkIsS0FBQyxPQUFPOzs7O3FCQUVaLHdCQUFXLE1BQUs7Ozs7WUFFK0IsVUFBUjs7WUFBbkMsT0FBTyxPQUFPLGFBQWE7O1lBQ1gsV0FBYixjQUFBLElBQUssc0JBQWdCLElBQUksU0FBUTs7WUFDaEMsTUFBTSxPQUFPLFVBQVUsS0FBSSxLQUFLLE9BQU8sYUFBYSxJQUFJOzthQUV6RCx1QkFBQSxJQUFLLHVCQUFLLGtDQUFROztZQUNqQixRQUFRLEtBQUMsS0FBSyxtQkFBVTs7dUJBQU0sRUFBRSxTQUFVLEVBQUUsU0FBUTs7Z0JBQ2pEOztnQkFDQyxNQUFNLE1BQVEsTUFBTSxhQUFhLElBQUk7Z0JBQ3JDLE1BQU0sUUFBUTtvQkFDd0IsVUFBWixJQUFJOztvQkFBOUIsTUFBTSxPQUFRLElBQUk7O2dCQUNsQixLQUFDLEtBQUs7Z0JBQ04sS0FBSyxLQUFLOzs7O1FBR2xCLElBQUksS0FBQyxRQUFRLEtBQUs7YUFDQSxjQUFBLElBQUs7O1lBQXZCLEVBQUUsUUFBUTs7UUFDUCxFQUFFLFNBQVEsVUFBVSxLQUFDLEtBQUssT0FBTyxNQUFNLFdBQVcsS0FBQyxNQUFNLEVBQUUsS0FBTyxLQUFDLEtBQUssS0FBSztlQUM1RCxLQUFDLEtBQUssU0FBUyxNQUFNOztZQUF6QyxLQUFDLEtBQUs7O1FBQ04sS0FBQyxLQUFLO2VBQ04sS0FBSyxLQUFLOzs7cUJBRWQsdUJBQVU7Ozs7YUFFSCxpQkFBQSxPQUFROztZQUNQLElBQUksS0FBQyxLQUFLLGVBQU07O3dCQUFNLEVBQUUsY0FBRixFQUFFLElBQUssc0JBQVEsT0FBTyxRQUFTLEVBQUUsSUFBSSxXQUFVLE9BQU87O2lCQUNuRTs7OztZQUNULEVBQUUsU0FBUyxJQUFJO1lBQ2YsS0FBSyxLQUFLOzs7UUFHZCxJQUFJLEtBQUMsS0FBSyxlQUFNOztxQkFBTSxFQUFFLGNBQUYsRUFBRSxJQUFLLDRCQUFRLEVBQUUsSUFBSSxRQUFNLGlCQUFBLE9BQVE7O2FBQ2hEOzs7O1lBRU4sT0FBTyxVQUFVLE9BQU87O1lBQ3ZCLEVBQUUsSUFBSSxZQUFZLE9BQU87WUFDekIsRUFBRSxJQUFJLFlBQVksT0FBTzs7WUFDWCxVQUFmLE9BQU87O1lBQ04sRUFBRSxPQUFPLE9BQU87Z0JBQ3VCLFVBQWYsT0FBTzs7Z0JBQS9CLEVBQUUsT0FBTyxPQUFPOzs7ZUFFYixFQUFFLEtBQUs7UUFDZCxLQUFDO2VBQ0QsS0FBSyxLQUFLOzs7SUFFZCxPQUFDLHlCQUFZOzs7O1FBRVQsSUFBSSxLQUFLO2VBQ0gsSUFBSTs7WUFDTixLQUFLO3VCQUNZLEtBQUssR0FBRyxNQUFTLE1BQU07O3VCQUF0QyxLQUFLOzt1QkFDQSxLQUFLLEdBQUcsTUFBUyxTQUFTOzt1QkFBL0I7OztlQUNOLEtBQUs7OztxQkFFVDs7UUFFSSxLQUFDO2VBQ0QsS0FBQzs7O3FCQUVMLHFCQUFRLEdBQUUsR0FBRSxHQUFFOzs7O1FBRVYsTUFBUyxLQUFDLE1BQU07UUFDaEIsU0FBUyxLQUFDLE1BQU0sZUFBZTt5Q0FDekIsRUFBRSxFQUFFLEVBQUU7UUFDWixPQUFPLEtBQUMsTUFBTTtZQUNYLFNBQVEsS0FBQzs7WUFDUixLQUFDLGFBQWE7WUFDZCxLQUFDOztZQUNpQixNQUFNLEtBQU0sS0FBQyxNQUFNLE9BQU8sS0FBTSxLQUFDLE1BQU0sU0FBUTs7bUJBQXJFLEtBQUMsV0FBVzs7OztxQkFFaEIseUJBQVk7O2VBQVUsS0FBQyxVQUFVLFNBQU8sS0FBQyxNQUFNOzs7cUJBRS9DLG1CQUFNOzs7O1lBRUcsS0FBQyxNQUFNLE9BQU87Ozs7VUFFbEIsR0FBRyxNQUFNLEtBQUMsTUFBTTtRQUNqQixRQUFVLE1BQU0sS0FBQyxNQUFNLFNBQU87UUFDOUIsTUFBVSxLQUFDLE1BQU07UUFDakIsUUFBVTtlQUNRLEtBQUcsUUFBUSxNQUFNLEtBQUMsTUFBTSxLQUFHLFFBQU0sYUFBaEIsS0FBQyxNQUFNLEtBQUcsUUFBTSxHQUFJLHNCQUFPLGNBQUEsSUFBSyxxQkFBUTs7WUFBM0UsU0FBVTs7UUFFVixLQUFDLFFBQVEsS0FBQztRQUNWLEtBQUM7UUFFRCxZQUFRLEVBQUUsS0FBQyxNQUFNLFNBQU87WUFDckIsU0FBYSxXQUFZLFVBQWEsS0FBQzs7WUFDdEMsTUFBTSxLQUFDLE1BQU0sb0JBQVc7O3VCQUFTLEtBQUssUUFBTyxJQUFJOztnQkFDOUMsT0FBTzs7Z0JBQ04sT0FBTzt3QkFDUyxLQUFDLE1BQU0sTUFBSSxnQkFBWCxLQUFDLE1BQU0sTUFBSSxNQUFPLHFCQUFPLElBQUk7O29CQUE3QyxRQUFROztnQkFDUixJQUFJLGNBQVUsTUFBTSxPQUFLOzs7UUFFakMsWUFBUSxHQUFHLEtBQUMsTUFBTSxFQUFFLE1BQU0sR0FBRztRQUM3QixLQUFDLE1BQU0sYUFBYSxFQUFFO1FBQ3RCLEtBQUMsTUFBTTtZQUNXOzttQkFBbEIsS0FBQzs7OztxQkFFTDs7OztRQUVJLGNBQVUsRUFBRSxLQUFDLE1BQU0sY0FBWSxLQUFDLE1BQU07UUFDdEMsS0FBTSxLQUFDLE1BQU0sa0JBQWtCO2VBQy9CLEtBQUMsTUFBTSxTQUFTLEVBQUUsSUFBSSxNQUFJLEtBQUMsTUFBTSxlQUFlOzs7SUFFcEQsT0FBQyxxQkFBUTs7OztjQUVPLEtBQUs7O21CQUFmOztRQUNGLE9BQU0sS0FBSyxlQUFMLEtBQUssS0FBTTtRQUNqQixRQUFNLHdCQUFZLE1BQU0sU0FBTyxLQUFLLE1BQUksT0FBTyxNQUFNLElBQUksT0FBTyxNQUFNO2VBQ3RFLE1BQU0sS0FBSzs7O0lBRWYsT0FBQyxxQkFBUTs7OztjQUVPLEtBQUs7Ozs7UUFFakIsU0FBUyxNQUFNO1lBQzBCLEtBQUs7O3FCQUExQyxFQUFFLEVBQUUsRUFBRSxPQUFPLEdBQUcsTUFBTSxPQUFPOzthQUNtRCxLQUFLOztxQkFBckYsRUFBRSxFQUFFLEVBQUUsU0FBTyxLQUFLLEtBQUssTUFBTSxPQUFPLEdBQUcsTUFBTSxRQUFRLEtBQUssSUFBSSxNQUFNOzthQUM1RCxLQUFLOzs7O1FBRWpCOzRCQUNTLEtBQUs7OztZQUFWO2dCQUNZLEVBQUUsU0FBUTs7Z0JBQXRCOztpQkFDcUIsSUFBSyxFQUFFLFdBQVEsRUFBRSxRQUFNLEVBQUU7O2dCQUE5QyxPQUFPLEtBQUs7OztRQUNoQjthQUNJLElBQUssT0FBSSxLQUFLLEtBQUssTUFBTTs7Z0JBQ2IsT0FBTzs7Z0JBQW5COztjQUNHLDRCQUFBLGtCQUFVLGtCQUFJLDRCQUFBLGtCQUFVLG1CQUFLLFNBQU8sSUFBSSxrQkFBUyxLQUFLLElBQU8sS0FBSyxNQUFNLEVBQUUsU0FBTyxFQUFFLEVBQUUsRUFBRSxHQUFHLEtBQUs7O2VBQ3RHOzs7cUJBRUoscUJBQVE7Ozs7UUFFSixPQUFPLEtBQUMsTUFBTTtjQUNGLGVBQUEsS0FBTTs7OztRQUNsQixTQUFTLE1BQU07ZUFDZixLQUFLLEtBQUssY0FBSzs7b0JBQU0sTUFBTSxFQUFFLFFBQU0sT0FBTyxPQUFPLEVBQUUsT0FBTyxLQUFLLEVBQUU7Ozs7cUJBRXJFLG9CQUFPOztnQkFBSyxLQUFDLE1BQU0sYUFBUCxLQUFDLE1BQU0sR0FBSTs7O3FCQUV2QixvQkFBTzs7Z0JBQUssS0FBQyxNQUFNLGFBQVAsS0FBQyxNQUFNLEdBQUk7OztxQkFFdkIsc0JBQVM7Ozs7UUFFTCxPQUFRLEtBQUMsTUFBTTthQUMwQyxlQUFBLEtBQU0scUJBQU8sU0FBUyxLQUFDLE1BQU0sZ0JBQVAsS0FBQyxNQUFNLE1BQU8sT0FBTzs7cUJBQWhHLEVBQUUsTUFBTSxTQUFPLE1BQU0sU0FBUyxNQUFNLFNBQVM7O1FBQ2pELFVBQVUsRUFBRSxNQUFNLE9BQU8sTUFBTSxTQUFTO2NBQzVCLGVBQUEsS0FBTTs7OztRQUNsQixTQUFTLE1BQU07ZUFDZixNQUFNLE9BQU8sS0FBSyxLQUFLLGNBQUs7O29CQUFPLEVBQUUsS0FBRyxPQUFPLEVBQUUsS0FBRyxPQUFPLEVBQUU7Ozs7cUJBRWpFOzs7O1FBRUksUUFBUyxLQUFDLE1BQU0sY0FBSzs7bUJBQVMsTUFBTSxPQUFPOztRQUMzQyxTQUFTLEtBQUMsTUFBTSxjQUFLOzttQkFBUyxNQUFNLE9BQU87O3NCQUNwQjs7WUFBdkIsU0FBVTs7UUFDVixLQUFDLE1BQU0sT0FBTyxVQUFVO1FBQ3hCLEtBQUMsTUFBTSxTQUFTLEtBQUssTUFBTTtlQUMzQixLQUFDLE1BQU07OztxQkFFWCx5QkFBWSxJQUFHLE9BQU07Ozs7VUFFaEIsR0FBRyxNQUFNLEtBQUMsTUFBTTtRQUVqQixRQUFRLE1BQU0sS0FBSyxLQUFDLE1BQU0sRUFBRTtRQUM1QixxQkFBYyxTQUFRLEtBQUssTUFBTSxLQUFLLGNBQUs7O21CQUFTLE1BQU0sT0FBTzs7UUFDakUsT0FBUSxLQUFLLGNBQUs7O21CQUFTLE1BQU0sT0FBTzs7UUFDeEMsTUFBTSxPQUFPLEdBQUcsU0FBTTtRQUN0QixLQUFDLE1BQU0sT0FBTyxPQUFPLE9BQU8sR0FBRyxTQUFNO1lBRWxDLE1BQU0sS0FBRzs7WUFDUixNQUFNLEtBQUssU0FBUzs7aUJBQ2hCLE1BQU07O1lBQ1YsS0FBSyxLQUFHOztRQUVaLEtBQUMsTUFBTTtRQUNQLEtBQUMsTUFBTSxTQUFTO1FBQ2hCLEtBQUMsTUFBTTtRQUNQLFlBQVEsR0FBRyxLQUFDLE1BQU0sRUFBRSxNQUFNLElBQUk7UUFDOUIsS0FBQyxNQUFNLGFBQWEsRUFBRTtlQUN0QixLQUFDLE1BQU07OztxQkFFWDs7OztRQUVJO1FBQ0EsT0FBUTtVQUNQLEdBQUcsTUFBTSxLQUFDLE1BQU07YUFFYixJQUFLLEtBQUMsTUFBTSxFQUFFLEtBQUssUUFBSyxLQUFDLE1BQU07O1lBQy9CLE1BQU0sS0FBQyxNQUFNLFVBQVU7Z0JBQ2QsT0FBTyxLQUFDLE1BQU07O2dCQUF2Qjs7Z0JBQ1ksTUFBTTs7Z0JBQWxCOztZQUNBLE9BQU8sS0FBQyxNQUFNO2lCQUNYLEtBQUssZUFBTCxLQUFLLEtBQU0sc0JBQVE7O2dCQUNsQixLQUFDLFNBQVMsS0FBQyxTQUFTLE1BQU0sS0FBSyxNQUFLLEtBQUMsY0FBZSxPQUFNLEtBQUssS0FBSztnQkFDcEUsUUFBUTs7aUJBQ0EsS0FBSzs7Z0JBQWpCOztZQUNBLElBQUksS0FBSztZQUNULEVBQUUsT0FBTyxLQUFDLE1BQU0sRUFBRSxLQUFDLE1BQU0sSUFBRSxZQUFRLEtBQUMsTUFBTSxLQUFLLEVBQUUsUUFBUTtZQUN6RCxFQUFFO1lBQ0YsTUFBTSxLQUFLOzs0QkFFTixLQUFDOzs7WUFBTjt5QkFDRyxFQUFTOztnQkFDUixFQUFFLE9BQU8sRUFBRSxFQUFFLEVBQUU7Z0JBQ2YsRUFBRSxRQUFROzs7UUFDbEIsS0FBQyxRQUFROzZCQUVpQixLQUFDLFlBQU07OztZQUFoQjtZQUFqQixNQUFNOzs7O3FCQUVWLHVCQUFVOzs7O2FBRUMsS0FBQyxNQUFNOztZQUNWLFlBQVksV0FBVyxLQUFDLFVBQVUsS0FBQyxhQUFhO1lBQ2hELE1BQU0sR0FBRyxTQUFTLEtBQUM7WUFDbkIsS0FBQyxNQUFNLFNBQVM7O2VBQ3BCLEtBQUMsTUFBTTs7O3FCQUVYLHVCQUFVLE9BQU0sTUFBSyxLQUFJOzs7O1FBRXJCLFNBQVMsTUFBTTtRQUNmLE1BQU0sSUFBSSxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSztRQUN4QyxNQUFNLE9BQU8sS0FBQyxNQUFNLElBQUUsT0FBTyxLQUFDLE1BQU0sSUFBRSxJQUFJLEtBQUMsTUFBTSxPQUFLLE9BQU87UUFDN0QsTUFBTSxlQUFhLHNCQUFVLEVBQUUsS0FBRyxVQUFVO1FBQzVDLE1BQU07ZUFDTixNQUFNOzs7cUJBRVYsMkJBQWMsUUFBTzs7Z0JBRVY7O2lCQUNIO2dCQUNJLEtBQUssS0FBSzt1QkFDVixLQUFLLEtBQUssZ0JBQWdCOztpQkFDOUI7dUJBQ0ksS0FBSyxLQUFLLFlBQVksS0FBSyxFQUFFOzs7Ozs7cUJBRXpDLG9CQUFPLEtBQUk7Ozs7bUJBRUosS0FBUSxTQUFTOztZQUNoQixJQUFPLEtBQUMsTUFBTSxhQUFhO1lBQzNCLE9BQU8sS0FBQyxNQUFNO2lCQUNDLGVBQUEsS0FBTTs7dUJBQW5CLEtBQUMsT0FBTzs7Z0JBQ1AsUUFBTyxrQkFBaUIsZUFBQSxLQUFNLDhCQUFVLEtBQUMsTUFBTTs7Z0JBQzlDLEtBQUMsTUFBTTt1QkFDTDs7aUJBQ0gsZUFBQSxLQUFNOztnQkFDTCxLQUFDLE9BQU8sS0FBSzt1QkFDWDs7OytDQUVKLElBQUk7OztxQkFFZCx5QkFBWTs7UUFFUixLQUFLLEtBQUssYUFBYTtlQUN2Qjs7O3FCQUVKLHFCQUFROzs7O1FBRUosT0FBTyxLQUFDLE1BQU07WUFDWCxLQUFLLEtBQUssU0FBUTs7WUFDakIsS0FBSyxLQUFLLFlBQVksS0FBSyxLQUFLLEVBQUU7bUJBQ2hDOztRQUVOLE1BQU07YUFDRixLQUFNLFFBQUksS0FBQyxNQUFNOzt3QkFDUCxLQUFDLE1BQU0sSUFBRSxJQUFJLEtBQUMsTUFBTSxJQUFFOzs7Z0JBQTVCO3FCQUNHLFlBQUEsRUFBRyxxQkFBTyxLQUFLLFFBQVEsRUFBRSxlQUFGLEVBQUUsS0FBTSxvQkFBTSxLQUFLLEtBQUssT0FBTyxFQUFFLEtBQUs7O29CQUM1RCxNQUFNLEVBQUUsS0FBSztvQkFDYjs7O2lCQUNDOztnQkFBVDs7O1FBRUosS0FBSyxLQUFLLFlBQVksS0FBSyxPQUFNLGNBQUEsTUFBTSxJQUFHO2VBQzFDOzs7cUJBRUoscUJBQVE7Ozs7YUFFSyxFQUFFOzs7O1FBQ1gsSUFBSSxLQUFDLE1BQU0sb0JBQVc7O21CQUFTLEtBQUssUUFBTyxPQUFVLEtBQUs7O1lBQ3JELElBQUk7Ozs7UUFFVCxFQUFFLEtBQUssWUFBZSxFQUFFLEtBQUs7UUFDN0IsRUFBRSxPQUFPLE1BQU0sT0FBTztRQUV0QixRQUFRO2dCQUNTLEtBQUMsTUFBTSxJQUFFLElBQUUsaUJBQVgsS0FBQyxNQUFNLElBQUUsSUFBRSxPQUFRLHFCQUFPOztZQUEzQyxTQUFTOztRQUNULE9BQU8sS0FBQyxVQUFVO1FBQ2xCLE9BQU8sS0FBQyxNQUFNO1FBQ2QsS0FBQyxNQUFNLE9BQU8sSUFBRSxFQUFFLFNBQU07UUFDeEIsS0FBQyxXQUFXLElBQUUsRUFBRSxNQUFNO1lBQ2dCLEVBQUUsS0FBSzs7WUFBN0MsS0FBQyxXQUFXLEVBQUUsSUFBRSxJQUFFLEtBQUssT0FBTzs7ZUFDOUIsS0FBSyxLQUFLOzs7cUJBRWQseUJBQVksTUFBSyxNQUFLOzs7O1FBRWxCLE1BQVMsS0FBQyxNQUFNLGVBQWU7UUFDL0IsU0FBUyxLQUFDLE1BQU0sZUFBZTtZQUNFLFNBQVMsT0FBTyxLQUFDLE1BQU07O1lBQXhELE9BQVMsU0FBUyxLQUFDLE1BQU07O1lBQ1QsTUFBTTs7WUFBdEIsT0FBUzs7ZUFDVCxLQUFDLFVBQVU7OztxQkFFZix3QkFBVzs7OztRQUVQLGdCQUFZLEVBQUUsS0FBQyxNQUFNLFlBQVk7UUFDakMsS0FBTSxLQUFDLE1BQU0sa0JBQWtCO2VBQy9CLEtBQUMsTUFBTSxTQUFTLEVBQUUsSUFBSSxNQUFJLEtBQUMsTUFBTSxlQUFlOzs7cUJBRXBELHNCQUFTOzs7O1FBRUwsbUJBQVU7O21CQUFXLFVBQUwsTUFBdUIsVUFBVixFQUFFLFVBQWdCLElBQUksTUFBTSxFQUFFOztRQUMzRCxXQUFVLGVBQUEsWUFBVyxPQUFPLFFBQVEsT0FBTyxNQUFNLEtBQUssSUFBSSxNQUFNO1FBQ2hFLEtBQUMsT0FBUSxPQUFPLGVBQUs7O21CQUFNLEtBQUMsUUFBUSxFQUFFLEtBQUs7O2VBQzNDLEtBQUMsS0FBSzs7O0lBRVYsT0FBQyx3QkFBVzs7OztRQUVSLE9BQU8sRUFBRTtjQUVGLElBQUksTUFBTTs7WUFDYixjQUFNLHVCQUF1QjtZQUM3QixPQUFPOztRQUVYLE9BQU0sS0FBSyxFQUFFLEtBQUssS0FBSyxLQUFLLE9BQWdCLFVBQVYsRUFBRSxRQUFjLEVBQUUsT0FBTztZQUNyQixVQUFaLEVBQUU7O1lBQTVCLElBQUksU0FBVSxFQUFFOztZQUNNLE1BQU0sUUFBUSxFQUFFLE9BQVEsRUFBRSxHQUFHLFdBQVUsS0FBTSxFQUFFLEdBQUcsZ0JBQU87O3VCQUFXLFVBQUw7OztZQUFyRixJQUFJLEtBQVUsRUFBRTs7WUFDa0IsVUFBVixFQUFFLHFCQUFzQixFQUFFLFVBQVUsRUFBRSxTQUFROztZQUF0RSxJQUFJLE9BQVUsRUFBRTs7WUFDd0IsVUFBYixFQUFFOztZQUE3QixJQUFJLFVBQVUsRUFBRTs7UUFDaEIsTUFBYyxNQUFNLGFBQWEsRUFBRTtZQUNkOztZQUFyQixJQUFJLE1BQVU7O1lBQ29CLFVBQVYsRUFBRTs7WUFBMUIsSUFBSSxPQUFVLEVBQUU7O2VBQ2hCOzs7SUFFSixPQUFDLDJCQUFjOzs7O2NBRUssVUFBUCxXQUE4QixVQUFaLElBQUksWUFBK0IsVUFBWixJQUFJOzs7O2FBQzdDLE9BQU8sVUFBVSxJQUFJLFlBQWUsT0FBTyxVQUFVLElBQUk7Ozs7UUFDbEUsT0FBTSxLQUFLLElBQUksS0FBSyxPQUFPLElBQUksT0FBTyxPQUFPLElBQUksT0FBTyxLQUFLLElBQUk7WUFDdEIsVUFBVixJQUFJOztZQUFyQyxJQUFJLEtBQVksSUFBSTs7WUFDYSxPQUFPLFVBQVUsSUFBSTs7WUFBdEQsSUFBSSxZQUFZLElBQUk7O1lBQ2EsT0FBTyxVQUFVLElBQUk7O1lBQXRELElBQUksWUFBWSxJQUFJOztlQUNwQjs7O3FCQUVKOztlQUVJLEtBQUMsS0FBSyxjQUFLOzs7O1lBQ1A7d0JBQ1UsT0FBTyxTQUFTLE9BQU8sS0FBSyxPQUFPLFVBQVUsT0FBTyxNQUFNOzs7Z0JBQWhFO3FCQUNtQixFQUFFOztvQkFBckIsTUFBTSxLQUFLLEVBQUU7OzttQkFDakI7Ozs7cUJBRVIscUJBQVE7O2lCQUFNLEVBQUUsUUFBWSxNQUFNLE9BQU8sTUFBTSxLQUFDLFFBQVEsR0FBRyxjQUFLOzttQkFBTSxFQUFFO1dBQU0sS0FBSyxVQUFVLEVBQUU7OztJQUUvRixPQUFDLHFCQUFROztzQkFBSyxFQUFFLE1BQVMsUUFBUSxPQUFPLGFBQXVCLFVBQVYsRUFBRSxxQkFBc0IsRUFBRTs7O0lBRS9FLE9BQUMscUJBQVE7O2dCQUFLLEVBQUUsY0FBYSxFQUFFLEtBQUssV0FBVyxNQUFNLFFBQU87OztxQkFFNUQsd0JBQVc7Ozs7YUFFSyxFQUFFLEtBQUssYUFBZ0IsRUFBRTs7OztRQUVyQyxVQUFTLEVBQUUsY0FBRixFQUFFLElBQUs7WUFDYixFQUFFLEtBQUssWUFBVzs7WUFDakIsRUFBRSxLQUFLLFlBQVcsTUFBTSxPQUFPLEtBQUssTUFBTSxVQUFVLEVBQUUsS0FBSyxFQUFFLFFBQVEsTUFBTSxTQUFTLEtBQUMsUUFBUSxHQUFHLEVBQUU7WUFDbEcsRUFBRSxLQUFLLFVBQVc7O1FBQ3RCLE9BQU8sRUFBRSxLQUFLLFNBQVMsY0FBSzs7bUJBQVEsT0FBTyxRQUFRLElBQUksR0FBRzs7d0JBQ3ZCLGlCQUFVLEVBQUUsS0FBUSxNQUFNOztZQUE3RCxLQUFLLE1BQU0sSUFBSSxFQUFFLEtBQUs7O2VBQ3RCOzs7cUJBRUosMEJBQWE7O2VBQVMsS0FBQyxLQUFLLGVBQU07O21CQUFNLE1BQU0sUUFBUSxFQUFFLFVBQVMsU0FBVSxFQUFFOzs7O3FCQUU3RSwwQkFBYSxPQUFNOzs7OzRCQUVOLEtBQUM7OztZQUFOO2dCQUNZLE1BQU0sUUFBUSxFQUFFLFVBQVMsVUFBYSxFQUFFOztnQkFBcEQ7O1lBQ0EsRUFBRSxLQUFLLFdBQVc7O1FBQ3RCLEtBQUM7ZUFDRCxLQUFLLEtBQUs7OztxQkFFZCx1QkFBVTs7ZUFBSyxLQUFDLFlBQVksTUFBTSxRQUFRLEVBQUUsV0FBVTs7O3FCQUV0RCx3QkFBVyxPQUFNOztRQUViLEtBQUMsWUFBWSxTQUFTO1FBQ3RCLEtBQUM7ZUFDRCxLQUFLLEtBQUs7OztxQkFFZDs7OztRQUVJOzZCQUNTLEtBQUM7OztZQUFOO2dCQUNZLEtBQUMsU0FBUzs7Z0JBQXRCOztZQUNBLEVBQUUsT0FBTyxNQUFNLE9BQU87WUFDdEIsS0FBSyxNQUFLLElBQUk7WUFDZCxPQUFPLEtBQUMsVUFBVTswQkFDVDs7dUJBQ0UsRUFBRSxLQUFLO3VCQUNQLEVBQUUsS0FBSzs7WUFDbEIsT0FBTyxLQUFLLE9BQU87O2VBQ3ZCOzs7cUJBRUosc0JBQVM7Ozs7WUFFRixFQUFFOztZQUNELFFBQVEsU0FBUyxRQUFRLEVBQUU7Z0JBQ2hCLEVBQUUsSUFBSSxTQUFROzt1QkFBdkI7O21CQUNBLE1BQU0sY0FBSzs7dUJBQU0sT0FBTyxVQUFVLEdBQUUsS0FBSyxPQUFPLGFBQWEsRUFBRTs7OzRCQUMvRCxFQUFFLFdBQVUsS0FBSyxFQUFFLEtBQUssSUFBSSxLQUFLLE1BQU07OztJQUVqRCxPQUFDLHVCQUFVLE9BQU07Ozs7UUFFYjtRQUNBLE9BQVEsT0FBTyxJQUFJLDBCQUEwQjtRQUM3QyxPQUFROzRCQUVPO2FBQU47O1lBQUw7WUFDQSxRQUFRLEtBQUssS0FBSyxNQUFNLE1BQU0sY0FBSzs7dUJBQU0sS0FBSyxNQUFNOztnQkFDakQsTUFBTSxTQUFTOztnQkFDZCxRQUFRLE1BQU0sU0FBUztnQkFDdkIsUUFBUSxNQUFNLE1BQU0sRUFBRTs7MEJBQ1I7O2dCQUFsQjs7WUFDQSxRQUFRLE1BQU07Z0JBQ1MsS0FBSzs7Z0JBQTVCLEtBQUssTUFBTSxLQUFLOztZQUVoQixRQUFRLEtBQUssTUFBTTtpQkFFWixLQUFLOztnQkFDUixPQUFPLEtBQUssT0FBTyxNQUFNLGNBQUs7OzRCQUFVLEtBQUs7O2dCQUM3Qzs7WUFFSixVQUFVLE9BQU87WUFDakIsSUFBSSxPQUFPLEtBQUs7WUFDaEIsSUFBSSxTQUFTO1lBQ2IsTUFBSyxLQUFLLFNBQVEsTUFBTSxRQUFRLGlCQUFkLE1BQU0sUUFBUSxPQUFRLGtCQUFLO2lDQUM5QjtpQkFBTjs7Z0JBQUw7Z0JBQ0EsS0FBSyxNQUFLLEtBQUssS0FBSyxJQUFJLE1BQU0saUJBQU0sSUFBSSxLQUFLLCtCQUFVLElBQUksS0FBSyxJQUFJLEdBQUc7OztZQUVwQzs7WUFBM0MsS0FBSyxNQUFNLFVBQVU7O2VBQ3JCOzs7SUFFSixPQUFDLHdCQUFXLE1BQUs7Ozs7UUFFYixRQUFRLEtBQUssZ0JBQWdCO1FBQzdCLFFBQVEsS0FBSyxtQkFBbUIsTUFBTTtRQUN0QyxPQUFRLE1BQU0sWUFBWSxNQUFNLE1BQU0sTUFBTTtRQUM1Qzs0QkFFYzthQUFMOztZQUFMO2dCQUNHLEtBQUssVUFBVSxNQUFNOztnQkFDcEIsS0FBSyxNQUFNLFVBQVUsTUFBTSxTQUFPO2dCQUNsQzs7WUFDSixTQUFTLE1BQU0sS0FBSztZQUNwQixrQkFBUyxPQUFPLDhCQUFVLE9BQU87WUFDakMsUUFBUyxLQUFLLFdBQVcsT0FBTyxLQUFLO1lBQ3JDLFFBQVMsS0FBSyxTQUFRLFNBQVMsV0FBVyxZQUFZLEtBQUssUUFBUSxLQUFLO1lBQ3hFLEtBQUssTUFDRCxLQUFRLEtBQ1IsZ0JBQVEsS0FBSyw2QkFDYixLQUFRLEtBQ1IsS0FBUSxLQUNSLEtBQVEsTUFBTSxLQUFLLEtBQUssTUFDeEIsT0FBUSxPQUFPLE9BQ2YsR0FBUSxNQUFNLFFBQVEsTUFDdEIsS0FBUSxNQUFNLFlBQVk7O2VBQ2xDOzs7cUJBRUosc0JBQVM7Ozs7WUFFQSxLQUFDLFlBQVksS0FBQzs7OztRQUVuQix3Q0FBYztRQUNkLFFBQVEsTUFBTSxXQUFVLHNCQUFZLE1BQU0sNEJBQVEsTUFBSyxPQUFXLE1BQU0sU0FBUyxNQUFNLE9BQU8sTUFBTSxPQUFPLE1BQU07NEJBRXhHLEtBQUMsTUFBTSxPQUFPLEtBQUMsTUFBTSxpQkFBUTs7bUJBQU0sRUFBRTs7OztZQUExQztnQkFDWSxNQUFNLFNBQVEsWUFBZ0I7O2dCQUExQzs7WUFDQSxNQUFNLEVBQUUsUUFBUTtpQkFDSCxjQUFBLElBQUs7O2dCQUFsQixNQUFNOzs7ZUFFVjs7O1dBN2hCUDs7O2VBK2hCTSJ9
