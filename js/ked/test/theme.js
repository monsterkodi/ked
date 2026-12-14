var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }}

var gray, h, lines, missing, original, own, s, _81_87_, _82_80_, _83_82_, _89_113_, _89_86_

import kxk from "../../kxk.js"
let post = kxk.post

import kulur from "../../kolor/kulur.js"

import theme from "../theme/theme.js"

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
        var list = ['#','##','###','####','#####']
        for (var _c_ = 0; _c_ < list.length; _c_++)
        {
            h = list[_c_]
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
        var list1 = ['#','##','###','####','#####']
        for (var _d_ = 0; _d_ < list1.length; _d_++)
        {
            h = list1[_d_]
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
        var list2 = ['#','##','###','####','#####']
        for (var _e_ = 0; _e_ < list2.length; _e_++)
        {
            h = list2[_e_]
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
        compare(syntax.themeColor('text unicode arrow bold'),((_81_87_=own('text unicode arrow bold')) != null ? _81_87_ : own('text unicode bold')))
        compare(syntax.themeColor('text unicode box'),((_82_80_=own('text unicode box')) != null ? _82_80_ : own('text unicode')))
        compare(syntax.themeColor('text unicode greek'),((_83_82_=own('text unicode greek')) != null ? _83_82_ : own('text unicode')))
        compare(syntax.themeColor('text unicode bold'),own('text unicode bold'))
        compare(syntax.themeColor('text unicode h9'),undefined)
        compare(syntax.themeColor('no such class'),undefined)
        s = new syntax('test')
        compare(s.getColor('text unicode math code'),((_89_86_=own('text unicode math code')) != null ? _89_86_ : ((_89_113_=own('text unicode code')) != null ? _89_113_ : [255,0,0])))
        compare(s.getColor('no such class'),[255,0,0])
    })
}
toExport["theme"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvdGhlbWUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVE7O09BQ0EsWUFBUjs7T0FDUSxZQUFYOztPQUNXLGFBQVg7OztBQUVQLG9CQUFVLE9BQU0sS0FBSTs7OztJQUNoQjt3QkFDWSxNQUFNLFFBQVEsTUFBTzs7O1FBQTdCOzZCQUNhOzs7WUFBVDtnQkFDRyxPQUFPLE1BQU0sVUFBYyxPQUFPLFdBQVcsTUFBTTs7NkJBQ3pCLE1BQU0sS0FBWTs7b0JBQTNDLE1BQU0sS0FBSyxNQUFNOzs7OztXQUM3Qjs7Ozs7O1FBTUkscUJBQWlCLE1BQU0sUUFBUSxNQUFNO1FBQ3JDLEtBQUssS0FBSyxnQkFBZ0IsRUFBRTtRQUM1QixpQkFBUTs7b0JBQU0sRUFBRSxPQUFNLEVBQUUsTUFBRixFQUFFLE9BQU0sRUFBRTs7UUFDSCxRQUE3QixLQUFLLE1BQU0sUUFBUSxNQUFNLElBQU07UUFDRCxRQUE5QixLQUFLLE1BQU0sTUFBTSxPQUFPLE1BQVE7UUFDUixRQUF4QixLQUFLLE1BQU0sT0FBTyxNQUFRO1FBQzFCLEtBQUssS0FBSyxnQkFBZ0IsSUFBSTtRQUNELFFBQTdCLEtBQUssTUFBTSxRQUFRLE1BQU0sSUFBTTtRQUMvQixLQUFLLEtBQUssZ0JBQWdCLEVBQUU7UUFDTCxRQUF2QixNQUFNLFFBQVEsTUFBTSxHQUFLOzs7O1FBSXpCLFNBQ0kseUNBQ0Esd0RBQ0EsUUFDQSxtQkFDQTtRQUU4QyxRQUFsRCxRQUFRLE1BQU8sZUFBTzs7bUJBQU0sRUFBRSxXQUFXOzs7OztRQUl6QztvQkFDVSxJQUFJLEtBQUssTUFBTSxPQUFPOzs7WUFBNUI7WUFDQSxNQUFNLEtBQUssSUFBSTs7UUFDZSxRQUFsQyxRQUFRLE1BQU8sZUFBTzs7bUJBQU07Ozs7O1FBSTVCLFNBQVMsYUFBYSxRQUFRLE9BQU87UUFDRCxRQUFwQyxRQUFRLE1BQU8saUJBQVM7O21CQUFNOzs7OztRQUk5QixTQUNJLCtCQUNBLGtDQUNBO1FBRThCLFFBQWxDLFFBQVEsTUFBTyxlQUFPOzttQkFBTTs7Ozs7UUFJNUI7cUJBQ1UsSUFBSSxLQUFLLE1BQU0sT0FBTzs7O1lBQTVCO1lBQ0EsTUFBTSxLQUFLLElBQUk7O1FBQ25CLE1BQU0sS0FBSztRQUN1QixRQUFsQyxRQUFRLE1BQU8sZUFBTzs7bUJBQU07Ozs7O1FBSTVCO3FCQUNVLElBQUksS0FBSyxNQUFNLE9BQU87OztZQUE1QjtZQUNBLE1BQU0sS0FBSyxJQUFJOztRQUNuQixNQUFNLEtBQUs7UUFDdUIsUUFBbEMsUUFBUSxNQUFPLGVBQU87O21CQUFNOzs7OztRQUk1QixnQkFBTTs7bUJBQUssTUFBTSxPQUFPOztRQUVzQixRQUE5QyxPQUFPLFdBQVcscUNBQThCLElBQUksZ0RBQTZCLElBQUk7UUFDdkMsUUFBOUMsT0FBTyxXQUFXLDhCQUE4QixJQUFJLHlDQUFzQixJQUFJO1FBQ2hDLFFBQTlDLE9BQU8sV0FBVyxnQ0FBOEIsSUFBSSwyQ0FBd0IsSUFBSTtRQUNsQyxRQUE5QyxPQUFPLFdBQVcscUJBQThCLElBQUk7UUFDTixRQUE5QyxPQUFPLFdBQVcsbUJBQThCO1FBQ0YsUUFBOUMsT0FBTyxXQUFXLGlCQUE4QjtRQUVoRCxRQUFRLE9BQU87UUFDK0IsUUFBOUMsRUFBRSxTQUFTLG9DQUFxQyxJQUFJLDBEQUE0QixJQUFJLDRDQUF3QixJQUFJLEVBQUU7UUFDcEUsUUFBOUMsRUFBRSxTQUFTLGtCQUFzQyxJQUFJLEVBQUUifQ==
