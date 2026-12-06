var toExport = {}
var broken, cr, cx, done, dry, editor, file, flossed, kept, lists, setup, smelly, state, sul, where, wide

import fishy from "../util/fishy.js"

import nfs from "../../kxk/nfs.js"
import util from "../../kxk/util.js"
import post from "../../kxk/post.js"

import sue from "../edit/tool/sue.js"

import theme from "../theme/theme.js"
import color from "../theme/color.js"

editor = ked.editor
setup = editor.setup
state = editor.state

where = function (hits)
{
    return hits.map(function (h)
    {
        return [h.rule,h.x,h.y]
    })
}

sul = function (x, y, w = 1)
{
    return {x:x,y:y,value:[sue.STYLE,w,1,theme.fishy.sul,'~']}
}
lists = `f a, 'x,y' b
g = (a, b=1) -> a
l = [1, f(2, 3)]`
toExport["fishy"] = async function ()
{
    await section("smell finds separator commas", async function ()
    {
        smelly = fishy.smell(lists)
        compare(where(smelly.hits),[['comma',3,0],['comma',6,1],['comma',6,2],['comma',11,2]])
        compare(smelly.score,4)
    })
    await section("commas that separate nothing are not smelly", async function ()
    {
        compare(fishy.smell(`line.split ','
r = /a,b/
for k,v of o ➜ log k`).hits,[])
    })
    await section("commas in for headers are kept", async function ()
    {
        compare(fishy.smell(`@exp v for k,v of val
x = (v for k,v of o)
for [a b], i in x ➜ log a`).hits,[])
    })
    await section("commas inside a loop variable or the loop body are smelly", async function ()
    {
        compare(where(fishy.smell(`for [a, b], i in x ➜ log a
for [key,reg] in regs ➜ log key
for x in xs ➜ f x, 1`).hits),[['comma',6,0],['comma',8,1],['comma',17,2]])
    })
    await section("commas outside of lists are smelly too", async function ()
    {
        compare(fishy.floss('{line, col} = f key').text,'{line col} = f key')
    })
    await section("a line range limits the hits", async function ()
    {
        compare(where(fishy.smell(lists,{lines:[1,1]}).hits),[['comma',6,1]])
    })
    await section("floss removes them and the js stays the same", async function ()
    {
        flossed = fishy.floss("f a, 'x,y' b\nl = [1,2]")
        compare(flossed.text,"f a 'x,y' b\nl = [1 2]")
        compare(flossed.changed,true)
        compare(flossed.refused,[])
        compare(flossed.diff,[{line:1,before:"f a, 'x,y' b",after:"f a 'x,y' b"},{line:2,before:'l = [1,2]',after:'l = [1 2]'}])
    })
    await section("floss refuses what would change the js", async function ()
    {
        kept = fishy.floss('f a, (b)')
        compare(kept.text,'f a, (b)')
        compare(kept.changed,false)
        compare(where(kept.refused),[['comma',3,0]])
    })
    await section("floss stays inside the line range", async function ()
    {
        compare(fishy.floss(lists,{lines:[2,2]}).text,`f a, 'x,y' b
g = (a, b=1) -> a
l = [1 f(2 3)]`)
    })
    await section("commas behind emoji and wide characters", async function ()
    {
        wide = "f '😀', 1, '漢字', 2"
        compare(where(fishy.smell(wide).hits),[['comma',5,0],['comma',8,0],['comma',14,0]])
        compare(fishy.smell(wide).hits.map(function (h)
        {
            return h.w
        }),[1,1,1])
        compare(fishy.floss(wide).text,"f '😀' 1 '漢字' 2")
    })
    await section("broken kode smells of nothing and stays as it is", async function ()
    {
        broken = fishy.floss('a = [1, 2')
        compare(broken.text,'a = [1, 2')
        compare(broken.hits,[])
        compare((broken.error != null),true)
    })
    await section("files are smelled and flossed in place", async function ()
    {
        file = util.testFile('fishy/a.kode')
        await nfs.write(file,'f a, b\n')
        dry = await fishy.flossFile(file,{dry:true})
        compare(await (nfs.read(file)),await ('f a, b\n'))
        done = await fishy.flossFile(file)
        compare(await (nfs.read(file)),await ('f a b\n'))
        compare(dry.changed,true)
        compare(done.file,file)
        compare(await (fishy.smellFile(file)),await ({score:0,hits:[]}))
    })
    await section("sul squiggles the smells of the editor", async function ()
    {
        setup({lines:['f a, b','g c'],ext:'kode'})
        compare(state.s.sul,[])
        post.emit('fishy.sul')
        compare(state.s.sul,[sul(3,0)])
        editor.draw()
        ;[cx,cr] = editor.linePosCell(0)(3)
        compare(editor.cells.get_attr(cx,cr),['~',color.values(theme.fishy.sul)])
        state.setCursors([[0,0]])
        state.insert('x')
        compare(state.s.sul,[sul(4,0)])
        compare(ked.textForSave('a.kode',state.getText()),'xf a, b\ng c')
        state.setCursors([[0,1]])
        state.insert('[')
        post.emit('fishy.sul')
        compare(state.s.sul,[sul(4,0)])
        state.undo()
        state.deleteRanges([[4,0,5,0]])
        compare(state.s.sul,[])
        post.emit('fishy.sul')
        compare(state.s.sul,[])
        setup({lines:['g c','f a, b']})
        post.emit('fishy.sul')
        compare(state.s.sul,[sul(3,1)])
        state.setCursors([[3,0]])
        state.delete('next')
        compare(state.s.sul,[sul(6,0)])
        state.insert('\n')
        compare(state.s.sul,[sul(3,1)])
        setup({lines:['f a, b']})
        post.emit('fishy.sul')
        setup({lines:['f a, b']})
        compare(state.s.sul,[])
    })
    await section("floss fixes the hit at the main cursor or moves to the next", async function ()
    {
        setup({lines:['f a, b, c','g 1, 2'],ext:'kode',cursors:[[0,0]]})
        post.emit('fishy.floss')
        compare(state.getText(),'f a, b, c\ng 1, 2')
        compare(state.mainCursor(),[4,0])
        post.emit('fishy.floss')
        compare(state.getText(),'f a b, c\ng 1, 2')
        post.emit('fishy.floss')
        compare(state.mainCursor(),[6,0])
        state.setCursors([[5,0]])
        post.emit('fishy.floss')
        compare(state.getText(),'f a b c\ng 1, 2')
        state.setCursors([[0,1]])
        post.emit('fishy.floss')
        post.emit('fishy.floss')
        compare(state.getText(),'f a b c\ng 1 2')
        state.undo()
        compare(state.getText(),'f a b c\ng 1, 2')
        state.setCursors([[5,1]])
        post.emit('fishy.floss')
        compare(state.mainCursor(),[4,1])
    })
    await section("floss leaves a hit alone that would change the js", async function ()
    {
        setup({lines:['f a, (b)'],ext:'kode',cursors:[[3,0]]})
        post.emit('fishy.floss')
        compare(state.getText(),'f a, (b)')
        compare(fishy.smell('f a, (b)',{at:[3,0]}).hits.length,1)
        compare(fishy.smell('f a, (b)',{at:[0,0]}).hits.length,0)
    })
}
toExport["fishy"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlzaHkuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvZmlzaHkua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQ21CLFlBQVo7O09BQ1ksVUFBVDtPQUFhLFdBQWI7T0FBa0IsV0FBbEI7O09BQ1MsVUFBUDs7T0FDTyxZQUFaO09BQWtCLFlBQWxCOztBQUVQLFNBQVMsSUFBSTtBQUNiLFFBQVMsT0FBTztBQUNoQixRQUFTLE9BQU87O0FBRWhCLGtCQUFROztXQUFRLEtBQUssY0FBSzs7Z0JBQU8sRUFBRSxLQUFLLEVBQUUsRUFBRSxFQUFFOzs7O0FBQzlDLGdCQUFRLEdBQUUsR0FBRSxJQUFFOztZQUFNLEVBQUUsRUFBRSxFQUFFLEVBQUUsT0FBTyxJQUFJLE1BQU0sRUFBRSxFQUFFLE1BQU0sTUFBTSxJQUFJOztBQUVqRSxRQUFROzs7Ozs7O1FBVUEsU0FBUyxNQUFNLE1BQU07UUFFRCxRQUFwQixNQUFNLE9BQU8sUUFBVyxRQUFRLEVBQUUsSUFBSSxRQUFRLEVBQUUsSUFBSSxRQUFRLEVBQUUsSUFBSSxRQUFRLEdBQUc7UUFDekQsUUFBcEIsT0FBTyxNQUFlOzs7O1FBUVAsUUFKZixNQUFNLE1BQU07O3VCQUlIOzs7O1FBUU0sUUFKZixNQUFNLE1BQU07OzRCQUlIOzs7O1FBUU8sUUFKaEIsTUFBTSxNQUFNLE1BQU07O3VCQUlULFFBQVcsUUFBUSxFQUFFLElBQUksUUFBUSxFQUFFLElBQUksUUFBUSxHQUFHOzs7O1FBSWxCLFFBQXpDLE1BQU0sTUFBTSx1QkFBdUIsS0FBUTs7OztRQUlDLFFBQTVDLE1BQU0sTUFBTSxNQUFNLE9BQU0sT0FBTyxFQUFFLEtBQUksUUFBVyxRQUFRLEVBQUU7Ozs7UUFJMUQsVUFBVSxNQUFNLE1BQU07UUFFTCxRQUFqQixRQUFRLEtBQVc7UUFDRixRQUFqQixRQUFRLFFBQVc7UUFDRixRQUFqQixRQUFRO1FBQ1MsUUFBakIsUUFBUSxPQUFhLEtBQUssRUFBRSxPQUFPLGVBQWUsTUFBTSxnQkFBZ0IsS0FBSyxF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
