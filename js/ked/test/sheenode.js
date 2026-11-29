var toExport = {}
var fitted, h, hin, node, plain, setup, shown, sn, tin, typed, xin, yin, _102_14_, _111_18_, _135_31_, _136_33_, _43_17_, _49_20_, _58_17_, _70_14_, _87_59_, _88_59_, _89_59_, _90_59_

import kxk from "../../kxk.js"
let post = kxk.post

import layout from "../edit/tool/layout.js"

import editor from "../edit/editor.js"

import harness from "../util/harness.js"

import sheenode from "../view/colmns/sheenode.js"

h = sn = xin = yin = tin = null

setup = function ()
{
    var e

    harness.session()
    h = new harness({cols:40,rows:20})
    e = new editor(h.screen,'sheenode_test_editor',[])
    sn = new sheenode(h.screen,e)
    sn.layout(0,0,40,9)
    xin = sn.xwrInput.inputs
    yin = sn.yhbInput.inputs
    return tin = sn.typeArg.inputs
}

shown = function (node)
{
    sn.onNode(node)
    return node
}

plain = function ()
{
    return shown({text:'hi',x:1,y:2,w:3,h:1})
}

typed = function (input, text)
{
    input.grabFocus()
    input.selectAll()
    return h.type(input,text)
}
toExport["sheenode"] = async function ()
{
    await section("inputs", async function ()
    {
        setup()
        shown({text:'hi',x:1,y:2,w:3,h:1,r:4,b:5,fg:'#fff',bg:'#000'})
        compare(sn.items.length,3)
        compare(sn.focusRing.length,8)
        compare(tin[0].current(),'text')
        compare(tin[1].current(),'hi')
    })
    await section("changing type and arg", async function ()
    {
        setup()
        node = plain()
        sn.onTypeAction('change','pattern')
        compare(node.pattern,'hi')
        compare((node.text != null),false)
        sn.onArgAction('change','dots')
        compare(node.pattern,'dots')
        sn.onTypeAction('change','')
        compare((node.pattern != null),false)
        sn.onTypeAction('change','nonsense')
        compare(layout.typeOf(node),null)
        node = plain()
        typed(tin[0],'pattern')
        compare(node.pattern,'hi')
        compare((node.text != null),false)
        typed(tin[1],'dots')
        compare(node.pattern,'dots')
    })
    await section("percent values are stored as strings", async function ()
    {
        setup()
        node = plain()
        xin[1].changeValue('50%')
        compare(node.w,'50%')
        compare((node.r != null),false)
        xin[0].changeValue('200')
        compare(node.x,200)
        typed(xin[1],'60%')
        compare(xin[1].current(),'60%')
        compare(node.w,'60%')
    })
    await section("size edits end fit mode", async function ()
    {
        setup()
        fitted = function ()
        {
            return shown({text:'hi',fit:true,x:1,y:2,w:3,h:1})
        }
        node = fitted()
        xin[0].changeValue('5')
        compare(node.fit,true)
        node = fitted()
        yin[0].changeValue('5')
        compare(node.fit,true)
        node = fitted()
        xin[1].changeValue('5')
        compare((node.fit != null),false)
        node = fitted()
        xin[2].changeValue('5')
        compare((node.fit != null),false)
        node = fitted()
        yin[1].changeValue('5')
        compare((node.fit != null),false)
        node = fitted()
        yin[2].changeValue('5')
        compare((node.fit != null),false)
    })
    await section("the height field joins lines and scale", async function ()
    {
        setup()
        hin = yin[1]
        node = shown({text:'hi',x:1,y:2,w:3,h:4,b:1})
        compare(hin.current(),'4')
        hin.changeValue('3x2')
        compare(node.h,6)
        compare(node.scale,2)
        compare((node.b != null),false)
        compare(hin.current(),'3x2')
        hin.changeValue('x3')
        compare(node.h,3)
        compare(node.scale,3)
        hin.changeValue('12')
        compare(node.h,12)
        compare((node.scale != null),false)
        hin.changeValue('2x9')
        compare(hin.current(),'2x7')
        compare(node.h,14)
        shown({text:'hi',h:7,scale:3})
        compare(hin.current(),'2x3')
    })
    await section("typing keeps partial values", async function ()
    {
        typed(hin,'3x2')
        compare(hin.current(),'3x2')
        compare(sn.node.h,6)
        compare(sn.node.scale,2)
    })
    await section("parseHeight", async function ()
    {
        compare(layout.parseHeight('12'),{h:12,scale:1})
        compare(layout.parseHeight('3x2'),{h:6,scale:2})
        compare(layout.parseHeight('x3'),{h:3,scale:3})
        compare(layout.parseHeight('3x'),{h:3,scale:1})
        compare(layout.parseHeight('50%x2'),{h:'50%',scale:2})
        compare((layout.parseHeight('x') != null),false)
        compare((layout.parseHeight('abc') != null),false)
    })
    await section("heightText", async function ()
    {
        compare(layout.heightText({h:6,scale:2}),'3x2')
        compare(layout.heightText({h:5}),'5')
        compare(layout.heightText({h:'50%',scale:2}),'50%x2')
        compare(layout.heightText({b:2,scale:2}),'')
    })
}
toExport["sheenode"]._section_ = true
harness.endSession()
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZW5vZGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvc2hlZW5vZGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQVUsVUFBQTtJQUFXOztPQUNBLGFBQVQ7O09BQ1MsYUFBZDs7T0FDYyxjQUFkOztPQUNjLGVBQVQ7O0FBRVosSUFBSSxLQUFLLE1BQU0sTUFBTSxNQUFNOztBQUUzQjs7OztJQUVJLFFBQVE7SUFDUixRQUFTLFNBQVEsS0FBSyxHQUFHLEtBQUs7SUFDOUIsUUFBUyxPQUFPLEVBQUUsT0FBTztJQUN6QixTQUFTLFNBQVMsRUFBRSxPQUFPO0lBQzNCLEdBQUcsT0FBTyxFQUFFLEVBQUUsR0FBRztJQUNqQixNQUFNLEdBQUcsU0FBUztJQUNsQixNQUFNLEdBQUcsU0FBUztXQUNsQixNQUFNLEdBQUcsUUFBUTs7O0FBRXJCLGtCQUFTOztJQUFTLEdBQUcsT0FBTztXQUFPOzs7QUFDbkM7O1dBQVcsT0FBUSxLQUFLLEtBQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRTs7O0FBQzNDLGtCQUFTLE9BQU07O0lBQVMsTUFBTTtJQUFjLE1BQU07V0FBYyxFQUFFLEtBQUssTUFBTTs7Ozs7O1FBTXJFO1FBQ0EsT0FBUSxLQUFLLEtBQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRyxPQUFPLEdBQUc7UUFFdkMsUUFBaEIsR0FBRyxNQUFNLE9BQVM7UUFDRSxRQUFwQixHQUFHLFVBQVUsT0FBUztRQUNMLFFBQWpCLElBQUksR0FBRyxVQUFZO1FBQ0YsUUFBakIsSUFBSSxHQUFHLFVBQVk7Ozs7UUFJbkI7UUFDQSxPQUFPO1FBRVAsR0FBRyxhQUFhLFNBQVM7UUFDWixRQUFiLEtBQUssUUFBVTtRQUNKLFNBQVgsS0FBSyxjQUFRO1FBRWIsR0FBRyxZQUFZLFNBQVM7UUFDWCxRQUFiLEtBQUssUUFBVTtRQUVmLEdBQUcsYUFBYSxTQUFTO1FBQ1gsU0FBZCxLQUFLLGlCQUFXO1FBRWhCLEdBQUcsYUFBYSxTQUFTO1FBQ0wsUUFBcEIsT0FBTyxPQUFPLE1BQVE7UUFFdEIsT0FBTztRQUVQLE1BQU0sSUFBSSxHQUFHO1FBQ0EsUUFBYixLQUFLLFFBQVU7UUFDSixTQUFYLEtBQUssY0FBUTtRQUViLE1BQU0sSUFBSSxHQUFHO1FBQ0EsUUFBYixLQUFLLFFBQVU7Ozs7UUFJZjtRQUNBLE9BQU87UUFFUCxJQUFJLEdBQUcsWUFBWTtRQUNaLFFBQVAsS0FBSyxFQUFJO1FBQ0QsU0FBUixLQUFLLFdBQUs7UUFFVixJQUFJLEdBQUcsWUFBWTtRQUNaLFFBQVAsS0FBSyxFQUFJO1FBRVQsTUFBTSxJQUFJLEdBQUc7UUFDSSxRQUFqQixJQUFJLEdBQUcsVUFBWTtRQUNaLFFBQVAsS0FBSyxFQUFJOzs7O1FBSVQ7UUFDQTs7bUJBQVksT0FBUSxLQUFLLEtBQUssSUFBSSxLQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUU7O1FBRXJELE9BQU87UUFBVyxJQUFJLEdBQUcsWUFBWTtRQUFlLFFBQVQsS0FBSyxJQUFNO1FBQ3RELE9BQU87UUFBVyxJQUFJLEdBQUcsWUFBWTtRQUFlLFFBQVQsS0FBSyxJQUFNO1FBRXRELE9BQU87UUFBVyxJQUFJLEdBQUcsWUFBWTtRQUFnQixTQUFWLEtBQUssYUFBTztRQUN2RCxPQUFPO1FBQVcsSUFBSSxHQUFHLFlBQVk7UUFBZ0IsU0FBVixLQUFLLGFBQU87UUFDdkQsT0FBTztRQUFXLElBQUksR0FBRyxZQUFZO1FBQWdCLFNBQVYsS0FBSyxhQUFPO1FBQ3ZELE9BQU87UUFBVyxJQUFJLEdBQUcsWUFBWTtRQUFnQixTQUFWLEtBQUssYUFBTzs7OztRQUl2RDtRQUNBLE1BQU8sSUFBSTtRQUNYLE9BQU8sT0FBUSxLQUFLLEtBQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUU7UUFDN0IsUUFBZCxJQUFJLFVBQVk7UUFFaEIsSUFBSSxZQUFZO1FBQ1QsUUFBUCxLQUFLLEVBQUk7UUFDRSxRQUFYLEtBQUssTUFBUTtRQUNMLFNBQVIsS0FBSyxXQUFLO1FBQ0ksUUFBZCxJQUFJLFVBQVk7UUFFaEIsSUFBSSxZQUFZO1FBQ1QsUUFBUCxLQUFLLEVBQUk7UUFDRSxRQUFYLEtBQUssTUFBUTtRQUViLElBQUksWUFBWTtRQUNULFFBQVAsS0FBSyxFQUFJO1FBQ0csU0FBWixLQUFLLGVBQVM7UUFFZCxJQUFJLFlBQVk7UUFDRixRQUFkLElBQUksVUFBWTtRQUNULFFBQVAsS0FBSyxFQUFJO1FBRVQsT0FBUSxLQUFLLEtBQUssRUFBRSxFQUFFLE1BQU07UUFDZCxRQUFkLElBQUksVUFBWTs7OztRQUloQixNQUFNLElBQUk7UUFFSSxRQUFkLElBQUksVUFBWTtRQUNOLFFBQVYsR0FBRyxLQUFLLEVBQUk7UUFDRSxRQUFkLEdBQUcsS0FBSyxNQUFROzs7O1FBSVksUUFBNUIsT0FBTyxZQUFZLE9BQVksRUFBRSxHQUFHLE1BQU07UUFDZCxRQUE1QixPQUFPLFlBQVksUUFBWSxFQUFFLEVBQUUsTUFBTTtRQUNiLFFBQTVCLE9BQU8sWUFBWSxPQUFZLEVBQUUsRUFBRSxNQUFNO1FBQ2IsUUFBNUIsT0FBTyxZQUFZLE9BQVksRUFBRSxFQUFFLE1BQU07UUFDYixRQUE1QixPQUFPLFlBQVksVUFBWSxFQUFFLE1BQU0sTUFBTTtRQUNqQixTQUE1QixPQUFPLFlBQVksY0FBVztRQUNGLFNBQTVCLE9BQU8sWUFBWSxnQkFBVzs7OztRQUlPLFFBQXJDLE9BQU8sWUFBWSxFQUFFLEVBQUUsTUFBTSxJQUFVO1FBQ0YsUUFBckMsT0FBTyxZQUFZLEVBQUUsSUFBa0I7UUFDRixRQUFyQyxPQUFPLFlBQVksRUFBRSxNQUFNLE1BQU0sSUFBTTtRQUNGLFFBQXJDLE9BQU8sWUFBWSxFQUFFLEVBQUUsTUFBTSxJQUFVOzs7O0FBRS9DLFFBQVEifQ==
//# sourceURL=../../../kode/ked/test/sheenode.kode
