var toExport = {}
var ain, alabel, arows, atext, drop, drows, fitted, hin, node, plain, s, sheeditor, sheenode, shown, xin, yin

import layout from "../edit/tool/layout.js"
import nodeinfo from "../edit/tool/nodeinfo.js"

import harness from "../util/harness.js"

sheenode = ked.funcol.sheeditor.sheenode
xin = sheenode.xwrInput.inputs
yin = sheenode.yhbInput.inputs
arows = sheenode.argRows
ain = arows.map(function (r)
{
    return r.inputs[0]
})
drows = sheenode.dropRows
drop = drows.map(function (r)
{
    return r.inputs[0]
})

alabel = function ()
{
    return sheenode.items.slice(0,sheenode.argCount).map(function (r)
    {
        return r.items[0].text
    })
}

atext = function ()
{
    return sheenode.items.slice(0,sheenode.argCount).map(function (r)
    {
        return r.inputs[0].current()
    })
}

shown = function (node)
{
    sheenode.onNode(node)
    return node
}

plain = function ()
{
    return shown({pattern:'hi',x:1,y:2,w:3,h:1})
}
toExport["sheenode"] = async function ()
{
    await section("inputs", async function ()
    {
        shown({text:'hi',x:1,y:2,w:3,h:1,r:4,b:5,fg:'#fff',bg:'#000'})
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
    await section("a single strings argument is a dropdown", async function ()
    {
        shown({slider:'hue',max:100})
        compare(sheenode.items[0] === drows[0],true)
        compare(sheenode.items[1] === arows[1],true)
        compare(sheenode.focusRing[0] === drop[0],true)
        compare(drop[0].values,['hue','sat','val','red','green','blue'])
        compare(drop[0].current(),'hue')
        node = shown({spinner:'comet'})
        compare(drop[0].values.includes('wave'),true)
        ked.key('right',drop[0])
        compare(node.spinner,drop[0].values[drop[0].values.indexOf('comet') + 1])
        shown({erase:'bg'})
        compare(sheenode.items[0] === arows[0],true)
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
        compare(drows[0].cells.y,1)
        compare(arows[2].cells.y,5)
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
        compare(ain[0].current(),'ho')
    })
    await section("changing args", async function ()
    {
        node = plain()
        ked.type('dots',ain[0])
        compare(node.pattern,'dots')
        node = shown({slider:'hue',max:100,value:5})
        ked.type('200',ain[1])
        compare(node.max,200)
        ked.type('17',ain[2])
        compare(node.value,17)
        sheenode.onArgAction(1,'change','x')
        compare(node.max,200)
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
        drop[0].pick('wave')
        compare(node.spinner,'wave')
        compare(drop[0].current(),'wave')
        node = shown({text:'md'})
        sheenode.onArgAction(0,'submit','kode')
        compare(node.text,'md')
        sheenode.onArgAction(0,'change','')
        compare(node.text,'')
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZW5vZGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvc2hlZW5vZGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQXFCLGFBQVQ7T0FBZ0IsZUFBaEI7O09BQ1MsY0FBZDs7QUFFUCxXQUFXLElBQUksT0FBTyxVQUFVO0FBRWhDLE1BQU0sU0FBUyxTQUFTO0FBQ3hCLE1BQU0sU0FBUyxTQUFTO0FBQ3hCLFFBQVMsU0FBUztBQUNsQixNQUFTLE1BQU0sY0FBSzs7V0FBTSxFQUFFLE9BQU87O0FBQ25DLFFBQVMsU0FBUztBQUNsQixPQUFTLE1BQU0sY0FBSzs7V0FBTSxFQUFFLE9BQU87OztBQUNuQzs7V0FBWSxTQUFTLE1BQU0sTUFBTSxFQUFFLFNBQVMsVUFBVSxjQUFLOztlQUFNLEVBQUUsTUFBTSxHQUFHOzs7O0FBQzVFOztXQUFZLFNBQVMsTUFBTSxNQUFNLEVBQUUsU0FBUyxVQUFVLGNBQUs7O2VBQU0sRUFBRSxPQUFPLEdBQUc7Ozs7QUFFN0Usa0JBQVE7O0lBQVEsU0FBUyxPQUFPO1dBQU87OztBQUN2Qzs7V0FBVyxPQUFRLFFBQVEsS0FBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFOzs7Ozs7UUFNdEMsT0FBUSxLQUFLLEtBQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRyxPQUFPLEdBQUc7UUFFckMsUUFBbEIsU0FBUyxTQUFXO1FBQ0UsUUFBdEIsU0FBUyxNQUFNLE9BQVM7UUFDRSxRQUExQixTQUFTLFVBQVUsT0FBUztRQUNuQixRQUFULFVBQVk7UUFDSCxRQUFULFNBQVk7Ozs7UUFJWixPQUFRLE9BQU8sTUFBTSxJQUFJLElBQUksTUFBTTtRQUNqQixRQUFsQixTQUFTLFNBQVc7UUFDWCxRQUFULFVBQVksV0FBVyxNQUFNO1FBQ3BCLFFBQVQsU0FBWSxNQUFNLE1BQU07UUFDRSxRQUExQixTQUFTLFVBQVUsT0FBUztRQUNOLFFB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
