var toExport = {}
var editor, gx, md, press, row, screen, setup, state

import mode from "../edit/mode.js"

editor = ked.editor
setup = editor.setup
state = editor.state
screen = ked.screen
gx = editor.cells.x

md = function (o)
{
    return setup(Object.assign({layout:[0,0,30,8],hide:'mapscr',ext:'md',mode:'markd'},o))
}

row = function (r, n = 8)
{
    var i

    return (function () { var r_a_ = []; for (i = 0; i < n; i++)  { r_a_.push(screen.get_char(gx + i,r))  } return r_a_ }).bind(this)().join('').replace(/\x1b\[[\d;:]*m/g,'')
}

press = function (key)
{
    ked.key(key,editor)
    return editor.draw()
}
toExport["markd"] = async function ()
{
    await section("headings", async function ()
    {
        md({lines:['## Title','# One','  ### sub','text # not','end'],cursors:[[0,4]]})
        compare(row(0),'Title   ')
        compare(row(1),'One     ')
        compare(row(2),'  sub   ')
        compare(row(3),'text # n')
        compare(state.posForCell(0,0),[3,0])
        compare(state.posForCell(2,2),[6,2])
    })
    await section("cursors and selections reveal", async function ()
    {
        md({lines:['## Title','# One','## Two'],cursors:[[0,0]],selections:[[1,1,2,1]]})
        compare(row(0),'## Title')
        compare(row(1),'# One   ')
        compare(row(2),'Two     ')
        md({lines:['## Title','# One','## Two'],cursors:[[0,2]]})
        compare(row(0),'Title   ')
        compare(row(2),'## Two  ')
    })
    await section("highlights don't reveal", async function ()
    {
        md({lines:['## Title','x'],cursors:[[0,1]],highlights:[[0,0,8]]})
        compare(row(0),'Title   ')
    })
    await section("only md and only when active", async function ()
    {
        md({lines:['## Title','x'],cursors:[[0,1]],mode:[]})
        compare(row(0),'## Title')
        md({lines:['## Title','x'],cursors:[[0,1]],ext:'txt'})
        compare(row(0),'## Title')
    })
    await section("wrapped headings", async function ()
    {
        md({layout:[0,0,15,8],lines:['## aaaa bbbb','x'],cursors:[[0,1]],wrap:true})
        compare(editor.cells.cols,10)
        compare(state.lineLayout(0).indent,0)
        compare(state.lineHeight(0),1)
        compare(state.rowOfLine(1),1)
        state.setCursors([[0,0]])
        compare(state.lineHeight(0),2)
        compare(state.rowOfLine(1),2)
        state.setCursors([[0,1]])
        compare(state.rowOfLine(1),1)
    })
    await section("toggle", async function ()
    {
        md({lines:['## Title','x'],cursors:[[0,1]],mode:[]})
        press('shift+alt+m')
        compare(mode.isActive(state,'markd'),true)
        compare(row(0),'Title   ')
        press('shift+alt+m')
        compare(mode.isActive(state,'markd'),false)
        compare(row(0),'## Title')
    })
}
toExport["markd"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFya2QuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbWFya2Qua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQWMsV0FBUDs7QUFFUCxTQUFTLElBQUk7QUFDYixRQUFTLE9BQU87QUFDaEIsUUFBUyxPQUFPO0FBQ2hCLFNBQVMsSUFBSTtBQUNiLEtBQVMsT0FBTyxNQUFNOztBQUV0QixlQUFLOztXQUNELE1BQU0sT0FBTyxRQUFRLFFBQVEsRUFBRSxFQUFFLEdBQUcsR0FBRyxLQUFLLFNBQVMsSUFBSSxLQUFLLEtBQUssU0FBUzs7O0FBRWhGLGdCQUFNLEdBQUUsSUFBRTs7Ozs4Q0FBa0MsSUFBSyxPQUFJLHFCQUFyQyxPQUFPLFNBQVMsS0FBRyxFQUFFLG1DQUFtQixLQUFLLElBQUksUUFBUSxrQkFBa0I7OztBQUUzRixrQkFBUTs7SUFDSixJQUFJLElBQUksSUFBSTtXQUNaLE9BQU87Ozs7OztRQU1ILElBQUcsT0FBTyxXQUFXLFFBQVEsWUFBWSxhQUFhLE9BQU8sVUFBVSxFQUFFO1FBRTdDLFFBQTVCLElBQUksR0FBMEI7UUFDRixRQUE1QixJQUFJLEdBQTBCO1FBQ0YsUUFBNUIsSUFBSSxHQUEwQjtRQUNGLFFBQTVCLElBQUksR0FBMEI7UUFDRixRQUE1QixNQUFNLFdBQVcsRUFBRSxJQUFZLEVBQUU7UUFDTCxRQUE1QixNQUFNLFdBQVcsRUFBRSxJQUFZLEVBQUU7Ozs7UUFJakMsSUFBRyxPQUFPLFdBQVcsUUFBUSxVQUFVLFVBQVUsRUFBRSxJQUFJLGFBQWEsRUFBRSxFQUFFLEVBQUU7UUFFOUMsUUFBNUIsSUFBSSxHQUEwQjtRQUNGLFFBQTVCLElBQUksR0FBMEI7UUFDRixRQUE1QixJQUFJLEdBQTBCO1FBRTlCLElBQUcsT0FBTyxXQUFXLFFBQVEsVUFBVSxVQUFVLEVBQUU7UUFDdkIsUUFBNUIsSUFBSSxHQUEwQjtRQUNGLFFBQTVCLElBQUksR0FBMEI7Ozs7UUFJOUIsSUFBRyxPQUFPLFdBQVcsS0FBSyxVQUFVLEVBQUUsSUFBSSxhQUFhLEVBQUUsRUFBRTtRQUUvQixRQUE1QixJQUFJLEdBQTBCOzs7O1FBSTlCLElBQUcsT0FBTyxXQUFXLEtBQUssVUFBVSxFQUFFLElBQUk7UUFDZCxRQUE1QixJQUFJLEdBQTBCO1FBRTlCLElBQUcsT0FBTyxXQUFXLEtBQUssVUFBVSxFQUFFLElBQUksSUFBSTtRQUNsQixRQUE1QixJQUFJLEdBQTBCOzs7O1FBSTlCLElBQUcsUUFBUSxFQUFFLEVBQUUsR0FBRyxHQUFHLE9BQU8sZUFBZSxLQUFLLFVBQVUsRUFBRSxJQUFJLEtBQUs7UUFFekMsUUFBNUIsT0FBTyxNQUFNLEtBQWlCO1FBQ0YsUUFBNUIsTUFBTSxXQUFXLEdBQUcsT0FBVTtRQUNGLFFBQTVCLE1BQU0sV0FBVyxHQUFhO1FBQ0YsUUFBNUIsTUFBTSxVQUFVLEdBQWM7UUFFOUIsTUFBTSxhQUFhLEVBQUU7UUFDTyxRQUE1QixNQUFNLFdBQVcsR0FBYTtRQUNGLFFBQTVCLE1BQU0sVUFBVSxHQUFjO1FBRTlCLE1BQU0sYUFBYSxFQUFFO1FBQ08sUUFBNUIsTUFBTSxVQUFVLEdBQWM7Ozs7UUFJOUIsSUFBRyxPQUFPLFdBQVcsS0FBSyxVQUFVLEVBQUUsSUFBSTtRQUUxQyxNQUFNO1FBQ3NCLFFBQTVCLEtBQUssU0FBUyxNQUFNLFNBQVU7UUFDRixRQUE1QixJQUFJLEdBQTBCO1FBRTlCLE1BQU07UUFDc0IsUUFBNUIsS0FBSyxTQUFTLE1BQU0sU0FBVTtRQUNGLFFBQTVCLElBQUksR0FBMEIifQ==
