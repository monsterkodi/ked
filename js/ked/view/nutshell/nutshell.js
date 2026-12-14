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
import label from "../base/label.js"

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
        this.titleLabel = new label(this.screen,'nutshell_title',{fg:'nutshell.title',bg:'nutshell.frame',clickable:true})
        this.resizer.on('resize',this.onResizer)
        this.titleLabel.on('click',this.onTitleClick)
        this.mouseItems = [this.titleLabel,this.nutmenu,this.resizer,this.prompt,this.turns]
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
        var _115_29_

        return this.limit(((_115_29_=this.sized) != null ? _115_29_ : nutshell.configInt('nutshell.height',10,1)))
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
        var _132_20_

        this.sized = this.limit(rows)
        ;(ked != null ? (_132_20_=ked.session) != null ? _132_20_.set('nutshell▸height',this.sized) : undefined : undefined)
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
        var rows, state, _163_32_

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
                rows = ((_163_32_=this.unmaxed) != null ? _163_32_ : nutshell.configInt('nutshell.height',10,1))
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
        var _195_20_

        this.setActive(true)
        this.show()
        if (focus)
        {
            this.prompt.grabFocus()
        }
        ;(ked != null ? (_195_20_=ked.session) != null ? _195_20_.set('nutshell▸active',true) : undefined : undefined)
        return post.emit('redraw')
    }

    nutshell.prototype["show"] = function ()
    {
        this.spinner.show()
        return nutshell.__super__.show.call(this)
    }

    nutshell.prototype["hide"] = function ()
    {
        var _205_19_, _206_20_

        if (this.prompt.hasFocus())
        {
            ;(ked != null ? (_205_19_=ked.editor) != null ? _205_19_.grabFocus() : undefined : undefined)
        }
        ;(ked != null ? (_206_20_=ked.session) != null ? _206_20_.set('nutshell▸active',this.active) : undefined : undefined)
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
        var s, _215_45_, _216_47_

        s = ked.session
        s.set('nutshell▸turns',((_215_45_=(this.held != null ? this.held.turns : undefined)) != null ? _215_45_ : this.turns.entries()))
        s.set('nutshell▸claude',((_216_47_=(this.held != null ? this.held.session : undefined)) != null ? _216_47_ : this.claude))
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
            this.held = {session:claude,turns:s.get('nutshell▸turns')}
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
        this.titleLabel.layout(tx,y,_k_.max(0,x + half - 1 - tx),1)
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
        var _320_25_, _320_43_, _320_53_

        return ((_320_25_=this.title) != null ? _320_25_ : (((_320_43_=(this.held != null ? this.held.session : undefined)) != null ? _320_43_ : ((_320_53_=this.claude) != null ? _320_53_ : ''))).slice(0,8))
    }

    nutshell.prototype["drawTitle"] = function ()
    {
        var segs, w

        w = this.titleLabel.cells.cols
        if (w < 4)
        {
            return
        }
        segs = kseg(this.titleText())
        if (kseg.width(segs) > w)
        {
            segs = segs.slice(0, typeof kseg.segiAtWidth(segs,w - 1) === 'number' ? kseg.segiAtWidth(segs,w - 1) : -1).concat(['…'])
        }
        this.titleLabel.set(segs.join(''))
        return this.titleLabel.draw()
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
        var _366_32_

        if (this.hidden())
        {
            return
        }
        return ((_366_32_=(typeof this.prompt.onWheel === "function" ? this.prompt.onWheel(event) : undefined)) != null ? _366_32_ : this.turns.onWheel(event))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0c2hlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvbnV0c2hlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTtJQUFLOztPQUNMLFlBQVQ7O09BQ1MsYUFBUjs7T0FDUSxhQUFUO09BQWdCLGVBQWhCOztPQUNTLFdBQVo7O09BQ1ksY0FBWjtPQUFvQixZQUFwQjs7T0FDWSxZQUFBO09BQU0sYUFBQTtPQUFPLGNBQUE7T0FBUSxhQUFBO09BQU8sY0FBQTs7O0FBRTlDLFlBQUQ7O3lCQUFVO2FBRU4sVUFBSTs7UUFBRDs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O2lEQUVPLEtBQUMsT0FBTztRQUVkLEtBQUMsWUFBYTtRQUNkLEtBQUMsWUFBaUIsTUFBUSxLQUFDLE9BQU87UUFDbEMsS0FBQyxhQUFpQixPQUFRLEtBQUMsT0FBTztRQUNsQyxLQUFDLGNBQWlCLFFBQVEsS0FBQyxPQUFPLG1CQUFtQjtRQUNyRCxLQUFDLGNBQWlCLFFBQVEsS0FBQztRQUMzQixLQUFDLGFBQWlCLE9BQVEsS0FBQztRQUMzQixLQUFDLGNBQWlCLFFBQVEsS0FBQyxPQUFPLEtBQUM7UUFDbkMsS0FBQyxpQkFBaUIsTUFBUSxLQUFDLE9BQU8sa0JBQWlCLEdBQUcsaUJBQWlCLEdBQUcsaUJBQWlCLFVBQVU7UUFFckcsS0FBQyxRQUFRLEdBQU0sU0FBUyxLQUFDO1FBQ3pCLEtBQUMsV0FBVyxHQUFHLFFBQVMsS0FBQztRQUV6QixLQUFDLGNBQWMsS0FBQyxXQUFXLEtBQUMsUUFBUSxLQUFDLFFBQVEsS0FBQyxPQUFPLEtBQUM7UUFDdEQsS0FBQyxjQUFjLEtBQUMsT0FBTyxLQUFDO1FBRXhCLEtBQUMsU0FBUyxLQUFRLE1BQU0sU0FBUztRQUNqQyxLQUFDLFNBQVMsUUFBUSxNQUFNLFNBQVM7UUFFakMsS0FBSyxHQUFHLGtCQUFzQixLQUFDO1FBQy9CLEtBQUssR0FBRyxrQkFBc0IsS0FBQztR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
