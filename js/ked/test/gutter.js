var toExport = {}
var add, again, b, block, changes, code, del, digits, editor, entry, from, gutter, gx, lines, md, mod, moved, restored, reverted, rule, rv, saved, screen, setup, state, undone

import kxk from "../../kxk.js"
let kseg = kxk.kseg

import harness from "../util/harness.js"
import gitblock from "../util/gitblock.js"

import color from "../theme/color.js"
import theme from "../theme/theme.js"

editor = ked.editor
setup = editor.setup
state = editor.state
gutter = editor.gutter

function diff (changes)
{
    return gutter.onGitDiff({file:'test.txt',changes:changes})
}

function press (line)
{
    return editor.onMouse({type:'press',cell:[1,line],button:'left',count:1,cmd:true})
}

function move (line)
{
    return editor.onMouse({type:'move',cell:[1,line],cmd:true})
}

function text ()
{
    return kseg.str(state.segls)
}

function key (combo)
{
    editor.grabFocus()
    return editor.onKey(combo,{type:'press',combo:combo,char:''})
}
toExport["gutter"] = async function ()
{
    await section("revert click", async function ()
    {
        setup({layout:[0,0,40,10],lines:['aa','B','cc'],func:function ()
        {
            return diff([{line:2,old:['b'],new:['B']}])
        }})
        editor.onMouse({type:'press',cell:[1,1],button:'left',count:1})
        compare(text(),'aa\nB\ncc')
        compare(gutter.entries.length,0)
        press(1)
        compare(text(),'aa\nb\ncc')
        compare(gutter.entries.length,1)
        press(1)
        compare(text(),'aa\nB\ncc')
        compare(gutter.entries.length,0)
        setup({layout:[0,0,40,10],lines:['aa','cc'],func:function ()
        {
            return diff([{line:1,old:['bb']}])
        }})
        press(0)
        compare(text(),'aa\nbb\ncc')
        press(0)
        compare(text(),'aa\ncc')
    })
    await section("block click", async function ()
    {
        setup({layout:[0,0,40,10],lines:['aa','B','cc','dd'],func:function ()
        {
            return diff([{line:2,old:['b'],new:['B']},{line:2,old:['x']}])
        }})
        compare(gutter.blocks.length,1)
        press(1)
        compare(text(),'aa\nb\nx\ncc\ndd')
        press(1)
        compare(text(),'aa\nB\ncc\ndd')
    })
    await section("cursor after revert", async function ()
    {
        setup({layout:[0,0,40,10],lines:['aa','B1','B2','cc'],func:function ()
        {
            return diff([{line:2,old:['b'],new:['B1','B2']}])
        }})
        press(2)
        compare(text(),'aa\nb\ncc')
        compare(state.mainCursor(),[0,1])
        press(1)
        compare(text(),'aa\nB1\nB2\ncc')
        compare(state.mainCursor(),[0,1])
        setup({layout:[0,0,40,10],lines:['aa','X','cc'],func:function ()
        {
            return diff([{line:2,new:['X']}])
        }})
        press(1)
        compare(text(),'aa\ncc')
        compare(state.mainCursor(),[0,0])
    })
    await section("alt+g", async function ()
    {
        setup({layout:[0,0,40,10],lines:['aa','B','cc'],mc:[0,1],func:function ()
        {
            return diff([{line:2,old:['b'],new:['B']}])
        }})
        key('alt+g')
        compare(text(),'aa\nb\ncc')
        compare(state.mainCursor(),[0,1])
        compare(gutter.entries.length,1)
        key('alt+g')
        compare(text(),'aa\nB\ncc')
        compare(gutter.entries.length,0)
        key('alt+g')
        key('alt+g')
        key('alt+g')
        compare(text(),'aa\nb\ncc')
        compare(state.mainCursor(),[0,1])
        compare(gutter.entries.length,1)
    })
    await section("hover", async function ()
    {
        setup({layout:[0,0,40,10],lines:['aa','B','cc'],func:function ()
        {
            return diff([{line:2,old:['b'],new:['B']}])
        }})
        move(1)
        compare(gutter.hoverBlock,gutter.blocks[0])
        editor.onMouse({type:'move',cell:[1,1]})
        compare(gutter.hoverBlock,null)
    })
    await section("survives edits", async function ()
    {
        setup({layout:[0,0,40,10],lines:['aa','B','cc'],func:function ()
        {
            return diff([{line:2,old:['b'],new:['B']}])
        }})
        press(1)
        state.setLines(['new','aa','b','cc'])
        press(2)
        compare(text(),'new\naa\nB\ncc')
    })
    await section("undo and redo", async function ()
    {
        setup({layout:[0,0,40,10],lines:['aa','B','cc'],func:function ()
        {
            return diff([{line:2,old:['b'],new:['B']}])
        }})
        press(1)
        state.undo()
        compare(gutter.entries.length,0)
        compare(gutter.blocks.length,1)
        press(1)
        compare(text(),'aa\nb\ncc')
        setup({layout:[0,0,40,10],lines:['aa','B','cc'],func:function ()
        {
            return diff([{line:2,old:['b'],new:['B']}])
        }})
        press(1)
        state.undo()
        state.redo()
        compare(gutter.entries.length,1)
        compare(gutter.blocks.length,0)
        compare(text(),'aa\nb\ncc')
        press(1)
        compare(text(),'aa\nB\ncc')
        setup({layout:[0,0,40,10],lines:['aa','X','cc'],func:function ()
        {
            return diff([{line:2,new:['X']}])
        }})
        press(1)
        state.undo()
        state.redo()
        compare(gutter.entries.length,1)
        compare(gutter.blocks.length,0)
        compare(text(),'aa\ncc')
        press(0)
        compare(text(),'aa\nX\ncc')
    })
    await section("new file", async function ()
    {
        setup({layout:[0,0,40,10],lines:['aa','B'],func:function ()
        {
            return gutter.onGitDiff({file:'test.txt',newFile:true,changes:[{line:2,old:['b'],new:['B']}]})
        }})
        press(1)
        compare(text(),'aa\nB')
        compare(gutter.entries.length,0)
    })
    await section("diff refresh", async function ()
    {
        setup({layout:[0,0,40,10],lines:['aa','B','cc','dd']})
        changes = [{line:2,old:['b'],new:['B']}]
        diff(changes)
        press(1)
        diff(changes)
        compare(gutter.blocks.length,0)
        compare(gutter.entries.length,1)
        press(1)
        compare(gutter.entries.length,0)
        compare(gutter.blocks.length,1)
        compare(text(),'aa\nB\ncc\ndd')
    })
    await section("markd colors", async function ()
    {
        screen = ked.screen
        gx = function ()
        {
            return gutter.cells.x + 1
        }
        md = function (o)
        {
            return setup(Object.assign({layout:[0,0,40,10],lines:['aa','bb','cc','dd','ee'],cursors:[[0,0]],ext:'md',mode:'markd'},o))
        }
        saved = [gutter.color.md_fg,gutter.color.md_bg]
        gutter.setColor('md_fg','#123456')
        gutter.setColor('md_bg','#654321')
        md({selections:[[0,2,2,2]],func:function ()
        {
            return diff([{line:4,old:['d'],new:['dd']}])
        }})
        compare(screen.get_fg(gx(),1),gutter.color.md_fg)
        compare(screen.get_bg(gx(),1),gutter.color.md_bg)
        compare(screen.get_bg(gx(),4),gutter.color.md_bg)
        compare(screen.get_bg(gx(),0),gutter.color.md_bg)
        compare(screen.get_bg(gx(),2),gutter.color.bg_fully_selected)
        compare(screen.get_bg(gx(),3),gutter.color.bg_git_mod)
        md({lines:['aa','bb']})
        compare(screen.get_bg(gx(),2),gutter.color.md_bg)
        compare(screen.get_bg(gutter.cells.x,9),gutter.color.md_bg)
        md({layout:[0,0,40,6],lines:['a','b','c','d','e','f'],cursors:[[0,5]],stepScales:2,view:[0,0]})
        compare(state.rowOfLine(5),5)
        compare(state.lineHeight(5),3)
        compare(screen.get_bg(gx(),5),gutter.color.md_bg)
        md({lines:['a','```js','x = 1','y = 2','```','b'],cursors:[[0,5]],selections:[[0,3,1,3]],func:function ()
        {
            return diff([{line:3,old:['x'],new:['x = 1']}])
        }})
        code = color.values(theme.markd['code js'])
        compare(screen.get_bg(gx(),0),gutter.color.md_bg)
        compare(screen.get_bg(gx(),1),code)
        compare(screen.get_bg(gx(),2),gutter.color.bg_git_mod)
        compare(screen.get_bg(gx(),3),gutter.color.bg_selected)
        compare(screen.get_bg(gx(),4),code)
        compare(screen.get_bg(gx(),5),gutter.color.md_bg)
        digits = function (r)
        {
            var i

            return (function () { var r_a_ = []; for (i = 0; i < gutter.cells.cols; i++)  { r_a_.push(screen.get_char(gutter.cells.x + i,r))  } return r_a_ }).bind(this)().join('').trim()
        }
        compare(digits(0),'1')
        compare(digits(1),'')
        compare(digits(2),'')
        compare(digits(3),'4')
        compare(digits(4),'')
        compare(digits(5),'6')
        rule = '─'.repeat(gutter.cells.cols)
        md({lines:['a','','***','','- - -','___','b'],cursors:[[0,6]],func:function ()
        {
            return diff([{line:6,old:['x'],new:['___']}])
        }})
        compare(digits(2),rule)
        compare(digits(4),rule)
        compare(digits(5),rule)
        compare(screen.get_fg(gx(),2),state.syntax.getColor(0,2,'punct rule star'))
        compare(screen.get_fg(gx(),4),state.syntax.getColor(0,4,'punct rule dash'))
        compare(screen.get_fg(gx(),5),state.syntax.getColor(0,5,'punct rule under'))
        compare(screen.get_bg(gx(),2),gutter.color.md_bg)
        compare(screen.get_bg(gx(),5),gutter.color.bg_git_mod)
        md({lines:['a','','***','','b'],cursors:[[0,2]]})
        compare(digits(2),'3')
        md({mode:[]})
        compare(screen.get_fg(gx(),1),gutter.color.fg)
        compare(screen.get_bg(gx(),1),gutter.color.bg)
        md({ext:'txt'})
        compare(screen.get_fg(gx(),1),gutter.color.fg)
        compare(screen.get_bg(gx(),1),gutter.color.bg)
        gutter.setColor('md_fg',saved[0])
        gutter.setColor('md_bg',saved[1])
    })
    await section("gitblock", async function ()
    {
        await section("fromDiff", async function ()
        {
            mod = gitblock.fromDiff({changes:[{line:2,old:['b'],new:['B']}]})
            add = gitblock.fromDiff({changes:[{line:2,new:['X']}]})
            del = gitblock.fromDiff({changes:[{line:2,old:['X']}]})
            compare(mod.length,1)
            compare(add.length,1)
            compare(del.length,1)
            compare(mod[0].start,1)
            compare(mod[0].end,2)
            compare(mod[0].marks,{'1':'mod'})
            compare(add[0].start,1)
            compare(add[0].end,2)
            compare(add[0].marks,{'1':'add'})
            compare(del[0].start,2)
            compare(del[0].end,2)
            compare(del[0].marks,{'1':'del'})
        })
        await section("merging", async function ()
        {
            from = function (changes)
            {
                return gitblock.fromDiff({changes:changes})
            }
            b = from([{line:2,old:['b','x','y'],new:['B']}])
            compare(b.length,1)
            compare(b[0].end,2)
            compare(b[0].marks,{'1':'mod'})
            b = from([{line:2,old:['b'],new:['B']},{line:3,old:['c'],new:['C']}])
            compare(b.length,1)
            compare(b[0].marks,{'1':'mod','2':'mod'})
            b = from([{line:2,old:['b'],new:['B']},{line:4,old:['d'],new:['D']}])
            compare(b.length,2)
            compare(b[0].marks,{'1':'mod'})
            compare(b[1].marks,{'3':'mod'})
            b = from([{line:2,old:['b'],new:['B']},{line:2,old:['x']}])
            compare(b.length,1)
            compare(b[0].end,2)
            b = from([{line:1,old:['b']},{line:2,old:['c']}])
            compare(b.length,1)
            compare(b[0].start,1)
            compare(b[0].end,2)
        })
        await section("revert", async function ()
        {
            rv = function (lines, changes)
            {
                var block, entry, restored, reverted

                block = gitblock.fromDiff({changes:changes})[0]
                entry = gitblock.revert(block,lines)
                reverted = gitblock.applyRevert(entry,lines)
                restored = gitblock.applyRestore(entry,reverted)
                return [reverted,restored]
            }
            ;[reverted,restored] = rv(['a','B','c'],[{line:2,old:['b'],new:['B']}])
            compare(reverted,['a','b','c'])
            compare(restored,['a','B','c'])
            ;[reverted,restored] = rv(['a','X','b'],[{line:2,new:['X']}])
            compare(reverted,['a','b'])
            compare(restored,['a','X','b'])
            ;[reverted,restored] = rv(['a','b'],[{line:1,old:['X']}])
            compare(reverted,['a','X','b'])
            compare(restored,['a','b'])
            ;[reverted,restored] = rv(['a','X','d'],[{line:1,old:['b']},{line:2,old:['c']}])
            compare(reverted,['a','b','X','c','d'])
            compare(restored,['a','X','d'])
        })
        await section("stale", async function ()
        {
            block = gitblock.fromDiff({changes:[{line:2,old:['b'],new:['B']}]})[0]
            compare(gitblock.revert(block,['a','Z','c']),undefined)
        })
        await section("firstLine", async function ()
        {
            mod = gitblock.fromDiff({changes:[{line:2,old:['b'],new:['B']}]})[0]
            add = gitblock.fromDiff({changes:[{line:2,new:['X']}]})[0]
            del = gitblock.fromDiff({changes:[{line:2,old:['X']}]})[0]
            compare(gitblock.firstLine(mod),1)
            compare(gitblock.firstLine(add),1)
            compare(gitblock.firstLine(del),1)
            block = gitblock.fromDiff({changes:[{line:2,new:['X']}]})[0]
            entry = gitblock.revert(block,['a','X','b'])
            compare(gitblock.firstLine(entry),0)
        })
        await section("reanchor", async function ()
        {
            lines = ['a','B','c']
            block = gitblock.fromDiff({changes:[{line:2,old:['b'],new:['B']}]})[0]
            entry = gitblock.revert(block,lines)
            reverted = gitblock.applyRevert(entry,lines)
            moved = gitblock.reanchorEntry(entry,['new'].concat(reverted))
            compare(moved.start,2)
            compare(moved.ops[0].oldStart,2)
        })
        await section("undone block", async function ()
        {
            undone = function (lines, changes)
            {
                var back

                block = gitblock.fromDiff({changes:changes})[0]
                entry = gitblock.revert(block,lines)
                reverted = gitblock.applyRevert(entry,lines)
                back = gitblock.applyRestore(entry,reverted)
                return gitblock.undoneBlock(entry,back)
            }
            again = undone(['a','B','c'],[{line:2,old:['b'],new:['B']}])
            compare(again.start,1)
            compare(again.marks,{'1':'mod'})
            again = undone(['a','b'],[{line:1,old:['X']}])
            compare(again.start,1)
            compare(again.marks,{'0':'del'})
        })
    })
    await section("cleanup", async function ()
    {
        ked.newFile()
        editor.setup()
    })
}
toExport["gutter"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ3V0dGVyLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2d1dHRlci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FBVSxVQUFBO0lBQU07O09BQ0EsY0FBVDtPQUFpQixlQUFqQjs7T0FDUyxZQUFUO09BQWUsWUFBZjs7QUFFUCxTQUFTLElBQUk7QUFDYixRQUFTLE9BQU87QUFDaEIsUUFBUyxPQUFPO0FBQ2hCLFNBQVMsT0FBTzs7U0FFaEIsTUFBUTs7V0FBVyxPQUFPLFdBQVUsS0FBSyxXQUFXLFFBQVE7OztTQUM1RCxPQUFROztXQUFXLE9BQU8sU0FBUSxLQUFLLFFBQVEsTUFBTSxFQUFFLE1BQU0sT0FBTyxPQUFPLE1BQU0sRUFBRSxJQUFJOzs7U0FDdkYsTUFBUTs7V0FBVyxPQUFPLFNBQVEsS0FBSyxPQUFRLE1BQU0sRUFBRSxNQUFNLElBQUk7OztTQUNqRTs7V0FBbUIsS0FBSyxJQUFJLE1BQU07OztTQUNsQyxLQUFROztJQUFXLE9BQU87V0FBYyxPQUFPLE1BQU0sT0FBTSxLQUFLLFFBQVEsTUFBTSxNQUFNLEtBQUs7Ozs7OztRQU1qRixPQUFNLFFBQVEsRUFBRSxFQUFFLEdBQUcsSUFBSSxPQUFPLEtBQUssSUFBSSxNQUFNOzttQkFBUyxPQUFPLEtBQUssRUFBRSxLQUFLLEtBQUssS0FBSzs7UUFFckYsT0FBTyxTQUFRLEtBQUssUUFBUSxNQUFNLEVBQUUsR0FBRyxPQUFPLE9BQU8sTUFBTTtRQUVyQyxRQUF0QixPQUF3QjtRQUNGLFFBQXRCLE9BQU8sUUFBUSxPQUFTO1FBRXhCLE1BQU07UUFFZ0IsUUFBdEIsT0FBd0I7UUFDRixRQUF0QixPQUFPLFFBQVEsT0FBUztRQUV4QixNQUFNO1FBRWdCLFFBQXRCLE9BQXdCO1FBQ0YsUUFBdEIsT0FBTyxRQUFRLE9BQVM7UUFFeEIsT0FBTSxRQUFRLEVBQUUsRUFBRSxHQUFHLElBQUksT0FBTyxLQUFLLE1BQU07O21CQUFTLE9BQU8sS0FBSyxFQUFFLEtBQUs7O1FBRXZFLE1BQU07UUFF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
