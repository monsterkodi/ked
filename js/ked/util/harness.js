var _k_ = {clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var harness, test_ked

import kxk from "../../kxk.js"
let post = kxk.post
let sleep = kxk.sleep

import screen from "../view/screen/screen.js"
import ttio from "../view/screen/ttio.js"
import vterm from "../view/screen/vterm.js"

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
            await test_ked.ready()
            tester.teardown(harness.shutdown)
        }
        return test_ked
    }

    harness["shutdown"] = async function ()
    {
        var ked

        ked = test_ked
        test_ked = null
        return await (ked != null ? ked.shutdown() : undefined)
    }

    function harness (opt)
    {
        var _31_25_, _32_25_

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
        this.rows = ((_31_25_=opt.rows) != null ? _31_25_ : 24)
        this.cols = ((_32_25_=opt.cols) != null ? _32_25_ : 80)
        this.t = new ttio({headless:true,input:false,cols:this.cols,rows:this.rows})
        this.screen = new screen(this.t)
    }

    harness["session"] = function (store = {})
    {
        var fakeGet, fakeSet

        fakeGet = function (key, def)
        {
            var _40_48_

            return _k_.clone((((_40_48_=store[key]) != null ? _40_48_ : def)))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaGFybmVzcy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9oYXJuZXNzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDVSxVQUFBO0lBQVc7SUFBSzs7T0FDTCxhQUFSO09BQWUsV0FBZjtPQUFvQixZQUFwQjs7T0FDUSxVQUFBOztPQUNBLGFBQVg7O0FBRVYsV0FBVzs7QUFDVixXQUFEOztJQUdJLFNBQUM7O2FBRVU7O1lBQ0gsaUJBQVksS0FBSztrQkFDZixTQUFTO1lBQ1gsT0FBTyxTQUFTLFFBQVE7O2VBQzVCOzs7SUFFSixTQUFDOzs7O1FBRUcsTUFBTTtRQUNOLFdBQVc7c0JBQ1QsY0FBQSxJQUFLOzs7YUFJWCxTQUFHOzs7Ozs7Ozs7Ozs7Ozs7O1FBRUMsT0FBQSxjQUFBO1FBRUEsS0FBQyxpQkFBTyxJQUFJLDBCQUFPO1FBQ25CLEtBQUMsaUJBQU8sSUFBSSwwQkFBTztRQUVuQixLQUFDLFFBQVEsTUFBSyxTQUFTLEtBQUssTUFBTSxNQUFNLEtBQUssS0FBQyxLQUFLLEtBQUssS0FBQztRQUV6RCxLQUFDLGFBQWEsT0FBTyxLQUFDOzs7SUFFMUIsU0FBQyxzQkFBUzs7OztRQUVOLG9CQUFXLEtBQUk7Ozs7d0NBQWMsTUFBTSwwQkFBTzs7UUFDMUMsb0JBQVcsS0FBSTs7bUJBQVUsTUFBTSxpQkFBYTs7UUFDNUMsT0FBTyxlQUFjLElBQUksUUFBUSxJQUFJO2VBQ3JDOzs7SUFFSixTQUFDOztZQUVNOzttQkFBVyxPQUFPLGNBQWMsU0FBUzs7OzswQkFDdkIsT0FBTzs7Ozt1QkFFaEMsb0JBQU8sT0FBTTs7Z0JBRVQsSUFBUSxNQUNSLEtBQVEsUUFDUixNQUFRLE1BQ1IsTUFBUSxlQUFBLE9BQU87Ozt1QkFFbkIsa0JBQUssTUFBSyxPQUFNOzs7O1FBRVosUUFBUSxLQUFDLE1BQU0sTUFBTTtlQUNyQixLQUFLLE1BQU0sTUFBTTs7O3VCQUVyQixtQkFBTSxNQUFLOzs7OzRCQUVHLEtBQUssTUFBTTs7O1lBQWpCO1lBQ0EsS0FBQyxJQUFJLEtBQUssR0FBRzs7Ozt1QkFFckIsb0JBQU87O2VBRUgsS0FBSyxLQUFLLFFBQVEsS0FBSzs7O3VCQUUzQjs7ZUFBUyxLQUFDLE9BQU87Ozt1QkFFakIsa0JBQUs7O2VBQUssS0FBQyxPQUFPLE9BQU87Ozt1QkFFekI7O2VBQWUsS0FBQyxPQUFPOzs7dUJBRXZCLHdCQUFXOztlQUFLLEtBQUMsT0FBTyxhQUFhOzs7dUJBRXJDLGlCQUFJLEdBQUU7O2VBQUssS0FBQyxPQUFPLFNBQVMsRUFBRTs7O3VCQUU5Qjs7ZUFBWSxLQUFDLEVBQUU7Ozt1QkFFZjs7bUJBQW1CLE1BQU0sS0FBQyxLQUFLLEtBQUMsTUFBTSxLQUFLLEtBQUMsRUFBRSxXQUFXOzs7dUJBRXpELHVCQUFVLEdBQUU7O2VBQUssS0FBQyxhQUFhLGVBQU07O21CQUFRLElBQUksTUFBSyxLQUFNLElBQUksTUFBSzs7OztXQTdFeEU7OztlQStFTSJ9
//# sourceURL=../../../kode/ked/util/harness.kode
