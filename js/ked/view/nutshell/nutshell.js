var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var nutshell

import kxk from "../../../kxk.js"
let post = kxk.post

import theme from "../../theme/theme.js"

import view from "../base/view.js"

import turns from "./turns.js"


nutshell = (function ()
{
    _k_.extend(nutshell, view)
    function nutshell (screen)
    {
        this["onWheel"] = this["onWheel"].bind(this)
        this["toggleActive"] = this["toggleActive"].bind(this)
        this["stop"] = this["stop"].bind(this)
        nutshell.__super__.constructor.call(this,screen,'nutshell')
        this.isVisible = false
        this.height = 10
        this.turns = new turns(screen,'nutshell_turns')
        this.mouseItems = [this.turns]
        this.wheelItems = [this.turns]
        this.setColor('bg',theme.nutshell.bg)
        this.setColor('frame',theme.nutshell.frame)
        post.on('nutshell.toggle',this.toggleActive)
    }

    nutshell.prototype["stop"] = function ()
    {
        post.removeListener('nutshell.toggle',this.toggleActive)
        return this.turns.stop()
    }

    nutshell.prototype["toggleActive"] = function ()
    {
        var _38_20_

        if (this.active)
        {
            this.setActive(false)
            this.hide()
        }
        else
        {
            this.setActive(true)
            this.show()
        }
        ;(ked != null ? (_38_20_=ked.session) != null ? _38_20_.set('nutshell▸active',this.active) : undefined : undefined)
        return post.emit('redraw')
    }

    nutshell.prototype["showIfActive"] = function ()
    {
        if (this.active)
        {
            return this.show()
        }
    }

    nutshell.prototype["layout"] = function (x, y, w, h)
    {
        nutshell.__super__.layout.call(this,x,y,w,h)
    
        return this.turns.layout(x,y + 1,w,_k_.max(0,h - 1))
    }

    nutshell.prototype["onWheel"] = function (event)
    {
        if (this.hidden())
        {
            return
        }
        return this.turns.onWheel(event)
    }

    nutshell.prototype["draw"] = function ()
    {
        if (this.hidden() || this.collapsed())
        {
            return
        }
        this.cells.fill_rect(0,0,this.cells.cols - 1,this.cells.rows - 1,' ',this.color.bg,this.color.bg)
        this.cells.fill_row(0,0,this.cells.cols - 1,' ',this.color.frame,this.color.frame)
        return this.turns.draw()
    }

    return nutshell
})()

export default nutshell;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibnV0c2hlbGwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL3ZpZXcvbnV0c2hlbGwvbnV0c2hlbGwua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFhLFVBQUE7SUFBTTs7T0FDQSxZQUFUOztPQUNTLFdBQVo7O09BQ1ksWUFBQTs7O0FBRWxCLFlBQUQ7O3lCQUFVO2FBT04sVUFBRzs7Ozs7aURBRU8sT0FBTztRQUViLEtBQUMsWUFBWTtRQUNiLEtBQUMsU0FBWTtRQUNiLEtBQUMsWUFBZ0IsTUFBTSxPQUFPO1FBRTlCLEtBQUMsY0FBYyxLQUFDO1FBQ2hCLEtBQUMsY0FBYyxLQUFDO1FBRWhCLEtBQUMsU0FBUyxLQUFRLE1BQU0sU0FBUztRQUNqQyxLQUFDLFNBQVMsUUFBUSxNQUFNLFNBQVM7UUFFakMsS0FBSyxHQUFHLGtCQUFrQixLQUFDOzs7d0JBRS9COztRQUVJLEtBQUssZUFBZSxrQkFBa0IsS0FBQztlQUN2QyxLQUFDLE1BQU07Ozt3QkFFWDs7OztZQUVPLEtBQUM7O1lBQVMsS0FBQyxVQUFVO1lBQVEsS0FBQzs7OztZQUNwQixLQUFDLFVBQVU7WUFBUSxLQUFDOztVQUNqQyx1QkFBQSxJQUFLLDJCQUFTLElBQUksa0JBQWtCLEtBQUM7ZUFDckMsS0FBSyxLQUFLOzs7d0JBRWQ7O1lBQTRCLEtBQUM7O21CQUFaLEtBQUM7Ozs7d0JBRWxCLHFCQUFRLEdBQUUsR0FBRSxHQUFFOzs0Q0FFSixFQUFFLEVBQUUsRUFBRTs7ZUFDWixLQUFDLE1BQU0sT0FBTyxFQUFFLElBQUUsRUFBRSxVQUFNLEVBQUUsSUFBRTs7O3dCQUVsQyxzQkFBUzs7WUFFQSxLQUFDOzs7O2VBQ04sS0FBQyxNQUFNLFFBQVE7Ozt3QkFFbkI7O1lBRVMsS0FBQyxZQUFZLEtBQUM7Ozs7UUFFbkIsS0FBQyxNQUFNLFVBQVUsRUFBRSxFQUFFLEtBQUMsTUFBTSxPQUFLLEVBQUUsS0FBQyxNQUFNLE9BQUssRUFBRSxJQUFJLEtBQUMsTUFBTSxHQUFHLEtBQUMsTUFBTTtRQUN0RSxLQUFDLE1BQU0sU0FBVSxFQUFFLEVBQUUsS0FBQyxNQUFNLE9BQUssRUFBRSxJQUFJLEtBQUMsTUFBTSxNQUFNLEtBQUMsTUFBTTtlQUMzRCxLQUFDLE1BQU07OztXQXJEZDs7O2VBdURNIn0=
