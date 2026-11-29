var toExport = {}
var e, fitted, h, hin, ked_sess, node, noPattern, noR, noText, noTextInNode, sn, _115_70_, _116_70_, _117_70_, _118_70_, _158_14_, _167_18_, _193_31_, _194_33_, _45_30_, _54_36_, _69_36_, _94_24_

import kxk from "../../kxk.js"
let post = kxk.post

import layout from "../edit/tool/layout.js"

import editor from "../edit/editor.js"

import harness from "../util/harness.js"

import sheenode from "../view/colmns/sheenode.js"

ked_sess = harness.session
toExport["sheenode"] = async function ()
{
    await section("inputs", async function ()
    {
        ked_sess()
        h = new harness({cols:40,rows:20})
        e = new editor(h.screen,'sheenode_test_editor',[])
        sn = new sheenode(h.screen,e)
        sn.layout(0,0,40,9)
        node = {text:'hi',x:1,y:2,w:3,h:1,r:4,b:5,fg:'#fff',bg:'#000'}
        sn.onNode(node)
        compare(sn.items.length,3)
        compare(sn.focusRing.length,8)
        compare(sn.typeArg.inputs[0].current(),'text')
        compare(sn.typeArg.inputs[1].current(),'hi')
    })
    await section("changing type and arg", async function ()
    {
        ked_sess()
        h = new harness({cols:40,rows:20})
        e = new editor(h.screen,'sheenode_test_typearg',[])
        sn = new sheenode(h.screen,e)
        sn.layout(0,0,40,9)
        node = {text:'hi',x:1,y:2,w:3,h:1}
        sn.onNode(node)
        sn.onTypeAction('change','pattern')
        compare(node.pattern,'hi')
        noText = !(node.text != null)
        compare(noText,true)
        sn.onArgAction('change','dots')
        compare(node.pattern,'dots')
        sn.onTypeAction('change','')
        noPattern = !(node.pattern != null)
        compare(noPattern,true)
        sn.onTypeAction('change','nonsense')
        compare(layout.typeOf(node),null)
        node = {text:'hi',x:1,y:2,w:3,h:1}
        sn.onNode(node)
        sn.typeArg.inputs[0].grabFocus()
        sn.typeArg.inputs[0].selectAll()
        h.type(sn.typeArg.inputs[0],'pattern')
        compare(node.pattern,'hi')
        noTextInNode = !(node.text != null)
        compare(noTextInNode,true)
        sn.typeArg.inputs[1].grabFocus()
        sn.typeArg.inputs[1].selectAll()
        h.type(sn.typeArg.inputs[1],'dots')
        compare(node.pattern,'dots')
    })
    await section("percent values are stored as strings", async function ()
    {
        ked_sess()
        h = new harness({cols:40,rows:20})
        e = new editor(h.screen,'sheenode_test_percent',[])
        sn = new sheenode(h.screen,e)
        sn.layout(0,0,40,9)
        node = {text:'hi',x:1,y:2,w:3,h:1}
        sn.onNode(node)
        sn.xwrInput.inputs[1].changeValue('50%')
        compare(node.w,'50%')
        noR = !(node.r != null)
        compare(noR,true)
        sn.xwrInput.inputs[0].changeValue('200')
        compare(node.x,200)
    })
    await section("size edits end fit mode", async function ()
    {
        ked_sess()
        h = new harness({cols:40,rows:20})
        e = new editor(h.screen,'sheenode_test_fit',[])
        sn = new sheenode(h.screen,e)
        sn.layout(0,0,40,9)
        fitted = function ()
        {
            sn.onNode({text:'hi',fit:true,x:1,y:2,w:3,h:1})
            return sn.node
        }
        fitted()
        sn.xwrInput.inputs[0].changeValue('5')
        compare(sn.node.fit,true)
        fitted()
        sn.yhbInput.inputs[0].changeValue('5')
        compare(sn.node.fit,true)
        fitted()
        sn.xwrInput.inputs[1].changeValue('5')
        compare((sn.node.fit != null),false)
        fitted()
        sn.xwrInput.inputs[2].changeValue('5')
        compare((sn.node.fit != null),false)
        fitted()
        sn.yhbInput.inputs[1].changeValue('5')
        compare((sn.node.fit != null),false)
        fitted()
        sn.yhbInput.inputs[2].changeValue('5')
        compare((sn.node.fit != null),false)
    })
    await section("typing into a percent input updates the node", async function ()
    {
        ked_sess()
        h = new harness({cols:40,rows:20})
        e = new editor(h.screen,'sheenode_test_percent_typing',[])
        sn = new sheenode(h.screen,e)
        sn.layout(0,0,40,9)
        node = {text:'hi',x:1,y:2,w:3,h:1}
        sn.onNode(node)
        sn.xwrInput.inputs[1].grabFocus()
        sn.xwrInput.inputs[1].selectAll()
        h.type(sn.xwrInput.inputs[1],'50%')
        compare(sn.xwrInput.inputs[1].current(),'50%')
        compare(node.w,'50%')
    })
    await section("the height field joins lines and scale", async function ()
    {
        ked_sess()
        h = new harness({cols:40,rows:20})
        e = new editor(h.screen,'sheenode_test_scale',[])
        sn = new sheenode(h.screen,e)
        sn.layout(0,0,40,7)
        hin = sn.yhbInput.inputs[1]
        node = {text:'hi',x:1,y:2,w:3,h:4,b:1}
        sn.onNode(node)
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
        sn.onNode({text:'hi',h:7,scale:3})
        compare(hin.current(),'2x3')
    })
    await section("typing keeps partial values", async function ()
    {
        hin.grabFocus()
        hin.selectAll()
        h.type(hin,'3x2')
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZW5vZGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvc2hlZW5vZGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQVUsVUFBQTtJQUFXOztPQUNBLGFBQVQ7O09BQ1MsYUFBZDs7T0FDYyxjQUFkOztPQUNjLGVBQVQ7O0FBRVosV0FBVyxRQUFROzs7OztRQU1YO1FBRUEsUUFBUSxTQUFRLEtBQUssR0FBRyxLQUFLO1FBQzdCLFFBQVEsT0FBTyxFQUFFLE9BQU87UUFDeEIsU0FBUyxTQUFTLEVBQUUsT0FBTztRQUMzQixHQUFHLE9BQU8sRUFBRSxFQUFFLEdBQUc7UUFFakIsUUFBUyxLQUFLLEtBQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRyxPQUFPLEdBQUc7UUFFeEQsR0FBRyxPQUFPO1FBRU0sUUFBaEIsR0FBRyxNQUFNLE9BQVM7UUFDRSxRQUFwQixHQUFHLFVBQVUsT0FBUztRQUNTLFFBQS9CLEdBQUcsUUFBUSxPQUFPLEdBQUcsVUFBWTtRQUNGLFFBQS9CLEdBQUcsUUFBUSxPQUFPLEdBQUcsVUFBWTs7OztRQUlqQztRQUVBLFFBQVEsU0FBUSxLQUFLLEdBQUcsS0FBSztRQUM3QixRQUFRLE9BQU8sRUFBRSxPQUFPO1FBQ3hCLFNBQVMsU0FBUyxFQUFFLE9BQU87UUFDM0IsR0FBRyxPQUFPLEVBQUUsRUFBRSxHQUFHO1FBRWpCLFFBQVMsS0FBSyxLQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUU7UUFFakMsR0FBRyxPQUFPO1FBRVYsR0FBRyxhQUFhLFNBQVM7UUFFWixRQUFiLEtBQUssUUFBVTtRQUNmLFdBQWEsS0FBSztRQUNYLFFBQVAsT0FBUztRQUVULEdBQUcsWUFBWSxTQUFTO1FBRVgsUUFBYixLQUFLLFFBQVU7UUFFZixHQUFHLGFBQWEsU0FBUztRQUV6QixjQUFnQixLQUFLO1FBQ1gsUUFBVixVQUFZO1FBRVosR0FBRyxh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
//# sourceURL=../../../kode/ked/test/sheenode.kode
