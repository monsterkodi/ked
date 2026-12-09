var toExport = {}
var attrs, code, cols, editor, gx, md, press, row, rule, saved, screen, setup, state

import mode from "../edit/mode.js"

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
    var i, _16_48_

    return (function () { var r_b_ = []; for (i = 0; i < n; i++)  { r_b_.push(((_16_48_=editor.cells.get_attr(i,r)[0]) != null ? _16_48_ : '-'))  } return r_b_ }).bind(this)()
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFya2QuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbWFya2Qua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQWMsV0FBUDs7T0FDUSxZQUFSOztPQUNRLGFBQVI7O0FBRVAsU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPO0FBQ2hCLFFBQVMsT0FBTztBQUNoQixTQUFTLElBQUk7QUFDYixLQUFTLE9BQU8sTUFBTTs7QUFFdEIsZUFBSzs7V0FDRCxNQUFNLE9BQU8sUUFBUSxRQUFRLEVBQUUsRUFBRSxHQUFHLEdBQUcsS0FBSyxTQUFTLEtBQUssS0FBSyxJQUFJLEtBQUssS0FBSyxTQUFTOzs7QUFFMUYsZ0JBQU0sR0FBRSxJQUFFOzs7OzhDQUFrQyxJQUFLLE9BQUkscUJBQXJDLE9BQU8sU0FBUyxLQUFHLEVBQUUsbUNBQW1CLEtBQUssSUFBSSxRQUFRLGtCQUFrQjs7O0FBRTNGLGtCQUFRLEdBQUUsSUFBRTs7Ozs4Q0FBOEMsSUFBSyxPQUFJLCtCQUFqRCxPQUFPLE1BQU0sU0FBUyxFQUFFLEdBQUcsd0JBQUs7OztBQUVsRCxrQkFBUTs7SUFDSixJQUFJLElBQUksSUFBSTtXQUNaLE9BQU87Ozs7OztRQU1ILElBQUcsT0FBTyxXQUFXLFFBQVEsWUFBWSxhQUFhLE9BQU8sVUFBVSxFQUFFO1FBRTdDLFFBQTVCLElBQUksR0FBMEI7UUFDRixRQUE1QixJQUFJLEdBQTBCO1FBQ0YsUUFBNUIsSUFBSSxHQUEwQjtRQUNGLFFBQTVCLElBQUksR0FBMEI7UUFDRixRQUE1QixNQUFNLFdBQVcsRUFBRSxJQUFZLEVBQUU7UUFDTCxRQUE1QixNQUFNLFdBQVcsRUFBRSxJQUFZLEVBQUU7Ozs7UUFJakMsSUFBRyxPQUFPLGVBQWUsV0FBVyxhQUFhLGFBQWEsVUFBVSxjQUFjLE9BQU8sVUFBVSxFQUFFO1FBRTdFLFFBQTVCLElBQUksR0FBMEI7UUFDRixRQUE1QixNQUFNLElBQXlCLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUk7UUFDL0Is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
