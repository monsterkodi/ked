var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }}

var delta

import kxk from "../../../kxk.js"
let post = kxk.post
let slash = kxk.slash

import belt from "../tool/belt.js"

import editor from "../editor.js"
import mode from "../mode.js"

import gamma from "./gamma.js"


delta = (function ()
{
    _k_.extend(delta, gamma)
    function delta (state)
    {
        this.state = state
    
        this["onGammaCursorsSet"] = this["onGammaCursorsSet"].bind(this)
        this["onGammaViewChanged"] = this["onGammaViewChanged"].bind(this)
        this["onViewChanged"] = this["onViewChanged"].bind(this)
        delta.__super__.constructor.call(this,this.state)
        this.name = 'delta'
        this.single = false
        this.patch = []
    }

    delta.prototype["start"] = function ()
    {
        delta.__super__.start.call(this)
    
        var _21_15_

        this.gamma = ((_21_15_=this.gamma) != null ? _21_15_ : new editor(this.state.cells.screen,`${this.state.name}_gamma`,['gutter','gamma','focusCursor']))
        if (!this.single)
        {
            this.gamma.show()
        }
        mode.start(this.gamma.state,'gamma')
        this.state.on('view.changed',this.onViewChanged)
        this.gamma.state.on('view.changed',this.onGammaViewChanged)
        return this.gamma.state.on('cursorsSet',this.onGammaCursorsSet)
    }

    delta.prototype["stop"] = function ()
    {
        this.state.removeListener('view.changed',this.onViewChanged)
        this.gamma.state.removeListener('view.changed',this.onGammaViewChanged)
        this.gamma.state.removeListener('cursorsSet',this.onGammaCursorsSet)
        mode.stop(this.gamma.state,'gamma')
        this.gamma.hide()
        return delta.__super__.stop.call(this)
    }

    delta.prototype["setPatch"] = function (patch, root, sources, single = this.single)
    {
        this.patch = patch
        this.root = root
        this.sources = sources
    
        var left, right

        this.single = single
        this.single ? this.gamma.hide() : this.gamma.show()
        if (this.single)
        {
            return this.setRows(belt.singleRowsForPatch(this.patch),this.patch,'new',this.sources,this.root)
        }
        else
        {
            ;({left, right} = belt.dualRowsForPatch(this.patch))
            this.setRows(right,this.patch,'new',this.sources,this.root)
            return mode.get(this.gamma.state,'gamma').setRows(left,this.patch,'old',this.sources,this.root)
        }
    }

    delta.prototype["setSingle"] = function (single)
    {
        var drow

        drow = this.drows[this.state.mainCursor()[1]]
        this.setPatch(this.patch,this.root,this.sources,single)
        if (((drow != null ? drow.num : undefined) != null))
        {
            this.state.setCursors([[0,this.rowOfLine(drow.fi,drow.num)]])
        }
        if (this.single)
        {
            return post.emit('focus',this.state.owner())
        }
    }

    delta.prototype["rowOfLine"] = function (fi, num)
    {
        var drow, y

        var list = _k_.list(this.drows)
        for (y = 0; y < list.length; y++)
        {
            drow = list[y]
            if (drow.fi === fi && drow.num === num)
            {
                return y
            }
        }
        return 0
    }

    delta.prototype["focusPane"] = function (pane)
    {
        if (pane === 'gamma')
        {
            if (this.single)
            {
                return true
            }
            post.emit('focus',this.gamma.name)
        }
        else
        {
            post.emit('focus',this.state.owner())
        }
        return true
    }

    delta.prototype["panes"] = function ()
    {
        return (this.single ? [this.state] : [this.state,this.gamma.state])
    }

    delta.prototype["layout"] = function (x, y, w, h)
    {
        var gw

        if (this.single)
        {
            return delta.__super__.layout.call(this,x,y,w,h)
        }
        gw = parseInt(w / 2)
        this.gamma.layout(x,y,gw,h)
        return delta.__super__.layout.call(this,x + gw,y,w - gw,h)
    }

    delta.prototype["postDraw"] = function ()
    {
        delta.__super__.postDraw.call(this)
    
        if (!this.single)
        {
            return this.gamma.draw()
        }
    }

    delta.prototype["onViewChanged"] = function (view)
    {
        var gv

        if (this.single)
        {
            return
        }
        gv = this.gamma.state.s.view
        return this.gamma.state.setView([gv[0],view[1]],this.state.s.scrollOffset)
    }

    delta.prototype["onGammaViewChanged"] = function (view)
    {
        var hv

        hv = this.state.s.view
        return this.state.setView([hv[0],view[1]],this.gamma.state.s.scrollOffset)
    }

    delta.prototype["cursorsSet"] = function ()
    {
        if (this.single)
        {
            return
        }
        return this.followCursor(this.gamma.state,this.state)
    }

    delta.prototype["onGammaCursorsSet"] = function ()
    {
        return this.followCursor(this.state,this.gamma.state)
    }

    delta.prototype["followCursor"] = function (follower, leader)
    {
        var x, y, _113_72_

        ;[x,y] = leader.mainCursor()
        if (follower.mainCursor()[1] === y)
        {
            return
        }
        return follower.setCursors([[_k_.min(x,belt.lineLength(((_113_72_=follower.s.lines[y]) != null ? _113_72_ : ''))),y]])
    }

    delta.prototype["onMouse"] = function (event)
    {
        var col, pane, ret, row

        ret = delta.__super__.onMouse.call(this,event)
        if ((ret != null ? ret.redraw : undefined))
        {
            return ret
        }
        if (!this.single)
        {
            ret = this.gamma.onMouse(event)
            if ((ret != null ? ret.redraw : undefined))
            {
                return ret
            }
        }
        if (event.type !== 'press')
        {
            return
        }
        var list = _k_.list(this.panes())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            pane = list[_a_]
            if (pane.cells.isInsideEvent(event))
            {
                ;[col,row] = pane.cells.cellForEvent(event)
                pane.setCursors([pane.posForCell(col,row)])
                post.emit('focus',pane.owner())
                return {redraw:true}
            }
        }
    }

    delta.prototype["onWheel"] = function (event)
    {
        if (this.single)
        {
            return
        }
        if (!this.gamma.cells.isInsideEvent(event))
        {
            return
        }
        return this.gamma.wheelScroll(event)
    }

    delta.prototype["onKey"] = function (key, event)
    {
        switch (key)
        {
            case 'cmd+[':
                return this.focusPane('gamma')

            case 'cmd+]':
                return this.focusPane('delta')

            case 'alt+cmd+[':
            case 'alt+cmd+]':
                this.setSingle(!this.single)
                return true

        }

        if (this.single || !this.gamma.hasFocus())
        {
            return
        }
        return this.gamma.onKey(key,event)
    }

    delta.prototype["handleKey"] = function (key, event)
    {
        var ret

        ret = delta.__super__.handleKey.call(this,key,event)
        if (ret !== 'unhandled')
        {
            return ret
        }
        switch (key)
        {
            case 'cmd+return':
            case 'ctrl+return':
                return this.jumpToFile()

        }

        return 'unhandled'
    }

    delta.prototype["jumpToFile"] = function ()
    {
        var drow, dy, num, path, r, y

        y = this.state.mainCursor()[1]
        drow = this.drows[y]
        if (!(drow != null))
        {
            return 'unhandled'
        }
        path = (this.patch[drow.fi] != null ? this.patch[drow.fi].newPath : undefined)
        if (!(path != null))
        {
            return 'unhandled'
        }
        num = null
        for (dy = 0; dy < this.drows.length; dy++)
        {
            var list = [this.drows[y + dy],this.drows[y - dy]]
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                r = list[_a_]
                if ((r != null ? r.fi : undefined) === drow.fi && (r.num != null))
                {
                    num = r.num
                    break
                }
            }
            if ((num != null))
            {
                break
            }
        }
        post.emit('file.open',slash.path(this.root,path),((num != null ? num : 0)),0)
        return true
    }

    return delta
})()

export default delta;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGVsdGEuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9kZWx0YS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNO0lBQUs7O09BQ0wsV0FBWjs7T0FDWSxhQUFBO09BQU8sV0FBQTs7T0FDUCxZQUFBOzs7QUFFbEIsU0FBRDs7c0JBQU87YUFFSCxPQUFJOztRQUFEOzs7Ozs4Q0FFTyxLQUFDO1FBRVAsS0FBQyxPQUFTO1FBQ1YsS0FBQyxTQUFTO1FBQ1YsS0FBQzs7O3FCQUVMOzs7Ozs7UUFJSSxLQUFDLGtCQUFELEtBQUMsK0JBQWEsT0FBTyxLQUFDLE1BQU0sTUFBTSxVQUFVLEtBQUMsTUFBTSxjQUFjLFNBQVMsUUFBUTthQUM3RCxLQUFDOztZQUF0QixLQUFDLE1BQU07O1FBQ1AsS0FBSyxNQUFNLEtBQUMsTUFBTSxNQUFNO1FBRXhCLEtBQUMsTUFBTSxHQUFTLGVBQWUsS0FBQztRQUNoQyxLQUFDLE1BQU0sTUFBTSxHQUFHLGVBQWUsS0FBQztlQUNoQyxLQUFDLE1BQU0sTUFBTSxHQUFHLGFBQWUsS0FBQzs7O3FCQUVwQzs7UUFFSSxLQUFDLE1BQU0sZUFBcUIsZUFBZSxLQUFDO1FBQzVDLEtBQUMsTUFBTSxNQUFNLGVBQWUsZUFBZSxLQUFDO1FBQzVDLEtBQUMsTUFBTSxNQUFNLGVBQWUsYUFBZSxLQUFDO1FBRTVDLEtBQUssS0FBSyxLQUFDLE1BQU0sTUFBTTtRQUN2QixLQUFDLE1BQU07Ozs7cUJBSVgsdUJBQVcsT0FBTyxNQUFNLFNBQVEsU0FBTyxLQUFDOztRQUE5QjtRQUFPO1FBQU07Ozs7UUFFbkIsS0FBQyxTQUFTO1FBQ1AsS0FBQyxTQUFTLEtBQUMsTUFBTSxTQUFZLEtBQUMsTUFBTTtZQUVwQyxLQUFDOzttQkFDQSxLQUFDLFFBQVEsS0FBSyxtQkFBbUIsS0FBQyxPQUFPLEtBQUMsTUFBTSxNQUFNLEtBQUMsUUFBUSxLQUFDOzs7O2VBRS9ELE1BQUssU0FBUyxLQUFLLGlCQUFpQixLQUFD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
