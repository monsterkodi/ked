var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var bottom, fields, fitted, hin, hwidth, node, rest, s, sheeditor, sheenode, sin, syntax, values, xin, yin

import harness from "../util/harness.js"

import icons from "../theme/icons.js"

import kulur from "../../kolor/kulur.js"

import spinner from "../view/nutshell/spinner.js"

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
        sheenode.onArgAction(1,'change','nonsense')
        compare(node.syntax,'md')
        sheenode.onArgAction(1,'change','kode')
        compare(node.syntax,'kode')
        sheenode.onArgAction(1,'change','')
        compare(node.syntax,'')
    })
    await section("the syntax of text nodes is picked from a list", async function ()
    {
        node = shown({text:['x'],syntax:'md'})
        syntax = sheenode.rows[1].inputs[0]
        compare(syntax.values.slice(0, 6),['md','kode','noon','bash','txt','c'])
        compare(syntax.values.slice().sort(),kulur.exts.slice().sort())
        rest = syntax.values.slice(5)
        compare(rest,rest.slice().sort())
        compare(syntax.current(),'md')
    })
    await section("favourite animations come first", async function ()
    {
        shown({spinner:'comet'})
        values = sheenode.rows[0].inputs[0].values
        compare(values.slice(0, 2),['bolide','radar'])
        compare(values.slice(2),Object.keys(spinner.animations).filter(function (a)
        {
            return !(_k_.in(a,['bolide','radar']))
        }))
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
    }, true)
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
        yin[2].changeValue('2')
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
        yin[3].changeValue('5')
        compare((node.fit != null),false)
    })
    await section("the scale field multiplies the line height", async function ()
    {
        ;[hin,sin] = yin.slice(1, 3)
        compare(sheenode.yhbInput.items.filter(function (i)
        {
            return (i.text != null)
        }).map(function (i)
        {
            return i.text
        }),['y','h',icons.textscale,'b'])
        node = shown({text:'hi',x:1,y:2,w:3,h:4,b:1})
        compare([hin.current(),sin.current()],['4','1'])
        sin.changeValue('2')
        compare([node.h,node.scale,node.b],[8,2,1])
        compare(hin.current(),'4')
        hin.changeValue('3')
        compare([node.h,node.scale,(node.b != null)],[6,2,false])
        sin.changeValue('9')
        compare(sin.current(),'7')
        compare(node.h,21)
        sin.changeValue('1')
        compare([node.h,(node.scale != null)],[3,false])
        shown({text:'hi',h:7,scale:3})
        compare([hin.current(),sin.current()],['2','3'])
        node = shown({text:'hi',h:'50%'})
        sin.changeValue('2')
        compare([node.h,node.scale],['50%',2])
        node = shown({text:'hi',b:2})
        sin.changeValue('3')
        compare([node.b,node.scale,(node.h != null)],[2,3,false])
        compare(hin.current(),'')
    })
    await section("only scaling nodes show the scale field", async function ()
    {
        fields = function ()
        {
            return sheenode.yhbInput.items.filter(function (i)
            {
                return (i.text != null) && i.visible()
            }).map(function (i)
            {
                return i.text
            })
        }
        hwidth = function (node)
        {
            shown(node)
            sheenode.layout(0,0,40,sheenode.height)
            return hin.cells.cols
        }
        var list = [{bg:'#000'},{slider:'hue'},{input:'a'},{x:1}]
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            node = list[_a_]
            shown(node)
            compare(fields(),['y','h','b'])
            compare(sheenode.focusRing.includes(sin),false)
            compare(sheenode.yhbInput.mouseItems.includes(sin),false)
        }
        var list1 = [{text:'hi'},{spinner:'comet'}]
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            node = list1[_b_]
            shown(node)
            compare(fields(),['y','h',icons.textscale,'b'])
            compare(sheenode.focusRing.includes(sin),true)
            compare(sheenode.yhbInput.mouseItems.includes(sin),true)
        }
        compare((hwidth({bg:'#000'}) > hwidth({text:'hi'})),true)
    })
    await section("typing the scale keeps the lines", async function ()
    {
        node = shown({text:'hi',h:2})
        ked.type('3',sin)
        compare([node.h,node.scale],[6,3])
        ked.type('1',hin)
        compare([node.h,node.scale],[3,3])
    })
    await section("cleanup", async function ()
    {
        ked.cleanup()
    })
}
toExport["sheenode"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZW5vZGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvc2hlZW5vZGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBcUIsY0FBZDs7T0FDYyxZQUFkOztPQUNjLFlBQVg7O09BQ2EsY0FBWDs7QUFFWixXQUFXLElBQUksT0FBTyxVQUFVO0FBRWhDLE1BQU0sU0FBUyxTQUFTO0FBQ3hCLE1BQU0sU0FBUyxTQUFTOztTQUN4Qjs7V0FBWSxTQUFTLE1BQU0sTUFBTSxFQUFFLFNBQVMsVUFBVSxjQUFLOztlQUFNLEVBQUUsTUFBTSxHQUFHOzs7O1NBQzVFOztXQUFZLFNBQVMsTUFBTSxNQUFNLEVBQUUsU0FBUyxVQUFVLGNBQUs7O2VBQU0sRUFBRSxPQUFPLEdBQUc7Ozs7U0FFN0UsT0FBUTs7SUFBUSxTQUFTLE9BQU87V0FBTzs7O1NBQ3ZDOztXQUFXLE9BQVEsUUFBUSxLQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUU7Ozs7OztRQU10QyxPQUFRLE1BQU0sS0FBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHLE9BQU8sR0FBRztRQUV0QyxRQUFsQixTQUFTLFNBQVc7UUFDRSxRQUF0QixTQUFTLE1BQU0sT0FBUztRQUNFLFFBQTFCLFNBQVMsVUFBVSxPQUFTO1FBQ25CLFFBQVQsVUFBWTtRQUNILFFBQVQsU0FBWTs7OztRQUlaLE9BQVEsT0FBTyxNQUFNLElBQUksSUFBSSxNQUFNO1FBQ2pCLFFBQWxCLFNBQVMsU0FBVztRQUNYLFFBQVQsVUFBWSxXQUFXLE1BQU07UUFDcEIsUUFBVCxTQUFZLE1BQU0sTUFBTTtRQUNFLFFBQTFCLFNBQVMsVUFBVSxPQUFTO1FBQ04sUUFBdEIsU0FBUyxNQUFNLE9BQVM7UUFFeEIsT0FBUSxNQUFNLE1BQU0sSUFBSTtRQUNmLFFBQVQsVUFBWSxPQUFPO1FBQ1YsUUFBVCxTQUFZLE1BQU07UUFFbEIsT0FBUSxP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
