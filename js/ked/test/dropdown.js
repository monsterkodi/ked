var toExport = {}
var d, field, got, i, listed, poplist, rows, values, view

import dropdown from "../view/base/dropdown.js"

import context from "../view/menu/context.js"

import harness from "../util/harness.js"

import theme from "../theme/theme.js"
import color from "../theme/color.js"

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
    await section("a long list stays above the last row and scrolls", async function ()
    {
        rows = ked.screen.rows
        values = (function () { var r_a_ = []; for (i = 0; i < rows + 10; i++)  { r_a_.push(`v${i}`)  } return r_a_ }).bind(this)()
        d = field(values,'v0')
        d.layout(10,1,12,1)
        ked.key('return',d)
        compare(poplist.cells.y,2)
        compare(poplist.cells.y + poplist.cells.rows,rows - 1)
        view = function ()
        {
            return poplist.choices.state.s.view[1]
        }
        compare(view(),0)
        ked.onMouse({type:'wheel',dir:'down',cell:[poplist.cells.x + 2,poplist.cells.y + 2]})
        compare(view(),1)
        ked.key('esc')
        d.set(values.slice(-1)[0])
        ked.key('return',d)
        compare(poplist.choices.current(),values.slice(-1)[0])
        compare(view() + poplist.choices.cells.rows,values.length)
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
    await section("the colors come from the dropdown theme", async function ()
    {
        d = field(['abc'],'abc')
        ked.editor.grabFocus()
        d.draw()
        compare(d.cells.get_bg(0,0),color.values(theme.dropdown.bg))
        compare(d.cells.get_fg(0,0),color.values(theme.dropdown.fg))
        compare(d.cells.get_fg(11,0),color.values(theme.dropdown.arrow))
        d.grabFocus()
        d.draw()
        compare(d.cells.get_bg(0,0),color.values(theme.dropdown.focus.bg))
        compare(d.cells.get_fg(0,0),color.values(theme.dropdown.focus.fg))
        compare(d.cells.get_fg(11,0),color.values(theme.dropdown.focus.arrow))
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZHJvcGRvd24uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvZHJvcGRvd24ua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQW1CLGVBQVA7O09BQ08sY0FBTjs7T0FDTSxjQUFaOztPQUNZLFlBQVo7T0FBa0IsWUFBbEI7O0FBRVAsVUFBVSxJQUFJOztBQUVkLGtCQUFRLFFBQU87Ozs7SUFDWCxRQUFRLFNBQVMsSUFBSSxPQUFPO0lBQzVCLEVBQUUsVUFBVTtJQUNaLEVBQUUsSUFBSTtJQUNOLEVBQUUsT0FBTyxHQUFHLEVBQUUsR0FBRztJQUNqQixFQUFFO0lBQ0YsRUFBRSxHQUFHLG1CQUFVLE1BQUs7O2VBQVUsRUFBRSxPQUFPLE1BQU0sS0FBSzs7V0FDbEQ7OztBQUVKOztXQUFZLFFBQVEsUUFBUSxNQUFNLGNBQUs7O2VBQU0sRUFBRTs7Ozs7OztRQU12QyxJQUFJLE9BQU8sSUFBSSxJQUFJLEtBQUs7UUFDeEIsSUFBSSxJQUFJLFFBQVE7UUFDSixRQUFaLEVBQUUsVUFBWTtRQUNkLElBQUksSUFBSSxRQUFRO1FBQ2hCLElBQUksSUFBSSxRQUFRO1FBQ0osUUFBWixFQUFFLFVBQVk7UUFDZCxJQUFJLElBQUksT0FBTztRQUNILFFBQVosRUFBRSxVQUFZO1FBQ0wsUUFBVCxFQUFFLFNBQVcsU0FBUyxNQUFNLFNBQVMsTUFBTSxTQUFTOzs7O1FBSXBELElBQUksT0FBTyxJQUFJLElBQUksS0FBSztRQUN4QixJQUFJLElBQUksU0FBUztRQUNTLFFBQTFCLFFBQVEsVUFBb0I7UUFDRixRQUExQixVQUE2QixJQUFJLElBQUk7UUFDWCxRQUExQixRQUFRLFFBQVEsVUFBWTtRQUNGLFFBQTFCLFFBQVEsTUFBTSxFQUFjO1FBQ0YsUUFBMUIsUUFBUSxNQUFNLEVBQWM7UUFDRixRQUExQixRQUFRLE1BQU0sS0FBYztRQUU1QixJQUFJLElBQUk7UUFDUixJQUFJLElBQUk7UUFDVSxRQUFsQixRQUFRLFVBQVk7UUFDRixRQUFsQixFQUFFLFVBQWtCO1FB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
