var toExport = {}
var attrs, cols, editor, gx, md, press, row, rule, screen, setup, state

import mode from "../edit/mode.js"

editor = ked.editor
setup = editor.setup
state = editor.state
screen = ked.screen
gx = editor.cells.x

md = function (o)
{
    return setup(Object.assign({layout:[0,0,30,8],hide:'mapscr',init:true,ext:'md',mode:'markd'},o))
}

row = function (r, n = 8)
{
    var i

    return (function () { var r_a_ = []; for (i = 0; i < n; i++)  { r_a_.push(screen.get_char(gx + i,r))  } return r_a_ }).bind(this)().join('').replace(/\x1b\[[\d;:]*m/g,'')
}

attrs = function (r, n = 8)
{
    var i, _14_48_

    return (function () { var r_b_ = []; for (i = 0; i < n; i++)  { r_b_.push(((_14_48_=editor.cells.get_attr(i,r)[0]) != null ? _14_48_ : '-'))  } return r_b_ }).bind(this)()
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
    await section("bold italic code", async function ()
    {
        md({lines:['a **bold** b','a *it* b','a `code` b','***both***','``two``','# h **b** c','end'],cursors:[[0,6]]})
        compare(row(0),'a bold b')
        compare(attrs(0),['-','-','b','b','b','b','-','-'])
        compare(row(1),'a it b  ')
        compare(attrs(1,4),['-','-','i','i'])
        compare(row(2),'a code b')
        compare(attrs(2,4),['-','-','-','-'])
        compare(row(3,5),'both ')
        compare(attrs(3,2),['bi','bi'])
        compare(row(4,4),'two ')
        compare(row(5),'h b c   ')
        compare(attrs(5,4),['-','-','b','-'])
        compare(state.posForCell(2,0),[4,0])
        compare(state.posForCell(6,0),[10,0])
    })
    await section("bullets and quotes", async function ()
    {
        md({lines:['- a','  * b','    + c','        - d','> q','> > n','- [ ] t','-not','    * s','end'],cursors:[[0,9]],layout:[0,0,30,12]})
        compare(row(0,4),'• a ')
        compare(row(1,6),'  ★ b ')
        compare(row(2,8),'    ◦ c ')
        compare(row(3,12),'        ▪ d ')
        compare(row(4,4),'▎ q ')
        compare(row(5,6),'▎ ▎ n ')
        compare(row(6,8),'- [ ] t ')
        compare(row(7,5),'-not ')
        compare(row(8,8),'    ★ s ')
        compare(screen.get_fg(gx,4),state.syntax.getColor(0,0,'punct quote marker'))
        md({lines:['- a','> q','end'],cursors:[[0,0]],selections:[[0,1,3,1]]})
        compare(row(0,4),'- a ')
        compare(row(1,4),'> q ')
    })
    await section("rules", async function ()
    {
        md({lines:['a','---','***','  - - -','___','--','-- x','end'],cursors:[[0,7]],layout:[0,0,30,12]})
        cols = editor.cells.cols
        compare(row(0,2),'a ')
        compare(row(1),'────────')
        compare(row(1,cols),'─'.repeat(cols))
        compare(row(2),'────────')
        compare(row(3),'────────')
        compare(row(4),'────────')
        compare(row(5),'--      ')
        compare(row(6),'-- x    ')
        rule = function (clss)
        {
            return state.syntax.getColor(0,0,clss)
        }
        compare(screen.get_fg(gx,1),rule('punct rule dash'))
        compare(screen.get_fg(gx + cols - 1,2),rule('punct rule star'))
        compare(screen.get_fg(gx + 5,3),rule('punct rule dash'))
        compare(screen.get_fg(gx,4),rule('punct rule under'))
        md({lines:['a','---','end'],cursors:[[0,1]]})
        compare(row(1),'---     ')
    })
    await section("vertical moves", async function ()
    {
        md({lines:['abcdefgh','## Title here','abcdefgh','- **bold** text','abcdefgh'],cursors:[[2,4]]})
        press('up')
        compare(state.s.cursors,[[2,3]])
        press('up')
        compare(state.s.cursors,[[2,2]])
        press('up')
        compare(state.s.cursors,[[2,1]])
        press('up')
        compare(state.s.cursors,[[2,0]])
        press('down')
        press('down')
        press('down')
        compare(state.s.cursors,[[2,3]])
        md({layout:[0,0,15,8],lines:['## aaaa bbbb','x'],cursors:[[0,1]],wrap:true})
        press('up')
        compare(state.s.cursors,[[8,0]])
        md({layout:[0,0,15,8],lines:['abc','## aaaa bbbb','x'],cursors:[[0,2]],wrap:true})
        state.moveCursors('up',{count:2})
        compare(state.s.cursors,[[0,0]])
    })
    await section("underscores", async function ()
    {
        md({lines:['a _it_ b','__bold__ x','snake_case','___both___','x_. y','end'],cursors:[[0,5]]})
        compare(row(0),'a it b  ')
        compare(attrs(0,4),['-','-','i','i'])
        compare(row(1),'bold x  ')
        compare(attrs(1,5),['b','b','b','b','-'])
        compare(row(2,10),'snake_case')
        compare(row(3,5),'both ')
        compare(attrs(3,2),['bi','bi'])
        compare(row(4,5),'x_. y')
    })
    await section("strike and underline", async function ()
    {
        md({lines:['a ~~gone too~~ b','a <u>under</u> b','`<u>x</u>`','a ~~ b','<u>open','end'],cursors:[[0,5]]})
        compare(row(0,12),'a gone too b')
        compare(attrs(0,4),['-','-','s','s'])
        compare(attrs(0,12)[6],'s')
        compare(screen.get_fg(gx + 6,0),state.syntax.getColor(0,0,'text strike'))
        compare(screen.get_fg(gx + 11,0),state.syntax.getColor(0,0,'text'))
        compare(row(1,9),'a under b')
        compare(attrs(1,8),['-','-','u','u','u','u','u','-'])
        compare(row(2),'<u>x</u>')
        compare(row(3,6),'a ~~ b')
        compare(row(4,7),'<u>open')
    })
    await section("unpaired stars stay", async function ()
    {
        md({lines:['2 * 3 * 4','a ** b','```','*a*b','end'],cursors:[[0,4]]})
        compare(row(0,9),'2 * 3 * 4')
        compare(attrs(0,9),['-','-','-','-','-','-','-','-','-'])
        compare(row(1),'a ** b  ')
        compare(row(2),'```     ')
        compare(row(3),'ab      ')
        compare(attrs(3,2),['i','-'])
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFya2QuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbWFya2Qua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQWMsV0FBUDs7QUFFUCxTQUFTLElBQUk7QUFDYixRQUFTLE9BQU87QUFDaEIsUUFBUyxPQUFPO0FBQ2hCLFNBQVMsSUFBSTtBQUNiLEtBQVMsT0FBTyxNQUFNOztBQUV0QixlQUFLOztXQUNELE1BQU0sT0FBTyxRQUFRLFFBQVEsRUFBRSxFQUFFLEdBQUcsR0FBRyxLQUFLLFNBQVMsS0FBSyxLQUFLLElBQUksS0FBSyxLQUFLLFNBQVM7OztBQUUxRixnQkFBTSxHQUFFLElBQUU7Ozs7OENBQWtDLElBQUssT0FBSSxxQkFBckMsT0FBTyxTQUFTLEtBQUcsRUFBRSxtQ0FBbUIsS0FBSyxJQUFJLFFBQVEsa0JBQWtCOzs7QUFFM0Ysa0JBQVEsR0FBRSxJQUFFOzs7OzhDQUE4QyxJQUFLLE9BQUksK0JBQWpELE9BQU8sTUFBTSxTQUFTLEVBQUUsR0FBRyx3QkFBSzs7O0FBRWxELGtCQUFROztJQUNKLElBQUksSUFBSSxJQUFJO1dBQ1osT0FBTzs7Ozs7O1FBTUgsSUFBRyxPQUFPLFdBQVcsUUFBUSxZQUFZLGFBQWEsT0FBTyxVQUFVLEVBQUU7UUFFN0MsUUFBNUIsSUFBSSxHQUEwQjtRQUNGLFFBQTVCLElBQUksR0FBMEI7UUFDRixRQUE1QixJQUFJLEdBQTBCO1FBQ0YsUUFBNUIsSUFBSSxHQUEwQjtRQUNGLFFBQTVCLE1BQU0sV0FBVyxFQUFFLElBQVksRUFBRTtRQUNMLFFBQTVCLE1BQU0sV0FBVyxFQUFFLElBQVksRUFBRTs7OztRQUlqQyxJQUFHLE9BQU8sZUFBZSxXQUFXLGFBQWEsYUFBYSxVQUFVLGNBQWMsT0FBTyxVQUFVLEVBQUU7UUFFN0UsUUFBNUIsSUFBSSxHQUEwQjtRQUNGLFFBQTVCLE1BQU0sSUFBeUIsSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSTtRQUMvQixRQUE1QixJQUFJLEdBQTBCO1FBQ0YsUUFBNUIsTUFBTSxFQUFFLElBQXVCLElBQUksSUFBSSxJQUFJO1FBQ2YsUUFBNUIsSUFBSSxHQUEwQjtRQUNGLFFBQTVCLE1BQU0sRUFBRSxJQUF1QixJQUFJLElBQUksSUFBSTtRQUNmLFFBQTVCLElBQUksRUFBRSxHQUF3QjtRQUNGLFFBQTVCLE1BQU0sRUFBRSxJQUF1QixLQUFLO1FBQ1IsUUFBNUIsSUFBSSxFQUFFLEdBQXdCO1FBQ0YsUUFBNUIsSUFBSSxHQUEwQjtRQUNGLFFBQTVCLE1BQU0sRUFBRSxJQUF1QixJQUFJLElBQUksSUFBSTtRQUNmLFFBQTVCLE1BQU0sV0FBVyxFQUFFLElBQVksRUFBRTtRQUNMLFFBQTVCLE1BQU0sV0FBVyxFQUFFLElBQVksR0FBRzs7OztRQUlsQyxJQUFHLE9BQU8sTUFBTSxRQUFRLFVBQVUsY0FBYyxNQUFNLFFBQVEsVUFBVSxPQUFPLFVBQVUsT0FBTyxVQUFVLEVBQUUsSUFBSSxRQUFRLEVBQUUsRUFBRSxHQUFHO1FBRW5HLFFBQTVCLElBQUksRUFBRSxHQUF3QjtRQUNGLFFBQTVCLElBQUksRUFBRSxHQUF3QjtRQUNGLFFBQTVCLElBQUksRUFBRSxHQUF3QjtRQUNGLFFBQTVCLElBQUksRUFBRSxJQUF3QjtRQUNGLFFBQTVCLElBQUksRUFBRSxHQUF3QjtRQUNGLFFBQTVCLElBQUksRUFBRSxHQUF3QjtRQUNGLFFBQTVCLElBQUksRUFBRSxHQUF3QjtRQUNGLFFBQTVCLElBQUksRUFBRSxHQUF3QjtRQUNGLFFBQTVCLElBQUksRUFBRSxHQUF3QjtRQUNGLFFBQTVCLE9BQU8sT0FBTyxHQUFHLEdBQWEsTUFBTSxPQUFPLFNBQVMsRUFBRSxFQUFFO1FBRXhELElBQUcsT0FBTyxNQUFNLE1BQU0sT0FBTyxVQUFVLEVBQUUsSUFBSSxhQUFhLEVBQUUsRUFBRSxFQUFFO1FBRXBDLFFBQTVCLElBQUksRUFBRSxHQUF3QjtRQUNGLFFBQTVCLElBQUksRUFBRSxHQUF3Qjs7OztRQUk5QixJQUFHLE9BQU8sSUFBSSxNQUFNLE1BQU0sVUFBVSxNQUFNLEtBQUssT0FBTyxPQUFPLFVBQVUsRUFBRSxJQUFJLFFBQVEsRUFBRSxFQUFFLEdBQUc7UUFFNUYsT0FBTyxPQUFPLE1BQU07UUFFUSxRQUE1QixJQUFJLEVBQUUsR0FBd0I7UUFDRixRQUE1QixJQUFJLEdBQTBCO1FBQ0YsUUFBNUIsSUFBSSxFQUFFLE1BQXdCLElBQUksT0FBTztRQUNiLFFBQTVCLElBQUksR0FBMEI7UUFDRixRQUE1QixJQUFJLEdBQTBCO1FBQ0YsUUFBNUIsSUFBSSxHQUEwQjtRQUNGLFFBQTVCLElBQUksR0FBMEI7UUFDRixRQUE1QixJQUFJLEdBQTBCO1FBRTlCLGlCQUFPOzttQkFBUSxNQUFNLE9BQU8sU0FBUyxFQUFFLEVBQUU7O1FBRWIsUUFBNUIsT0FBTyxPQUFPLEdBQUcsR0FBYSxLQUFLO1FBQ1AsUUFBNUIsT0FBTyxPQUFPLEtBQUcsT0FBSyxFQUFFLEdBQU0sS0FBSztRQUNQLFFBQTVCLE9BQU8sT0FBTyxLQUFHLEVBQUUsR0FBVyxLQUFLO1FBQ1AsUUFBNUIsT0FBTyxPQUFPLEdBQUcsR0FBYSxLQUFLO1FBRW5DLElBQUcsT0FBTyxJQUFJLE1BQU0sT0FBTyxVQUFVLEVBQUU7UUFFWCxRQUE1QixJQUFJLEdBQTBCOzs7O1FBSTlCLElBQUcsT0FBTyxXQUFXLGdCQUFnQixXQUFXLGtCQUFrQixZQUFZLFVBQVUsRUFBRTtRQUUxRixNQUFNO1FBQ3NCLFFBQTVCLE1BQU0sRUFBRSxVQUF3QixFQUFFO1FBQ2xDLE1BQU07UUFDc0IsUUFBNUIsTUFBTSxFQUFFLFVBQXdCLEVBQUU7UUFDbEMsTUFBTTtRQUNzQixRQUE1QixNQUFNLEVBQUUsVUFBd0IsRUFBRTtRQUNsQyxNQUFNO1FBQ3NCLFFBQTVCLE1BQU0sRUFBRSxVQUF3QixFQUFFO1FBQ2xDLE1BQU07UUFDTixNQUFNO1FBQ04sTUFBTTtRQUNzQixRQUE1QixNQUFNLEVBQUUsVUFBd0IsRUFBRTtRQUVsQyxJQUFHLFFBQVEsRUFBRSxFQUFFLEdBQUcsR0FBRyxPQUFPLGVBQWUsS0FBSyxVQUFVLEVBQUUsSUFBSSxLQUFLO1FBRXJFLE1BQU07UUFDc0IsUUFBNUIsTUFBTSxFQUFFLFVBQXdCLEVBQUU7UUFFbEMsSUFBRyxRQUFRLEVBQUUsRUFBRSxHQUFHLEdBQUcsT0FBTyxNQUFNLGVBQWUsS0FBSyxVQUFVLEVBQUUsSUFBSSxLQUFLO1FBRTNFLE1BQU0sWUFBWSxNQUFLLE1BQU07UUFDRCxRQUE1QixNQUFNLEVBQUUsVUFBd0IsRUFBRTs7OztRQUlsQyxJQUFHLE9BQU8sV0FBVyxhQUFhLGFBQWEsYUFBYSxRQUFRLE9BQU8sVUFBVSxFQUFFO1FBRTNELFFBQTVCLElBQUksR0FBMEI7UUFDRixRQUE1QixNQUFNLEVBQUUsSUFBdUIsSUFBSSxJQUFJLElBQUk7UUFDZixRQUE1QixJQUFJLEdBQTBCO1FBQ0YsUUFBNUIsTUFBTSxFQUFFLElBQXVCLElBQUksSUFBSSxJQUFJLElBQUk7UUFDbkIsUUFBNUIsSUFBSSxFQUFFLElBQXdCO1FBQ0YsUUFBNUIsSUFBSSxFQUFFLEdBQXdCO1FBQ0YsUUFBNUIsTUFBTSxFQUFFLElBQXVCLEtBQUs7UUFDUixRQUE1QixJQUFJLEVBQUUsR0FBd0I7Ozs7UUFJOUIsSUFBRyxPQUFPLG1CQUFtQixtQkFBbUIsYUFBYSxTQUFTLFVBQVUsT0FBTyxVQUFVLEVBQUU7UUFFdkUsUUFBNUIsSUFBSSxFQUFFLElBQXdCO1FBQ0YsUUFBNUIsTUFBTSxFQUFFLElBQXVCLElBQUksSUFBSSxJQUFJO1FBQ2YsUUFBNUIsTUFBTSxFQUFFLElBQUksR0FBa0I7UUFDRixRQUE1QixPQUFPLE9BQU8sS0FBRyxFQUFFLEdBQVcsTUFBTSxPQUFPLFNBQVMsRUFBRSxFQUFFO1FBQzVCLFFBQTVCLE9BQU8sT0FBTyxLQUFHLEdBQUcsR0FBVSxNQUFNLE9BQU8sU0FBUyxFQUFFLEVBQUU7UUFDNUIsUUFBNUIsSUFBSSxFQUFFLEdBQXdCO1FBQ0YsUUFBNUIsTUFBTSxFQUFFLElBQXVCLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUk7UUFDL0IsUUFBNUIsSUFBSSxHQUEwQjtRQUNGLFFBQTVCLElBQUksRUFBRSxHQUF3QjtRQUNGLFFBQTVCLElBQUksRUFBRSxHQUF3Qjs7OztRQUk5QixJQUFHLE9BQU8sWUFBWSxTQUFTLE1BQU0sT0FBTyxPQUFPLFVBQVUsRUFBRTtRQUVuQyxRQUE1QixJQUFJLEVBQUUsR0FBd0I7UUFDRixRQUE1QixNQUFNLEVBQUUsSUFBdUIsSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJO1FBQ25DLFFBQTVCLElBQUksR0FBMEI7UUFDRixRQUE1QixJQUFJLEdBQTBCO1FBQ0YsUUFBNUIsSUFBSSxHQUEwQjtRQUNGLFFBQTVCLE1BQU0sRUFBRSxJQUF1QixJQUFJOzs7O1FBSW5DLElBQUcsT0FBTyxXQUFXLFFBQVEsVUFBVSxVQUFVLEVBQUUsSUFBSSxhQUFhLEVBQUUsRUFBRSxFQUFFO1FBRTlDLFFBQTVCLElBQUksR0FBMEI7UUFDRixRQUE1QixJQUFJLEdBQTBCO1FBQ0YsUUFBNUIsSUFBSSxHQUEwQjtRQUU5QixJQUFHLE9BQU8sV0FBVyxRQUFRLFVBQVUsVUFBVSxFQUFFO1FBQ3ZCLFFBQTVCLElBQUksR0FBMEI7UUFDRixRQUE1QixJQUFJLEdBQTBCOzs7O1FBSTlCLElBQUcsT0FBTyxXQUFXLEtBQUssVUFBVSxFQUFFLElBQUksYUFBYSxFQUFFLEVBQUU7UUFFL0IsUUFBNUIsSUFBSSxHQUEwQjs7OztRQUk5QixJQUFHLE9BQU8sV0FBVyxLQUFLLFVBQVUsRUFBRSxJQUFJO1FBQ2QsUUFBNUIsSUFBSSxHQUEwQjtRQUU5QixJQUFHLE9BQU8sV0FBVyxLQUFLLFVBQVUsRUFBRSxJQUFJLElBQUk7UUFDbEIsUUFBNUIsSUFBSSxHQUEwQjs7OztRQUk5QixJQUFHLFFBQVEsRUFBRSxFQUFFLEdBQUcsR0FBRyxPQUFPLGVBQWUsS0FBSyxVQUFVLEVBQUUsSUFBSSxLQUFLO1FBRXpDLFFBQTVCLE9BQU8sTUFBTSxLQUFpQjtRQUNGLFFBQTVCLE1BQU0sV0FBVyxHQUFHLE9BQVU7UUFDRixRQUE1QixNQUFNLFdBQVcsR0FBYTtRQUNGLFFBQTVCLE1BQU0sVUFBVSxHQUFjO1FBRTlCLE1BQU0sYUFBYSxFQUFFO1FBQ08sUUFBNUIsTUFBTSxXQUFXLEdBQWE7UUFDRixRQUE1QixNQUFNLFVBQVUsR0FBYztRQUU5QixNQUFNLGFBQWEsRUFBRTtRQUNPLFFBQTVCLE1BQU0sVUFBVSxHQUFjOzs7O1FBSTlCLElBQUcsT0FBTyxXQUFXLEtBQUssVUFBVSxFQUFFLElBQUk7UUFFMUMsTUFBTTtRQUNzQixRQUE1QixLQUFLLFNBQVMsTUFBTSxTQUFVO1FBQ0YsUUFBNUIsSUFBSSxHQUEwQjtRQUU5QixNQUFNO1FBQ3NCLFFBQTVCLEtBQUssU0FBUyxNQUFNLFNBQVU7UUFDRixRQUE1QixJQUFJLEdBQTBCIn0=
