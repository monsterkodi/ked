var toExport = {}
var boxed, h, i, item

import harness from "../util/harness.js"

import view from "../view/base/view.js"
import input from "../view/base/input.js"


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
            h = new harness
            i = new input(h.screen,'test_number_input',{number:true,min:0,max:5})
            i.layout(0,0,20,1)
            i.changeValue(10)
            compare(i.getValue(),'5')
            i.changeValue(-3)
            compare(i.getValue(),'0')
            i.changeValue(3)
            compare(i.getValue(),'3')
            i.onWheel({dir:'down',cell:[1,0]})
            compare(i.getValue(),'2')
            i.changeValue(0)
            i.onWheel({dir:'down',cell:[1,0]})
            compare(i.getValue(),'0')
            h = new harness
            i = new input(h.screen,'test_number_input_string',{number:true,min:0,max:5})
            i.layout(0,0,20,1)
            i.changeValue(3)
            compare(i.getValue(),'3')
            compare(i.int(),3)
        })
        await section("percent", async function ()
        {
            h = new harness
            i = new input(h.screen,'test_number_input_percent',{number:true,min:0,max:999,percent:true})
            i.layout(0,0,20,1)
            i.changeValue('50%')
            compare(i.current(),'50%')
            compare(i.getValue(),'50%')
            compare(i.int(),50)
            i.changeValue('150%')
            compare(i.current(),'100%')
            i.changeValue('200')
            compare(i.current(),'200')
            h = new harness
            i = new input(h.screen,'test_number_input_percent_wheel',{number:true,min:0,max:999,percent:true})
            i.layout(0,0,20,1)
            i.changeValue('50%')
            i.onWheel({dir:'up',cell:[1,0]})
            compare(i.current(),'51%')
            h = new harness
            i = new input(h.screen,'test_number_input_percent_typing',{number:true,min:0,max:999,percent:true})
            i.layout(0,0,20,1)
            h.focus(i)
            h.type(i,'50%')
            compare(i.current(),'50%')
        })
    })
}
toExport["view"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidmlldy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC92aWV3LmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUFtQixjQUFaOztPQUNZLFdBQVA7T0FBWSxZQUFaOzs7QUFFWixrQkFBUyxHQUFFLE9BQU07Ozs7SUFFYixRQUFRLFNBQVEsS0FBSyxHQUFHLEtBQUs7SUFDN0IsUUFBUSxLQUFLLEVBQUUsT0FBTztJQUN0QixFQUFFLFlBQVksRUFBRSxFQUFFLEVBQUUsRUFBRSxNQUFNO1dBQzVCLE1BQU0sY0FBSzs7ZUFBTSxFQUFFOzs7O0FBRXZCLGlCQUFROzs7O0lBQ0osS0FBSSxJQUFJO0lBQ1IsRUFBRSxtQkFBVSxHQUFFLEdBQUUsR0FBRTs7ZUFBTSxFQUFFLFFBQVEsRUFBRTs7V0FDcEM7Ozs7Ozs7Ozs7Z0JBVWdELFFBQXhDLE1BQU0sSUFBSSxTQUFTLFNBQVMsYUFBZ0IsRUFBRSxJQUFJLEVBQUUsSUFBSSxHQUFHO2dCQUNuQixRQUF4QyxNQUFNLElBQUksU0FBUyxTQUFTLGFBQWdCLEVBQUUsSUFBSSxFQUFFLElBQUksR0FBRztnQkFDbkIsUUFBeEMsTUFBTSxJQUFJLFNBQVMsU0FBUyxhQUFnQixFQUFFLElBQUksRUFBRSxJQUFJLEdBQUc7Ozs7Z0JBSVQsUUFBbEQsTUFBTSxJQUFJLE1BQUssTUFBTSxJQUFHLFNBQVMsTUFBSyxNQUFNLFFBQVUsRUFBRSxJQUFJLEVBQUUsSUFBSSxHQUFHOzs7O2dCQUlNLFFBQTNFLE1BQU0sSUFBSSxNQUFLLE1BQU0sSUFBRyxNQUFLLFNBQVMsSUFBRyxNQUFLLE1BQU0sSUFBRyxNQUFLLFNBQVMsUUFBVSxFQUFFLElBQUksRUFBRSxJQUFJLEdBQUcsSUFBSSxHQUFHO2dCQUMxQixRQUEzRSxNQUFNLElBQUksTUFBSyxNQUFNLElBQUcsTUFBSyxTQUFTLElBQUcsTUFBSyxNQUFNLElBQUcsTUFBSyxTQUFTLFFBQVUsRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRTtnQkFDeEIsUUFBM0UsTUFBTSxJQUFJLE1BQUssTUFBTSxJQUFHLE1BQUssU0FBUyxJQUFHLE1BQUssTUFBTSxJQUFHLE1BQUssU0FBUyxRQUFVLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7Ozs7Ozs7O1lBTXJHLFFBQVE7WUFFUixRQUFRLE1BQU0sRUFBRSxPQUFPLHFCQUFvQixPQUFPLEtBQUssSUFBSSxFQUFFLElBQUk7WUFDakUsRUFBRSxPQUFPLEVBQUUsRUFBRSxHQUFHO1lBRWhCLEVBQUUsWUFBWTtZQUNELFFBQWIsRUFBRSxXQUFhO1lBRWYsRUFBRSxZQUFZO1lBQ0QsUUFBYixFQUFFLFdBQWE7WUFFZixFQUFFLFlBQVk7WUFDRCxRQUFiLEVBQUUsV0FBYTtZQUVmLEVBQUUsU0FBUyxJQUFJLE9BQU8sTUFBTSxFQUFFO1lBQ2pCLFFBQWIsRUFBRSxXQUFhO1lBRWYsRUFBRSxZQUFZO1lBQ2QsRUFBRSxTQUFTLElBQUksT0FBTyxNQUFNLEVBQUU7WUFDakIsUUFBYixFQUFFLFdBQWE7WUFFZixRQUFRO1lBRVIsUUFBUSxNQUFNLEVBQUUsT0FBTyw0QkFBMkIsT0FBTyxLQUFLLElBQUksRUFBRSxJQUFJO1lBQ3hFLEVBQUUsT0FBTyxFQUFFLEVBQUUsR0FBRztZQUVoQixFQUFFLFlBQVk7WUFFRCxRQUFiLEVBQUUsV0FBYTtZQUNQLFFBQVIsRUFBRSxNQUFROzs7O1lBSVYsUUFBUTtZQUVSLFFBQVEsTUFBTSxFQUFFLE9BQU8sNkJBQTRCLE9BQU8sS0FBSyxJQUFJLEVBQUUsSUFBSSxJQUFJLFFBQVE7WUFDckYsRUFBRSxPQUFPLEVBQUUsRUFBRSxHQUFHO1lBRWhCLEVBQUUsWUFBWTtZQUVGLFFBQVosRUFBRSxVQUFZO1lBQ0QsUUFBYixFQUFFLFdBQWE7WUFDUCxRQUFSLEVBQUUsTUFBUTtZQUVWLEVBQUUsWUFBWTtZQUNGLFFBQVosRUFBRSxVQUFZO1lBRWQsRUFBRSxZQUFZO1lBQ0YsUUFBWixFQUFFLFVBQVk7WUFFZCxRQUFRO1lBRVIsUUFBUSxNQUFNLEVBQUUsT0FBTyxtQ0FBa0MsT0FBTyxLQUFLLElBQUksRUFBRSxJQUFJLElBQUksUUFBUTtZQUMzRixFQUFFLE9BQU8sRUFBRSxFQUFFLEdBQUc7WUFFaEIsRUFBRSxZQUFZO1lBQ2QsRUFBRSxTQUFTLElBQUksS0FBSyxNQUFNLEVBQUU7WUFFaEIsUUFBWixFQUFFLFVBQVk7WUFFZCxRQUFRO1lBRVIsUUFBUSxNQUFNLEVBQUUsT0FBTyxvQ0FBbUMsT0FBTyxLQUFLLElBQUksRUFBRSxJQUFJLElBQUksUUFBUTtZQUM1RixFQUFFLE9BQU8sRUFBRSxFQUFFLEdBQUc7WUFFaEIsRUFBRSxNQUFNO1lBQ1IsRUFBRSxLQUFLLEVBQUU7WUFFRyxRQUFaLEVBQUUsVUFBWSJ9
//# sourceURL=../../../kode/ked/test/view.kode
