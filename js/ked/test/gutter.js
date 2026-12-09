var toExport = {}
var add, again, b, block, changes, code, del, diff, digits, editor, entry, from, gutter, gx, key, lines, md, mod, move, moved, press, restored, reverted, rv, saved, screen, setup, state, text, undone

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

diff = function (changes)
{
    return gutter.onGitDiff({file:'test.txt',changes:changes})
}

press = function (line)
{
    return editor.onMouse({type:'press',cell:[1,line],button:'left',count:1,cmd:true})
}

move = function (line)
{
    return editor.onMouse({type:'move',cell:[1,line],cmd:true})
}

text = function ()
{
    return kseg.str(state.segls)
}

key = function (combo)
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
        md({mode:[]})
        compare(screen.get_fg(gx(),1),gutter.color.fg)
        compare(screen.get_bg(gx(),1),gutter.color.bg)
        md({ext:'txt'})
        compare(screen.get_fg(gx(),1),gutter.color.fg)
        compare(screen.get_bg(gx(),1),gutter.color.bg)
        gutter.setColor('md_fg',saved[0])
        gutter.setColor('md_bg',saved[1])
    })
}
toExport["gutter"]._section_ = true
toExport["gitblock"] = async function ()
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
}
toExport["gitblock"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ3V0dGVyLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2d1dHRlci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FBVSxVQUFBO0lBQU07O09BQ0EsY0FBVDtPQUFpQixlQUFqQjs7T0FDUyxZQUFUO09BQWUsWUFBZjs7QUFFUCxTQUFTLElBQUk7QUFDYixRQUFTLE9BQU87QUFDaEIsUUFBUyxPQUFPO0FBQ2hCLFNBQVMsT0FBTzs7QUFFaEIsaUJBQVE7O1dBQVcsT0FBTyxXQUFVLEtBQUssV0FBVyxRQUFROzs7QUFDNUQsa0JBQVE7O1dBQVcsT0FBTyxTQUFRLEtBQUssUUFBUSxNQUFNLEVBQUUsTUFBTSxPQUFPLE9BQU8sTUFBTSxFQUFFLElBQUk7OztBQUN2RixpQkFBUTs7V0FBVyxPQUFPLFNBQVEsS0FBSyxPQUFRLE1BQU0sRUFBRSxNQUFNLElBQUk7OztBQUNqRTs7V0FBbUIsS0FBSyxJQUFJLE1BQU07OztBQUNsQyxnQkFBUTs7SUFBVyxPQUFPO1dBQWMsT0FBTyxNQUFNLE9BQU0sS0FBSyxRQUFRLE1BQU0sTUFBTSxLQUFLOzs7Ozs7UUFNakYsT0FBTSxRQUFRLEVBQUUsRUFBRSxHQUFHLElBQUksT0FBTyxLQUFLLElBQUksTUFBTTs7bUJBQVMsT0FBTyxLQUFLLEVBQUUsS0FBSyxLQUFLLEtBQUs7O1FBRXJGLE9BQU8sU0FBUSxLQUFLLFFBQVEsTUFBTSxFQUFFLEdBQUcsT0FBTyxPQUFPLE1BQU07UUFFckMsUUFBdEIsT0FBd0I7UUFDRixRQUF0QixPQUFPLFFBQVEsT0FBUztRQUV4QixNQUFNO1FBRWdCLFFBQXRCLE9BQXdCO1FBQ0YsUUFBdEIsT0FBTyxRQUFRLE9BQVM7UUFFeEIsTUFBTTtRQUVnQixRQUF0QixPQUF3QjtRQUNGLFFBQXRCLE9BQU8sUUFBUSxPQUFTO1FBRXhCLE9BQU0sUUFBUSxFQUFFLEVBQUUsR0FBRyxJQUFJLE9BQU8sS0FBSyxNQUFNOzttQkFBUyxPQUFPLEtBQUssRUFBRSxLQUFLOztRQUV2RSxNQUFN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
