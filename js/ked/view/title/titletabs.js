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
    titletabs["keep"] = ['cells','name','listeners','hasFocus','allowedModes','novim','wrappable','scaling','scales','scaledExts','cellRectId','cellRectFg','cellRectOrigin','selRectIds','selRectKey']
    titletabs["meta"] = ['kind','name','dir','diff','label','text']
    function titletabs (screen, name, editor)
    {
        this.screen = screen
        this.name = name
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
        titletabs.__super__.constructor.call(this,this.screen,this.name)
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
        var _56_53_

        return (((_56_53_=mode.active[this.editor.state.name]) != null ? _56_53_ : [])).map(function (m)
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
        var tf, _186_26_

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
        tf.set((((_186_26_=tab.label) != null ? _186_26_ : ((tab.file ? slash.tilde(tab.file) : 'untitled')))),{ext:(((tab.text != null) && !_k_.empty((tab.label)) ? 'msg' : ''))})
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGV0YWJzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L3RpdGxlL3RpdGxldGFicy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFTO0lBQU07O09BQ04sV0FBUDs7T0FDTyxXQUFaO09BQWlCLFlBQWpCOztPQUNZLFlBQVo7O09BQ1ksV0FBZjtPQUFvQixhQUFwQjs7O0FBRU4sYUFBRDs7MEJBQVc7SUFVUCxXQUFDLFVBQU8sUUFBUSxPQUFPLFlBQVksV0FBVyxlQUFlLFFBQVEsWUFBWSxVQUFVLFNBQVMsYUFBYSxhQUFhLGFBQWEsaUJBQWlCLGFBQWE7SUFDekssV0FBQyxVQUFPLE9BQU8sT0FBTyxNQUFNLE9BQU8sUUFBUTthQUUzQyxXQUFJLFFBQVEsTUFBTTs7UUFBZjtRQUFRO1FBQU07Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztrREFFUCxLQUFDLE9BQU8sS0FBQztRQUVmLEtBQUM7UUFDRCxLQUFDO1FBQ0QsS0FBQyxVQUFVO1FBQ1gsS0FBQyxTQUFVOzs7eUJBRWYscUJBQVE7Ozs7YUFFVSxJQUFJLFNBQWEsSUFBSSxXQUFjLElBQUk7O21CQUFuRDs7UUFDRjs0QkFDUyxVQUFVOzs7WUFBZjtpQkFDb0IsSUFBSTs7Z0JBQXhCLEtBQUssS0FBSyxJQUFJOzs7ZUFDbEI7Ozt5QkFFSjs7UUFBVSxLQUFDO2VBQVcsS0FBQzs7O3lCQUV2QixzQkFBUzs7ZUFBTSxPQUFPLEtBQUssSUFBSSxpQkFBUTs7cUJBQW9CLFdBQVQsR0FBRyxpQkFBcUIsRUFBSyxVQUFVOzs7O3lCQUV6RixvQkFBTzs7OztRQUVIOzRCQUNTLEtBQUMsUUFBUTs7O1lBQWQ7WUFDQSxRQUFRLEtBQUssR0FBRzttQkFDVCxHQUFHOztlQUNkOzs7eUJBRUosa0JBQUs7Ozs7UUFFRCxLQUFLLEtBQUMsT0FBTzs0QkFDSixLQUFDLFFBQVE7OztZQUFkO21CQUNPLEdBQUc7O2VBQ2QsT0FBTyxPQUFPLEdBQUc7Ozt5QkFFckI7Ozs7MEJBQWlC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
