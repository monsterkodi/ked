var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isArr: function (o) {return Array.isArray(o)}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }}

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
            var active, curs, layout, lines, modes, name, _36_36_, _37_36_, _43_42_, _44_42_, _57_35_, _59_38_, _74_38_, _75_47_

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
            if (s.wrap.word !== ((o != null ? o.word : undefined) !== false))
            {
                s.toggleWrapWord()
            }
            if (((o != null ? o.wrap : undefined) != null))
            {
                s.setWrapRanges(((o.wrap === true) ? [[0,s.s.lines.length - 1]] : o.wrap))
            }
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
            modes = [].concat(((_74_38_=(o != null ? o.mode : undefined)) != null ? _74_38_ : []))
            var list2 = _k_.list((((_75_47_=mode.active[s.name]) != null ? _75_47_ : [])).slice())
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
            ;(o != null ? typeof o.func === "function" ? o.func() : undefined : undefined)
            return e.draw()
        }
    }

    harness["attachInput"] = function (k)
    {
        var send

        send = function (combo, event, view)
        {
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
        var load, open

        load = k.loadFile
        open = k.openFile
        k.loadFile = async function (...args)
        {
            if (args[0].startsWith(util.testDir()))
            {
                return await load(...args)
            }
            else
            {
                console.error('refusing to operate outside testDir!')
            }
        }
        k.openFile = async function (...args)
        {
            if (args[0].startsWith(util.testDir()))
            {
                return await open(...args)
            }
            else
            {
                console.error('refusing to operate outside testDir!')
            }
        }
        k.load = async function (p)
        {
            return await k.openFile(k.testFile(p))
        }
        k.testFile = function (p = '')
        {
            return util.testFile(p)
        }
        k.testPath = function (p = '')
        {
            return util.testPath(p)
        }
        k.testDir = function (p = '')
        {
            return util.testDir(p)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaGFybmVzcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9oYXJuZXNzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDVSxVQUFBO0lBQVc7SUFBSztJQUFNO0lBQVE7SUFBTTtJQUFJOztPQUM3QixhQUFSO09BQWUsV0FBZjtPQUFvQixZQUFwQjs7T0FDUSxXQUFkOztPQUNjLFdBQVQ7O09BQ1MsVUFBQTs7T0FDQSxhQUFYOztBQUVWLFdBQVc7O0FBQ1YsV0FBRDs7Ozs7SUFHSSxTQUFDOzthQUVVOztZQUNILGlCQUFZLEtBQUs7WUFDakIsT0FBTyxHQUFHLFdBQVcsU0FBUztrQkFDNUIsS0FBQztrQkFDRCxTQUFTO1lBQ1gsS0FBSyxNQUFNLFNBQVMsT0FBTyxNQUFNO1lBQ2pDLEtBQUssS0FBTSxTQUFTLE9BQU8sTUFBTTtZQUNqQyxLQUFDLFlBQVk7WUFDYixLQUFDLFlBQVk7WUFDYixLQUFDLFlBQVk7O2VBQ2pCOzs7SUFFSixTQUFDLDBCQUFhOzs7O1FBRVYsSUFBSSxFQUFFO1FBQ04sSUFBSSxFQUFFO2VBRU4sRUFBRSxrQkFBUTs7OztpQkFFSCxZQUFBLEVBQUcsc0JBQVEsWUFBQSxFQUFHOztnQkFDYixVQUFVLEVBQUU7Z0JBQ1osT0FBTyxnQkFBSyxZQUFBLEVBQUcsdUNBQU8sRUFBRSxNQUFNO2dCQUM5QixPQUFPLGdCQUFLLFlBQUEsRUFBRyx1Q0FBTyxFQUFFLE1BQU07O2lCQUNiLFlBQUEsRUFBRzs7Z0JBQXhCLFNBQVMsRUFBRTs7aUJBRVUsWUFBQSxFQUFHOztnQkFBeEIsUUFBUyxFQUFFOztpQkFDMkIsWUFBQSxFQUFHOztnQkFBekMsUUFBUyxLQUFLLGFBQWEsRUFBRTs7bUNBRWQsa0JBQU8sWUFBQSxFQUFHOzs7Z0JBQXJCO2dCQUFrQyxFQUFFLE1BQU07O29DQUMvQixrQkFBTyxZQUFBLEVBQUc7OztnQkFBckI7Z0JBQWtDLEVBQUUsTUFBTTs7aUJBRTNDLFlBQUEsRUFBRzs7Z0JBQ0YsRUFBRSxRQUFRLEVBQUU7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
//# sourceURL=../../../kode/ked/util/harness.kode
