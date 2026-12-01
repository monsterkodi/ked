var toExport = {}
var add, again, b, block, changes, del, diff, editor, entry, from, gutter, ked, key, lines, mod, move, moved, press, restored, reverted, rv, setup, state, text, undone

import kxk from "../../kxk.js"
let kseg = kxk.kseg

import harness from "../util/harness.js"
import gitblock from "../util/gitblock.js"

ked = await harness.ked()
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ3V0dGVyLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2d1dHRlci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FBVSxVQUFBO0lBQU07O09BQ0EsY0FBVDtPQUFpQixlQUFqQjs7QUFFUCxZQUFRLFFBQVE7QUFFaEIsU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPO0FBQ2hCLFFBQVMsT0FBTztBQUNoQixTQUFTLE9BQU87O0FBRWhCLGlCQUFROztXQUFXLE9BQU8sV0FBVSxLQUFLLFdBQVcsUUFBUTs7O0FBQzVELGtCQUFROztXQUFXLE9BQU8sU0FBUSxLQUFLLFFBQVEsTUFBTSxFQUFFLE1BQU0sT0FBTyxPQUFPLE1BQU0sRUFBRSxJQUFJOzs7QUFDdkYsaUJBQVE7O1dBQVcsT0FBTyxTQUFRLEtBQUssT0FBUSxNQUFNLEVBQUUsTUFBTSxJQUFJOzs7QUFDakU7O1dBQW1CLEtBQUssSUFBSSxNQUFNOzs7QUFDbEMsZ0JBQVE7O0lBQVcsT0FBTztXQUFjLE9BQU8sTUFBTSxPQUFNLEtBQUssUUFBUSxNQUFNLE1BQU0sS0FBSzs7Ozs7O1FBTWpGLE9BQU0sUUFBUSxFQUFFLEVBQUUsR0FBRyxJQUFJLE9BQU8sS0FBSyxJQUFJLE1BQU07O21CQUFTLE9BQU8sS0FBSyxFQUFFLEtBQUssS0FBSyxLQUFLOztRQUVyRixPQUFPLFNBQVEsS0FBSyxRQUFRLE1BQU0sRUFBRSxHQUFHLE9BQU8sT0FBTyxNQUFNO1FBRXJDLFFBQXRCLE9BQXdCO1FBQ0YsUUFBdEIsT0FBTyxRQUFRLE9BQVM7UUFFeEIsTUFBTTtRQUVnQixRQUF0QixPQUF3QjtRQUNGLFFBQXRCLE9BQU8sUUFBUSxPQUFTO1FBRXhCLE1BQU07UUFFZ0IsUUFBdEIsT0FBd0I7UUFDRixRQUF0QixPQUFPLFFBQVEsT0FBUztRQUV4QixPQUFNLFFBQVEsRUFBRSxFQUFFLEdBQUcsSUFBSSxPQUFPLEtBQUssTUFBTTs7bUJBQVMsT0FBTyxLQUFLLEVBQUUsS0FBSzs7UUFFdkUsTUFBTTtRQUVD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
//# sourceURL=../../../kode/ked/test/gutter.kode
