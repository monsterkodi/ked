var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isFunc: function (o) {return typeof o === 'function'}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var tabfile, titletabs

import kxk from "../../../kxk.js"
let slash = kxk.slash

import belt from "../../edit/tool/belt.js"

import mode from "../../edit/mode.js"
import state from "../../edit/state.js"

import theme from "../../theme/theme.js"

import view from "../base/view.js"

import titlefile from "./titlefile.js"


tabfile = (function ()
{
    _k_.extend(tabfile, titlefile)
    function tabfile ()
    {
        return tabfile.__super__.constructor.apply(this, arguments)
    }

    tabfile.prototype["set"] = function (file, dirty)
    {
        this.dirty = dirty
    
        return tabfile.__super__.set.call(this,file)
    }

    tabfile.prototype["adjustText"] = function ()
    {
        tabfile.__super__.adjustText.call(this)
    
        if (this.dirty)
        {
            return this.rounded = this.rounded.slice(0,-1) + ' ●' + this.rounded.slice(-1)
        }
    }

    tabfile.prototype["draw"] = function ()
    {
        tabfile.__super__.draw.call(this)
    
        if (this.dirty && !this.hidden())
        {
            return this.cells.set(this.rounded.length - 2,0,'●',theme.title.dirty,((this.hover ? this.color.hover : this.color.bg)))
        }
    }

    return tabfile
})()


titletabs = (function ()
{
    _k_.extend(titletabs, view)
    titletabs["keep"] = ['cells','name','listeners','hasFocus','allowedModes','novim','wrappable','scaling','scales','scaledExts']
    function titletabs (screen, name, editor)
    {
        this.editor = editor
    
        this["onMouse"] = this["onMouse"].bind(this)
        this["draw"] = this["draw"].bind(this)
        this["layout"] = this["layout"].bind(this)
        this["adjustText"] = this["adjustText"].bind(this)
        this["fileView"] = this["fileView"].bind(this)
        this["load"] = this["load"].bind(this)
        this["tabFor"] = this["tabFor"].bind(this)
        this["fileChanged"] = this["fileChanged"].bind(this)
        this["anyDirty"] = this["anyDirty"].bind(this)
        this["park"] = this["park"].bind(this)
        this["fresh"] = this["fresh"].bind(this)
        this["syncModes"] = this["syncModes"].bind(this)
        this["activeModes"] = this["activeModes"].bind(this)
        this["put"] = this["put"].bind(this)
        this["strip"] = this["strip"].bind(this)
        this["clear"] = this["clear"].bind(this)
        titletabs.__super__.constructor.call(this,screen,name)
        this.tabs = []
        this.files = []
        this.rounded = ''
    }

    titletabs.prototype["clear"] = function ()
    {
        this.tabs = []
        return this.adjustText()
    }

    titletabs.prototype["members"] = function (st)
    {
        return Object.keys(st).filter(function (k)
        {
            return !(_k_.isFunc(st[k])) && !(_k_.in(k,titletabs.keep))
        })
    }

    titletabs.prototype["strip"] = function (st)
    {
        var k, members

        members = {}
        var list = _k_.list(this.members(st))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            k = list[_a_]
            members[k] = st[k]
            delete st[k]
        }
        return members
    }

    titletabs.prototype["put"] = function (members)
    {
        var k, st

        st = this.editor.state
        var list = _k_.list(this.members(st))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            k = list[_a_]
            delete st[k]
        }
        return Object.assign(st,members)
    }

    titletabs.prototype["activeModes"] = function ()
    {
        var _60_53_

        return (((_60_53_=mode.active[this.editor.state.name]) != null ? _60_53_ : [])).map(function (m)
        {
            return m.name
        })
    }

    titletabs.prototype["syncModes"] = function (names)
    {
        var m, n, st

        st = this.editor.state
        var list = _k_.list(this.activeModes())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            m = list[_a_]
            if (!(_k_.in(m,names)))
            {
                mode.stop(st,m)
            }
        }
        var list1 = _k_.list(names)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            n = list1[_b_]
            if (!mode.isActive(st,n))
            {
                mode.start(st,n)
            }
        }
    }

    titletabs.prototype["fresh"] = function ()
    {
        var st

        st = this.editor.state
        return this.put(this.strip(new state(st.cells,st.owner())))
    }

    titletabs.prototype["park"] = function (file)
    {
        var st, tab

        st = this.editor.state
        tab = {file:file,modes:this.activeModes(),state:this.strip(st)}
        this.fresh()
        this.tabs.unshift(tab)
        this.adjustText()
        return tab
    }

    titletabs.prototype["isDirty"] = function (tab)
    {
        return state.prototype.isDirty.call(tab.state)
    }

    titletabs.prototype["anyDirty"] = function ()
    {
        return this.tabs.some((function (tab)
        {
            return this.isDirty(tab)
        }).bind(this))
    }

    titletabs.prototype["fileChanged"] = function (event)
    {
        var tab

        if (event.change === 'rename' && (event.oldPath != null) && (tab = this.tabFor(event.oldPath)))
        {
            tab.file = event.path
            this.adjustText()
            return
        }
        if (!(tab = this.tabFor(event.path)))
        {
            return
        }
        switch (event.change)
        {
            case 'modify':
            case 'rename':
                return tab.stale = true

            case 'delete':
                if (!this.isDirty(tab))
                {
                    this.tabs.splice(this.tabs.indexOf(tab),1)
                    return this.adjustText()
                }
                break
        }

    }

    titletabs.prototype["tabFor"] = function (file)
    {
        return this.tabs.find(function (tab)
        {
            return tab.file && slash.samePath(tab.file,file)
        })
    }

    titletabs.prototype["load"] = function (tab, file, at = 'first')
    {
        var index, old, oldLines, st

        index = this.tabs.indexOf(tab)
        if (index < 0)
        {
            return
        }
        st = this.editor.state
        oldLines = st.s.lines
        this.tabs.splice(index,1)
        old = {file:file,modes:this.activeModes(),state:this.strip(st)}
        switch (at)
        {
            case 'first':
                this.tabs.unshift(old)
                break
            case 'last':
                this.tabs.push(old)
                break
        }

        this.put(tab.state)
        this.syncModes(tab.modes)
        this.adjustText()
        st.emit('lines.changed',belt.diffLines(oldLines,st.s.lines))
        st.emit('view.changed',st.s.view)
        st.emit('colors.changed')
        st.emit('sue.changed')
        st.emit('cursorsSet')
        st.emit('selectionsSet')
        return tab
    }

    titletabs.prototype["fileView"] = function (tab)
    {
        var tf

        tf = new tabfile(this.screen,'title_tab')
        tf.setColor('bg',theme.title.tabs)
        tf.set(((tab.file ? slash.tilde(tab.file) : 'untitled')),this.isDirty(tab))
        tf.on('action',(function (action)
        {
            return this.emit('action',action,tab)
        }).bind(this))
        return tf
    }

    titletabs.prototype["adjustText"] = function ()
    {
        this.files = this.tabs.map((function (tab)
        {
            return this.fileView(tab)
        }).bind(this))
        return this.rounded = this.files.map(function (tf)
        {
            return tf.rounded
        }).join('')
    }

    titletabs.prototype["layout"] = function (x, y, w, h)
    {
        titletabs.__super__.layout.call(this,x,y,w,h)
    
        var tf

        var list = _k_.list(this.files)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            tf = list[_a_]
            tf.layout(x,y,tf.rounded.length,1)
            x += tf.rounded.length
        }
    }

    titletabs.prototype["draw"] = function ()
    {
        var tf

        if (this.hidden())
        {
            return
        }
        var list = _k_.list(this.files)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            tf = list[_a_]
            tf.draw()
        }
    }

    titletabs.prototype["onMouse"] = function (event)
    {
        var result, ret, tf

        result = false
        var list = _k_.list(this.files)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            tf = list[_a_]
            ret = tf.onMouse(event)
            if (ret)
            {
                result = ret
            }
        }
        return result
    }

    return titletabs
})()

export default titletabs;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGV0YWJzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L3RpdGxlL3RpdGxldGFicy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFTOztPQUNBLFdBQVA7O09BQ08sV0FBWjtPQUFpQixZQUFqQjs7T0FDWSxZQUFaOztPQUNZLFdBQWY7O09BQ2UsZ0JBQUE7OztBQUVyQixXQUFEOzt3QkFBUzs7Ozs7O3VCQUVMLGtCQUFLLE1BQU07O1FBQUQ7OytDQUFnQjs7O3VCQUUxQjs7OztZQUdtRSxLQUFDOzttQkFBaEUsS0FBQyxVQUFVLEtBQUMsUUFBUSxNQUFNLEVBQUUsTUFBTSxPQUFPLEtBQUMsUUFBUSxNQUFNOzs7O3VCQUU1RDs7OztZQUdPLEtBQUMsVUFBYyxLQUFDOzttQkFDZixLQUFDLE1BQU0sSUFBSSxLQUFDLFFBQVEsU0FBTyxFQUFFLEVBQUUsSUFBSSxNQUFNLE1BQU0sUUFBTyxLQUFDLFFBQVEsS0FBQyxNQUFNLFFBQVEsS0FBQyxNQUFNOzs7O1dBYmhHOzs7O0FBZUEsYUFBRDs7MEJBQVc7SUFRUCxXQUFDLFVBQU8sUUFBUSxPQUFPLFlBQVksV0FBVyxlQUFlLFFBQVEsWUFBWSxVQUFVLFNBQVM7YUFFcEcsV0FBRyxRQUFPLE1BQU07O1FBQUQ7Ozs7Ozs7Ozs7Ozs7Ozs7OztrREFFTCxPQUFPO1FBRWIsS0FBQztRQUNELEtBQUM7UUFDRCxLQUFDLFVBQVU7Ozt5QkFFZjs7UUFBVSxLQUFDO2VBQVcsS0FBQzs7O3lCQUV2QixzQkFBUzs7ZUFBTSxPQUFPLEtBQUssSUFBSSxpQkFBUTs7cUJBQW9CLFdBQVQsR0FBRyxpQkFBcUIsRUFBSyxVQUFVOzs7O3lCQUV6RixvQkFBTzs7OztRQUVIOzRCQUNTLEtBQUMsUUFBUTs7O1lBQWQ7WUFDQSxRQUFRLEtBQUssR0FBRzttQkFDVCxHQUFHOztlQUNkOzs7eUJBRUosa0JBQUs7Ozs7UUFFRCxLQUFLLEtBQUMsT0FBTzs0QkFDSixLQUFDLFFBQVE7OztZQUFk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
