var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }}

var nutshell

import kxk from "../../../kxk.js"
let post = kxk.post

import theme from "../../theme/theme.js"

import cocoTools from "../../util/cocoTools.js"
import config from "../../util/config.js"

import view from "../base/view.js"

import turns from "./turns.js"
import prompt from "./prompt.js"
import grip from "./grip.js"


nutshell = (function ()
{
    _k_.extend(nutshell, view)
    nutshell["MARGIN"] = 1
    function nutshell (screen)
    {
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
        this["onResized"] = this["onResized"].bind(this)
        this["resize"] = this["resize"].bind(this)
        this["limit"] = this["limit"].bind(this)
        this["height"] = this["height"].bind(this)
        this["maxAutoExpandRows"] = this["maxAutoExpandRows"].bind(this)
        this["maxHeight"] = this["maxHeight"].bind(this)
        this["minHeight"] = this["minHeight"].bind(this)
        this["stop"] = this["stop"].bind(this)
        this["onSessionMerge"] = this["onSessionMerge"].bind(this)
        nutshell.__super__.constructor.call(this,screen,'nutshell')
        this.isVisible = false
        this.turns = new turns(screen,'nutshell_turns')
        this.prompt = new prompt(screen,'nutshell_prompt')
        this.grip = new grip(screen,'nutshell_grip')
        this.mouseItems = [this.grip,this.prompt,this.turns.scroll,this.turns]
        this.wheelItems = [this.prompt,this.turns]
        this.setColor('bg',theme.nutshell.bg)
        this.setColor('frame',theme.nutshell.frame)
        post.on('nutshell.toggle',this.toggleActive)
        post.on('nutshell.resize',this.resize)
        post.on('nutshell.resized',this.onResized)
        post.on('session.merge',this.onSessionMerge)
    }

    nutshell.prototype["onSessionMerge"] = function (recent)
    {
        if (!_k_.empty((recent != null ? recent.nutshell : undefined)))
        {
            return ked.session.set('nutshell',recent.nutshell)
        }
    }

    nutshell.prototype["stop"] = function ()
    {
        post.removeListener('nutshell.toggle',this.toggleActive)
        post.removeListener('nutshell.resize',this.resize)
        post.removeListener('nutshell.resized',this.onResized)
        post.removeListener('session.merge',this.onSessionMerge)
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
        var _52_29_

        return this.limit(((_52_29_=this.sized) != null ? _52_29_ : nutshell.configInt('nutshell.height',10,1)))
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

        most = _k_.max(this.minHeight(),_k_.min(this.maxHeight(),this.cells.screen.t.rows() - 3))
        return _k_.clamp(this.minHeight(),most,rows)
    }

    nutshell.prototype["resize"] = function (rows)
    {
        var _69_20_

        this.sized = this.limit(rows)
        ;(ked != null ? (_69_20_=ked.session) != null ? _69_20_.set('nutshell▸height',this.sized) : undefined : undefined)
        return post.emit('redraw')
    }

    nutshell.prototype["onResized"] = function ()
    {
        var _72_30_

        return (ked != null ? (_72_30_=ked.session) != null ? _72_30_.set('nutshell▸height',this.sized) : undefined : undefined)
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
        var _85_20_

        this.setActive(true)
        this.show()
        if (focus)
        {
            this.prompt.grabFocus()
        }
        ;(ked != null ? (_85_20_=ked.session) != null ? _85_20_.set('nutshell▸active',true) : undefined : undefined)
        return post.emit('redraw')
    }

    nutshell.prototype["hide"] = function ()
    {
        var _90_19_, _91_20_

        if (this.prompt.hasFocus())
        {
            ;(ked != null ? (_90_19_=ked.editor) != null ? _90_19_.grabFocus() : undefined : undefined)
        }
        ;(ked != null ? (_91_20_=ked.session) != null ? _91_20_.set('nutshell▸active',this.active) : undefined : undefined)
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
        var s

        s = ked.session
        s.set('nutshell▸turns',this.turns.entries())
        s.set('nutshell▸draft',this.prompt.text())
        s.set('nutshell▸sent',this.lastSent)
        s.set('nutshell▸active',this.active)
        s.set('nutshell▸height',this.sized)
        return s.set('nutshell▸focus',(this.visible() && this.prompt.hasFocus()))
    }

    nutshell.prototype["restore"] = function ()
    {
        var draft, s, sized

        s = ked.session
        sized = s.get('nutshell▸height')
        if ((sized != null))
        {
            this.sized = parseInt(sized)
        }
        this.turns.setMsgs(s.get('nutshell▸turns'))
        draft = s.get('nutshell▸draft')
        if (_k_.isStr(draft))
        {
            this.prompt.state.loadLines(draft.split('\n'))
            this.prompt.toEnd()
        }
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

        text = cocoTools.cleanPrompt(this.prompt.text())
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
        post.emit('coco.prompt',text,{startTurn:true})
        lines = text.split('\n')
        if (!(typeof ked.coco.feeding === "function" ? ked.coco.feeding() : undefined))
        {
            post.emit('nutshell.message',lines[0],{symbol:'❯',body:((lines.length > 1 ? text : undefined))})
        }
        return this.prompt.setText('')
    }

    nutshell.prototype["layout"] = function (x, y, w, h)
    {
        nutshell.__super__.layout.call(this,x,y,w,h)
    
        var m, rows

        this.grip.layout(x,y,w,1)
        m = nutshell.MARGIN
        this.prompt.layout(x + m,y + h - 1,w - 2 * m,1)
        rows = this.prompt.rows(this.maxAutoExpandRows())
        rows = _k_.min(rows,_k_.max(1,h - 2))
        this.prompt.layout(x + m,y + h - rows,w - 2 * m,rows)
        this.turns.layout(x + m,y + 1,w - 2 * m,_k_.max(0,h - 1 - rows))
        return this.turns.scroll.layout(x + w - m,y + 1,m,_k_.max(0,h - 1 - rows))
    }

    nutshell.prototype["onKey"] = function (key, event)
    {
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
        var _201_32_

        if (this.hidden())
        {
            return
        }
        return ((_201_32_=(typeof this.prompt.onWheel === "function" ? this.prompt.onWheel(event) : undefined)) != null ? _201_32_ : this.turns.onWheel(event))
    }

    nutshell.prototype["draw"] = function ()
    {
        var py

        if (this.hidden() || this.collapsed())
        {
            return
        }
        this.cells.fill_rect(0,0,this.cells.cols - 1,this.cells.rows - 1,' ',this.color.bg,this.color.bg)
        this.cells.fill_row(0,0,this.cells.cols - 1,' ',this.color.frame,this.color.frame)
        this.grip.draw()
        this.turns.draw()
        this.turns.scroll.draw()
        py = this.prompt.cells.y - this.cells.y
        this.cells.fill_rect(0,py,this.cells.cols - 1,py + this.prompt.cells.rows - 1,' ',this.prompt.color.bg,this.prompt.color.bg)
        return this.prompt.draw()
    }

    return nutshell
})()

export default nutshell;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0c2hlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvbnV0c2hlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTs7T0FDQSxZQUFUOztPQUNTLGdCQUFSO09BQWtCLGFBQWxCOztPQUNRLFdBQVo7O09BQ1ksWUFBQTtPQUFNLGFBQUE7T0FBTyxXQUFBOzs7QUFFL0IsWUFBRDs7eUJBQVU7SUFPTixVQUFDLFdBQVE7YUFFVCxVQUFHOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztpREFFTyxPQUFPO1FBRWIsS0FBQyxZQUFZO1FBQ2IsS0FBQyxZQUFnQixNQUFPLE9BQU87UUFDL0IsS0FBQyxhQUFnQixPQUFPLE9BQU87UUFDL0IsS0FBQyxXQUFnQixLQUFPLE9BQU87UUFFL0IsS0FBQyxjQUFjLEtBQUMsS0FBSyxLQUFDLE9BQU8sS0FBQyxNQUFNLE9BQU8sS0FBQztRQUM1QyxLQUFDLGNBQWMsS0FBQyxPQUFPLEtBQUM7UUFFeEIsS0FBQyxTQUFTLEtBQVEsTUFBTSxTQUFTO1FBQ2pDLEtBQUMsU0FBUyxRQUFRLE1BQU0sU0FBUztRQUVqQyxLQUFLLEdBQUcsa0JBQW1CLEtBQUM7UUFDNUIsS0FBSyxHQUFHLGtCQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxtQkFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsZ0JBQW1CLEtBQUM7Ozt3QkFFaEMsNkJBQWdCOzt3QkFFd0MsaUJBQUEsT0FBUTs7bUJBQTVELElBQUksUUFBUSxJQUFJLFdBQVcsT0FBTzs7Ozt3QkFFdEM7O1FBRUksS0FBSyxlQUFlLGtCQUFtQixLQUFDO1FBQ3hDLEtBQUssZUFBZSxrQkFBbUIsS0FBQztRQUN4QyxLQUFLLGVBQWUsbUJBQW1CLEtBQUM7UUFDeEMsS0FBSyxlQUFlLGdCQUFtQixLQUFDO1FBQ3hDLEtBQUMsTUFBTTtlQUNQLEtBQUMsT0FBTzs7O3dCQUVaOztlQUFjLFNBQVMsVUFBVSxxQkFBcUIsRUFBRTs7O3dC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
