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
        var _135_32_

        if (this.hidden())
        {
            return
        }
        return ((_135_32_=(typeof this.prompt.onWheel === "function" ? this.prompt.onWheel(event) : undefined)) != null ? _135_32_ : this.turns.onWheel(event))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0c2hlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvbnV0c2hlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTs7T0FDQSxZQUFUOztPQUNTLGdCQUFSO09BQWtCLGFBQWxCOztPQUNRLFdBQVo7O09BQ1ksWUFBQTtPQUFNLGFBQUE7T0FBTyxXQUFBOzs7QUFFL0IsWUFBRDs7eUJBQVU7SUFPTixVQUFDLFdBQVE7YUFFVCxVQUFHOzs7Ozs7Ozs7Ozs7Ozs7OztpREFFTyxPQUFPO1FBRWIsS0FBQyxZQUFZO1FBQ2IsS0FBQyxZQUFnQixNQUFPLE9BQU87UUFDL0IsS0FBQyxhQUFnQixPQUFPLE9BQU87UUFDL0IsS0FBQyxXQUFnQixLQUFPLE9BQU87UUFFL0IsS0FBQyxjQUFjLEtBQUMsS0FBSyxLQUFDLE9BQU8sS0FBQztRQUM5QixLQUFDLGNBQWMsS0FBQyxPQUFPLEtBQUM7UUFFeEIsS0FBQyxTQUFTLEtBQVEsTUFBTSxTQUFTO1FBQ2pDLEtBQUMsU0FBUyxRQUFRLE1BQU0sU0FBUztRQUVqQyxLQUFLLEdBQUcsa0JBQW1CLEtBQUM7UUFDNUIsS0FBSyxHQUFHLGtCQUFtQixLQUFDO1FBQzVCLEtBQUssR0FBRyxtQkFBbUIsS0FBQzs7O3dCQUVoQzs7UUFFSSxLQUFLLGVBQWUsa0JBQW1CLEtBQUM7UUFDeEMsS0FBSyxlQUFlLGtCQUFtQixLQUFDO1FBQ3hDLEtBQUssZUFBZSxtQkFBbUIsS0FBQztRQUN4QyxLQUFDLE1BQU07ZUFDUCxLQUFDLE9BQU87Ozt3QkFFWjs7ZUFBYyxTQUFTLFVBQVUscUJBQXFCLEVBQUU7Ozt3QkFDeEQ7O2VBQWMsU0FBUyxVQUFVLHFCQUFxQixTQUFTOzs7d0JBQy9EOztlQUFzQixTQUFTLFVBQVUsNkJBQTZCLFNBQVM7Ozt3QkFDL0U7Ozs7ZUFBVyxLQUFDLGdCQUFNLEtBQUMsMkJBQVEsU0FBUyxVQUFVLGtCQUFrQixHQUFHOzs7SUFFbkUsVUFBQyx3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
