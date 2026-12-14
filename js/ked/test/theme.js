var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, isArr: function (o) {return Array.isArray(o)}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}}

var gray, h, inRange, lf, lines, missing, original, own, s, _132_87_, _133_80_, _134_82_, _140_113_, _140_86_

import kxk from "../../kxk.js"
let post = kxk.post

import kulur from "../../kolor/kulur.js"

import theme from "../theme/theme.js"
import color from "../theme/color.js"

import syntax from "../util/syntax.js"


missing = function (lines, ext, filter)
{
    var chunk, clsss, line

    clsss = []
    var list = _k_.list(kulur.dissect(lines,ext))
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        line = list[_a_]
        var list1 = _k_.list(line)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            chunk = list1[_b_]
            if (filter(chunk.clss) && !syntax.themeColor(chunk.clss))
            {
                if (!(_k_.in(chunk.clss,clsss)))
                {
                    clsss.push(chunk.clss)
                }
            }
        }
    }
    return clsss
}
toExport["theme"] = async function ()
{
    await section("vibrant", async function ()
    {
        original = _k_.clone(theme.message.error.fg)
        post.emit('theme.vibrant',0,1)
        gray = function (c)
        {
            return (c[0] === c[1] && c[1] === c[2])
        }
        compare(gray(theme.message.error.fg),true)
        compare(gray(theme.novim.cursor.main),true)
        compare(gray(theme.syntax.text),true)
        post.emit('theme.vibrant',NaN,1)
        compare(gray(theme.message.error.fg),true)
        post.emit('theme.vibrant',1,NaN)
        compare(theme.message.error.fg,original)
    })
    await section("vibrant keeps channels in range", async function ()
    {
        inRange = function (d)
        {
            var k, v

            for (k in d)
            {
                v = d[k]
                if (_k_.isArr(v))
                {
                    if (!v.every(function (n)
                        {
                            return n >= 0 && n <= 255 && n === Math.round(n)
                        }))
                    {
                        return false
                    }
                }
                else if (_k_.isObj(v))
                {
                    if (!inRange(v))
                    {
                        return false
                    }
                }
            }
            return true
        }
        var list = [0,0.3,2,5,100]
        for (var _c_ = 0; _c_ < list.length; _c_++)
        {
            lf = list[_c_]
            post.emit('theme.vibrant',1,lf)
            compare(inRange(theme),true)
            post.emit('theme.vibrant',0.5,lf)
            compare(inRange(theme),true)
        }
        post.emit('theme.vibrant',1,1)
        original = _k_.clone(theme.message.error.fg)
        post.emit('theme.vibrant',1,0)
        compare(theme.message.error.fg,color.saturate(original,1,0.5))
        post.emit('theme.vibrant',1,2)
        compare(theme.message.error.fg,color.saturate(original,1,1.5))
        post.emit('theme.vibrant',1,100)
        compare(theme.message.error.fg,color.saturate(original,1,1.5))
        post.emit('theme.vibrant',1,-3)
        compare(theme.message.error.fg,color.saturate(original,1,0.5))
        post.emit('theme.vibrant',1,1)
        compare(theme.message.error.fg,original)
    })
    await section("vibrant from the config", async function ()
    {
        original = _k_.clone(theme.message.error.fg)
        gray = function (c)
        {
            return (c[0] === c[1] && c[1] === c[2])
        }
        post.emit('config.loaded',{theme:{vibrant:0}})
        compare(gray(theme.message.error.fg),true)
        post.emit('config.loaded',{theme:{vibrant:1}})
        compare(theme.message.error.fg,original)
        post.emit('config.loaded',{theme:{vibrant:1,lightness:0}})
        compare(theme.message.error.fg,color.saturate(original,1,0.5))
        post.emit('config.loaded',{theme:{vibrant:1}})
        compare(theme.message.error.fg,original)
        post.emit('config.loaded',{})
        compare(gray(theme.message.error.fg),false)
        compare((theme.message.error.fg[1] !== original[1]),true)
        post.emit('theme.vibrant',1,1)
        compare(theme.message.error.fg,original)
    })
    await section("md punct", async function ()
    {
        lines = ["A `code` span, `f(a, b)` and **bold**.","- **bold, item** and `code; item` and **`bold code`**","```sh","out=$(mktemp -d)","```"]
        compare(missing(lines,'md',function (c)
        {
            return c.startsWith('punct')
        }),[])
    })
    await section("bold italic headings", async function ()
    {
        lines = []
        var list1 = ['#','##','###','####','#####']
        for (var _d_ = 0; _d_ < list1.length; _d_++)
        {
            h = list1[_d_]
            lines.push(h + ' a ***both*** b')
        }
        compare(missing(lines,'md',function (c)
        {
            return true
        }),[])
    })
    await section("this calls", async function ()
    {
        lines = ['@error "x"','@fail','@nil','@a.b()']
        compare(missing(lines,'kode',function (c)
        {
            return true
        }),[])
    })
    await section("md files and urls", async function ()
    {
        lines = ['<img src="./img/kode.svg" />','see https://sub.example.com/a/b','<a href="https://example.com/x">']
        compare(missing(lines,'md',function (c)
        {
            return true
        }),[])
    })
    await section("md headings", async function ()
    {
        lines = []
        var list2 = ['#','##','###','####','#####']
        for (var _e_ = 0; _e_ < list2.length; _e_++)
        {
            h = list2[_e_]
            lines.push(h + ' a, (b) `c-d` e')
        }
        lines.push('**a → b**')
        compare(missing(lines,'md',function (c)
        {
            return true
        }),[])
    })
    await section("md unicode", async function ()
    {
        lines = []
        var list3 = ['#','##','###','####','#####']
        for (var _f_ = 0; _f_ < list3.length; _f_++)
        {
            h = list3[_f_]
            lines.push(h + ' a ▸ © ↔ α')
        }
        lines.push('`▸ © ↔ α` *▸ ↔ it* **`▸ ↔`** ▸ ✔')
        compare(missing(lines,'md',function (c)
        {
            return true
        }),[])
    })
    await section("unicode fallback", async function ()
    {
        own = function (c)
        {
            return theme.syntax[c]
        }
        compare(syntax.themeColor('text unicode arrow bold'),((_132_87_=own('text unicode arrow bold')) != null ? _132_87_ : own('text unicode bold')))
        compare(syntax.themeColor('text unicode box'),((_133_80_=own('text unicode box')) != null ? _133_80_ : own('text unicode')))
        compare(syntax.themeColor('text unicode greek'),((_134_82_=own('text unicode greek')) != null ? _134_82_ : own('text unicode')))
        compare(syntax.themeColor('text unicode bold'),own('text unicode bold'))
        compare(syntax.themeColor('text unicode h9'),undefined)
        compare(syntax.themeColor('no such class'),undefined)
        s = new syntax('test')
        compare(s.getColor('text unicode math code'),((_140_86_=own('text unicode math code')) != null ? _140_86_ : ((_140_113_=own('text unicode code')) != null ? _140_113_ : [255,0,0])))
        compare(s.getColor('no such class'),[255,0,0])
    })
}
toExport["theme"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvdGhlbWUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVE7O09BQ0EsWUFBUjs7T0FDUSxZQUFYO09BQWlCLFlBQWpCOztPQUNXLGFBQVg7OztBQUVQLG9CQUFVLE9BQU0sS0FBSTs7OztJQUNoQjt3QkFDWSxNQUFNLFFBQVEsTUFBTzs7O1FBQTdCOzZCQUNhOzs7WUFBVDtnQkFDRyxPQUFPLE1BQU0sVUFBYyxPQUFPLFdBQVcsTUFBTTs7NkJBQ3pCLE1BQU0sS0FBWTs7b0JBQTNDLE1BQU0sS0FBSyxNQUFNOzs7OztXQUM3Qjs7Ozs7O1FBTUkscUJBQWlCLE1BQU0sUUFBUSxNQUFNO1FBQ3JDLEtBQUssS0FBSyxnQkFBZ0IsRUFBRTtRQUM1QixpQkFBUTs7b0JBQU0sRUFBRSxPQUFNLEVBQUUsTUFBRixFQUFFLE9BQU0sRUFBRTs7UUFDSCxRQUE3QixLQUFLLE1BQU0sUUFBUSxNQUFNLElBQU07UUFDRCxRQUE5QixLQUFLLE1BQU0sTUFBTSxPQUFPLE1BQVE7UUFDUixRQUF4QixLQUFLLE1BQU0sT0FBTyxNQUFRO1FBQzFCLEtBQUssS0FBSyxnQkFBZ0IsSUFBSTtRQUNELFFBQTdCLEtBQUssTUFBTSxRQUFRLE1BQU0sSUFBTTtRQUMvQixLQUFLLEtBQUssZ0JBQWdCLEVBQUU7UUFDTCxRQUF2QixNQUFNLFFBQVEsTUFBTSxHQUFLOzs7O1FBSXpCLG9CQUFXOzs7O2lCQUNILEtBQU87O2dCQUFMLElBQUs7b0JBQ0MsVUFBTDs7eUJBQ3FCLEVBQUUsZ0JBQU87O21DQUFNLEtBQUssS0FBTSxLQUFLLE9BQVEsTUFBSyxLQUFLLE1BQU07OzsrQkFBcEU7Ozt5QkFDRSxVQUFMOzt5QkFDZ0IsUUFBUTs7K0JBQXJCOzs7O21CQUNmOztvQkFFTyxFQUFFLElBQUksRUFBRSxFQUFFOzs7WUFBakI7WUFDQSxLQUFLLEtBQUssZ0JBQWdCLEVBQUU7WUFDYixRQUFmLFFBQVEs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
