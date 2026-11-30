var _k_ = {empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }}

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
            var cols, layout, lines, rows, _28_31_, _29_31_, _30_31_, _35_35_, _42_19_

            cols = ((_28_31_=(o != null ? o.cols : undefined)) != null ? _28_31_ : e.cells.cols)
            rows = ((_29_31_=(o != null ? o.rows : undefined)) != null ? _29_31_ : e.cells.rows)
            layout = ((_30_31_=(o != null ? o.layout : undefined)) != null ? _30_31_ : [0,0,cols,rows])
            if ((o != null ? o.lines : undefined))
            {
                lines = o.lines
            }
            if ((o != null ? o.text : undefined))
            {
                lines = belt.linesForText(o.text)
            }
            if (!_k_.empty(layout))
            {
                e.layout(...layout)
            }
            if ((o != null ? o.init : undefined))
            {
                e.screen.init()
            }
            s.syntax.setExt(((_35_35_=(o != null ? o.ext : undefined)) != null ? _35_35_ : 'txt'))
            if ((lines != null))
            {
                s.loadLines(lines)
            }
            if ((o != null ? o.scales : undefined))
            {
                s.applyScales(o.scales)
            }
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
            ;(o != null ? typeof (_42_19_=o.func) === "function" ? _42_19_() : undefined : undefined)
            return e.draw()
        }
    }

    harness["attachInput"] = function (k)
    {
        var send

        send = function (combo, event, view)
        {
            var _51_26_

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
        var _67_25_, _68_25_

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
        this.rows = ((_67_25_=opt.rows) != null ? _67_25_ : 24)
        this.cols = ((_68_25_=opt.cols) != null ? _68_25_ : 80)
        this.t = new ttio({headless:true,input:false,cols:this.cols,rows:this.rows})
        this.screen = new screen(this.t)
    }

    harness["session"] = function (store = {})
    {
        var fakeGet, fakeSet

        fakeGet = function (key, def)
        {
            var _76_48_

            return _k_.clone((((_76_48_=store[key]) != null ? _76_48_ : def)))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaGFybmVzcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9oYXJuZXNzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDVSxVQUFBO0lBQVc7SUFBSztJQUFNOztPQUNYLGFBQVI7T0FBZSxXQUFmO09BQW9CLFlBQXBCOztPQUNRLFdBQVQ7O09BQ1MsVUFBQTs7T0FDQSxhQUFYOztBQUVWLFdBQVc7O0FBQ1YsV0FBRDs7SUFHSSxTQUFDOzthQUVVOztZQUNILGlCQUFZLEtBQUs7WUFDakIsT0FBTyxHQUFHLFdBQVcsU0FBUztrQkFDNUIsU0FBUztZQUNYLEtBQUMsWUFBWTtZQUNiLEtBQUMsWUFBWTs7ZUFDakI7OztJQUVKLFNBQUMsMEJBQWE7Ozs7UUFFVixJQUFJLEVBQUU7UUFDTixJQUFJLEVBQUU7ZUFFTixFQUFFLGtCQUFROzs7O1lBQ04sa0JBQVMsWUFBQSxFQUFHLHVDQUFTLEVBQUUsTUFBTTtZQUM3QixrQkFBUyxZQUFBLEVBQUcsdUNBQVMsRUFBRSxNQUFNO1lBQzdCLG9CQUFTLFlBQUEsRUFBRywwQ0FBVSxFQUFFLEVBQUUsS0FBSztpQkFDWCxZQUFBLEVBQUc7O2dCQUF2QixRQUFTLEVBQUU7O2lCQUMyQixZQUFBLEVBQUc7O2dCQUF6QyxRQUFTLEtBQUssYUFBYSxFQUFFOzsyQkFDUTs7Z0JBQXJDLEVBQUUsVUFBTzs7aUJBQ3NCLFlBQUEsRUFBRzs7Z0JBQWxDLEVBQUUsT0FBTzs7WUFDVCxFQUFFLE9BQU8sa0JBQU8sWUFBQSxFQUFHLHNDQUFNO2lCQUNNOztnQkFBL0IsRUFBRSxVQUFjOztpQkFDZSxZQUFBLEVBQUc7O2dCQUFsQyxFQUFFLFlBQWMsRUFBRTs7aUJBQ2EsWUFBQSxFQUFHOztnQkFBbEMsRUFBRSxRQUFjLEVBQUU7O2lCQUNhLFlBQUEsRUFBRzs7Z0JBQWxDLEVBQUUsY0FBYyxFQUFFOztpQkFDYSxZQUFBLEVBQUc7O2dCQUFsQyxFQUFFLGNBQWMsRUFBRTs7aUJBQ2EsWUFBQSxFQUFHOztnQkFBbEMsRUFBRSxjQUFjLEVBQUU7O2NBQ2xCLDRCQUFBLEVBQUc7bUJBQ0gsRUFBRTs7OztJQUVWLFNBQUMsMEJBQWE7Ozs7UUFFVixpQkFBTyxPQUFNLE9BQU07Ozs7aUJBQ1o7O2dCQUNDLEtBQUs7Z0JBQ0wsRUFBRSxZQUFZOztpQkFDZixFQUFFLG9CQUFGLEVBQUUsVUFBVzs7dUJBQWEsRUFBRSxVQUFVLE1BQU0sTUFBTTs7Ozt1QkFDeEIsRUFBRSxNQUFNLE1BQU07OztRQUUvQyxFQUFFLGdCQUFNLE9BQU07O21CQUFRLEtBQUssTUFBTSxRQUFRLFNBQVMsT0FBTzs7ZUFFekQsRUFBRSxpQkFBTyxNQUFLOzs7O2dDQUNFLEtBQUssTUFBTTtpQkFBaEI7O2dCQUFIO2dCQUNBLFNBQVEsT0FBTSxNQUFNLFVBQVU7Z0JBQzlCLEtBQUssT0FBTyxJQUFJLE1BQU0sTUFBTSxNQUFNLEtBQUssR0FBRyxJQUFJLE1BQUssTUFBSyxJQUFJLE9BQU87Ozs7O2FBSS9FLFNBQUc7Ozs7Ozs7Ozs7Ozs7Ozs7UUFFQyxPQUFBLGNBQUE7UUFFQSxLQUFDLGlCQUFPLElBQUksMEJBQU87UUFDbkIsS0FBQyxpQkFBTyxJQUFJLDBCQUFPO1FBRW5CLEtBQUMsUUFBUSxNQUFLLFNBQVMsS0FBSyxNQUFNLE1BQU0sS0FBSyxLQUFDLEtBQUssS0FBSyxLQUFDO1FBRXpELEtBQUMsYUFBYSxPQUFPLEtBQUM7OztJQUUxQixTQUFDLHNCQUFTOzs7O1FBRU4sb0JBQVcsS0FBSTs7Ozt3Q0FBYyxNQUFNLDBCQUFPOztRQUMxQyxvQkFBVyxLQUFJOzttQkFBVSxNQUFNLGlCQUFhOztRQUM1QyxPQUFPLGVBQWMsSUFBSSxRQUFRLElBQUk7ZUFDckM7OztJQUVKLFNBQUM7O1lBRU07O21CQUFXLE9BQU8sY0FBYyxTQUFTOzs7OzBCQUN2QixPQUFPOzs7O3VCQUVoQyxvQkFBTyxPQUFNOztnQkFFVCxJQUFRLE1BQ1IsS0FBUSxRQUNSLE1BQVEsTUFDUixNQUFRLGVBQUEsT0FBTzs7O3VCQUVuQixrQkFBSyxNQUFLLE9BQU07Ozs7UUFFWixRQUFRLEtBQUMsTUFBTSxNQUFNO2VBQ3JCLEtBQUssTUFBTSxNQUFNOzs7dUJBRXJCLG1CQUFNLE1BQUs7Ozs7NEJBRUcsS0FBSyxNQUFNOzs7WUFBakI7WUFDQSxLQUFDLElBQUksS0FBSyxHQUFHOzs7O3VCQUVyQixvQkFBTzs7ZUFFSCxLQUFLLEtBQUssUUFBUSxLQUFLOzs7dUJBRTNCOztlQUFTLEtBQUMsT0FBTzs7O3VCQUVqQixrQkFBSzs7ZUFBSyxLQUFDLE9BQU8sT0FBTzs7O3VCQUV6Qjs7ZUFBZSxLQUFDLE9BQU87Ozt1QkFFdkIsd0JBQVc7O2VBQUssS0FBQyxPQUFPLGFBQWE7Ozt1QkFFckMsaUJBQUksR0FBRTs7ZUFBSyxLQUFDLE9BQU8sU0FBUyxFQUFFOzs7dUJBRTlCOztlQUFZLEtBQUMsRUFBRTs7O3VCQUVmOzttQkFBbUIsTUFBTSxLQUFDLEtBQUssS0FBQyxNQUFNLEtBQUssS0FBQyxFQUFFLFdBQVc7Ozt1QkFFekQsdUJBQVUsR0FBRTs7ZUFBSyxLQUFDLGFBQWEsZUFBTTs7bUJBQVEsSUFBSSxNQUFLLEtBQU0sSUFBSSxNQUFLOzs7O1dBaEh4RTs7O2VBa0hNIn0=
//# sourceURL=../../../kode/ked/util/harness.kode
