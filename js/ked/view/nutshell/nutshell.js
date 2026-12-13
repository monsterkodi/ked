var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }}

var nutshell

import kxk from "../../../kxk.js"
let post = kxk.post

import theme from "../../theme/theme.js"

import config from "../../util/config.js"

import kedmcp from "../../coco/kedmcp.js"
import sessions from "../../coco/sessions.js"

import view from "../base/view.js"

import resizer from "../base/resizer.js"

import turns from "./turns.js"
import prompt from "./prompt.js"
import spinner from "./spinner.js"
import status from "./status.js"


nutshell = (function ()
{
    _k_.extend(nutshell, view)
    function nutshell (screen)
    {
        this.screen = screen
    
        this["onWheel"] = this["onWheel"].bind(this)
        this["blankEnd"] = this["blankEnd"].bind(this)
        this["onKey"] = this["onKey"].bind(this)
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
        this["onClaudeSession"] = this["onClaudeSession"].bind(this)
        nutshell.__super__.constructor.call(this,this.screen,'nutshell')
        this.isVisible = false
        this.turns = new turns(this.screen,'nutshell_turns')
        this.prompt = new prompt(this.screen,'nutshell_prompt')
        this.resizer = new resizer(this.screen,'nutshell_resizer','horizontal')
        this.spinner = new spinner(this.screen)
        this.status = new status(this.screen)
        this.resizer.on('resize',this.onResizer)
        this.mouseItems = [this.resizer,this.prompt,this.turns]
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
            delete this.held
        }
        else if (this.claude && this.claude !== session)
        {
            this.turns.clear()
        }
        return this.claude = session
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
        var _88_29_

        return this.limit(((_88_29_=this.sized) != null ? _88_29_ : nutshell.configInt('nutshell.height',10,1)))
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
        var _105_20_

        this.sized = this.limit(rows)
        ;(ked != null ? (_105_20_=ked.session) != null ? _105_20_.set('nutshell▸height',this.sized) : undefined : undefined)
        return post.emit('redraw')
    }

    nutshell.prototype["onResizer"] = function (cell)
    {
        delete this.unmaxed
        return this.resize(this.cells.screen.t.rows() - (this.resizer.cells.y + cell[1]))
    }

    nutshell.prototype["toggleMaximized"] = function ()
    {
        var full, rows, _117_28_

        full = this.limit(Infinity)
        if (this.height() >= full)
        {
            rows = ((_117_28_=this.unmaxed) != null ? _117_28_ : nutshell.configInt('nutshell.height',10,1))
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
        var _135_20_

        this.setActive(true)
        this.show()
        if (focus)
        {
            this.prompt.grabFocus()
        }
        ;(ked != null ? (_135_20_=ked.session) != null ? _135_20_.set('nutshell▸active',true) : undefined : undefined)
        return post.emit('redraw')
    }

    nutshell.prototype["show"] = function ()
    {
        this.spinner.show()
        return nutshell.__super__.show.call(this)
    }

    nutshell.prototype["hide"] = function ()
    {
        var _145_19_, _146_20_

        if (this.prompt.hasFocus())
        {
            ;(ked != null ? (_145_19_=ked.editor) != null ? _145_19_.grabFocus() : undefined : undefined)
        }
        ;(ked != null ? (_146_20_=ked.session) != null ? _146_20_.set('nutshell▸active',this.active) : undefined : undefined)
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
        var s, _155_45_, _156_47_

        s = ked.session
        s.set('nutshell▸turns',((_155_45_=(this.held != null ? this.held.turns : undefined)) != null ? _155_45_ : this.turns.entries()))
        s.set('nutshell▸claude',((_156_47_=(this.held != null ? this.held.session : undefined)) != null ? _156_47_ : this.claude))
        this.saveDraft()
        s.set('nutshell▸sent',this.lastSent)
        s.set('nutshell▸active',this.active)
        s.set('nutshell▸height',this.sized)
        return s.set('nutshell▸focus',(this.visible() && this.prompt.hasFocus()))
    }

    nutshell.prototype["restore"] = function ()
    {
        var claude, draft, s, sized

        s = ked.session
        sized = s.get('nutshell▸height')
        if ((sized != null))
        {
            this.sized = parseInt(sized)
        }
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
    
        var half, px, rows

        this.resizer.layout(x,y,w,1)
        half = parseInt(w / 2)
        this.status.layout(x + half,y,w - half - 1,1)
        px = 1 + turns.INDENT
        this.prompt.layout(x + px,y + h - 1,w - px - 1,1)
        rows = this.prompt.rows(this.maxAutoExpandRows())
        rows = _k_.min(rows,_k_.max(1,h - 2))
        this.prompt.layout(x + px,y + h - rows,w - px - 1,rows)
        this.spinner.layout(x + 1,y + h - rows,_k_.max(0,px - 2),1)
        return this.turns.layout(x + 1,y + 1,w - 1,_k_.max(0,h - 1 - rows))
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
        var _275_32_

        if (this.hidden())
        {
            return
        }
        return ((_275_32_=(typeof this.prompt.onWheel === "function" ? this.prompt.onWheel(event) : undefined)) != null ? _275_32_ : this.turns.onWheel(event))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0c2hlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvbnV0c2hlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTs7T0FDQSxZQUFUOztPQUNTLGFBQVI7O09BQ1EsYUFBVDtPQUFnQixlQUFoQjs7T0FDUyxXQUFaOztPQUNZLGNBQVo7O09BQ1ksWUFBQTtPQUFNLGFBQUE7T0FBTyxjQUFBO09BQVEsYUFBQTs7O0FBRXZDLFlBQUQ7O3lCQUFVO2FBRU4sVUFBSTs7UUFBRDs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztpREFFTyxLQUFDLE9BQU87UUFFZCxLQUFDLFlBQVk7UUFDYixLQUFDLFlBQWdCLE1BQVEsS0FBQyxPQUFPO1FBQ2pDLEtBQUMsYUFBZ0IsT0FBUSxLQUFDLE9BQU87UUFDakMsS0FBQyxjQUFnQixRQUFRLEtBQUMsT0FBTyxtQkFBbUI7UUFDcEQsS0FBQyxjQUFnQixRQUFRLEtBQUM7UUFDMUIsS0FBQyxhQUFnQixPQUFRLEtBQUM7UUFDMUIsS0FBQyxRQUFRLEdBQUcsU0FBUyxLQUFDO1FBRXRCLEtBQUMsY0FBYyxLQUFDLFFBQVEsS0FBQyxPQUFPLEtBQUM7UUFDakMsS0FBQyxjQUFjLEtBQUMsT0FBTyxLQUFDO1FBRXhCLEtBQUMsU0FBUyxLQUFRLE1BQU0sU0FBUztRQUNqQyxLQUFDLFNBQVMsUUFBUSxNQUFNLFNBQVM7UUFFakMsS0FBSyxHQUFHLGtCQUFrQixLQUFDO1FBQzNCLEtBQUssR0FBRyxrQkFBa0IsS0FBQztRQUMzQixLQUFLLEdBQUcsZ0JBQWtCLEtBQUM7UUFDM0IsS0FBSyxHQUFHLGVBQWtCLEtBQUM7Ozt3QkFFL0IsOEJBQWlCOztjQUVRLFVBQVg7Ozs7WUFDUCxLQUFDOztnQkFDOEIsS0FBQyxLQUFLLFlBQVc7O2dCQUEvQyxLQUFDLE1BQU0sUUFBUSxLQUFDLEtBQUs7O21CQUNkLEtBQUM7O2lCQUNKLEtBQUMsVUFBVyxLQUFDLFdBQVU7O1lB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
