var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }}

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
            var layout, lines, name, _31_36_, _32_36_, _38_42_, _39_42_, _43_35_, _45_38_, _51_19_

            if ((o != null ? o.cols : undefined) || (o != null ? o.rows : undefined))
            {
                layout = [0,0]
                layout.push(((_31_36_=(o != null ? o.cols : undefined)) != null ? _31_36_ : e.cells.cols))
                layout.push(((_32_36_=(o != null ? o.rows : undefined)) != null ? _32_36_ : e.cells.rows))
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
            var list = _k_.list([].concat(((_38_42_=(o != null ? o.hide : undefined)) != null ? _38_42_ : [])))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                name = list[_a_]
                e[name].hide()
            }
            var list1 = _k_.list([].concat(((_39_42_=(o != null ? o.show : undefined)) != null ? _39_42_ : [])))
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                name = list1[_b_]
                e[name].show()
            }
            if (!_k_.empty(layout))
            {
                e.layout(...layout)
            }
            if ((o != null ? o.init : undefined))
            {
                e.screen.init()
            }
            s.syntax.setExt(((_43_35_=(o != null ? o.ext : undefined)) != null ? _43_35_ : 'txt'))
            if ((lines != null))
            {
                s.loadLines(lines)
            }
            s.applyScales(((_45_38_=(o != null ? o.scales : undefined)) != null ? _45_38_ : {}))
            if ((o != null ? o.view : undefined))
            {
                s.setView(o.view)
            }
            if ((o != null ? o.cursors : undefined))
            {
                s.setCursors(...o.cursors)
            }
            if ((o != null ? o.mc : undefined))
            {
                s.setMainCursor(o.mc)
            }
            if ((o != null ? o.hl : undefined))
            {
                s.setHighlights(o.hl)
            }
            ;(o != null ? typeof (_51_19_=o.func) === "function" ? _51_19_() : undefined : undefined)
            return e.draw()
        }
    }

    harness["attachInput"] = function (k)
    {
        var send

        send = function (combo, event, view)
        {
            var _61_26_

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

    function harness (opt)
    {
        var _77_25_, _78_25_

        this["placedAt"] = this["placedAt"].bind(this)
        this["placements"] = this["placements"].bind(this)
        this["written"] = this["written"].bind(this)
        this["at"] = this["at"].bind(this)
        this["rowMarked"] = this["rowMarked"].bind(this)
        this["textMarked"] = this["textMarked"].bind(this)
        this["row"] = this["row"].bind(this)
        this["text"] = this["text"].bind(this)
        this["focus"] = this["focus"].bind(this)
        this["type"] = this["type"].bind(this)
        this["key"] = this["key"].bind(this)
        this["event"] = this["event"].bind(this)
        opt = (opt != null ? opt : {})
        this.rows = ((_77_25_=opt.rows) != null ? _77_25_ : 24)
        this.cols = ((_78_25_=opt.cols) != null ? _78_25_ : 80)
        this.t = new ttio({headless:true,input:false,cols:this.cols,rows:this.rows})
        this.screen = new screen(this.t)
    }

    harness["session"] = function (store = {})
    {
        var fakeGet, fakeSet

        fakeGet = function (key, def)
        {
            var _86_48_

            return _k_.clone((((_86_48_=store[key]) != null ? _86_48_ : def)))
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

    harness.prototype["event"] = function (combo, char)
    {
        return {key:combo,type:'press',combo:combo,char:(char != null ? char : '')}
    }

    harness.prototype["key"] = function (view, combo, char)
    {
        var event

        event = this.event(combo,char)
        return view.onKey(combo,event)
    }

    harness.prototype["type"] = function (view, text)
    {
        var ch

        var list = _k_.list(text.split(''))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            ch = list[_a_]
            this.key(view,ch,ch)
        }
    }

    harness.prototype["focus"] = function (view)
    {
        return post.emit('focus',view.name)
    }

    harness.prototype["text"] = function ()
    {
        return this.screen.text()
    }

    harness.prototype["row"] = function (y)
    {
        return this.screen.text()[y]
    }

    harness.prototype["textMarked"] = function ()
    {
        return this.screen.textMarked()
    }

    harness.prototype["rowMarked"] = function (y)
    {
        return this.screen.textMarked()[y]
    }

    harness.prototype["at"] = function (x, y)
    {
        return this.screen.get_char(x,y)
    }

    harness.prototype["written"] = function ()
    {
        return this.t.written()
    }

    harness.prototype["placements"] = function ()
    {
        return new vterm(this.cols,this.rows).feed(this.t.written()).placements()
    }

    harness.prototype["placedAt"] = function (x, y)
    {
        return this.placements().some(function (img)
        {
            return img.x === x && img.y === y
        })
    }

    return harness
})()

export default harness;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaGFybmVzcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9oYXJuZXNzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDVSxVQUFBO0lBQVc7SUFBSztJQUFNOztPQUNYLGFBQVI7T0FBZSxXQUFmO09BQW9CLFlBQXBCOztPQUNRLFdBQVQ7O09BQ1MsVUFBQTs7T0FDQSxhQUFYOztBQUVWLFdBQVc7O0FBQ1YsV0FBRDs7SUFHSSxTQUFDOzthQUVVOztZQUNILGlCQUFZLEtBQUs7WUFDakIsT0FBTyxHQUFHLFdBQVcsU0FBUztrQkFDNUIsU0FBUztZQUNYLEtBQUMsWUFBWTtZQUNiLEtBQUMsWUFBWTs7ZUFDakI7OztJQUVKLFNBQUMsMEJBQWE7Ozs7UUFFVixJQUFJLEVBQUU7UUFDTixJQUFJLEVBQUU7ZUFFTixFQUFFLGtCQUFROzs7O2lCQUVILFlBQUEsRUFBRyxzQkFBUSxZQUFBLEVBQUc7O2dCQUNiLFVBQVUsRUFBRTtnQkFDWixPQUFPLGdCQUFLLFlBQUEsRUFBRyx1Q0FBTyxFQUFFLE1BQU07Z0JBQzlCLE9BQU8sZ0JBQUssWUFBQSxFQUFHLHVDQUFPLEVBQUUsTUFBTTs7aUJBQ2IsWUFBQSxFQUFHOztnQkFBeEIsU0FBUyxFQUFFOztpQkFFVSxZQUFBLEVBQUc7O2dCQUF4QixRQUFTLEVBQUU7O2lCQUMyQixZQUFBLEVBQUc7O2dCQUF6QyxRQUFTLEtBQUssYUFBYSxFQUFFOzttQ0FFZCxrQkFBTyxZQUFBLEVBQUc7OztnQkFBckI7Z0JBQWtDLEVBQUUsTUFBTTs7b0NBQy9CLGtCQUFPLFlBQUEsRUFBRzs7O2dCQUFyQjtnQkFBa0MsRUFBRSxNQUFNOzsyQkFFVDs7Z0JBQXJDLEVBQUUsVUFBTzs7aUJBQ3NCLFlBQUEsRUFBRzs7Z0JBQWxDLEVBQUUsT0FBTzs7WUFDVCxFQUFFLE9BQU8sa0JBQU8sWUFBQSxFQUFHLHNDQUFNO2lCQUNNOztnQkFBL0IsRUFBRSxVQUFjOztZQUNoQixFQUFFLHVCQUFjLFlBQUEsRUFBRztpQkFDWSxZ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
//# sourceURL=../../../kode/ked/util/harness.kode
