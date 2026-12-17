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
        this["stopRunning"] = this["stopRunning"].bind(this)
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
        var local, m, _84_19_

        if (_k_.isStr(text))
        {
            text = kedmcp.unhexPrivate(text)
        }
        if (_k_.isStr((opt != null ? opt.body : undefined)) && opt.type !== 'delta')
        {
            opt = Object.assign({},opt,{body:kedmcp.unhexPrivate(opt.body)})
        }
        if ((opt != null ? (_84_19_=opt.ref) != null ? _84_19_.kind : undefined : undefined) === 'prompt')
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
            this.setRunning(update.running,update.on,update.tool)
            return
        }
        if ((update != null ? update.turn : undefined) === 'end')
        {
            this.stopRunning()
            post.emit('redraw')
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

    turns.prototype["setRunning"] = function (id, on, tool)
    {
        var _277_17_, _279_30_

        this.running = ((_277_17_=this.running) != null ? _277_17_ : {})
        if ((id != null))
        {
            ;(this.running[id] != null ? (_279_30_=this.running[id].spin) != null ? _279_30_.setBusy(false) : undefined : undefined)
            if (on)
            {
                this.running[id] = {tool:tool}
            }
            else
            {
                delete this.running[id]
            }
        }
        return post.emit('redraw')
    }

    turns.prototype["stopRunning"] = function ()
    {
        var id, run, _288_31_

        for (id in ((_288_31_=this.running) != null ? _288_31_ : {}))
        {
            run = ((_288_31_=this.running) != null ? _288_31_ : {})[id]
            if (run.spin)
            {
                run.spin.setBusy(false)
            }
        }
        return this.running = {}
    }

    turns.prototype["spinMsg"] = function (m, run)
    {
        var colors, cols, fg, name, pal, _296_43_

        if (m.cells.cols < 3)
        {
            return
        }
        if (!run.spin)
        {
            colors = ((_296_43_=theme.message[m.type]) != null ? _296_43_ : theme.message.tool)
            fg = color.values(colors.fg)
            pal = [color.values(colors.symbol),fg,color.darken(fg)]
            name = spinner.toolAnimation(m.text,run.tool,m.type)
            run.spin = new spinner(this.screen,`${this.name}_spin_${m.ref.id}`,{animation:name,colors:pal})
            run.spin.setBusy(true)
        }
        cols = _k_.max(1,_k_.min(kseg.width(m.icon()) + m.gap().length - 2,m.cells.cols - 2))
        run.spin.opt.bg = m.cells.get_bg(1,0)
        run.spin.layout(m.cells.x + 1,m.cells.y,cols,1)
        run.spin.draw()
        return run.spin
    }

    turns.prototype["postDraw"] = function ()
    {
        var cx, cy, dfile, id, item, m, row, run, shown, spin, spins, used, y, _339_31_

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
            id = (m.ref != null ? m.ref.id : undefined)
            m.layout(this.cells.x,this.cells.y + row,_k_.min(this.cells.cols,m.want()),1)
            m.draw()
            if ((id != null) && this.running && this.running[id])
            {
                spin = this.spinMsg(m,this.running[id])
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
        for (id in ((_339_31_=this.running) != null ? _339_31_ : {}))
        {
            run = ((_339_31_=this.running) != null ? _339_31_ : {})[id]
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
        var fg, left, li, lines, more, part, pi, rows, segl, segls, syn, _593_65_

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
                rows.push({line:kseg.str(segl),diss:(((_593_65_=syn.diss[li]) != null ? _593_65_ : [])),ext:part.ext,fg:fg})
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
        var base, diss, drow, drows, fpatch, line, patch, path, rows, y, _610_36_, _615_32_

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
            path = ((_610_36_=fpatch.newPath) != null ? _610_36_ : fpatch.oldPath)
            base = (path.startsWith('/') ? '' : root)
            line = (drow.kind === 'file' ? differfile.textForPath(drow.text) : drow.text)
            rows.push({line:line,diss:((_615_32_=diss[y]) != null ? _615_32_ : []),drow:drow,root:base,path:slash.path(base,path),status:fpatch.status,bg:gamma.rowBgOf(drow),emph:gamma.emphSpansOf(drow)})
        }
        return rows
    }

    turns.prototype["onMouse"] = function (event)
    {
        var m, plain, res, ret, _629_56_

        if (this.hidden() || this.collapsed())
        {
            return
        }
        ret = turns.__super__.onMouse.call(this,event)
        plain = event.button === 'left' && (((_629_56_=event.count) != null ? _629_56_ : 1)) < 2 && !(event.shift || event.alt || event.cmd || event.ctrl)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidHVybnMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvdHVybnMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBUztJQUFLO0lBQUs7SUFBSzs7T0FDZixhQUFaOztPQUNZLFdBQVA7O09BQ08sWUFBTjs7T0FDTSxZQUFaO09BQWtCLFlBQWxCOztPQUNZLGFBQVg7T0FBa0IsYUFBbEI7O09BQ1csZUFBWjtPQUFxQixhQUFyQjs7T0FDWSxpQkFBZjs7T0FDZSxVQUFmOztPQUNlLGNBQUE7OztBQUVyQixTQUFEOztzQkFBTztJQU9ILE9BQUMsUUFBZ0I7SUFDakIsT0FBQyxtQkFBZ0I7SUFDakIsT0FBQyxXQUFnQjtJQUNqQixPQUFDLGFBQWdCO0lBQ2pCLE9BQUMsV0FBZ0IsS0FBSyxNQUFNLEtBQUssT0FBTyxNQUFNO0lBQzlDLE9BQUMsa0JBQWlCLE1BQU0sT0FBTyxTQUFTO0lBRXhDLE9BQUMsc0JBQVM7Ozs7eUJBQVEsTUFBTSxNQUFNLDJCQUFROzs7YUFFdEMsT0FBSSxRQUFROztRQUFUO1FBQVE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OENBRUQsS0FBQyxPQUFPLEtBQUMsTUFBTSxPQUFPLFFBQVEsU0FBUyxRQUFRO1FBRXJELEtBQUMsTUFBTSxXQUFXO1FBQ2xCLEtBQUMsTUFBTSxhQUFhLE1BQU07UUFFMUIsS0FBQztRQUNELEtBQUM7UUFDRCxLQUFDLGFBQVksSUFBSSxLQUFLLE9BQU87UUFDN0IsS0FBQztRQUNELEtBQUM7UUFDRCxLQUFDO1FBQ0QsS0FBQyxNQUFNLGdCQUFnQixFQUFFO1FBQ3pCLEtBQUMsTUFBTSxPQUFPLFNBQVcsS0FBQztRQUMxQixLQUFDLE1BQU0sT0FBTyxXQUFXLEtBQUM7UUFFMUIsS0FBQyxTQUFnQixLQUFRLE1BQU0sU0FBUztRQUN4QyxLQUFDLFNBQWdCLFFBQVEsTUFBTSxTQUFTO1FBQ3hDLEtBQUMsT0FBTyxTQUFTLEtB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
