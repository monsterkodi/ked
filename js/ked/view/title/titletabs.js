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
        this["park"] = this["park"].bind(this)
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

    titletabs.prototype["park"] = function (file)
    {
        var st, tab

        st = this.editor.state
        tab = {file:file,modes:this.activeModes(),state:this.strip(st)}
        this.put(this.strip(new state(st.cells,st.owner())))
        this.tabs.unshift(tab)
        this.adjustText()
        return tab
    }

    titletabs.prototype["load"] = function (tab, file)
    {
        var index, oldLines, st

        index = this.tabs.indexOf(tab)
        if (index < 0)
        {
            return
        }
        st = this.editor.state
        oldLines = st.s.lines
        this.tabs.splice(index,1)
        this.tabs.unshift({file:file,modes:this.activeModes(),state:this.strip(st)})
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
        tf.set((tab.file ? slash.tilde(tab.file) : 'untitled'))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGV0YWJzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9rb2RlL2tlZC92aWV3L3RpdGxlL3RpdGxldGFicy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQWEsVUFBQTtJQUFTOztPQUNBLFdBQVA7O09BQ08sV0FBWjtPQUFpQixZQUFqQjs7T0FDWSxZQUFaOztPQUNZLFdBQWY7O09BQ2UsZ0JBQUE7OztBQUVyQixhQUFEOzswQkFBVztJQVFQLFdBQUMsVUFBTyxRQUFRLE9BQU8sWUFBWSxXQUFXLGVBQWUsUUFBUSxZQUFZLFVBQVUsU0FBUzthQUVwRyxXQUFHLFFBQU8sTUFBTTs7UUFBRDs7Ozs7Ozs7Ozs7Ozs7a0RBRUwsT0FBTztRQUViLEtBQUM7UUFDRCxLQUFDO1FBQ0QsS0FBQyxVQUFVOzs7eUJBRWY7O1FBQVUsS0FBQztlQUFXLEtBQUM7Ozt5QkFFdkIsc0JBQVM7O2VBQU0sT0FBTyxLQUFLLElBQUksaUJBQVE7O3FCQUFvQixXQUFULEdBQUcsaUJBQXFCLEVBQUssVUFBVTs7Ozt5QkFFekYsb0JBQU87Ozs7UUFFSDs0QkFDUyxLQUFDLFFBQVE7OztZQUFkO1lBQ0EsUUFBUSxLQUFLLEdBQUc7bUJBQ1QsR0FBRzs7ZUFDZDs7O3lCQUVKLGtCQUFLOzs7O1FBRUQsS0FBSyxLQUFDLE9BQU87NEJBQ0osS0FBQyxRQUFROzs7WUFBZDttQkFDTyxHQUFHOztlQUNkLE9BQU8sT0FBTyxHQUFHOzs7eUJBRXJCOzs7OzBCQUFpQixLQUFLLE9BQU8sS0FBQyxPQUFPLE1BQU0sZ0NBQVksY0FBSzs7bUJBQU0sRUFBRTs7Ozt5QkFFcEUsd0JBQVc7Ozs7UUFFUCxLQUFLLEtBQUMsT0FBTzs0QkFDSixLQUFDOzs7WUFBTjt5QkFDdUIsRUFBSzs7Z0JBQTVCLEtBQUssS0FBSyxHQUFHOzs7NkJBQ1I7OztZQUFMO2lCQUN1QixLQUFLLFNBQVMsR0FBRzs7Z0JBQXhDLEtBQUssTUFBTSxHQUFHOzs7Ozt5QkFFdEIsbUJBQU07Ozs7UUFFRixLQUFNLEtBQUMsT0FBTztRQUNkLE9BQU0sS0FBSyxLQUFLLE1BQU0sS0FBQyxjQUFjLE1BQU0sS0FBQyxNQUFNO1FBQ2xELEtBQUMsSUFBSSxLQUFDLFVBQVUsTUFBTSxHQUFHLE1BQU0sR0FBRztRQUNsQyxLQUFDLEtBQUssUUFBUTtRQUNkLEtBQUM7ZUFDRDs7O3lCQUVKLG1CQUFNLEtBQUk7Ozs7UUFFTixRQUFRLEtBQUMsS0FBSyxRQUFRO1lBQ2pCLFFBQVE7Ozs7UUFFYixLQUFXLEtBQUMsT0FBTztRQUNuQixXQUFXLEdBQUcsRUFBRTtRQUVoQixLQUFDLEtBQUssT0FBTyxNQUFNO1FBQ25CLEtBQUMsS0FBSyxTQUFRLEtBQUssS0FBSyxNQUFNLEtBQUMsY0FBYyxNQUFNLEtBQUMsTUFBTTtRQUMxRCxLQUFDLElBQUksSUFBSTtRQUNULEtBQUMsVUFBVSxJQUFJO1FBQ2YsS0FBQztRQUVELEdBQUcsS0FBSyxnQkFBZ0IsS0FBSyxVQUFVLFNBQVMsR0FBRyxFQUFFO1FBQ3JELEdBQUcsS0FBSyxlQUFlLEdBQUcsRUFBRTtRQUM1QixHQUFHLEtBQUs7UUFDUixHQUFHLEtBQUs7UUFDUixHQUFHLEtBQUs7UUFDUixHQUFHLEtBQUs7ZUFDUjs7O3lCQUVKLHVCQUFVOzs7O1FBRU4sU0FBUyxVQUFVLEtBQUMsT0FBTztRQUMzQixHQUFHLFNBQVMsS0FBSyxNQUFNLE1BQU07UUFDN0IsR0FBRyxLQUFJLElBQUksT0FBTyxNQUFNLE1BQU0sSUFBSSxRQUFRO1FBQzFDLEdBQUcsR0FBRyxvQkFBVTs7bUJBQVcsS0FBQyxLQUFLLFNBQVMsT0FBTzs7ZUFDakQ7Ozt5QkFFSjs7UUFFSSxLQUFDLFFBQVUsS0FBQyxLQUFLLGVBQUs7O21CQUFRLEtBQUMsU0FBUzs7ZUFDeEMsS0FBQyxVQUFVLEtBQUMsTUFBTSxjQUFLOzttQkFBTyxHQUFHO1dBQVMsS0FBSzs7O3lCQUVuRCxxQkFBUSxHQUFFLEdBQUUsR0FBRTs7NkNBRUosRUFBRSxFQUFFLEVBQUU7Ozs7NEJBQ0YsS0FBQzs7O1lBQVA7WUFDQSxHQUFHLE9BQU8sRUFBRSxFQUFFLEdBQUcsUUFBUSxPQUFPO1lBQ2hDLEtBQUssR0FBRyxRQUFROzs7O3lCQUV4Qjs7OztZQUVTLEtBQUM7Ozs7NEJBRUksS0FBQzs7O1lBQVA7WUFDQSxHQUFHOzs7O3lCQUVYLHNCQUFTOzs7O1FBRUwsU0FBUzs0QkFDQyxLQUFDOzs7WUFBUDtZQUNBLE1BQU0sR0FBRyxRQUFRO2dCQUNEOztnQkFBaEIsU0FBUzs7O2VBQ2I7OztXQS9HUDs7O2VBaUhNIn0=
