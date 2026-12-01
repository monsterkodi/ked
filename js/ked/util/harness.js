var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, isArr: function (o) {return Array.isArray(o)}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }}

var harness, real_session, test_ked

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

import belt from "../edit/tool/belt.js"

import ked from "../ked.js"

import tester from "../../kode/tester.js"

test_ked = null
real_session = null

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
            var curs, layout, lines, name, _34_36_, _35_36_, _41_42_, _42_42_, _48_35_, _50_38_, _62_19_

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
            s.syntax.setExt(((_48_35_=(o != null ? o.ext : undefined)) != null ? _48_35_ : 'txt'))
            if ((lines != null))
            {
                s.loadLines(lines)
            }
            s.applyScales(((_50_38_=(o != null ? o.scales : undefined)) != null ? _50_38_ : {}))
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
            ;(o != null ? typeof (_62_19_=o.func) === "function" ? _62_19_() : undefined : undefined)
            return e.draw()
        }
    }

    harness["attachInput"] = function (k)
    {
        var send

        send = function (combo, event, view)
        {
            var _72_26_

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

    harness["session"] = function (store = {})
    {
        var fakeGet, fakeSet, _103_19_

        fakeGet = function (key, def)
        {
            var _101_48_

            return _k_.clone((((_101_48_=store[key]) != null ? _101_48_ : def)))
        }
        fakeSet = function (key, value)
        {
            return store[key] = _k_.clone(value)
        }
        global.ked = ((_103_19_=global.ked) != null ? _103_19_ : {})
        real_session = (real_session != null ? real_session : global.ked.session)
        global.ked.session = {get:fakeGet,set:fakeSet}
        return store
    }

    harness["endSession"] = function ()
    {
        var _113_29_

        if (real_session)
        {
            global.ked.session = real_session
        }
        else
        {
            delete (global.ked != null ? global.ked.session : undefined)
        }
        return real_session = null
    }

    return harness
})()

export default harness;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaGFybmVzcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9oYXJuZXNzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDVSxVQUFBO0lBQVc7SUFBSztJQUFNO0lBQVE7SUFBTTtJQUFJOztPQUM3QixhQUFSO09BQWUsV0FBZjtPQUFvQixZQUFwQjs7T0FDUSxXQUFUOztPQUNTLFVBQUE7O09BQ0EsYUFBWDs7QUFFVixXQUFlO0FBQ2YsZUFBZTs7QUFDZCxXQUFEOzs7OztJQUdJLFNBQUM7O2FBRVU7O1lBQ0gsaUJBQVksS0FBSztZQUNqQixPQUFPLEdBQUcsV0FBVyxTQUFTO2tCQUM1QixLQUFDO2tCQUNELFNBQVM7WUFDWCxLQUFDLFlBQVk7WUFDYixLQUFDLFlBQVk7WUFDYixLQUFDLFlBQVk7O2VBQ2pCOzs7SUFFSixTQUFDLDBCQUFhOzs7O1FBRVYsSUFBSSxFQUFFO1FBQ04sSUFBSSxFQUFFO2VBRU4sRUFBRSxrQkFBUTs7OztpQkFFSCxZQUFBLEVBQUcsc0JBQVEsWUFBQSxFQUFHOztnQkFDYixVQUFVLEVBQUU7Z0JBQ1osT0FBTyxnQkFBSyxZQUFBLEVBQUcsdUNBQU8sRUFBRSxNQUFNO2dCQUM5QixPQUFPLGdCQUFLLFlBQUEsRUFBRyx1Q0FBTyxFQUFFLE1BQU07O2lCQUNiLFlBQUEsRUFBRzs7Z0JBQXhCLFNBQVMsRUFBRTs7aUJBRVUsWUFBQSxFQUFHOztnQkFBeEIsUUFBUyxFQUFFOztpQkFDMkIsWUFBQSxFQUFHOztnQkFBekMsUUFBUyxLQUFLLGFBQWEsRUFBRTs7bUNBRWQsa0JBQU8sWUFBQSxFQUFHOzs7Z0JBQXJCO2dCQUFrQyxFQUFFLE1BQU07O29DQUMvQixrQkFBTyxZQUFBLEVBQUc7OztnQkFBckI7Z0JBQWtDLEVBQUUsTUFBTTs7WUFFOUMsRUFBRSxTQUFTO1lBQ1gsRUFBRSxPQUFPOzJCQUM2Qjs7Z0JBQXRDLEVBQUUsVUFBTzs7aUJBQ3VCLFlBQUEsRUFBRzs7Z0JBQW5DLEVBQUUsT0FBTzs7WUFDVCxFQUFFLE9BQU8sa0JBQU8sWUFBQSxFQUFHLHNDQUFNO2lCQUNPOztnQkFBaEMsRUFBRSxVQUFjOztZQUNoQixFQUFFLHVCQUFjLFlBQUEsRUFBRztpQkFDYSxZQUFBLEVBQUc7O2dCQUFuQyxFQUFFLFFBQWMsRUFBRTs7aUJBQ2YsWUFBQSxFQUFHOztnQkFDRixPQUFPLEVBQUU7b0JBQ21CLFVBQVgsS0FBSyxPQUE0QixVQUFkLEtBQUssR0FBRzs7b0JBQTVDLFFBQVE7O2dCQUNSLEVBQUUsY0FBVzs7aUJBQ2UsWUFBQSxFQUFHOztnQkFBbkMsRUFBRSxjQUFjLEVBQUU7O2lCQUNjLFlBQUEsRUFBRzs7Z0JBQW5DLEVBQUUsV0FBYyxFQUFFOztpQkFDYyxZQUFBLEVBQUc7O2dCQUFuQyxFQUFFLGNBQWMsRUFBRTs7aUJBQ2MsWUFBQSxFQUFHOztnQkFBbkMsRUFBRSxjQUFjLEVBQUU7O2lCQUNjLFlBQUEsRUFBRzs7Z0JBQW5DLEVBQUUsY0FBYyxFQUFFOztjQUVsQiw0QkFBQSxFQUFHO21CQUVILEVBQUU7Ozs7SUFFVixTQUFDLDBCQUFhOzs7O1FBRVYsaUJBQU8sT0FBTSxPQUFNOzs7O2lCQUNaOztnQkFDQyxLQUFLO2dCQUNMLEVBQUUsWUFBWTs7aUJBQ2YsRUFBRSxvQkFBRixFQUFFLFVBQVc7O3VCQUFhLEVBQUUsVUFBVSxNQUFNLE1BQU07Ozs7dUJBQ3hCLEVBQUUsTUFBTSxNQUFNOzs7UUFFL0MsRUFBRSxnQkFBTSxPQUFNOzttQkFBUSxLQUFLLE1BQU0sUUFBUSxTQUFTLE9BQU87O2VBRXpELEVBQUUsaUJBQU8sTUFBSzs7OztnQ0FDRSxLQUFLLE1BQU07aUJBQWhCOztnQkFBSDtnQkFDQSxTQUFRLE9BQU0sTUFBTSxVQUFVO2dCQUM5QixLQUFLLE9BQU8sSUFBSSxNQUFNLE1BQU0sTUFBTSxLQUFLLEdBQUcsSUFBSSxNQUFLLE1BQUssSUFBSSxPQUFPOzs7OztJQUUvRSxTQUFDLDBCQUFhOztRQUVWLEVBQUUsdUJBQVE7O3lCQUFRLEVBQUUsU0FBUyxFQUFFLE1BQU07O1FBQ3JDLEVBQUUsa0JBQVEsSUFBRTs7bUJBQU0sS0FBSyxTQUFTLE1BQU0sS0FBSyxRQUFROztRQUNuRCxFQUFFLFFBQVEsS0FBQztlQUNYLEVBQUU7O2tCQUNJLElBQUksT0FBTyxFQUFFO3lCQUNiOzs7O0lBRVYsU0FBQzs7ZUFBaUI7OztJQUVsQixTQUFDOzs7O1FBRUcsTUFBTSxNQUFNLEtBQU0sVUFBSTtRQUN0QixNQUFNLEtBQUssU0FBUztxQkFDbEIsSUFBSSxLQUFLLElBQUk7OztJQUVuQixTQUFDLHNCQUFTOzs7O1FBRU4sb0JBQVcsS0FBSTs7Ozt5Q0FBYyxNQUFNLDJCQUFPOztRQUMxQyxvQkFBVyxLQUFJOzttQkFBVSxNQUFNLGlCQUFhOztRQUM1QyxPQUFPLGlCQUFQLE9BQU87UUFDUCxnQkFBQSx1QkFBQSxlQUFnQixPQUFPLElBQUk7UUFDM0IsT0FBTyxJQUFJLFdBQVUsSUFBSSxRQUFRLElBQUk7ZUFDckM7OztJQUVKLFNBQUM7Ozs7WUFFTTs7WUFDQyxPQUFPLElBQUksVUFBVTs7OztvQkFFZCxPQUFPLGNBQVAsT0FBTyxJQUFLOztlQUN2QixlQUFlOzs7V0F4R3RCOzs7ZUEwR00ifQ==
//# sourceURL=../../../kode/ked/util/harness.kode
