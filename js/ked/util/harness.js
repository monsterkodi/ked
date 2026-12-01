var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, isArr: function (o) {return Array.isArray(o)}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }}

var harness, test_ked

import kxk from "../../kxk.js"
let post = kxk.post
let sleep = kxk.sleep
let keyinfo = kxk.keyinfo

import screen from "../view/screen/screen.js"
import ttio from "../view/screen/ttio.js"
import vterm from "../view/screen/vterm.js"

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
            await test_ked.ready()
            this.attachSetup(test_ked)
            this.attachInput(test_ked)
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
            var curs, layout, lines, name, _33_36_, _34_36_, _40_42_, _41_42_, _47_35_, _49_38_, _61_19_

            global.ked_ttio = test_ked.screen.t
            if ((o != null ? o.cols : undefined) || (o != null ? o.rows : undefined))
            {
                layout = [0,0]
                layout.push(((_33_36_=(o != null ? o.cols : undefined)) != null ? _33_36_ : e.cells.cols))
                layout.push(((_34_36_=(o != null ? o.rows : undefined)) != null ? _34_36_ : e.cells.rows))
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
            var list = _k_.list([].concat(((_40_42_=(o != null ? o.hide : undefined)) != null ? _40_42_ : [])))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                name = list[_a_]
                e[name].hide()
            }
            var list1 = _k_.list([].concat(((_41_42_=(o != null ? o.show : undefined)) != null ? _41_42_ : [])))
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
            s.syntax.setExt(((_47_35_=(o != null ? o.ext : undefined)) != null ? _47_35_ : 'txt'))
            if ((lines != null))
            {
                s.loadLines(lines)
            }
            s.applyScales(((_49_38_=(o != null ? o.scales : undefined)) != null ? _49_38_ : {}))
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
            ;(o != null ? typeof (_61_19_=o.func) === "function" ? _61_19_() : undefined : undefined)
            return e.draw()
        }
    }

    harness["attachInput"] = function (k)
    {
        var send

        send = function (combo, event, view)
        {
            var _71_26_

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

    harness["session"] = function (store = {})
    {
        var fakeGet, fakeSet

        fakeGet = function (key, def)
        {
            var _83_48_

            return _k_.clone((((_83_48_=store[key]) != null ? _83_48_ : def)))
        }
        fakeSet = function (key, value)
        {
            return store[key] = _k_.clone(value)
        }
        global.ked_session = {get:fakeGet,set:fakeSet}
        return store
    }

    harness["endSession"] = function ()
    {
        if (test_ked)
        {
            return global.ked_session = test_ked.session
        }
        else
        {
            return delete global.ked_session
        }
    }

    return harness
})()

export default harness;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaGFybmVzcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9oYXJuZXNzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDVSxVQUFBO0lBQVc7SUFBSztJQUFNOztPQUNYLGFBQVI7T0FBZSxXQUFmO09BQW9CLFlBQXBCOztPQUNRLFdBQVQ7O09BQ1MsVUFBQTs7T0FDQSxhQUFYOztBQUVWLFdBQVc7O0FBQ1YsV0FBRDs7Ozs7SUFHSSxTQUFDOzthQUVVOztZQUNILGlCQUFZLEtBQUs7WUFDakIsT0FBTyxHQUFHLFdBQVcsU0FBUztrQkFDNUIsU0FBUztZQUNYLEtBQUMsWUFBWTtZQUNiLEtBQUMsWUFBWTs7ZUFDakI7OztJQUVKLFNBQUMsMEJBQWE7Ozs7UUFFVixJQUFJLEVBQUU7UUFDTixJQUFJLEVBQUU7ZUFFTixFQUFFLGtCQUFROzs7O1lBRU4sT0FBTyxXQUFXLFNBQVMsT0FBTztpQkFFL0IsWUFBQSxFQUFHLHNCQUFRLFlBQUEsRUFBRzs7Z0JBQ2IsVUFBVSxFQUFFO2dCQUNaLE9BQU8sZ0JBQUssWUFBQSxFQUFHLHVDQUFPLEVBQUUsTUFBTTtnQkFDOUIsT0FBTyxnQkFBSyxZQUFBLEVBQUcsdUNBQU8sRUFBRSxNQUFNOztpQkFDYixZQUFBLEVBQUc7O2dCQUF4QixTQUFTLEVBQUU7O2lCQUVVLFlBQUEsRUFBRzs7Z0JBQXhCLFFBQVMsRUFBRTs7aUJBQzJCLFlBQUEsRUFBRzs7Z0JBQXpDLFFBQVMsS0FBSyxhQUFhLEVBQUU7O21DQUVkLGtCQUFPLFlBQUEsRUFBRzs7O2dCQUFyQjtnQkFBa0MsRUFBRSxNQUFNOztvQ0FDL0Isa0JBQU8sWUFBQSxFQUFHOzs7Z0JBQXJCO2dCQUFrQyxFQUFFLE1BQU07O1lBRTlDLEVBQUUsU0FBUztZQUNYLEVBQUUsT0FBTzsyQkFDNkI7O2dCQUF0QyxFQUFFLFVBQU87O2lCQUN1QixZQUFBLEVBQUc7O2dCQUFuQyxFQUFFLE9BQU87O1lBQ1QsRUFBRSxPQUFPLGtCQUFPLFlBQUEsRUFBRyxzQ0FBTTtpQkFDTzs7Z0JBQWhDLEVBQUUsVUFBYzs7WUFDaEIsRUFBRSx1QkFBYyxZQUFBLEVBQUc7aUJBQ2EsWUFBQSxFQUFHOztnQkFBbkMsRUFBRSxRQUFjLEVBQUU7O2lCQUNmLFlBQUEsRUFBRzs7Z0JBQ0YsT0FBTyxFQUFFO29CQUNtQixVQUFYLEtBQUssT0FBNEIsVUFBZCxLQUFLLEdBQUc7O29CQUE1QyxRQUFROztnQkFDUixFQUFFLGNBQVc7O2lCQUNlLFlBQUEsRUFBRzs7Z0JBQW5DLEVBQUUsY0FBYyxFQUFFOztpQkFDYyxZQUFBLEVBQUc7O2dCQUFuQyxFQUFFLFdBQWMsRUFBRTs7aUJBQ2MsWUFBQSxFQUFHOztnQkFBbkMsRUFBRSxjQUFjLEVBQUU7O2lCQUNjLFlBQUEsRUFBRzs7Z0JBQW5DLEVBQUUsY0FBYyxFQUFFOztpQkFDYyxZQUFBLEVBQUc7O2dCQUFuQyxFQUFFLGNBQWMsRUFBRTs7Y0FFbEIsNEJBQUEsRUFBRzttQkFFSCxFQUFFOzs7O0lBRVYsU0FBQywwQkFBYTs7OztRQUVWLGlCQUFPLE9BQU0sT0FBTTs7OztpQkFDWjs7Z0JBQ0MsS0FBSztnQkFDTCxFQUFFLFlBQVk7O2lCQUNmLEVBQUUsb0JBQUYsRUFBRSxVQUFXOzt1QkFBYSxFQUFFLFVBQVUsTUFBTSxNQUFNOzs7O3VCQUN4QixFQUFFLE1BQU0sTUFBTTs7O1FBRS9DLEVBQUUsZ0JBQU0sT0FBTTs7bUJBQVEsS0FBSyxNQUFNLFFBQVEsU0FBUyxPQUFPOztlQUV6RCxFQUFFLGlCQUFPLE1BQUs7Ozs7Z0NBQ0UsS0FBSyxNQUFNO2lCQUFoQjs7Z0JBQUg7Z0JBQ0EsU0FBUSxPQUFNLE1BQU0sVUFBVTtnQkFDOUIsS0FBSyxPQUFPLElBQUksTUFBTSxNQUFNLE1BQU0sS0FBSyxHQUFHLElBQUksTUFBSyxNQUFLLElBQUksT0FBTzs7Ozs7SUFFL0UsU0FBQyxzQkFBUzs7OztRQUVOLG9CQUFXLEtBQUk7Ozs7d0NBQWMsTUFBTSwwQkFBTzs7UUFDMUMsb0JBQVcsS0FBSTs7bUJBQVUsTUFBTSxpQkFBYTs7UUFDNUMsT0FBTyxlQUFjLElBQUksUUFBUSxJQUFJO2VBQ3JDOzs7SUFFSixTQUFDOztZQUVNOzttQkFBVyxPQUFPLGNBQWMsU0FBUzs7OzswQkFDdkIsT0FBTzs7OztXQWxGbkM7OztlQW9GTSJ9
//# sourceURL=../../../kode/ked/util/harness.kode
