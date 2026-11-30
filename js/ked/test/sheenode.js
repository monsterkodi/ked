var toExport = {}
var fitted, hin, ked, node, plain, sheenode, shown, tin, xin, yin, _121_31_, _122_33_, _32_17_, _38_20_, _47_17_, _58_14_, _74_59_, _75_59_, _76_59_, _77_59_, _88_14_, _97_18_

import layout from "../edit/tool/layout.js"

import harness from "../util/harness.js"

ked = await harness.ked()
sheenode = ked.funcol.sheeditor.sheenode
xin = sheenode.xwrInput.inputs
yin = sheenode.yhbInput.inputs
tin = sheenode.typeArg.inputs

shown = function (node)
{
    sheenode.onNode(node)
    return node
}

plain = function ()
{
    return shown({text:'hi',x:1,y:2,w:3,h:1})
}
toExport["sheenode"] = async function ()
{
    await section("inputs", async function ()
    {
        shown({text:'hi',x:1,y:2,w:3,h:1,r:4,b:5,fg:'#fff',bg:'#000'})
        compare(sheenode.items.length,3)
        compare(sheenode.focusRing.length,8)
        compare(tin[0].current(),'text')
        compare(tin[1].current(),'hi')
    })
    await section("changing type and arg", async function ()
    {
        node = plain()
        sheenode.onTypeAction('change','pattern')
        compare(node.pattern,'hi')
        compare((node.text != null),false)
        sheenode.onArgAction('change','dots')
        compare(node.pattern,'dots')
        sheenode.onTypeAction('change','')
        compare((node.pattern != null),false)
        sheenode.onTypeAction('change','nonsense')
        compare(layout.typeOf(node),null)
        node = plain()
        ked.type('pattern',tin[0])
        compare(node.pattern,'hi')
        compare((node.text != null),false)
        ked.type('dots',tin[1])
        compare(node.pattern,'dots')
    })
    await section("percent values are stored as strings", async function ()
    {
        node = plain()
        xin[1].changeValue('50%')
        compare(node.w,'50%')
        compare((node.r != null),false)
        xin[0].changeValue('200')
        compare(node.x,200)
        ked.type('60%',xin[1])
        compare(xin[1].current(),'60%')
        compare(node.w,'60%')
    })
    await section("size edits end fit mode", async function ()
    {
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
        ked.type('3x2',hin)
        compare(hin.current(),'3x2')
        compare(sheenode.node.h,6)
        compare(sheenode.node.scale,2)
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
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZW5vZGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvc2hlZW5vZGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQXFCLGFBQVQ7O09BQ1MsY0FBZDs7QUFFUCxZQUFRLFFBQVE7QUFFaEIsV0FBVyxJQUFJLE9BQU8sVUFBVTtBQUVoQyxNQUFNLFNBQVMsU0FBUztBQUN4QixNQUFNLFNBQVMsU0FBUztBQUN4QixNQUFNLFNBQVMsUUFBUTs7QUFFdkIsa0JBQVE7O0lBQVEsU0FBUyxPQUFPO1dBQU87OztBQUN2Qzs7V0FBVyxPQUFRLEtBQUssS0FBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFOzs7Ozs7UUFNbkMsT0FBUSxLQUFLLEtBQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRyxPQUFPLEdBQUc7UUFFakMsUUFBdEIsU0FBUyxNQUFNLE9BQVM7UUFDRSxRQUExQixTQUFTLFVBQVUsT0FBUztRQUNYLFFBQWpCLElBQUksR0FBRyxVQUFZO1FBQ0YsUUFBakIsSUFBSSxHQUFHLFVBQVk7Ozs7UUFJbkIsT0FBTztRQUVQLFNBQVMsYUFBYSxTQUFTO1FBQ2xCLFFBQWIsS0FBSyxRQUFVO1FBQ0osU0FBWCxLQUFLLGNBQVE7UUFFYixTQUFTLFlBQVksU0FBUztRQUNqQixRQUFiLEtBQUssUUFBVTtRQUVmLFNBQVMsYUFBYSxTQUFTO1FBQ2pCLFNBQWQsS0FBSyxpQkFBVztRQUVoQixTQUFTLGFBQWEsU0FBUztRQUNYLFFBQXBCLE9BQU8sT0FBTyxNQUFRO1FBRXRCLE9BQU87UUFFUCxJQUFJLEtBQUssVUFBVSxJQUFJO1FBQ1YsUUFBYixLQUFLLFFBQVU7UUFDSixTQUFYLEtBQUssY0FBUTtRQUViLElBQUksS0FBSyxPQUFPLElBQUk7UUFDUCxRQUFiLEtBQUssUUFBVTs7OztRQUlmLE9BQU87UUFFUCxJQUFJLEdBQUcsWUFBWTtRQUNaLFFBQVAsS0FBSyxFQUFJO1FBQ0QsU0FBUixLQUFLLFdBQUs7UUFFVixJQUFJLEdBQUcsWUFBWTtRQUNaLFFBQVAsS0FBSyxFQUFJO1FBRVQsSUFBSSxLQUFLLE1BQU0sSUFBSTtRQUNGLFFBQWpCLElBQUksR0FBRyxVQUFZO1FBQ1osUUFBUCxLQUFLLEVBQUk7Ozs7UUFJVDs7bUJBQVksT0FBUSxLQUFLLEtBQUssSUFBSSxLQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUU7O1FBRXJELE9BQU87UUFBVyxJQUFJLEdBQUcsWUFBWTtRQUFlLFFBQVQsS0FBSyxJQUFNO1FBQ3RELE9BQU87UUFBVyxJQUFJLEdBQUcsWUFBWTtRQUFlLFFBQVQsS0FBSyxJQUFNO1FBRXRELE9BQU87UUFBVyxJQUFJLEdBQUcsWUFBWTtRQUFnQixTQUFWLEtBQUssYUFBTztRQUN2RCxPQUFPO1FBQVcsSUFBSSxHQUFHLFlBQVk7UUFBZ0IsU0FBVixLQUFLLGFBQU87UUFDdkQsT0FBTztRQUFXLElBQUksR0FBRyxZQUFZO1FBQWdCLFNBQVYsS0FBSyxhQUFPO1FBQ3ZELE9BQU87UUFBVyxJQUFJLEdBQUcsWUFBWTtRQUFnQixTQUFWLEtBQUssYUFBTzs7OztRQUl2RCxNQUFPLElBQUk7UUFDWCxPQUFPLE9BQVEsS0FBSyxLQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFO1FBQzdCLFFBQWQsSUFBSSxVQUFZO1FBRWhCLElBQUksWUFBWTtRQUNULFFBQVAsS0FBSyxFQUFJO1FBQ0UsUUFBWCxLQUFLLE1BQVE7UUFDTCxTQUFSLEtBQUssV0FBSztRQUNJLFFBQWQsSUFBSSxVQUFZO1FBRWhCLElBQUksWUFBWTtRQUNULFFBQVAsS0FBSyxFQUFJO1FBQ0UsUUFBWCxLQUFLLE1BQVE7UUFFYixJQUFJLFlBQVk7UUFDVCxRQUFQLEtBQUssRUFBSTtRQUNHLFNBQVosS0FBSyxlQUFTO1FBRWQsSUFBSSxZQUFZO1FBQ0YsUUFBZCxJQUFJLFVBQVk7UUFDVCxRQUFQLEtBQUssRUFBSTtRQUVULE9BQVEsS0FBSyxLQUFLLEVBQUUsRUFBRSxNQUFNO1FBQ2QsUUFBZCxJQUFJLFVBQVk7Ozs7UUFJaEIsSUFBSSxLQUFLLE1BQU07UUFFRCxRQUFkLElBQUksVUFBWTtRQUNBLFFBQWhCLFNBQVMsS0FBSyxFQUFJO1FBQ0UsUUFBcEIsU0FBUyxLQUFLLE1BQVE7Ozs7UUFJTSxRQUE1QixPQUFPLFlBQVksT0FBWSxFQUFFLEdBQUcsTUFBTTtRQUNkLFFBQTVCLE9BQU8sWUFBWSxRQUFZLEVBQUUsRUFBRSxNQUFNO1FBQ2IsUUFBNUIsT0FBTyxZQUFZLE9BQVksRUFBRSxFQUFFLE1BQU07UUFDYixRQUE1QixPQUFPLFlBQVksT0FBWSxFQUFFLEVBQUUsTUFBTTtRQUNiLFFBQTVCLE9BQU8sWUFBWSxVQUFZLEVBQUUsTUFBTSxNQUFNO1FBQ2pCLFNBQTVCLE9BQU8sWUFBWSxjQUFXO1FBQ0YsU0FBNUIsT0FBTyxZQUFZLGdCQUFXOzs7O1FBSU8sUUFBckMsT0FBTyxZQUFZLEVBQUUsRUFBRSxNQUFNLElBQVU7UUFDRixRQUFyQyxPQUFPLFlBQVksRUFBRSxJQUFrQjtRQUNGLFFBQXJDLE9BQU8sWUFBWSxFQUFFLE1BQU0sTUFBTSxJQUFNO1FBQ0YsUUFBckMsT0FBTyxZQUFZLEVBQUUsRUFBRSxNQUFNLElBQVUifQ==
//# sourceURL=../../../kode/ked/test/sheenode.kode
