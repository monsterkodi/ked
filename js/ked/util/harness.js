var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isArr: function (o) {return Array.isArray(o)}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }}

var harness, test_ked

import fs from "fs"

import kxk from "../../kxk.js"
let post = kxk.post
let sleep = kxk.sleep
let keyinfo = kxk.keyinfo
let slash = kxk.slash
let util = kxk.util

import screen from "../view/screen/screen.js"
import ttio from "../view/screen/ttio.js"
import vterm from "../view/screen/vterm.js"

import mode from "../edit/mode.js"

import belt from "../edit/tool/belt.js"

import ked from "../ked.js"

import tester from "../../kode/tester.js"

import kitty from "../coco/kitty.js"

test_ked = null

harness = (function ()
{
    function harness ()
    {}

    harness["ked"] = async function ()
    {
        if (!test_ked)
        {
            kitty.run = function ()
            {
                return Promise.resolve(null)
            }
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
            var active, curs, layout, lines, modes, name, _40_36_, _41_36_, _47_42_, _48_42_, _60_35_, _62_38_, _77_38_, _78_47_

            if ((o != null ? o.cols : undefined) || (o != null ? o.rows : undefined))
            {
                layout = [0,0]
                layout.push(((_40_36_=(o != null ? o.cols : undefined)) != null ? _40_36_ : e.cells.cols))
                layout.push(((_41_36_=(o != null ? o.rows : undefined)) != null ? _41_36_ : e.cells.rows))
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
            var list = _k_.list([].concat(((_47_42_=(o != null ? o.hide : undefined)) != null ? _47_42_ : [])))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                name = list[_a_]
                e[name].hide()
            }
            var list1 = _k_.list([].concat(((_48_42_=(o != null ? o.show : undefined)) != null ? _48_42_ : [])))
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
            s.syntax.setExt(((_60_35_=(o != null ? o.ext : undefined)) != null ? _60_35_ : 'txt'))
            if ((lines != null))
            {
                s.loadLines(lines)
            }
            s.applyScales(((_62_38_=(o != null ? o.scales : undefined)) != null ? _62_38_ : {}))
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
            modes = [].concat(((_77_38_=(o != null ? o.mode : undefined)) != null ? _77_38_ : []))
            var list2 = _k_.list((((_78_47_=mode.active[s.name]) != null ? _78_47_ : [])).slice())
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
        k.type = function (text, view)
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
        k.focus = function (view)
        {
            view.grabFocus()
            return k.inputView = null
        }
        k.click = function (x, y, count = 1)
        {
            var type

            k.inputView = null
            k.draw()
            k.onMouse({type:'move',cell:[x,y]})
            var list = ['press','release']
            for (var _b_ = 0; _b_ < list.length; _b_++)
            {
                type = list[_b_]
                k.onMouse({type:type,cell:[x,y],button:'left',count:count})
            }
            return k.draw()
        }
        k.wheel = function (x, y, dir, n = 1)
        {
            var i

            for (i = 0; i < n; i++)
            {
                k.onMouse({type:'wheel',dir:dir,cell:[x,y]})
            }
        }
        return k.row = function (y)
        {
            k.draw()
            return k.screen.row(y)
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
        return k.check = this.checkFixture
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
        return fs.cpSync(src,dst,{recursive:true})
    }

    return harness
})()

export default harness;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaGFybmVzcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9oYXJuZXNzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDSSxTQUFBOztPQUNNLFVBQUE7SUFBVztJQUFLO0lBQU07SUFBUTtJQUFNOztPQUN6QixhQUFSO09BQWUsV0FBZjtPQUFvQixZQUFwQjs7T0FDUSxXQUFkOztPQUNjLFdBQVQ7O09BQ1MsVUFBQTs7T0FDQSxhQUFYOztPQUNXLFlBQWQ7O0FBRVAsV0FBVzs7QUFDVixXQUFEOzs7OztJQUdJLFNBQUM7O2FBRVU7O1lBQ0gsTUFBTTs7dUJBQVMsUUFBUSxRQUFROztZQUMvQixpQkFBWSxLQUFLO1lBQ2pCLE9BQU8sR0FBRyxXQUFXLFNBQVM7a0JBQzVCLEtBQUM7a0JBQ0QsU0FBUztZQUNYLEtBQUssTUFBTSxTQUFTLE9BQU8sTUFBTTtZQUNqQyxLQUFLLEtBQU0sU0FBUyxPQUFPLE1BQU07WUFDakMsS0FBQyxZQUFZO1lBQ2IsS0FBQyxZQUFZO1lBQ2IsS0FBQyxZQUFZOztlQUNqQjs7O0lBRUosU0FBQywwQkFBYTs7OztRQUVWLElBQUksRUFBRTtRQUNOLElBQUksRUFBRTtlQUdOLEVBQUUsa0JBQVE7Ozs7aUJBRUgsWUFBQSxFQUFHLHNCQUFRLFlBQUEsRUFBRzs7Z0JBQ2IsVUFBVSxFQUFFO2dCQUNaLE9BQU8sZ0JBQUssWUFBQSxFQUFHLHVDQUFPLEVBQUUsTUFBTTtnQkFDOUIsT0FBTyxnQkFBSyxZQUFBLEVBQUcsdUNBQU8sRUFBRSxNQUFNOztpQkFDYixZQUFBLEVBQUc7O2dCQUF4QixTQUFTLEVBQUU7O2lCQUVVLFlBQUEsRUFBRzs7Z0JBQXhCLFFBQVMsRUFBRTs7aUJBQzJCLFlBQUEsRUFBRzs7Z0JBQXpDLFFBQVMsS0FBSyxhQUFhLEVBQUU7O21DQUVkLGtCQUFPLFlBQUEsRUFBRzs7O2dCQUFyQjtnQkFBa0MsRUFBRSxNQUFNOztvQ0FDL0Isa0JBQU8sWUFBQSxFQUFHOzs7Z0JBQXJCO2dCQUFrQyxFQUFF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
