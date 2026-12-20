var toExport = {}
var i, s

import view from "../view/base/view.js"
import input from "../view/base/input.js"
import number from "../view/base/number.js"


function hbox (w, items, opt = {})
{
    var v

    v = new view(null,'hbox')
    v.layout_hbox(0,0,w,1,items,opt)
    return items.map(function (i)
    {
        return i.rect
    })
}

function item (opt = {})
{
    var o

    o = {opt:opt}
    o.layout = function (x, y, w, h)
    {
        return o.rect = [x,w]
    }
    return o
}

function numin (opt = {})
{
    var i

    i = new number(null,'test_number',Object.assign({min:0,max:5},opt))
    i.layout(0,0,20,1)
    return i
}

function pctin ()
{
    return numin({percent:true,max:999})
}
toExport["view"] = async function ()
{
    await section("layout", async function ()
    {
        await section("hbox", async function ()
        {
            await section("constant gap", async function ()
            {
                compare(hbox(20,[item(),item(),item()]),[[1,6],[8,5],[14,5]])
                compare(hbox(21,[item(),item(),item()]),[[1,6],[8,6],[15,5]])
                compare(hbox(22,[item(),item(),item()]),[[1,6],[8,6],[15,6]])
            })
            await section("fixed width", async function ()
            {
                compare(hbox(20,[item({width:3}),item(),item({width:4})]),[[1,3],[5,9],[15,4]])
            })
            await section("min width", async function ()
            {
                compare(hbox(20,[item({width:3}),item({minWidth:4}),item({width:3}),item({minWidth:4})]),[[1,3],[5,5],[11,3],[15,4]])
                compare(hbox(15,[item({width:3}),item({minWidth:4}),item({width:3}),item({minWidth:4})]),[[0,0],[1,6],[0,0],[8,6]])
                compare(hbox(10,[item({width:3}),item({minWidth:5}),item({width:3}),item({minWidth:5})]),[[0,0],[1,4],[0,0],[6,3]])
            })
        })
    })
    await section("number inputs", async function ()
    {
        await section("numbers", async function ()
        {
            i = numin()
            i.changeValue(10)
            compare(i.getValue(),'5')
            i.changeValue(-3)
            compare(i.getValue(),'0')
            i.changeValue(3)
            compare(i.getValue(),'3')
            compare(i.int(),3)
            i.onWheel({dir:'down',cell:[1,0]})
            compare(i.getValue(),'2')
            i.changeValue(0)
            i.onWheel({dir:'down',cell:[1,0]})
            compare(i.getValue(),'0')
        })
        await section("percent", async function ()
        {
            i = pctin()
            i.changeValue('50%')
            compare(i.current(),'50%')
            compare(i.getValue(),'50%')
            compare(i.int(),50)
            i.changeValue('150%')
            compare(i.current(),'100%')
            i.changeValue('200')
            compare(i.current(),'200')
            i.changeValue('50%')
            i.onWheel({dir:'up',cell:[1,0]})
            compare(i.current(),'51%')
        })
    })
    await section("text inputs", async function ()
    {
        await section("showing the same text keeps the state", async function ()
        {
            i = new input(null,'test_text')
            i.layout(0,0,20,1)
            i.set('12')
            i.state.moveCursors('eol')
            s = i.state.s
            i.showText('12')
            compare((i.state.s === s),true)
            compare(i.state.mainCursor(),[2,0])
            i.set('12')
            compare(i.state.mainCursor(),[0,0])
            i.showText('13')
            compare(i.current(),'13')
            compare((i.state.s === s),false)
            i.showText('')
            compare(i.current(),'')
            i.showText('😀')
            compare(i.current(),'😀')
        })
    })
}
toExport["view"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidmlldy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC92aWV3LmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUFtQixXQUFQO09BQVksWUFBWjtPQUFrQixhQUFsQjs7O1NBRVosTUFBTyxHQUFFLE9BQU07Ozs7SUFDWCxRQUFRLEtBQUssS0FBSztJQUNsQixFQUFFLFlBQVksRUFBRSxFQUFFLEVBQUUsRUFBRSxNQUFNO1dBQzVCLE1BQU0sY0FBSzs7ZUFBTSxFQUFFOzs7O1NBRXZCLE1BQU87Ozs7SUFDSCxLQUFJLElBQUk7SUFDUixFQUFFLG1CQUFVLEdBQUUsR0FBRSxHQUFFOztlQUFNLEVBQUUsUUFBUSxFQUFFOztXQUNwQzs7O1NBRUosT0FBUTs7OztJQUVKLFFBQVEsT0FBTyxLQUFLLGNBQWMsT0FBTyxRQUFRLElBQUksRUFBRSxJQUFJLEdBQUc7SUFDOUQsRUFBRSxPQUFPLEVBQUUsRUFBRSxHQUFHO1dBQ2hCOzs7U0FFSjs7V0FBVyxPQUFNLFFBQVEsS0FBSyxJQUFJOzs7Ozs7Ozs7O2dCQVVVLFFBQWhDLEtBQUssSUFBSSxPQUFPLE9BQU8sV0FBYSxFQUFFLElBQUksRUFBRSxJQUFJLEdBQUc7Z0JBQ25CLFFBQWhDLEtBQUssSUFBSSxPQUFPLE9BQU8sV0FBYSxFQUFFLElBQUksRUFBRSxJQUFJLEdBQUc7Z0JBQ25CLFFBQWhDLEtBQUssSUFBSSxPQUFPLE9BQU8sV0FBYSxFQUFFLElBQUksRUFBRSxJQUFJLEdBQUc7Ozs7Z0JBSUwsUUFBOUMsS0FBSyxJQUFJLE1BQUssTUFBTSxJQUFHLE9BQU8sTUFBSyxNQUFNLFFBQVMsRUFBRSxJQUFJLEVBQUUsSUFBSSxHQUFHOzs7O2dCQUlRLFFBQXpFLEtBQUssSUFBSSxNQUFLLE1BQU0sSUFBRyxNQUFLLFNBQVMsSUFBRyxNQUFLLE1BQU0sSUFBRyxNQUFLLFNBQVMsUUFBUyxFQUFFLElBQUksRUFBRSxJQUFJLEdBQUcsSUFBSSxHQUFHO2dCQUMxQixRQUF6RSxLQUFLLElBQUksTUFBSyxNQUFNLElBQUcsTUFBSyxTQUFTLElBQUcsTUFBSyxNQUFNLElBQUcsTUFBSyxTQUFTLFFBQVMsRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRTtnQkFDeEIsUUFBekUsS0FBSyxJQUFJLE1BQUssTUFBTSxJQUFHLE1BQUssU0FBUyxJQUFHLE1BQUssTUFBTSxJQUFHLE1BQUssU0FBUyxRQUFTLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7Ozs7Ozs7O1lBTW5HLElBQUk7WUFFSixFQUFFLFlBQVk7WUFDRCxRQUFiLEVBQUUsV0FBYTtZQUVmLEVBQUUsWUFBWTtZQUNELFFBQWIsRUFBRSxXQUFhO1lBRWYsRUFBRSxZQUFZO1lBQ0QsUUFBYixFQUFFLFdBQWE7WUFDRixRQUFiLEVBQUUsTUFBYTtZQUVmLEVBQUUsU0FBUyxJQUFJLE9BQU8sTUFBTSxFQUFFO1lBQ2pCLFFBQWIsRUFBRSxXQUFhO1lBRWYsRUFBRSxZQUFZO1lBQ2QsRUFBRSxTQUFTLElBQUksT0FBTyxNQUFNLEVBQUU7WUFDakIsUUFBYixFQUFFLFdBQWE7Ozs7WUFJZixJQUFJO1lBRUosRUFBRSxZQUFZO1lBQ0QsUUFBYixFQUFFLFVBQWE7WUFDRixRQUFiLEVBQUUsV0FBYTtZQUNGLFFBQWIsRUFBRSxNQUFhO1lBRWYsRUFBRSxZQUFZO1lBQ0YsUUFBWixFQUFFLFVBQVk7WUFFZCxFQUFFLFlBQVk7WUFDRixRQUFaLEVBQUUsVUFBWTtZQUVkLEVBQUUsWUFBWTtZQUNkLEVBQUUsU0FBUyxJQUFJLEtBQUssTUFBTSxFQUFFO1lBQ2hCLFFBQVosRUFBRSxVQUFZOzs7Ozs7O1lBTWQsUUFBUSxNQUFNLEtBQUs7WUFDbkIsRUFBRSxPQUFPLEVBQUUsRUFBRSxHQUFHO1lBRWhCLEVBQUUsSUFBSTtZQUNOLEVBQUUsTUFBTSxZQUFZO1lBQ3BCLElBQUksRUFBRSxNQUFNO1lBQ1osRUFBRSxTQUFTO1lBQ1UsU0FBcEIsRUFBRSxNQUFNLE1BQUssR0FBUztZQUNGLFFBQXJCLEVBQUUsTUFBTSxjQUFnQixFQUFFO1lBRTFCLEVBQUUsSUFBSTtZQUNlLFFBQXJCLEVBQUUsTUFBTSxjQUFnQixFQUFFO1lBRTFCLEVBQUUsU0FBUztZQUNNLFFBQWpCLEVBQUUsVUFBaUI7WUFDRixTQUFoQixFQUFFLE1BQU0sTUFBSyxHQUFLO1lBRW5CLEVBQUUsU0FBUztZQUNNLFFBQWpCLEVBQUUsVUFBaUI7WUFDbkIsRUFBRSxTQUFTO1lBQ00sUUFBakIsRUFBRSxVQUFpQiJ9
