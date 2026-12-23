var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isArr: function (o) {return Array.isArray(o)}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }}

var colored, gray, h, inRange, lf, lines, original, own, s, saturate, _146_87_, _147_80_, _148_82_, _154_113_, _154_86_

import kxk from "../../kxk.js"
let post = kxk.post

import kulur from "../../kolor/kulur.js"

import theme from "../theme/theme.js"
import color from "../theme/color.js"

import syntax from "../util/syntax.js"


function missing (lines, ext, filter)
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
    await section("other config changes don't recolor", async function ()
    {
        saturate = color.saturate
        colored = 0
        color.saturate = function (...args)
        {
            colored += 1
            return saturate.apply(color,args)
        }
        post.emit('config.loaded',{theme:{vibrant:1},zen:{enable:false}})
        post.emit('config.loaded',{theme:{vibrant:1,lightness:1}})
        compare(colored,0)
        post.emit('config.loaded',{theme:{vibrant:0.5}})
        compare(colored > 0,true)
        color.saturate = saturate
        post.emit('theme.vibrant',1,1)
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
        compare(syntax.themeColor('text unicode arrow bold'),((_146_87_=own('text unicode arrow bold')) != null ? _146_87_ : own('text unicode bold')))
        compare(syntax.themeColor('text unicode box'),((_147_80_=own('text unicode box')) != null ? _147_80_ : own('text unicode')))
        compare(syntax.themeColor('text unicode greek'),((_148_82_=own('text unicode greek')) != null ? _148_82_ : own('text unicode')))
        compare(syntax.themeColor('text unicode bold'),own('text unicode bold'))
        compare(syntax.themeColor('text unicode h9'),undefined)
        compare(syntax.themeColor('no such class'),undefined)
        s = new syntax('test')
        compare(s.getColor('text unicode math code'),((_154_86_=own('text unicode math code')) != null ? _154_86_ : ((_154_113_=own('text unicode code')) != null ? _154_113_ : [255,0,0])))
        compare(s.getColor('no such class'),[255,0,0])
    })
}
toExport["theme"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvdGhlbWUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVE7O09BQ0EsWUFBUjs7T0FDUSxZQUFYO09BQWlCLFlBQWpCOztPQUNXLGFBQVg7OztTQUVQLFNBQVUsT0FBTSxLQUFJOzs7O0lBQ2hCO3dCQUNZLE1BQU0sUUFBUSxNQUFPOzs7UUFBN0I7NkJBQ2E7OztZQUFUO2dCQUNHLE9BQU8sTUFBTSxVQUFjLE9BQU8sV0FBVyxNQUFNOzs2QkFDekIsTUFBTSxLQUFZOztvQkFBM0MsTUFBTSxLQUFLLE1BQU07Ozs7O1dBQzdCOzs7Ozs7UUFNSSxLQUFLLEtBQUssZ0JBQWdCLEVBQUU7UUFDNUIsaUJBQVE7O29CQUFNLEVBQUUsT0FBTSxFQUFFLE1BQUYsRUFBRSxPQUFNLEVBQUU7O1FBQ0gsUUFBN0IsS0FBSyxNQUFNLFFBQVEsTUFBTSxJQUFNO1FBQ0QsUUFBOUIsS0FBSyxNQUFNLE1BQU0sT0FBTyxNQUFRO1FBQ1IsUUFBeEIsS0FBSyxNQUFNLE9BQU8sTUFBUTtRQUMxQixLQUFLLEtBQUssZ0JBQWdCLElBQUk7UUFDRCxRQUE3QixLQUFLLE1BQU0sUUFBUSxNQUFNLElBQU07Ozs7UUFJL0Isb0JBQVc7Ozs7aUJBQ0gsS0FBTzs7Z0JBQUwsSUFBSztvQkFDQyxVQUFMOzt5QkFDcUIsRUFBRSxnQkFBTzs7bUNBQU0sS0FBSyxLQUFNLEtBQUssT0FBUSxNQUFLLEtBQUssTUFBTTs7OytCQUFwRTs7O3lCQUNFLFVBQUw7O3lCQUNnQixRQUFROzsrQkFBckI7Ozs7bUJBQ2Y7O29CQUVPLEVBQUUsSUFBSSxFQUFFLEVBQUU7OztZQUFqQjtZQUNBLEtBQUssS0FBSyxnQkFBZ0IsRUFBRTtZQUNiLFFBQWYsUUFBUSxPQUFTO1lBQ2pCLEtBQUssS0FBSyxnQkFBZ0IsSUFBSTtZQUNmLFFBQWYsUUFBUSxPQUFTOztRQUVyQixLQUFLLEtBQUssZ0JBQWdCLEVBQUU7UUFDNUIscUJBQWlCLE1BQU0sUUFBUSxNQUFNO1FBRXJDLEtBQUssS0FBSyxnQkFBZ0IsRUFBRTtRQUNMLFFBQXZCLE1BQU0sUUFBUSxNQUFNLEdBQUssTUFBTSxTQUFTLFNBQVMsRUFBRTtRQUNuRCxLQUFLLEtBQUssZ0JBQWdCLEVBQUU7UUFDTCxRQUF2QixNQUFNLFFBQVEsTUFBTSxHQUFLLE1BQU0sU0FBUyxTQUFTLEVBQUU7UUFDbkQsS0FBSyxLQUFLLGdCQUFnQixFQUFFO1FBQ0wsUUFBdkIsTUFBTSxRQUFRLE1BQU0sR0FBSyxNQUFNLFNBQVMsU0FBUyxFQUFFO1FBQ25ELEtBQUssS0FBSyxnQkFBZ0IsRUFBRTtRQUNMLFFBQXZCLE1BQU0sUUFBUSxNQUFNLEdBQUssTUFBTSxTQUFTLFNBQVMsRUFBRTtRQUNuRCxLQUFLLEtBQUssZ0JBQWdCLEVBQUU7UUFDTCxRQUF2QixNQUFNLFFBQVEsTUFBTSxHQUFLOzs7O1FBSXpCLHFCQUFpQixNQUFNLFFBQVEsTUFBTTtRQUNyQyxpQkFBUTs7b0JBQU0sRUFBRSxPQUFNLEVBQUUsTUFBRixFQUFFLE9BQU0sRUFBRTs7UUFFaEMsS0FBSyxLQUFLLGlCQUFnQixPQUFPLFFBQVE7UUFDWixRQUE3QixLQUFLLE1BQU0sUUFBUSxNQUFNLElBQU07UUFDL0IsS0FBSyxLQUFLLGlCQUFnQixPQUFPLFFBQVE7UUFDbEIsUUFBdkIsTUFBTSxRQUFRLE1BQU0sR0FBSztRQUV6QixLQUFLLEtBQUssaUJBQWdCLE9BQU8sUUFBUSxFQUFFLFVBQVU7UUFDOUIsUUFBdkIsTUFBTSxRQUFRLE1BQU0sR0FBSyxNQUFNLFNBQVMsU0FBUyxFQUFFO1FBQ25ELEtBQUssS0FBSyxpQkFBZ0IsT0FBTyxRQUFRO1FBQ2xCLFFBQXZCLE1BQU0sUUFBUSxNQUFNLEdBQUs7UUFFekIsS0FBSyxLQUFLO1FBQ21CLFFBQTdCLEtBQUssTUFBTSxRQUFRLE1BQU0sSUFBTTtRQUNZLFNBQTFDLE1BQU0sUUFBUSxNQUFNLEdBQUcsT0FBTSxTQUFTLElBQU07UUFDN0MsS0FBSyxLQUFLLGdCQUFnQixFQUFFO1FBQ0wsUUFBdkIsTUFBTSxRQUFRLE1BQU0sR0FBSzs7OztRQUl6QixXQUFXLE1BQU07UUFDakIsVUFBVztRQUNYLE1BQU0sd0JBQVc7O1lBQ2IsV0FBVzttQkFDWCxTQUFTLE1BQU0sTUFBTTs7UUFFekIsS0FBSyxLQUFLLGlCQUFnQixPQUFPLFFBQVEsR0FBRyxLQUFLLE9BQU87UUFDeEQsS0FBSyxLQUFLLGlCQUFnQixPQUFPLFFBQVEsRUFBRSxVQUFVO1FBQzdDLFFBQVIsUUFBVTtRQUNWLEtBQUssS0FBSyxpQkFBZ0IsT0FBTyxRQUFRO1FBQzdCLFFBQVosVUFBVSxFQUFJO1FBRWQsTUFBTSxXQUFXO1FBQ2pCLEtBQUssS0FBSyxnQkFBZ0IsRUFBRTs7OztRQUk1QixTQUNJLHlDQUNBLHdEQUNBLFFBQ0EsbUJBQ0E7UUFFOEMsUUFBbEQsUUFBUSxNQUFPLGVBQU87O21CQUFNLEVBQUUsV0FBVzs7Ozs7UUFJekM7cUJBQ1UsSUFBSSxLQUFLLE1BQU0sT0FBTzs7O1lBQTVCO1lBQ0EsTUFBTSxLQUFLLElBQUk7O1FBQ2UsUUFBbEMsUUFBUSxNQUFPLGVBQU87O21CQUFNOzs7OztRQUk1QixTQUFTLGFBQWEsUUFBUSxPQUFPO1FBQ0QsUUFBcEMsUUFBUSxNQUFPLGlCQUFTOzttQkFBTTs7Ozs7UUFJOUIsU0FDSSwrQkFDQSxrQ0FDQTtRQUU4QixRQUFsQyxRQUFRLE1BQU8sZUFBTzs7bUJBQU07Ozs7O1FBSTVCO3FCQUNVLElBQUksS0FBSyxNQUFNLE9BQU87OztZQUE1QjtZQUNBLE1BQU0sS0FBSyxJQUFJOztRQUNuQixNQUFNLEtBQUs7UUFDdUIsUUFBbEMsUUFBUSxNQUFPLGVBQU87O21CQUFNOzs7OztRQUk1QjtxQkFDVSxJQUFJLEtBQUssTUFBTSxPQUFPOzs7WUFBNUI7WUFDQSxNQUFNLEtBQUssSUFBSTs7UUFDbkIsTUFBTSxLQUFLO1FBQ3VCLFFBQWxDLFFBQVEsTUFBTyxlQUFPOzttQkFBTTs7Ozs7UUFJNUIsZ0JBQU07O21CQUFLLE1BQU0sT0FBTzs7UUFFc0IsUUFBOUMsT0FBTyxXQUFXLHNDQUE4QixJQUFJLGlEQUE2QixJQUFJO1FBQ3ZDLFFBQTlDLE9BQU8sV0FBVywrQkFBOEIsSUFBSSwwQ0FBc0IsSUFBSTtRQUNoQyxRQUE5QyxPQUFPLFdBQVcsaUNBQThCLElBQUksNENBQXdCLElBQUk7UUFDbEMsUUFBOUMsT0FBTyxXQUFXLHFCQUE4QixJQUFJO1FBQ04sUUFBOUMsT0FBTyxXQUFXLG1CQUE4QjtRQUNGLFFBQTlDLE9BQU8sV0FBVyxpQkFBOEI7UUFFaEQsUUFBUSxPQUFPO1FBQytCLFFBQTlDLEVBQUUsU0FBUyxxQ0FBcUMsSUFBSSw0REFBNEIsSUFBSSw2Q0FBd0IsSUFBSSxFQUFFO1FBQ3BFLFFBQTlDLEVBQUUsU0FBUyxrQkFBc0MsSUFBSSxFQUFFIn0=
