var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}}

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

import syntax from "../../util/syntax.js"
import config from "../../util/config.js"

import sessions from "../../coco/sessions.js"
import kedmcp from "../../coco/kedmcp.js"

import differfile from "../menu/differfile.js"

import msg from "../base/msg.js"


turns = (function ()
{
    _k_.extend(turns, editor)
    turns["MAX"] = 200
    turns["MAX_DELTA_ROWS"] = 1000
    turns["INDENT"] = 6
    turns["SPIN"] = ['⠋','⠙','⠹','⠸','⠼','⠴','⠦','⠧','⠇','⠏']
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
        this["spinTick"] = this["spinTick"].bind(this)
        this["spinFrame"] = this["spinFrame"].bind(this)
        this["setRunning"] = this["setRunning"].bind(this)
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
        if (this.spinTimer)
        {
            clearInterval(this.spinTimer)
        }
        delete this.spinTimer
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
        var local, m, _85_19_

        if (_k_.isStr(text))
        {
            text = kedmcp.unhexPrivate(text)
        }
        if (_k_.isStr((opt != null ? opt.body : undefined)) && opt.type !== 'delta')
        {
            opt = Object.assign({},opt,{body:kedmcp.unhexPrivate(opt.body)})
        }
        if ((opt != null ? (_85_19_=opt.ref) != null ? _85_19_.kind : undefined : undefined) === 'prompt')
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

        if (((update != null ? update.running : undefined) != null))
        {
            this.setRunning(update.running,update.on)
            return
        }
        if ((update != null ? update.turn : undefined) === 'end')
        {
            this.running = {}
            this.setRunning()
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

    turns.prototype["setRunning"] = function (id, on)
    {
        var _278_17_

        this.running = ((_278_17_=this.running) != null ? _278_17_ : {})
        if ((id != null))
        {
            on ? this.running[id] = true : delete this.running[id]
        }
        if (!_k_.empty((this.running)) && !this.spinTimer)
        {
            this.spinTimer = setInterval(this.spinTick,100)
            ;(typeof this.spinTimer.unref === "function" ? this.spinTimer.unref() : undefined)
        }
        else if (_k_.empty((this.running)) && this.spinTimer)
        {
            clearInterval(this.spinTimer)
            delete this.spinTimer
        }
        return post.emit('redraw')
    }

    turns.prototype["spinFrame"] = function ()
    {
        return turns.SPIN[parseInt(Date.now() / 100) % turns.SPIN.length]
    }

    turns.prototype["spinTick"] = function ()
    {
        var frame, out, s, _295_23_

        frame = this.spinFrame()
        out = ''
        var list = ((_295_23_=this.spun) != null ? _295_23_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            s = list[_a_]
            if (this.screen.get_char(s.x,s.y) !== s.char)
            {
                continue
            }
            this.screen.set(s.x,s.y,frame,s.fg,s.bg)
            s.char = frame
            out += `\x1b[${s.y + 1};${s.x + 1}H` + color.fg_rgb(s.fg) + color.bg_rgb(s.bg) + frame
        }
        if (out.length)
        {
            return this.screen.t.write(`\x1b7${out}\x1b[0m\x1b8`)
        }
    }

    turns.prototype["postDraw"] = function ()
    {
        var cx, cy, dfile, id, item, m, row, shown, used, y

        shown = []
        used = 0
        this.spun = []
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
            id = (m.ref != null ? m.ref.id : undefined)
            m.spin = (((id != null) && this.running && this.running[id]) ? this.spinFrame() : null)
            m.layout(this.cells.x,this.cells.y + row,_k_.min(this.cells.cols,m.want()),1)
            m.draw()
            if (m.spin && m.cells.cols > 1)
            {
                this.spun.push({x:m.cells.x + 1,y:m.cells.y,char:m.spin,fg:m.cells.get_fg(1,0),bg:m.cells.get_bg(1,0)})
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
        var fg, left, li, lines, more, part, pi, rows, segl, segls, syn, _582_65_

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
                rows.push({line:kseg.str(segl),diss:(((_582_65_=syn.diss[li]) != null ? _582_65_ : [])),ext:part.ext,fg:fg})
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
        var base, diss, drow, drows, fpatch, line, patch, path, rows, y, _599_36_, _604_32_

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
            path = ((_599_36_=fpatch.newPath) != null ? _599_36_ : fpatch.oldPath)
            base = (path.startsWith('/') ? '' : root)
            line = (drow.kind === 'file' ? differfile.textForPath(drow.text) : drow.text)
            rows.push({line:line,diss:((_604_32_=diss[y]) != null ? _604_32_ : []),drow:drow,root:base,path:slash.path(base,path),status:fpatch.status,bg:gamma.rowBgOf(drow),emph:gamma.emphSpansOf(drow)})
        }
        return rows
    }

    turns.prototype["onMouse"] = function (event)
    {
        var m, plain, res, ret, _618_56_

        if (this.hidden() || this.collapsed())
        {
            return
        }
        ret = turns.__super__.onMouse.call(this,event)
        plain = event.button === 'left' && (((_618_56_=event.count) != null ? _618_56_ : 1)) < 2 && !(event.shift || event.alt || event.cmd || event.ctrl)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidHVybnMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvdHVybnMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBUztJQUFLO0lBQUs7SUFBSzs7T0FDZixhQUFaOztPQUNZLFdBQVA7O09BQ08sWUFBTjs7T0FDTSxZQUFaO09BQWtCLFlBQWxCOztPQUNZLGFBQVg7T0FBa0IsYUFBbEI7O09BQ1csZUFBWjtPQUFxQixhQUFyQjs7T0FDWSxpQkFBZjs7T0FDZSxVQUFmOzs7QUFFTixTQUFEOztzQkFBTztJQU9ILE9BQUMsUUFBZ0I7SUFDakIsT0FBQyxtQkFBZ0I7SUFDakIsT0FBQyxXQUFnQjtJQUNqQixPQUFDLFVBQWlCLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJO0lBQ3RELE9BQUMsYUFBZ0I7SUFDakIsT0FBQyxXQUFnQixLQUFLLE1BQU0sS0FBSyxPQUFPLE1BQU07SUFDOUMsT0FBQyxrQkFBaUIsTUFBTSxPQUFPLFNBQVM7SUFFeEMsT0FBQyxzQkFBUzs7Ozt5QkFBUSxNQUFNLE1BQU0sMkJBQVE7OzthQUV0QyxPQUFJLFFBQVE7O1FBQVQ7UUFBUTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs4Q0FFRCxLQUFDLE9BQU8sS0FBQyxNQUFNLE9BQU8sUUFBUSxTQUFTLFFBQVE7UUFFckQsS0FBQyxNQUFNLFdBQVc7UUFDbEIsS0FBQyxNQUFNLGFBQWEsTUFBTTtRQUUxQixLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUMsYUFBWSxJQUFJLEtBQUssT0FBTztRQUM3QixLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUM7UUFDRCxLQUFDLE1BQU0sZ0JBQWdCLEVBQUU7UUFDekIsS0FBQyxNQUFNLE9BQU8sU0FBVyxLQUFDO1FBQzFCLEtBQUMsTUFBTSxPQUFPLFdBQVcsS0FBQztRQUUxQixLQUFDLFNBQWdCLEtBQVEsTUFBTSxTQUFTO1FBQ3hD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
