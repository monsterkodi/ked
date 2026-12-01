var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, isArr: function (o) {return Array.isArray(o)}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }}

var harness, test_ked

import kxk from "../../kxk.js"
let post = kxk.post
let sleep = kxk.sleep
let keyinfo = kxk.keyinfo
let slash = kxk.slash
let nfs = kxk.nfs
let util = kxk.util

import screen from "../view/screen/screen.js"
import ttio from "../view/screen/ttio.js"
import vterm from "../view/screen/vterm.js"

import mode from "../edit/mode.js"

import belt from "../edit/tool/belt.js"

import ked from "../ked.js"

import tester from "../../kode/tester.js"

test_ked = null

harness = (function ()
{
    function harness ()
    {}

    harness["ked"] = async function ()
    {
        if (!test_ked)
        {
            test_ked = await ked(['-T'])
            tester.on('teardown',test_ked.shutdown)
            await this.copyFixture()
            await test_ked.ready()
            this.attachSetup(test_ked)
            this.attachInput(test_ked)
            this.attachFuncs(test_ked)
        }
        return test_ked
    }

    harness["attachSetup"] = function (k)
    {
        var e, s

        e = k.editor
        s = e.state
        return e.setup = function (o)
        {
            var active, curs, layout, lines, modes, name, _34_36_, _35_36_, _41_42_, _42_42_, _55_35_, _57_38_, _71_38_, _72_47_, _77_19_

            if ((o != null ? o.cols : undefined) || (o != null ? o.rows : undefined))
            {
                layout = [0,0]
                layout.push(((_34_36_=(o != null ? o.cols : undefined)) != null ? _34_36_ : e.cells.cols))
                layout.push(((_35_36_=(o != null ? o.rows : undefined)) != null ? _35_36_ : e.cells.rows))
            }
            if ((o != null ? o.layout : undefined))
            {
                layout = o.layout
            }
            if ((o != null ? o.lines : undefined))
            {
                lines = o.lines
            }
            if ((o != null ? o.text : undefined))
            {
                lines = belt.linesForText(o.text)
            }
            var list = _k_.list([].concat(((_41_42_=(o != null ? o.hide : undefined)) != null ? _41_42_ : [])))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                name = list[_a_]
                e[name].hide()
            }
            var list1 = _k_.list([].concat(((_42_42_=(o != null ? o.show : undefined)) != null ? _42_42_ : [])))
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                name = list1[_b_]
                e[name].show()
            }
            if ((o != null ? o.fresh : undefined))
            {
                s.novim = s.novimState()
                k.session.clear()
                s.clearHistory()
            }
            if ((o != null ? o.file : undefined))
            {
                k.setCurrentFile(o.file)
            }
            e.complete.hide()
            e.gutter.clearChanges()
            if (!_k_.empty(layout))
            {
                e.layout(...layout)
            }
            if ((o != null ? o.init : undefined))
            {
                e.screen.init()
            }
            s.syntax.setExt(((_55_35_=(o != null ? o.ext : undefined)) != null ? _55_35_ : 'txt'))
            if ((lines != null))
            {
                s.loadLines(lines)
            }
            s.applyScales(((_57_38_=(o != null ? o.scales : undefined)) != null ? _57_38_ : {}))
            if ((o != null ? o.view : undefined))
            {
                s.setView(o.view)
            }
            if ((o != null ? o.cursors : undefined))
            {
                curs = o.cursors
                if (_k_.isArr(curs[0]) && _k_.isNum(curs[0][0]))
                {
                    curs = [curs]
                }
                s.setCursors(...curs)
            }
            if ((o != null ? o.mc : undefined))
            {
                s.setMainCursor(o.mc)
            }
            if ((o != null ? o.stepScales : undefined))
            {
                s.stepScales(o.stepScales)
            }
            if ((o != null ? o.hl : undefined))
            {
                s.setHighlights(o.hl)
            }
            if ((o != null ? o.highlights : undefined))
            {
                s.setHighlights(o.highlights)
            }
            if ((o != null ? o.selections : undefined))
            {
                s.setSelections(o.selections)
            }
            modes = [].concat(((_71_38_=(o != null ? o.mode : undefined)) != null ? _71_38_ : []))
            var list2 = _k_.list((((_72_47_=mode.active[s.name]) != null ? _72_47_ : [])).slice())
            for (var _c_ = 0; _c_ < list2.length; _c_++)
            {
                active = list2[_c_]
                if (!(_k_.in(active.name,modes)))
                {
                    mode.stop(s,active.name)
                }
            }
            var list3 = _k_.list(modes)
            for (var _d_ = 0; _d_ < list3.length; _d_++)
            {
                name = list3[_d_]
                mode.start(s,name)
            }
            ;(o != null ? typeof (_77_19_=o.func) === "function" ? _77_19_() : undefined : undefined)
            return e.draw()
        }
    }

    harness["attachInput"] = function (k)
    {
        var send

        send = function (combo, event, view)
        {
            var _87_26_

            if ((view != null))
            {
                view.grabFocus()
                k.inputView = view
            }
            if ((k.inputView != null ? k.inputView.hasFocus() : undefined))
            {
                return k.inputView.onKey(combo,event)
            }
            else
            {
                return k.onKey(combo,event)
            }
        }
        k.key = function (combo, view)
        {
            return send(combo,keyinfo.forCombo(combo),view)
        }
        return k.type = function (text, view)
        {
            var ch, combo, i

            var list = _k_.list(text.split(''))
            for (i = 0; i < list.length; i++)
            {
                ch = list[i]
                combo = (ch === ' ' ? 'space' : ch)
                send(combo,{key:combo,combo:combo,char:ch,mod:''},((i === 0 ? view : null)))
            }
        }
    }

    harness["attachFuncs"] = function (k)
    {
        k.load = async function (p)
        {
            return await k.loadFile(k.files(p))
        }
        k.files = function (p = '')
        {
            return util.testPath(slash.path('files',p))
        }
        k.check = this.checkFixture
        return k.reset = async function ()
        {
            await nfs.remove(k.files())
            return await copyFixture()
        }
    }

    harness["checkFixture"] = function ()
    {
        return true
    }

    harness["copyFixture"] = async function ()
    {
        var dst, src

        src = slash.path(_k_.dir(),'../../../kode/ked/test/files')
        dst = util.testPath('files')
        return await nfs.copy(src,dst)
    }

    return harness
})()

export default harness;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaGFybmVzcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9oYXJuZXNzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDVSxVQUFBO0lBQVc7SUFBSztJQUFNO0lBQVE7SUFBTTtJQUFJOztPQUM3QixhQUFSO09BQWUsV0FBZjtPQUFvQixZQUFwQjs7T0FDUSxXQUFkOztPQUNjLFdBQVQ7O09BQ1MsVUFBQTs7T0FDQSxhQUFYOztBQUVWLFdBQVc7O0FBQ1YsV0FBRDs7Ozs7SUFHSSxTQUFDOzthQUVVOztZQUNILGlCQUFZLEtBQUs7WUFDakIsT0FBTyxHQUFHLFdBQVcsU0FBUztrQkFDNUIsS0FBQztrQkFDRCxTQUFTO1lBQ1gsS0FBQyxZQUFZO1lBQ2IsS0FBQyxZQUFZO1lBQ2IsS0FBQyxZQUFZOztlQUNqQjs7O0lBRUosU0FBQywwQkFBYTs7OztRQUVWLElBQUksRUFBRTtRQUNOLElBQUksRUFBRTtlQUVOLEVBQUUsa0JBQVE7Ozs7aUJBRUgsWUFBQSxFQUFHLHNCQUFRLFlBQUEsRUFBRzs7Z0JBQ2IsVUFBVSxFQUFFO2dCQUNaLE9BQU8sZ0JBQUssWUFBQSxFQUFHLHVDQUFPLEVBQUUsTUFBTTtnQkFDOUIsT0FBTyxnQkFBSyxZQUFBLEVBQUcsdUNBQU8sRUFBRSxNQUFNOztpQkFDYixZQUFBLEVBQUc7O2dCQUF4QixTQUFTLEVBQUU7O2lCQUVVLFlBQUEsRUFBRzs7Z0JBQXhCLFFBQVMsRUFBRTs7aUJBQzJCLFlBQUEsRUFBRzs7Z0JBQXpDLFFBQVMsS0FBSyxhQUFhLEVBQUU7O21DQUVkLGtCQUFPLFlBQUEsRUFBRzs7O2dCQUFyQjtnQkFBa0MsRUFBRSxNQUFNOztvQ0FDL0Isa0JBQU8sWUFBQSxFQUFHOzs7Z0JBQXJCO2dCQUFrQyxFQUFFLE1BQU07O2lCQUUzQyxZQUFBLEVBQUc7O2dCQUNGLEVBQUUsUUFBUSxFQUFFO2dCQUNaLEVBQUUsUUFBUTtnQkFDVixFQUFFOztpQkFFcUIsWUFBQSxFQUFHOztnQkFBOUIsRUFBRSxlQUFlLEVBQUU7O1lBRW5CLEVBQUUsU0FBUztZQUNYLEVBQUUsT0FBTzsyQkFDNkI7O2dCQUF0QyxFQUFFLFVBQU87O2lCQUN1QixZQUFBLEVBQUc7O2dCQUFuQyxFQUFFLE9BQU87O1lBQ1QsRUFBRSxPQUFPLGtCQUFPLFlBQUEsRUFBRyxzQ0FBTTtpQkFDTzs7Z0JBQWhDLEVBQUUsVUFBYzs7WUFDaEIsRUFBRSx1QkFBYyxZQUFBLEVBQUc7aUJBQ2EsWUFBQSxFQUFHOztnQkFBbkMsRUFBRSxRQUFjLEVBQUU7O2lCQUNmLFlBQUEsRUFBRzs7Z0JBQ0YsT0FBTyxFQUFFO29CQUNtQixVQUFYLEtBQUssT0FBNEIsVUFBZCxLQUFLLEdBQUc7O29CQUE1QyxRQUFROztnQkFDUixFQUFFLGNBQVc7O2lCQUNlLFlBQUEsRUFBRzs7Z0JBQW5DLEVBQUUsY0FBYyxFQUFFOztpQkFDYyxZQUFBLEVBQUc7O2dCQUFuQyxFQUFFLFdBQWMsRUFBRTs7aUJBQ2MsWUFBQSxFQUFHOztnQkFBbkMsRUFBRSxjQUFjLEVBQUU7O2lCQUNjLFlBQUEsRUFBRzs7Z0JBQW5DLEVBQUUsY0FBYyxFQUFFOztpQkFDYyxZQUFBLEVBQUc7O2dCQUFuQyxFQUFFLGNBQWMsRUFBRTs7WUFJbEIsV0FBVyxrQkFBTyxZQUFBLEVBQUc7NENBQ04sS0FBSyxPQUFPLEVBQUUsZ0NBQVk7OztnQkFBckM7NkJBQzJCLE9BQU8sS0FBWTs7b0JBQTlDLEtBQUssS0FBSyxFQUFFLE9BQU87OztpQ0FDWDs7O2dCQUFSO2dCQUNBLEtBQUssTUFBTSxFQUFFOztjQUVqQiw0QkFBQSxFQUFHO21CQUVILEVBQUU7Ozs7SUFFVixTQUFDLDBCQUFhOzs7O1FBRVYsaUJBQU8sT0FBTSxPQUFNOzs7O2lCQUNaOztnQkFDQyxLQUFLO2dCQUNMLEVBQUUsWUFBWTs7aUJBQ2YsRUFBRSxvQkFBRixFQUFFLFVBQVc7O3VCQUFhLEVBQUUsVUFBVSxNQUFNLE1BQU07Ozs7dUJBQ3hCLEVBQUUsTUFBTSxNQUFNOzs7UUFFL0MsRUFBRSxnQkFBTSxPQUFNOzttQkFBUSxLQUFLLE1BQU0sUUFBUSxTQUFTLE9BQU87O2VBRXpELEVBQUUsaUJBQU8sTUFBSzs7OztnQ0FDRSxLQUFLLE1BQU07aUJBQWhCOztnQkFBSDtnQkFDQSxTQUFRLE9BQU0sTUFBTSxVQUFVO2dCQUM5QixLQUFLLE9BQU8sSUFBSSxNQUFNLE1BQU0sTUFBTSxLQUFLLEdBQUcsSUFBSSxNQUFLLE1BQUssSUFBSSxPQUFPOzs7OztJQUUvRSxTQUFDLDBCQUFhOztRQUVWLEVBQUUsdUJBQVE7O3lCQUFRLEVBQUUsU0FBUyxFQUFFLE1BQU07O1FBQ3JDLEVBQUUsa0JBQVEsSUFBRTs7bUJBQU0sS0FBSyxTQUFTLE1BQU0sS0FBSyxRQUFROztRQUNuRCxFQUFFLFFBQVEsS0FBQztlQUNYLEVBQUU7O2tCQUNJLElBQUksT0FBTyxFQUFFO3lCQUNiOzs7O0lBRVYsU0FBQzs7ZUFBaUI7OztJQUVsQixTQUFDOzs7O1FBRUcsTUFBTSxNQUFNLEtBQU0sVUFBSTtRQUN0QixNQUFNLEtBQUssU0FBUztxQkFDbEIsSUFBSSxLQUFLLElBQUk7OztXQXRHdEI7OztlQXdHTSJ9
//# sourceURL=../../../kode/ked/util/harness.kode
