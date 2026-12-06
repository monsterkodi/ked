var toExport = {}
var broken, cr, cx, defs, done, dry, editor, file, flossed, hits, kept, lists, method, setup, smelly, spans, state, sul, where, wide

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

spans = function (hits)
{
    return hits.map(function (h)
    {
        return h.spans.map(function (s)
        {
            return [s.x,s.y]
        })
    })
}

sul = function (x, y, w = 1)
{
    return {x:x,y:y,value:[sue.STYLE,w,1,theme.fishy.sul,'~']}
}
defs = `f = (x) -> x
o = foo: (a b) -> a
x.map (t) -> t
g = () -> 1
h = (r=f()) -> r
k = (a) -> (b) -> b`
lists = `f a, 'x,y' b
g = (a, b=1) -> a
l = [1, f(2, 3)]`
toExport["fishy"] = async function ()
{
    await section("smell finds separator commas", async function ()
    {
        smelly = fishy.smell(lists,{rules:['comma']})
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
        compare(where(fishy.smell(lists,{lines:[1,1],rules:['comma']}).hits),[['comma',6,1]])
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
    await section("temp names that follow the columns don't count as a change", async function ()
    {
        compare(fishy.floss('f = (a) -> a.b ? 1').text,'f = a -> a.b ? 1')
        compare(fishy.floss('f = (a, b) -> (a.b ? 1) + (b.c ? 2)').text,'f = a b -> (a.b ? 1) + (b.c ? 2)')
        compare(fishy.js('x = a ? b\ny = c ? d') === fishy.js('x = c ? d\ny = a ? b'),false)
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
    await section("brackets around definition parameters", async function ()
    {
        compare(spans(fishy.smell(defs,{rules:['bracket']}).hits),[[[4,0],[6,0]],[[9,1],[13,1]],[[4,5],[6,5]]])
        compare(fishy.floss(defs).text,`f = x -> x
o = foo: a b -> a
x.map (t) -> t
g = () -> 1
h = (r=f()) -> r
k = a -> (b) -> b`)
        method = "■C\n    @func: (a b) ->\n        a"
        compare(spans(fishy.smell(method).hits),[[[11,1],[15,1]]])
        compare(fishy.floss(method).text,"■C\n    @func: a b ->\n        a")
    })
    await section("brackets and commas floss together", async function ()
    {
        compare(where(fishy.smell('o = foo: (a, b) -> a').hits),[['bracket',9,0],['comma',11,0]])
        compare(fishy.floss('o = foo: (a, b) -> a').text,'o = foo: a b -> a')
        compare(fishy.floss('o = foo: (a,b) -> a').text,'o = foo: a b -> a')
    })
    await section("every span of a hit squiggles and is found", async function ()
    {
        hits = fishy.smell('f = (x) -> x').hits
        compare(fishy.sul(hits),[sul(4,0),sul(6,0)])
        compare(fishy.smell('f = (x) -> x',{at:[7,0]}).hits.length,1)
        compare(fishy.smell('f = (x) -> x',{at:[5,0]}).hits.length,1)
        compare(fishy.smell('f = (x) -> x',{at:[3,0]}).hits.length,0)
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
    await section("floss removes both brackets in one step", async function ()
    {
        setup({lines:['f = (x, y) -> x'],ext:'kode',cursors:[[10,0]]})
        post.emit('fishy.floss')
        compare(state.getText(),'f = x, y -> x')
        post.emit('fishy.floss')
        post.emit('fishy.floss')
        compare(state.getText(),'f = x y -> x')
        state.undo()
        compare(state.getText(),'f = x, y -> x')
        state.undo()
        compare(state.getText(),'f = (x, y) -> x')
    })
}
toExport["fishy"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlzaHkuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvZmlzaHkua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQ21CLFlBQVo7O09BQ1ksVUFBVDtPQUFhLFdBQWI7T0FBa0IsV0FBbEI7O09BQ1MsVUFBUDs7T0FDTyxZQUFaO09BQWtCLFlBQWxCOztBQUVQLFNBQVMsSUFBSTtBQUNiLFFBQVMsT0FBTztBQUNoQixRQUFTLE9BQU87O0FBRWhCLGtCQUFROztXQUFRLEtBQUssY0FBSzs7Z0JBQU8sRUFBRSxLQUFLLEVBQUUsRUFBRSxFQUFFOzs7O0FBQzlDLGtCQUFROztXQUFRLEtBQUssY0FBSzs7ZUFBTSxFQUFFLE1BQU0sY0FBSzs7b0JBQU8sRUFBRSxFQUFFLEVBQUU7Ozs7O0FBQzFELGdCQUFRLEdBQUUsR0FBRSxJQUFFOztZQUFNLEVBQUUsRUFBRSxFQUFFLEVBQUUsT0FBTyxJQUFJLE1BQU0sRUFBRSxFQUFFLE1BQU0sTUFBTSxJQUFJOztBQUVqRSxPQUFPOzs7Ozs7QUFTUCxRQUFROzs7Ozs7O1FBVUEsU0FBUyxNQUFNLE1BQU0sT0FBTSxPQUFPO1FBRWQsUUFBcEIsTUFBTSxPQUFPLFFBQVcsUUFBUSxFQUFFLElBQUksUUFBUSxFQUFFLElBQUksUUFBUSxFQUFFLElBQUksUUFBUSxHQUFHO1FBQ3pELFFBQXBCLE9BQU8sTUFBZTs7OztRQVFQLFFBSmYsTUFBTSxNQUFNOzt1QkFJSDs7OztRQVFNLFFBSmYsTUFBTSxNQUFNOzs0QkFJSDs7OztRQVFPLFFBSmhCLE1BQU0sTUFBTSxNQUFNOzt1QkFJVCxRQUFXLFFBQVEsRUFBRSxJQUFJLFFBQVEsRUFBRSxJQUFJLFFBQVEsR0FBRzs7OztRQUlsQixRQUF6QyxNQUFNLE1BQU0sdUJBQXVCLEtBQVE7Ozs7UUFJaUIsUUFBNUQsTUFBTSxNQUFNLE1BQU0sT0FBTSxPQUFPLEVBQUUsR0FBRyxPQUFPLFdBQVUsUUFBVyxRQUFRLEVBQUU7Ozs7UUFJMUUsVUFBVSxNQUFNLE1BQU07UUFFTCxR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
