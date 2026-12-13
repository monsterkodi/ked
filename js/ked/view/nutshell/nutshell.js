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
        var _43_29_

        return this.limit(((_43_29_=this.sized) != null ? _43_29_ : nutshell.configInt('nutshell.height',10,1)))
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
        var _60_20_

        this.sized = this.limit(rows)
        ;(ked != null ? (_60_20_=ked.session) != null ? _60_20_.set('nutshell▸height',this.sized) : undefined : undefined)
        return post.emit('redraw')
    }

    nutshell.prototype["onResizer"] = function (cell)
    {
        delete this.unmaxed
        return this.resize(this.cells.screen.t.rows() - (this.resizer.cells.y + cell[1]))
    }

    nutshell.prototype["toggleMaximized"] = function ()
    {
        var full, rows, _72_28_

        full = this.limit(Infinity)
        if (this.height() >= full)
        {
            rows = ((_72_28_=this.unmaxed) != null ? _72_28_ : nutshell.configInt('nutshell.height',10,1))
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
        var _90_20_

        this.setActive(true)
        this.show()
        if (focus)
        {
            this.prompt.grabFocus()
        }
        ;(ked != null ? (_90_20_=ked.session) != null ? _90_20_.set('nutshell▸active',true) : undefined : undefined)
        return post.emit('redraw')
    }

    nutshell.prototype["hide"] = function ()
    {
        var _95_19_, _96_20_

        if (this.prompt.hasFocus())
        {
            ;(ked != null ? (_95_19_=ked.editor) != null ? _95_19_.grabFocus() : undefined : undefined)
        }
        ;(ked != null ? (_96_20_=ked.session) != null ? _96_20_.set('nutshell▸active',this.active) : undefined : undefined)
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

        text = cocoTools.hexPrivate(cocoTools.cleanPrompt(this.prompt.text()))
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
    
        var px, rows

        this.resizer.layout(x,y,w,1)
        px = 1 + turns.INDENT
        this.prompt.layout(x + px,y + h - 1,w - px - 1,1)
        rows = this.prompt.rows(this.maxAutoExpandRows())
        rows = _k_.min(rows,_k_.max(1,h - 2))
        this.prompt.layout(x + px,y + h - rows,w - px - 1,rows)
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
        var _211_32_

        if (this.hidden())
        {
            return
        }
        return ((_211_32_=(typeof this.prompt.onWheel === "function" ? this.prompt.onWheel(event) : undefined)) != null ? _211_32_ : this.turns.onWheel(event))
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
        this.turns.draw()
        py = this.prompt.cells.y - this.cells.y
        bg = this.prompt.bgColor()
        this.cells.fill_rect(0,py,this.cells.cols - 1,py + this.prompt.cells.rows - 1,' ',bg,bg)
        return this.prompt.draw()
    }

    return nutshell
})()

export default nutshell;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0c2hlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvbnV0c2hlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTs7T0FDQSxZQUFUOztPQUNTLGdCQUFSO09BQWtCLGFBQWxCOztPQUNRLFdBQVo7O09BQ1ksY0FBWjs7T0FDWSxZQUFBO09BQU0sYUFBQTs7O0FBRXhCLFlBQUQ7O3lCQUFVO2FBRU4sVUFBSTs7UUFBRDs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O2lEQUVPLEtBQUMsT0FBTztRQUVkLEtBQUMsWUFBWTtRQUNiLEtBQUMsWUFBZ0IsTUFBUSxLQUFDLE9BQU87UUFDakMsS0FBQyxhQUFnQixPQUFRLEtBQUMsT0FBTztRQUNqQyxLQUFDLGNBQWdCLFFBQVEsS0FBQyxPQUFPLG1CQUFtQjtRQUNwRCxLQUFDLFFBQVEsR0FBRyxTQUFTLEtBQUM7UUFFdEIsS0FBQyxjQUFjLEtBQUMsUUFBUSxLQUFDLE9BQU8sS0FBQztRQUNqQyxLQUFDLGNBQWMsS0FBQyxPQUFPLEtBQUM7UUFFeEIsS0FBQyxTQUFTLEtBQVEsTUFBTSxTQUFTO1FBQ2pDLEtBQUMsU0FBUyxRQUFRLE1BQU0sU0FBUztRQUVqQyxLQUFLLEdBQUcsa0JBQWtCLEtBQUM7UUFDM0IsS0FBSyxHQUFHLGdCQUFrQixLQUFDOzs7d0JBRS9CLDZCQUFnQjs7d0JBRXdDLGlCQUFBLE9BQVE7O21CQUE1RCxJQUFJLFFBQVEsSUFBSSxXQUFXLE9BQU87Ozs7d0JBRXRDOztRQUVJLEtBQUssZUFBZSxrQkFBa0IsS0FBQztRQUN2QyxLQUFLLGVBQWUsZ0JBQWtCLEtBQUM7UUFDdkMsS0FBQyxNQUFNO2VBQ1AsS0FBQyxPQUFPOzs7d0JBRVo7O2VBQWMsU0FBUyxVQUFVLHFCQUFxQixFQUFFOzs7d0JBQ3hEOztlQUFjLFNBQVMsVUFBVSxxQkFBcUIsU0FBUzs7O3dCQUMvRDs7ZUFBc0IsU0FBUyxVQUFVLDZCQUE2QixTQUFTOzs7d0JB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
