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
        this["drawWrapGutter"] = this["drawWrapGutter"].bind(this)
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

    turns.prototype["drawWrapGutter"] = function (row, width, scale)
    {
        var bg, fg

        fg = theme.gutter.fg
        bg = theme.nutshell.bg
        this.cells.fill_rect(0,row,width - 1,row + scale - 1,' ',fg,bg)
        if (width >= 2)
        {
            return this.cells.set(width - 2,row,'⮐',fg,bg)
        }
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
        var fg, left, li, lines, more, part, pi, rows, segl, segls, syn, _516_65_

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
                rows.push({line:kseg.str(segl),diss:(((_516_65_=syn.diss[li]) != null ? _516_65_ : [])),ext:part.ext,fg:fg})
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
        var base, diss, drow, drows, fpatch, line, patch, path, rows, y, _533_36_, _538_32_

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
            path = ((_533_36_=fpatch.newPath) != null ? _533_36_ : fpatch.oldPath)
            base = (path.startsWith('/') ? '' : root)
            line = (drow.kind === 'file' ? differfile.textForPath(drow.text) : drow.text)
            rows.push({line:line,diss:((_538_32_=diss[y]) != null ? _538_32_ : []),drow:drow,root:base,path:slash.path(base,path),status:fpatch.status,bg:gamma.rowBgOf(drow),emph:gamma.emphSpansOf(drow)})
        }
        return rows
    }

    turns.prototype["onMouse"] = function (event)
    {
        var m, plain, res, ret, _552_56_

        if (this.hidden() || this.collapsed())
        {
            return
        }
        ret = turns.__super__.onMouse.call(this,event)
        plain = event.button === 'left' && (((_552_56_=event.count) != null ? _552_56_ : 1)) < 2 && !(event.shift || event.alt || event.cmd || event.ctrl)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidHVybnMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvdHVybnMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTtJQUFLO0lBQUs7SUFBSzs7T0FDZixZQUFUOztPQUNTLGFBQVQ7O09BQ1MsVUFBWjs7T0FDWSxpQkFBWjs7T0FDZSxZQUFOOztPQUNNLFdBQVA7O09BQ0ksYUFBUjtPQUFlLGFBQWY7O09BQ1EsZUFBVDtPQUFrQixhQUFsQjs7O0FBRVQsU0FBRDs7c0JBQU87SUFPSCxPQUFDLFFBQWdCO0lBQ2pCLE9BQUMsbUJBQWdCO0lBQ2pCLE9BQUMsV0FBZ0I7SUFDakIsT0FBQyxhQUFnQjtJQUNqQixPQUFDLFdBQWdCLEtBQUssTUFBTSxLQUFLLE9BQU8sTUFBTTtJQUM5QyxPQUFDLGtCQUFpQixNQUFNLE9BQU8sU0FBUztJQUV4QyxPQUFDLHNCQUFTOzs7O3lCQUFRLE1BQU0sTUFBTSwyQkFBUTs7O2FBRXRDLE9BQUksUUFBUTs7UUFBVDtRQUFROzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs4Q0FFRCxLQUFDLE9BQU8sS0FBQyxNQUFNLE9BQU8sUUFBUSxTQUFTLFFBQVE7UUFFckQsS0FBQyxNQUFNLFdBQVc7UUFDbEIsS0FBQyxNQUFNLGFBQWEsTUFBTTtRQUUxQixLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUMsYUFBWSxJQUFJLEtBQUssT0FBTztRQUM3QixLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUM7UUFDRCxLQUFDLE1BQU0sZ0JBQWdCLEVBQUU7UUFDekIsS0FBQyxNQUFNLE9BQU8sU0FBVyxLQUFDO1FBQzFCLEtBQUMsTUFBTSxPQUFPLFdBQVcsS0FBQztRQUUxQixLQUFDLFNBQWdCLEtBQVEsTUFBTSxTQUFTO1FBQ3hDLEtBQUMsU0FBZ0IsUUFBUSxNQUFNLFNBQVM7UUFDeEMsS0FBQyxPQUFPLFNBQVMsS0FBUSxNQUFNLFNBQVM7UUFFeEMsS0FBSyxHQUFHLG1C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
