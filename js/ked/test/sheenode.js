var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var fitted, hin, ked, node, plain, sheenode, shown, tin, typed, xin, yin, _101_18_, _125_31_, _126_33_, _36_17_, _42_20_, _51_17_, _62_14_, _78_59_, _79_59_, _80_59_, _81_59_, _92_14_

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

typed = function (input, text)
{
    var c

    input.grabFocus()
    input.selectAll()
    var list = _k_.list(text)
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        c = list[_a_]
        input.onKey(c,{key:c,type:'press',combo:c,char:c})
    }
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
        typed(tin[0],'pattern')
        compare(node.pattern,'hi')
        compare((node.text != null),false)
        typed(tin[1],'dots')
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
        typed(xin[1],'60%')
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
        typed(hin,'3x2')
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZW5vZGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvc2hlZW5vZGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBcUIsYUFBVDs7T0FDUyxjQUFkOztBQUVQLFlBQVEsUUFBUTtBQUVoQixXQUFXLElBQUksT0FBTyxVQUFVO0FBRWhDLE1BQU0sU0FBUyxTQUFTO0FBQ3hCLE1BQU0sU0FBUyxTQUFTO0FBQ3hCLE1BQU0sU0FBUyxRQUFROztBQUV2QixrQkFBUTs7SUFBUSxTQUFTLE9BQU87V0FBTzs7O0FBQ3ZDOztXQUFXLE9BQVEsS0FBSyxLQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUU7OztBQUMzQyxrQkFBUSxPQUFNOzs7O0lBQ1YsTUFBTTtJQUNOLE1BQU07d0JBQ0c7OztRQUFMO1FBQVksTUFBTSxNQUFNLEdBQUcsSUFBSSxFQUFFLEtBQUssUUFBUSxNQUFNLEVBQUUsS0FBSzs7Ozs7OztRQU0zRCxPQUFRLEtBQUssS0FBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHLE9BQU8sR0FBRztRQUVqQyxRQUF0QixTQUFTLE1BQU0sT0FBUztRQUNFLFFBQTFCLFNBQVMsVUFBVSxPQUFTO1FBQ1gsUUFBakIsSUFBSSxHQUFHLFVBQVk7UUFDRixRQUFqQixJQUFJLEdBQUcsVUFBWTs7OztRQUluQixPQUFPO1FBRVAsU0FBUyxhQUFhLFNBQVM7UUFDbEIsUUFBYixLQUFLLFFBQVU7UUFDSixTQUFYLEtBQUssY0FBUTtRQUViLFNBQVMsWUFBWSxTQUFTO1FBQ2pCLFFBQWIsS0FBSyxRQUFVO1FBRWYsU0FBUyxhQUFhLFNBQVM7UUFDakIsU0FBZCxLQUFLLGlCQUFXO1FBRWhCLFNBQVMsYUFBYSxTQUFTO1FBQ1gsUUFBcEIsT0FBTyxPQUFPLE1BQVE7UUFFdEIsT0FBTztRQUVQLE1BQU0sSUFBSSxHQUFHO1FBQ0EsUUFBYixLQUFLLFFBQVU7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
//# sourceURL=../../../kode/ked/test/sheenode.kode
