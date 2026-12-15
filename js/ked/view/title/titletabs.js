var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isFunc: function (o) {return typeof o === 'function'}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var titletabs

import kxk from "../../../kxk.js"
let slash = kxk.slash
let kseg = kxk.kseg

import belt from "../../edit/tool/belt.js"

import mode from "../../edit/mode.js"
import state from "../../edit/state.js"

import theme from "../../theme/theme.js"

import view from "../base/view.js"
import crumps from "../base/crumps.js"


titletabs = (function ()
{
    _k_.extend(titletabs, view)
    titletabs["keep"] = ['cells','name','listeners','hasFocus','allowedModes','novim','wrappable','scaling','scales','scaledExts','cellRectId','cellRectFg','cellRectOrigin']
    titletabs["meta"] = ['kind','name','dir','diff','label','text']
    function titletabs (screen, name, editor)
    {
        this.editor = editor
    
        this["onMouse"] = this["onMouse"].bind(this)
        this["draw"] = this["draw"].bind(this)
        this["layout"] = this["layout"].bind(this)
        this["fit"] = this["fit"].bind(this)
        this["rejoin"] = this["rejoin"].bind(this)
        this["adjustText"] = this["adjustText"].bind(this)
        this["fileView"] = this["fileView"].bind(this)
        this["load"] = this["load"].bind(this)
        this["tabFor"] = this["tabFor"].bind(this)
        this["fileChanged"] = this["fileChanged"].bind(this)
        this["restore"] = this["restore"].bind(this)
        this["entries"] = this["entries"].bind(this)
        this["paths"] = this["paths"].bind(this)
        this["anyDirty"] = this["anyDirty"].bind(this)
        this["append"] = this["append"].bind(this)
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
        this.active = null
    }

    titletabs.prototype["metaOf"] = function (tab)
    {
        var k, meta

        if (!tab.kind && !tab.label && !(tab.text != null))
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
        var _55_53_

        return (((_55_53_=mode.active[this.editor.state.name]) != null ? _55_53_ : [])).map(function (m)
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
            else if (_k_.isFunc(mode.get(st,n).attach))
            {
                mode.get(st,n).attach()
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
        if (tab.kind === 'diff')
        {
            mode.stop(st,'delta')
        }
        this.tabs.unshift(tab)
        this.adjustText()
        return tab
    }

    titletabs.prototype["append"] = function (tab)
    {
        this.tabs.push(tab)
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

    titletabs.prototype["diffEntry"] = function (tab)
    {
        return {kind:'diff',name:tab.name,label:tab.label,dir:tab.dir,patch:JSON.stringify(tab.diff)}
    }

    titletabs.prototype["diffTab"] = function (entry)
    {
        return {kind:'diff',name:entry.name,label:entry.label,dir:entry.dir,diff:JSON.parse(entry.patch)}
    }

    titletabs.prototype["entries"] = function (current)
    {
        var list, tab, text

        list = []
        if (current)
        {
            list.push(current)
        }
        var list1 = _k_.list(this.tabs)
        for (var _a_ = 0; _a_ < list1.length; _a_++)
        {
            tab = list1[_a_]
            if (tab.kind === 'diff')
            {
                list.push(this.diffEntry(tab))
            }
            else if ((tab.text != null))
            {
                text = tab.state.s.lines.map(function (l)
                {
                    return kseg.str(l)
                }).join('\n')
                if (_k_.empty((tab.label)) && _k_.empty((text)))
                {
                    continue
                }
                list.push((!_k_.empty((tab.label)) ? {label:tab.label,text:text} : {text:text}))
            }
            else if (tab.file && !this.isDirty(tab))
            {
                list.push(tab.file)
            }
        }
        return list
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
            if (old.kind === 'diff' && tab.kind !== 'diff')
            {
                mode.stop(st,'delta')
            }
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
        var tf, _185_26_

        tf = new crumps(this.screen,'title_tab')
        tf.omitDir = true
        tf.fileStyle = 'row'
        tf.bubble.setColor('bg',theme.title.tabs)
        tf.bubble.setColor('hover',theme.hover.bg)
        tf.setColor('empty',theme.title.dark)
        if (this.isDirty(tab))
        {
            tf.setIcon('file','●',theme.title.dirty)
        }
        tf.set((((_185_26_=tab.label) != null ? _185_26_ : ((tab.file ? slash.tilde(tab.file) : 'untitled')))),{ext:(((tab.text != null) && !_k_.empty((tab.label)) ? 'msg' : ''))})
        tf.on('action',(function (action)
        {
            if (action === 'file')
            {
                return this.emit('action','click',tab)
            }
        }).bind(this))
        return tf
    }

    titletabs.prototype["adjustText"] = function ()
    {
        this.files = this.tabs.map((function (tab)
        {
            return this.fileView(tab)
        }).bind(this))
        return this.rejoin()
    }

    titletabs.prototype["rejoin"] = function ()
    {
        var tf

        var list = _k_.list(this.files)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            tf = list[_a_]
            tf.layout(tf.cells.x,tf.cells.y,tf.want(),1)
        }
        this.rounded = this.files.map(function (tf)
        {
            return tf.bubble.rounded
        }).join('')
        return this.width = this.files.reduce((function (s, tf)
        {
            return s + tf.want()
        }),0)
    }

    titletabs.prototype["fit"] = function (w)
    {
        var extra, lens, limit, tf, width

        lens = this.files.map(function (tf)
        {
            return tf.textWidth()
        })
        extra = this.files.map(function (tf)
        {
            return tf.extraWidth()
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
        return this.rejoin()
    }

    titletabs.prototype["layout"] = function (x, y, w, h)
    {
        titletabs.__super__.layout.call(this,x,y,w,h)
    
        var tf

        var list = _k_.list(this.files)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            tf = list[_a_]
            w = tf.want()
            tf.layout(x,y,w,1)
            x += w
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGV0YWJzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L3RpdGxlL3RpdGxldGFicy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFTO0lBQU07O09BQ04sV0FBUDs7T0FDTyxXQUFaO09BQWlCLFlBQWpCOztPQUNZLFlBQVo7O09BQ1ksV0FBZjtPQUFvQixhQUFwQjs7O0FBRU4sYUFBRDs7MEJBQVc7SUFTUCxXQUFDLFVBQU8sUUFBUSxPQUFPLFlBQVksV0FBVyxlQUFlLFFBQVEsWUFBWSxVQUFVLFNBQVMsYUFBYSxhQUFhLGFBQWE7SUFDM0ksV0FBQyxVQUFPLE9BQU8sT0FBTyxNQUFNLE9BQU8sUUFBUTthQUUzQyxXQUFHLFFBQU8sTUFBTTs7UUFBRDs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O2tEQUVMLE9BQU87UUFFYixLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUMsVUFBVTtRQUNYLEtBQUMsU0FBVTs7O3lCQUVmLHFCQUFROzs7O2FBRVUsSUFBSSxTQUFhLElBQUksV0FBYyxJQUFJOzttQkFBbkQ7O1FBQ0Y7NEJBQ1MsVUFBVTs7O1lBQWY7aUJBQ29CLElBQUk7O2dCQUF4QixLQUFLLEtBQUssSUFBSTs7O2VBQ2xCOzs7eUJBRUo7O1FBQVUsS0FBQztlQUFXLEtBQUM7Ozt5QkFFdkIsc0JBQVM7O2VBQU0sT0FBTyxLQUFLLElBQUksaUJBQVE7O3FCQUFvQixXQUFULEdBQUcsaUJBQXFCLEVBQUssVUFBVTs7Ozt5QkFFekYsb0JBQU87Ozs7UUFFSDs0QkFDUyxLQUFDLFFBQVE7OztZQUFkO1lBQ0EsUUFBUSxLQUFLLEdBQUc7bUJBQ1QsR0FBRzs7ZUFDZDs7O3lCQUVKLGtCQUFLOzs7O1FBRUQsS0FBSyxLQUFDLE9BQU87NEJBQ0osS0FBQyxRQUFROzs7WUFBZDttQkFDTyxHQUFHOztlQUNkLE9BQU8sT0FBTyxHQUFHOzs7eUJBRXJCOzs7OzBCQUFpQixLQUFLLE9BQU8sS0FBQyxPQUFPLE1BQU0sZ0NBQVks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
