var toExport = {}
var d, field, got, listed, poplist, rows

import dropdown from "../view/base/dropdown.js"

import context from "../view/menu/context.js"

import harness from "../util/harness.js"

poplist = ked.poplist

field = function (values, value)
{
    var d

    d = new dropdown(ked.screen,'test_dropdown')
    d.setValues(values)
    d.set(value)
    d.layout(10,5,12,1)
    d.picked = []
    d.on('action',function (what, value)
    {
        return d.picked.push([what,value])
    })
    return d
}

listed = function ()
{
    return poplist.choices.items.map(function (i)
    {
        return i.trim()
    })
}
toExport["dropdown"] = async function ()
{
    await section("left and right step through the values", async function ()
    {
        d = field(['a','b','c'],'a')
        ked.key('right',d)
        compare(d.current(),'b')
        ked.key('right',d)
        ked.key('right',d)
        compare(d.current(),'c')
        ked.key('left',d)
        compare(d.current(),'b')
        compare(d.picked,[['change','b'],['change','c'],['change','b']])
    })
    await section("the list opens below the field with the value selected", async function ()
    {
        d = field(['a','b','c'],'b')
        ked.key('return',d)
        compare(poplist.visible(),true)
        compare(listed(),['a','b','c'])
        compare(poplist.choices.current(),'b')
        compare(poplist.cells.x,8)
        compare(poplist.cells.y,6)
        compare(poplist.cells.cols,15)
        ked.key('down')
        ked.key('return')
        compare(poplist.visible(),false)
        compare(d.current(),'c')
        compare(d.picked,[['change','c']])
        compare(d.hasFocus(),true)
    })
    await section("esc closes the list without a change", async function ()
    {
        d = field(['a','b'],'a')
        ked.key('space',d)
        compare(poplist.visible(),true)
        ked.key('down')
        ked.key('esc')
        compare(poplist.visible(),false)
        compare(d.current(),'a')
        compare(d.picked,[])
        compare(d.hasFocus(),true)
    })
    await section("the list opens above a field at the bottom", async function ()
    {
        d = field(['a','b','c'],'a')
        rows = ked.screen.rows
        d.layout(10,rows - 1,12,1)
        ked.key('alt+down',d)
        compare(poplist.cells.y,rows - 6)
        ked.key('esc')
    })
    await section("a click opens the list", async function ()
    {
        d = field(['a','b'],'b')
        d.onMouse({type:'press',cell:[12,5],button:'left',count:1})
        compare(poplist.visible(),true)
        compare(poplist.choices.current(),'b')
        ked.key('esc')
    })
    await section("the context menu is a poplist too", async function ()
    {
        got = []
        context.show([3,4],(function (c)
        {
            return got.push(c)
        }),['one','two'])
        compare(context.menu.cells.x,3)
        compare(context.menu.cells.y,3)
        ked.key('down')
        ked.key('return')
        compare(got,['two'])
        compare(context.menu.visible(),false)
    })
}
toExport["dropdown"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZHJvcGRvd24uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvZHJvcGRvd24ua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQW1CLGVBQVA7O09BQ08sY0FBTjs7T0FDTSxjQUFaOztBQUVQLFVBQVUsSUFBSTs7QUFFZCxrQkFBUSxRQUFPOzs7O0lBQ1gsUUFBUSxTQUFTLElBQUksT0FBTztJQUM1QixFQUFFLFVBQVU7SUFDWixFQUFFLElBQUk7SUFDTixFQUFFLE9BQU8sR0FBRyxFQUFFLEdBQUc7SUFDakIsRUFBRTtJQUNGLEVBQUUsR0FBRyxtQkFBVSxNQUFLOztlQUFVLEVBQUUsT0FBTyxNQUFNLEtBQUs7O1dBQ2xEOzs7QUFFSjs7V0FBWSxRQUFRLFFBQVEsTUFBTSxjQUFLOztlQUFNLEVBQUU7Ozs7Ozs7UUFNdkMsSUFBSSxPQUFPLElBQUksSUFBSSxLQUFLO1FBQ3hCLElBQUksSUFBSSxRQUFRO1FBQ0osUUFBWixFQUFFLFVBQVk7UUFDZCxJQUFJLElBQUksUUFBUTtRQUNoQixJQUFJLElBQUksUUFBUTtRQUNKLFFBQVosRUFBRSxVQUFZO1FBQ2QsSUFBSSxJQUFJLE9BQU87UUFDSCxRQUFaLEVBQUUsVUFBWTtRQUNMLFFBQVQsRUFBRSxTQUFXLFNBQVMsTUFBTSxTQUFTLE1BQU0sU0FBUzs7OztRQUlwRCxJQUFJLE9BQU8sSUFBSSxJQUFJLEtBQUs7UUFDeEIsSUFBSSxJQUFJLFNBQVM7UUFDUyxRQUExQixRQUFRLFVBQW9CO1FBQ0YsUUFBMUIsVUFBNkIsSUFBSSxJQUFJO1FBQ1gsUUFBMUIsUUFBUSxRQUFRLFVBQVk7UUFDRixRQUExQixRQUFRLE1BQU0sRUFBYztRQUNGLFFBQTFCLFFBQVEsTUFBTSxFQUFjO1FBQ0YsUUFBMUIsUUFBUSxNQUFNLEtBQWM7UUFFNUIsSUFBSSxJQUFJO1FBQ1IsSUFBSSxJQUFJO1FBQ1UsUUFBbEIsUUFBUSxVQUFZO1FBQ0YsUUFBbEIsRUFBRSxVQUFrQjtRQUNGLFFBQWxCLEVBQUUsU0FBb0IsU0FBUztRQUNiLFFBQWxCLEVBQUUsV0FBa0I7Ozs7UUFJcEIsSUFBSSxPQUFPLElBQUksS0FBSztRQUNwQixJQUFJLElBQUksUUFBUTtRQUNFLFFBQWxCLFFBQVEsVUFBWTtRQUNwQixJQUFJLElBQUk7UUFDUixJQUFJLElBQUk7UUFDVSxRQUFsQixRQUFRLFVBQVk7UUFDRixRQUFsQixFQUFFLFVBQWtCO1FBQ0YsUUFBbEIsRUFBRTtRQUNnQixRQUFsQixFQUFFLFdBQWtCOzs7O1FBSXBCLElBQUksT0FBTyxJQUFJLElBQUksS0FBSztRQUN4QixPQUFPLElBQUksT0FBTztRQUNsQixFQUFFLE9BQU8sR0FBRyxPQUFLLEVBQUUsR0FBRztRQUN0QixJQUFJLElBQUksV0FBVztRQUNILFFBQWhCLFFBQVEsTUFBTSxFQUFJLE9BQUs7UUFDdkIsSUFBSSxJQUFJOzs7O1FBSVIsSUFBSSxPQUFPLElBQUksS0FBSztRQUNwQixFQUFFLFNBQVEsS0FBSyxRQUFRLE1BQU0sR0FBRyxHQUFHLE9BQU8sT0FBTyxNQUFNO1FBQzdCLFFBQTFCLFFBQVEsVUFBb0I7UUFDRixRQUExQixRQUFRLFFBQVEsVUFBWTtRQUM1QixJQUFJLElBQUk7Ozs7UUFJUjtRQUNBLFFBQVEsTUFBTSxFQUFFLGNBQUs7O21CQUFNLElBQUksS0FBSztZQUFJLE1BQU07UUFDekIsUUFBckIsUUFBUSxLQUFLLE1BQU0sRUFBSTtRQUNGLFFBQXJCLFFBQVEsS0FBSyxNQUFNLEVBQUk7UUFDdkIsSUFBSSxJQUFJO1FBQ1IsSUFBSSxJQUFJO1FBQ0osUUFBSixLQUFPO1FBQ2dCLFFBQXZCLFFBQVEsS0FBSyxVQUFZIn0=
