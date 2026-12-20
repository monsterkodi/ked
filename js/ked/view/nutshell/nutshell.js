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
        if ((update != null ? update.compact : undefined))
        {
            this.spinner.setBusy(true)
            this.spinner.mode = 'compact'
        }
        if ((update != null ? update.hasOwnProperty('action') : undefined))
        {
            if (update.action)
            {
                return this.spinner.setBusy(true)
            }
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
        var _118_29_

        return this.limit(((_118_29_=this.sized) != null ? _118_29_ : nutshell.configInt('nutshell.height',10,1)))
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
        var _135_20_

        this.sized = this.limit(rows)
        ;(ked != null ? (_135_20_=ked.session) != null ? _135_20_.set('nutshell▸height',this.sized) : undefined : undefined)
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
        var rows, state, _166_32_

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
                rows = ((_166_32_=this.unmaxed) != null ? _166_32_ : nutshell.configInt('nutshell.height',10,1))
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
        var _199_20_

        this.setActive(true)
        this.show()
        if (focus)
        {
            this.prompt.grabFocus()
        }
        ;(ked != null ? (_199_20_=ked.session) != null ? _199_20_.set('nutshell▸active',true) : undefined : undefined)
        return post.emit('redraw')
    }

    nutshell.prototype["show"] = function ()
    {
        this.spinner.show()
        return nutshell.__super__.show.call(this)
    }

    nutshell.prototype["hide"] = function ()
    {
        var _209_19_, _210_20_

        if (this.prompt.hasFocus())
        {
            ;(ked != null ? (_209_19_=ked.editor) != null ? _209_19_.grabFocus() : undefined : undefined)
        }
        ;(ked != null ? (_210_20_=ked.session) != null ? _210_20_.set('nutshell▸active',this.active) : undefined : undefined)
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
        var cf, s, _219_22_, _220_45_, _221_47_

        s = ked.session
        cf = (ked != null ? (_219_22_=ked.coco) != null ? _219_22_.feed : undefined : undefined)
        s.set('nutshell▸turns',((_220_45_=(this.held != null ? this.held.turns : undefined)) != null ? _220_45_ : this.turns.entries()))
        s.set('nutshell▸claude',((_221_47_=(this.held != null ? this.held.session : undefined)) != null ? _221_47_ : this.claude))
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
        var _326_25_, _326_43_, _326_53_

        return ((_326_25_=this.title) != null ? _326_25_ : (((_326_43_=(this.held != null ? this.held.session : undefined)) != null ? _326_43_ : ((_326_53_=this.claude) != null ? _326_53_ : ''))).slice(0,8))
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
        var labels, list, seen, _340_26_, _340_43_

        list = ((_340_43_=(ked != null ? (_340_26_=ked.coco) != null ? typeof _340_26_.sessionList === "function" ? _340_26_.sessionList() : undefined : undefined : undefined)) != null ? _340_43_ : [])
        seen = {}
        labels = list.map(function (s)
        {
            var _343_43_

            seen[s.title] = (((_343_43_=seen[s.title]) != null ? _343_43_ : 0)) + 1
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
        var _353_17_

        if (what !== 'change')
        {
            return
        }
        this.titleDrop.set(this.claude)
        if (this.spinner.busy)
        {
            return post.emit('message','claude is working')
        }
        return (ked != null ? (_353_17_=ked.coco) != null ? typeof _353_17_.resumeSession === "function" ? _353_17_.resumeSession(session) : undefined : undefined : undefined)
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
        if (key === 'return' && (this.blankEnd() || this.prompt.text().startsWith('/')))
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
        var _397_32_

        if (this.hidden())
        {
            return
        }
        return ((_397_32_=(typeof this.prompt.onWheel === "function" ? this.prompt.onWheel(event) : undefined)) != null ? _397_32_ : this.turns.onWheel(event))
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
