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
        var last, live, local, m, prev, removed, _109_19_, _117_43_, _89_19_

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
        if ((opt != null ? (_109_19_=opt.ref) != null ? _109_19_.kind : undefined : undefined) === 'tool' && (opt.ref.id != null))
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
                prev.merged = (((_117_43_=prev.merged) != null ? _117_43_ : [])).concat([opt.toolId])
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
        var indent, item, _348_22_, _348_36_

        item = this.items[y]
        if (!item)
        {
            return []
        }
        indent = turns.INDENT
        return item.spanDiss = ((_348_22_=item.spanDiss) != null ? _348_22_ : (((_348_36_=item.diss) != null ? _348_36_ : [])).map(function (d)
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
        var _408_17_, _412_34_

        this.running = ((_408_17_=this.running) != null ? _408_17_ : {})
        if ((id != null))
        {
            if (on)
            {
                this.endDone()
                ;(this.running[id] != null ? (_412_34_=this.running[id].spin) != null ? _412_34_.setBusy(false) : undefined : undefined)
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
        var id, own, run, _420_21_, _420_26_, _420_56_, _421_31_

        own = [((_420_26_=(m != null ? (_420_21_=m.ref) != null ? _420_21_.id : undefined : undefined)) != null ? _420_26_ : (m != null ? m.toolId : undefined))].concat(((_420_56_=(m != null ? m.merged : undefined)) != null ? _420_56_ : []))
        for (id in ((_421_31_=this.running) != null ? _421_31_ : {}))
        {
            run = ((_421_31_=this.running) != null ? _421_31_ : {})[id]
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
        var id, run, _428_31_

        for (id in ((_428_31_=this.running) != null ? _428_31_ : {}))
        {
            run = ((_428_31_=this.running) != null ? _428_31_ : {})[id]
            ;(run.spin != null ? run.spin.setBusy(false) : undefined)
        }
        return this.running = {}
    }

    turns.prototype["runOf"] = function (m)
    {
        var id, _435_29_, _435_57_

        if (!this.running)
        {
            return
        }
        var list = _k_.list([((_435_29_=(m.ref != null ? m.ref.id : undefined)) != null ? _435_29_ : m.toolId)].concat(((_435_57_=m.merged) != null ? _435_57_ : [])).reverse())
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
        var colors, cols, fg, name, pal, _442_43_, _446_70_

        if (m.cells.cols < 3)
        {
            return
        }
        if (!run.spin)
        {
            colors = ((_442_43_=theme.message[m.type]) != null ? _442_43_ : theme.message.tool)
            fg = color.values(colors.fg)
            pal = [color.values(colors.symbol),fg,color.darken(fg)]
            name = spinner.toolAnimation(m.text,run.tool,m.type)
            run.spin = new spinner(this.screen,`${this.name}_spin_${((_446_70_=(m.ref != null ? m.ref.id : undefined)) != null ? _446_70_ : m.toolId)}`,{animation:name,colors:pal})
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
        var cx, cy, dfile, id, item, m, row, run, shown, spin, spins, used, y, _484_31_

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
        for (id in ((_484_31_=this.running) != null ? _484_31_ : {}))
        {
            run = ((_484_31_=this.running) != null ? _484_31_ : {})[id]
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
        var fg, left, li, lines, more, part, pi, rows, segl, segls, syn, _740_65_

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
                rows.push({line:kseg.str(segl),diss:(((_740_65_=syn.diss[li]) != null ? _740_65_ : [])),ext:part.ext,fg:fg})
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
        var base, diss, drow, drows, fpatch, line, patch, path, rows, y, _757_36_, _762_32_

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
            path = ((_757_36_=fpatch.newPath) != null ? _757_36_ : fpatch.oldPath)
            base = (path.startsWith('/') ? '' : root)
            line = (drow.kind === 'file' ? differfile.textForPath(drow.text) : drow.text)
            rows.push({line:line,diss:((_762_32_=diss[y]) != null ? _762_32_ : []),drow:drow,root:base,path:slash.path(base,path),status:fpatch.status,bg:gamma.rowBgOf(drow),emph:gamma.emphSpansOf(drow)})
        }
        return rows
    }

    turns.prototype["onMouse"] = function (event)
    {
        var m, plain, res, ret, _776_56_

        if (this.hidden() || this.collapsed())
        {
            return
        }
        ret = turns.__super__.onMouse.call(this,event)
        plain = event.button === 'left' && (((_776_56_=event.count) != null ? _776_56_ : 1)) < 2 && !(event.shift || event.alt || event.cmd || event.ctrl)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidHVybnMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvdHVybnMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBUztJQUFLO0lBQUs7SUFBSzs7T0FDZixhQUFaOztPQUNZLFdBQVA7O09BQ08sWUFBTjs7T0FDTSxZQUFaO09BQWtCLFlBQWxCO09BQXdCLFlBQXhCOztPQUNZLGFBQVg7T0FBa0IsYUFBbEI7O09BQ1csZUFBWjtPQUFxQixhQUFyQjs7T0FDWSxpQkFBZjs7T0FDZSxVQUFmOztPQUNlLGNBQUE7OztBQUVyQixTQUFEOztzQkFBTztJQU9ILE9BQUMsUUFBZ0I7SUFDakIsT0FBQyxtQkFBZ0I7SUFDakIsT0FBQyxXQUFnQjtJQUNqQixPQUFDLGFBQWdCO0lBQ2pCLE9BQUMsV0FBZ0IsS0FBSyxNQUFNLEtBQUssT0FBTyxNQUFNO0lBQzlDLE9BQUMsa0JBQWlCLE1BQU0sT0FBTyxTQUFTO0lBRXhDLE9BQUMsc0JBQVM7Ozs7eUJBQVEsTUFBTSxNQUFNLDJCQUFROzs7YUFFdEMsT0FBSSxRQUFROztRQUFUO1FBQVE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs4Q0FFRCxLQUFDLE9BQU8sS0FBQyxNQUFNLE9BQU8sUUFBUSxTQUFTLFFBQVE7UUFFckQsS0FBQyxNQUFNLFdBQVc7UUFDbEIsS0FBQyxNQUFNLGFBQWEsTUFBTTtRQUUxQixLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUMsYUFBWSxJQUFJLEtBQUssT0FBTztRQUM3QixLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUM7UUFDRCxLQUFDLE1BQU0sZ0JBQWdCLEVBQUU7UUFDekIsS0FBQyxNQUFNLE9BQU8sU0FBVyxLQUFDO1FBQzFCLEtBQUMsTUFBTSxPQUFPLFdBQVcsS0FBQztRQUUxQixLQUFDLFNBQWdCLEtBQVEsTUFBTSxTQUFTO1FBQ3hDLEtBQUMsU0FBZ0IsUUFBUSxNQUFNLFNBQVM7UUFDeEMsS0FBQyxPQUFPLFNBQVMsS0FBUSxNQUFNLFNBQVM7UUFFeEMsS0FBQyxlQUFlO1FBRWhCLEtBQUssR0FBRyxtQkFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsa0JBQW1CLEtBQUM7UUFDNUIsS0FBSyxHQUFHLGtCQUFtQixLQUFDOzs7cUJBRWhDOztRQUVJLEtBQUssZUFBZSxtQkFBbUIsS0FBQztRQUN4QyxLQUFLLGVBQWUsa0JBQW1CLEtBQUM7UUFDeEMsS0FBSyxlQUFlLGtCQUFtQixLQUFDO1FBQ3hDLEtBQUM7ZUFDRCxLQUFDOzs7cUJBRUwsc0JBQVMsTUFBSzs7OztRQUVWLFFBQVEsSUFBSSxLQUFDLFVBQVUsS0FBQztRQUN4QixFQUFFLEtBQUssS0FBSztRQUNaLEVBQUUsUUFBb0IsV0FBYixjQUFBLElBQUsscUJBQWMsSUFBSSxPQUFPLEtBQUs7UUFDNUMsTUFBUyxNQUFNLGNBQWEsY0FBQSxJQUFLO1lBQ2pCOztZQUFoQixFQUFFLE1BQU87O1lBQ3lCLFdBQWIsY0FBQSxJQUFLOztZQUExQixFQUFFLE9BQU8sSUFBSTs7WUFDcUIsV0FBYixjQUFBLElBQUs7O1lBQTFCLEVBQUUsT0FBTyxJQUFJOztRQUNiLEVBQUUsUUFBTyxVQUFVLEtBQUMsVUFBVSxNQUFNLFFBQVEsRUFBRSxXQUFVO1FBQ3hELEVBQUUsU0FBUyxNQUFNO1FBQ2pCLEVBQUUsYUFBYTtRQUNmLEVBQUUsU0FBUyxRQUFRLE1BQU0sU0FBUztRQUNsQyxFQUFFLEdBQUcsb0JBQVU7O21CQUFXLEtBQUMsWUFBWSxFQUFFOztlQUN6Qzs7O3FCQUVKLDBCQUFhLEdBQUU7O1lBRUUsV0FBVTs7bUJBQXZCLEtBQUMsT0FBTzs7OztxQkFFWix3QkFBVyxNQUFLOzs7O1lBRStCLFVBQVI7O1lBQW5DLE9BQU8sT0FBTyxhQUFhOztZQUNYLFdBQWIsY0FBQSxJQUFLLHNCQUFnQixJQUFJLFNBQVE7O1lBQ2hDLE1BQU0sT0FBTyxVQUFVLEtBQUksS0FBSyxPQUFPLGFBQWEsSUFBSTs7YUFFekQsdUJBQUEsSUFBSyx1QkFBSyxrQ0FBUTs7WUFDakIsUUFBUSxLQUFDLEtBQUssbUJBQVU7O3VCQUFNLEVBQUUsU0FBVSxFQUFFLFNBQVE7O2dCQUNqRDs7Z0JBQ0MsTUFBTSxNQUFRLE1BQU0sYUFBYSxJQUFJO2dCQUNyQyxNQUFNLFFBQVE7b0JBQ3dCLFVBQVosSUFBSTs7b0JBQTlCLE1BQU0sT0FBUSxJQUFJOztnQkFDbEIsS0FBQyxLQUFLO2dCQUNOLEtBQUssS0FBSzs7OzthQUdmLGNBQUEsSUFBSzs7WUFDSixPQUFPLEtBQUMsS0FBSyxtQkFBVTs7OEJBQU0sRUFBRSxNQUFTLE1BQU07O2lCQUN4QyxlQUFBLEtBQU0sc0JBQVUsS0FBSyxTQUFROzs7OzthQUVwQyxjQUFBLElBQUssc0JBQVEsWUFBYSxJQUFJOztZQUM3QixPQUFPLEtBQUMsS0FBSyxlQUFNOzt1QkFBTSxFQUFFOztnQkFDeEI7O2dCQUNDLEtBQUMsU0FBUyxJQUFJLEtBQUs7dUJBQ2pCLEtBQUMsVUFBVSxLQUFLLEtBQUMsUUFBUSxLQUFLOzs7YUFFckMsd0JBQUEsSUFBSyx3QkFBSyxrQ0FBUSxXQUFXLElBQUksSUFBSTs7WUFDcEMsT0FBTyxLQUFDLEtBQUssZUFBTTs7dUJBQU0sRUFBRSxXQUFVLElBQUksSUFBSTs7Z0JBQ0w7O3VCQUF0QyxLQUFDLFVBQVUsS0FBSyxLQUFDLFFBQVEsS0FBSzs7O2NBRWpDLGNBQUEsSUFBSzs7Z0JBQ0UsS0FBQyxLQUFLLGVBQU07OzJCQUFNLEVBQUUsV0FBVSxJQUFJLFdBQVUsRUFBRSxjQUFGLEVBQUUsSUFBSyxvQkFBTSxJQUFJLFdBQVUsRUFBRSxpQkFBRixFQUFFLE9BQVEsU0FBUyxJQUFJOzs7OztZQUNwRyxPQUFPLEtBQUM7Z0JBQ0wsTUFBTSxhQUFhLEtBQUs7O2dCQUN2QixLQUFLLHFCQUFVLEtBQUssa0NBQWEsUUFBUSxJQUFJOzs7O1FBR3JELElBQUksS0FBQyxRQUFRLEtBQUs7YUFDQyxjQUFBLElBQUs7O1lBQXhCLEVBQUUsUUFBUzs7Y0FDYyxjQUFBLElBQUs7O1lBQTlCLEVBQUUsU0FBUyxJQUFJOztRQUNmLEtBQUMsUUFBUTtRQUNOLEVBQUUsU0FBUSxVQUFVLEtBQUMsS0FBSyxPQUFPLE1BQU0sV0FBVyxLQUFDLE1BQU0sRUFBRSxLQUFPLEtBQUMsS0FBSyxLQUFLO1FBQ2hGO2VBQ2lDLEtBQUMsS0FBSyxTQUFTLE1BQU07O1lBQXRELFFBQVEsS0FBSyxLQUFDLEtBQUs7O1FBQ25CLEtBQUMsUUFBUSxFQUFFO2VBQ1gsS0FBSyxLQUFLOzs7SUFFZCxPQUFDLDJCQUFjLEdBQUU7O3VCQUFPLFlBQUEsRUFBRyxtQkFBUyxPQUFPLHFCQUFhLGNBQUEsSUFBSyxtQkFBUyxPQUFPLGFBQXlCLFVBQVosSUFBSSxTQUFnQixFQUFFLFNBQVEsSUFBSTs7O3FCQUU1SCx3QkFBVyxNQUFLOztZQUVjLEtBQUs7O1lBQS9CLEVBQUUsU0FBUyxLQUFLOztRQUNoQixLQUFDLEtBQUssS0FBQyxLQUFLLFFBQVEsU0FBUztRQUM3QixLQUFDLFlBQVksS0FBSztlQUNsQixLQUFLLEtBQUs7OztxQkFFZCxzQkFBUyxHQUFFOzs7O1lBRUQsS0FBQyxNQUFNLE9BQU87Ozs7UUFDcEIsV0FBVyxJQUFJO1FBQ2YsT0FBTztlQUNTLE9BQU8sS0FBQyxNQUFNLFVBQVcsS0FBSyxJQUFJLEtBQUMsTUFBTSxNQUFNOztZQUEvRCxRQUFROzt1QkFDYyxLQUFDLFdBQVUsU0FBUSxLQUFDLE1BQU07O21CQUE5QyxLQUFDLEtBQUs7O1VBRVAsR0FBRyxNQUFNLEtBQUMsTUFBTTtRQUNqQixRQUFVLE1BQU0sS0FBQyxNQUFNLFNBQU87UUFFOUIsV0FBVyxJQUFJLEtBQUMsS0FBSyxNQUFNLEtBQUMsS0FBSyxRQUFRLEtBQUc7UUFDNUMsS0FBTyxLQUFDLE1BQU0sb0JBQVc7O21CQUFTLEtBQUssSUFBSSxLQUFLOztZQUN4QixLQUFLOztZQUE3QixLQUFPLEtBQUMsTUFBTTs7UUFDZCxPQUFPLEtBQUMsUUFBUTtlQUVoQixLQUFDOzs7O1lBQ0csS0FBQyxNQUFNLE9BQU8sR0FBRyxLQUFFO1lBQ25CLEtBQUMsTUFBTSxPQUFPLEVBQUU7WUFDaEIsS0FBQyxhQUFhLEdBQUcsRUFBRSxPQUFPLEVBQUU7Z0JBRXpCLFVBQWEsS0FBQzs7Z0JBQ2IsSUFBSSxLQUFDLE1BQU0sRUFBRSxNQUFNLFNBQU87dUJBQzFCLEtBQUMsTUFBTSxxQkFBaUIsR0FBRyxLQUFDLE1BQU0sRUFBRSxNQUFNLEdBQUcsUUFBUTs7Ozs7cUJBRWpFLHVCQUFVOzs7O2NBRUgsaUJBQUEsT0FBUTs7WUFDUCxLQUFDLFdBQVcsT0FBTyxRQUFRLE9BQU8sR0FBRyxPQUFPOzs7YUFFN0MsaUJBQUEsT0FBUSxzQkFBUTs7WUFDZixLQUFDO1lBQ0QsS0FBSyxLQUFLOzs7YUFFWCxpQkFBQSxPQUFRLHNCQUFROztZQUNmLEtBQUM7OzthQUdGLGlCQUFBLE9BQVE7O1lBQ1AsSUFBSSxLQUFDLEtBQUssZUFBTTs7d0JBQU0sRUFBRSxjQUFGLEVBQUUsSUFBSyxzQkFBUSxPQUFPLFFBQVMsRUFBRSxJQUFJLFdBQVUsT0FBTzs7aUJBQ2xFOzs7O1lBQ1YsRUFBRSxTQUFTLE1BQU07WUFDakIsS0FBSyxLQUFLOzs7UUFHZCxJQUFJLEtBQUMsS0FBSyxlQUFNOztxQkFBTSxFQUFFLGNBQUYsRUFBRSxJQUFLLDRCQUFRLEVBQUUsSUFBSSxRQUFNLGlCQUFBLE9BQVE7O2FBQy9DOzs7O1lBRVAsT0FBTyxVQUFVLE9BQU87O1lBQ3ZCLEVBQUUsSUFBSSxZQUFZLE9BQU87WUFDekIsRUFBRSxJQUFJLFlBQVksT0FBTzs7WUFDWCxVQUFmLE9BQU87O1lBQ04sRUFBRSxPQUFPLE9BQU87Z0JBQ3VCLFVBQWYsT0FBTzs7Z0JBQS9CLEVBQUUsT0FBTyxPQUFPOzs7UUFFcEIsS0FBQyxZQUFZO2VBQ2IsS0FBSyxLQUFLOzs7cUJBRWQsMEJBQWEsS0FBSSxJQUFFOzs7O2VBRVIsRUFBRSxLQUFLO1FBQ2QsSUFBSSxLQUFDLE1BQU0sb0JBQVc7O21CQUFTLEtBQUssUUFBTzs7WUFDckMsSUFBSSxLQUFLLEtBQUMsTUFBTSxPQUFPOzs7O1FBQzdCLFFBQVE7Z0JBQ1MsS0FBQyxNQUFNLElBQUUsaUJBQVQsS0FBQyxNQUFNLElBQUUsT0FBUSxxQkFBTzs7WUFBekMsU0FBUzs7UUFDVCxPQUFPLEtBQUMsUUFBUTtlQUNoQixLQUFDOztZQUNHLEtBQUMsTUFBTSxPQUFPLEVBQUUsU0FBTTttQkFDdEIsS0FBQyxhQUFhLEVBQUUsTUFBTTs7OztxQkFFOUIsdUJBQVU7Ozs7Y0FFa0IsV0FBYixlQUFBLEtBQU0sd0JBQWlDLFVBQWIsS0FBSyxVQUFnQixLQUFDLFNBQVMsSUFBSSxLQUFLOzs7O1FBQzdFLFFBQVEsU0FBUyxZQUFZLEtBQUs7UUFDbEMsT0FBUSxLQUFLLFNBQVMsS0FBSyxLQUFLO1FBQ2hDLElBQUksS0FBQyxLQUFLLGVBQU07O21CQUFNLEVBQUUsU0FBUSxLQUFLOztZQUNsQzs7WUFDQyxFQUFFLEtBQUssTUFBTTtZQUNiLEtBQUMsWUFBWTs7OztZQUViLElBQUksS0FBQyxRQUFRLE1BQU07WUFDbkIsRUFBRSxPQUFPLEtBQUs7WUFDZCxLQUFDLFFBQVE7WUFDVCxLQUFDLEtBQUssS0FBSztZQUNYO21CQUNpQyxLQUFDLEtBQUssU0FBUyxNQUFNOztnQkFBdEQsUUFBUSxLQUFLLEtBQUMsS0FBSzs7WUFDbkIsS0FBQyxRQUFRLEVBQUU7O2VBQ2YsS0FBSyxLQUFLOzs7cUJBRWQ7Ozs7UUFFSSxLQUFDLFNBQVM7UUFDVixPQUFPLEtBQUMsS0FBSyxpQkFBUTs7bUJBQU0sRUFBRSxRQUFRLEVBQUU7O3NCQUMzQjs7Ozs0QkFDSDs7O1lBQUw7WUFDQSxLQUFDLEtBQUssT0FBTyxLQUFDLEtBQUssUUFBUSxHQUFHO1lBQzlCLElBQUksS0FBQyxNQUFNLG9CQUFXOzt1QkFBUyxLQUFLLFFBQU87O2dCQUMvQixJQUFJOztnQkFBaEI7O1lBQ0EsUUFBUTtvQkFDUyxLQUFDLE1BQU0sSUFBRSxpQkFBVCxLQUFDLE1BQU0sSUFBRSxPQUFRLHFCQUFPOztnQkFBekMsU0FBUzs7WUFDVCxLQUFDLE1BQU0sT0FBTyxFQUFFO1lBQ2hCLEtBQUMsYUFBYSxFQUFFOztlQUNwQixLQUFLLEtBQUs7OztJQUVkLE9BQUMseUJBQVk7Ozs7UUFFVCxJQUFJLEtBQUs7ZUFDSCxJQUFJOztZQUNOLEtBQUs7dUJBQ1ksS0FBSyxHQUFHLE1BQVMsTUFBTTs7dUJBQXRDLEtBQUs7O3VCQUNBLEtBQUssR0FBRyxNQUFTLFNBQVM7O3VCQUEvQjs7O2VBQ04sS0FBSzs7O3FCQUVUOztRQUVJLEtBQUM7UUFDRCxLQUFDLFNBQVM7ZUFDVixLQUFDOzs7cUJBRUwscUJBQVEsR0FBRSxHQUFFLEdBQUU7Ozs7UUFFVixNQUFTLEtBQUMsTUFBTTtRQUNoQixTQUFTLEtBQUMsTUFBTSxlQUFlO3lDQUN6QixFQUFFLEVBQUUsRUFBRTtRQUNaLE9BQU8sS0FBQyxNQUFNO1lBQ1gsU0FBUSxLQUFDOztZQUNSLEtBQUMsYUFBYTtZQUNkLEtBQUM7O1lBQ2lCLE1BQU0sS0FBTSxLQUFDLE1BQU0sT0FBTyxLQUFNLEtBQUMsTUFBTSxTQUFROzttQkFBckUsS0FBQyxXQUFXOzs7O3FCQUVoQix5QkFBWTs7ZUFBVSxLQUFDLFVBQVUsU0FBTyxLQUFDLE1BQU07OztxQkFFL0MsbUJBQU07Ozs7WUFFSSxLQUFDLE1BQU0sT0FBTzs7OztVQUVuQixHQUFHLE1BQU0sS0FBQyxNQUFNO1FBQ2pCLFFBQVUsTUFBTSxLQUFDLE1BQU0sU0FBTztRQUM5QixNQUFVLEtBQUMsTUFBTTtRQUNqQixRQUFVO2VBQ1EsS0FBRyxRQUFRLE1BQU0sS0FBQyxNQUFNLEtBQUcsUUFBTSxhQUFoQixLQUFDLE1BQU0sS0FBRyxRQUFNLEdBQUksc0JBQU8sY0FBQSxJQUFLLHFCQUFROztZQUEzRSxTQUFVOztRQUVWLEtBQUMsUUFBUSxLQUFDO1FBQ1YsS0FBQztRQUVELFlBQVEsRUFBRSxLQUFDLE1BQU0sU0FBTztZQUNyQixTQUFhLFdBQVksVUFBYSxLQUFDOztZQUN0QyxNQUFNLEtBQUMsTUFBTSxvQkFBVzs7dUJBQVMsS0FBSyxRQUFPLElBQUk7O2dCQUM5QyxPQUFPOztnQkFDTixPQUFPO3dCQUNTLEtBQUMsTUFBTSxNQUFJLGdCQUFYLEtBQUMsTUFBTSxNQUFJLE1BQU8scUJBQU8sSUFBSTs7b0JBQTdDLFFBQVE7O2dCQUNSLElBQUksY0FBVSxNQUFNLE9BQUs7OztRQUVqQyxZQUFRLEdBQUcsS0FBQyxNQUFNLEVBQUUsTUFBTSxHQUFHO1FBQzdCLEtBQUMsTUFBTSxhQUFhLEVBQUU7UUFDdEIsS0FBQyxNQUFNO1lBQ1c7O21CQUFsQixLQUFDOzs7O3FCQUVMOztlQUFnQixLQUFDLG9CQUFnQixFQUFFLEtBQUMsTUFBTSxjQUFZLEtBQUMsTUFBTTs7O3FCQUU3RCwwQkFBYTs7OztRQUVULEtBQUssS0FBQyxNQUFNLGtCQUFrQjtlQUM5QixLQUFDLE1BQU0sU0FBUyxFQUFFLElBQUksTUFBSSxLQUFDLE1BQU0sZUFBZTs7O3FCQUVwRDs7ZUFBYSxLQUFDLE1BQU0sZ0JBQWdCLEtBQUMsTUFBTSxjQUFZLEtBQUMsTUFBTTs7O3FCQUU5RCx1QkFBVTs7OztRQUVOLFNBQVMsS0FBQztRQUNWLE1BQVMsS0FBQyxNQUFNO1FBQ2hCLE9BQVMsS0FBQyxNQUFNLEtBQUMsTUFBTSxFQUFFLEtBQUs7UUFDOUIsU0FBUyxLQUFDLE1BQU0sRUFBRTtRQUNsQjtZQUNvQjs7bUJBQWxCLEtBQUM7O1FBQ0gsS0FBSyxLQUFDLE1BQU0sUUFBUTtZQUNqQixNQUFNOzttQkFBSSxLQUFDLE1BQU0sU0FBUyxFQUFFLElBQUk7Ozs7bUJBQVMsS0FBQyxZQUFZOzs7O0lBRTdELE9BQUMscUJBQVE7Ozs7Y0FFTyxLQUFLOzttQkFBZjs7UUFDRixPQUFNLEtBQUssZUFBTCxLQUFLLEtBQU07UUFDakIsUUFBTSx3QkFBWSxNQUFNLFNBQU8sS0FBSyxNQUFJLE9BQU8sTUFBTSxJQUFJLE9BQU8sTUFBTTtlQUN0RSxNQUFNLEtBQUs7OztJQUVmLE9BQUMscUJBQVE7Ozs7Y0FFTyxLQUFLOzs7O1FBRWpCLFNBQVMsTUFBTTtZQUMwQixLQUFLOztxQkFBMUMsRUFBRSxFQUFFLEVBQUUsT0FBTyxHQUFHLE1BQU0sT0FBTzs7YUFDbUQsS0FBSzs7cUJBQXJGLEVBQUUsRUFBRSxFQUFFLFNBQU8sS0FBSyxLQUFLLE1BQU0sT0FBTyxHQUFHLE1BQU0sUUFBUSxLQUFLLElBQUksTUFBTTs7YUFDNUQsS0FBSzs7OztRQUVqQjs0QkFDUyxLQUFLOzs7WUFBVjtnQkFDWSxFQUFFLFNBQVE7O2dCQUF0Qjs7aUJBQ3FCLElBQUssRUFBRSxXQUFRLEVBQUUsUUFBTSxFQUFFOztnQkFBOUMsT0FBTyxLQUFLOzs7UUFDaEI7YUFDSSxJQUFLLE9BQUksS0FBSyxLQUFLLE1BQU07O2dCQUNiLE9BQU87O2dCQUFuQjs7Y0FDRyw0QkFBQSxrQkFBVSxrQkFBSSw0QkFBQSxrQkFBVSxtQkFBSyxTQUFPLElBQUksa0JBQVMsS0FBSyxJQUFPLEtBQUssTUFBTSxFQUFFLFNBQU8sRUFBRSxFQUFFLEVBQUUsR0FBRyxLQUFLOztlQUN0Rzs7O3FCQUVKLHFCQUFROzs7O1FBRUosT0FBTyxLQUFDLE1BQU07YUFDRjs7OztRQUNaLFNBQVMsTUFBTTtlQUNmLEtBQUssc0JBQUwsS0FBSywyQ0FBYSxLQUFLLGdDQUFXLGNBQUs7O29CQUFNLE1BQU0sRUFBRSxRQUFNLE9BQU8sT0FBTyxFQUFFLE9BQU8sS0FBSyxFQUFFOzs7O3FCQUU3RixvQkFBTzs7Z0JBQUssS0FBQyxNQUFNLGFBQVAsS0FBQyxNQUFNLEdBQUk7OztxQkFFdkIsb0JBQU87O2dCQUFLLEtBQUMsTUFBTSxhQUFQLEtBQUMsTUFBTSxHQUFJOzs7cUJBRXZCLDZCQUFnQixLQUFJLE9BQU07Ozs7UUFFdEIsS0FBSyxNQUFNLE9BQU87UUFDbEIsS0FBSyxNQUFNLFNBQVM7UUFDcEIsS0FBQyxNQUFNLFVBQVUsRUFBRSxJQUFJLFFBQU0sRUFBRSxNQUFJLFFBQU0sRUFBRSxJQUFJLEdBQUc7WUFDZCxTQUFTOzttQkFBN0MsS0FBQyxNQUFNLElBQUksUUFBTSxFQUFFLElBQUksSUFBSSxHQUFHOzs7O3FCQUVsQyxzQkFBUzs7OztRQUVMLE9BQVEsS0FBQyxNQUFNO2FBQzBDLGVBQUEsS0FBTSxxQkFBTyxTQUFTLEtBQUMsTUFBTSxnQkFBUCxLQUFDLE1BQU0sTUFBTyxPQUFPOztxQkFBaEcsRUFBRSxNQUFNLFNBQU8sTUFBTSxTQUFTLE1BQU0sU0FBUzs7UUFDakQsVUFBVSxFQUFFLE1BQU0sT0FBTyxNQUFNLFNBQVM7Y0FDNUIsZUFBQSxLQUFNOzs7O1FBQ2xCLFNBQVMsTUFBTTtlQUNmLE1BQU0sT0FBTyxLQUFLLEtBQUssY0FBSzs7b0JBQU8sRUFBRSxLQUFHLE9BQU8sRUFBRSxLQUFHLE9BQU8sRUFBRTs7OztxQkFFakU7Ozs7UUFFSSxRQUFTLEtBQUMsTUFBTSxjQUFLOzttQkFBUyxNQUFNLE9BQU87O1FBQzNDLFNBQVMsS0FBQyxNQUFNLGNBQUs7O21CQUFTLE1BQU0sT0FBTzs7c0JBQ3BCOztZQUF2QixTQUFVOztRQUNWLEtBQUMsTUFBTSxPQUFPLFVBQVU7UUFDeEIsS0FBQyxNQUFNLFNBQVMsS0FBSyxNQUFNO2VBQzNCLEtBQUMsTUFBTTs7O3FCQUVYLHlCQUFZOzs7O1VBRVAsR0FBRyxNQUFNLEtBQUMsTUFBTTtRQUVqQixRQUFRLE1BQU0sS0FBSyxLQUFDLE1BQU0sRUFBRTs0QkFFTCxRQUFRLFFBQVEsZUFBTSxHQUFFOzttQkFBTSxFQUFFLEtBQUcsRUFBRTs7OztZQUF2RDtZQUFHO1lBQU07Z0JBQ0UsVUFBUyxlQUFZOztnQkFBakM7O1lBQ0EscUJBQWMsU0FBUSxLQUFLLE1BQU0sS0FBSyxjQUFLOzt1QkFBUyxNQUFNLE9BQU87O1lBQ2pFLE9BQVEsS0FBSyxjQUFLOzt1QkFBUyxNQUFNLE9BQU87O1lBQ3hDLE1BQU0sT0FBTyxHQUFHLFNBQU07WUFDdEIsS0FBQyxNQUFNLE9BQU8sT0FBTyxPQUFPLEdBQUcsU0FBTTtnQkFFbEMsTUFBTSxLQUFHOztnQkFDUixNQUFNLEtBQUssU0FBUzs7cUJBQ2hCLE1BQU07O2dCQUNWLGFBQVMsR0FBRyxLQUFHLEtBQUssU0FBTzs7O1FBRW5DLGVBQVcsVUFBTSxFQUFFLE1BQU0sU0FBTyxHQUFHO1FBRW5DLEtBQUMsTUFBTTtRQUNQLEtBQUMsTUFBTSxTQUFTO1FBQ2hCLEtBQUMsTUFBTTtRQUNQLFlBQVEsR0FBRyxLQUFDLE1BQU0sRUFBRSxNQUFNLElBQUk7UUFDOUIsS0FBQyxNQUFNLGFBQWEsRUFBRTtlQUN0QixLQUFDLE1BQU07OztxQkFFWCx5QkFBWSxJQUFHLElBQUc7Ozs7UUFFZCxLQUFDLHFCQUFELEtBQUM7YUFDRTs7Z0JBQ0k7O2dCQUNDLEtBQUM7a0JBQ0QsS0FBQyxRQUFRLHdCQUFULEtBQUMsUUFBUSxJQUFLLHlCQUFNLFFBQVE7Z0JBQzVCLEtBQUMsUUFBUSxPQUFNLEtBQUs7O3FCQUNoQixLQUFDLFFBQVE7O2dCQUNiLEtBQUMsUUFBUSxJQUFJLE9BQU87OztlQUM1QixLQUFLLEtBQUs7OztxQkFFZCxzQkFBUzs7OztRQUVMLG1CQUFPLHNCQUFBLEVBQUcsd0JBQUssbURBQUssWUFBQSxFQUFHLHNCQUFRLG1CQUFPLFlBQUEsRUFBRzthQUNyQyxpQkFBVSxLQUFDOztZQUFSLGlCQUFPLEtBQUM7aUJBQ0ssSUFBSSxlQUFRLEdBQU07O2dCQUFsQzs7Y0FDQSxJQUFJLGVBQUosSUFBSSxLQUFNLFFBQVE7bUJBQ1gsS0FBQyxRQUFROzs7O3FCQUV4Qjs7OzthQUVRLGlCQUFVLEtBQUM7O1lBQVIsaUJBQU8sS0FBQztjQUNYLElBQUksZUFBSixJQUFJLEtBQU0sUUFBUTs7ZUFDdEIsS0FBQzs7O3FCQUVMLG9CQUFPOzs7O2FBRU8sS0FBQzs7Ozt5Q0FDQSxFQUFFLGNBQUYsRUFBRSxJQUFLLHNDQUFLLEVBQUUsU0FBUSxrQkFBTyxFQUFFLGtDQUFhOzs7WUFBbkQ7Z0JBQ2tCLEtBQUMsUUFBUTs7dUJBQXpCLEtBQUMsUUFBUTs7Ozs7cUJBRW5CLHNCQUFTLEdBQUU7Ozs7WUFFRCxFQUFFLE1BQU0sT0FBTzs7OzthQUNkLElBQUk7O1lBQ1Asb0JBQVMsTUFBTSxRQUFRLEVBQUUsNEJBQVEsTUFBTSxRQUFRO1lBQy9DLEtBQVMsTUFBTSxPQUFPLE9BQU87WUFDN0IsT0FBVSxNQUFNLE9BQU8sT0FBTyxRQUFRLEdBQUcsTUFBTSxPQUFPO1lBQ3RELE9BQVMsUUFBUSxjQUFjLEVBQUUsS0FBSyxJQUFJLEtBQUssRUFBRTtZQUNqRCxJQUFJLFdBQVcsUUFBUSxLQUFDLFVBQVUsS0FBQyx5QkFBYSxFQUFFLGNBQUYsRUFBRSxJQUFLLHNDQUFLLEVBQUUsV0FBVSxVQUFVLEtBQUssT0FBTztZQUM5RixJQUFJLEtBQUssUUFBUTs7UUFDckIsZUFBVyxVQUFNLEtBQUssTUFBTSxFQUFFLFVBQVEsRUFBRSxNQUFNLFNBQU8sRUFBRSxFQUFFLE1BQU0sT0FBSztRQUNwRSxJQUFJLEtBQUssSUFBSSxLQUFLLEVBQUUsTUFBTSxPQUFPLEVBQUU7UUFDbkMsSUFBSSxLQUFLLE9BQU8sRUFBRSxNQUFNLElBQUUsRUFBRSxFQUFFLE1BQU0sRUFBRSxLQUFLO1FBQzNDLElBQUksS0FBSztlQUNULElBQUk7OztxQkFFUjs7OztRQUVJO1FBQ0E7UUFDQSxPQUFRO1VBQ1AsR0FBRyxNQUFNLEtBQUMsTUFBTTthQUViLElBQUssS0FBQyxNQUFNLEVBQUUsS0FBSyxRQUFLLEtBQUMsTUFBTTs7WUFDL0IsTUFBTSxLQUFDLE1BQU0sVUFBVTtnQkFDZCxPQUFPLEtBQUMsTUFBTTs7Z0JBQXZCOztnQkFDWSxNQUFNOztnQkFBbEI7O1lBQ0EsT0FBTyxLQUFDLE1BQU07aUJBQ1gsS0FBSyxlQUFMLEtBQUssS0FBTSxzQkFBUTs7Z0JBQ2xCLEtBQUMsU0FBUyxLQUFDLFNBQVMsTUFBTSxLQUFLLE1BQUssS0FBQyxjQUFlLE9BQU0sS0FBSyxLQUFLO2dCQUNwRSxRQUFROztpQkFDQSxLQUFLOztnQkFBakI7O1lBQ0EsSUFBSSxLQUFLO1lBQ1QsRUFBRSxPQUFPLEtBQUMsTUFBTSxFQUFFLEtBQUMsTUFBTSxJQUFFLFlBQVEsS0FBQyxNQUFNLEtBQUssRUFBRSxRQUFRO1lBQ3pELEVBQUU7Z0JBQ0MsTUFBTSxLQUFDLE1BQU07O2dCQUNaLE9BQU8sS0FBQyxRQUFRLEVBQUU7b0JBQ0M7O29CQUFuQixNQUFNLEtBQUs7OztZQUNmLE1BQU0sS0FBSzs7NEJBRU4sS0FBQzs7O1lBQU47eUJBQ0csRUFBUzs7Z0JBQ1IsRUFBRSxPQUFPLEVBQUUsRUFBRSxFQUFFO2dCQUNmLEVBQUUsUUFBUTs7O1FBQ2xCLEtBQUMsUUFBUTthQUVMLGlCQUFVLEtBQUM7O1lBQVIsaUJBQU8sS0FBQztnQkFDUixJQUFJLGlCQUFTLElBQUksS0FBWTs7Z0JBQzVCLElBQUksS0FBSyxPQUFPLEVBQUUsRUFBRSxFQUFFO2dCQUN0QixJQUFJLEtBQUs7Ozs2QkFFUyxLQUFDLFlBQU07OztZQUFoQjtZQUFqQixNQUFNOzs7O3FCQUVWLHVCQUFVOzs7O2FBRUMsS0FBQyxNQUFNOztZQUNWLFlBQVksV0FBVyxLQUFDLFVBQVUsS0FBQyxhQUFhO1lBQ2hELE1BQU0sR0FBRyxTQUFTLEtBQUM7WUFDbkIsS0FBQyxNQUFNLFNBQVM7O2VBQ3BCLEtBQUMsTUFBTTs7O3FCQUVYLHVCQUFVLE9BQU0sTUFBSyxLQUFJOzs7O1FBRXJCLFNBQVMsTUFBTTtRQUNmLE1BQU0sSUFBSSxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSztRQUN4QyxNQUFNLE9BQU8sS0FBQyxNQUFNLElBQUUsT0FBTyxLQUFDLE1BQU0sSUFBRSxJQUFJLEtBQUMsTUFBTSxPQUFLLE9BQU87UUFDN0QsTUFBTSxlQUFhLHNCQUFVLEVBQUUsS0FBRyxVQUFVO1FBQzVDLE1BQU07ZUFDTixNQUFNOzs7cUJBRVYsMkJBQWMsUUFBTzs7Z0JBRVY7O2lCQUNIO2dCQUNJLEtBQUssS0FBSzt1QkFDVixLQUFLLEtBQUssZ0JBQWdCOztpQkFDOUI7dUJBQ0ksS0FBSyxLQUFLLFlBQVksS0FBSyxFQUFFOzs7Ozs7cUJBRXpDLG9CQUFPLEtBQUk7Ozs7bUJBRUosS0FBUSxTQUFTOztZQUNoQixJQUFPLEtBQUMsTUFBTSxhQUFhO1lBQzNCLE9BQU8sS0FBQyxNQUFNO2lCQUNDLGVBQUEsS0FBTTs7dUJBQW5CLEtBQUMsT0FBTzs7Z0JBQ1AsUUFBTyxrQkFBaUIsZUFBQSxLQUFNLDhCQUFVLEtBQUMsTUFBTTs7Z0JBQzlDLEtBQUMsTUFBTTt1QkFDTDs7aUJBQ0gsZUFBQSxLQUFNOztnQkFDTCxLQUFDLE9BQU8sS0FBSzt1QkFDWDs7O1lBRVcsUUFBTzs7bUJBQTFCLEtBQUMsWUFBWTs7WUFDTSxRQUFPOzttQkFBMUIsS0FBQyxZQUFZOzsrQ0FFVCxJQUFJOzs7cUJBRWQseUJBQVk7Ozs7UUFFUixPQUFPLEtBQUMsTUFBTTthQUNDOzttQkFBYjs7aUJBQ0UsS0FBSyxrQkFBUyxLQUFLLGVBQUwsS0FBSyxLQUFNLHNCQUFROzs7cUJBRXpDLDBCQUFhOzs7O1FBRVQsSUFBSSxLQUFDLE1BQU0sYUFBYSxLQUFLO2dCQUNkLEtBQUssS0FBQSxJQUFJLEtBQUMsTUFBTSxZQUFlLEtBQUMsV0FBVzs7WUFBMUQsS0FBSzs7ZUFDVSxLQUFLLEtBQUEsSUFBSSxLQUFDLE1BQU07O21CQUE3Qjs7UUFFRixPQUFPLEtBQUMsTUFBTTtRQUNkLE1BQU8sS0FBSyxlQUFMLEtBQUssS0FBTSxzQkFBUSxTQUFTLE1BQU0sU0FBUztRQUNsRCxLQUFDLE1BQU0sZ0JBQWdCLEVBQUU7UUFFekIsT0FBTyxJQUFJO2VBQ0ssT0FBTyxLQUFDLE1BQU0sV0FBZSxLQUFDLFdBQVc7O1lBQXpELFFBQVE7O1FBQ1IsS0FBQyxXQUFXLEVBQUUsS0FBSyxLQUFDLE1BQU07ZUFDMUI7OztxQkFFSix5QkFBWSxNQUFLOztRQUVWLE1BQU0sS0FBSyxLQUFLLGFBQWEsS0FBSyxPQUFTLEtBQUssS0FBSyxhQUFhO2VBQ3JFOzs7cUJBRUoscUJBQVE7Ozs7UUFFSixPQUFPLEtBQUMsTUFBTTtZQUNYLEtBQUssS0FBSyxTQUFROztZQUNqQixLQUFLLEtBQUssWUFBWSxLQUFLLEtBQUssRUFBRTttQkFDaEM7O1FBRU4sTUFBTTthQUNGLEtBQU0sUUFBSSxLQUFDLE1BQU07O3dCQUNQLEtBQUMsTUFBTSxJQUFFLElBQUksS0FBQyxNQUFNLElBQUU7OztnQkFBNUI7cUJBQ0csWUFBQSxFQUFHLHFCQUFPLEtBQUssUUFBUSxFQUFFLGVBQUYsRUFBRSxLQUFNLG9CQUFNLEtBQUssS0FBSyxPQUFPLEVBQUUsS0FBSzs7b0JBQzVELE1BQU0sRUFBRSxLQUFLO29CQUNiOzs7aUJBQ0M7O2dCQUFUOzs7UUFFSixLQUFLLEtBQUssWUFBWSxLQUFLLE9BQU0sY0FBQSxNQUFNLElBQUc7ZUFDMUM7OztxQkFFSixxQkFBUTs7OzthQUVNLEVBQUU7Ozs7UUFDWixJQUFJLEtBQUMsTUFBTSxvQkFBVzs7bUJBQVMsS0FBSyxRQUFPLE9BQVUsS0FBSzs7WUFDcEQsSUFBSTs7OztRQUVWLEVBQUUsS0FBSyxZQUFlLEVBQUUsS0FBSztRQUM3QixFQUFFLE9BQU8sTUFBTSxPQUFPO1FBRXRCLFFBQVE7Z0JBQ1MsS0FBQyxNQUFNLElBQUUsSUFBRSxpQkFBWCxLQUFDLE1BQU0sSUFBRSxJQUFFLE9BQVEscUJBQU87O1lBQTNDLFNBQVM7O1FBQ1QsT0FBTyxLQUFDLFVBQVU7UUFDbEIsT0FBTyxLQUFDLE1BQU07UUFDZCxLQUFDLE1BQU0sT0FBTyxJQUFFLEVBQUUsU0FBTTtRQUN4QixLQUFDLGFBQWEsSUFBRSxFQUFFLE1BQU07WUFDYyxFQUFFLEtBQUs7O1lBQTdDLEtBQUMsV0FBVyxFQUFFLElBQUUsSUFBRSxLQUFLLE9BQU87O2VBQzlCLEtBQUssS0FBSzs7O3FCQUVkLHlCQUFZLE1BQUssTUFBSzs7OztRQUVsQixNQUFTLEtBQUMsTUFBTSxlQUFlO1FBQy9CLFNBQVMsS0FBQyxNQUFNLGVBQWU7WUFDRSxTQUFTLE9BQU8sS0FBQyxNQUFNOztZQUF4RCxPQUFTLFNBQVMsS0FBQyxNQUFNOztZQUNULE1BQU07O1lBQXRCLE9BQVM7O2VBQ1QsS0FBQyxVQUFVOzs7cUJBRWYsd0JBQVc7Ozs7UUFFUCxnQkFBWSxFQUFFLEtBQUMsTUFBTSxZQUFZO1FBQ2pDLEtBQU0sS0FBQyxNQUFNLGtCQUFrQjtlQUMvQixLQUFDLE1BQU0sU0FBUyxFQUFFLElBQUksTUFBSSxLQUFDLE1BQU0sZUFBZTs7O3FCQUVwRCxzQkFBUzs7OztRQUVMLG1CQUFVOzttQkFBVyxVQUFMLE1BQXVCLFVBQVYsRUFBRSxTQUFnQixJQUFJLE9BQU8sRUFBRTs7UUFDNUQsV0FBVSxlQUFBLFlBQVcsT0FBTyxRQUFRLE9BQU8sTUFBTSxLQUFLLElBQUksTUFBTTtRQUNoRSxLQUFDLE9BQVEsT0FBTyxlQUFLOzttQkFBTSxLQUFDLFFBQVEsRUFBRSxLQUFLOztlQUMzQyxLQUFDLEtBQUs7OztJQUVWLE9BQUMsd0JBQVc7Ozs7UUFFUixPQUFPLEVBQUU7YUFFRixJQUFJLE9BQU87O1lBQ2QsY0FBTSx1QkFBdUI7WUFDN0IsT0FBTzs7UUFFWCxPQUFNLEtBQUssRUFBRSxLQUFLLEtBQUssS0FBSyxPQUFnQixVQUFWLEVBQUUsUUFBYyxFQUFFLE9BQU87WUFDckIsVUFBWixFQUFFOztZQUE1QixJQUFJLFNBQVUsRUFBRTs7WUFDTSxNQUFNLFFBQVEsRUFBRSxPQUFRLEVBQUUsR0FBRyxXQUFVLEtBQU0sRUFBRSxHQUFHLGdCQUFPOzt1QkFBVyxVQUFMOzs7WUFBckYsSUFBSSxLQUFVLEVBQUU7O1lBQ2tCLFVBQVYsRUFBRSxxQkFBc0IsRUFBRSxVQUFVLEVBQUUsU0FBUTs7WUFBdEUsSUFBSSxPQUFVLEVBQUU7O1lBQ3dCLFVBQWIsRUFBRTs7WUFBN0IsSUFBSSxVQUFVLEVBQUU7O1FBQ2hCLE1BQWMsTUFBTSxhQUFhLEVBQUU7WUFDZDs7WUFBckIsSUFBSSxNQUFVOztZQUNvQixVQUFWLEVBQUU7O1lBQTFCLElBQUksT0FBVSxFQUFFOztlQUNoQjs7O0lBRUosT0FBQywyQkFBYzs7OztjQUVNLFVBQVAsV0FBOEIsVUFBWixJQUFJLFlBQStCLFVBQVosSUFBSTs7OzthQUM3QyxPQUFPLFVBQVUsSUFBSSxZQUFlLE9BQU8sVUFBVSxJQUFJOzs7O1FBQ25FLE9BQU0sS0FBSyxJQUFJLEtBQUssT0FBTyxJQUFJLE9BQU8sT0FBTyxJQUFJLE9BQU8sS0FBSyxJQUFJO1lBQ3RCLFVBQVYsSUFBSTs7WUFBckMsSUFBSSxLQUFZLElBQUk7O1lBQ2EsT0FBTyxVQUFVLElBQUk7O1lBQXRELElBQUksWUFBWSxJQUFJOztZQUNhLE9BQU8sVUFBVSxJQUFJOztZQUF0RCxJQUFJLFlBQVksSUFBSTs7ZUFDcEI7OztxQkFFSjs7ZUFFSSxLQUFDLEtBQUssaUJBQVE7O29CQUFVLEVBQUUsU0FBYSxFQUFFO1dBQVEsY0FBSzs7OztZQUNsRDt3QkFDVSxPQUFPLFNBQVMsT0FBTyxLQUFLLE9BQU8sVUFBVSxPQUFPLE1BQU07OztnQkFBaEU7cUJBQ21CLEVBQUU7O29CQUFyQixNQUFNLEtBQUssRUFBRTs7O21CQUNqQjs7OztxQkFFUixxQkFBUTs7aUJBQU0sRUFBRSxRQUFZLE1BQU0sT0FBTyxNQUFNLEtBQUMsUUFBUSxHQUFHLGNBQUs7O21CQUFNLEVBQUU7V0FBTSxLQUFLLFVBQVUsRUFBRTs7O0lBRS9GLE9BQUMscUJBQVE7O3NCQUFLLEVBQUUsTUFBUyxRQUFRLE9BQU8sYUFBdUIsVUFBVixFQUFFLHFCQUFzQixFQUFFOzs7SUFFL0UsT0FBQyxxQkFBUTs7Z0JBQUssRUFBRSxjQUFhLEVBQUUsS0FBSyxXQUFXLE1BQU0sUUFBTzs7O3FCQUU1RCx3QkFBVzs7OzthQUVLLEVBQUUsS0FBSyxhQUFnQixFQUFFOzs7O1FBRXJDLFVBQVMsRUFBRSxjQUFGLEVBQUUsSUFBSztZQUNiLEVBQUUsS0FBSyxZQUFXOztZQUNqQixFQUFFLEtBQUssWUFBVyxNQUFNLE9BQU8sS0FBSyxNQUFNLFVBQVUsRUFBRSxLQUFLLEVBQUUsUUFBUSxNQUFNLFNBQVMsS0FBQyxRQUFRLEdBQUcsRUFBRTtZQUNsRyxFQUFFLEtBQUssVUFBVzs7UUFDdEIsT0FBTyxFQUFFLEtBQUssU0FBUyxjQUFLOzttQkFBUSxPQUFPLFFBQVEsSUFBSSxHQUFHOzt3QkFDdkIsaUJBQVUsRUFBRSxLQUFRLE1BQU07O1lBQTdELEtBQUssTUFBTSxJQUFJLEVBQUUsS0FBSzs7ZUFDdEI7OztxQkFFSiwwQkFBYTs7ZUFBUyxLQUFDLEtBQUssZUFBTTs7bUJBQU0sTUFBTSxRQUFRLEVBQUUsVUFBUyxTQUFVLEVBQUU7Ozs7cUJBRTdFLDBCQUFhLE9BQU07Ozs7NEJBRU4sS0FBQzs7O1lBQU47Z0JBQ1ksTUFBTSxRQUFRLEVBQUUsVUFBUyxVQUFhLEVBQUU7O2dCQUFwRDs7WUFDQSxFQUFFLEtBQUssV0FBVzs7UUFDdEIsS0FBQztlQUNELEtBQUssS0FBSzs7O3FCQUVkLHVCQUFVOztlQUFLLEtBQUMsWUFBWSxNQUFNLFFBQVEsRUFBRSxXQUFVOzs7cUJBRXRELHdCQUFXLE9BQU07O1FBRWIsS0FBQyxZQUFZLFNBQVM7UUFDdEIsS0FBQztlQUNELEtBQUssS0FBSzs7O3FCQUVkOzs7O1FBRUk7NkJBQ3dDLEtBQUM7OztZQUFOO1lBQW5DLE9BQU8sS0FBSyxPQUFPLEtBQUMsUUFBUTs7ZUFDNUI7OztxQkFFSixzQkFBUzs7OztZQUVHLEtBQUMsU0FBUzs7OztRQUNsQixFQUFFLE9BQU8sTUFBTSxPQUFPO1FBQ3RCLE9BQU8sS0FBQyxVQUFVO3NCQUNUOzttQkFDRSxFQUFFLEtBQUs7bUJBQ1AsRUFBRSxLQUFLOztpQkFDaEIsSUFBSSxJQUFJLE9BQU87OztxQkFFckIsc0JBQVM7Ozs7WUFFRixFQUFFOztZQUNELFFBQVEsU0FBUyxRQUFRLEVBQUU7Z0JBQ2hCLEVBQUUsSUFBSSxTQUFROzt1QkFBdkI7O21CQUNBLE1BQU0sY0FBSzs7dUJBQU0sT0FBTyxVQUFVLEdBQUUsS0FBSyxPQUFPLGFBQWEsRUFBRTs7OzRCQUMvRCxFQUFFLFdBQVUsS0FBSyxFQUFFLEtBQUssSUFBSSxLQUFLLE1BQU07OztJQUVqRCxPQUFDLHVCQUFVLE9BQU07Ozs7UUFFYjtRQUNBLE9BQVEsT0FBTyxJQUFJLDBCQUEwQjtRQUM3QyxPQUFROzRCQUVPO2FBQU47O1lBQUw7WUFDQSxRQUFRLEtBQUssS0FBSyxNQUFNLE1BQU0sY0FBSzs7dUJBQU0sS0FBSyxNQUFNOztnQkFDakQsTUFBTSxTQUFTOztnQkFDZCxRQUFRLE1BQU0sU0FBUztnQkFDdkIsUUFBUSxNQUFNLE1BQU0sRUFBRTs7MEJBQ1I7O2dCQUFsQjs7WUFDQSxRQUFRLE1BQU07Z0JBQ1MsS0FBSzs7Z0JBQTVCLEtBQUssTUFBTSxLQUFLOztZQUVoQixRQUFRLEtBQUssTUFBTTtpQkFFWixLQUFLOztnQkFDUixPQUFPLEtBQUssT0FBTyxNQUFNLGNBQUs7OzRCQUFVLEtBQUs7O2dCQUM3Qzs7WUFFSixVQUFVLE9BQU87WUFDakIsSUFBSSxPQUFPLEtBQUs7WUFDaEIsSUFBSSxTQUFTO1lBQ2IsTUFBSyxLQUFLLFNBQVEsTUFBTSxRQUFRLGlCQUFkLE1BQU0sUUFBUSxPQUFRLGtCQUFLO2lDQUM5QjtpQkFBTjs7Z0JBQUw7Z0JBQ0EsS0FBSyxNQUFLLEtBQUssS0FBSyxJQUFJLE1BQU0saUJBQU0sSUFBSSxLQUFLLCtCQUFVLElBQUksS0FBSyxJQUFJLEdBQUc7OztZQUVwQzs7WUFBM0MsS0FBSyxNQUFNLFVBQVU7O2VBQ3JCOzs7SUFFSixPQUFDLHdCQUFXLE1BQUs7Ozs7UUFFYixRQUFRLEtBQUssZ0JBQWdCO1FBQzdCLFFBQVEsS0FBSyxtQkFBbUIsTUFBTTtRQUN0QyxPQUFRLE1BQU0sWUFBWSxNQUFNLE1BQU0sTUFBTTtRQUM1Qzs0QkFFYzthQUFMOztZQUFMO2dCQUNHLEtBQUssVUFBVSxNQUFNOztnQkFDcEIsS0FBSyxNQUFNLFVBQVUsTUFBTSxTQUFPO2dCQUNsQzs7WUFDSixTQUFTLE1BQU0sS0FBSztZQUNwQixrQkFBUyxPQUFPLDhCQUFVLE9BQU87WUFDakMsUUFBUyxLQUFLLFdBQVcsT0FBTyxLQUFLO1lBQ3JDLFFBQVMsS0FBSyxTQUFRLFNBQVMsV0FBVyxZQUFZLEtBQUssUUFBUSxLQUFLO1lBQ3hFLEtBQUssTUFDRCxLQUFRLEtBQ1IsZ0JBQVEsS0FBSyw2QkFDYixLQUFRLEtBQ1IsS0FBUSxLQUNSLEtBQVEsTUFBTSxLQUFLLEtBQUssTUFDeEIsT0FBUSxPQUFPLE9BQ2YsR0FBUSxNQUFNLFFBQVEsTUFDdEIsS0FBUSxNQUFNLFlBQVk7O2VBQ2xDOzs7cUJBRUosc0JBQVM7Ozs7WUFFQyxLQUFDLFlBQVksS0FBQzs7OztRQUVwQix3Q0FBYztRQUNkLFFBQVEsTUFBTSxXQUFVLHNCQUFZLE1BQU0sNEJBQVEsTUFBSyxPQUFXLE1BQU0sU0FBUyxNQUFNLE9BQU8sTUFBTSxPQUFPLE1BQU07NEJBRXhHLEtBQUMsTUFBTSxPQUFPLEtBQUMsTUFBTSxpQkFBUTs7bUJBQU0sRUFBRTs7OztZQUExQztnQkFDWSxNQUFNLFNBQVEsWUFBZ0I7O2dCQUExQzs7WUFDQSxNQUFNLEVBQUUsUUFBUTtpQkFDSCxjQUFBLElBQUs7O2dCQUFsQixNQUFNOzs7ZUFFVjs7O1dBbndCUDs7O2VBcXdCTSJ9
