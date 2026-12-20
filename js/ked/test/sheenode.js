var toExport = {}
var fitted, hin, node, s, sheeditor, sheenode, xin, yin

import layout from "../edit/tool/layout.js"
import nodeinfo from "../edit/tool/nodeinfo.js"

import harness from "../util/harness.js"

sheenode = ked.funcol.sheeditor.sheenode
xin = sheenode.xwrInput.inputs
yin = sheenode.yhbInput.inputs

function alabel ()
{
    return sheenode.items.slice(0,sheenode.argCount).map(function (r)
    {
        return r.items[0].text
    })
}

function atext ()
{
    return sheenode.items.slice(0,sheenode.argCount).map(function (r)
    {
        return r.inputs[0].current()
    })
}

function shown (node)
{
    sheenode.onNode(node)
    return node
}

function plain ()
{
    return shown({pattern:'hi',x:1,y:2,w:3,h:1})
}
toExport["sheenode"] = async function ()
{
    await section("inputs", async function ()
    {
        shown({text:['x'],syntax:'hi',x:1,y:2,w:3,h:1,r:4,b:5,fg:'#fff',bg:'#000'})
        compare(sheenode.argCount,1)
        compare(sheenode.items.length,3)
        compare(sheenode.focusRing.length,7)
        compare(alabel(),['syntax'])
        compare(atext(),['hi'])
    })
    await section("the arguments of the type decide labels and editors", async function ()
    {
        shown({slider:'hue',max:200,value:5})
        compare(sheenode.argCount,3)
        compare(alabel(),['gradient','max','value'])
        compare(atext(),['hue','200','5'])
        compare(sheenode.focusRing.length,9)
        compare(sheenode.items.length,5)
        shown({input:'abc',max:7})
        compare(alabel(),['text','max'])
        compare(atext(),['abc','7'])
        shown({radio:['a',{label:'b',color:'#f00'}],value:1})
        compare(alabel(),['items','value'])
        compare(atext(),['a b','1'])
        shown({erase:['bg','fg']})
        compare(atext(),['bg fg'])
        shown({bg:'#f00'})
        compare(alabel(),['color'])
        compare(atext(),['#f00'])
        shown({x:1,y:2})
        compare(sheenode.argCount,0)
        compare(sheenode.items.length,2)
        compare(sheenode.focusRing.length,6)
    })
    await section("the node editor makes room for the arguments", async function ()
    {
        shown({x:1})
        compare(sheenode.height,5)
        shown({pattern:'a'})
        compare(sheenode.height,7)
        shown({spinner:'comet',fps:10})
        compare(sheenode.height,9)
        shown({slider:'hue'})
        compare(sheenode.height,11)
        sheenode.layout(0,0,40,sheenode.height)
        compare(xin[0].cells.y,7)
        compare(yin[0].cells.y,9)
    })
    await section("unchanged values keep their inputs", async function ()
    {
        shown({text:'hi',x:1,y:2,w:3,h:1})
        s = xin[0].state.s
        shown({text:'ho',x:1,y:5,w:3,h:1})
        compare((xin[0].state.s === s),true)
        compare(yin[0].current(),'5')
    })
    await section("changing args", async function ()
    {
        node = shown({slider:'hue',max:100,value:5})
        sheenode.onArgAction(1,'change','')
        compare((node.max != null),false)
        sheenode.onArgAction(0,'change','sat')
        compare(node.slider,'sat')
        sheenode.onArgAction(0,'change','nonsense')
        compare(node.slider,'sat')
        node = shown({erase:'bg'})
        sheenode.onArgAction(0,'change','bg fg')
        compare(node.erase,['bg','fg'])
        sheenode.onArgAction(0,'change','fg')
        compare(node.erase,'fg')
        sheenode.onArgAction(0,'change','bg nonsense')
        compare(node.erase,'fg')
        node = shown({radio:['a',{label:'b',color:'#f00'}]})
        sheenode.onArgAction(0,'change','b c')
        compare(node.radio,[{label:'b',color:'#f00'},'c'])
        node = shown({spinner:'comet'})
        sheenode.onArgAction(0,'change','nonsense')
        compare(node.spinner,'comet')
        node = shown({text:['x'],syntax:'md'})
        sheenode.onArgAction(0,'submit','kode')
        compare(node.syntax,'md')
        sheenode.onArgAction(0,'change','')
        compare(node.syntax,'')
    })
    await section("the sheeditor lays out again when the node height changes", async function ()
    {
        sheeditor = ked.funcol.sheeditor
        sheeditor.show()
        sheeditor.layout(0,0,40,30)
        node = {slider:'hue'}
        sheeditor.onTreeNode(node)
        compare(sheenode.cells.rows,11)
        compare(sheenode.cells.y,19)
        node = {x:1}
        sheeditor.onTreeNode(node)
        compare(sheenode.cells.rows,5)
        compare(sheenode.cells.y,25)
        sheeditor.hide()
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZW5vZGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvc2hlZW5vZGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQXFCLGFBQVQ7T0FBZ0IsZUFBaEI7O09BQ1MsY0FBZDs7QUFFUCxXQUFXLElBQUksT0FBTyxVQUFVO0FBRWhDLE1BQU0sU0FBUyxTQUFTO0FBQ3hCLE1BQU0sU0FBUyxTQUFTOztTQUN4Qjs7V0FBWSxTQUFTLE1BQU0sTUFBTSxFQUFFLFNBQVMsVUFBVSxjQUFLOztlQUFNLEVBQUUsTUFBTSxHQUFHOzs7O1NBQzVFOztXQUFZLFNBQVMsTUFBTSxNQUFNLEVBQUUsU0FBUyxVQUFVLGNBQUs7O2VBQU0sRUFBRSxPQUFPLEdBQUc7Ozs7U0FFN0UsT0FBUTs7SUFBUSxTQUFTLE9BQU87V0FBTzs7O1NBQ3ZDOztXQUFXLE9BQVEsUUFBUSxLQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUU7Ozs7OztRQU10QyxPQUFRLE1BQU0sS0FBSyxPQUFPLEtBQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRyxPQUFPLEdBQUc7UUFFbEQsUUFBbEIsU0FBUyxTQUFXO1FBQ0UsUUFBdEIsU0FBUyxNQUFNLE9BQVM7UUFDRSxRQUExQixTQUFTLFVBQVUsT0FBUztRQUNuQixRQUFULFVBQVk7UUFDSCxRQUFULFNBQVk7Ozs7UUFJWixPQUFRLE9BQU8sTUFBTSxJQUFJLElBQUksTUFBTTtRQUNqQixRQUFsQixTQUFTLFNBQVc7UUFDWCxRQUFULFVBQVksV0FBVyxNQUFNO1FBQ3BCLFFBQVQsU0FBWSxNQUFNLE1BQU07UUFDRSxRQUExQixTQUFTLFVBQVUsT0FBUztRQUNOLFFBQXRCLFNBQVMsTUFBTSxPQUFTO1FBRXhCLE9BQVEsTUFBTSxNQUFNLElBQUk7UUFDZixRQUFULFVBQVksT0FBTztRQUNWLFFBQVQsU0FBWSxNQUFNO1FBRWxCLE9BQVEsT0FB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
