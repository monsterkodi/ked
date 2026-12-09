var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, isFunc: function (o) {return typeof o === 'function'}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var titletabs

import kxk from "../../../kxk.js"
let slash = kxk.slash

import belt from "../../edit/tool/belt.js"

import mode from "../../edit/mode.js"
import state from "../../edit/state.js"

import theme from "../../theme/theme.js"

import view from "../base/view.js"

import titlefile from "./titlefile.js"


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
        var _45_53_

        return (((_45_53_=mode.active[this.editor.state.name]) != null ? _45_53_ : [])).map(function (m)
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

        tf = new titlefile(this.screen,'title_tab')
        tf.setColor('bg',theme.title.tabs)
        tf.setColor('empty',theme.title.dark)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGV0YWJzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L3RpdGxlL3RpdGxldGFicy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFTOztPQUNBLFdBQVA7O09BQ08sV0FBWjtPQUFpQixZQUFqQjs7T0FDWSxZQUFaOztPQUNZLFdBQWY7O09BQ2UsZ0JBQUE7OztBQUVyQixhQUFEOzswQkFBVztJQVFQLFdBQUMsVUFBTyxRQUFRLE9BQU8sWUFBWSxXQUFXLGVBQWUsUUFBUSxZQUFZLFVBQVUsU0FBUzthQUVwRyxXQUFHLFFBQU8sTUFBTTs7UUFBRDs7Ozs7Ozs7Ozs7Ozs7Ozs7O2tEQUVMLE9BQU87UUFFYixLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUMsVUFBVTs7O3lCQUVmOztRQUFVLEtBQUM7ZUFBVyxLQUFDOzs7eUJBRXZCLHNCQUFTOztlQUFNLE9BQU8sS0FBSyxJQUFJLGlCQUFROztxQkFBb0IsV0FBVCxHQUFHLGlCQUFxQixFQUFLLFVBQVU7Ozs7eUJBRXpGLG9CQUFPOzs7O1FBRUg7NEJBQ1MsS0FBQyxRQUFROzs7WUFBZDtZQUNBLFFBQVEsS0FBSyxHQUFHO21CQUNULEdBQUc7O2VBQ2Q7Ozt5QkFFSixrQkFBSzs7OztRQUVELEtBQUssS0FBQyxPQUFPOzRCQUNKLEtBQUMsUUFBUTs7O1lBQWQ7bUJBQ08sR0FBRzs7ZUFDZCxPQUFPLE9BQU8sR0FBRzs7O3lCQUVyQjs7OzswQkFBaUIsS0FBSyxPQUFPLEtBQUMsT0FBTyxNQUFNLGdDQUFZLGNBQUs7O21CQUFNLEVBQUU7Ozs7eUJBRXBFLHdCQUFXOzs7O1FBRVAsS0FBSyxLQUFDLE9BQU87NEJBQ0osS0FBQzs7O1lBQU47eUJBQ3VCLEVBQUs7O2dCQUE1QixLQUFLLEtBQUssR0FBRzs7OzZCQUNSOzs7WUFBTDtpQkFDdUIsS0FBSyxTQUFTLEdBQUc7O2dCQUF4QyxLQUFLLE1BQU0sR0FBRzs7Ozs7eUJBRXRCOzs7O1FBRUksS0FBSyxLQUFDLE9BQU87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
