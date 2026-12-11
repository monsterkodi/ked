var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var nutshell

import kxk from "../../../kxk.js"
let post = kxk.post

import theme from "../../theme/theme.js"

import cocoTools from "../../util/cocoTools.js"

import view from "../base/view.js"

import turns from "./turns.js"
import prompt from "./prompt.js"


nutshell = (function ()
{
    _k_.extend(nutshell, view)
    nutshell["PROMPT_MAX"] = 6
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
        this["stop"] = this["stop"].bind(this)
        nutshell.__super__.constructor.call(this,screen,'nutshell')
        this.isVisible = false
        this.height = 10
        this.turns = new turns(screen,'nutshell_turns')
        this.prompt = new prompt(screen,'nutshell_prompt')
        this.mouseItems = [this.prompt,this.turns]
        this.wheelItems = [this.prompt,this.turns]
        this.setColor('bg',theme.nutshell.bg)
        this.setColor('frame',theme.nutshell.frame)
        post.on('nutshell.toggle',this.toggleActive)
    }

    nutshell.prototype["stop"] = function ()
    {
        post.removeListener('nutshell.toggle',this.toggleActive)
        this.turns.stop()
        return this.prompt.del()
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
        var _51_20_

        this.setActive(true)
        this.show()
        if (focus)
        {
            this.prompt.grabFocus()
        }
        ;(ked != null ? (_51_20_=ked.session) != null ? _51_20_.set('nutshell▸active',true) : undefined : undefined)
        return post.emit('redraw')
    }

    nutshell.prototype["hide"] = function ()
    {
        var _56_19_, _57_20_

        if (this.prompt.hasFocus())
        {
            ;(ked != null ? (_56_19_=ked.editor) != null ? _56_19_.grabFocus() : undefined : undefined)
        }
        ;(ked != null ? (_57_20_=ked.session) != null ? _57_20_.set('nutshell▸active',this.active) : undefined : undefined)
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

        m = nutshell.MARGIN
        this.prompt.layout(x + m,y + h - 1,w - 2 * m,1)
        rows = this.prompt.rows(nutshell.PROMPT_MAX)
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
        var _105_32_

        if (this.hidden())
        {
            return
        }
        return ((_105_32_=(typeof this.prompt.onWheel === "function" ? this.prompt.onWheel(event) : undefined)) != null ? _105_32_ : this.turns.onWheel(event))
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
        this.turns.draw()
        py = this.prompt.cells.y - this.cells.y
        this.cells.fill_rect(0,py,this.cells.cols - 1,py + this.prompt.cells.rows - 1,' ',this.prompt.color.bg,this.prompt.color.bg)
        return this.prompt.draw()
    }

    return nutshell
})()

export default nutshell;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0c2hlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvbnV0c2hlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTs7T0FDQSxZQUFUOztPQUNTLGdCQUFSOztPQUNRLFdBQVo7O09BQ1ksWUFBQTtPQUFNLGFBQUE7OztBQUV4QixZQUFEOzt5QkFBVTtJQU9OLFVBQUMsZUFBWTtJQUNiLFVBQUMsV0FBWTthQUViLFVBQUc7Ozs7Ozs7Ozs7aURBRU8sT0FBTztRQUViLEtBQUMsWUFBWTtRQUNiLEtBQUMsU0FBWTtRQUNiLEtBQUMsWUFBZ0IsTUFBTyxPQUFPO1FBQy9CLEtBQUMsYUFBZ0IsT0FBTyxPQUFPO1FBRS9CLEtBQUMsY0FBYyxLQUFDLE9BQU8sS0FBQztRQUN4QixLQUFDLGNBQWMsS0FBQyxPQUFPLEtBQUM7UUFFeEIsS0FBQyxTQUFTLEtBQVEsTUFBTSxTQUFTO1FBQ2pDLEtBQUMsU0FBUyxRQUFRLE1BQU0sU0FBUztRQUVqQyxLQUFLLEdBQUcsa0JBQWtCLEtBQUM7Ozt3QkFFL0I7O1FBRUksS0FBSyxlQUFlLGtCQUFrQixLQUFDO1FBQ3ZDLEtBQUMsTUFBTTtlQUNQLEtBQUMsT0FBTzs7O3dCQUVaOztZQUVPLEtBQUM7O1lBQVMsS0FBQyxVQUFVO1lBQVEsS0FBQzs7OztZQUNwQixLQUFDLE1BQU07O2VBQ3BCLEtBQUssS0FBSzs7O3dCQUVkLG9CQUFPOzs7O1FBRUgsS0FBQyxVQUFVO1FBQ1gsS0FBQztZQUNzQjs7WUFBdkIsS0FBQyxPQUFPOztVQUNSLHVCQUFBLElBQUssMkJBQVMsSUFBSSxrQkFBa0I7ZUFDcEMsS0FBSyxLQUFLOzs7d0JBRWQ7Ozs7WUFFZ0MsS0FBQyxPQUFPOztjQUFwQyx1QkFBQSxJQUFLLDBCQUFROztVQUNiLHVCQUFBLElBQUssMkJBQVMsSUFBSSxrQkFBa0IsS0FBQzs7Ozt3QkFHekM7O1lBQTRCLEtBQUM7O21CQUFaLEtBQUM7Ozs7d0JBRWxCLG1CQUFNOztRQUVGLEtBQUMsTUFBTTtlQUNQLEtBQUMsT0FBTyxRQUFROzs7d0JBRXBCLHFCQUFROztRQUVKLEtBQUMsT0FBTyxPQUFPO2VBQ2YsS0FBSyxLQUFLOzs7d0JBRWQ7Ozs7UUFFSSxPQUFPLFVBQVUsWUFBWSxLQUFDLE9BQU87c0JBQzFCOzs7O2NBQzhDLGNBQUEsSUFBSzs7bUJBQTVELEtBQUssS0FBSyxXQUFVLE1BQU07O1lBQ2lDLFNBQVEsS0FBQzs7bUJBQXBFLEtBQUssS0FBSyxXQUFVLEtBQUs7O1FBRTNCLEtBQUMsV0FBVztRQUNaLEtBQUssS0FBSyxjQUFjLE1BQUssVUFBVTtRQUN2QyxRQUFRLEtBQUssTUFBTTtRQUNuQixLQUFLLEtBQUssbUJBQW1CLE1BQU0sSUFBRyxPQUFPLElBQUksT0FBTSxNQUFNLFNBQVMsSUFBSSxPQUFPO2VBQ2pGLEtBQUMsT0FBTyxRQUFROzs7d0JBRXBCLHFCQUFRLEdBQUUsR0FBRSxHQUFFOzs0Q0FFSixFQUFFLEVBQUUsRUFBRTs7OztRQUVaLElBQUksU0FBUztRQUNiLEtBQUMsT0FBTyxPQUFPLElBQUUsRUFBRSxJQUFFLElBQUUsRUFBRSxJQUFFLElBQUUsRUFBRTtRQUMvQixPQUFPLEtBQUMsT0FBTyxLQUFLLFNBQVM7UUFDN0IsZUFBVyxhQUFTLEVBQUUsSUFBRTtRQUV4QixLQUFDLE9BQU8sT0FBTyxJQUFFLEVBQUUsSUFBRSxJQUFFLEtBQUssSUFBRSxJQUFFLEVBQUU7ZUFDbEMsS0FBQyxNQUFNLE9BQVEsSUFBRSxFQUFFLElBQUUsRUFBRSxJQUFFLElBQUUsVUFBTSxFQUFFLElBQUUsSUFBRTs7O3dCQUUzQyxvQkFBTyxLQUFJOzthQUVFLEtBQUMsT0FBTzs7OztlQUNqQixLQUFDLE9BQU8sTUFBTSxJQUFJOzs7d0JBRXRCLHNCQUFTOzs7O1lBRUEsS0FBQzs7OztrQ0FDTixLQUFDLE9BQU8seUJBQVIsS0FBQyxPQUFPLFFBQVMsMENBQVMsS0FBQyxNQUFNLFFBQVE7Ozt3QkFFN0M7Ozs7WUFFUyxLQUFDLFlBQVksS0FBQzs7OztRQUVuQixLQUFDLE1BQU0sVUFBVSxFQUFFLEVBQUUsS0FBQyxNQUFNLE9BQUssRUFBRSxLQUFDLE1BQU0sT0FBSyxFQUFFLElBQUksS0FBQyxNQUFNLEdBQUcsS0FBQyxNQUFNO1FBQ3RFLEtBQUMsTUFBTSxTQUFVLEVBQUUsRUFBRSxLQUFDLE1BQU0sT0FBSyxFQUFFLElBQUksS0FBQyxNQUFNLE1BQU0sS0FBQyxNQUFNO1FBQzNELEtBQUMsTUFBTTtRQUNQLEtBQUssS0FBQyxPQUFPLE1BQU0sSUFBSSxLQUFDLE1BQU07UUFDOUIsS0FBQyxNQUFNLFVBQVUsRUFBRSxHQUFHLEtBQUMsTUFBTSxPQUFLLEVBQUUsS0FBRyxLQUFDLE9BQU8sTUFBTSxPQUFLLEVBQUUsSUFBSSxLQUFDLE9BQU8sTUFBTSxHQUFHLEtBQUMsT0FBTyxNQUFNO2VBQy9GLEtBQUMsT0FBTzs7O1dBN0dmOzs7ZUErR00ifQ==
