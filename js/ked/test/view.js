var toExport = {}
var hbox, i, item, numin, pctin, s

import view from "../view/base/view.js"
import input from "../view/base/input.js"


hbox = function (w, items, opt = {})
{
    var v

    v = new view(null,'hbox')
    v.layout_hbox(0,0,w,1,items,opt)
    return items.map(function (i)
    {
        return i.rect
    })
}

item = function (opt = {})
{
    var o

    o = {opt:opt}
    o.layout = function (x, y, w, h)
    {
        return o.rect = [x,w]
    }
    return o
}

numin = function (opt = {})
{
    var i

    i = new input(null,'test_number',Object.assign({number:true,min:0,max:5},opt))
    i.layout(0,0,20,1)
    return i
}

pctin = function ()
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidmlldy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC92aWV3LmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUFtQixXQUFQO09BQVksWUFBWjs7O0FBRVosaUJBQU8sR0FBRSxPQUFNOzs7O0lBQ1gsUUFBUSxLQUFLLEtBQUs7SUFDbEIsRUFBRSxZQUFZLEVBQUUsRUFBRSxFQUFFLEVBQUUsTUFBTTtXQUM1QixNQUFNLGNBQUs7O2VBQU0sRUFBRTs7OztBQUV2QixpQkFBTzs7OztJQUNILEtBQUksSUFBSTtJQUNSLEVBQUUsbUJBQVUsR0FBRSxHQUFFLEdBQUU7O2VBQU0sRUFBRSxRQUFRLEVBQUU7O1dBQ3BDOzs7QUFFSixrQkFBUTs7OztJQUVKLFFBQVEsTUFBTSxLQUFLLGNBQWMsT0FBTyxRQUFRLE9BQU8sS0FBSyxJQUFJLEVBQUUsSUFBSSxHQUFHO0lBQ3pFLEVBQUUsT0FBTyxFQUFFLEVBQUUsR0FBRztXQUNoQjs7O0FBRUo7O1dBQVcsT0FBTSxRQUFRLEtBQUssSUFBSTs7Ozs7Ozs7OztnQkFVVSxRQUFoQyxLQUFLLElBQUksT0FBTyxPQUFPLFdBQWEsRUFBRSxJQUFJLEVBQUUsSUFBSSxHQUFHO2dCQUNuQixRQUFoQyxLQUFLLElBQUksT0FBTyxPQUFPLFdBQWEsRUFBRSxJQUFJLEVBQUUsSUFBSSxHQUFHO2dCQUNuQixRQUFoQyxLQUFLLElBQUksT0FBTyxPQUFPLFdBQWEsRUFBRSxJQUFJLEVBQUUsSUFBSSxHQUFHOzs7O2dCQUlMLFFBQTlDLEtBQUssSUFBSSxNQUFLLE1BQU0sSUFBRyxPQUFPLE1BQUssTUFBTSxRQUFTLEVBQUUsSUFBSSxFQUFFLElBQUksR0FBRzs7OztnQkFJUSxRQUF6RSxLQUFLLElBQUksTUFBSyxNQUFNLElBQUcsTUFBSyxTQUFTLElBQUcsTUFBSyxNQUFNLElBQUcsTUFBSyxTQUFTLFFBQVMsRUFBRSxJQUFJLEVBQUUsSUFBSSxHQUFHLElBQUksR0FBRztnQkFDMUIsUUFBekUsS0FBSyxJQUFJLE1BQUssTUFBTSxJQUFHLE1BQUssU0FBUyxJQUFHLE1BQUssTUFBTSxJQUFHLE1BQUssU0FBUyxRQUFTLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7Z0JBQ3hCLFFBQXpFLEtBQUssSUFBSSxNQUFLLE1BQU0sSUFBRyxNQUFLLFNBQVMsSUFBRyxNQUFLLE1BQU0sSUFBRyxNQUFLLFNBQVMsUUFBUyxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFOzs7Ozs7OztZQU1uRyxJQUFJO1lBRUosRUFBRSxZQUFZO1lBQ0QsUUFBYixFQUFFLFdBQWE7WUFFZixFQUFFLFlBQVk7WUFDRCxRQUFiLEVBQUUsV0FBYTtZQUVmLEVBQUUsWUFBWTtZQUNELFFBQWIsRUFBRSxXQUFhO1lBQ0YsUUFBYixFQUFFLE1BQWE7WUFFZixFQUFFLFNBQVMsSUFBSSxPQUFPLE1BQU0sRUFBRTtZQUNqQixRQUFiLEVBQUUsV0FBYTtZQUVmLEVBQUUsWUFBWTtZQUNkLEVBQUUsU0FBUyxJQUFJLE9BQU8sTUFBTSxFQUFFO1lBQ2pCLFFBQWIsRUFBRSxXQUFhOzs7O1lBSWYsSUFBSTtZQUVKLEVBQUUsWUFBWTtZQUNELFFBQWIsRUFBRSxVQUFhO1lBQ0YsUUFBYixFQUFFLFdBQWE7WUFDRixRQUFiLEVBQUUsTUFBYTtZQUVmLEVBQUUsWUFBWTtZQUNGLFFBQVosRUFBRSxVQUFZO1lBRWQsRUFBRSxZQUFZO1lBQ0YsUUFBWixFQUFFLFVBQVk7WUFFZCxFQUFFLFlBQVk7WUFDZCxFQUFFLFNBQVMsSUFBSSxLQUFLLE1BQU0sRUFBRTtZQUNoQixRQUFaLEVBQUUsVUFBWTs7Ozs7OztZQU1kLFFBQVEsTUFBTSxLQUFLO1lBQ25CLEVBQUUsT0FBTyxFQUFFLEVBQUUsR0FBRztZQUVoQixFQUFFLElBQUk7WUFDTixFQUFFLE1BQU0sWUFBWTtZQUNwQixJQUFJLEVBQUUsTUFBTTtZQUNaLEVBQUUsU0FBUztZQUNVLFNBQXBCLEVBQUUsTUFBTSxNQUFLLEdBQVM7WUFDRixRQUFyQixFQUFFLE1BQU0sY0FBZ0IsRUFBRTtZQUUxQixFQUFFLElBQUk7WUFDZSxRQUFyQixFQUFFLE1BQU0sY0FBZ0IsRUFBRTtZQUUxQixFQUFFLFNBQVM7WUFDTSxRQUFqQixFQUFFLFVBQWlCO1lBQ0YsU0FBaEIsRUFBRSxNQUFNLE1BQUssR0FBSztZQUVuQixFQUFFLFNBQVM7WUFDTSxRQUFqQixFQUFFLFVBQWlCO1lBQ25CLEVBQUUsU0FBUztZQUNNLFFBQWpCLEVBQUUsVUFBaUIifQ==
//# sourceURL=../../../kode/ked/test/view.kode
