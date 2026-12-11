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

import titlefile from "./titlefile.js"


titletabs = (function ()
{
    _k_.extend(titletabs, view)
    titletabs["keep"] = ['cells','name','listeners','hasFocus','allowedModes','novim','wrappable','scaling','scales','scaledExts','cellRectId','cellRectFg']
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
            if ((tab.text != null))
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
        var tf, _172_26_

        tf = new titlefile(this.screen,'title_tab')
        tf.setColor('bg',theme.title.tabs)
        tf.setColor('empty',theme.title.dark)
        tf.set((((_172_26_=tab.label) != null ? _172_26_ : ((tab.file ? slash.tilde(tab.file) : 'untitled')))),this.isDirty(tab),(((tab.text != null) && !_k_.empty((tab.label)) ? 'msg' : '')))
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
        return this.rejoin()
    }

    titletabs.prototype["rejoin"] = function ()
    {
        this.rounded = this.files.map(function (tf)
        {
            return tf.rounded
        }).join('')
        return this.width = this.files.reduce((function (s, tf)
        {
            return s + tf.width
        }),0)
    }

    titletabs.prototype["fit"] = function (w)
    {
        var extra, lens, limit, tf, width

        lens = this.files.map(function (tf)
        {
            return kseg(tf.row.text).length
        })
        extra = this.files.map(function (tf)
        {
            return tf.width - kseg(tf.text).length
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
            tf.layout(x,y,tf.width,1)
            x += tf.width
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGV0YWJzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L3RpdGxlL3RpdGxldGFicy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFTO0lBQU07O09BQ04sV0FBUDs7T0FDTyxXQUFaO09BQWlCLFlBQWpCOztPQUNZLFlBQVo7O09BQ1ksV0FBZjs7T0FDZSxnQkFBQTs7O0FBRXJCLGFBQUQ7OzBCQUFXO0lBU1AsV0FBQyxVQUFPLFFBQVEsT0FBTyxZQUFZLFdBQVcsZUFBZSxRQUFRLFlBQVksVUFBVSxTQUFTLGFBQWEsYUFBYTtJQUM5SCxXQUFDLFVBQU8sT0FBTyxPQUFPLE1BQU0sT0FBTyxRQUFRO2FBRTNDLFdBQUcsUUFBTyxNQUFNOztRQUFEOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7a0RBRUwsT0FBTztRQUViLEtBQUM7UUFDRCxLQUFDO1FBQ0QsS0FBQyxVQUFVO1FBQ1gsS0FBQyxTQUFVOzs7eUJBRWYscUJBQVE7Ozs7YUFFVSxJQUFJLFNBQWEsSUFBSSxXQUFjLElBQUk7O21CQUFuRDs7UUFDRjs0QkFDUyxVQUFVOzs7WUFBZjtpQkFDb0IsSUFBSTs7Z0JBQXhCLEtBQUssS0FBSyxJQUFJOzs7ZUFDbEI7Ozt5QkFFSjs7UUFBVSxLQUFDO2VBQVcsS0FBQzs7O3lCQUV2QixzQkFBUzs7ZUFBTSxPQUFPLEtBQUssSUFBSSxpQkFBUTs7cUJBQW9CLFdBQVQsR0FBRyxpQkFBcUIsRUFBSyxVQUFVOzs7O3lCQUV6RixvQkFBTzs7OztRQUVIOzRCQUNTLEtBQUMsUUFBUTs7O1lBQWQ7WUFDQSxRQUFRLEtBQUssR0FBRzttQkFDVCxHQUFHOztlQUNkOzs7eUJBRUosa0JBQUs7Ozs7UUFFRCxLQUFLLEtBQUMsT0FBTzs0QkFDSixLQUFDLFFBQVE7OztZQUFkO21CQUNPLEdBQUc7O2VBQ2QsT0FBTyxPQUFPLEdBQUc7Ozt5QkFFckI7Ozs7MEJBQWlCLEtBQUssT0FBTyxLQUFDLE9BQU8sTUFBTSxnQ0FBWSxjQUFLOzttQkFBTSxFQUFFOzs7O3lCQUVwRSx3QkFBVzs7OztRQUVQLEtBQUssS0FBQyxPQUFPOzRCQUNKLEtBQUM7OztZQUFOO3lCQUN1QixFQUFLOztnQkFBNUIsS0FBSyxLQUFLLEdBQUc7Ozs2QkFDUjs7O1lBQUw7aUJBQ08sS0FBSyxTQUFTLEdBQUc7O2dCQUNwQixLQUFLLE1BQU0sR0FBRzs7cUJBQ2UsV0FBekIsS0FBSyxJQUFJLEdBQUcsR0FBRzs7Z0JBQ25CLEtBQUssSUFBSSxHQUFHLEdBQUc7Ozs7O3lCQUUzQjs7OztRQUVJLEtBQUssS0FBQyxPQUFPO2VBQ2IsS0FBQyxJQUFJLEtBQUMsVUFBVSxNQUFNLEdBQUcsTUFBTSxHQUFHOzs7eUJBRXRDLG1CQUFNOzs7O1FBRUYsS0FBTSxLQUFDLE9BQU87UUFDZCxNQUFNLE9BQU8sUUFBUSxLQUFLLEtBQUssTUFBTSxLQUFDLGNBQWMsTUFBTSxLQUFDLE1BQU0sS0FBSyxLQUFDO1FBQ3ZFLEtBQUMsU0FBUztRQUNWLEtBQUM7WUFDdUIsSUFBSSxTQUFROztZQUFwQyxLQUFLLEtBQUssR0FBRzs7UUFDYixLQUFDLEtBQUssUUFBUTtRQUNkLEtBQUM7ZUFDRDs7O3lCQUVKLHFCQUFROztRQUVKLEtBQUMsS0FBSyxLQUFLO1FBQ1gsS0FBQztlQUNEOzs7eUJBRUosc0JBQVM7O2VBQU8sSUFBSSxTQUFRLFdBQVcsSUFBSSxrQkFBVyxNQUFNLFVBQVUsUUFBUSxLQUFLLElBQUk7Ozt5QkFFdkY7O2VBQWEsS0FBQyxLQUFLLGdCQUFNOzttQkFBUSxLQUFDLFFBQVE7Ozs7eUJBRTFDOztlQUFVLEtBQUMsS0FBSyxrQkFBUTs7bUJBQVEsSUFBSSxTQUFhLEtBQUMsUUFBUTt1QkFBTSxjQUFLOzttQkFBUSxJQUFJOzs7O3lCQUVqRixzQkFBUzs7OztRQUVMO1lBQ3FCOztZQUFyQixLQUFLLEtBQUs7OzZCQUNDLEtBQUM7OztZQUFSO2lCQUNHLElBQUk7O2dCQUNILE9BQU8sSUFBSSxNQUFNLEVBQUUsTUFBTSxjQUFLOzsyQkFBTSxLQUFLLElBQUk7bUJBQUcsS0FBSzsrQkFDbkMsSUFBSSxzQkFBaUI7O29CQUF2Qzs7Z0JBQ0EsS0FBSyxrQkFBVyxJQUFJLFdBQVUsTUFBTSxJQUFJLE1BQU0sS0FBSyxTQUFTLEtBQUs7O3FCQUM3RCxJQUFJLFNBQWEsS0FBQyxRQUFROztnQkFDOUIsS0FBSyxLQUFLLElBQUk7OztlQUN0Qjs7O3lCQUVKLHNCQUFTOzs7O29CQUVPLGdCQUFBOzs7WUFBUjtpQkFDNEIsS0FBQyxPQUFPOztnQkFBcEMsS0FBQyxLQUFLLE1BQUssS0FBSzs7O2VBQ3BCLEtBQUM7Ozt5QkFFTCwwQkFBYTs7OztZQUVOLE1BQU0sV0FBVSxhQUFhLE1BQU0scUJBQWEsTUFBTSxLQUFDLE9BQU8sTUFBTTs7WUFDbkUsSUFBSSxPQUFPLE1BQU07WUFDakIsS0FBQzs7O2NBR0ksTUFBTSxLQUFDLE9BQU8sTUFBTTs7OztnQkFFdEIsTUFBTTs7aUJBQ1Q7aUJBQVM7dUJBQVcsSUFBSSxRQUFROztpQkFDaEM7cUJBQ1csS0FBQyxRQUFROztvQkFDWixLQUFDLEtBQUssT0FBTyxLQUFDLEtBQUssUUFBUSxLQUFLOzJCQUNoQyxLQUFDOzs7Ozs7O3lCQUVqQixxQkFBUTs7ZUFBUSxLQUFDLEtBQUssZUFBTTs7bUJBQVEsSUFBSSxRQUFTLE1BQU0sU0FBUyxJQUFJLEtBQUs7Ozs7eUJBRXpFLG1CQUFNLEtBQUksTUFBSyxLQUFHOzs7O1FBRWQsUUFBUSxLQUFDLEtBQUssUUFBUTtZQUNqQixRQUFROzs7O1FBRWIsS0FBVyxLQUFDLE9BQU87UUFDbkIsV0FBVyxHQUFHLEVBQUU7UUFFaEIsS0FBQyxLQUFLLE9BQU8sTUFBTTtRQUNuQixNQUFNLE9BQU8sUUFBUSxLQUFLLEtBQUssTUFBTSxLQUFDLGNBQWMsTUFBTSxLQUFDLE1BQU0sS0FBSyxLQUFDO1FBQ3ZFLEtBQUMsU0FBUyxLQUFDLE9BQU87Z0JBQ1g7O2lCQUNIO2dCQUFVLEtBQUMsS0FBSyxRQUFROztpQkFDeEI7Z0JBQVUsS0FBQyxLQUFLLEtBQUs7Ozs7YUFFbEIsSUFBSTs7WUFDUCxLQUFDO2dCQUN1QixJQUFJLFNBQVEsVUFBVyxJQUFJLFNBQVE7O2dCQUEzRCxLQUFLLEtBQUssR0FBRzs7WUFDYixLQUFDO21CQUNDOztRQUVOLEtBQUMsSUFBSSxJQUFJO1FBQ1QsS0FBQyxVQUFVLElBQUk7UUFDZixLQUFDO1FBRUQsR0FBRyxLQUFLLGdCQUFnQixLQUFLLFVBQVUsU0FBUyxHQUFHLEVBQUU7UUFDckQsR0FBRyxLQUFLLGVBQWUsR0FBRyxFQUFFO1FBQzVCLEdBQUcsS0FBSztRQUNSLEdBQUcsS0FBSztRQUNSLEdBQUcsS0FBSztRQUNSLEdBQUcsS0FBSztlQUNSOzs7eUJBRUosdUJBQVU7Ozs7UUFFTixTQUFTLFVBQVUsS0FBQyxPQUFPO1FBQzNCLEdBQUcsU0FBUyxLQUFRLE1BQU0sTUFBTTtRQUNoQyxHQUFHLFNBQVMsUUFBUSxNQUFNLE1BQU07UUFDaEMsR0FBRyxnQkFBSyxJQUFJLDhCQUFTLElBQUksT0FBTyxNQUFNLE1BQU0sSUFBSSxRQUFRLGVBQWEsS0FBQyxRQUFRLFFBQU0sSUFBSSw2QkFBZ0IsSUFBSSxVQUFTLFFBQVE7UUFDN0gsR0FBRyxHQUFHLG9CQUFVOzttQkFBVyxLQUFDLEtBQUssU0FBUyxPQUFPOztlQUNqRDs7O3lCQUVKOztRQUVJLEtBQUMsUUFBUSxLQUFDLEtBQUssZUFBSzs7bUJBQVEsS0FBQyxTQUFTOztlQUN0QyxLQUFDOzs7eUJBRUw7O1FBRUksS0FBQyxVQUFVLEtBQUMsTUFBTSxjQUFLOzttQkFBTyxHQUFHO1dBQVMsS0FBSztlQUMvQyxLQUFDLFFBQVUsS0FBQyxNQUFNLGtCQUFTLEdBQUU7O21CQUFPLElBQUksR0FBRztXQUFPOzs7eUJBRXRELGtCQUFLOzs7O1FBRUQsT0FBUSxLQUFDLE1BQU0sY0FBSzs7bUJBQU8sS0FBSyxHQUFHLElBQUksTUFBTTs7UUFDN0MsUUFBUSxLQUFDLE1BQU0sY0FBSzs7bUJBQU8sR0FBRyxRQUFRLEtBQUssR0FBRyxNQUFNOztRQUVwRCxrQkFBUTs7bUJBQVMsS0FBSyxrQkFBUyxHQUFFLEdBQUU7O3VCQUFNLElBQUksTUFBTSxPQUFNLFNBQVUsSUFBSSxRQUFRLFFBQVE7ZUFBSTs7UUFFM0YsUUFBUTtZQUNMLE1BQU0sUUFBUTs7WUFDYixRQUFRLEtBQUssT0FBSTttQkFDWCxRQUFRLEtBQU0sTUFBTSxTQUFTOztnQkFDL0IsU0FBUzs7OzRCQUVQLEtBQUM7OztZQUFQO1lBQ0EsR0FBRyxTQUFTOztlQUNoQixLQUFDOzs7eUJBRUwscUJBQVEsR0FBRSxHQUFFLEdBQUU7OzZDQUVKLEVBQUUsRUFBRSxFQUFFOzs7OzRCQUNGLEtBQUM7OztZQUFQO1lBQ0EsR0FBRyxPQUFPLEVBQUUsRUFBRSxHQUFHLE1BQU07WUFDdkIsS0FBSyxHQUFHOzs7O3lCQUVoQjs7OztZQUVTLEtBQUM7Ozs7NEJBRUksS0FBQzs7O1lBQVA7WUFDQSxHQUFHOzs7O3lCQUVYLHNCQUFTOzs7O1FBRUwsU0FBUzs0QkFDQyxLQUFDOzs7WUFBUDtZQUNBLE1BQU0sR0FBRyxRQUFRO2dCQUNEOztnQkFBaEIsU0FBUzs7O2VBQ2I7OztXQXZOUDs7O2VBeU5NIn0=
