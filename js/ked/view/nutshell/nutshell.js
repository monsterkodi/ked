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
        this["onResized"] = this["onResized"].bind(this)
        this["resize"] = this["resize"].bind(this)
        this["limit"] = this["limit"].bind(this)
        this["height"] = this["height"].bind(this)
        this["maxAutoExpandRows"] = this["maxAutoExpandRows"].bind(this)
        this["maxHeight"] = this["maxHeight"].bind(this)
        this["minHeight"] = this["minHeight"].bind(this)
        this["stop"] = this["stop"].bind(this)
        this["onSessionMerge"] = this["onSessionMerge"].bind(this)
        nutshell.__super__.constructor.call(this,this.screen,'nutshell')
        this.isVisible = false
        this.turns = new turns(this.screen,'nutshell_turns')
        this.prompt = new prompt(this.screen,'nutshell_prompt')
        this.grip = new grip(this.screen,'nutshell_grip')
        this.mouseItems = [this.grip,this.prompt,this.turns]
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
            post.emit('nutshell.message',lines[0],{type:'ask',body:((lines.length > 1 ? text : undefined))})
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
        return this.turns.layout(x + m,y + 1,w - m,_k_.max(0,h - 1 - rows))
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
        var _206_32_

        if (this.hidden())
        {
            return
        }
        return ((_206_32_=(typeof this.prompt.onWheel === "function" ? this.prompt.onWheel(event) : undefined)) != null ? _206_32_ : this.turns.onWheel(event))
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
        py = this.prompt.cells.y - this.cells.y
        this.cells.fill_rect(0,py,this.cells.cols - 1,py + this.prompt.cells.rows - 1,' ',this.prompt.color.bg,this.prompt.color.bg)
        return this.prompt.draw()
    }

    return nutshell
})()

export default nutshell;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0c2hlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvbnV0c2hlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTs7T0FDQSxZQUFUOztPQUNTLGdCQUFSO09BQWtCLGFBQWxCOztPQUNRLFdBQVo7O09BQ1ksWUFBQTtPQUFNLGFBQUE7T0FBTyxXQUFBOzs7QUFFL0IsWUFBRDs7eUJBQVU7SUFPTixVQUFDLFdBQVE7YUFFVCxVQUFJOztRQUFEOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztpREFFTyxLQUFDLE9BQU87UUFFZCxLQUFDLFlBQVk7UUFDYixLQUFDLFlBQWdCLE1BQU8sS0FBQyxPQUFPO1FBQ2hDLEtBQUMsYUFBZ0IsT0FBTyxLQUFDLE9BQU87UUFDaEMsS0FBQyxXQUFnQixLQUFPLEtBQUMsT0FBTztRQUVoQyxLQUFDLGNBQWMsS0FBQyxLQUFLLEtBQUMsT0FBTyxLQUFDO1FBQzlCLEtBQUMsY0FBYyxLQUFDLE9BQU8sS0FBQztRQUV4QixLQUFDLFNBQVMsS0FBUSxNQUFNLFNBQVM7UUFDakMsS0FBQyxTQUFTLFFBQVEsTUFBTSxTQUFTO1FBRWpDLEtBQUssR0FBRyxrQkFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsa0JBQW1CLEtBQUM7UUFDNUIsS0FBSyxHQUFHLG1CQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxnQkFBbUIsS0FBQzs7O3dCQUVoQyw2QkFBZ0I7O3dCQUV3QyxpQkFBQSxPQUFROzttQkFBNUQsSUFBSSxRQUFRLElBQUksV0FBVyxPQUFPOzs7O3dCQUV0Qzs7UUFFSSxLQUFLLGVBQWUsa0JBQW1CLEtBQUM7UUFDeEMsS0FBSyxlQUFlLGtCQUFtQixLQUFDO1FBQ3hDLEtBQUssZUFBZSxtQkFBbUIsS0FBQztRQUN4QyxLQUFLLGVBQWUsZ0JBQW1CLEtBQUM7UUFDeEMsS0FBQyxNQUFNO2VBQ1AsS0FBQyxPQUFPOzs7d0JBRVo7O2VBQWMsU0FBUyxVQUFVLHFCQUFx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
