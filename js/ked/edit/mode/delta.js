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
        var x, y, _120_72_

        ;[x,y] = leader.mainCursor()
        if (follower.mainCursor()[1] === y)
        {
            return
        }
        return follower.setCursors([[_k_.min(x,belt.lineLength(((_120_72_=follower.s.lines[y]) != null ? _120_72_ : ''))),y]])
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
            case 'return':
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGVsdGEuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9kZWx0YS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNO0lBQUs7O09BQ0wsYUFBUjs7T0FDUSxXQUFaOztPQUNZLGFBQUE7T0FBTyxXQUFBOztPQUNQLFlBQUE7OztBQUVsQixTQUFEOztzQkFBTzthQUVILE9BQUk7O1FBQUQ7Ozs7OzhDQUVPLEtBQUM7UUFFUCxLQUFDLE9BQVE7UUFDVCxLQUFDLE9BQVE7UUFDVCxLQUFDOzs7cUJBRUw7Ozs7OztRQUlJLEtBQUMsa0JBQUQsS0FBQywrQkFBYSxPQUFPLEtBQUMsTUFBTSxNQUFNLFVBQVUsS0FBQyxNQUFNLGNBQWMsU0FBUyxTQUFTLFFBQVEsUUFBUTthQUM5RSxLQUFDOztZQUF0QixLQUFDLE1BQU07O1FBQ1AsS0FBSyxNQUFNLEtBQUMsTUFBTSxNQUFNO1FBRXhCLEtBQUMsTUFBTSxHQUFTLGVBQWUsS0FBQztRQUNoQyxLQUFDLE1BQU0sTUFBTSxHQUFHLGVBQWUsS0FBQztlQUNoQyxLQUFDLE1BQU0sTUFBTSxHQUFHLGFBQWUsS0FBQzs7O3FCQUVwQzs7UUFFSSxLQUFDLE1BQU0sZUFBcUIsZUFBZSxLQUFDO1FBQzVDLEtBQUMsTUFBTSxNQUFNLGVBQWUsZUFBZSxLQUFDO1FBQzVDLEtBQUMsTUFBTSxNQUFNLGVBQWUsYUFBZSxLQUFDO1FBRTVDLEtBQUssS0FBSyxLQUFDLE1BQU0sTUFBTTtRQUN2QixLQUFDLE1BQU07Ozs7cUJBSVg7O2VBQWMsS0FBSyxJQUFJLEtBQUMsTUFBTSxNQUFNOzs7cUJBRXBDLHVCQUFXLE9BQU8sTUFBTSxTQUFRLE9BQUssS0FBQzs7UUFBNUI7UUFBTztRQUFNOzs7O1FBRW5CLEtBQUMsT0FBTztRQUNMLEtBQUMsT0FBTyxLQUFDLE1BQU0sU0FBWSxLQUFDLE1BQU07WUFFbEMsS0FBQzs7WUFDQSxVQUFVLE9BQU8sSUFBSSw2QkFBNkI7bUJBQ2xELEtBQUMsUUFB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
