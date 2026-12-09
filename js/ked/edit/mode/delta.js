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
    
        var _22_21_

        this.gammaEditor = ((_22_21_=this.gammaEditor) != null ? _22_21_ : new editor(this.state.cells.screen,`${this.state.name}_gamma`,['scroll','gutter','mouse','gamma','focusCursor']))
        if (!this.solo)
        {
            this.gammaEditor.show()
        }
        mode.start(this.gammaEditor.state,'gamma')
        this.gamma = mode.get(this.gammaEditor.state,'gamma')
        this.gamma.delta = this
        this.state.on('view.changed',this.onViewChanged)
        return this.gammaEditor.state.on('view.changed',this.onGammaViewChanged)
    }

    delta.prototype["stop"] = function ()
    {
        this.state.removeListener('view.changed',this.onViewChanged)
        this.gammaEditor.state.removeListener('view.changed',this.onGammaViewChanged)
        mode.stop(this.gammaEditor.state,'gamma')
        this.gammaEditor.hide()
        return delta.__super__.stop.call(this)
    }

    delta.prototype["setPatch"] = function (patch, root, sources, solo = this.solo)
    {
        this.patch = patch
        this.root = root
        this.sources = sources
    
        var deleted, left, right

        this.solo = solo
        this.solo ? this.gammaEditor.hide() : this.gammaEditor.show()
        if (this.solo)
        {
            deleted = config.get('diff.soloShowsDeletedLines',true)
            return this.setRows(belt.singleRowsForPatch(this.patch,deleted),this.patch,'new',this.sources,this.root)
        }
        else
        {
            ;({left, right} = belt.dualRowsForPatch(this.patch))
            this.setRows(right,this.patch,'new',this.sources,this.root)
            return this.gamma.setRows(left,this.patch,'old',this.sources,this.root)
        }
    }

    delta.prototype["setSolo"] = function (solo)
    {
        var drow, x, y

        ;[x,y] = this.state.mainCursor()
        drow = this.drows[y]
        if (!this.solo && (this.gammaEditor.hasFocus() || (drow != null ? drow.kind : undefined) === 'fill'))
        {
            drow = this.gamma.drows[y]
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

        rows = (drow.kind === 'del' && !this.solo ? this.gamma.drows : this.drows)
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
            post.emit('focus',this.gammaEditor.name)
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
        this.gammaEditor.layout(x,y,gw,h)
        return [x + gw,y,w - gw,h]
    }

    delta.prototype["postDraw"] = function ()
    {
        delta.__super__.postDraw.call(this)
    
        if (!this.solo)
        {
            return this.gammaEditor.draw()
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

    delta.prototype["followCursor"] = function (follower, leader)
    {
        var x, y, _115_72_

        ;[x,y] = leader.mainCursor()
        if (follower.mainCursor()[1] === y)
        {
            return
        }
        return follower.setCursors([[_k_.min(x,belt.lineLength(((_115_72_=follower.s.lines[y]) != null ? _115_72_ : ''))),y]])
    }

    delta.prototype["mouseItems"] = function ()
    {
        return (this.solo ? delta.__super__.mouseItems.call(this) : delta.__super__.mouseItems.call(this).concat([this.gammaEditor]))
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

        if (this.solo || !this.gammaEditor.hasFocus())
        {
            return
        }
        return this.gammaEditor.onKey(key,event)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGVsdGEuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9kZWx0YS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNO0lBQUs7O09BQ0wsYUFBUjs7T0FDUSxXQUFaOztPQUNZLGFBQUE7T0FBTyxXQUFBOztPQUNQLFlBQUE7OztBQUVsQixTQUFEOztzQkFBTzthQUVILE9BQUk7O1FBQUQ7Ozs7OENBRU8sS0FBQztRQUVQLEtBQUMsT0FBUTtRQUNULEtBQUMsT0FBUTtRQUNULEtBQUM7OztxQkFFTDs7Ozs7O1FBSUksS0FBQyx3QkFBRCxLQUFDLHFDQUFtQixPQUFPLEtBQUMsTUFBTSxNQUFNLFVBQVUsS0FBQyxNQUFNLGNBQWMsU0FBUyxTQUFTLFFBQVEsUUFBUTthQUM5RSxLQUFDOztZQUE1QixLQUFDLFlBQVk7O1FBQ2IsS0FBSyxNQUFNLEtBQUMsWUFBWSxNQUFNO1FBRTlCLEtBQUMsUUFBUSxLQUFLLElBQUksS0FBQyxZQUFZLE1BQU07UUFDckMsS0FBQyxNQUFNLFFBQVE7UUFFZixLQUFDLE1BQU0sR0FBZSxlQUFlLEtBQUM7ZUFDdEMsS0FBQyxZQUFZLE1BQU0sR0FBRyxlQUFlLEtBQUM7OztxQkFFMUM7O1FBRUksS0FBQyxNQUFNLGVBQTJCLGVBQWUsS0FBQztRQUNsRCxLQUFDLFlBQVksTUFBTSxlQUFlLGVBQWUsS0FBQztRQUVsRCxLQUFLLEtBQUssS0FBQyxZQUFZLE1BQU07UUFDN0IsS0FBQyxZQUFZOzs7O3FCQUlqQix1QkFBVyxPQUFPLE1BQU0sU0FBUSxPQUFLLEtBQUM7O1FBQTVCO1FBQU87UUFBTTs7OztRQUVuQixLQUFDLE9BQU87UUFDTCxLQUFDLE9BQU8sS0FBQyxZQUFZLFNBQVksS0FBQyxZQUFZO1lBRTlDLEtBQUM7O1lBQ0EsVUFBVSxPQUFPLElBQUksNkJBQTZCO21CQUNsRCxLQUFDLFFBQVEsS0FBSyxtQkFBbUIsS0FBQyxNQUFNLFNBQVMsS0FBQyxNQUFNLE1BQU0sS0FBQyxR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
