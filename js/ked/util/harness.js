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

import view from "../view/base/view.js"

import belt from "../edit/tool/belt.js"

import mode from "../edit/mode.js"

import kitty from "../coco/kitty.js"

import bigtext from "../util/img/bigtext.js"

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
            bigtext.raster = function (req, done)
            {
                return done(Buffer.alloc(req.scale * req.width * req.cw * req.scale * req.ch,255))
            }
            test_ked = await ked(['-T'])
            tester.on('teardown',test_ked.shutdown)
            await this.copyFixture()
            await test_ked.ready()
            test_ked.editor.mapscr.hide()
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
        var k, lines, shown, state, views, _44_34_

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
        state = {file:((_44_34_=k.currentFile) != null ? _44_34_ : ''),lines:lines.join('\n'),sheet:(k.editor.state.rectree != null),focus:k.focusName,screen:[k.screen.cols,k.screen.rows],editor:k.editor.cells.rect(),map:k.editor.mapscr.visible(),views:shown.map(function (v)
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
            var active, curs, layout, lines, modes, name, _107_34_, _109_37_, _124_37_, _125_47_, _86_35_, _87_35_, _93_41_, _94_41_

            o = (o != null ? o : {})
            if (o.cols || o.rows)
            {
                layout = [0,0]
                layout.push(((_86_35_=o.cols) != null ? _86_35_ : e.cells.cols))
                layout.push(((_87_35_=o.rows) != null ? _87_35_ : e.cells.rows))
            }
            if (o.layout)
            {
                layout = o.layout
            }
            if (o.lines)
            {
                lines = o.lines
            }
            if (o.text)
            {
                lines = belt.linesForText(o.text)
            }
            var list = _k_.list([].concat(((_93_41_=o.hide) != null ? _93_41_ : [])))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                name = list[_a_]
                e[name].hide()
            }
            var list1 = _k_.list([].concat(((_94_41_=o.show) != null ? _94_41_ : [])))
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                name = list1[_b_]
                e[name].show()
            }
            if (o.fresh)
            {
                s.novim = s.novimState()
                k.session.clear()
                s.clearHistory()
            }
            if (o.file)
            {
                k.setCurrentFile(o.file)
            }
            e.complete.hide()
            e.gutter.clearChanges()
            if (!_k_.empty(layout))
            {
                e.layout(...layout)
            }
            else
            {
                k.arrange()
            }
            if (o.init)
            {
                e.screen.init()
            }
            s.syntax.setExt(((_107_34_=o.ext) != null ? _107_34_ : 'txt'))
            if ((lines != null))
            {
                s.loadLines(lines)
            }
            s.applyScales(((_109_37_=o.scales) != null ? _109_37_ : {}))
            if (s.wrap.word !== (o.word !== false))
            {
                s.toggleWrapWord()
            }
            if ((o.wrap != null))
            {
                s.setWrapRanges(((o.wrap === true) ? [[0,s.s.lines.length - 1]] : o.wrap))
            }
            if (o.view)
            {
                s.setView(o.view)
            }
            if (o.cursors)
            {
                curs = o.cursors
                if (_k_.isArr(curs[0]) && _k_.isNum(curs[0][0]))
                {
                    curs = [curs]
                }
                s.setCursors(...curs)
            }
            if (o.mc)
            {
                s.setMainCursor(o.mc)
            }
            if (o.stepScales)
            {
                s.stepScales(o.stepScales)
            }
            if (o.hl)
            {
                s.setHighlights(o.hl)
            }
            if (o.highlights)
            {
                s.setHighlights(o.highlights)
            }
            if (o.selections)
            {
                s.setSelections(o.selections)
            }
            modes = [].concat(((_124_37_=o.mode) != null ? _124_37_ : []))
            var list2 = _k_.list((((_125_47_=mode.active[s.name]) != null ? _125_47_ : [])).slice())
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
            ;(typeof o.func === "function" ? o.func() : undefined)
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
        k.move = function (x, y)
        {
            k.onMouse({type:'move',cell:[x,y]})
            return k.draw()
        }
        k.click = function (x, y, count = 1, mod = {})
        {
            var type

            k.inputView = null
            k.arrange()
            ;(view.currentPopup != null ? view.currentPopup.arrange() : undefined)
            k.onMouse({type:'move',cell:[x,y]})
            var list = ['press','release']
            for (var _b_ = 0; _b_ < list.length; _b_++)
            {
                type = list[_b_]
                k.onMouse(Object.assign({type:type,cell:[x,y],button:'left',count:count},mod))
            }
            return k.draw()
        }
        k.wheel = function (x, y, dir, n = 1)
        {
            var i

            k.onMouse({type:'move',cell:[x,y]})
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
        k.check = this.checkFixture
        return k.cleanup = function ()
        {
            k.funcol.close()
            k.dircol.close()
            k.newFile()
            k.editor.mapscr.hide()
            return k.editor.setup()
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
        return fs.cpSync(src,dst,{recursive:true})
    }

    return harness
})()

export default harness;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaGFybmVzcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9oYXJuZXNzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDSSxTQUFBOztPQUNNLFVBQUE7SUFBVztJQUFRO0lBQU07SUFBSzs7T0FDbkIsYUFBWDs7T0FDVyxhQUFSO09BQWUsV0FBZjtPQUFvQixZQUFwQjs7T0FDUSxXQUFUOztPQUNTLFdBQVQ7O09BQ1MsV0FBZDs7T0FDYyxZQUFkOztPQUNjLGNBQUE7O09BQ0EsVUFBQTs7QUFFckIsV0FBYTtBQUNiLGFBQWE7O0FBQ1osV0FBRDs7Ozs7SUFHSSxTQUFDOzthQUVVOztZQUNILE1BQU07O3VCQUFTLFFBQVEsUUFBUTs7WUFDL0IsUUFBUSxtQkFBUyxLQUFJOzt1QkFBUSxLQUFLLE9BQU8sTUFBTSxJQUFJLFFBQU0sSUFBSSxRQUFNLElBQUksS0FBSyxJQUFJLFFBQU0sSUFBSSxHQUFJOztZQUM5RixpQkFBWSxLQUFLO1lBQ2pCLE9BQU8sR0FBRyxXQUFXLFNBQVM7a0JBQzVCLEtBQUM7a0JBQ0QsU0FBUztZQUNYLFNBQVMsT0FBTyxPQUFPO1lBQ3ZCLEtBQUssTUFBTSxTQUFTLE9BQU8sTUFBTTtZQUNqQyxLQUFLLEtBQU0sU0FBUyxPQUFPLE1BQU07WUFDakMsS0FBQyxZQUFZO1lBQ2IsS0FBQyxZQUFZO1lBQ2IsS0FBQyxZQUFZO1lBQ2IsS0FBQzs7ZUFDTDs7O0lBRUosU0FBQzs7OztRQUVHLElBQUk7UUFDSixRQUFRLEVBQUUsWUFBWSxRQUFRLEVBQUUsT0FBTyxNQUFNLEVBQUUsT0FBTztRQUN0RCxRQUFRLEVBQUUsT0FBTyxNQUFNLEVBQUUsTUFBTSxjQUFLOzttQkFBTSxLQUFLLElBQUk7O1FBQ25ELFFBQVEsTUFBTSxpQkFBUTs7bUJBQU0sRUFBRTs7UUFFOUIsU0FDSSxlQUFRLEVBQUUsaUNBQWMsSUFDeEIsTUFBUSxNQUFNLEtBQUssTUFDbkIsT0FBUSxFQUFFLE9BQU8sTUFBTSxpQkFDdkIsTUFBUSxFQUFFLFVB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
