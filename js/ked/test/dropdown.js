var toExport = {}
var d, field, got, i, items, listed, menu, poplist, press, right, rows, text, values, view

import kxk from "../../kxk.js"
let kseg = kxk.kseg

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
        compare(poplist.cells.x,10)
        compare(poplist.cells.y,6)
        compare(poplist.cells.cols,11)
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
        compare((poplist.choices.scroll != null),true)
        compare(poplist.choices.scroll.cells.y,poplist.choices.cells.y)
        compare(poplist.choices.scroll.cells.rows,poplist.choices.cells.rows)
        ked.onMouse({type:'wheel',dir:'down',cell:[poplist.cells.x + 2,poplist.cells.y + 2]})
        compare(view(),1)
        ked.key('esc')
        d.set(values.slice(-1)[0])
        ked.key('return',d)
        compare(poplist.choices.current(),values.slice(-1)[0])
        compare(view() + poplist.choices.cells.rows,values.length)
        ked.key('esc')
    })
    await section("a click opens the list and a click on the field closes it", async function ()
    {
        d = field(['a','b'],'b')
        press = {type:'press',cell:[12,5],button:'left',count:1}
        d.onMouse(press)
        compare(poplist.visible(),true)
        compare(poplist.choices.current(),'b')
        ked.onMouse(press)
        compare(poplist.visible(),false)
        compare(d.hasFocus(),true)
    })
    await section("the field has rounded caps and takes its colors from the dropdown theme", async function ()
    {
        d = field(['abc'],'abc')
        ked.editor.grabFocus()
        d.draw()
        compare(d.cells.get_char(0,0),'')
        compare(d.cells.get_char(11,0),'')
        compare(d.cells.get_fg(0,0),color.values(theme.dropdown.bg))
        compare(d.cells.get_fg(11,0),color.values(theme.dropdown.bg))
        compare(d.cells.get_char(1,0),'a')
        compare(d.cells.get_bg(1,0),color.values(theme.dropdown.bg))
        compare(d.cells.get_fg(1,0),color.values(theme.dropdown.fg))
        compare(d.cells.get_char(10,0),'▾')
        compare(d.cells.get_fg(10,0),color.values(theme.dropdown.arrow))
        d.grabFocus()
        d.draw()
        compare(d.cells.get_fg(0,0),color.values(theme.dropdown.focus.bg))
        compare(d.cells.get_bg(1,0),color.values(theme.dropdown.focus.bg))
        compare(d.cells.get_fg(1,0),color.values(theme.dropdown.focus.fg))
        compare(d.cells.get_fg(10,0),color.values(theme.dropdown.focus.arrow))
    })
    await section("the field keeps the focus colors while its list is open", async function ()
    {
        d = field(['abc','def'],'abc')
        ked.key('return',d)
        compare(d.hasFocus(),false)
        d.draw()
        compare(d.cells.get_bg(1,0),color.values(theme.dropdown.focus.bg))
        compare(d.cells.get_fg(1,0),color.values(theme.dropdown.focus.fg))
        compare(d.cells.get_fg(10,0),color.values(theme.dropdown.focus.arrow))
        ked.key('esc')
        ked.editor.grabFocus()
        d.draw()
        compare(d.cells.get_bg(1,0),color.values(theme.dropdown.bg))
    })
    await section("an open list without focus closes and leaves the key to others", async function ()
    {
        d = field(['a','b'],'a')
        ked.key('return',d)
        ked.editor.grabFocus()
        compare(poplist.onKey('down',{key:'down',combo:'down'}),false)
        compare(poplist.visible(),false)
        compare(d.current(),'a')
    })
    await section("values can show as labels and the list is filled when it opens", async function ()
    {
        d = field(['a','b'],'b')
        d.setValues(['a','b'],['first','second'])
        d.draw()
        compare(d.cells.get_char(1,0),'s')
        d.on('open',function ()
        {
            return d.setValues(['a','b','c'],['first','second','third'])
        })
        ked.key('return',d)
        compare(listed(),['first','second','third'])
        compare(poplist.choices.current(),'second')
        ked.key('down')
        ked.key('return')
        compare(d.current(),'c')
        compare(d.picked,[['change','c']])
        d.setLabel('xyz')
        d.draw()
        compare(d.cells.get_char(1,0),'x')
        d.setLabel(null)
        d.draw()
        compare(d.cells.get_char(1,0),'t')
    })
    await section("the list can give the focus to another view when it closes", async function ()
    {
        d = new dropdown(ked.screen,'test_dropdown_focus',{focus:'editor'})
        d.setValues(['a','b'])
        d.set('a')
        d.layout(10,5,12,1)
        ked.key('return',d)
        ked.key('esc')
        compare(ked.editor.hasFocus(),true)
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
    await section("the selection of the widest item keeps its right half circle", async function ()
    {
        var list = [['a','longest'],(function () { var r_b_ = []; for (i = 0; i < ked.screen.rows + 5; i++)  { r_b_.push(`item ${i}`)  } return r_b_ }).bind(this)()]
        for (var _c_ = 0; _c_ < list.length; _c_++)
        {
            items = list[_c_]
            context.show([3,4],(function ()
            {}),items)
            menu = context.menu
            ked.key('down')
            menu.draw()
            text = menu.choices.state.s.lines[1]
            right = kseg.width(text) - menu.choices.state.s.view[0]
            compare(menu.choices.cells.get_char(right,menu.choices.currentIndex() - menu.choices.state.s.view[1]),'')
            ked.key('esc')
        }
    })
}
toExport["dropdown"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZHJvcGRvd24uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvZHJvcGRvd24ua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQVUsVUFBQTtJQUFTOztPQUNBLGVBQVA7O09BQ08sY0FBTjs7T0FDTSxjQUFaOztPQUNZLFlBQVo7T0FBa0IsWUFBbEI7O0FBRVAsVUFBVSxJQUFJOztBQUVkLGtCQUFRLFFBQU87Ozs7SUFDWCxRQUFRLFNBQVMsSUFBSSxPQUFPO0lBQzVCLEVBQUUsVUFBVTtJQUNaLEVBQUUsSUFBSTtJQUNOLEVBQUUsT0FBTyxHQUFHLEVBQUUsR0FBRztJQUNqQixFQUFFO0lBQ0YsRUFBRSxHQUFHLG1CQUFVLE1BQUs7O2VBQVUsRUFBRSxPQUFPLE1BQU0sS0FBSzs7V0FDbEQ7OztBQUVKOztXQUFZLFFBQVEsUUFBUSxNQUFNLGNBQUs7O2VBQU0sRUFBRTs7Ozs7OztRQU12QyxJQUFJLE9BQU8sSUFBSSxJQUFJLEtBQUs7UUFDeEIsSUFBSSxJQUFJLFFBQVE7UUFDSixRQUFaLEVBQUUsVUFBWTtRQUNkLElBQUksSUFBSSxRQUFRO1FBQ2hCLElBQUksSUFBSSxRQUFRO1FBQ0osUUFBWixFQUFFLFVBQVk7UUFDZCxJQUFJLElBQUksT0FBTztRQUNILFFBQVosRUFBRSxVQUFZO1FBQ0wsUUFBVCxFQUFFLFNBQVcsU0FBUyxNQUFNLFNBQVMsTUFBTSxTQUFTOzs7O1FBSXBELElBQUksT0FBTyxJQUFJLElBQUksS0FBSztRQUN4QixJQUFJLElBQUksU0FBUztRQUNTLFFBQTFCLFFBQVEsVUFBb0I7UUFDRixRQUExQixVQUE2QixJQUFJLElBQUk7UUFDWCxRQUExQixRQUFRLFFBQVEsVUFBWTtRQUNGLFFBQTFCLFFBQVEsTUFBTSxFQUFjO1FBQ0YsUUFBMUIsUUFBUSxNQUFNLEVBQWM7UUFDRixRQUExQixRQUFRLE1BQU0sS0FBYztRQUU1QixJQUFJLElBQUk7UUFDUixJQUFJLElBQUk7UUFDVSxRQUFsQixRQUFRLFVBQVk7UUFDRixRQUFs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
