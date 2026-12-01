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
            mode.start(test_ked.editor.state,'novim')
            mode.stop(test_ked.editor.state,'novim')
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
            var active, curs, layout, lines, modes, name, _36_36_, _37_36_, _43_42_, _44_42_, _57_35_, _59_38_, _73_38_, _74_47_, _79_19_

            if ((o != null ? o.cols : undefined) || (o != null ? o.rows : undefined))
            {
                layout = [0,0]
                layout.push(((_36_36_=(o != null ? o.cols : undefined)) != null ? _36_36_ : e.cells.cols))
                layout.push(((_37_36_=(o != null ? o.rows : undefined)) != null ? _37_36_ : e.cells.rows))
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
            var list = _k_.list([].concat(((_43_42_=(o != null ? o.hide : undefined)) != null ? _43_42_ : [])))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                name = list[_a_]
                e[name].hide()
            }
            var list1 = _k_.list([].concat(((_44_42_=(o != null ? o.show : undefined)) != null ? _44_42_ : [])))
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
            s.syntax.setExt(((_57_35_=(o != null ? o.ext : undefined)) != null ? _57_35_ : 'txt'))
            if ((lines != null))
            {
                s.loadLines(lines)
            }
            s.applyScales(((_59_38_=(o != null ? o.scales : undefined)) != null ? _59_38_ : {}))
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
            modes = [].concat(((_73_38_=(o != null ? o.mode : undefined)) != null ? _73_38_ : []))
            var list2 = _k_.list((((_74_47_=mode.active[s.name]) != null ? _74_47_ : [])).slice())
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
            ;(o != null ? typeof (_79_19_=o.func) === "function" ? _79_19_() : undefined : undefined)
            return e.draw()
        }
    }

    harness["attachInput"] = function (k)
    {
        var send

        send = function (combo, event, view)
        {
            var _89_26_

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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaGFybmVzcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9oYXJuZXNzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDVSxVQUFBO0lBQVc7SUFBSztJQUFNO0lBQVE7SUFBTTtJQUFJOztPQUM3QixhQUFSO09BQWUsV0FBZjtPQUFvQixZQUFwQjs7T0FDUSxXQUFkOztPQUNjLFdBQVQ7O09BQ1MsVUFBQTs7T0FDQSxhQUFYOztBQUVWLFdBQVc7O0FBQ1YsV0FBRDs7Ozs7SUFHSSxTQUFDOzthQUVVOztZQUNILGlCQUFZLEtBQUs7WUFDakIsT0FBTyxHQUFHLFdBQVcsU0FBUztrQkFDNUIsS0FBQztrQkFDRCxTQUFTO1lBQ1gsS0FBSyxNQUFNLFNBQVMsT0FBTyxNQUFNO1lBQ2pDLEtBQUssS0FBTSxTQUFTLE9BQU8sTUFBTTtZQUNqQyxLQUFDLFlBQVk7WUFDYixLQUFDLFlBQVk7WUFDYixLQUFDLFlBQVk7O2VBQ2pCOzs7SUFFSixTQUFDLDBCQUFhOzs7O1FBRVYsSUFBSSxFQUFFO1FBQ04sSUFBSSxFQUFFO2VBRU4sRUFBRSxrQkFBUTs7OztpQkFFSCxZQUFBLEVBQUcsc0JBQVEsWUFBQSxFQUFHOztnQkFDYixVQUFVLEVBQUU7Z0JBQ1osT0FBTyxnQkFBSyxZQUFBLEVBQUcsdUNBQU8sRUFBRSxNQUFNO2dCQUM5QixPQUFPLGdCQUFLLFlBQUEsRUFBRyx1Q0FBTyxFQUFFLE1BQU07O2lCQUNiLFlBQUEsRUFBRzs7Z0JBQXhCLFNBQVMsRUFBRTs7aUJBRVUsWUFBQSxFQUFHOztnQkFBeEIsUUFBUyxFQUFFOztpQkFDMkIsWUFBQSxFQUFHOztnQkFBekMsUUFBUyxLQUFLLGFBQWEsRUFBRTs7bUNBRWQsa0JBQU8sWUFBQSxFQUFHOzs7Z0JBQXJCO2dCQUFrQyxFQUFFLE1BQU07O29DQUMvQixrQkFBTyxZQUFBLEVBQUc7OztnQkFBckI7Z0JBQWtDLEVBQUUsTUFBTTs7aUJBRTNDLFlBQUEsRUFBRzs7Z0JBQ0YsRUFBRSxRQUFRLEVBQUU7Z0JBQ1osRUFBRSxRQUFRO2dCQUNWLEVBQUU7O2lCQUVxQixZQUFBLEVBQUc7O2dCQUE5QixFQUFFLGVBQWUsRUFBRTs7WUFFbkIsRUFBRSxTQUFTO1lBQ1gsRUFBRSxPQUFPOzJCQUM2Qjs7Z0JBQXRDLEVBQUUsVUFBTzs7aUJBQ3VCLFlBQUEsRUFBRzs7Z0JBQW5DLEVBQUUsT0FBTzs7WUFDVCxFQUFFLE9BQU8sa0JBQU8sWUFBQSxFQUFHLHNDQUFNO2lCQUNPOztnQkFBaEMsRUFBRSxVQUFjOztZQUNoQixFQUFFLHVCQUFjLFlBQUEsRUFBRztpQkFDYSxZQUFBLEVBQUc7O2dCQUFuQyxFQUFFLFFBQWMsRUFBRTs7aUJBQ2YsWUFBQSxFQUFHOztnQkFDRixPQUFPLEVBQUU7b0JBQ21CLFVBQVgsS0FBSyxPQUE0QixVQUFkLEtBQUssR0FBRzs7b0JBQTVDLFFBQVE7O2dCQUNSLEVBQUUsY0FBVzs7aUJBQ2UsWUFBQSxFQUFHOztnQkFBbkMsRUFBRSxjQUFjLEVBQUU7O2lCQUNjLFlBQUEsRUFBRzs7Z0JBQW5DLEVBQUUsV0FBYyxFQUFFOztpQkFDYyxZQUFBLEVBQUc7O2dCQUFuQyxFQUFFLGNBQWMsRUFBRTs7aUJBQ2MsWUFBQSxFQUFHOztnQkFBbkMsRUFBRSxjQUFjLEVBQUU7O2lCQUNjLFlBQUEsRUFBRzs7Z0JBQW5DLEVBQUUsY0FBYyxFQUFFOztZQUlsQixXQUFXLGtCQUFPLFlBQUEsRUFBRzs0Q0FDTixLQUFLLE9BQU8sRUFBRSxnQ0FBWTs7O2dCQUFyQzs2QkFDMkIsT0FBTyxLQUFZOztvQkFBOUMsS0FBSyxLQUFLLEVBQUUsT0FBTzs7O2lDQUNYOzs7Z0JBQVI7Z0JBQ0EsS0FBSyxNQUFNLEVBQUU7O2NBRWpCLDRCQUFBLEVBQUc7bUJBRUgsRUFBRTs7OztJQUVWLFNBQUMsMEJBQWE7Ozs7UUFFVixpQkFBTyxPQUFNLE9BQU07Ozs7aUJBQ1o7O2dCQUNDLEtBQUs7Z0JBQ0wsRUFBRSxZQUFZOztpQkFDZixFQUFFLG9CQUFGLEVBQUUsVUFBVzs7dUJBQWEsRUFBRSxVQUFVLE1BQU0sTUFBTTs7Ozt1QkFDeEIsRUFBRSxNQUFNLE1BQU07OztRQUUvQyxFQUFFLGdCQUFNLE9BQU07O21CQUFRLEtBQUssTUFBTSxRQUFRLFNBQVMsT0FBTzs7ZUFFekQsRUFBRSxpQkFBTyxNQUFLOzs7O2dDQUNFLEtBQUssTUFBTTtpQkFBaEI7O2dCQUFIO2dCQUNBLFNBQVEsT0FBTSxNQUFNLFVBQVU7Z0JBQzlCLEtBQUssT0FBTyxJQUFJLE1BQU0sTUFBTSxNQUFNLEtBQUssR0FBRyxJQUFJLE1BQUssTUFBSyxJQUFJLE9BQU87Ozs7O0lBRS9FLFNBQUMsMEJBQWE7O1FBRVYsRUFBRSx1QkFBUTs7eUJBQVEsRUFBRSxTQUFTLEVBQUUsTUFBTTs7UUFDckMsRUFBRSxrQkFBUSxJQUFFOzttQkFBTSxLQUFLLFNBQVMsTUFBTSxLQUFLLFFBQVE7O1FBQ25ELEVBQUUsUUFBUSxLQUFDO2VBQ1gsRUFBRTs7a0JBQ0ksSUFBSSxPQUFPLEVBQUU7eUJBQ2I7Ozs7SUFFVixTQUFDOztlQUFpQjs7O0lBRWxCLFNBQUM7Ozs7UUFFRyxNQUFNLE1BQU0sS0FBTSxVQUFJO1FBQ3RCLE1BQU0sS0FBSyxTQUFTO3FCQUNsQixJQUFJLEtBQUssSUFBSTs7O1dBeEd0Qjs7O2VBMEdNIn0=
//# sourceURL=../../../kode/ked/util/harness.kode
