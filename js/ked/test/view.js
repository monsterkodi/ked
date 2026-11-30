var toExport = {}
var boxed, h, i, item, ked, numin, pctin

import harness from "../util/harness.js"

import view from "../view/base/view.js"
import input from "../view/base/input.js"

ked = await harness.ked()

boxed = function (w, items, opt = {})
{
    var h, v

    h = new harness({cols:80,rows:5})
    v = new view(h.screen,'hbox')
    v.layout_hbox(0,0,w,1,items,opt)
    return items.map(function (i)
    {
        return i.rect
    })
}

item = function (opt)
{
    var o

    o = {opt:opt}
    o.layout = function (x, y, w, h)
    {
        return o.rect = [x,w]
    }
    return o
}
h = new harness

numin = function (opt)
{
    var i

    i = new input(h.screen,'test_number',Object.assign({number:true,min:0,max:5},opt))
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
                compare(boxed(20,[item({}),item({}),item({})]),[[1,6],[8,5],[14,5]])
                compare(boxed(21,[item({}),item({}),item({})]),[[1,6],[8,6],[15,5]])
                compare(boxed(22,[item({}),item({}),item({})]),[[1,6],[8,6],[15,6]])
            })
            await section("fixed width", async function ()
            {
                compare(boxed(20,[item({width:3}),item({}),item({width:4})]),[[1,3],[5,9],[15,4]])
            })
            await section("min width", async function ()
            {
                compare(boxed(20,[item({width:3}),item({minWidth:4}),item({width:3}),item({minWidth:4})]),[[1,3],[5,5],[11,3],[15,4]])
                compare(boxed(15,[item({width:3}),item({minWidth:4}),item({width:3}),item({minWidth:4})]),[[0,0],[1,6],[0,0],[8,6]])
                compare(boxed(10,[item({width:3}),item({minWidth:5}),item({width:3}),item({minWidth:5})]),[[0,0],[1,4],[0,0],[6,3]])
            })
        })
    })
    await section("number inputs", async function ()
    {
        await section("numbers", async function ()
        {
            i = numin({})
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
            i = pctin()
            h.focus(i)
            h.type(i,'50%')
            compare(i.current(),'50%')
        })
    })
}
toExport["view"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidmlldy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC92aWV3LmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUFtQixjQUFaOztPQUNZLFdBQVA7T0FBWSxZQUFaOztBQUVaLFlBQVEsUUFBUTs7QUFFaEIsa0JBQVMsR0FBRSxPQUFNOzs7O0lBRWIsUUFBUSxTQUFRLEtBQUssR0FBRyxLQUFLO0lBQzdCLFFBQVEsS0FBSyxFQUFFLE9BQU87SUFDdEIsRUFBRSxZQUFZLEVBQUUsRUFBRSxFQUFFLEVBQUUsTUFBTTtXQUM1QixNQUFNLGNBQUs7O2VBQU0sRUFBRTs7OztBQUV2QixpQkFBUTs7OztJQUNKLEtBQUksSUFBSTtJQUNSLEVBQUUsbUJBQVUsR0FBRSxHQUFFLEdBQUU7O2VBQU0sRUFBRSxRQUFRLEVBQUU7O1dBQ3BDOztBQUVKLFFBQVE7O0FBRVIsa0JBQVM7Ozs7SUFFTCxRQUFRLE1BQU0sRUFBRSxPQUFPLGNBQWMsT0FBTyxRQUFRLE9BQU8sS0FBSyxJQUFJLEVBQUUsSUFBSSxHQUFHO0lBQzdFLEVBQUUsT0FBTyxFQUFFLEVBQUUsR0FBRztXQUNoQjs7O0FBRUo7O1dBQVcsT0FBTSxRQUFRLEtBQUssSUFBSTs7Ozs7Ozs7OztnQkFVa0IsUUFBeEMsTUFBTSxJQUFJLFNBQVMsU0FBUyxhQUFnQixFQUFFLElBQUksRUFBRSxJQUFJLEdBQUc7Z0JBQ25CLFFBQXhDLE1BQU0sSUFBSSxTQUFTLFNBQVMsYUFBZ0IsRUFBRSxJQUFJLEVBQUUsSUFBSSxHQUFHO2dCQUNuQixRQUF4QyxNQUFNLElBQUksU0FBUyxTQUFTLGFBQWdCLEVBQUUsSUFBSSxFQUFFLElBQUksR0FBRzs7OztnQkFJVCxRQUFsRCxNQUFNLElBQUksTUFBSyxNQUFNLElBQUcsU0FBUyxNQUFLLE1BQU0sUUFBVSxFQUFFLElBQUksRUFBRSxJQUFJLEdBQUc7Ozs7Z0JBSU0sUUFBM0UsTUFBTSxJQUFJLE1BQUssTUFBTSxJQUFHLE1BQUssU0FBUyxJQUFHLE1BQUssTUFBTSxJQUFHLE1BQUssU0FBUyxRQUFVLEVBQUUsSUFBSSxFQUFFLElBQUksR0FBRyxJQUFJLEdBQUc7Z0JBQzFCLFFBQTNFLE1BQU0sSUFBSSxNQUFLLE1BQU0sSUFBRyxNQUFLLFNBQVMsSUFBRyxNQUFLLE1BQU0sSUFBRyxNQUFLLFNBQVMsUUFBVSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFO2dCQUN4QixRQUEzRSxNQUFNLElBQUksTUFBSyxNQUFNLElBQUcsTUFBSyxTQUFTLElBQUcsTUFBSyxNQUFNLElBQUcsTUFBSyxTQUFTLFFBQVUsRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRTs7Ozs7Ozs7WUFNckcsSUFBSTtZQUVKLEVBQUUsWUFBWTtZQUNELFFBQWIsRUFBRSxXQUFhO1lBRWYsRUFBRSxZQUFZO1lBQ0QsUUFBYixFQUFFLFdBQWE7WUFFZixFQUFFLFlBQVk7WUFDRCxRQUFiLEVBQUUsV0FBYTtZQUNQLFFBQVIsRUFBRSxNQUFRO1lBRVYsRUFBRSxTQUFTLElBQUksT0FBTyxNQUFNLEVBQUU7WUFDakIsUUFBYixFQUFFLFdBQWE7WUFFZixFQUFFLFlBQVk7WUFDZCxFQUFFLFNBQVMsSUFBSSxPQUFPLE1BQU0sRUFBRTtZQUNqQixRQUFiLEVBQUUsV0FBYTs7OztZQUlmLElBQUk7WUFFSixFQUFFLFlBQVk7WUFDRixRQUFaLEVBQUUsVUFBWTtZQUNELFFBQWIsRUFBRSxXQUFhO1lBQ1AsUUFBUixFQUFFLE1BQVE7WUFFVixFQUFFLFlBQVk7WUFDRixRQUFaLEVBQUUsVUFBWTtZQUVkLEVBQUUsWUFBWTtZQUNGLFFBQVosRUFBRSxVQUFZO1lBRWQsRUFBRSxZQUFZO1lBQ2QsRUFBRSxTQUFTLElBQUksS0FBSyxNQUFNLEVBQUU7WUFDaEIsUUFBWixFQUFFLFVBQVk7WUFFZCxJQUFJO1lBRUosRUFBRSxNQUFNO1lBQ1IsRUFBRSxLQUFLLEVBQUU7WUFDRyxRQUFaLEVBQUUsVUFBWSJ9
//# sourceURL=../../../kode/ked/test/view.kode
