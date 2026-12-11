var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, clamp: function (l,h,v) { var ll = Math.min(l,h), hh = Math.max(l,h); if (!_k_.isNum(v)) { v = ll }; if (v < ll) { v = ll }; if (v > hh) { v = hh }; if (!_k_.isNum(v)) { v = ll }; return v }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }}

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
        this["raise"] = this["raise"].bind(this)
        this["toggleActive"] = this["toggleActive"].bind(this)
        this["maxAutoExpandRows"] = this["maxAutoExpandRows"].bind(this)
        this["onResized"] = this["onResized"].bind(this)
        this["resize"] = this["resize"].bind(this)
        this["height"] = this["height"].bind(this)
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

    nutshell.prototype["height"] = function ()
    {
        var _43_22_

        return ((_43_22_=this.sized) != null ? _43_22_ : nutshell.configInt('nutshell.height',10,3))
    }

    nutshell.prototype["resize"] = function (rows)
    {
        var half, _49_20_

        half = parseInt(this.cells.screen.t.rows() / 2)
        this.sized = _k_.clamp(3,_k_.max(3,half),rows)
        ;(ked != null ? (_49_20_=ked.session) != null ? _49_20_.set('nutshell▸height',this.sized) : undefined : undefined)
        return post.emit('redraw')
    }

    nutshell.prototype["onResized"] = function ()
    {
        var _52_30_

        return (ked != null ? (_52_30_=ked.session) != null ? _52_30_.set('nutshell▸height',this.sized) : undefined : undefined)
    }

    nutshell.prototype["maxAutoExpandRows"] = function ()
    {
        return nutshell.configInt('nutshell.maxAutoExpandRows',6,1)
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
        var _73_20_

        this.setActive(true)
        this.show()
        if (focus)
        {
            this.prompt.grabFocus()
        }
        ;(ked != null ? (_73_20_=ked.session) != null ? _73_20_.set('nutshell▸active',true) : undefined : undefined)
        return post.emit('redraw')
    }

    nutshell.prototype["hide"] = function ()
    {
        var _78_19_, _79_20_

        if (this.prompt.hasFocus())
        {
            ;(ked != null ? (_78_19_=ked.editor) != null ? _78_19_.grabFocus() : undefined : undefined)
        }
        ;(ked != null ? (_79_20_=ked.session) != null ? _79_20_.set('nutshell▸active',this.active) : undefined : undefined)
        return nutshell.__super__.hide.call(this)
    }

    nutshell.prototype["showIfActive"] = function ()
    {
        if (this.active)
        {
            return this.show()
        }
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
        return this.prompt.onKey(key,event)
    }

    nutshell.prototype["onWheel"] = function (event)
    {
        var _129_32_

        if (this.hidden())
        {
            return
        }
        return ((_129_32_=(typeof this.prompt.onWheel === "function" ? this.prompt.onWheel(event) : undefined)) != null ? _129_32_ : this.turns.onWheel(event))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0c2hlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvbnV0c2hlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTs7T0FDQSxZQUFUOztPQUNTLGdCQUFSO09BQWtCLGFBQWxCOztPQUNRLFdBQVo7O09BQ1ksWUFBQTtPQUFNLGFBQUE7T0FBTyxXQUFBOzs7QUFFL0IsWUFBRDs7eUJBQVU7SUFPTixVQUFDLFdBQVE7YUFFVCxVQUFHOzs7Ozs7Ozs7Ozs7OztpREFFTyxPQUFPO1FBRWIsS0FBQyxZQUFZO1FBQ2IsS0FBQyxZQUFlLE1BQU8sT0FBTztRQUM5QixLQUFDLGFBQWdCLE9BQU8sT0FBTztRQUMvQixLQUFDLFdBQWdCLEtBQU8sT0FBTztRQUUvQixLQUFDLGNBQWMsS0FBQyxLQUFLLEtBQUMsT0FBTyxLQUFDO1FBQzlCLEtBQUMsY0FBYyxLQUFDLE9BQU8sS0FBQztRQUV4QixLQUFDLFNBQVMsS0FBUSxNQUFNLFNBQVM7UUFDakMsS0FBQyxTQUFTLFFBQVEsTUFBTSxTQUFTO1FBRWpDLEtBQUssR0FBRyxrQkFBbUIsS0FBQztRQUM1QixLQUFLLEdBQUcsa0JBQW1CLEtBQUM7UUFDNUIsS0FBSyxHQUFHLG1CQUFtQixLQUFDOzs7d0JBRWhDOztRQUVJLEtBQUssZUFBZSxrQkFBbUIsS0FBQztRQUN4QyxLQUFLLGVBQWUsa0JBQW1CLEtBQUM7UUFDeEMsS0FBSyxlQUFlLG1CQUFtQixLQUFDO1FBQ3hDLEtBQUMsTUFBTTtlQUNQLEtBQUMsT0FBTzs7O3dCQUVaOzs7O3lCQUFXLEtBQUMsMkJBQVEsU0FBUyxVQUFVLGtCQUFrQixHQUFHOzs7d0JBRTVELHFCQUFROzs7O1FBRUosZ0JBQWEsS0FBQyxNQUFNLE9BQU8sRUFBRSxTQUFPO1FBQ3BDLEtBQUMsa0JBQWMsVUFBTSxFQUFFLE1BQU07VUFDN0IsdUJBQUEsSUFBSywyQkFBUyxJQUFJLGtCQUFrQixLQUFDO2VBQ3JDLEtBQUssS0FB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
