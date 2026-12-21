var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isArr: function (o) {return Array.isArray(o)}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var harness, test_clean, test_ked

import fs from "fs"

import kxk from "../../kxk.js"
let keyinfo = kxk.keyinfo
let slash = kxk.slash
let util = kxk.util
let kseg = kxk.kseg

import tester from "../../kode/tester.js"

import screen from "../view/screen/screen.js"
import ttio from "../view/screen/ttio.js"
import vterm from "../view/screen/vterm.js"

import belt from "../edit/tool/belt.js"

import mode from "../edit/mode.js"

import kitty from "../coco/kitty.js"

import ked from "../ked.js"

test_ked = null
test_clean = null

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
            this.watchSections()
        }
        return test_ked
    }

    harness["state"] = function ()
    {
        var k, lines, shown, state, views, _40_34_

        k = test_ked
        views = k.keyHandlers.concat([k.funcol.uniko,k.funcol.colorpicker])
        lines = k.editor.state.s.lines.map(function (l)
        {
            return kseg.str(l)
        })
        shown = views.filter(function (v)
        {
            return v.visible()
        })
        state = {file:((_40_34_=k.currentFile) != null ? _40_34_ : ''),lines:lines.join('\n'),sheet:(k.editor.state.rectree != null),focus:k.focusName,screen:[k.screen.cols,k.screen.rows],editor:k.editor.cells.rect(),views:shown.map(function (v)
        {
            return v.name
        })}
        return state
    }

    harness["dirt"] = function ()
    {
        var dirt, key, now, val

        now = this.state()
        dirt = {}
        for (key in now)
        {
            val = now[key]
            if (!(_k_.eql(val, test_clean[key])))
            {
                dirt[key] = val
            }
        }
        return dirt
    }

    harness["watchSections"] = function ()
    {
        var before

        test_ked.draw()
        test_clean = this.state()
        before = {}
        tester.on('section.start',(function ()
        {
            return before = this.dirt()
        }).bind(this))
        return tester.on('section.done',(function (name, report)
        {
            var key, val

            for (key in this.dirt())
            {
                val = this.dirt()[key]
                if (_k_.eql(val, before[key]))
                {
                    continue
                }
                report(`tests don't reset the ${key}`,val,test_clean[key])
            }
        }).bind(this))
    }

    harness["attachSetup"] = function (k)
    {
        var e, s

        e = k.editor
        s = e.state
        return e.setup = function (o)
        {
            var active, curs, layout, lines, modes, name, _100_38_, _115_38_, _116_47_, _78_36_, _79_36_, _85_42_, _86_42_, _98_35_

            if ((o != null ? o.cols : undefined) || (o != null ? o.rows : undefined))
            {
                layout = [0,0]
                layout.push(((_78_36_=(o != null ? o.cols : undefined)) != null ? _78_36_ : e.cells.cols))
                layout.push(((_79_36_=(o != null ? o.rows : undefined)) != null ? _79_36_ : e.cells.rows))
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
            var list = _k_.list([].concat(((_85_42_=(o != null ? o.hide : undefined)) != null ? _85_42_ : [])))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                name = list[_a_]
                e[name].hide()
            }
            var list1 = _k_.list([].concat(((_86_42_=(o != null ? o.show : undefined)) != null ? _86_42_ : [])))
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
            s.syntax.setExt(((_98_35_=(o != null ? o.ext : undefined)) != null ? _98_35_ : 'txt'))
            if ((lines != null))
            {
                s.loadLines(lines)
            }
            s.applyScales(((_100_38_=(o != null ? o.scales : undefined)) != null ? _100_38_ : {}))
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
            modes = [].concat(((_115_38_=(o != null ? o.mode : undefined)) != null ? _115_38_ : []))
            var list2 = _k_.list((((_116_47_=mode.active[s.name]) != null ? _116_47_ : [])).slice())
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaGFybmVzcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9oYXJuZXNzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDSSxTQUFBOztPQUNNLFVBQUE7SUFBVztJQUFRO0lBQU07SUFBSzs7T0FDbkIsYUFBWDs7T0FDVyxhQUFSO09BQWUsV0FBZjtPQUFvQixZQUFwQjs7T0FDUSxXQUFUOztPQUNTLFdBQWQ7O09BQ2MsWUFBZDs7T0FDYyxVQUFBOztBQUVyQixXQUFhO0FBQ2IsYUFBYTs7QUFDWixXQUFEOzs7OztJQUdJLFNBQUM7O2FBRVU7O1lBQ0gsTUFBTTs7dUJBQVMsUUFBUSxRQUFROztZQUMvQixpQkFBWSxLQUFLO1lBQ2pCLE9BQU8sR0FBRyxXQUFXLFNBQVM7a0JBQzVCLEtBQUM7a0JBQ0QsU0FBUztZQUNYLEtBQUssTUFBTSxTQUFTLE9BQU8sTUFBTTtZQUNqQyxLQUFLLEtBQU0sU0FBUyxPQUFPLE1BQU07WUFDakMsS0FBQyxZQUFZO1lBQ2IsS0FBQyxZQUFZO1lBQ2IsS0FBQyxZQUFZO1lBQ2IsS0FBQzs7ZUFDTDs7O0lBRUosU0FBQzs7OztRQUVHLElBQUk7UUFDSixRQUFRLEVBQUUsWUFBWSxRQUFRLEVBQUUsT0FBTyxNQUFNLEVBQUUsT0FBTztRQUN0RCxRQUFRLEVBQUUsT0FBTyxNQUFNLEVBQUUsTUFBTSxjQUFLOzttQkFBTSxLQUFLLElBQUk7O1FBQ25ELFFBQVEsTUFBTSxpQkFBUTs7bUJBQU0sRUFBRTs7UUFFOUIsU0FDSSxlQUFRLEVBQUUsaUNBQWMsSUFDeEIsTUFBUSxNQUFNLEtBQUssTUFDbkIsT0FBUSxFQUFFLE9BQU8sTUFBTSxpQkFDdkIsTUFBUSxFQUFFLFVBQ1YsUUFBUyxFQUFFLE9BQU8sS0FBSyxFQUFFLE9BQU8sTUFDaEMsT0FBUSxFQUFFLE9BQU8sTUFBTSxPQUN2QixNQUFRLE1BQU0sY0FBSzs7bUJBQU0sRUFBRTs7ZUFDL0I7OztJQUVKLFNBQUM7Ozs7UUFFRyxNQUFPLEtBQUM7UUFDUjthQUNJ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
