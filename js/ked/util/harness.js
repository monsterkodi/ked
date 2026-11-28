var _k_ = {clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var harness

import kxk from "../../kxk.js"
let post = kxk.post

import screen from "../view/screen/screen.js"
import ttio from "../view/screen/ttio.js"
import vterm from "../view/screen/vterm.js"


harness = (function ()
{
    function harness (opt)
    {
        var _11_25_, _12_25_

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
        this.rows = ((_11_25_=opt.rows) != null ? _11_25_ : 24)
        this.cols = ((_12_25_=opt.cols) != null ? _12_25_ : 80)
        this.t = new ttio({headless:true,input:false,cols:this.cols,rows:this.rows})
        this.screen = new screen(this.t)
    }

    harness["session"] = function (store = {})
    {
        var fakeGet, fakeSet

        fakeGet = function (key, def)
        {
            var _20_48_

            return _k_.clone((((_20_48_=store[key]) != null ? _20_48_ : def)))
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
        return delete global.ked_session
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaGFybmVzcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9oYXJuZXNzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDVSxVQUFBO0lBQVk7O09BQ0QsYUFBUjtPQUFlLFdBQWY7T0FBb0IsWUFBcEI7OztBQUNaLFdBQUQ7O2FBR0ksU0FBRzs7Ozs7Ozs7Ozs7Ozs7OztRQUVDLE9BQUEsY0FBQTtRQUVBLEtBQUMsaUJBQU8sSUFBSSwwQkFBTztRQUNuQixLQUFDLGlCQUFPLElBQUksMEJBQU87UUFFbkIsS0FBQyxRQUFRLE1BQUssU0FBUyxLQUFLLE1BQU0sTUFBTSxLQUFLLEtBQUMsS0FBSyxLQUFLLEtBQUM7UUFFekQsS0FBQyxhQUFhLE9BQU8sS0FBQzs7O0lBRTFCLFNBQUMsc0JBQVM7Ozs7UUFFTixvQkFBVyxLQUFJOzs7O3dDQUFjLE1BQU0sMEJBQU87O1FBQzFDLG9CQUFXLEtBQUk7O21CQUFVLE1BQU0saUJBQWE7O1FBQzVDLE9BQU8sZUFBYyxJQUFJLFFBQVEsSUFBSTtlQUNyQzs7O0lBRUosU0FBQzs7c0JBQXNCLE9BQU87Ozt1QkFFOUIsb0JBQU8sT0FBTTs7Z0JBRVQsSUFBUSxNQUNSLEtBQVEsUUFDUixNQUFRLE1BQ1IsTUFBUSxlQUFBLE9BQU87Ozt1QkFFbkIsa0JBQUssTUFBSyxPQUFNOzs7O1FBRVosUUFBUSxLQUFDLE1BQU0sTUFBTTtlQUNyQixLQUFLLE1BQU0sTUFBTTs7O3VCQUVyQixtQkFBTSxNQUFLOzs7OzRCQUVHLEtBQUssTUFBTTs7O1lBQWpCO1lBQ0EsS0FBQyxJQUFJLEtBQUssR0FBRzs7Ozt1QkFFckIsb0JBQU87O2VBRUgsS0FBSyxLQUFLLFFBQVEsS0FBSzs7O3VCQUUzQjs7ZUFBUyxLQUFDLE9BQU87Ozt1QkFFakIsa0JBQUs7O2VBQUssS0FBQyxPQUFPLE9BQU87Ozt1QkFFekI7O2VBQWUsS0FBQyxPQUFPOzs7dUJBRXZCLHdCQUFXOztlQUFLLEtBQUMsT0FBTyxhQUFhOzs7dUJBRXJDLGlCQUFJLEdBQUU7O2VBQUssS0FBQyxPQUFPLFNBQVMsRUFBRTs7O3VCQUU5Qjs7ZUFBWSxLQUFDLEVBQUU7Ozt1QkFFZjs7bUJBQW1CLE1BQU0sS0FBQyxLQUFLLEtBQUMsTUFBTSxLQUFLLEtBQUMsRUFBRSxXQUFXOzs7dUJBRXpELHVCQUFVLEdBQUU7O2VBQUssS0FBQyxhQUFhLGVBQU07O21CQUFRLElBQUksTUFBSyxLQUFNLElBQUksTUFBSzs7OztXQTFEeEU7OztlQTRETSJ9
//# sourceURL=../../../kode/ked/util/harness.kode
