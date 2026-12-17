var toExport = {}
var d, got, i, items, menu, poplist, press, right, rows, text, values, view

import kxk from "../../kxk.js"
let kseg = kxk.kseg

import dropdown from "../view/base/dropdown.js"

import context from "../view/menu/context.js"

import harness from "../util/harness.js"

import theme from "../theme/theme.js"
import color from "../theme/color.js"

poplist = ked.poplist

function field (values, value)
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

function listed ()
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZHJvcGRvd24uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvZHJvcGRvd24ua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQVUsVUFBQTtJQUFTOztPQUNBLGVBQVA7O09BQ08sY0FBTjs7T0FDTSxjQUFaOztPQUNZLFlBQVo7T0FBa0IsWUFBbEI7O0FBRVAsVUFBVSxJQUFJOztTQUVkLE9BQVEsUUFBTzs7OztJQUNYLFFBQVEsU0FBUyxJQUFJLE9BQU87SUFDNUIsRUFBRSxVQUFVO0lBQ1osRUFBRSxJQUFJO0lBQ04sRUFBRSxPQUFPLEdBQUcsRUFBRSxHQUFHO0lBQ2pCLEVBQUU7SUFDRixFQUFFLEdBQUcsbUJBQVUsTUFBSzs7ZUFBVSxFQUFFLE9BQU8sTUFBTSxLQUFLOztXQUNsRDs7O1NBRUo7O1dBQVksUUFBUSxRQUFRLE1BQU0sY0FBSzs7ZUFBTSxFQUFFOzs7Ozs7O1FBTXZDLElBQUksT0FBTyxJQUFJLElBQUksS0FBSztRQUN4QixJQUFJLElBQUksUUFBUTtRQUNKLFFBQVosRUFBRSxVQUFZO1FBQ2QsSUFBSSxJQUFJLFFBQVE7UUFDaEIsSUFBSSxJQUFJLFFBQVE7UUFDSixRQUFaLEVBQUUsVUFBWTtRQUNkLElBQUksSUFBSSxPQUFPO1FBQ0gsUUFBWixFQUFFLFVBQVk7UUFDTCxRQUFULEVBQUUsU0FBVyxTQUFTLE1BQU0sU0FBUyxNQUFNLFNBQVM7Ozs7UUFJcEQsSUFBSSxPQUFPLElBQUksSUFBSSxLQUFLO1FBQ3hCLElBQUksSUFBSSxTQUFTO1FBQ1MsUUFBMUIsUUFBUSxVQUFvQjtRQUNGLFFBQTFCLFVBQTZCLElBQUksSUFBSTtRQUNYLFFBQTFCLFFBQVEsUUFBUSxVQUFZO1FBQ0YsUUFBMUIsUUFBUSxNQUFNLEVBQWM7UUFDRixRQUExQixRQUFRLE1BQU0sRUFBYztRQUNGLFFBQTFCLFFBQVEsTUFBTSxLQUFjO1FBRTVCLElBQUksSUFBSTtRQUNSLElBQUksSUFBSTtRQUNVLFFBQWxCLFFBQVEsVUFBWTtRQUNGLFFBQWxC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
