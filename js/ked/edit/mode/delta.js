var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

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

        this.gamma = ((_21_15_=this.gamma) != null ? _21_15_ : new editor(this.state.cells.screen,`${this.state.name}_gamma`,['gutter','gamma']))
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

    delta.prototype["setPatch"] = function (patch, root, sources)
    {
        this.patch = patch
        this.root = root
        this.sources = sources
    
        var left, right

        if (this.single)
        {
            return this.setRows(belt.singleRowsForPatch(this.patch),this.patch,'new',this.sources)
        }
        else
        {
            ;({left, right} = belt.dualRowsForPatch(this.patch))
            this.setRows(right,this.patch,'new',this.sources)
            return mode.get(this.gamma.state,'gamma').setRows(left,this.patch,'old',this.sources)
        }
    }

    delta.prototype["setSingle"] = function (single)
    {
        this.single = single
    
        this.single ? this.gamma.hide() : this.gamma.show()
        return this.setPatch(this.patch,this.root,this.sources)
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
            return [x,y,w,h]
        }
        gw = parseInt(w / 2)
        this.gamma.layout(x,y,gw,h)
        return [x + gw,y,w - gw,h]
    }

    delta.prototype["postDraw"] = function ()
    {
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
        var x, y, _92_72_

        ;[x,y] = leader.mainCursor()
        if (follower.mainCursor()[1] === y)
        {
            return
        }
        return follower.setCursors([[_k_.min(x,belt.lineLength(((_92_72_=follower.s.lines[y]) != null ? _92_72_ : ''))),y]])
    }

    delta.prototype["onMouse"] = function (event)
    {
        var col, pane, ret, row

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
        if (this.single || !this.gamma.hasFocus())
        {
            return
        }
        return this.gamma.onKey(key,event)
    }

    delta.prototype["handleKey"] = function (key, event)
    {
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGVsdGEuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9kZWx0YS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNO0lBQUs7O09BQ0wsV0FBWjs7T0FDWSxhQUFBO09BQU8sV0FBQTs7T0FDUCxZQUFBOzs7QUFFbEIsU0FBRDs7c0JBQU87YUFFSCxPQUFJOztRQUFEOzs7Ozs4Q0FFTyxLQUFDO1FBRVAsS0FBQyxPQUFTO1FBQ1YsS0FBQyxTQUFTO1FBQ1YsS0FBQzs7O3FCQUVMOzs7Ozs7UUFJSSxLQUFDLGtCQUFELEtBQUMsK0JBQWEsT0FBTyxLQUFDLE1BQU0sTUFBTSxVQUFVLEtBQUMsTUFBTSxjQUFjLFNBQVM7YUFDckQsS0FBQzs7WUFBdEIsS0FBQyxNQUFNOztRQUNQLEtBQUssTUFBTSxLQUFDLE1BQU0sTUFBTTtRQUV4QixLQUFDLE1BQU0sR0FBUyxlQUFlLEtBQUM7UUFDaEMsS0FBQyxNQUFNLE1BQU0sR0FBRyxlQUFlLEtBQUM7ZUFDaEMsS0FBQyxNQUFNLE1BQU0sR0FBRyxhQUFlLEtBQUM7OztxQkFFcEM7O1FBRUksS0FBQyxNQUFNLGVBQXFCLGVBQWUsS0FBQztRQUM1QyxLQUFDLE1BQU0sTUFBTSxlQUFlLGVBQWUsS0FBQztRQUM1QyxLQUFDLE1BQU0sTUFBTSxlQUFlLGFBQWUsS0FBQztRQUU1QyxLQUFLLEtBQUssS0FBQyxNQUFNLE1BQU07UUFDdkIsS0FBQyxNQUFNOzs7O3FCQUlYLHVCQUFXLE9BQU8sTUFBTTs7UUFBZDtRQUFPO1FBQU07Ozs7WUFFaEIsS0FBQzs7bUJBQ0EsS0FBQyxRQUFRLEtBQUssbUJBQW1CLEtBQUMsT0FBTyxLQUFDLE1BQU0sTUFBTSxLQUFDOzs7O2VBRXRELE1BQUssU0FBUyxLQUFLLGlCQUFpQixLQUFDO1lBQ3RDLEtBQUMsUUFBUSxNQUFNLEtBQUMsTUFBTSxNQUFNLEtBQUM7bUJBQzdCLEtBQUssSUFBSSxLQUFDLE1BQU0sTUFBTSxTQUFTLFFBQVEsS0FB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
