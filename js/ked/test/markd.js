var toExport = {}
var attrs, code, cols, editor, gx, md, press, row, rule, saved, screen, setup, state

import mode from "../edit/mode.js"

import markd from "../edit/mode/markd.js"

import theme from "../theme/theme.js"

import config from "../util/config.js"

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
    var i, _17_48_

    return (function () { var r_b_ = []; for (i = 0; i < n; i++)  { r_b_.push(((_17_48_=editor.cells.get_attr(i,r)[0]) != null ? _17_48_ : '-'))  } return r_b_ }).bind(this)()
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
        saved = config.data
        config.data = {markd:{frame:'┌─┬┐│ ││├─┼┤└─┴┘'}}
        md({lines:['','| a | bb |','|---|:-:|','| 1 | 2 |','  ','end'],cursors:[[0,5]],layout:[0,0,60,10]})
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
        md({lines:['','| a | bb |','|---|:-:|','','end'],cursors:[[0,0]],layout:[0,0,60,10]})
        compare(row(0,17),' '.repeat(17))
        compare(row(3,17),'└──────┴────────┘')
        md({lines:['x','','a | b','--|--','1 | 2','','end'],cursors:[[0,6]],layout:[0,0,60,10]})
        compare(row(1,9),' '.repeat(9))
        compare(row(2,9),'  a │ b  ')
        compare(row(3,9),' ───┼─── ')
        compare(row(4,9),'  1 │ 2  ')
        compare(row(5,9),' '.repeat(9))
        md({lines:['','| |  |','|-|-|','| a | bb |','','end'],cursors:[[0,5]],layout:[0,0,60,10]})
        compare(row(0,17),' '.repeat(17))
        compare(row(1,17),' '.repeat(17))
        compare(row(2,17),'┌──────┬────────┐')
        compare(row(3,17),'│ a    │ bb     │')
        compare(row(4,17),'└──────┴────────┘')
        compare(screen.get_bg(gx + 2,1),editor.color.bg)
        md({lines:['','| |  |','|-|-|','| a | bb |','','end'],cursors:[[0,1]],layout:[0,0,60,10]})
        compare(row(1,6),'| |  |')
        md({lines:['| a | bb |','|---|---|','free','| 1 | 2','','end'],cursors:[[0,5]],layout:[0,0,60,10]})
        compare(row(2,17),'│ free   │      │')
        compare(row(3,17),'│ 1      │ 2    │')
        compare(row(4,17),'└────────┴──────┘')
        md({lines:['|||','| a | b |','|---|---|','end'],cursors:[[0,3]],layout:[0,0,60,10]})
        compare(row(0,3),'|||')
        md({lines:['| a | **b** |','|---|---:|','| 1 | 2 | 3 |','| x |','','end'],cursors:[[0,0]],layout:[0,0,60,10]})
        compare(row(0,17),'│ a   │   **b** │')
        compare(row(1,17),'├─────┼─────────┤')
        compare(row(2,17),'│ 1   │       2 │')
        compare(row(3,17),'│ x   │         │')
        md({lines:['| a | b |','| 1 | 2 |','end'],cursors:[[0,2]]})
        compare(row(0,9),'| a | b |')
        config.data = saved
    })
    await section("wrapped tables", async function ()
    {
        saved = config.data
        config.data = {markd:{frame:'┌─┬┐│ ││├─┼┤└─┴┘'}}
        md({lines:['| a | long |','|---|---|','| 1 | one two three four five six |','','end'],cursors:[[0,4]],layout:[0,0,35,10],wrap:true})
        compare(editor.cells.cols,30)
        compare(row(0,30),'│ a │ ' + 'long'.padEnd(22) + ' │')
        compare(row(1,30),'├───┼' + '─'.repeat(24) + '┤')
        compare(row(2,30),'│ 1 │ ' + 'one two three four'.padEnd(22) + ' │')
        compare(row(3,30),'│   │ ' + 'five six'.padEnd(22) + ' │')
        compare(row(4,30),'└───┴' + '─'.repeat(24) + '┘')
        compare(state.lineHeight(2),2)
        compare(state.posForCell(6,3),[25,2])
        md({lines:['| a | long |','|---|---|','| 1 | one two three four five six |','','end'],cursors:[[0,4]],layout:[0,0,45,10]})
        compare(row(2,35),'│ 1 │ one two three four five six │')
        md({lines:['| a | long |b|','|---|---|-|','| 1 | one two three four five six | x |','','end'],cursors:[[0,4]],layout:[0,0,35,10],wrap:true})
        compare(row(0,30),'│ a │ ' + 'long'.padEnd(18) + ' │ b │')
        compare(row(1,30),'├───┼' + '─'.repeat(20) + '┼───┤')
        compare(row(2,30),'│ 1 │ ' + 'one two three four'.padEnd(18) + ' │ x │')
        compare(row(3,30),'│   │ ' + 'five six'.padEnd(18) + ' │   │')
        compare(row(4,30),'└───┴' + '─'.repeat(20) + '┴───┘')
        compare(state.lineHeight(2),2)
        compare(state.posForCell(6,3),[25,2])
        compare(state.posForCell(27,2),[36,2])
        compare(state.cursorCell([25,2]),[6,1])
        compare(state.cursorCell([36,2]),[27,0])
        md({lines:['| a | long |b|','|---|---|-|','| 1 | one two three four five six | x |','','end'],cursors:[[0,2]],layout:[0,0,35,10],wrap:true})
        compare(row(2,9),'| 1 | one')
        compare(row(3,9),'six | x |')
        config.data = saved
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
    await section("readonly editors don't reveal", async function ()
    {
        md({lines:['## Title','# One'],cursors:[[0,0]],selections:[[0,1,2,1]]})
        state.readOnly = true
        editor.draw()
        compare(row(0),'Title   ')
        compare(row(1),'One     ')
        state.readOnly = false
    })
    await section("the ext of a line", async function ()
    {
        md({lines:['## Title','# One','```','x','## Two','```'],cursors:[[0,5]]})
        state.syntax.setLineExt(function (li)
        {
            return (li === 1 ? 'txt' : 'md')
        })
        compare(state.syntax.lineExt(0),'md')
        compare(state.syntax.lineExt(1),'txt')
        editor.draw()
        compare(row(0),'Title   ')
        compare(row(1),'# One   ')
        compare((state.markd.blocks()[4] != null),true)
        state.syntax.setLineExt(function (li)
        {
            return (li === 3 ? 'txt' : 'md')
        })
        state.markd.blockLines = null
        compare((state.markd.blocks()[2] != null),true)
        compare((state.markd.blocks()[3] != null),false)
        compare((state.markd.blocks()[4] != null),false)
        state.syntax.setLineExt(null)
        compare(state.syntax.lineExt(1),'md')
    })
    await section("the visible text of a line", async function ()
    {
        compare(markd.visibleText('## **Done.** see `x`'),'Done. see x')
        compare(markd.visibleText('- an item'),'• an item')
        compare(markd.visibleText('2 * 3 * 4'),'2 * 3 * 4')
        compare(markd.visibleText(''),'')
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFya2QuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbWFya2Qua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQWMsV0FBUDs7T0FDWSxZQUFOOztPQUNFLFlBQVI7O09BQ1EsYUFBUjs7QUFFUCxTQUFTLElBQUk7QUFDYixRQUFTLE9BQU87QUFDaEIsUUFBUyxPQUFPO0FBQ2hCLFNBQVMsSUFBSTtBQUNiLEtBQVMsT0FBTyxNQUFNOztBQUV0QixlQUFLOztXQUNELE1BQU0sT0FBTyxRQUFRLFFBQVEsRUFBRSxFQUFFLEdBQUcsR0FBRyxLQUFLLFNBQVMsS0FBSyxLQUFLLElBQUksS0FBSyxLQUFLLFNBQVM7OztBQUUxRixnQkFBTSxHQUFFLElBQUU7Ozs7OENBQWtDLElBQUssT0FBSSxxQkFBckMsT0FBTyxTQUFTLEtBQUcsRUFBRSxtQ0FBbUIsS0FBSyxJQUFJLFFBQVEsa0JBQWtCOzs7QUFFM0Ysa0JBQVEsR0FBRSxJQUFFOzs7OzhDQUE4QyxJQUFLLE9BQUksK0JBQWpELE9BQU8sTUFBTSxTQUFTLEVBQUUsR0FBRyx3QkFBSzs7O0FBRWxELGtCQUFROztJQUNKLElBQUksSUFBSSxJQUFJO1dBQ1osT0FBTzs7Ozs7O1FBTUgsSUFBRyxPQUFPLFdBQVcsUUFBUSxZQUFZLGFBQWEsT0FBTyxVQUFVLEVBQUU7UUFFN0MsUUFBNUIsSUFBSSxHQUEwQjtRQUNGLFFBQTVCLElBQUksR0FBMEI7UUFDRixRQUE1QixJQUFJLEdBQTBCO1FBQ0YsUUFBNUIsSUFBSSxHQUEwQjtRQUNGLFFBQTVCLE1BQU0sV0FBVyxFQUFFLElBQVksRUFBRTtRQUNMLFFBQTVCLE1BQU0sV0FBVyxFQUFFLElBQVksRUFBRTs7OztRQUlqQyxJQUFHLE9BQU8sZUFBZSxXQUFXLGFBQWEsYUFBYSxVQUFVLGNBQWMsT0FBTyxVQUFVLEVBQUU7UUFFN0UsUUFBNUIsSUFBSSxHQUEwQjtRQUNGLFFBQTVCLE1BQU0sSUFBeUIsSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUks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
