var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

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
        this["onKey"] = this["onKey"].bind(this)
        this["send"] = this["send"].bind(this)
        this["append"] = this["append"].bind(this)
        this["fill"] = this["fill"].bind(this)
        this["open"] = this["open"].bind(this)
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
        nutshell.__super__.constructor.call(this,screen,'nutshell')
        this.isVisible = false
        this.turns = new turns(screen,'nutshell_turns')
        this.prompt = new prompt(screen,'nutshell_prompt')
        this.grip = new grip(screen,'nutshell_grip')
        this.mouseItems = [this.grip,this.prompt,this.turns]
        this.wheelItems = [this.prompt,this.turns]
        this.setColor('bg',theme.nutshell.bg)
        this.setColor('frame',theme.nutshell.frame)
        post.on('nutshell.toggle',this.toggleActive)
        post.on('nutshell.resize',this.resize)
        post.on('nutshell.resized',this.onResized)
    }

    nutshell.prototype["stop"] = function ()
    {
        post.removeListener('nutshell.toggle',this.toggleActive)
        post.removeListener('nutshell.resize',this.resize)
        post.removeListener('nutshell.resized',this.onResized)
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
        var _46_29_

        return this.limit(((_46_29_=this.sized) != null ? _46_29_ : nutshell.configInt('nutshell.height',10,1)))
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
        var _63_20_

        this.sized = this.limit(rows)
        ;(ked != null ? (_63_20_=ked.session) != null ? _63_20_.set('nutshell▸height',this.sized) : undefined : undefined)
        return post.emit('redraw')
    }

    nutshell.prototype["onResized"] = function ()
    {
        var _66_30_

        return (ked != null ? (_66_30_=ked.session) != null ? _66_30_.set('nutshell▸height',this.sized) : undefined : undefined)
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
        var _79_20_

        this.setActive(true)
        this.show()
        if (focus)
        {
            this.prompt.grabFocus()
        }
        ;(ked != null ? (_79_20_=ked.session) != null ? _79_20_.set('nutshell▸active',true) : undefined : undefined)
        return post.emit('redraw')
    }

    nutshell.prototype["hide"] = function ()
    {
        var _84_19_, _85_20_

        if (this.prompt.hasFocus())
        {
            ;(ked != null ? (_84_19_=ked.editor) != null ? _84_19_.grabFocus() : undefined : undefined)
        }
        ;(ked != null ? (_85_20_=ked.session) != null ? _85_20_.set('nutshell▸active',this.active) : undefined : undefined)
        return nutshell.__super__.hide.call(this)
    }

    nutshell.prototype["showIfActive"] = function ()
    {
        if (this.active)
        {
            return this.show()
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
        post.emit('nutshell.message',lines[0],{symbol:'❯',body:((lines.length > 1 ? text : undefined))})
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
        return this.turns.layout(x + m,y + 1,w - 2 * m,_k_.max(0,h - 1 - rows))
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
        return this.prompt.onKey(key,event)
    }

    nutshell.prototype["onWheel"] = function (event)
    {
        var _145_32_

        if (this.hidden())
        {
            return
        }
        return ((_145_32_=(typeof this.prompt.onWheel === "function" ? this.prompt.onWheel(event) : undefined)) != null ? _145_32_ : this.turns.onWheel(event))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0c2hlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvbnV0c2hlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTs7T0FDQSxZQUFUOztPQUNTLGdCQUFSO09BQWtCLGFBQWxCOztPQUNRLFdBQVo7O09BQ1ksWUFBQTtPQUFNLGFBQUE7T0FBTyxXQUFBOzs7QUFFL0IsWUFBRDs7eUJBQVU7SUFPTixVQUFDLFdBQVE7YUFFVCxVQUFHOzs7Ozs7Ozs7Ozs7Ozs7Ozs7aURBRU8sT0FBTztRQUViLEtBQUMsWUFBWTtRQUNiLEtBQUMsWUFBZ0IsTUFBTyxPQUFPO1FBQy9CLEtBQUMsYUFBZ0IsT0FBTyxPQUFPO1FBQy9CLEtBQUMsV0FBZ0IsS0FBTyxPQUFPO1FBRS9CLEtBQUMsY0FBYyxLQUFDLEtBQUssS0FBQyxPQUFPLEtBQUM7UUFDOUIsS0FBQyxjQUFjLEtBQUMsT0FBTyxLQUFDO1FBRXhCLEtBQUMsU0FBUyxLQUFRLE1BQU0sU0FBUztRQUNqQyxLQUFDLFNBQVMsUUFBUSxNQUFNLFNBQVM7UUFFakMsS0FBSyxHQUFHLGtCQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxrQkFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsbUJBQW1CLEtBQUM7Ozt3QkFFaEM7O1FBRUksS0FBSyxlQUFlLGtCQUFtQixLQUFDO1FBQ3hDLEtBQUssZUFBZSxrQkFBbUIsS0FBQztRQUN4QyxLQUFLLGVBQWUsbUJBQW1CLEtBQUM7UUFDeEMsS0FBQyxNQUFNO2VBQ1AsS0FBQyxPQUFPOzs7d0JBRVo7O2VBQWMsU0FBUyxVQUFVLHFCQUFxQixFQUFFOzs7d0JBQ3hEOztlQUFjLFNBQVMsVUFBVSxxQkFBcUIsU0FBUzs7O3dCQUMvRDs7ZUFBc0IsU0FBUyxVQUFVLDZCQUE2QixTQUFTOzs7d0JBQy9FOzs7O2VBQVcsS0FBQyxnQkFBTSxLQUFDLDJCQUFRLFNBQVMsVUFBVSxrQkFBa0IsR0FBRzs7O0lBRW5FLFVBQUMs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
