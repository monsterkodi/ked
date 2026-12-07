var toExport = {}
var attrs, code, cols, editor, gx, md, press, row, rule, screen, setup, state

import mode from "../edit/mode.js"

import theme from "../theme/theme.js"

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
    var i, _15_48_

    return (function () { var r_b_ = []; for (i = 0; i < n; i++)  { r_b_.push(((_15_48_=editor.cells.get_attr(i,r)[0]) != null ? _15_48_ : '-'))  } return r_b_ }).bind(this)()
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
    await section("code fences", async function ()
    {
        md({lines:['text','```js','let a = 1','','```','after','```foo','# x','```','```javascript','end'],cursors:[[0,10]],layout:[0,0,30,14]})
        cols = editor.cells.cols
        code = function (lang)
        {
            return theme.markd[(lang ? `code ${lang}` : 'code')]
        }
        compare(row(1,4),'    ')
        compare(row(2,9),'let a = 1')
        compare(row(4,4),'    ')
        compare(row(7,3),'# x')
        compare(screen.get_bg(gx,1),code('js'))
        compare(screen.get_bg(gx + cols - 1,2),code('js'))
        compare(screen.get_bg(gx + cols - 1,3),code('js'))
        compare(screen.get_bg(gx,4),code('js'))
        compare(screen.get_bg(gx,0),editor.color.bg)
        compare(screen.get_bg(gx + cols - 1,5),editor.color.empty)
        compare(screen.get_bg(gx,7),code())
        compare(screen.get_bg(gx + cols - 1,10),code('js'))
        md({lines:['```js','x','```','end'],cursors:[[0,0]]})
        compare(row(0,5),'```js')
        compare(screen.get_bg(gx,0),code('js'))
    })
    await section("tables", async function ()
    {
        md({lines:['|||','| a | bb |','|---|:-:|','| 1 | 2 |','|||','','end'],cursors:[[0,6]],layout:[0,0,60,10]})
        compare(row(0,17),'┌──────┬────────┐')
        compare(row(1,17),'│ a    │   bb   │')
        compare(row(2,17),'├──────┼────────┤')
        compare(row(3,17),'│ 1    │   2    │')
        compare(row(4,17),'└──────┴────────┘')
        compare(row(4,18),'└──────┴────────┘ ')
        compare(screen.get_bg(gx + 2,1),theme.markd['table header'])
        compare(screen.get_bg(gx + 16,3),editor.color.bg)
        compare(screen.get_bg(gx + 2,3),theme.markd['table row'])
        compare(screen.get_fg(gx,1),theme.markd['table line'])
        compare(state.posForCell(2,3),[2,3])
        compare(state.posForCell(11,3),[6,3])
        md({lines:['a | b','--|--','1 | 2','','end'],cursors:[[0,4]],layout:[0,0,60,10]})
        compare(row(0,9),'  a │ b  ')
        compare(row(1,9),' ───┼─── ')
        compare(row(2,9),'  1 │ 2  ')
        md({lines:['| a | **b** |','|---|---:|','| 1 | 2 | 3 |','| x |','','end'],cursors:[[0,0]],layout:[0,0,60,10]})
        compare(row(0,17),'│ a   │   **b** │')
        compare(row(1,17),'├─────┼─────────┤')
        compare(row(2,17),'│ 1   │       2 │')
        compare(row(3,17),'│ x   │         │')
        md({lines:['| a | b |','| 1 | 2 |','end'],cursors:[[0,2]]})
        compare(row(0,9),'| a | b |')
    })
    await section("unpaired stars stay", async function ()
    {
        md({lines:['2 * 3 * 4','a ** b','*a*b','end'],cursors:[[0,3]]})
        compare(row(0,9),'2 * 3 * 4')
        compare(attrs(0,9),['-','-','-','-','-','-','-','-','-'])
        compare(row(1),'a ** b  ')
        compare(row(2),'ab      ')
        compare(attrs(2,2),['i','-'])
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFya2QuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbWFya2Qua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQWMsV0FBUDs7T0FDUSxZQUFSOztBQUVQLFNBQVMsSUFBSTtBQUNiLFFBQVMsT0FBTztBQUNoQixRQUFTLE9BQU87QUFDaEIsU0FBUyxJQUFJO0FBQ2IsS0FBUyxPQUFPLE1BQU07O0FBRXRCLGVBQUs7O1dBQ0QsTUFBTSxPQUFPLFFBQVEsUUFBUSxFQUFFLEVBQUUsR0FBRyxHQUFHLEtBQUssU0FBUyxLQUFLLEtBQUssSUFBSSxLQUFLLEtBQUssU0FBUzs7O0FBRTFGLGdCQUFNLEdBQUUsSUFBRTs7Ozs4Q0FBa0MsSUFBSyxPQUFJLHFCQUFyQyxPQUFPLFNBQVMsS0FBRyxFQUFFLG1DQUFtQixLQUFLLElBQUksUUFBUSxrQkFBa0I7OztBQUUzRixrQkFBUSxHQUFFLElBQUU7Ozs7OENBQThDLElBQUssT0FBSSwrQkFBakQsT0FBTyxNQUFNLFNBQVMsRUFBRSxHQUFHLHdCQUFLOzs7QUFFbEQsa0JBQVE7O0lBQ0osSUFBSSxJQUFJLElBQUk7V0FDWixPQUFPOzs7Ozs7UUFNSCxJQUFHLE9BQU8sV0FBVyxRQUFRLFlBQVksYUFBYSxPQUFPLFVBQVUsRUFBRTtRQUU3QyxRQUE1QixJQUFJLEdBQTBCO1FBQ0YsUUFBNUIsSUFBSSxHQUEwQjtRQUNGLFFBQTVCLElBQUksR0FBMEI7UUFDRixRQUE1QixJQUFJLEdBQTBCO1FBQ0YsUUFBNUIsTUFBTSxXQUFXLEVBQUUsSUFBWSxFQUFFO1FBQ0wsUUFBNUIsTUFBTSxXQUFXLEVBQUUsSUFBWSxFQUFFOzs7O1FBSWpDLElBQUcsT0FBTyxlQUFlLFdBQVcsYUFBYSxhQUFhLFVBQVUsY0FBYyxPQUFPLFVBQVUsRUFBRTtRQUU3RSxRQUE1QixJQUFJLEdBQTBCO1FBQ0YsUUFBNUIsTUFBTSxJQUF5QixJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJO1FBQy9CLFFBQTVCLElBQUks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
