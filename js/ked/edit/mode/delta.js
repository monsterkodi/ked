var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }}

var delta

import kxk from "../../../kxk.js"
let post = kxk.post
let slash = kxk.slash

import config from "../../util/config.js"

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
    
        this["onGammaJumpToFile"] = this["onGammaJumpToFile"].bind(this)
        this["onGammaCursorsSet"] = this["onGammaCursorsSet"].bind(this)
        this["onGammaViewChanged"] = this["onGammaViewChanged"].bind(this)
        this["onViewChanged"] = this["onViewChanged"].bind(this)
        delta.__super__.constructor.call(this,this.state)
        this.name = 'delta'
        this.solo = false
        this.patch = []
    }

    delta.prototype["start"] = function ()
    {
        delta.__super__.start.call(this)
    
        var _22_15_

        this.gamma = ((_22_15_=this.gamma) != null ? _22_15_ : new editor(this.state.cells.screen,`${this.state.name}_gamma`,['scroll','gutter','mouse','gamma','focusCursor']))
        if (!this.solo)
        {
            this.gamma.show()
        }
        mode.start(this.gamma.state,'gamma')
        this.state.on('view.changed',this.onViewChanged)
        this.gamma.state.on('view.changed',this.onGammaViewChanged)
        this.gamma.state.on('cursorsSet',this.onGammaCursorsSet)
        return this.gamma.state.on('jumpToFile',this.onGammaJumpToFile)
    }

    delta.prototype["stop"] = function ()
    {
        this.state.removeListener('view.changed',this.onViewChanged)
        this.gamma.state.removeListener('view.changed',this.onGammaViewChanged)
        this.gamma.state.removeListener('cursorsSet',this.onGammaCursorsSet)
        this.gamma.state.removeListener('jumpToFile',this.onGammaJumpToFile)
        mode.stop(this.gamma.state,'gamma')
        this.gamma.hide()
        return delta.__super__.stop.call(this)
    }

    delta.prototype["gammaMode"] = function ()
    {
        return mode.get(this.gamma.state,'gamma')
    }

    delta.prototype["setPatch"] = function (patch, root, sources, solo = this.solo)
    {
        this.patch = patch
        this.root = root
        this.sources = sources
    
        var deleted, left, right

        this.solo = solo
        this.solo ? this.gamma.hide() : this.gamma.show()
        if (this.solo)
        {
            deleted = config.get('diff.soloShowsDeletedLines',true)
            return this.setRows(belt.singleRowsForPatch(this.patch,deleted),this.patch,'new',this.sources,this.root)
        }
        else
        {
            ;({left, right} = belt.dualRowsForPatch(this.patch))
            this.setRows(right,this.patch,'new',this.sources,this.root)
            return this.gammaMode().setRows(left,this.patch,'old',this.sources,this.root)
        }
    }

    delta.prototype["setSolo"] = function (solo)
    {
        var drow, x, y

        ;[x,y] = this.state.mainCursor()
        drow = this.drows[y]
        if (!this.solo && (this.gamma.hasFocus() || (drow != null ? drow.kind : undefined) === 'fill'))
        {
            drow = this.gammaMode().drows[y]
        }
        this.setPatch(this.patch,this.root,this.sources,solo)
        if ((drow != null))
        {
            this.state.setCursors([[x,this.rowOfDrow(drow)]])
        }
        if (this.solo)
        {
            return post.emit('focus',this.state.owner())
        }
    }

    delta.prototype["rowOfDrow"] = function (drow)
    {
        var r, rows, y

        rows = (drow.kind === 'del' && !this.solo ? this.gammaMode().drows : this.drows)
        var list = _k_.list(rows)
        for (y = 0; y < list.length; y++)
        {
            r = list[y]
            if (r.kind === drow.kind && r.fi === drow.fi && r.gi === drow.gi && r.di === drow.di)
            {
                return y
            }
        }
        var list1 = _k_.list(this.drows)
        for (y = 0; y < list1.length; y++)
        {
            r = list1[y]
            if (r.kind === 'ghunk' && r.fi === drow.fi && r.gi === drow.gi)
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
            if (this.solo)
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

    delta.prototype["layout"] = function (x, y, w, h)
    {
        var gw

        if (this.solo)
        {
            return [x,y,w,h]
        }
        gw = parseInt(w / 2)
        this.gamma.layout(x,y,gw,h)
        return [x + gw,y,w - gw,h]
    }

    delta.prototype["postDraw"] = function ()
    {
        delta.__super__.postDraw.call(this)
    
        if (!this.solo)
        {
            return this.gamma.draw()
        }
    }

    delta.prototype["onViewChanged"] = function (view)
    {
        var gv

        if (this.solo)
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
        if (this.solo)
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
        var x, y, _122_72_

        ;[x,y] = leader.mainCursor()
        if (follower.mainCursor()[1] === y)
        {
            return
        }
        return follower.setCursors([[_k_.min(x,belt.lineLength(((_122_72_=follower.s.lines[y]) != null ? _122_72_ : ''))),y]])
    }

    delta.prototype["mouseItems"] = function ()
    {
        return (this.solo ? delta.__super__.mouseItems.call(this) : delta.__super__.mouseItems.call(this).concat([this.gamma]))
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
                this.setSolo(!this.solo)
                return true

        }

        if (this.solo || !this.gamma.hasFocus())
        {
            return
        }
        return this.gamma.onKey(key,event)
    }

    delta.prototype["onGammaJumpToFile"] = function ()
    {
        return this.jumpToFile()
    }

    delta.prototype["jumpToFile"] = function ()
    {
        var drow, dy, num, path, r, y

        y = this.state.mainCursor()[1]
        drow = this.drows[y]
        if (!(drow != null))
        {
            return true
        }
        path = (this.patch[drow.fi] != null ? this.patch[drow.fi].newPath : undefined)
        if (!(path != null))
        {
            return true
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGVsdGEuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9kZWx0YS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNO0lBQUs7O09BQ0wsYUFBUjs7T0FDUSxXQUFaOztPQUNZLGFBQUE7T0FBTyxXQUFBOztPQUNQLFlBQUE7OztBQUVsQixTQUFEOztzQkFBTzthQUVILE9BQUk7O1FBQUQ7Ozs7Ozs4Q0FFTyxLQUFDO1FBRVAsS0FBQyxPQUFRO1FBQ1QsS0FBQyxPQUFRO1FBQ1QsS0FBQzs7O3FCQUVMOzs7Ozs7UUFJSSxLQUFDLGtCQUFELEtBQUMsK0JBQWEsT0FBTyxLQUFDLE1BQU0sTUFBTSxVQUFVLEtBQUMsTUFBTSxjQUFjLFNBQVMsU0FBUyxRQUFRLFFBQVE7YUFDOUUsS0FBQzs7WUFBdEIsS0FBQyxNQUFNOztRQUNQLEtBQUssTUFBTSxLQUFDLE1BQU0sTUFBTTtRQUV4QixLQUFDLE1BQU0sR0FBUyxlQUFlLEtBQUM7UUFDaEMsS0FBQyxNQUFNLE1BQU0sR0FBRyxlQUFlLEtBQUM7UUFDaEMsS0FBQyxNQUFNLE1BQU0sR0FBRyxhQUFlLEtBQUM7ZUFDaEMsS0FBQyxNQUFNLE1BQU0sR0FBRyxhQUFlLEtBQUM7OztxQkFFcEM7O1FBRUksS0FBQyxNQUFNLGVBQXFCLGVBQWUsS0FBQztRQUM1QyxLQUFDLE1BQU0sTUFBTSxlQUFlLGVBQWUsS0FBQztRQUM1QyxLQUFDLE1BQU0sTUFBTSxlQUFlLGFBQWUsS0FBQztRQUM1QyxLQUFDLE1BQU0sTUFBTSxlQUFlLGFBQWUsS0FBQztRQUU1QyxLQUFLLEtBQUssS0FBQyxNQUFNLE1BQU07UUFDdkIsS0FBQyxNQUFNOzs7O3FCQUlYOztlQUFjLEtBQUssSUFBSSxLQUFDLE1BQU0sTUFBTTs7O3FCQUVwQyx1QkFBVyxPQUFPLE1BQU0sU0FBUSxPQUFLLEtBQUM7O1FBQTVCO1FBQU87UUFBTTs7OztRQUVuQixLQUFDLE9BQU87UUFDTCxLQUFDLE9BQU8sS0FBQyxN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
