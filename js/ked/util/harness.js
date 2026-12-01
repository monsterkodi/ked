var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, isArr: function (o) {return Array.isArray(o)}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }}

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
            var curs, layout, lines, name, _33_36_, _34_36_, _40_42_, _41_42_, _47_35_, _49_38_, _61_19_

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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaGFybmVzcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9oYXJuZXNzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDVSxVQUFBO0lBQVc7SUFBSztJQUFNO0lBQVE7SUFBTTtJQUFJOztPQUM3QixhQUFSO09BQWUsV0FBZjtPQUFvQixZQUFwQjs7T0FDUSxXQUFUOztPQUNTLFVBQUE7O09BQ0EsYUFBWDs7QUFFVixXQUFXOztBQUNWLFdBQUQ7Ozs7O0lBR0ksU0FBQzs7YUFFVTs7WUFDSCxpQkFBWSxLQUFLO1lBQ2pCLE9BQU8sR0FBRyxXQUFXLFNBQVM7a0JBQzVCLEtBQUM7a0JBQ0QsU0FBUztZQUNYLEtBQUMsWUFBWTtZQUNiLEtBQUMsWUFBWTtZQUNiLEtBQUMsWUFBWTs7ZUFDakI7OztJQUVKLFNBQUMsMEJBQWE7Ozs7UUFFVixJQUFJLEVBQUU7UUFDTixJQUFJLEVBQUU7ZUFFTixFQUFFLGtCQUFROzs7O2lCQUVILFlBQUEsRUFBRyxzQkFBUSxZQUFBLEVBQUc7O2dCQUNiLFVBQVUsRUFBRTtnQkFDWixPQUFPLGdCQUFLLFlBQUEsRUFBRyx1Q0FBTyxFQUFFLE1BQU07Z0JBQzlCLE9BQU8sZ0JBQUssWUFBQSxFQUFHLHVDQUFPLEVBQUUsTUFBTTs7aUJBQ2IsWUFBQSxFQUFHOztnQkFBeEIsU0FBUyxFQUFFOztpQkFFVSxZQUFBLEVBQUc7O2dCQUF4QixRQUFTLEVBQUU7O2lCQUMyQixZQUFBLEVBQUc7O2dCQUF6QyxRQUFTLEtBQUssYUFBYSxFQUFFOzttQ0FFZCxrQkFBTyxZQUFBLEVBQUc7OztnQkFBckI7Z0JBQWtDLEVBQUUsTUFBTTs7b0NBQy9CLGtCQUFPLFlBQUEsRUFBRzs7O2dCQUFyQjtnQkFBa0MsRUFBRSxNQUFNOztZQUU5QyxFQUFFLFNBQVM7WUFDWCxFQUFFLE9BQU87MkJBQzZCOztnQkFBdEMsRUFBRSxVQUFPOztpQkFDdUIsWUFBQSxFQUFHOztnQkFBbkMsRUFBRSxPQUFPOztZQUNULEVBQUUsT0FBTyxrQkFBTyxZQUFBLEVBQUcsc0NBQU07aUJBQ087O2dCQUFoQyxFQUFFLFVBQWM7O1lBQ2hCLEVBQUUsdUJBQWMsWUFBQSxFQUFHO2lCQUNhLFlBQUEsRUFBRzs7Z0JBQW5DLEVBQUUsUUFBYyxFQUFFOztpQkFDZixZQUFBLEVBQUc7O2dCQUNGLE9BQU8sRUFBRTtvQkFDbUIsVUFBWCxLQUFLLE9BQTRCLFVBQWQsS0FBSyxHQUFHOztvQkFBNUMsUUFBUTs7Z0JBQ1IsRUFBRSxjQUFXOztpQkFDZSxZQUFBLEVBQUc7O2dCQUFuQyxFQUFFLGNBQWMsRUFBRTs7aUJBQ2MsWUFBQSxFQUFHOztnQkFBbkMsRUFBRSxXQUFjLEVBQUU7O2lCQUNjLFlBQUEsRUFBRzs7Z0JBQW5DLEVBQUUsY0FBYyxFQUFFOztpQkFDYyxZQUFBLEVBQUc7O2dCQUFuQyxFQUFFLGNBQWMsRUFBRTs7aUJBQ2MsWUFBQSxFQUFHOztnQkFBbkMsRUFBRSxjQUFjLEVBQUU7O2NBRWxCLDRCQUFBLEVBQUc7bUJBRUgsRUFBRTs7OztJQUVWLFNBQUMsMEJBQWE7Ozs7UUFFVixpQkFBTyxPQUFNLE9BQU07Ozs7aUJBQ1o7O2dCQUNDLEtBQUs7Z0JBQ0wsRUFBRSxZQUFZOztpQkFDZixFQUFFLG9CQUFGLEVBQUUsVUFBVzs7dUJBQWEsRUFBRSxVQUFVLE1BQU0sTUFBTTs7Ozt1QkFDeEIsRUFBRSxNQUFNLE1BQU07OztRQUUvQyxFQUFFLGdCQUFNLE9BQU07O21CQUFRLEtBQUssTUFBTSxRQUFRLFNBQVMsT0FBTzs7ZUFFekQsRUFBRSxpQkFBTyxNQUFLOzs7O2dDQUNFLEtBQUssTUFBTTtpQkFBaEI7O2dCQUFIO2dCQUNBLFNBQVEsT0FBTSxNQUFNLFVBQVU7Z0JBQzlCLEtBQUssT0FBTyxJQUFJLE1BQU0sTUFBTSxNQUFNLEtBQUssR0FBRyxJQUFJLE1BQUssTUFBSyxJQUFJLE9BQU87Ozs7O0lBRS9FLFNBQUMsMEJBQWE7O1FBRVYsRUFBRSx1QkFBUTs7eUJBQVEsRUFBRSxTQUFTLEVBQUUsTUFBTTs7UUFDckMsRUFBRSxrQkFBUSxJQUFFOzttQkFBTSxLQUFLLFNBQVMsTUFBTSxLQUFLLFFBQVE7O1FBQ25ELEVBQUUsUUFBUSxLQUFDO2VBQ1gsRUFBRTs7a0JBQ0ksSUFBSSxPQUFPLEVBQUU7eUJBQ2I7Ozs7SUFFVixTQUFDOztlQUFpQjs7O0lBRWxCLFNBQUM7Ozs7UUFFRyxNQUFNLE1BQU0sS0FBTSxVQUFJO1FBQ3RCLE1BQU0sS0FBSyxTQUFTO3FCQUNsQixJQUFJLEtBQUssSUFBSTs7O1dBdkZ0Qjs7O2VBeUZNIn0=
//# sourceURL=../../../kode/ked/util/harness.kode
