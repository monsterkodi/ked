var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }}

var nutshell

import kxk from "../../../kxk.js"
let post = kxk.post
let kseg = kxk.kseg

import theme from "../../theme/theme.js"

import config from "../../util/config.js"

import kedmcp from "../../coco/kedmcp.js"
import sessions from "../../coco/sessions.js"

import view from "../base/view.js"

import resizer from "../base/resizer.js"
import dropdown from "../base/dropdown.js"

import turns from "./turns.js"
import prompt from "./prompt.js"
import spinner from "./spinner.js"
import status from "./status.js"
import nutmenu from "./nutmenu.js"


nutshell = (function ()
{
    _k_.extend(nutshell, view)
    function nutshell (screen)
    {
        this.screen = screen
    
        this["onWheel"] = this["onWheel"].bind(this)
        this["blankEnd"] = this["blankEnd"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
        this["onMouse"] = this["onMouse"].bind(this)
        this["onTitlePick"] = this["onTitlePick"].bind(this)
        this["onTitleOpen"] = this["onTitleOpen"].bind(this)
        this["drawTitle"] = this["drawTitle"].bind(this)
        this["titleText"] = this["titleText"].bind(this)
        this["send"] = this["send"].bind(this)
        this["append"] = this["append"].bind(this)
        this["fill"] = this["fill"].bind(this)
        this["open"] = this["open"].bind(this)
        this["restoreFocus"] = this["restoreFocus"].bind(this)
        this["restore"] = this["restore"].bind(this)
        this["save"] = this["save"].bind(this)
        this["raise"] = this["raise"].bind(this)
        this["toggleActive"] = this["toggleActive"].bind(this)
        this["onTitleClick"] = this["onTitleClick"].bind(this)
        this["unmaximize"] = this["unmaximize"].bind(this)
        this["toggleMaximized"] = this["toggleMaximized"].bind(this)
        this["setSize"] = this["setSize"].bind(this)
        this["sizeState"] = this["sizeState"].bind(this)
        this["resizeBy"] = this["resizeBy"].bind(this)
        this["onResizer"] = this["onResizer"].bind(this)
        this["resize"] = this["resize"].bind(this)
        this["limit"] = this["limit"].bind(this)
        this["height"] = this["height"].bind(this)
        this["maxAutoExpandRows"] = this["maxAutoExpandRows"].bind(this)
        this["maxHeight"] = this["maxHeight"].bind(this)
        this["minHeight"] = this["minHeight"].bind(this)
        this["stop"] = this["stop"].bind(this)
        this["startDraft"] = this["startDraft"].bind(this)
        this["saveDraft"] = this["saveDraft"].bind(this)
        this["onUpdate"] = this["onUpdate"].bind(this)
        this["onSessionMerge"] = this["onSessionMerge"].bind(this)
        this["clearTitle"] = this["clearTitle"].bind(this)
        this["onClaudeSession"] = this["onClaudeSession"].bind(this)
        nutshell.__super__.constructor.call(this,this.screen,'nutshell')
        this.isVisible = false
        this.turns = new turns(this.screen,'nutshell_turns')
        this.prompt = new prompt(this.screen,'nutshell_prompt')
        this.resizer = new resizer(this.screen,'nutshell_resizer','horizontal')
        this.spinner = new spinner(this.screen)
        this.status = new status(this.screen)
        this.nutmenu = new nutmenu(this.screen,this.turns)
        this.titleDrop = new dropdown(this.screen,'nutshell_title',{focus:'nutshell_prompt'})
        this.resizer.on('resize',this.onResizer)
        this.titleDrop.on('open',this.onTitleOpen)
        this.titleDrop.on('action',this.onTitlePick)
        this.mouseItems = [this.titleDrop,this.nutmenu,this.resizer,this.prompt,this.turns]
        this.wheelItems = [this.prompt,this.turns]
        this.setColor('bg',theme.nutshell.bg)
        this.setColor('frame',theme.nutshell.frame)
        post.on('nutshell.toggle',this.toggleActive)
        post.on('nutshell.update',this.onUpdate)
        post.on('session.merge',this.onSessionMerge)
        post.on('coco.session',this.onClaudeSession)
        post.on('nutshell.unmaximize',this.unmaximize)
        post.on('file.open',this.unmaximize)
        post.on('file.new',this.unmaximize)
        post.on('goto.line',this.unmaximize)
    }

    nutshell.prototype["onClaudeSession"] = function (session)
    {
        if (!(_k_.isStr(session)))
        {
            return
        }
        if (this.held)
        {
            if (this.held.session === session)
            {
                this.turns.setMsgs(this.held.turns)
            }
            else
            {
                this.clearTitle()
            }
            delete this.held
        }
        else if (this.claude && this.claude !== session)
        {
            this.turns.clear()
            this.clearTitle()
        }
        return this.claude = session
    }

    nutshell.prototype["clearTitle"] = function ()
    {
        delete this.title
        return delete this.titleCustom
    }

    nutshell.prototype["onSessionMerge"] = function (recent)
    {
        if (!!_k_.empty((recent != null ? recent.nutshell : undefined)))
        {
            return
        }
        return ked.session.set('nutshell',recent.nutshell)
    }

    nutshell.prototype["onUpdate"] = function (update)
    {
        if (_k_.isStr((update != null ? update.title : undefined)))
        {
            if (this.titleCustom && !update.custom)
            {
                return
            }
            this.title = update.title
            this.titleCustom = update.custom === true
            post.emit('redraw')
            return
        }
        if ((update != null ? update.turn : undefined))
        {
            this.spinner.setBusy(update.turn === 'start')
        }
        if ((update != null ? update.hasOwnProperty('action') : undefined))
        {
            if (update.action)
            {
                this.spinner.setBusy(true)
            }
            return this.spinner.setAction(update.action,update.tool)
        }
    }

    nutshell.prototype["saveDraft"] = function ()
    {
        var text

        if (this.stopped || !(ked != null ? ked.session : undefined))
        {
            return
        }
        text = this.prompt.text()
        if (text === this.savedDraft)
        {
            return
        }
        this.savedDraft = text
        return ked.session.set('nutshell▸draft',text)
    }

    nutshell.prototype["startDraft"] = function ()
    {
        if (this.draftTimer)
        {
            return
        }
        this.draftTimer = setInterval(this.saveDraft,nutshell.configInt('nutshell.promptSaveMs',1000,50))
        return (typeof this.draftTimer.unref === "function" ? this.draftTimer.unref() : undefined)
    }

    nutshell.prototype["stop"] = function ()
    {
        this.saveDraft()
        this.stopped = true
        if (this.draftTimer)
        {
            clearInterval(this.draftTimer)
        }
        this.draftTimer = null
        post.removeListener('nutshell.toggle',this.toggleActive)
        post.removeListener('nutshell.update',this.onUpdate)
        post.removeListener('session.merge',this.onSessionMerge)
        post.removeListener('coco.session',this.onClaudeSession)
        post.removeListener('nutshell.unmaximize',this.unmaximize)
        post.removeListener('file.open',this.unmaximize)
        post.removeListener('file.new',this.unmaximize)
        post.removeListener('goto.line',this.unmaximize)
        this.spinner.setBusy(false)
        this.status.stop()
        this.turns.stop()
        return this.prompt.del()
    }

    nutshell.prototype["minHeight"] = function ()
    {
        return nutshell.configInt('nutshell.minHeight',1,1)
    }

    nutshell.prototype["maxHeight"] = function ()
    {
        return nutshell.configInt('nutshell.maxHeight',Infinity,2)
    }

    nutshell.prototype["maxAutoExpandRows"] = function ()
    {
        return nutshell.configInt('nutshell.maxAutoExpandRows',Infinity,1)
    }

    nutshell.prototype["height"] = function ()
    {
        var _116_29_

        return this.limit(((_116_29_=this.sized) != null ? _116_29_ : nutshell.configInt('nutshell.height',10,1)))
    }

    nutshell["configInt"] = function (key, fallback, least)
    {
        var value

        value = config.get(key)
        if (_k_.isStr(value))
        {
            value = parseInt(value)
        }
        if (!(_k_.isNum(value)) || value !== value)
        {
            return fallback
        }
        return _k_.max(least,parseInt(value))
    }

    nutshell.prototype["limit"] = function (rows)
    {
        var most

        most = _k_.max(this.minHeight(),_k_.min(this.maxHeight(),this.cells.screen.t.rows()))
        return _k_.clamp(this.minHeight(),most,rows)
    }

    nutshell.prototype["resize"] = function (rows)
    {
        var _133_20_

        this.sized = this.limit(rows)
        ;(ked != null ? (_133_20_=ked.session) != null ? _133_20_.set('nutshell▸height',this.sized) : undefined : undefined)
        return post.emit('redraw')
    }

    nutshell.prototype["onResizer"] = function (cell)
    {
        delete this.unmaxed
        return this.resize(this.cells.screen.t.rows() - (this.resizer.cells.y + cell[1]))
    }

    nutshell.prototype["resizeBy"] = function (delta)
    {
        delete this.unmaxed
        return this.resize(this.height() + delta)
    }

    nutshell.prototype["sizeState"] = function ()
    {
        var height

        height = this.height()
        if (height >= this.limit(Infinity))
        {
            return 'max'
        }
        if (height <= this.limit(2))
        {
            return 'min'
        }
        return 'normal'
    }

    nutshell.prototype["setSize"] = function (target)
    {
        var rows, state, _164_32_

        state = this.sizeState()
        if (state === target)
        {
            return
        }
        if (state === 'normal')
        {
            this.unmaxed = this.height()
        }
        switch (target)
        {
            case 'max':
                return this.resize(this.limit(Infinity))

            case 'min':
                return this.resize(this.limit(2))

            case 'normal':
                rows = ((_164_32_=this.unmaxed) != null ? _164_32_ : nutshell.configInt('nutshell.height',10,1))
                delete this.unmaxed
                return this.resize(rows)

        }

    }

    nutshell.prototype["toggleMaximized"] = function (dir = 1)
    {
        var order

        order = (dir > 0 ? {normal:'max',max:'min',min:'normal'} : {normal:'min',min:'max',max:'normal'})
        return this.setSize(order[this.sizeState()])
    }

    nutshell.prototype["unmaximize"] = function ()
    {
        var half

        if (this.sizeState() === 'min')
        {
            return
        }
        half = parseInt((this.cells.screen.t.rows() - 1) / 2)
        this.setSize('normal')
        if (this.height() > half)
        {
            return this.resize(half)
        }
    }

    nutshell.prototype["onTitleClick"] = function (event)
    {
        if (this.sizeState() !== 'normal')
        {
            return this.setSize('normal')
        }
        return this.setSize((event.shift ? 'min' : 'max'))
    }

    nutshell.prototype["toggleActive"] = function ()
    {
        if (this.active)
        {
            this.setActive(false)
            this.hide()
        }
        else
        {
            this.raise(false)
        }
        return post.emit('redraw')
    }

    nutshell.prototype["raise"] = function (focus)
    {
        var _197_20_

        this.setActive(true)
        this.show()
        if (focus)
        {
            this.prompt.grabFocus()
        }
        ;(ked != null ? (_197_20_=ked.session) != null ? _197_20_.set('nutshell▸active',true) : undefined : undefined)
        return post.emit('redraw')
    }

    nutshell.prototype["show"] = function ()
    {
        this.spinner.show()
        return nutshell.__super__.show.call(this)
    }

    nutshell.prototype["hide"] = function ()
    {
        var _207_19_, _208_20_

        if (this.prompt.hasFocus())
        {
            ;(ked != null ? (_207_19_=ked.editor) != null ? _207_19_.grabFocus() : undefined : undefined)
        }
        ;(ked != null ? (_208_20_=ked.session) != null ? _208_20_.set('nutshell▸active',this.active) : undefined : undefined)
        this.spinner.hide()
        return nutshell.__super__.hide.call(this)
    }

    nutshell.prototype["showIfActive"] = function ()
    {
        if (this.active)
        {
            return this.show()
        }
    }

    nutshell.prototype["save"] = function ()
    {
        var cf, s, _217_22_, _218_45_, _219_47_

        s = ked.session
        cf = (ked != null ? (_217_22_=ked.coco) != null ? _217_22_.feed : undefined : undefined)
        s.set('nutshell▸turns',((_218_45_=(this.held != null ? this.held.turns : undefined)) != null ? _218_45_ : this.turns.entries()))
        s.set('nutshell▸claude',((_219_47_=(this.held != null ? this.held.session : undefined)) != null ? _219_47_ : this.claude))
        s.set('nutshell▸feed',(this.held ? this.held.feed : ((cf ? {file:cf.file,pos:cf.pos} : undefined))))
        s.set('nutshell▸title',this.title)
        s.set('nutshell▸titleCustom',this.titleCustom)
        s.set('nutshell▸sent',this.lastSent)
        s.set('nutshell▸active',this.active)
        s.set('nutshell▸height',this.sized)
        s.set('nutshell▸focus',(this.visible() && this.prompt.hasFocus()))
        return this.saveDraft()
    }

    nutshell.prototype["restore"] = function ()
    {
        var claude, draft, s, sized, title

        s = ked.session
        this.nutmenu.restore()
        sized = s.get('nutshell▸height')
        if ((sized != null))
        {
            this.sized = parseInt(sized)
        }
        title = s.get('nutshell▸title')
        if (_k_.isStr(title))
        {
            this.title = title
        }
        this.titleCustom = s.get('nutshell▸titleCustom') === true
        claude = s.get('nutshell▸claude')
        if (_k_.isStr(claude))
        {
            this.turns.clear()
            this.held = {session:claude,turns:s.get('nutshell▸turns'),feed:s.get('nutshell▸feed')}
            if (this.claude)
            {
                this.onClaudeSession(this.claude)
            }
        }
        else
        {
            this.turns.setMsgs(s.get('nutshell▸turns'))
        }
        draft = s.get('nutshell▸draft')
        if (_k_.isStr(draft))
        {
            this.prompt.state.loadLines(draft.split('\n'))
            this.prompt.toEnd()
            this.savedDraft = draft
        }
        this.startDraft()
        this.lastSent = s.get('nutshell▸sent')
        this.wantFocus = s.get('nutshell▸focus') === true
        if (s.get('nutshell▸active'))
        {
            this.setActive(true)
            return this.show()
        }
    }

    nutshell.prototype["restoreFocus"] = function ()
    {
        var wanted

        wanted = this.wantFocus
        delete this.wantFocus
        if (wanted && this.visible())
        {
            return this.prompt.grabFocus()
        }
    }

    nutshell.prototype["open"] = function ()
    {
        this.raise(true)
        return this.prompt.toEnd()
    }

    nutshell.prototype["fill"] = function (text)
    {
        this.raise(true)
        return this.prompt.setText(text)
    }

    nutshell.prototype["append"] = function (text)
    {
        this.prompt.append(text)
        return post.emit('redraw')
    }

    nutshell.prototype["send"] = function ()
    {
        var lines, text

        text = kedmcp.hexPrivate(kedmcp.cleanPrompt(this.prompt.text()))
        if (_k_.empty(text))
        {
            return
        }
        if (!(ked != null ? ked.coco : undefined))
        {
            return post.emit('message',{error:'coco is not running'})
        }
        if (text === this.lastSent)
        {
            return post.emit('message',{info:'this prompt was sent already'})
        }
        this.lastSent = text
        this.spinner.setBusy(true)
        this.spinner.mode = (/^\/compact(\s|$)/.test(text) ? 'compact' : null)
        post.emit('coco.prompt',text,{startTurn:true})
        lines = text.split('\n')
        post.emit('nutshell.message',lines[0],{type:((sessions.isQuestion(text) ? 'ask' : 'task')),body:((lines.length > 1 ? text : undefined)),local:true})
        return this.prompt.setText('')
    }

    nutshell.prototype["layout"] = function (x, y, w, h)
    {
        nutshell.__super__.layout.call(this,x,y,w,h)
    
        var half, px, rows, tx

        this.resizer.layout(x,y,w,1)
        half = parseInt(w / 2)
        this.nutmenu.layout(x + 1,y,half - 1,1)
        tx = x + 2 + this.nutmenu.cells.cols
        this.titleDrop.layout(tx,y,_k_.max(0,x + half - 1 - tx),1)
        this.status.layout(x + half,y,w - half - 1,1)
        px = 1 + turns.INDENT
        this.prompt.layout(x + px,y + h - 1,w - px - 1,1)
        rows = this.prompt.rows(this.maxAutoExpandRows())
        rows = _k_.min(rows,_k_.max(1,h - 2))
        this.prompt.layout(x + px,y + h - rows,w - px - 1,rows)
        this.spinner.layout(x + 1,y + h - rows,_k_.max(0,px - 2),1)
        return this.turns.layout(x + 1,y + 1,w - 1,_k_.max(0,h - 1 - rows))
    }

    nutshell.prototype["titleText"] = function ()
    {
        var _324_25_, _324_43_, _324_53_

        return ((_324_25_=this.title) != null ? _324_25_ : (((_324_43_=(this.held != null ? this.held.session : undefined)) != null ? _324_43_ : ((_324_53_=this.claude) != null ? _324_53_ : ''))).slice(0,8))
    }

    nutshell.prototype["drawTitle"] = function ()
    {
        var segs, w

        w = this.titleDrop.cells.cols - 4
        if (w < 2)
        {
            return
        }
        segs = kseg(this.titleText())
        if (kseg.width(segs) > w)
        {
            segs = segs.slice(0, typeof kseg.segiAtWidth(segs,w - 1) === 'number' ? kseg.segiAtWidth(segs,w - 1) : -1).concat(['…'])
        }
        this.titleDrop.set(this.claude)
        this.titleDrop.setLabel(segs.join(''))
        return this.titleDrop.draw()
    }

    nutshell.prototype["onTitleOpen"] = function ()
    {
        var labels, list, seen, _338_26_, _338_43_

        list = ((_338_43_=(ked != null ? (_338_26_=ked.coco) != null ? typeof _338_26_.sessionList === "function" ? _338_26_.sessionList() : undefined : undefined : undefined)) != null ? _338_43_ : [])
        seen = {}
        labels = list.map(function (s)
        {
            var _341_43_

            seen[s.title] = (((_341_43_=seen[s.title]) != null ? _341_43_ : 0)) + 1
            return (seen[s.title] > 1 ? `${s.title} ${seen[s.title]}` : s.title)
        })
        this.titleDrop.set(this.claude)
        return this.titleDrop.setValues(list.map(function (s)
        {
            return s.session
        }),labels)
    }

    nutshell.prototype["onTitlePick"] = function (what, session)
    {
        var _351_17_

        if (what !== 'change')
        {
            return
        }
        this.titleDrop.set(this.claude)
        if (this.spinner.busy)
        {
            return post.emit('message','claude is working')
        }
        return (ked != null ? (_351_17_=ked.coco) != null ? typeof _351_17_.resumeSession === "function" ? _351_17_.resumeSession(session) : undefined : undefined : undefined)
    }

    nutshell.prototype["onMouse"] = function (event)
    {
        if (event.type === 'press' && (event.shift || event.alt) && this.titleDrop.cells.isInsideEvent(event))
        {
            this.onTitleClick(event)
            return {redraw:true}
        }
        return nutshell.__super__.onMouse.call(this,event)
    }

    nutshell.prototype["onKey"] = function (key, event)
    {
        if (this.turns.hasFocus())
        {
            if (key === 'esc' && _k_.empty((this.turns.state.s.selections)) && this.turns.state.s.cursors.length === 1)
            {
                this.turns.returnFocus()
                return true
            }
            return this.turns.onKey(key,event)
        }
        if (!this.prompt.hasFocus())
        {
            return
        }
        if (key === 'esc' && _k_.empty((this.prompt.state.s.selections)) && this.prompt.state.s.cursors.length === 1)
        {
            this.prompt.returnFocus()
            return true
        }
        if (key === 'return' && this.blankEnd())
        {
            this.send()
            return true
        }
        return this.prompt.onKey(key,event)
    }

    nutshell.prototype["blankEnd"] = function ()
    {
        var cursor, end, lines, s

        s = this.prompt.state.s
        lines = s.lines
        end = lines.length - 1
        if (end < 2 || s.cursors.length !== 1 || !_k_.empty((s.selections)))
        {
            return false
        }
        if (lines[end].length || lines[end - 1].length)
        {
            return false
        }
        if (_k_.empty((this.prompt.text().trim())))
        {
            return false
        }
        cursor = s.cursors[0]
        return cursor[0] === 0 && cursor[1] === end
    }

    nutshell.prototype["onWheel"] = function (event)
    {
        var _395_32_

        if (this.hidden())
        {
            return
        }
        return ((_395_32_=(typeof this.prompt.onWheel === "function" ? this.prompt.onWheel(event) : undefined)) != null ? _395_32_ : this.turns.onWheel(event))
    }

    nutshell.prototype["draw"] = function ()
    {
        var bg, py

        if (this.hidden() || this.collapsed())
        {
            return
        }
        this.cells.fill_rect(0,0,this.cells.cols - 1,this.cells.rows - 1,' ',this.color.bg,this.color.bg)
        this.cells.fill_row(0,0,this.cells.cols - 1,' ',this.color.frame,this.color.frame)
        this.resizer.draw()
        this.nutmenu.draw()
        this.drawTitle()
        this.status.draw()
        this.turns.draw()
        py = this.prompt.cells.y - this.cells.y
        bg = this.prompt.bgColor()
        this.cells.fill_rect(0,py,this.cells.cols - 1,py + this.prompt.cells.rows - 1,' ',bg,bg)
        this.prompt.draw()
        return this.spinner.draw()
    }

    return nutshell
})()

export default nutshell;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0c2hlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvbnV0c2hlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTtJQUFLOztPQUNMLFlBQVQ7O09BQ1MsYUFBUjs7T0FDUSxhQUFUO09BQWdCLGVBQWhCOztPQUNTLFdBQVo7O09BQ1ksY0FBWjtPQUFvQixlQUFwQjs7T0FDWSxZQUFBO09BQU0sYUFBQTtPQUFPLGNBQUE7T0FBUSxhQUFBO09BQU8sY0FBQTs7O0FBRTlDLFlBQUQ7O3lCQUFVO2FBRU4sVUFBSTs7UUFBRDs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O2lEQUVPLEtBQUMsT0FBTztRQUVkLEtBQUMsWUFBYTtRQUNkLEtBQUMsWUFBaUIsTUFBUyxLQUFDLE9BQU87UUFDbkMsS0FBQyxhQUFpQixPQUFTLEtBQUMsT0FBTztRQUNuQyxLQUFDLGNBQWlCLFFBQVMsS0FBQyxPQUFPLG1CQUFtQjtRQUN0RCxLQUFDLGNBQWlCLFFBQVMsS0FBQztRQUM1QixLQUFDLGFBQWlCLE9BQVMsS0FBQztRQUM1QixLQUFDLGNBQWlCLFFBQVMsS0FBQyxPQUFPLEtBQUM7UUFDcEMsS0FBQyxnQkFBaUIsU0FBUyxLQUFDLE9BQU8sa0JBQWlCLE1BQU07UUFFMUQsS0FBQyxRQUFRLEdBQUssU0FBUyxLQUFDO1FBQ3hCLEtBQUMsVUFBVSxHQUFHLE9BQVMsS0FBQztRQUN4QixLQUFDLFVBQVUsR0FBRyxTQUFTLEtBQUM7UUFFeEIsS0FBQyxjQUFjLEtBQUMsVUFBVSxLQUFDLFFBQVEsS0FBQyxRQUFRLEtBQUMsT0FBTyxLQUFDO1FBQ3JELEtBQUMsY0FBYyxLQUFDLE9BQU8sS0FBQztRQUV4QixLQUFDLFNBQVMsS0FBUSxNQUFNLFNBQVM7UUFDakMsS0FBQyxTQUFTLFFBQVEsTUFBTSxTQUFTO1FBRWpDLEtBQUssR0FBRyxrQkFBc0IsS0FBQztRQUMvQixLQUFLLEdBQUcsa0JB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
