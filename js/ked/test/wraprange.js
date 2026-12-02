var toExport = {}
var data, editor, n, setup, state, style

import sue from "../edit/tool/sue.js"

editor = ked.editor
setup = editor.setup
state = editor.state
toExport["wrap ranges"] = async function ()
{
    await section("toggle lines", async function ()
    {
        setup({lines:['a','b','c','d'],cursors:[[0,1]]})
        state.toggleWrap()
        compare(state.wrap.ranges,[[1,1]])
        state.setCursors([[0,2]])
        state.toggleWrap()
        compare(state.wrap.ranges,[[1,2]])
        state.setCursors([[0,1]])
        state.toggleWrap()
        compare(state.wrap.ranges,[[2,2]])
        state.setCursors([[0,0],[0,3]])
        state.toggleWrap()
        compare(state.wrap.ranges,[[0,0],[2,3]])
        state.selectAllLines()
        state.toggleWrap()
        compare(state.wrap.ranges,[[0,3]])
    })
    await section("toggle all", async function ()
    {
        setup({lines:['a','b','c','d']})
        state.toggleWrapAll()
        compare(state.wrap.ranges,[[0,3]])
        state.toggleWrapAll()
        compare(state.wrap.ranges,[])
        setup({wrap:[[1,1]]})
        state.toggleWrapAll()
        compare(state.wrap.ranges,[[0,3]])
    })
    await section("word mode", async function ()
    {
        setup({lines:['a']})
        compare(state.wrap.word,true)
        state.toggleWrapWord()
        compare(state.wrap.word,false)
        setup({word:false})
        compare(state.wrap.word,false)
        setup({lines:['a']})
        compare(state.wrap.word,true)
    })
    await section("edits", async function ()
    {
        setup({lines:['a','b','c','d'],wrap:true,cursors:[[1,3]]})
        state.insert('\n')
        compare(state.wrap.ranges,[[0,4]])
        setup({lines:['a','b','c','d'],wrap:[[1,2]],cursors:[[0,0]]})
        state.insert('\n')
        compare(state.wrap.ranges,[[2,3]])
        setup({lines:['a','bb','c','d'],wrap:[[1,1]],cursors:[[1,1]]})
        state.insert('\n')
        compare(state.wrap.ranges,[[1,2]])
        setup({lines:['a','b','c','d'],wrap:[[1,1]],cursors:[[1,0]]})
        state.insert('\n')
        compare(state.wrap.ranges,[[2,2]])
        setup({lines:['a','b','c','d'],wrap:[[1,1]]})
        state.selectLine(1)
        state.deleteSelection()
        compare(state.wrap.ranges,[])
        setup({lines:['a','b','c','d'],wrap:[[1,1]],cursors:[[0,1]]})
        state.joinLines()
        compare(state.wrap.ranges,[[1,1]])
        setup({lines:['a','b','c','d'],wrap:[[1,1]],cursors:[[0,0]]})
        state.joinLines()
        compare(state.wrap.ranges,[])
    })
    await section("undo keeps ranges", async function ()
    {
        setup({lines:['a','b','c','d'],cursors:[[0,0]]})
        state.insert('x')
        state.toggleWrapAll()
        state.undo()
        compare(state.wrap.ranges,[[0,3]])
        state.redo()
        compare(state.wrap.ranges,[[0,3]])
        setup({lines:['a','b','c','d'],wrap:true,cursors:[[1,3]]})
        state.insert('\n')
        state.undo()
        compare(state.wrap.ranges,[[0,3]])
        state.redo()
        compare(state.wrap.ranges,[[0,4]])
    })
    await section("sue markers", async function ()
    {
        setup({lines:['a','b','c','d'],wrap:[[1,2]]})
        compare(state.wrapAreas(),[{x:0,y:1,value:[sue.WRAP,-1,2]}])
        style = {x:0,y:0,value:[sue.STYLE,1,1,'b']}
        state.loadSue([style,{x:0,y:3,value:[sue.WRAP,-1,1]}])
        compare(state.wrap.ranges,[[3,3]])
        compare(state.s.sue,[style])
        setup({wrap:[[0,1],[3,3]]})
        data = sue.desue(sue.ensue('a\nb\nc\nd',state.wrapAreas()))
        compare(data.text,'a\nb\nc\nd')
        state.loadSue(data.sue)
        compare(state.wrap.ranges,[[0,1],[3,3]])
    })
    await section("feature", async function ()
    {
        compare(state.wrappable,true)
        n = ked.quicky.choices.state
        compare(n.wrappable,false)
        n.toggleWrapAll()
        compare(n.wrap.ranges,[])
    })
}
toExport["wrap ranges"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid3JhcHJhbmdlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L3dyYXByYW5nZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FBbUIsVUFBUDs7QUFFWixTQUFTLElBQUk7QUFDYixRQUFTLE9BQU87QUFDaEIsUUFBUyxPQUFPOzs7OztRQU1SLE9BQU0sT0FBTyxJQUFJLElBQUksSUFBSSxLQUFLLFVBQVUsRUFBRTtRQUUxQyxNQUFNO1FBQ1ksUUFBbEIsTUFBTSxLQUFLLFNBQVcsRUFBRTtRQUV4QixNQUFNLGFBQWEsRUFBRTtRQUNyQixNQUFNO1FBQ1ksUUFBbEIsTUFBTSxLQUFLLFNBQVcsRUFBRTtRQUV4QixNQUFNLGFBQWEsRUFBRTtRQUNyQixNQUFNO1FBQ1ksUUFBbEIsTUFBTSxLQUFLLFNBQVcsRUFBRTtRQUV4QixNQUFNLGFBQWEsRUFBRSxJQUFJLEVBQUU7UUFDM0IsTUFBTTtRQUNZLFFBQWxCLE1BQU0sS0FBSyxTQUFXLEVBQUUsSUFBSSxFQUFFO1FBRTlCLE1BQU07UUFDTixNQUFNO1FBQ1ksUUFBbEIsTUFBTSxLQUFLLFNBQVcsRUFBRTs7OztRQUl4QixPQUFNLE9BQU8sSUFBSSxJQUFJLElBQUk7UUFFekIsTUFBTTtRQUNZLFFBQWxCLE1BQU0sS0FBSyxTQUFXLEVBQUU7UUFFeEIsTUFBTTtRQUNZLFFBQWxCLE1BQU0sS0FBSztRQUVYLE9BQU0sT0FBTyxFQUFFO1FBRWYsTUFBTTtRQUNZLFFBQWxCLE1BQU0sS0FBSyxTQUFXLEVBQUU7Ozs7UUFJeEIsT0FBTSxPQUFPO1FBRUcsUUFBaEIsTUFBTSxLQUFLLEtBQU87UUFDbEIsTUFBTTtRQUNVLFFBQWhCLE1BQU0sS0FBSyxLQUFPO1FBRWxCLE9BQU0sS0FBSztRQUNLLFFBQWhCLE1BQU0sS0FBSyxLQUFPO1FBRWxCLE9BQU0sT0FBTztRQUNHLFFBQWhCLE1BQU0sS0FBSyxLQUFPOzs7O1FBSWxCLE9BQU0sT0FBTyxJQUFJLElBQUksSUFBSSxLQUFLLEtBQUssS0FBSyxVQUFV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
//# sourceURL=../../../kode/ked/test/wraprange.kode
