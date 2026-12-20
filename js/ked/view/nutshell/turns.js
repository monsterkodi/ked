var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}}

var turns

import kxk from "../../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post
let kstr = kxk.kstr
let slash = kxk.slash

import editor from "../../edit/editor.js"

import belt from "../../edit/tool/belt.js"

import gamma from "../../edit/mode/gamma.js"

import theme from "../../theme/theme.js"
import color from "../../theme/color.js"
import icons from "../../theme/icons.js"

import syntax from "../../util/syntax.js"
import config from "../../util/config.js"

import sessions from "../../coco/sessions.js"
import kedmcp from "../../coco/kedmcp.js"

import differfile from "../menu/differfile.js"

import msg from "../base/msg.js"

import spinner from "./spinner.js"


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
        var _26_40_

        return ((_26_40_=turns.GROUP[type]) != null ? _26_40_ : type)
    }

    function turns (screen, name)
    {
        this.screen = screen
        this.name = name
    
        this["onMouse"] = this["onMouse"].bind(this)
        this["partsOf"] = this["partsOf"].bind(this)
        this["msgRows"] = this["msgRows"].bind(this)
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
        this["jumpToBlock"] = this["jumpToBlock"].bind(this)
        this["isBlockRow"] = this["isBlockRow"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["onFileAction"] = this["onFileAction"].bind(this)
        this["drawFile"] = this["drawFile"].bind(this)
        this["fileView"] = this["fileView"].bind(this)
        this["postDraw"] = this["postDraw"].bind(this)
        this["spinMsg"] = this["spinMsg"].bind(this)
        this["runOf"] = this["runOf"].bind(this)
        this["stopRunning"] = this["stopRunning"].bind(this)
        this["endDone"] = this["endDone"].bind(this)
        this["setRunning"] = this["setRunning"].bind(this)
        this["spliceRows"] = this["spliceRows"].bind(this)
        this["loadRows"] = this["loadRows"].bind(this)
        this["drawWrapGutter"] = this["drawWrapGutter"].bind(this)
        this["extAt"] = this["extAt"].bind(this)
        this["dissAt"] = this["dissAt"].bind(this)
        this["keepView"] = this["keepView"].bind(this)
        this["atBottom"] = this["atBottom"].bind(this)
        this["scrollToRow"] = this["scrollToRow"].bind(this)
        this["scrollToEnd"] = this["scrollToEnd"].bind(this)
        this["sync"] = this["sync"].bind(this)
        this["keepBottom"] = this["keepBottom"].bind(this)
        this["layout"] = this["layout"].bind(this)
        this["clear"] = this["clear"].bind(this)
        this["dropLive"] = this["dropLive"].bind(this)
        this["onStream"] = this["onStream"].bind(this)
        this["replaceRows"] = this["replaceRows"].bind(this)
        this["onUpdate"] = this["onUpdate"].bind(this)
        this["addRows"] = this["addRows"].bind(this)
        this["takePlace"] = this["takePlace"].bind(this)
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
        this.streamed = new Set
        post.on('nutshell.message',this.onMessage)
        post.on('nutshell.update',this.onUpdate)
        post.on('nutshell.stream',this.onStream)
    }

    turns.prototype["stop"] = function ()
    {
        post.removeListener('nutshell.message',this.onMessage)
        post.removeListener('nutshell.update',this.onUpdate)
        post.removeListener('nutshell.stream',this.onStream)
        this.stopRunning()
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
        if (_k_.isStr((opt != null ? opt.path : undefined)))
        {
            m.path = opt.path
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
        var last, live, local, m, prev, removed, _111_19_, _119_43_, _89_19_

        if (_k_.isStr(text))
        {
            text = kedmcp.unhexPrivate(text)
        }
        if (_k_.isStr((opt != null ? opt.body : undefined)) && opt.type !== 'delta')
        {
            opt = Object.assign({},opt,{body:kedmcp.unhexPrivate(opt.body)})
        }
        if ((opt != null ? (_89_19_=opt.ref) != null ? _89_19_.kind : undefined : undefined) === 'prompt')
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
        if (text === 'done')
        {
            return
        }
        if ((opt != null ? opt.local : undefined))
        {
            last = this.msgs.findLast(function (l)
            {
                return _k_.in(l.type,['ask','task'])
            })
            if ((last != null ? last.local : undefined) && last.text === text)
            {
                return
            }
        }
        if ((opt != null ? opt.type : undefined) === 'answer' && opt.ref)
        {
            live = this.msgs.find(function (l)
            {
                return l.live
            })
            if (live)
            {
                this.streamed.add(live.live)
                return this.takePlace(live,this.makeMsg(text,opt))
            }
        }
        if ((opt != null ? (_111_19_=opt.ref) != null ? _111_19_.kind : undefined : undefined) === 'tool' && (opt.ref.id != null))
        {
            live = this.msgs.find(function (l)
            {
                return l.toolId === opt.ref.id
            })
            if (live)
            {
                return this.takePlace(live,this.makeMsg(text,opt))
            }
        }
        if (((opt != null ? opt.toolId : undefined) != null))
        {
            if (this.msgs.some(function (l)
                {
                    return l.toolId === opt.toolId || (l.ref != null ? l.ref.id : undefined) === opt.toolId || (l.merged != null ? l.merged.includes(opt.toolId) : undefined)
                }))
            {
                return
            }
            prev = this.msgs.slice(-1)[0]
            if (turns.sameFileEdit(prev,opt))
            {
                prev.merged = (((_119_43_=prev.merged) != null ? _119_43_ : [])).concat([opt.toolId])
                return
            }
        }
        m = this.makeMsg(text,opt)
        if ((opt != null ? opt.local : undefined))
        {
            m.local = true
        }
        if (((opt != null ? opt.toolId : undefined) != null))
        {
            m.toolId = opt.toolId
        }
        this.endDone(m)
        m.type === 'delta' ? this.msgs.splice(turns.deltaIndex(this.msgs),0,m) : this.msgs.push(m)
        removed = []
        while (this.msgs.length > turns.MAX)
        {
            removed.push(this.msgs.shift())
        }
        this.addRows(m,removed)
        return post.emit('redraw')
    }

    turns["sameFileEdit"] = function (m, opt)
    {
        return _k_.in((m != null ? m.type : undefined),['edit','write']) && _k_.in((opt != null ? opt.type : undefined),['edit','write']) && _k_.isStr(opt.path) && m.path === opt.path
    }

    turns.prototype["takePlace"] = function (live, m)
    {
        if (live.merged)
        {
            m.merged = live.merged
        }
        this.msgs[this.msgs.indexOf(live)] = m
        this.replaceRows(live,m)
        return post.emit('redraw')
    }

    turns.prototype["addRows"] = function (m, removed)
    {
        var at, atEnd, cx, cy, drop, gone, next, rows

        if (this.cells.cols < 1)
        {
            return
        }
        gone = new Set(removed)
        drop = 0
        while (drop < this.items.length && gone.has(this.items[drop].msg))
        {
            drop += 1
        }
        if (_k_.empty((this.items)) || drop === this.items.length)
        {
            return this.sync(true)
        }
        ;[cx,cy] = this.state.mainCursor()
        atEnd = cy >= this.items.length - 1
        next = new Set(this.msgs.slice(this.msgs.indexOf(m) + 1))
        at = this.items.findIndex(function (item)
        {
            return next.has(item.msg)
        })
        if (at < 0)
        {
            at = this.items.length
        }
        rows = this.msgRows(m)
        return this.keepView((function ()
        {
            var y

            this.items.splice(at,0,...rows)
            this.items.splice(0,drop)
            this.spliceRows([[at,0,rows],[0,drop,[]]])
            if (atEnd || !this.hasFocus())
            {
                y = this.state.s.lines.length - 1
                return this.state.setCursors([[_k_.min(cx,this.state.s.lines[y].length),y]])
            }
        }).bind(this))
    }

    turns.prototype["onUpdate"] = function (update)
    {
        var m

        if (((update != null ? update.running : undefined) != null))
        {
            this.setRunning(update.running,update.on,update.tool)
            return
        }
        if ((update != null ? update.turn : undefined) === 'end')
        {
            this.stopRunning()
            post.emit('redraw')
            return
        }
        if ((update != null ? update.turn : undefined) === 'start')
        {
            this.dropLive()
            return
        }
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
            m.symbol = icons.final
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
        this.replaceRows(m)
        return post.emit('redraw')
    }

    turns.prototype["replaceRows"] = function (old, m = old)
    {
        var count, rows, y

        delete m.item.bodyKey
        y = this.items.findIndex(function (item)
        {
            return item.msg === old
        })
        if (y < 0 || this.cells.cols < 1)
        {
            return
        }
        count = 1
        while ((this.items[y + count] != null ? this.items[y + count].msg : undefined) === old)
        {
            count += 1
        }
        rows = this.msgRows(m)
        return this.keepView((function ()
        {
            this.items.splice(y,count,...rows)
            return this.spliceRows([[y,count,rows]])
        }).bind(this))
    }

    turns.prototype["onStream"] = function (data)
    {
        var m, opt, removed, title

        if (!(_k_.isStr((data != null ? data.key : undefined))) || !(_k_.isStr(data.text)) || this.streamed.has(data.key))
        {
            return
        }
        title = sessions.bubbleTitle(data.text)
        opt = {type:'answer',body:data.text}
        m = this.msgs.find(function (m)
        {
            return m.live === data.key
        })
        if (m)
        {
            m.fill(title,opt)
            this.replaceRows(m)
        }
        else
        {
            m = this.makeMsg(title,opt)
            m.live = data.key
            this.endDone(m)
            this.msgs.push(m)
            removed = []
            while (this.msgs.length > turns.MAX)
            {
                removed.push(this.msgs.shift())
            }
            this.addRows(m,removed)
        }
        return post.emit('redraw')
    }

    turns.prototype["dropLive"] = function ()
    {
        var count, live, m, y

        this.streamed.clear()
        live = this.msgs.filter(function (m)
        {
            return m.live || m.toolId
        })
        if (_k_.empty(live))
        {
            return
        }
        var list = _k_.list(live)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            m = list[_a_]
            this.msgs.splice(this.msgs.indexOf(m),1)
            y = this.items.findIndex(function (item)
            {
                return item.msg === m
            })
            if (y < 0)
            {
                continue
            }
            count = 1
            while ((this.items[y + count] != null ? this.items[y + count].msg : undefined) === m)
            {
                count += 1
            }
            this.items.splice(y,count)
            this.spliceRows([[y,count,[]]])
        }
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
        this.streamed.clear()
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
        return this.scrollToRow(_k_.max(0,this.state.totalRows() - this.cells.rows))
    }

    turns.prototype["scrollToRow"] = function (top)
    {
        var li

        li = this.state.lineAtAbsoluteRow(top)
        return this.state.setView([0,li],top - this.state.rowsBeforeLine(li))
    }

    turns.prototype["atBottom"] = function ()
    {
        return this.state.viewTopRow() >= this.state.totalRows() - this.cells.rows
    }

    turns.prototype["keepView"] = function (f)
    {
        var bottom, item, li, offset, top

        bottom = this.atBottom()
        top = this.state.viewTopRow()
        item = this.items[this.state.s.view[1]]
        offset = this.state.s.scrollOffset
        f()
        if (bottom)
        {
            return this.scrollToEnd()
        }
        li = this.items.indexOf(item)
        if (li >= 0)
        {
            return this.state.setView([0,li],offset)
        }
        else
        {
            return this.scrollToRow(top)
        }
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
        var indent, item, _350_22_, _350_36_

        item = this.items[y]
        if (!item)
        {
            return []
        }
        indent = turns.INDENT
        return item.spanDiss = ((_350_22_=item.spanDiss) != null ? _350_22_ : (((_350_36_=item.diss) != null ? _350_36_ : [])).map(function (d)
        {
            return {start:d.start + indent,length:d.length,clss:d.clss}
        }))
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

    turns.prototype["spliceRows"] = function (splices)
    {
        var at, count, cx, cy, lines, rows, runs, segls, x

        ;[cx,cy] = this.state.mainCursor()
        lines = Array.from(this.state.s.lines)
        var list = _k_.list(splices.slice().sort(function (a, b)
        {
            return b[0] - a[0]
        }))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            at = list[_a_][0]
            count = list[_a_][1]
            rows = list[_a_][2]
            if (count === 0 && _k_.empty(rows))
            {
                continue
            }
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
                cy = _k_.min(cy,at + rows.length - 1)
            }
        }
        cy = _k_.clamp(0,_k_.max(0,lines.length - 1),cy)
        this.state.setSelections([])
        this.state.setSegls(lines)
        this.state.clearHistory()
        x = _k_.min(cx,this.state.s.lines[cy].length)
        this.state.setCursors([[x,cy]])
        return this.state.initView()
    }

    turns.prototype["setRunning"] = function (id, on, tool)
    {
        var _410_17_, _414_34_

        this.running = ((_410_17_=this.running) != null ? _410_17_ : {})
        if ((id != null))
        {
            if (on)
            {
                this.endDone()
                ;(this.running[id] != null ? (_414_34_=this.running[id].spin) != null ? _414_34_.setBusy(false) : undefined : undefined)
                this.running[id] = {tool:tool}
            }
            else if (this.running[id])
            {
                this.running[id].done = true
            }
        }
        return post.emit('redraw')
    }

    turns.prototype["endDone"] = function (m)
    {
        var id, own, run, _422_21_, _422_26_, _422_56_, _423_31_

        own = [((_422_26_=(m != null ? (_422_21_=m.ref) != null ? _422_21_.id : undefined : undefined)) != null ? _422_26_ : (m != null ? m.toolId : undefined))].concat(((_422_56_=(m != null ? m.merged : undefined)) != null ? _422_56_ : []))
        for (id in ((_423_31_=this.running) != null ? _423_31_ : {}))
        {
            run = ((_423_31_=this.running) != null ? _423_31_ : {})[id]
            if (!run.done || _k_.in(id,own))
            {
                continue
            }
            ;(run.spin != null ? run.spin.setBusy(false) : undefined)
            delete this.running[id]
        }
    }

    turns.prototype["stopRunning"] = function ()
    {
        var id, run, _430_31_

        for (id in ((_430_31_=this.running) != null ? _430_31_ : {}))
        {
            run = ((_430_31_=this.running) != null ? _430_31_ : {})[id]
            ;(run.spin != null ? run.spin.setBusy(false) : undefined)
        }
        return this.running = {}
    }

    turns.prototype["runOf"] = function (m)
    {
        var id, _437_29_, _437_57_

        if (!this.running)
        {
            return
        }
        var list = _k_.list([((_437_29_=(m.ref != null ? m.ref.id : undefined)) != null ? _437_29_ : m.toolId)].concat(((_437_57_=m.merged) != null ? _437_57_ : [])).reverse())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            id = list[_a_]
            if (this.running[id])
            {
                return this.running[id]
            }
        }
    }

    turns.prototype["spinMsg"] = function (m, run)
    {
        var colors, cols, fg, name, pal, _444_43_, _448_70_

        if (m.cells.cols < 3)
        {
            return
        }
        if (!run.spin)
        {
            colors = ((_444_43_=theme.message[m.type]) != null ? _444_43_ : theme.message.tool)
            fg = color.values(colors.fg)
            pal = [color.values(colors.symbol),fg,color.darken(fg)]
            name = spinner.toolAnimation(m.text,run.tool,m.type)
            run.spin = new spinner(this.screen,`${this.name}_spin_${((_448_70_=(m.ref != null ? m.ref.id : undefined)) != null ? _448_70_ : m.toolId)}`,{animation:name,colors:pal})
            run.spin.setBusy(true)
        }
        cols = _k_.max(1,_k_.min(kseg.width(m.icon()) + m.gap().length - 1,m.cells.cols - 2))
        run.spin.opt.bg = m.cells.get_bg(1,0)
        run.spin.layout(m.cells.x + 1,m.cells.y,cols,1)
        run.spin.draw()
        return run.spin
    }

    turns.prototype["postDraw"] = function ()
    {
        var cx, cy, dfile, id, item, m, row, run, shown, spin, spins, used, y, _486_31_

        shown = []
        spins = []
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
            if (run = this.runOf(m))
            {
                spin = this.spinMsg(m,run)
                if (spin)
                {
                    spins.push(spin)
                }
            }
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
        for (id in ((_486_31_=this.running) != null ? _486_31_ : {}))
        {
            run = ((_486_31_=this.running) != null ? _486_31_ : {})[id]
            if (run.spin && !(_k_.in(run.spin,spins)))
            {
                run.spin.layout(0,0,0,0)
                run.spin.drawn = []
            }
        }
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
        if (key === 'alt+up')
        {
            return this.jumpToBlock(-1)
        }
        if (key === 'alt+down')
        {
            return this.jumpToBlock(1)
        }
        return turns.__super__.onKey.call(this,key,event)
    }

    turns.prototype["isBlockRow"] = function (y)
    {
        var item

        item = this.items[y]
        if (!item)
        {
            return false
        }
        return !(item.line != null) || (item.drow != null ? item.drow.kind : undefined) === 'file'
    }

    turns.prototype["jumpToBlock"] = function (dir)
    {
        var item, tail, x, y

        y = this.state.mainCursor()[1] + dir
        while ((0 <= y && y < this.items.length) && !this.isBlockRow(y))
        {
            y += dir
        }
        if (!((0 <= y && y < this.items.length)))
        {
            return true
        }
        item = this.items[y]
        x = ((item.drow != null ? item.drow.kind : undefined) === 'file' ? turns.INDENT : 0)
        this.state.moveMainCursor([x,y])
        tail = y + 1
        while (tail < this.items.length && !this.isBlockRow(tail))
        {
            tail += 1
        }
        this.revealRows(y,tail,this.state.viewTopRow())
        return true
    }

    turns.prototype["jumpToWord"] = function (word, ref)
    {
        ref ? post.emit('jumpToWord',word,ref) : post.emit('jumpToWord',word)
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
        this.spliceRows([[y + 1,count,rows]])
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
            return _k_.isObj(m) && _k_.isStr(m.text) && msg.isType(m.type)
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
        if (!msg.isType(type))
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
        return this.msgs.filter(function (m)
        {
            return !m.live && !m.toolId
        }).map(function (m)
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
        var list, m

        list = []
        var list1 = _k_.list(this.msgs)
        for (var _a_ = 0; _a_ < list1.length; _a_++)
        {
            m = list1[_a_]
            list = list.concat(this.msgRows(m))
        }
        return list
    }

    turns.prototype["msgRows"] = function (m)
    {
        var rows

        if (this.isHidden(m))
        {
            return []
        }
        m.mark = turns.markOf(m)
        rows = this.bodyItems(m)
        if (_k_.empty(rows))
        {
            delete m.item.bodyRows
            delete m.item.bodyKey
        }
        return [{msg:m}].concat(rows)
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
        var fg, left, li, lines, more, part, pi, rows, segl, segls, syn, _742_65_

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
                rows.push({line:kseg.str(segl),diss:(((_742_65_=syn.diss[li]) != null ? _742_65_ : [])),ext:part.ext,fg:fg})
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
        var base, diss, drow, drows, fpatch, line, patch, path, rows, y, _759_36_, _764_32_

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
            path = ((_759_36_=fpatch.newPath) != null ? _759_36_ : fpatch.oldPath)
            base = (path.startsWith('/') ? '' : root)
            line = (drow.kind === 'file' ? differfile.textForPath(drow.text) : drow.text)
            rows.push({line:line,diss:((_764_32_=diss[y]) != null ? _764_32_ : []),drow:drow,root:base,path:slash.path(base,path),status:fpatch.status,bg:gamma.rowBgOf(drow),emph:gamma.emphSpansOf(drow)})
        }
        return rows
    }

    turns.prototype["onMouse"] = function (event)
    {
        var m, plain, res, ret, _778_56_

        if (this.hidden() || this.collapsed())
        {
            return
        }
        ret = turns.__super__.onMouse.call(this,event)
        plain = event.button === 'left' && (((_778_56_=event.count) != null ? _778_56_ : 1)) < 2 && !(event.shift || event.alt || event.cmd || event.ctrl)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidHVybnMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvdHVybnMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBUztJQUFLO0lBQUs7SUFBSzs7T0FDZixhQUFaOztPQUNZLFdBQVA7O09BQ08sWUFBTjs7T0FDTSxZQUFaO09BQWtCLFlBQWxCO09BQXdCLFlBQXhCOztPQUNZLGFBQVg7T0FBa0IsYUFBbEI7O09BQ1csZUFBWjtPQUFxQixhQUFyQjs7T0FDWSxpQkFBZjs7T0FDZSxVQUFmOztPQUNlLGNBQUE7OztBQUVyQixTQUFEOztzQkFBTztJQU9ILE9BQUMsUUFBZ0I7SUFDakIsT0FBQyxtQkFBZ0I7SUFDakIsT0FBQyxXQUFnQjtJQUNqQixPQUFDLGFBQWdCO0lBQ2pCLE9BQUMsV0FBZ0IsS0FBSyxNQUFNLEtBQUssT0FBTyxNQUFNO0lBQzlDLE9BQUMsa0JBQWlCLE1BQU0sT0FBTyxTQUFTO0lBRXhDLE9BQUMsc0JBQVM7Ozs7eUJBQVEsTUFBTSxNQUFNLDJCQUFROzs7YUFFdEMsT0FBSSxRQUFROztRQUFUO1FBQVE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs4Q0FFRCxLQUFDLE9BQU8sS0FBQyxNQUFNLE9BQU8sUUFBUSxTQUFTLFFBQVE7UUFFckQsS0FBQyxNQUFNLFdBQVc7UUFDbEIsS0FBQyxNQUFNLGFBQWEsTUFBTTtRQUUxQixLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUMsYUFBWSxJQUFJLEtBQUssT0FBTztRQUM3QixLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUM7UUFDRCxLQUFDLE1BQU0sZ0JBQWdCLEVBQUU7UUFDekIsS0FBQyxNQUFNLE9BQU8sU0FBVyxLQUFDO1FBQzFCLEtBQUMsTUFBTSxPQUFPLFdBQVcsS0FBQztRQUUxQixLQUFDLFNBQWdCLEtBQVEsTUFBTSxTQUFTO1FBQ3hDLEtBQUMsU0FBZ0IsUUFBUSxNQUFNLFNBQVM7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
