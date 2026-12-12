var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }}

var nutshell

import kxk from "../../../kxk.js"
let post = kxk.post

import theme from "../../theme/theme.js"

import cocoTools from "../../util/cocoTools.js"
import config from "../../util/config.js"

import view from "../base/view.js"

import resizer from "../base/resizer.js"

import turns from "./turns.js"
import prompt from "./prompt.js"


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
        this["onResizer"] = this["onResizer"].bind(this)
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
        this.resizer = new resizer(this.screen,'nutshell_resizer','horizontal')
        this.resizer.on('resize',this.onResizer)
        this.mouseItems = [this.resizer,this.prompt,this.turns]
        this.wheelItems = [this.prompt,this.turns]
        this.setColor('bg',theme.nutshell.bg)
        this.setColor('frame',theme.nutshell.frame)
        post.on('nutshell.toggle',this.toggleActive)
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
        var _48_29_

        return this.limit(((_48_29_=this.sized) != null ? _48_29_ : nutshell.configInt('nutshell.height',10,1)))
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
        var _65_20_

        this.sized = this.limit(rows)
        ;(ked != null ? (_65_20_=ked.session) != null ? _65_20_.set('nutshell▸height',this.sized) : undefined : undefined)
        return post.emit('redraw')
    }

    nutshell.prototype["onResizer"] = function (cell)
    {
        return this.resize(this.cells.screen.t.rows() - (this.resizer.cells.y + cell[1]))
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
        var _81_20_

        this.setActive(true)
        this.show()
        if (focus)
        {
            this.prompt.grabFocus()
        }
        ;(ked != null ? (_81_20_=ked.session) != null ? _81_20_.set('nutshell▸active',true) : undefined : undefined)
        return post.emit('redraw')
    }

    nutshell.prototype["hide"] = function ()
    {
        var _86_19_, _87_20_

        if (this.prompt.hasFocus())
        {
            ;(ked != null ? (_86_19_=ked.editor) != null ? _86_19_.grabFocus() : undefined : undefined)
        }
        ;(ked != null ? (_87_20_=ked.session) != null ? _87_20_.set('nutshell▸active',this.active) : undefined : undefined)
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

        this.resizer.layout(x,y,w,1)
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
        var _202_32_

        if (this.hidden())
        {
            return
        }
        return ((_202_32_=(typeof this.prompt.onWheel === "function" ? this.prompt.onWheel(event) : undefined)) != null ? _202_32_ : this.turns.onWheel(event))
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
        this.resizer.draw()
        this.turns.draw()
        py = this.prompt.cells.y - this.cells.y
        this.cells.fill_rect(0,py,this.cells.cols - 1,py + this.prompt.cells.rows - 1,' ',this.prompt.color.bg,this.prompt.color.bg)
        return this.prompt.draw()
    }

    return nutshell
})()

export default nutshell;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0c2hlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvbnV0c2hlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTs7T0FDQSxZQUFUOztPQUNTLGdCQUFSO09BQWtCLGFBQWxCOztPQUNRLFdBQVo7O09BQ1ksY0FBWjs7T0FDWSxZQUFBO09BQU0sYUFBQTs7O0FBRXhCLFlBQUQ7O3lCQUFVO0lBS04sVUFBQyxXQUFRO2FBRVQsVUFBSTs7UUFBRDs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7aURBRU8sS0FBQyxPQUFPO1FBRWQsS0FBQyxZQUFZO1FBQ2IsS0FBQyxZQUFnQixNQUFPLEtBQUMsT0FBTztRQUNoQyxLQUFDLGFBQWdCLE9BQU8sS0FBQyxPQUFPO1FBQ2hDLEtBQUMsY0FBZ0IsUUFBUSxLQUFDLE9BQU8sbUJBQW1CO1FBQ3BELEtBQUMsUUFBUSxHQUFHLFNBQVMsS0FBQztRQUV0QixLQUFDLGNBQWMsS0FBQyxRQUFRLEtBQUMsT0FBTyxLQUFDO1FBQ2pDLEtBQUMsY0FBYyxLQUFDLE9BQU8sS0FBQztRQUV4QixLQUFDLFNBQVMsS0FBUSxNQUFNLFNBQVM7UUFDakMsS0FBQyxTQUFTLFFBQVEsTUFBTSxTQUFTO1FBRWpDLEtBQUssR0FBRyxrQkFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsZ0JBQW1CLEtBQUM7Ozt3QkFFaEMsNkJBQWdCOzt3QkFFd0MsaUJBQUEsT0FBUTs7bUJBQTVELElBQUksUUFBUSxJQUFJLFdBQVcsT0FBTzs7Ozt3QkFFdEM7O1FBRUksS0FBSyxlQUFlLGtCQUFtQixLQUFDO1FBQ3hDLEtBQUssZUFBZSxnQkFBbUIsS0FBQztRQUN4QyxLQUFDLE1BQU07ZUFDUCxLQUFDLE9BQU87Ozt3QkFFWjs7ZUFBYyxTQUFTLFVBQVUscUJBQXFCLEVBQUU7Ozt3QkFDeEQ7O2VBQWMsU0FBUyxVQUFVLHFCQUFxQixTQUFTOzs7d0JBQy9EOztlQUFzQixTQUFTLFVBQVUsNkJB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
