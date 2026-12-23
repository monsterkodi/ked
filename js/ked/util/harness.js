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
        var k, lines, shown, state, views, _43_34_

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
        state = {file:((_43_34_=k.currentFile) != null ? _43_34_ : ''),lines:lines.join('\n'),sheet:(k.editor.state.rectree != null),focus:k.focusName,screen:[k.screen.cols,k.screen.rows],editor:k.editor.cells.rect(),map:k.editor.mapscr.visible(),views:shown.map(function (v)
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
            var active, curs, layout, lines, modes, name, _106_34_, _108_37_, _123_37_, _124_47_, _85_35_, _86_35_, _92_41_, _93_41_

            o = (o != null ? o : {})
            if (o.cols || o.rows)
            {
                layout = [0,0]
                layout.push(((_85_35_=o.cols) != null ? _85_35_ : e.cells.cols))
                layout.push(((_86_35_=o.rows) != null ? _86_35_ : e.cells.rows))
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
            var list = _k_.list([].concat(((_92_41_=o.hide) != null ? _92_41_ : [])))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                name = list[_a_]
                e[name].hide()
            }
            var list1 = _k_.list([].concat(((_93_41_=o.show) != null ? _93_41_ : [])))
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
            s.syntax.setExt(((_106_34_=o.ext) != null ? _106_34_ : 'txt'))
            if ((lines != null))
            {
                s.loadLines(lines)
            }
            s.applyScales(((_108_37_=o.scales) != null ? _108_37_ : {}))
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
            modes = [].concat(((_123_37_=o.mode) != null ? _123_37_ : []))
            var list2 = _k_.list((((_124_47_=mode.active[s.name]) != null ? _124_47_ : [])).slice())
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
            if ((view != null ? view.hasFocus() : undefined))
            {
                return view.onKey(combo,event)
            }
            else
            {
                return k.onKey(combo,event)
            }
        }
        k.key = function (combo, view)
        {
            ;(view != null ? view.grabFocus() : undefined)
            return send(combo,keyinfo.forCombo(combo),view)
        }
        k.type = function (text, view)
        {
            var ch, combo

            ;(view != null ? view.grabFocus() : undefined)
            var list = _k_.list(text.split(''))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                ch = list[_a_]
                combo = (ch === ' ' ? 'space' : ch)
                send(combo,{key:combo,combo:combo,char:ch,mod:''},view)
            }
        }
        k.focus = function (view)
        {
            return view.grabFocus()
        }
        k.point = function (x, y)
        {
            return k.onMouse({type:'move',cell:[x,y]})
        }
        k.tap = function (x, y, count = 1, mod = {})
        {
            var type

            k.point(x,y)
            var list = ['press','release']
            for (var _b_ = 0; _b_ < list.length; _b_++)
            {
                type = list[_b_]
                k.onMouse(Object.assign({type:type,cell:[x,y],button:'left',count:count},mod))
            }
        }
        k.move = function (x, y)
        {
            k.point(x,y)
            return k.draw()
        }
        k.click = function (x, y, count = 1, mod = {})
        {
            k.tap(x,y,count,mod)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaGFybmVzcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9oYXJuZXNzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDSSxTQUFBOztPQUNNLFVBQUE7SUFBVztJQUFRO0lBQU07SUFBSzs7T0FDbkIsYUFBWDs7T0FDVyxhQUFSO09BQWUsV0FBZjtPQUFvQixZQUFwQjs7T0FDUSxXQUFUOztPQUNTLFdBQWQ7O09BQ2MsWUFBZDs7T0FDYyxjQUFBOztPQUNBLFVBQUE7O0FBRXJCLFdBQWE7QUFDYixhQUFhOztBQUNaLFdBQUQ7Ozs7O0lBR0ksU0FBQzs7YUFFVTs7WUFDSCxNQUFNOzt1QkFBUyxRQUFRLFFBQVE7O1lBQy9CLFFBQVEsbUJBQVMsS0FBSTs7dUJBQVEsS0FBSyxPQUFPLE1BQU0sSUFBSSxRQUFNLElBQUksUUFBTSxJQUFJLEtBQUssSUFBSSxRQUFNLElBQUksR0FBSTs7WUFDOUYsaUJBQVksS0FBSztZQUNqQixPQUFPLEdBQUcsV0FBVyxTQUFTO2tCQUM1QixLQUFDO2tCQUNELFNBQVM7WUFDWCxTQUFTLE9BQU8sT0FBTztZQUN2QixLQUFLLE1BQU0sU0FBUyxPQUFPLE1BQU07WUFDakMsS0FBSyxLQUFNLFNBQVMsT0FBTyxNQUFNO1lBQ2pDLEtBQUMsWUFBWTtZQUNiLEtBQUMsWUFBWTtZQUNiLEtBQUMsWUFBWTtZQUNiLEtBQUM7O2VBQ0w7OztJQUVKLFNBQUM7Ozs7UUFFRyxJQUFJO1FBQ0osUUFBUSxFQUFFLFlBQVksUUFBUSxFQUFFLE9BQU8sTUFBTSxFQUFFLE9BQU87UUFDdEQsUUFBUSxFQUFFLE9BQU8sTUFBTSxFQUFFLE1BQU0sY0FBSzs7bUJBQU0sS0FBSyxJQUFJOztRQUNuRCxRQUFRLE1BQU0saUJBQVE7O21CQUFNLEVBQUU7O1FBRTlCLFNBQ0ksZUFBUSxFQUFFLGlDQUFjLElBQ3hCLE1BQVEsTUFBTSxLQUFLLE1BQ25CLE9BQVEsRUFBRSxPQUFPLE1BQU0saUJBQ3ZCLE1BQVEsRUFBRSxVQUNWLFFBQVMsRUFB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
