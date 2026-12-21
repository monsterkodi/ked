var toExport = {}
var bottom, fitted, hin, node, s, sheeditor, sheenode, xin, yin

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
        shown({label:'hi',x:1,y:2,w:3,h:1,r:4,b:5,fg:'#fff',bg:'#000'})
        compare(sheenode.argCount,1)
        compare(sheenode.items.length,3)
        compare(sheenode.focusRing.length,7)
        compare(alabel(),['text'])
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
        sheenode.onArgAction(1,'submit','kode')
        compare(node.syntax,'md')
        sheenode.onArgAction(1,'change','')
        compare(node.syntax,'')
    })
    await section("the sheeditor lays out again when the node height changes", async function ()
    {
        sheeditor = ked.funcol.sheeditor
        ked.key('alt+cmd+]')
        sheeditor.show()
        ked.draw()
        node = {slider:'hue'}
        sheeditor.onTreeNode(node)
        bottom = function ()
        {
            return sheeditor.cells.y + sheeditor.cells.rows
        }
        compare(sheenode.cells.rows,11)
        compare(sheenode.cells.y,bottom() - 11)
        node = {x:1}
        sheeditor.onTreeNode(node)
        compare(sheenode.cells.rows,5)
        compare(sheenode.cells.y,bottom() - 5)
        sheeditor.hide()
        ked.funcol.close()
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
    await section("cleanup", async function ()
    {
        ked.funcol.colorpicker.hide()
        ked.draw()
    })
}
toExport["sheenode"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZW5vZGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvc2hlZW5vZGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQXFCLGFBQVQ7T0FBZ0IsZUFBaEI7O09BQ1MsY0FBZDs7QUFFUCxXQUFXLElBQUksT0FBTyxVQUFVO0FBRWhDLE1BQU0sU0FBUyxTQUFTO0FBQ3hCLE1BQU0sU0FBUyxTQUFTOztTQUN4Qjs7V0FBWSxTQUFTLE1BQU0sTUFBTSxFQUFFLFNBQVMsVUFBVSxjQUFLOztlQUFNLEVBQUUsTUFBTSxHQUFHOzs7O1NBQzVFOztXQUFZLFNBQVMsTUFBTSxNQUFNLEVBQUUsU0FBUyxVQUFVLGNBQUs7O2VBQU0sRUFBRSxPQUFPLEdBQUc7Ozs7U0FFN0UsT0FBUTs7SUFBUSxTQUFTLE9BQU87V0FBTzs7O1NBQ3ZDOztXQUFXLE9BQVEsUUFBUSxLQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUU7Ozs7OztRQU10QyxPQUFRLE1BQU0sS0FBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHLE9BQU8sR0FBRztRQUV0QyxRQUFsQixTQUFTLFNBQVc7UUFDRSxRQUF0QixTQUFTLE1BQU0sT0FBUztRQUNFLFFBQTFCLFNBQVMsVUFBVSxPQUFTO1FBQ25CLFFBQVQsVUFBWTtRQUNILFFBQVQsU0FBWTs7OztRQUlaLE9BQVEsT0FBTyxNQUFNLElBQUksSUFBSSxNQUFNO1FBQ2pCLFFBQWxCLFNBQVMsU0FBVztRQUNYLFFBQVQsVUFBWSxXQUFXLE1BQU07UUFDcEIsUUFBVCxTQUFZLE1BQU0sTUFBTTtRQUNFLFFBQTFCLFNBQVMsVUFBVSxPQUFTO1FBQ04sUUFBdEIsU0FBUyxNQUFNLE9BQVM7UUFFeEIsT0FBUSxNQUFNLE1BQU0sSUFBSTtRQUNmLFFBQVQsVUFBWSxPQUFPO1FBQ1YsUUFBVCxTQUFZLE1BQU07UUFFbEIsT0FBUSxPQUFPLEtBQUssTUFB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
