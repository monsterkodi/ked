var toExport = {}
var boxed, item

import harness from "../util/harness.js"

import view from "../view/base/view.js"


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
toExport["hbox"] = async function ()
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
}
toExport["hbox"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaGJveC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9oYm94LmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUFtQixjQUFaOztPQUNZLFdBQVA7OztBQUVaLGtCQUFTLEdBQUUsT0FBTTs7OztJQUViLFFBQVEsU0FBUSxLQUFLLEdBQUcsS0FBSztJQUM3QixRQUFRLEtBQUssRUFBRSxPQUFPO0lBQ3RCLEVBQUUsWUFBWSxFQUFFLEVBQUUsRUFBRSxFQUFFLE1BQU07V0FDNUIsTUFBTSxjQUFLOztlQUFNLEVBQUU7Ozs7QUFFdkIsaUJBQVE7Ozs7SUFDSixLQUFJLElBQUk7SUFDUixFQUFFLG1CQUFVLEdBQUUsR0FBRSxHQUFFOztlQUFNLEVBQUUsUUFBUSxFQUFFOztXQUNwQzs7Ozs7O1FBTTRDLFFBQXhDLE1BQU0sSUFBSSxTQUFTLFNBQVMsYUFBZ0IsRUFBRSxJQUFJLEVBQUUsSUFBSSxHQUFHO1FBQ25CLFFBQXhDLE1BQU0sSUFBSSxTQUFTLFNBQVMsYUFBZ0IsRUFBRSxJQUFJLEVBQUUsSUFBSSxHQUFHO1FBQ25CLFFBQXhDLE1BQU0sSUFBSSxTQUFTLFNBQVMsYUFBZ0IsRUFBRSxJQUFJLEVBQUUsSUFBSSxHQUFHOzs7O1FBSVQsUUFBbEQsTUFBTSxJQUFJLE1BQUssTUFBTSxJQUFHLFNBQVMsTUFBSyxNQUFNLFFBQVUsRUFBRSxJQUFJLEVBQUUsSUFBSSxHQUFHOzs7O1FBSU0sUUFBM0UsTUFBTSxJQUFJLE1BQUssTUFBTSxJQUFHLE1BQUssU0FBUyxJQUFHLE1BQUssTUFBTSxJQUFHLE1BQUssU0FBUyxRQUFVLEVBQUUsSUFBSSxFQUFFLElBQUksR0FBRyxJQUFJLEdBQUc7UUFDMUIsUUFBM0UsTUFBTSxJQUFJLE1BQUssTUFBTSxJQUFHLE1BQUssU0FBUyxJQUFHLE1BQUssTUFBTSxJQUFHLE1BQUssU0FBUyxRQUFVLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7UUFDeEIsUUFBM0UsTUFBTSxJQUFJLE1BQUssTUFBTSxJQUFHLE1BQUssU0FBUyxJQUFHLE1BQUssTUFBTSxJQUFHLE1BQUssU0FBUyxRQUFVLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUifQ==
//# sourceURL=../../../kode/ked/test/hbox.kode
