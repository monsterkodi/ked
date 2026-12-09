var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isFunc: function (o) {return typeof o === 'function'}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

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
    titletabs["keep"] = ['cells','name','listeners','hasFocus','allowedModes','novim','wrappable','scaling','scales','scaledExts','cellRectId','cellRectFg']
    titletabs["meta"] = ['kind','name','diff','decide','label']
    function titletabs (screen, name, editor)
    {
        this.editor = editor
    
        this["onMouse"] = this["onMouse"].bind(this)
        this["draw"] = this["draw"].bind(this)
        this["layout"] = this["layout"].bind(this)
        this["fit"] = this["fit"].bind(this)
        this["adjustText"] = this["adjustText"].bind(this)
        this["fileView"] = this["fileView"].bind(this)
        this["load"] = this["load"].bind(this)
        this["tabFor"] = this["tabFor"].bind(this)
        this["fileChanged"] = this["fileChanged"].bind(this)
        this["restore"] = this["restore"].bind(this)
        this["paths"] = this["paths"].bind(this)
        this["anyDirty"] = this["anyDirty"].bind(this)
        this["park"] = this["park"].bind(this)
        this["fresh"] = this["fresh"].bind(this)
        this["syncModes"] = this["syncModes"].bind(this)
        this["activeModes"] = this["activeModes"].bind(this)
        this["put"] = this["put"].bind(this)
        this["strip"] = this["strip"].bind(this)
        this["clear"] = this["clear"].bind(this)
        this["diffTab"] = this["diffTab"].bind(this)
        this["diffTabs"] = this["diffTabs"].bind(this)
        titletabs.__super__.constructor.call(this,screen,name)
        this.tabs = []
        this.files = []
        this.rounded = ''
        this.active = null
    }

    titletabs.prototype["metaOf"] = function (tab)
    {
        var k, meta

        if (!tab.kind)
        {
            return null
        }
        meta = {}
        var list = _k_.list(titletabs.meta)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            k = list[_a_]
            if ((tab[k] != null))
            {
                meta[k] = tab[k]
            }
        }
        return meta
    }

    titletabs.prototype["diffTabs"] = function ()
    {
        return this.tabs.filter(function (tab)
        {
            return tab.kind === 'diff'
        })
    }

    titletabs.prototype["diffTab"] = function (name)
    {
        return this.tabs.find(function (tab)
        {
            return tab.kind === 'diff' && tab.name === name
        })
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
        tab = Object.assign({file:file,modes:this.activeModes(),state:this.strip(st)},this.active)
        this.active = null
        this.fresh()
        this.tabs.unshift(tab)
        this.adjustText()
        return tab
    }

    titletabs.prototype["isDirty"] = function (tab)
    {
        return tab.kind !== 'diff' && (tab.state != null) && state.prototype.isDirty.call(tab.state)
    }

    titletabs.prototype["anyDirty"] = function ()
    {
        return this.tabs.some((function (tab)
        {
            return this.isDirty(tab)
        }).bind(this))
    }

    titletabs.prototype["paths"] = function ()
    {
        return this.tabs.filter((function (tab)
        {
            return tab.file && !this.isDirty(tab)
        }).bind(this)).map(function (tab)
        {
            return tab.file
        })
    }

    titletabs.prototype["restore"] = function (paths)
    {
        var file

        var list = (paths != null ? paths : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            file = list[_a_]
            if (!this.tabFor(file))
            {
                this.tabs.push({file:file})
            }
        }
        return this.adjustText()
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
        old = Object.assign({file:file,modes:this.activeModes(),state:this.strip(st)},this.active)
        this.active = this.metaOf(tab)
        switch (at)
        {
            case 'first':
                this.tabs.unshift(old)
                break
            case 'last':
                this.tabs.push(old)
                break
        }

        if (!tab.state)
        {
            this.fresh()
            this.adjustText()
            return tab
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
        var tf, _152_26_

        tf = new titlefile(this.screen,'title_tab')
        tf.setColor('bg',theme.title.tabs)
        tf.setColor('empty',theme.title.dark)
        tf.set((((_152_26_=tab.label) != null ? _152_26_ : ((tab.file ? slash.tilde(tab.file) : 'untitled')))),this.isDirty(tab))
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

    titletabs.prototype["fit"] = function (w)
    {
        var extra, lens, limit, tf, width

        lens = this.files.map(function (tf)
        {
            return tf.row.text.length
        })
        extra = this.files.map(function (tf)
        {
            return tf.rounded.length - tf.text.length
        })
        width = function (limit)
        {
            return lens.reduce((function (s, l, i)
            {
                return s + extra[i] + ((limit && l > limit ? limit : l))
            }),0)
        }
        limit = null
        if (width(null) > w)
        {
            limit = Math.max(...lens)
            while (limit > 4 && width(limit) > w)
            {
                limit -= 1
            }
        }
        var list = _k_.list(this.files)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            tf = list[_a_]
            tf.setLimit(limit)
        }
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGV0YWJzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L3RpdGxlL3RpdGxldGFicy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFTOztPQUNBLFdBQVA7O09BQ08sV0FBWjtPQUFpQixZQUFqQjs7T0FDWSxZQUFaOztPQUNZLFdBQWY7O09BQ2UsZ0JBQUE7OztBQUVyQixhQUFEOzswQkFBVztJQVNQLFdBQUMsVUFBTyxRQUFRLE9BQU8sWUFBWSxXQUFXLGVBQWUsUUFBUSxZQUFZLFVBQVUsU0FBUyxhQUFhLGFBQWE7SUFDOUgsV0FBQyxVQUFPLE9BQU8sT0FBTyxPQUFPLFNBQVM7YUFFdEMsV0FBRyxRQUFPLE1BQU07O1FBQUQ7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O2tEQUVMLE9BQU87UUFFYixLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUMsVUFBVTtRQUNYLEtBQUMsU0FBVTs7O3lCQUVmLHFCQUFROzs7O2FBRVUsSUFBSTs7bUJBQWhCOztRQUNGOzRCQUNTLFVBQVU7OztZQUFmO2lCQUNvQixJQUFJOztnQkFBeEIsS0FBSyxLQUFLLElBQUk7OztlQUNsQjs7O3lCQUVKOztlQUFhLEtBQUMsS0FBSyxpQkFBUTs7bUJBQVEsSUFBSSxTQUFROzs7O3lCQUUvQyxzQkFBUzs7ZUFBUSxLQUFDLEtBQUssZUFBTTs7bUJBQVEsSUFBSSxTQUFRLFVBQVcsSUFBSSxTQUFROzs7O3lCQUV4RTs7UUFBVSxLQUFDO2VBQVcsS0FBQzs7O3lCQUV2QixzQkFBUzs7ZUFBTSxPQUFPLEtBQUssSUFBSSxpQkFBUTs7cUJBQW9CLFdBQVQsR0FBRyxpQkFBcUIsRUFBSyxVQUFVOzs7O3lCQUV6RixvQkFBTzs7OztRQUVIOzRCQUNTLEtBQUMsUUFBUTs7O1lBQWQ7WUFDQSxRQUFRLEtBQUssR0FBRzttQkFDVCxHQUFHOztlQUNkOzs7eUJBRUosa0JBQUs7Ozs7UUFFRCxLQUFLLEtBQUMsT0FBTzs0QkFDSixLQUFDLFFBQVE7OztZQUFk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
