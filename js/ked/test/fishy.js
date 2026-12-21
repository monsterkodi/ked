var toExport = {}
var broken, cr, cx, defs, editor, flossed, hits, i, jumps, kept, lists, method, setup, smelly, state, tern, wide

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

function where (hits)
{
    return hits.map(function (h)
    {
        return [h.rule,h.x,h.y]
    })
}

function spans (hits)
{
    return hits.map(function (h)
    {
        return h.spans.map(function (s)
        {
            return [s.x,s.y]
        })
    })
}

function sul (x, y, w = 1)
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
    await section("doubled brackets don't count as a change", async function ()
    {
        compare(fishy.js('x = (a ? b : c)') === fishy.js('x = a ? b : c'),true)
        compare(fishy.js('x = (a + b) * c') === fishy.js('x = a + b * c'),false)
        compare(fishy.js("x = '((a))'") === fishy.js("x = '(a)'"),false)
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
        compare(spans(fishy.smell(defs,{rules:['bracket']}).hits),[[[4,0],[6,0]],[[4,5],[6,5]]])
        compare(fishy.floss(defs).text,`f = x -> x
o = foo: (a b) -> a
x.map (t) -> t
g = () -> 1
h = (r=f()) -> r
k = a -> (b) -> b`)
        method = "■C\n    @func: (a b) ->\n        a"
        compare(spans(fishy.smell(method).hits),[[[11,1],[15,1]]])
        compare(fishy.floss(method).text,"■C\n    @func: a b ->\n        a")
        compare(spans(fishy.smell("class C\n    m: (a) -> a").hits),[[[7,1],[9,1]]])
        compare(spans(fishy.smell("export ->\n    m: (a) => a").hits),[[[7,1],[9,1]]])
        compare(fishy.floss("export ->\n    m: (a b) =>\n        a").text,"export ->\n    m: a b =>\n        a")
    })
    await section("brackets of functions in dictionaries are kept", async function ()
    {
        compare(fishy.smell("post.emit 'p' text:f cb: (res) => res",{rules:['bracket']}).hits,[])
        compare(fishy.smell("export ->\n    m: x =>\n        f cb: (r) -> r",{rules:['bracket']}).hits,[])
        compare(fishy.smell("export ->\n    x = 1\n    o = m: (a) -> a",{rules:['bracket']}).hits,[])
    })
    await section("ternaries in dictionary values get brackets", async function ()
    {
        tern = "f { kind: after ? 'a' : 'b' shapes: g() }"
        hits = fishy.smell(tern).hits
        compare(where(hits),[['ternary',10,0]])
        compare(fishy.sul(hits),[sul(10,0,17)])
        compare(fishy.floss(tern).text,"f { kind: (after ? 'a' : 'b') shapes: g() }")
        compare(fishy.floss("o = kind: a ? 1 : 2 s: 1").text,"o = kind: (a ? 1 : 2) s: 1")
        compare(fishy.floss("f { kind: a ? g(1, 2) : 3 }").text,"f { kind: (a ? g(1 2) : 3) }")
        compare(fishy.smell("f { kind: (after ? 'a' : 'b') }").hits,[])
        compare(fishy.smell("x = after ? 'a' : 'b'").hits,[])
        compare(fishy.smell("f after ? 'a' : 'b'").hits,[])
    })
    await section("brackets and commas floss together", async function ()
    {
        compare(where(fishy.smell("■C\n    foo: (a, b) -> a").hits),[['bracket',9,1],['comma',11,1]])
        compare(fishy.floss("■C\n    foo: (a, b) -> a").text,"■C\n    foo: a b -> a")
        compare(fishy.floss("■C\n    foo: (a,b) -> a").text,"■C\n    foo: a b -> a")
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
    await section("sul squiggles the smells of the editor", async function ()
    {
        setup({lines:['f a, b','g c'],ext:'kode'})
        compare(state.s.sul,[])
        post.emit('fishy.sul')
        compare(state.s.sul,[sul(3,0)])
        editor.draw()
        ;[cx,cr] = editor.posCell(3,0)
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
    await section("sul jumps through the hits after the main cursor", async function ()
    {
        setup({lines:['f a, b, c','g 1, 2'],ext:'kode',cursors:[[0,0]]})
        jumps = []
        for (i = 0; i < 4; i++)
        {
            post.emit('fishy.sul')
            jumps.push(state.mainCursor())
        }
        compare(jumps,[[4,0],[7,0],[4,1],[4,0]])
        state.setCursors([[5,0]])
        post.emit('fishy.sul')
        compare(state.mainCursor(),[7,0])
        state.setCursors([[6,0]])
        post.emit('fishy.sul')
        compare(state.mainCursor(),[7,0])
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
        setup({lines:['f = (x, y) -> x'],ext:'kode',cursors:[[0,0]]})
        post.emit('fishy.floss')
        compare(state.mainCursor(),[10,0])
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
    await section("floss brackets the ternary around the cursor", async function ()
    {
        setup({lines:["f { kind: after ? 'a' : 'b' }"],ext:'kode',cursors:[[0,0]]})
        post.emit('fishy.sul')
        compare(state.mainCursor(),[27,0])
        state.setCursors([[0,0]])
        post.emit('fishy.floss')
        compare(state.mainCursor(),[27,0])
        state.setCursors([[20,0]])
        post.emit('fishy.floss')
        compare(state.getText(),"f { kind: (after ? 'a' : 'b') }")
        compare(state.s.sul,[])
        state.undo()
        compare(state.getText(),"f { kind: after ? 'a' : 'b' }")
        setup({lines:["f { k: a ? 1 : 2 m: b ? 3 : 4 }"],cursors:[[7,0]]})
        post.emit('fishy.sul')
        compare(state.s.sul,[sul(7,0,9),sul(20,0,9)])
        state.setCursors([[7,0]])
        post.emit('fishy.floss')
        compare(state.getText(),"f { k: (a ? 1 : 2) m: b ? 3 : 4 }")
        compare(state.s.sul,[sul(22,0,9)])
    })
    await section("cleanup", async function ()
    {
        ked.newFile()
    })
}
toExport["fishy"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlzaHkuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvZmlzaHkua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQ21CLFlBQVo7O09BQ1ksVUFBVDtPQUFhLFdBQWI7T0FBa0IsV0FBbEI7O09BQ1MsVUFBUDs7T0FDTyxZQUFaO09BQWtCLFlBQWxCOztBQUVQLFNBQVMsSUFBSTtBQUNiLFFBQVMsT0FBTztBQUNoQixRQUFTLE9BQU87O1NBRWhCLE9BQVE7O1dBQVEsS0FBSyxjQUFLOztnQkFBTyxFQUFFLEtBQUssRUFBRSxFQUFFLEVBQUU7Ozs7U0FDOUMsT0FBUTs7V0FBUSxLQUFLLGNBQUs7O2VBQU0sRUFBRSxNQUFNLGNBQUs7O29CQUFPLEVBQUUsRUFBRSxFQUFFOzs7OztTQUMxRCxLQUFRLEdBQUUsR0FBRSxJQUFFOztZQUFNLEVBQUUsRUFBRSxFQUFFLEVBQUUsT0FBTyxJQUFJLE1BQU0sRUFBRSxFQUFFLE1BQU0sTUFBTSxJQUFJOztBQUVqRSxPQUFPOzs7Ozs7QUFTUCxRQUFROzs7Ozs7O1FBVUEsU0FBUyxNQUFNLE1BQU0sT0FBTSxPQUFPO1FBRWQsUUFBcEIsTUFBTSxPQUFPLFFBQVcsUUFBUSxFQUFFLElBQUksUUFBUSxFQUFFLElBQUksUUFBUSxFQUFFLElBQUksUUFBUSxHQUFHO1FBQ3pELFFBQXBCLE9BQU8sTUFBZTs7OztRQVFQLFFBSmYsTUFBTSxNQUFNOzt1QkFJSDs7OztRQVFNLFFBSmYsTUFBTSxNQUFNOzs0QkFJSDs7OztRQVFPLFFBSmhCLE1BQU0sTUFBTSxNQUFNOzt1QkFJVCxRQUFXLFFBQVEsRUFBRSxJQUFJLFFBQVEsRUFBRSxJQUFJLFFBQVEsR0FBRzs7OztRQUlsQixRQUF6QyxNQUFNLE1BQU0sdUJBQXVCLEtBQVE7Ozs7UUFJaUIsUUFBNUQsTUFBTSxNQUFNLE1BQU0sT0FBTSxPQUFPLEVBQUUsR0FBRyxPQUFPLFdBQVUsUUFBVyxRQUFRLEVBQUU7Ozs7UUFJMUUsVUFBVSxNQUFNLE1BQU07UUFFTCxRQUFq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
