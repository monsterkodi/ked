var toExport = {}
var data, load, n, ranges, style, w

import belt from "../edit/tool/belt.js"
import sue from "../edit/tool/sue.js"

import state from "../edit/state.js"

w = new state({cols:20,rows:10},'wraprange')
w.wrappable = true

load = function (text)
{
    w.loadLines(belt.linesForText(text))
    return w.setWrapRanges([])
}

ranges = function ()
{
    return w.wrap.ranges
}
toExport["wrap ranges"] = async function ()
{
    await section("toggle lines", async function ()
    {
        load('a\nb\nc\nd')
        w.setCursors([[0,1]])
        w.toggleWrap()
        compare(ranges(),[[1,1]])
        w.setCursors([[0,2]])
        w.toggleWrap()
        compare(ranges(),[[1,2]])
        w.setCursors([[0,1]])
        w.toggleWrap()
        compare(ranges(),[[2,2]])
        w.setCursors([[0,0],[0,3]])
        w.toggleWrap()
        compare(ranges(),[[0,0],[2,3]])
        w.selectAllLines()
        w.toggleWrap()
        compare(ranges(),[[0,3]])
    })
    await section("toggle all", async function ()
    {
        load('a\nb\nc\nd')
        w.toggleWrapAll()
        compare(ranges(),[[0,3]])
        w.toggleWrapAll()
        compare(ranges(),[])
        w.setWrapRanges([[1,1]])
        w.toggleWrapAll()
        compare(ranges(),[[0,3]])
    })
    await section("word mode", async function ()
    {
        compare(w.wrap.word,true)
        w.toggleWrapWord()
        compare(w.wrap.word,false)
        w.toggleWrapWord()
        compare(w.wrap.word,true)
    })
    await section("edits", async function ()
    {
        load('a\nb\nc\nd')
        w.toggleWrapAll()
        w.setCursors([[1,3]])
        w.insert('\n')
        compare(ranges(),[[0,4]])
        load('a\nb\nc\nd')
        w.setWrapRanges([[1,2]])
        w.setCursors([[0,0]])
        w.insert('\n')
        compare(ranges(),[[2,3]])
        load('a\nbb\nc\nd')
        w.setWrapRanges([[1,1]])
        w.setCursors([[1,1]])
        w.insert('\n')
        compare(ranges(),[[1,2]])
        load('a\nb\nc\nd')
        w.setWrapRanges([[1,1]])
        w.setCursors([[1,0]])
        w.insert('\n')
        compare(ranges(),[[2,2]])
        load('a\nb\nc\nd')
        w.setWrapRanges([[1,1]])
        w.selectLine(1)
        w.deleteSelection()
        compare(ranges(),[])
        load('a\nb\nc\nd')
        w.setWrapRanges([[1,1]])
        w.setCursors([[0,1]])
        w.joinLines()
        compare(ranges(),[[1,1]])
        load('a\nb\nc\nd')
        w.setWrapRanges([[1,1]])
        w.setCursors([[0,0]])
        w.joinLines()
        compare(ranges(),[])
    })
    await section("undo keeps ranges", async function ()
    {
        load('a\nb\nc\nd')
        w.setCursors([[0,0]])
        w.insert('x')
        w.toggleWrapAll()
        w.undo()
        compare(ranges(),[[0,3]])
        w.redo()
        compare(ranges(),[[0,3]])
        load('a\nb\nc\nd')
        w.toggleWrapAll()
        w.setCursors([[1,3]])
        w.insert('\n')
        w.undo()
        compare(ranges(),[[0,3]])
        w.redo()
        compare(ranges(),[[0,4]])
    })
    await section("sue markers", async function ()
    {
        load('a\nb\nc\nd')
        w.setWrapRanges([[1,2]])
        compare(w.wrapAreas(),[{x:0,y:1,value:[sue.WRAP,-1,2]}])
        style = {x:0,y:0,value:[sue.STYLE,1,1,'b']}
        w.loadSue([style,{x:0,y:3,value:[sue.WRAP,-1,1]}])
        compare(ranges(),[[3,3]])
        compare(w.s.sue,[style])
        w.setWrapRanges([[0,1],[3,3]])
        data = sue.desue(sue.ensue('a\nb\nc\nd',w.wrapAreas()))
        compare(data.text,'a\nb\nc\nd')
        w.loadSue(data.sue)
        compare(ranges(),[[0,1],[3,3]])
    })
    await section("feature", async function ()
    {
        n = new state({cols:20,rows:10},'nowrap')
        n.loadLines(belt.linesForText('a\nb'))
        n.toggleWrapAll()
        compare(n.wrap.ranges,[])
        compare(ked.editor.state.wrappable,true)
    })
}
toExport["wrap ranges"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid3JhcHJhbmdlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L3dyYXByYW5nZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FBbUIsV0FBUDtPQUFZLFVBQVo7O09BQ08sWUFBWjs7QUFFUCxRQUFRLE9BQU8sS0FBSyxHQUFHLEtBQUssSUFBSTtBQUNoQyxFQUFFLFlBQVk7O0FBRWQsaUJBQU87O0lBQ0gsRUFBRSxVQUFVLEtBQUssYUFBYTtXQUM5QixFQUFFOzs7QUFFTjs7V0FBWSxFQUFFLEtBQUs7Ozs7OztRQU1YLEtBQUs7UUFFTCxFQUFFLGFBQWEsRUFBRTtRQUNqQixFQUFFO1FBQ08sUUFBVCxXQUFhLEVBQUU7UUFFZixFQUFFLGFBQWEsRUFBRTtRQUNqQixFQUFFO1FBQ08sUUFBVCxXQUFhLEVBQUU7UUFFZixFQUFFLGFBQWEsRUFBRTtRQUNqQixFQUFFO1FBQ08sUUFBVCxXQUFhLEVBQUU7UUFFZixFQUFFLGFBQWEsRUFBRSxJQUFJLEVBQUU7UUFDdkIsRUFBRTtRQUNPLFFBQVQsV0FBYSxFQUFFLElBQUksRUFBRTtRQUVyQixFQUFFO1FBQ0YsRUFBRTtRQUNPLFFBQVQsV0FBYSxFQUFFOzs7O1FBSWYsS0FBSztRQUVMLEVBQUU7UUFDTyxRQUFULFdBQWEsRUFBRTtRQUVmLEVBQUU7UUFDTyxRQUFUO1FBRUEsRUFBRSxnQkFBZ0IsRUFBRTtRQUNwQixFQUFFO1FBQ08sUUFBVCxXQUFhLEVBQUU7Ozs7UUFJSCxRQUFaLEVBQUUsS0FBSyxLQUFPO1FBQ2QsRUFBRTtRQUNVLFFBQVosRUFBRSxLQUFLLEtBQU87UUFDZCxFQUFFO1FBQ1UsUUFBWixFQUFFLEtBQUssS0FBTzs7OztRQUlkLEtBQUs7UUFDTCxFQUFFO1FBQ0YsRUFBRSxhQUFhLEVBQUU7UUFDakIsRUFBRSxPQUFPO1FBQ0EsUUFBVCxXQUFhLEVBQUU7UUFFZixLQUFLO1FBQ0wsRUFBRSxnQkFBZ0IsRUFBRTtRQUNwQixFQUFFLGFBQWEsRUFBRTtRQUNqQixFQUFFLE9BQU87UUFDQSxRQUFULFdBQWEsRUFBRTtRQUVmLEtBQUs7UUFDTCxFQUFFLGdCQUFnQixFQUFFO1FBQ3BCLEVBQUUsYUFBYSxFQUFFO1FBQ2pCLEVBQUUsT0FBTztRQUNBLFFBQVQsV0FBYSxFQUFFO1FBRWYsS0FBSztRQUNMLEVBQUUsZ0JBQWdCLEVBQUU7UUFDcEIsRUFBRSxhQUFhLEVBQUU7UUFDakIsRUFBRSxPQUFPO1FBQ0EsUUFBVCxXQUFhLEVBQUU7UUFFZixLQUFLO1FBQ0wsRUFBRSxnQkFBZ0IsRUFBRTtRQUNwQixFQUFFLFdBQVc7UUFDYixFQUFFO1FBQ08sUUFBVDtRQUVBLEtBQUs7UUFDTCxFQUFFLGdCQUFnQixFQUFFO1FBQ3BCLEVBQUUsYUFBYSxFQUFFO1FBQ2pCLEVBQUU7UUFDTyxRQUFULFdBQWEsRUFBRTtRQUVmLEtBQUs7UUFDTCxFQUFFLGdCQUFnQixFQUFFO1FBQ3BCLEVBQUUsYUFBYSxFQUFFO1FBQ2pCLEVBQUU7UUFDTyxRQUFUOzs7O1FBSUEsS0FBSztRQUNMLEVBQUUsYUFBYSxFQUFFO1FBQ2pCLEVBQUUsT0FBTztRQUNULEVBQUU7UUFDRixFQUFFO1FBQ08sUUFBVCxXQUFhLEVBQUU7UUFDZixFQUFFO1FBQ08sUUFBVCxXQUFhLEVBQUU7UUFFZixLQUFLO1FBQ0wsRUFBRTtRQUNGLEVBQUUsYUFBYSxFQUFFO1FBQ2pCLEVBQUUsT0FBTztRQUNULEVBQUU7UUFDTyxRQUFULFdBQWEsRUFBRTtRQUNmLEVBQUU7UUFDTyxRQUFULFdBQWEsRUFBRTs7OztRQUlmLEtBQUs7UUFDTCxFQUFFLGdCQUFnQixFQUFFO1FBQ04sUUFBZCxFQUFFLGNBQWdCLEVBQUUsRUFBRSxFQUFFLEVBQUUsT0FBTyxJQUFJLEtBQUssR0FBRztRQUU3QyxTQUFTLEVBQUUsRUFBRSxFQUFFLEVBQUUsT0FBTyxJQUFJLE1BQU0sRUFBRSxFQUFFO1FBQ3RDLEVBQUUsU0FBUyxPQUFPLEVBQUUsRUFBRSxFQUFFLEVBQUUsT0FBTyxJQUFJLEtBQUssR0FBRztRQUNwQyxRQUFULFdBQWEsRUFBRTtRQUNQLFFBQVIsRUFBRSxFQUFFLEtBQU87UUFFWCxFQUFFLGdCQUFnQixFQUFFLElBQUksRUFBRTtRQUMxQixPQUFPLElBQUksTUFBTSxJQUFJLE1BQU0sYUFBYSxFQUFFO1FBQ2hDLFFBQVYsS0FBSyxLQUFPO1FBQ1osRUFBRSxRQUFRLEtBQUs7UUFDTixRQUFULFdBQWEsRUFBRSxJQUFJLEVBQUU7Ozs7UUFJckIsUUFBUSxPQUFPLEtBQUssR0FBRyxLQUFLLElBQUk7UUFDaEMsRUFBRSxVQUFVLEtBQUssYUFBYTtRQUM5QixFQUFFO1FBQ1ksUUFBZCxFQUFFLEtBQUs7UUFFb0IsUUFBM0IsSUFBSSxPQUFPLE1BQU0sVUFBWSJ9
//# sourceURL=../../../kode/ked/test/wraprange.kode
