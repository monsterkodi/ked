var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}}

var a, b, completing, e, editorFor, h, hed, lines, posl, result, rngs, typed, words

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let immutable = kxk.immutable

import harness from "../util/harness.js"

import editor from "../edit/editor.js"

import belt from "../edit/tool/belt.js"

import color from "../theme/color.js"
import theme from "../theme/theme.js"


hed = function (cols = 40, rows = 10, ext = 'md', feats = [])
{
    var e, h

    h = new harness
    e = new editor(h.screen,'editor',feats)
    e.layout(0,0,cols,rows)
    e.state.syntax.setExt(ext)
    e.state.applyScales({enable:true,md:{h1:3,h2:2}})
    e.grabFocus()
    return [h,e]
}

completing = function (lines, x, y)
{
    var e, h

    ;[h,e] = hed(40,10,'txt',['complete'])
    e.state.loadLines(lines)
    e.state.setMainCursor(x,y)
    return [h,e]
}

typed = function (h, e, keys)
{
    var key

    var list = _k_.list(keys.split(' '))
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        key = list[_a_]
        h.key(e,key,((key.length === 1 ? key : '')))
    }
    e.draw()
    return h.row(e.state.mainCursor()[1]).trim()
}

editorFor = function (lines)
{
    var e, h

    h = new harness({cols:30,rows:9})
    e = new editor(h.screen,'test_editor_syntax_color',[])
    e.state.syntax.ext = 'kode'
    e.state.loadLines(lines)
    return e
}
toExport["edit"] = async function ()
{
    await section("delete cursor line", async function ()
    {
        ;[h,e] = hed()
        e.state.loadLines(['line a','','','line d'])
        h.key(e,'down')
        compare(e.state.mainCursor()[1],1)
        h.key(e,'cmd+x')
        compare(e.state.mainCursor()[1],1)
        compare(kseg.str(e.state.s.lines),"line a\n\nline d")
    })
    await section("select", async function ()
    {
        ;[h,e] = hed()
        e.state.loadLines(['','line b','line c','line d'])
        h.key(e,'shift+down')
        compare(e.state.mainCursor()[1],1)
        compare(e.state.s.selections,[[0,0,0,1]])
        h.key(e,'shift+down')
        compare(e.state.mainCursor()[1],2)
        compare(e.state.s.selections,[[0,0,0,2]])
        h.key(e,'shift+down')
        compare(e.state.mainCursor()[1],3)
        compare(e.state.s.selections,[[0,0,0,3]])
    })
    await section("ascii header", async function ()
    {
        ;[h,e] = hed()
        e.state.loadLines(['x = y'])
        e.state.setCursors([[2,0]])
        h.key(e,'ctrl+3')
        compare(kseg.str(e.state.s.lines),'x = y')
        compare(e.state.mainCursor(),[2,0])
    })
    await section("selection", async function ()
    {
        ;[h,e] = hed()
        e.state.loadLines(['abcdef'])
        e.state.setCursors([[2,0]])
        e.state.setSelections([[0,0,2,0]])
        h.screen.init()
        e.draw()
        compare(h.screen.c[0][0].mark,'selection')
        compare(h.screen.c[0][1].mark,'selection')
        compare(h.screen.c[0][2].mark,'main')
        compare((!_k_.empty(h.screen.c[0][3].mark)),false)
        e.state.loadLines(['abcdef','','ghijkl','mnopqr'])
        e.state.setCursors([[4,3]])
        e.state.setSelections([[0,0,4,3]])
        h.screen.init()
        e.draw()
        compare(h.screen.c[0][0].mark,'selection')
        compare(h.screen.c[2][0].mark,'selection')
        compare(h.screen.c[3][0].mark,'selection')
        compare(h.screen.c[3][3].mark,'selection')
        compare(h.screen.c[3][4].mark,'main')
    })
    await section("highlight cells", async function ()
    {
        ;[h,e] = hed()
        e.state.loadLines(['abcdef'])
        e.state.setHighlights([[0,0,3,0]])
        e.state.setCursors([[5,0]])
        h.screen.init()
        e.draw()
        compare(h.screen.c[0][0].mark,'highlight')
        compare(h.screen.c[0][2].mark,'highlight')
        compare((!_k_.empty(h.screen.c[0][3].mark)),false)
    })
    await section("toggleCommentTypesInLineRangesAtIndices", async function ()
    {
        lines = belt.seglsForText(`code = true
# comment
# a
code = 'yes' # trailing`)
        result = belt.seglsForText(`code = true
###
comment
a
###
code = 'yes' # trailing`)
    })
    await section("deleteLineRangesAndAdjustPositions", async function ()
    {
        lines = belt.seglsForText(`1234567890
abcdefghij`)
        compare(belt.deleteLineRangesAndAdjustPositions(lines,[[5,0,5,0]],[[5,1]]),[lines,[[5,1]]])
        compare(belt.deleteLineRangesAndAdjustPositions(lines,[[5,0,6,0]],[[5,1]]),[[kseg('123457890'),kseg('abcdefghij')],[[5,1]]])
        compare(belt.deleteLineRangesAndAdjustPositions(lines,[[5,0,5,1]],[[5,1]]),[[kseg('12345fghij')],[[5,0]]])
        compare(belt.deleteLineRangesAndAdjustPositions(lines,[[0,1,1,1]],[[0,1]]),[[kseg('1234567890'),kseg('bcdefghij')],[[0,1]]])
        compare(belt.deleteLineRangesAndAdjustPositions(lines,[[5,0,3,1]],[[3,1]]),[[kseg('12345defghij')],[[5,0]]])
        compare(belt.deleteLineRangesAndAdjustPositions(lines,[[3,0,5,1]],[[3,1]]),[[kseg('123fghij')],[[3,0]]])
        lines = belt.seglsForText(`line 1
line 2
line 3`)
        compare(belt.deleteLineRangesAndAdjustPositions(lines,[[0,0,6,1]],[[6,0],[6,1]]),[[kseg('line 3')],[[0,0]]])
        compare(belt.deleteLineRangesAndAdjustPositions(lines,[[0,0,6,0]],[[0,0]],false),[[kseg(''),kseg('line 2'),kseg('line 3')],[[0,0]]])
    })
    await section("insertTextAtPositions", async function ()
    {
        await section("single spans", async function ()
        {
            lines = belt.seglsForText(`line 1
line 2`)
            compare(belt.insertTextAtPositions(lines,'',[[0,0]]),[kseg.segls('line 1\nline 2'),[[0,0]]])
            compare(belt.insertTextAtPositions(lines,'a ',[[0,0]]),[kseg.segls('a line 1\nline 2'),[[2,0]]])
            compare(belt.insertTextAtPositions(lines,'a ',[[0,0],[0,1]]),[kseg.segls('a line 1\na line 2'),[[2,0],[2,1]]])
            compare(belt.insertTextAtPositions(lines,'x',[[0,0],[2,0]]),[kseg.segls('xlixne 1\nline 2'),[[1,0],[4,0]]])
            compare(belt.insertTextAtPositions(lines,'x',[[0,0],[2,0],[6,0]]),[kseg.segls('xlixne 1x\nline 2'),[[1,0],[4,0],[9,0]]])
            compare(belt.insertTextAtPositions(lines,'z',[[0,0],[2,0],[6,0],[1,1],[2,1],[4,1]]),[kseg.segls('zlizne 1z\nlziznez 2'),[[1,0],[4,0],[9,0],[2,1],[4,1],[7,1]]])
            compare(belt.insertTextAtPositions(lines,'ｔ',[[0,0]]),[kseg.segls('ｔline 1\nline 2'),[[2,0]]])
            compare(belt.insertTextAtPositions(kseg.segls('ｔline 1\nline 2'),'ｔ',[[2,0]]),[kseg.segls('ｔｔline 1\nline 2'),[[4,0]]])
        })
        await section("multiple lines", async function ()
        {
            lines = belt.seglsForText(`line 1
line 2`)
            compare(belt.insertTextAtPositions(lines,'a\nb',[[0,0]]),[kseg.segls('a\nb\nline 1\nline 2'),[[0,2]]])
            compare(belt.insertTextAtPositions(lines,'a\nb',[[2,0]]),[kseg.segls('lia\nbne 1\nline 2'),[[1,1]]])
            compare(belt.insertTextAtPositions(lines,'a\nb',[[0,1]]),[kseg.segls('line 1\na\nb\nline 2'),[[0,3]]])
            compare(belt.insertTextAtPositions(lines,'a\n',[[0,1]]),[kseg.segls('line 1\na\nline 2'),[[0,2]]])
            lines = belt.seglsForText(`1234
5678`)
            compare(belt.insertTextAtPositions(lines,'X\nY',[[0,0],[0,1]]),[kseg.segls('X1234\nY5678'),[[1,0],[1,1]]])
            compare(belt.insertTextAtPositions(lines,'X\nY',[[0,0],[1,0],[2,0],[3,0]]),[kseg.segls('X1Y2X3Y4\n5678'),[[1,0],[3,0],[5,0],[7,0]]])
            compare(belt.insertTextAtPositions(lines,'@\n$\n%',[[0,0],[1,0],[2,0],[3,0]]),[kseg.segls('@1$2%3@4\n5678'),[[1,0],[3,0],[5,0],[7,0]]])
        })
        await section("newlines", async function ()
        {
            lines = belt.seglsForText(`line 1
line 2`)
            compare(belt.insertTextAtPositions(lines,'\n',[[2,0]]),[kseg.segls('li\nne 1\nline 2'),[[0,1]]])
            compare(belt.insertTextAtPositions(lines,'\n',[[6,0]]),[kseg.segls('line 1\n\nline 2'),[[0,1]]])
            compare(belt.insertTextAtPositions(lines,'\n',[[0,1]]),[kseg.segls('line 1\n\nline 2'),[[0,2]]])
            compare(belt.insertTextAtPositions(lines,'\n',[[2,1]]),[kseg.segls('line 1\nli\nne 2'),[[0,2]]])
            compare(belt.insertTextAtPositions(lines,'\n',[[6,1]]),[kseg.segls('line 1\nline 2\n'),[[0,2]]])
            compare(belt.insertTextAtPositions(lines,'\n',[[0,0],[0,1]]),[kseg.segls('\nline 1\n\nline 2'),[[0,1],[0,3]]])
            lines = belt.seglsForText(`◆1
◆2
◆3
◆4`)
            compare(belt.insertTextAtPositions(lines,'\n',[[1,0],[1,1],[1,2],[1,3]]),[kseg.segls('◆\n1\n◆\n2\n◆\n3\n◆\n4'),[[0,1],[0,3],[0,5],[0,7]]])
        })
        await section("into indented lines", async function ()
        {
            lines = belt.seglsForText(`◆1
    ◆2
        ◆3`)
            compare(belt.insertTextAtPositions(lines,'~!',[[4,1]]),[kseg.segls('◆1\n    ~!◆2\n        ◆3'),[[6,1]]])
            compare(belt.insertTextAtPositions(lines,'#{',[[2,2]]),[kseg.segls('◆1\n    ◆2\n  #{      ◆3'),[[4,2]]])
            compare(belt.insertTextAtPositions(lines,'\n',[[4,1]]),[kseg.segls('◆1\n    \n    ◆2\n        ◆3'),[[4,2]]])
            compare(belt.insertTextAtPositions(lines,'a\nb',[[4,1]]),[kseg.segls('◆1\n    a\n    b\n    ◆2\n        ◆3'),[[4,3]]])
        })
    })
    await section("insertSurroundAtRanges", async function ()
    {
        lines = belt.seglsForText(`line1
line2`)
        compare(belt.insertSurroundAtRanges(lines,[[1,0,3,0]],'}',['{','}']),[kseg.segls('l{in}e1\nline2'),[[5,0]]])
        compare(belt.insertSurroundAtRanges(lines,[[1,0,3,0],[1,1,3,1]],']',['[',']']),[kseg.segls('l[in]e1\nl[in]e2'),[[5,0],[5,1]]])
        compare(belt.insertSurroundAtRanges(lines,[[1,0,3,0]],'{',['{','}']),[kseg.segls('l{in}e1\nline2'),[[2,0]]])
        compare(belt.insertSurroundAtRanges(lines,[[1,0,3,0],[1,1,3,1]],'[',['[',']']),[kseg.segls('l[in]e1\nl[in]e2'),[[2,0],[2,1]]])
        compare(belt.insertSurroundAtRanges(lines,[[1,0,3,0]],'"',['"','"']),[kseg.segls('l"in"e1\nline2'),[[5,0]]])
        compare(belt.insertSurroundAtRanges(lines,[[1,0,3,0],[1,1,3,1]],'"',['"','"']),[kseg.segls('l"in"e1\nl"in"e2'),[[5,0],[5,1]]])
        compare(belt.insertSurroundAtRanges(lines,[[1,0,3,0]],"}",['#{','}']),[kseg.segls("l\#{in}e1\nline2"),[[6,0]]])
        compare(belt.insertSurroundAtRanges(lines,[[1,0,3,0]],"#",['#{','}']),[kseg.segls("l\#{in}e1\nline2"),[[3,0]]])
        compare(belt.insertSurroundAtRanges(lines,[[1,0,3,0],[1,1,3,1]],'"',['"','"']),[kseg.segls('l"in"e1\nl"in"e2'),[[5,0],[5,1]]])
    })
    await section("moveLineRangesAndPositionsAtIndicesInDirection", async function ()
    {
        lines = immutable(['a','b','c'])
        rngs = immutable([])
        posl = immutable([])
        compare(belt.moveLineRangesAndPositionsAtIndicesInDirection(lines,rngs,posl,[1],'down'),[['a','c','b'],[],[]])
        compare(belt.moveLineRangesAndPositionsAtIndicesInDirection(lines,rngs,posl,[2],'down'),[['a','b','c'],[],[]])
        compare(belt.moveLineRangesAndPositionsAtIndicesInDirection(lines,rngs,posl,[1,2],'down'),[['a','b','c'],[],[]])
        compare(belt.moveLineRangesAndPositionsAtIndicesInDirection(lines,rngs,posl,[0,2],'down'),[['a','b','c'],[],[]])
        compare(belt.moveLineRangesAndPositionsAtIndicesInDirection(lines,rngs,posl,[1],'up'),[['b','a','c'],[],[]])
        compare(belt.moveLineRangesAndPositionsAtIndicesInDirection(lines,rngs,posl,[2],'up'),[['a','c','b'],[],[]])
        compare(belt.moveLineRangesAndPositionsAtIndicesInDirection(lines,rngs,posl,[1,2],'up'),[['b','c','a'],[],[]])
        compare(belt.moveLineRangesAndPositionsAtIndicesInDirection(lines,rngs,posl,[0,2],'up'),[['a','b','c'],[],[]])
        compare(belt.moveLineRangesAndPositionsAtIndicesInDirection(lines,rngs,immutable([[0,1]]),[1],'down'),[['a','c','b'],[],[[0,2]]])
        compare(belt.moveLineRangesAndPositionsAtIndicesInDirection(lines,rngs,immutable([[0,1],[1,1]]),[1],'down'),[['a','c','b'],[],[[0,2],[1,2]]])
        compare(belt.moveLineRangesAndPositionsAtIndicesInDirection(lines,rngs,immutable([[0,1],[1,1]]),[1],'down'),[['a','c','b'],[],[[0,2],[1,2]]])
        compare(belt.moveLineRangesAndPositionsAtIndicesInDirection(lines,rngs,immutable([[0,1]]),[1],'up'),[['b','a','c'],[],[[0,0]]])
        compare(belt.moveLineRangesAndPositionsAtIndicesInDirection(lines,rngs,immutable([[0,1],[1,1]]),[1],'up'),[['b','a','c'],[],[[0,0],[1,0]]])
        compare(belt.moveLineRangesAndPositionsAtIndicesInDirection(lines,rngs,immutable([[0,1],[1,1]]),[1],'up'),[['b','a','c'],[],[[0,0],[1,0]]])
        lines = immutable(['a','b','c','d','e'])
        compare(belt.moveLineRangesAndPositionsAtIndicesInDirection(lines,rngs,immutable([[0,1],[0,2],[0,3]]),[1,2,3],'up'),[['b','c','d','a','e'],[],[[0,0],[0,1],[0,2]]])
        compare(belt.moveLineRangesAndPositionsAtIndicesInDirection(lines,rngs,immutable([[0,1],[0,2],[0,3]]),[1,2,3],'down'),[['a','e','b','c','d'],[],[[0,2],[0,3],[0,4]]])
    })
    await section("cachedWords", async function ()
    {
        a = belt.cachedWords('abc.def')
        b = belt.cachedWords('abc.def')
        compare(a === b,true)
        compare(a.map(function (w)
        {
            return w.word
        }),['abc','def'])
    })
    await section("prepareWordsForCompletion", async function ()
    {
        words = belt.linesForText(`Alice
Alice!
Alice!"
Alice)--
Alice,
Alice,)
Alice.
Alice:
Alice;
Alice’s
Alice’s,`)
        compare(belt.prepareWordsForCompletion('A','A',words),['Alice'])
        compare(belt.prepareWordsForCompletion('"','"',['"#fff"']),['"#fff"'])
        compare(belt.prepareWordsForCompletion('f','f',['func()']),['func','func()'])
        compare(belt.prepareWordsForCompletion('fa','fa',['f']),[])
        compare(belt.prepareWordsForCompletion('w','w',['word[@turd.length..]']),['word','word[@turd.length..]'])
        compare(belt.prepareWordsForCompletion('a.b','b',['a.b.c.d']),[])
        compare(belt.prepareWordsForCompletion('a.b.','.',['a.b.c.d']),['.b','.c','.d'])
        compare(belt.prepareWordsForCompletion('a.b.c','c',['a.b.c.d']),[])
        compare(belt.prepareWordsForCompletion('a.b.c.','.',['a.b.c.d']),['.b','.c','.d'])
        compare(belt.prepareWordsForCompletion('word','word',['word[@turd.length..]']),[])
        compare(belt.prepareWordsForCompletion('k','k',['kseg','key']),['key','kseg'])
        compare(belt.prepareWordsForCompletion('he','he',['hello','hell']),['hell','hello'])
        compare(belt.prepareWordsForCompletion('he','he',['"hello"','@hell']),['hell','hello'])
        compare(belt.prepareWordsForCompletion('a.','.',['0.1','1.234','obj.prop']),['.prop'])
        compare(belt.prepareWordsForCompletion('0.','.',['0.1','1.234','obj.prop']),['.1'])
        compare(belt.prepareWordsForCompletion('3.1','1',['1.123','1.234','obj.prop']),[])
        compare(belt.prepareWordsForCompletion('rugga','r',['rofl','rug']),['rofl','rug'])
        compare(belt.prepareWordsForCompletion('rugga','ru',['rug']),['rug'])
        compare(belt.prepareWordsForCompletion('mc','mc',['mc[0]','mc[1]']),[])
        compare(belt.prepareWordsForCompletion('@','@',['@color.dot)']),['@color','@color.dot'])
        compare(belt.prepareWordsForCompletion('@','@',["@side='left"]),['@side'])
        compare(belt.prepareWordsForCompletion('@','@',["@side='left'"]),['@side'])
        compare(belt.prepareWordsForCompletion('b','b',['a\n','b\n']),[])
        compare(belt.prepareWordsForCompletion('@img.pop','pop',['@img.pop()']),['pop()'])
    })
    await section("typing into a completion", async function ()
    {
        ;[h,e] = completing(['banana','x'],0,1)
        compare(typed(h,e,'b'),'bananax')
        compare(e.complete.words,['banana'])
        compare(typed(h,e,'a'),'bananax')
        compare(e.complete.visible,true)
        compare(typed(h,e,'tab'),'bananax')
        compare(e.complete.visible,false)
        ;[h,e] = completing(['banana','x'],0,1)
        compare(typed(h,e,'b a n a n a'),'bananax')
        compare(e.complete.visible,false)
        ;[h,e] = completing(['banana','x'],0,1)
        compare(typed(h,e,'b a x'),'baxx')
        compare(e.complete.visible,false)
        ;[h,e] = completing(['banana','x'],0,1)
        compare(typed(h,e,'b a n esc'),'banx')
        ;[h,e] = completing(['banana',''],0,1)
        compare(typed(h,e,'b a tab'),'banana')
    })
    await section("typing into a completion keeps the selection", async function ()
    {
        ;[h,e] = completing(['banana','bandana',''],0,2)
        typed(h,e,'b down')
        compare(e.complete.currentWord(),'bandana')
        typed(h,e,'a n')
        compare(e.complete.currentWord(),'bandana')
        compare(typed(h,e,'tab'),'bandana')
    })
    await section("indentLineRangesAndPositionsAtIndices", async function ()
    {
        lines = belt.seglsForText(`◆1
    ◆2
        ◆3`)
        posl = immutable([[0,0,1,1]])
        rngs = immutable([[0,1],[1,1]])
        compare(belt.indentLineRangesAndPositionsAtIndices(lines,posl,rngs,[0,1]),[[kseg('    ◆1'),kseg('        ◆2'),kseg('        ◆3')],[[4,0,5,1]],[[4,1],[5,1]]])
    })
    await section("deindentLineRangesAndPositionsAtIndices", async function ()
    {
        lines = belt.seglsForText(`◆1
    ◆2
        ◆3`)
        posl = immutable([[0,1,1,2]])
        rngs = immutable([[0,1],[1,2]])
        compare(belt.deindentLineRangesAndPositionsAtIndices(lines,posl,rngs,[1,2]),[[kseg('◆1'),kseg('◆2'),kseg('    ◆3')],[[0,1,0,2]],[[0,1],[0,2]]])
    })
}
toExport["edit"]._section_ = true
toExport["syntaxColorAtMainCursor"] = async function ()
{
    e = editorFor(['class Foo'])
    e.state.setMainCursor(5,0)
    compare(e.syntaxColorAtMainCursor(),(color.hex(theme.syntax.keyword)))
    e.state.setMainCursor(0,0)
    compare(e.syntaxColorAtMainCursor(),(color.hex(theme.syntax.keyword)))
    e.state.setMainCursor(20,0)
    compare(e.syntaxColorAtMainCursor(),null)
}
toExport["syntaxColorAtMainCursor"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZWRpdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9lZGl0LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQ1UsVUFBQTtJQUFTO0lBQUs7O09BQ0wsY0FBWjs7T0FDWSxhQUFaOztPQUNZLFdBQVA7O09BQ08sWUFBWjtPQUFrQixZQUFsQjs7O0FBRVAsZ0JBQU0sT0FBSyxJQUFHLE9BQUssSUFBRyxNQUFJLE1BQUs7Ozs7SUFDdkIsUUFBUTtJQUNSLFFBQVEsT0FBTyxFQUFFLE9BQU8sU0FBUztJQUNqQyxFQUFFLE9BQU8sRUFBRSxFQUFFLEtBQUs7SUFDbEIsRUFBRSxNQUFNLE9BQU8sT0FBTztJQUN0QixFQUFFLE1BQU0sYUFBYSxPQUFPLEtBQUssSUFBSSxHQUFHLEVBQUUsR0FBRztJQUM3QyxFQUFFO1lBQ0QsRUFBRTs7O0FBRVgsdUJBQWEsT0FBTSxHQUFFOzs7O01BQ2hCLEVBQUUsS0FBSyxJQUFJLEdBQUcsR0FBRyxPQUFPO0lBQ3pCLEVBQUUsTUFBTSxVQUFVO0lBQ2xCLEVBQUUsTUFBTSxjQUFjLEVBQUU7WUFDdkIsRUFBRTs7O0FBRVAsa0JBQVEsR0FBRSxHQUFFOzs7O3dCQUNHLEtBQUssTUFBTTs7O1FBQWxCO1FBQ0EsRUFBRSxJQUFJLEVBQUUsTUFBSyxJQUFJLFdBQVUsSUFBSSxNQUFNOztJQUN6QyxFQUFFO1dBQ0YsRUFBRSxJQUFJLEVBQUUsTUFBTSxhQUFhLElBQUk7OztBQUVuQyxzQkFBWTs7OztJQUNSLFFBQVEsU0FBUSxLQUFLLEdBQUcsS0FBSztJQUM3QixRQUFRLE9BQU8sRUFBRSxPQUFPO0lBQ3hCLEVBQUUsTUFBTSxPQUFPLE1BQU07SUFDckIsRUFBRSxNQUFNLFVBQVU7V0FDbEI7Ozs7OztVQU1LLEVBQUUsS0FBSztRQUNSLEVBQUUsTUFBTSxXQUFXLFNBQVMsR0FBRyxHQUFHO1FBRWxDLEVBQUUsSUFBSSxFQUFFO1FBQ2dCLFFBQXhCLEVBQUUsTUFBTSxhQUFhLEdBQUs7UUFDMUIsRUFBRSxJQUFJLEVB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
//# sourceURL=../../../kode/ked/test/edit.kode
