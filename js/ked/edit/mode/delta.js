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
    
        delta.__super__.constructor.call(this,this.state)
    
        this.name = 'delta'
        this.solo = false
        this.patch = []
    }

    delta.prototype["start"] = function ()
    {
        delta.__super__.start.call(this)
    
        var _40_21_

        this.gammaEditor = ((_40_21_=this.gammaEditor) != null ? _40_21_ : new editor(this.state.cells.screen,`${this.state.owner()}_gamma`,['scroll','gutter','mouse','gamma','focusCursor']))
        if (!this.solo)
        {
            this.gammaEditor.show()
        }
        mode.start(this.gammaEditor.state,'gamma')
        this.gamma = mode.get(this.gammaEditor.state,'gamma')
        return this.gamma.delta = this
    }

    delta.prototype["stop"] = function ()
    {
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

    delta.prototype["viewChanged"] = function ()
    {
        if (this.solo)
        {
            return
        }
        return this.followView(this.gamma.state,this.state)
    }

    delta.prototype["followView"] = function (follower, leader)
    {
        return follower.setView([follower.s.view[0],leader.s.view[1]],leader.s.scrollOffset)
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
        var x, y, _125_72_

        ;[x,y] = leader.mainCursor()
        if (follower.mainCursor()[1] === y)
        {
            return
        }
        return follower.setCursors([[_k_.min(x,belt.lineLength(((_125_72_=follower.s.lines[y]) != null ? _125_72_ : ''))),y]])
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGVsdGEuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2tvZGUva2VkL2VkaXQvbW9kZS9kZWx0YS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsVUFBQTtJQUFNO0lBQUs7O09BQ0wsYUFBUjs7T0FDUSxXQUFaOztPQUNZLGFBQUE7T0FBTyxXQUFBOztPQUNQLFlBQUE7OztBQUVsQixTQUFEOztzQkFBTzthQW9CSCxPQUFJOztRQUFEOzs4Q0FFTyxLQUFDOztRQUVQLEtBQUMsT0FBUTtRQUNULEtBQUMsT0FBUTtRQUNULEtBQUM7OztxQkFFTDs7Ozs7O1FBSUksS0FBQyx3QkFBRCxLQUFDLHFDQUFtQixPQUFPLEtBQUMsTUFBTSxNQUFNLFVBQVUsS0FBQyxNQUFNLGlCQUFpQixTQUFTLFNBQVMsUUFBUSxRQUFRO2FBQ2pGLEtBQUM7O1lBQTVCLEtBQUMsWUFBWTs7UUFDYixLQUFLLE1BQU0sS0FBQyxZQUFZLE1BQU07UUFFOUIsS0FBQyxRQUFRLEtBQUssSUFBSSxLQUFDLFlBQVksTUFBTTtlQUNyQyxLQUFDLE1BQU0sUUFBUTs7O3FCQUVuQjs7UUFFSSxLQUFLLEtBQUssS0FBQyxZQUFZLE1BQU07UUFDN0IsS0FBQyxZQUFZOzs7O3FCQUlqQix1QkFBVyxPQUFPLE1BQU0sU0FBUSxPQUFLLEtBQUM7O1FBQTVCO1FBQU87UUFBTTs7OztRQUVuQixLQUFDLE9BQU87UUFDTCxLQUFDLE9BQU8sS0FBQyxZQUFZLFNBQVksS0FBQyxZQUFZO1lBRTlDLEtBQUM7O1lBQ0EsVUFBVSxPQUFPLElBQUksNkJBQTZCO21CQUNsRCxLQUFDLFFBQVEsS0FBSyxtQkFBbUIsS0FBQyxNQUFNLFNBQVMsS0FBQyxNQUFNLE1BQU0sS0FBQyxRQUFRLEtBQUM7Ozs7ZUFFdkUsTUFBSyxTQUFTLEtBQUssaUJBQWlCLEtBQUM7WUFDdEMsS0FBQyxRQUFRLE1BQU0sS0FBQyxNQUFNLE1BQU0sS0FBQyxRQUFRLEtBQUM7bUJBQ3RDLEtBQUMsTUFBTSxRQUFRLEtBQUssS0FBQyxNQUFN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
