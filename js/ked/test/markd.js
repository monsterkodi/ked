var toExport = {}
var cells, code, cols, editor, rule, saved, setup, state

import mode from "../edit/mode.js"

import markd from "../edit/mode/markd.js"

import theme from "../theme/theme.js"

import config from "../util/config.js"

editor = ked.editor
setup = editor.setup
state = editor.state
cells = editor.cells

function md (o)
{
    return setup(Object.assign({layout:[0,0,30,8],init:true,ext:'md',mode:'markd'},o))
}

function row (r, n = 8)
{
    var i

    return (function () { var r_a_ = []; for (i = 0; i < n; i++)  { r_a_.push(cells.get_char(i,r))  } return r_a_ }).bind(this)().join('').replace(/\x1b\[[\d;:]*m/g,'')
}

function attrs (r, n = 8)
{
    var i, _16_41_

    return (function () { var r_b_ = []; for (i = 0; i < n; i++)  { r_b_.push(((_16_41_=cells.get_attr(i,r)[0]) != null ? _16_41_ : '-'))  } return r_b_ }).bind(this)()
}

function press (key)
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
        compare(cells.get_fg(0,4),state.syntax.getColor(0,0,'punct quote marker'))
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
        compare(cells.get_fg(0,1),rule('punct rule dash'))
        compare(cells.get_fg(cols - 1,2),rule('punct rule star'))
        compare(cells.get_fg(5,3),rule('punct rule dash'))
        compare(cells.get_fg(0,4),rule('punct rule under'))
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
        compare(cells.get_fg(6,0),state.syntax.getColor(0,0,'text strike'))
        compare(cells.get_fg(11,0),state.syntax.getColor(0,0,'text'))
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
        compare(cells.get_bg(0,1),code('js'))
        compare(cells.get_bg(cols - 1,2),code('js'))
        compare(cells.get_bg(cols - 1,3),code('js'))
        compare(cells.get_bg(0,4),code('js'))
        compare(cells.get_bg(0,0),editor.color.bg)
        compare(cells.get_bg(cols - 1,5),editor.color.empty)
        compare(cells.get_bg(0,7),code())
        compare(cells.get_bg(cols - 1,10),code('js'))
        md({lines:['```js','x','```','end'],cursors:[[0,0]]})
        compare(row(0,5),'```js')
        compare(cells.get_bg(0,0),code('js'))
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
        compare(cells.get_bg(2,1),theme.markd['table header'])
        compare(cells.get_bg(16,3),editor.color.bg)
        compare(cells.get_bg(2,3),theme.markd['table row'])
        compare(cells.get_fg(0,1),theme.markd['table line'])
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
        compare(cells.get_bg(2,1),editor.color.bg)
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
    await section("cleanup", async function ()
    {
        ked.newFile()
        editor.setup()
    })
}
toExport["markd"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFya2QuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbWFya2Qua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQWMsV0FBUDs7T0FDWSxZQUFOOztPQUNFLFlBQVI7O09BQ1EsYUFBUjs7QUFFUCxTQUFTLElBQUk7QUFDYixRQUFTLE9BQU87QUFDaEIsUUFBUyxPQUFPO0FBQ2hCLFFBQVMsT0FBTzs7U0FFaEIsSUFBSzs7V0FDRCxNQUFNLE9BQU8sUUFBUSxRQUFRLEVBQUUsRUFBRSxHQUFHLEdBQUcsS0FBSyxLQUFLLElBQUksS0FBSyxLQUFLLFNBQVM7OztTQUU1RSxLQUFNLEdBQUUsSUFBRTs7Ozs4Q0FBOEIsSUFBSyxPQUFJLHFCQUFqQyxNQUFNLFNBQVMsRUFBRSxtQ0FBbUIsS0FBSyxJQUFJLFFBQVEsa0JBQWtCOzs7U0FFdkYsT0FBUSxHQUFFLElBQUU7Ozs7OENBQXVDLElBQUssT0FBSSwrQkFBMUMsTUFBTSxTQUFTLEVBQUUsR0FBRyx3QkFBSzs7O1NBRTNDLE9BQVE7O0lBQ0osSUFBSSxJQUFJLElBQUk7V0FDWixPQUFPOzs7Ozs7UUFNSCxJQUFHLE9BQU8sV0FBVyxRQUFRLFlBQVksYUFBYSxPQUFPLFVBQVUsRUFBRTtRQUU3QyxRQUE1QixJQUFJLEdBQTBCO1FBQ0YsUUFBNUIsSUFBSSxHQUEwQjtRQUNGLFFBQTVCLElBQUksR0FBMEI7UUFDRixRQUE1QixJQUFJLEdBQTBCO1FBQ0YsUUFBNUIsTUFBTSxXQUFXLEVBQUUsSUFBWSxFQUFFO1FBQ0wsUUFBNUIsTUFBTSxXQUFXLEVBQUUsSUFBWSxFQUFFOzs7O1FBSWpDLElBQUcsT0FBTyxlQUFlLFdBQVcsYUFBYSxhQUFhLFVBQVUsY0FBYyxPQUFPLFVBQVUsRUFBRTtRQUU3RSxRQUE1QixJQUFJLEdBQTBCO1FBQ0YsUUFBNUIsTUFBTSxJQUF5QixJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJO1FBQy9CLFFBQTVCLElBQUksR0FBMEI7UUFDRixRQUE1QixNQUFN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
