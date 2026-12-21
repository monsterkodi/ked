var toExport = {}
var bottom, fields, fitted, hin, hwidth, node, rest, sheeditor, sheenode, sin, syntax, xin, yin

import harness from "../util/harness.js"

import icons from "../theme/icons.js"

import kulur from "../../kolor/kulur.js"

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
        compare(atext(),['hi'])
        compare([xin.map(function (i)
        {
            return i.current()
        }),yin.map(function (i)
        {
            return i.current()
        })],[['1','3','4'],['2','1','1','5']])
    })
    await section("the arguments of the type decide labels and editors", async function ()
    {
        shown({slider:'hue',max:200,value:5})
        compare(alabel(),['gradient','max','value'])
        compare(atext(),['hue','200','5'])
        shown({input:'abc',max:7})
        compare(atext(),['abc','7'])
        shown({radio:['a',{label:'b',color:'#f00'}],value:1})
        compare(atext(),['a b','1'])
        shown({erase:['bg','fg']})
        compare(atext(),['bg fg'])
        shown({bg:'#f00'})
        compare(atext(),['#f00'])
        shown({x:1,y:2})
        compare(atext(),[])
        shown({text:'ho',x:1,y:5,w:3,h:1})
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
        compare(syntax.values.slice().sort(),kulur.exts.slice().sort())
        rest = syntax.values.slice(5)
        compare(rest,rest.slice().sort())
        compare(syntax.current(),'md')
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
        }
        var list1 = [{text:'hi'},{spinner:'comet'}]
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            node = list1[_b_]
            shown(node)
            compare(fields(),['y','h',icons.textscale,'b'])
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZW5vZGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvc2hlZW5vZGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQXFCLGNBQWQ7O09BQ2MsWUFBZDs7T0FDYyxZQUFYOztBQUVWLFdBQVcsSUFBSSxPQUFPLFVBQVU7QUFFaEMsTUFBTSxTQUFTLFNBQVM7QUFDeEIsTUFBTSxTQUFTLFNBQVM7O1NBQ3hCOztXQUFZLFNBQVMsTUFBTSxNQUFNLEVBQUUsU0FBUyxVQUFVLGNBQUs7O2VBQU0sRUFBRSxNQUFNLEdBQUc7Ozs7U0FDNUU7O1dBQVksU0FBUyxNQUFNLE1BQU0sRUFBRSxTQUFTLFVBQVUsY0FBSzs7ZUFBTSxFQUFFLE9BQU8sR0FBRzs7OztTQUU3RSxPQUFROztJQUFRLFNBQVMsT0FBTztXQUFPOzs7U0FDdkM7O1dBQVcsT0FBUSxRQUFRLEtBQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRTs7Ozs7O1FBTXRDLE9BQVEsTUFBTSxLQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEdBQUcsT0FBTyxHQUFHO1FBRS9DLFFBQVQsU0FBWTtRQUM4QyxTQUF6RCxJQUFJLGNBQUs7O21CQUFNLEVBQUU7V0FBVyxJQUFJLGNBQUs7O21CQUFNLEVBQUU7Y0FBZ0IsSUFBSSxJQUFJLE1BQU0sSUFBSSxJQUFJLElBQUk7Ozs7UUFJeEYsT0FBUSxPQUFPLE1BQU0sSUFBSSxJQUFJLE1BQU07UUFDMUIsUUFBVCxVQUFZLFdBQVcsTUFBTTtRQUNwQixRQUFULFNBQVksTUFBTSxNQUFNO1FBRXhCLE9BQVEsTUFBTSxNQUFNLElBQUk7UUFDZixRQUFULFNBQVksTUFBTTtRQUVsQixPQUFRLE9BQU8sS0FBSyxNQUFNLElBQUksTUFBTSxTQUFTLE1BQU07UUFDMUMsUUFBVCxTQUFZLE1BQU07UUFFbEIsT0FBUSxPQUFPLEtBQUs7UUFDWCxRQUFULFNBQVk7UUFFWixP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
