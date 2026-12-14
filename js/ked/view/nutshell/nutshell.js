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
        this["toggleMaximized"] = this["toggleMaximized"].bind(this)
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
        this.titleLabel = new label(this.screen,'nutshell_title',{fg:'nutshell.title',bg:'nutshell.frame'})
        this.resizer.on('resize',this.onResizer)
        this.mouseItems = [this.nutmenu,this.resizer,this.prompt,this.turns]
        this.wheelItems = [this.prompt,this.turns]
        this.setColor('bg',theme.nutshell.bg)
        this.setColor('frame',theme.nutshell.frame)
        post.on('nutshell.toggle',this.toggleActive)
        post.on('nutshell.update',this.onUpdate)
        post.on('session.merge',this.onSessionMerge)
        post.on('coco.session',this.onClaudeSession)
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
        var _105_29_

        return this.limit(((_105_29_=this.sized) != null ? _105_29_ : nutshell.configInt('nutshell.height',10,1)))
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
        var _122_20_

        this.sized = this.limit(rows)
        ;(ked != null ? (_122_20_=ked.session) != null ? _122_20_.set('nutshell▸height',this.sized) : undefined : undefined)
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

    nutshell.prototype["toggleMaximized"] = function ()
    {
        var full, rows, _139_28_

        full = this.limit(Infinity)
        if (this.height() >= full)
        {
            rows = ((_139_28_=this.unmaxed) != null ? _139_28_ : nutshell.configInt('nutshell.height',10,1))
            delete this.unmaxed
            return this.resize(rows)
        }
        else
        {
            this.unmaxed = this.height()
            return this.resize(full)
        }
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
        var _157_20_

        this.setActive(true)
        this.show()
        if (focus)
        {
            this.prompt.grabFocus()
        }
        ;(ked != null ? (_157_20_=ked.session) != null ? _157_20_.set('nutshell▸active',true) : undefined : undefined)
        return post.emit('redraw')
    }

    nutshell.prototype["show"] = function ()
    {
        this.spinner.show()
        return nutshell.__super__.show.call(this)
    }

    nutshell.prototype["hide"] = function ()
    {
        var _167_19_, _168_20_

        if (this.prompt.hasFocus())
        {
            ;(ked != null ? (_167_19_=ked.editor) != null ? _167_19_.grabFocus() : undefined : undefined)
        }
        ;(ked != null ? (_168_20_=ked.session) != null ? _168_20_.set('nutshell▸active',this.active) : undefined : undefined)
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
        var s, _177_45_, _178_47_

        s = ked.session
        s.set('nutshell▸turns',((_177_45_=(this.held != null ? this.held.turns : undefined)) != null ? _177_45_ : this.turns.entries()))
        s.set('nutshell▸claude',((_178_47_=(this.held != null ? this.held.session : undefined)) != null ? _178_47_ : this.claude))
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
        var _282_25_, _282_43_, _282_53_

        return ((_282_25_=this.title) != null ? _282_25_ : (((_282_43_=(this.held != null ? this.held.session : undefined)) != null ? _282_43_ : ((_282_53_=this.claude) != null ? _282_53_ : ''))).slice(0,8))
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
        var _328_32_

        if (this.hidden())
        {
            return
        }
        return ((_328_32_=(typeof this.prompt.onWheel === "function" ? this.prompt.onWheel(event) : undefined)) != null ? _328_32_ : this.turns.onWheel(event))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0c2hlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvbnV0c2hlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTtJQUFLOztPQUNMLFlBQVQ7O09BQ1MsYUFBUjs7T0FDUSxhQUFUO09BQWdCLGVBQWhCOztPQUNTLFdBQVo7O09BQ1ksY0FBWjtPQUFvQixZQUFwQjs7T0FDWSxZQUFBO09BQU0sYUFBQTtPQUFPLGNBQUE7T0FBUSxhQUFBO09BQU8sY0FBQTs7O0FBRTlDLFlBQUQ7O3lCQUFVO2FBRU4sVUFBSTs7UUFBRDs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7aURBRU8sS0FBQyxPQUFPO1FBRWQsS0FBQyxZQUFhO1FBQ2QsS0FBQyxZQUFpQixNQUFRLEtBQUMsT0FBTztRQUNsQyxLQUFDLGFBQWlCLE9BQVEsS0FBQyxPQUFPO1FBQ2xDLEtBQUMsY0FBaUIsUUFBUSxLQUFDLE9BQU8sbUJBQW1CO1FBQ3JELEtBQUMsY0FBaUIsUUFBUSxLQUFDO1FBQzNCLEtBQUMsYUFBaUIsT0FBUSxLQUFDO1FBQzNCLEtBQUMsY0FBaUIsUUFBUSxLQUFDLE9BQU8sS0FBQztRQUNuQyxLQUFDLGlCQUFpQixNQUFRLEtBQUMsT0FBTyxrQkFBaUIsR0FBRyxpQkFBaUIsR0FBRztRQUMxRSxLQUFDLFFBQVEsR0FBRyxTQUFTLEtBQUM7UUFFdEIsS0FBQyxjQUFjLEtBQUMsUUFBUSxLQUFDLFFBQVEsS0FBQyxPQUFPLEtBQUM7UUFDMUMsS0FBQyxjQUFjLEtBQUMsT0FBTyxLQUFDO1FBRXhCLEtBQUMsU0FBUyxLQUFRLE1BQU0sU0FBUztRQUNqQyxLQUFDLFNBQVMsUUFBUSxNQUFNLFNBQVM7UUFFakMsS0FBSyxHQUFHLGtCQUFrQixLQUFDO1FBQzNCLEtBQUssR0FBRyxrQkFBa0IsS0FBQztRQUMzQixLQUFLLEdBQUcsZ0JBQWtCLEtBQUM7UUFDM0IsS0FBSyxHQUFHLGVBQWtCLEtBQUM7Ozt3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
