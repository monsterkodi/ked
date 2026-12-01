var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function () { var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var a, args, b, cursorImages, editor, frame, gx, headless, id, idpl, img, ked, key, lines, maxLive, pl, posl, result, rngs, setup, state, t, typed, words, write

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let immutable = kxk.immutable

import harness from "../util/harness.js"

import belt from "../edit/tool/belt.js"

import color from "../theme/color.js"
import theme from "../theme/theme.js"

ked = await harness.ked()
editor = ked.editor
setup = editor.setup
state = editor.state
gx = editor.cells.x

key = function (combo, char = '')
{
    editor.grabFocus()
    return editor.onKey(combo,{type:'press',combo:combo,char:char})
}

typed = function (keys)
{
    var k

    var list = _k_.list(keys.split(' '))
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        k = list[_a_]
        key(k,((k.length === 1 ? k : '')))
    }
    editor.draw()
    return ked.screen.row(state.mainCursor()[1]).slice(gx).trim()
}
toExport["edit"] = async function ()
{
    await section("delete cursor line", async function ()
    {
        setup({layout:[0,0,45,10],lines:['line a','','','line d']})
        key('down')
        compare(state.mainCursor()[1],1)
        key('cmd+x')
        compare(state.mainCursor()[1],1)
        compare(kseg.str(state.s.lines),"line a\n\nline d")
    })
    await section("select", async function ()
    {
        setup({layout:[0,0,45,10],lines:['','line b','line c','line d']})
        key('shift+down')
        compare(state.mainCursor()[1],1)
        compare(state.s.selections,[[0,0,0,1]])
        key('shift+down')
        compare(state.mainCursor()[1],2)
        compare(state.s.selections,[[0,0,0,2]])
        key('shift+down')
        compare(state.mainCursor()[1],3)
        compare(state.s.selections,[[0,0,0,3]])
    })
    await section("ascii header", async function ()
    {
        setup({layout:[0,0,45,10],lines:['x = y'],cursors:[[[2,0]]]})
        key('ctrl+3')
        compare(kseg.str(state.s.lines),'x = y')
        compare(state.mainCursor(),[2,0])
    })
    await section("selection", async function ()
    {
        setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['abcdef'],cursors:[[[2,0]]],selections:[[0,0,2,0]]})
        compare(ked.screen.c[0][gx].mark,'selection')
        compare(ked.screen.c[0][gx + 1].mark,'selection')
        compare(ked.screen.c[0][gx + 2].mark,'main')
        compare(ked.screen.c[0][gx + 3].mark,undefined)
        setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['abcdef','','ghijkl','mnopqr'],cursors:[[[4,3]]],selections:[[0,0,4,3]]})
        compare(ked.screen.c[0][gx].mark,'selection')
        compare(ked.screen.c[2][gx].mark,'selection')
        compare(ked.screen.c[3][gx].mark,'selection')
        compare(ked.screen.c[3][gx + 3].mark,'selection')
        compare(ked.screen.c[3][gx + 4].mark,'main')
    })
    await section("highlight cells", async function ()
    {
        setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['abcdef'],highlights:[[0,0,3,0]],cursors:[[[5,0]]]})
        compare(ked.screen.c[0][gx].mark,'highlight')
        compare(ked.screen.c[0][gx + 2].mark,'highlight')
        compare(ked.screen.c[0][gx + 3].mark,undefined)
    })
    await section("cursor images", async function ()
    {
        t = ked.screen.t
        setup({layout:[0,0,45,12],hide:'mapscr',lines:['abc'],cursors:[[[0,0]]]})
        img = {id:42}
        t.placeImg(img,0,0,null,null,null,null,666)
        t.hideImg(img.id,img.pid)
        editor.cursorIds = {}
        editor.cursorIds[0] = [img.id,img.pid]
        t.out = []
        editor.showCursorsOutsideRects([])
        compare((t.written().split('a=p').length - 1),1)
        img = {id:42}
        t.placeImg(img,0,0,null,null,null,null,666)
        t.hideImg(img.id,img.pid)
        editor.cursorIds = {}
        editor.cursorIds[0] = [img.id,img.pid]
        t.out = []
        editor.showCursorsOutsideRects([[0,0,39,11]])
        compare(t.written().includes('a=p'),false)
        t.removeImgs()
        for (idpl in t.plargs)
        {
            args = t.plargs[idpl]
            ;[id,pl] = idpl.split(',')
            if (args[6] === 666)
            {
                t.hideImg(parseInt(id),parseInt(pl))
            }
        }
        write = t.write
        headless = t.headless
        t.headless = false
        cursorImages = function ()
        {
            var n

            n = 0
            for (idpl in t.plargs)
            {
                args = t.plargs[idpl]
                if (args[6] === 666)
                {
                    n += 1
                }
            }
            return n
        }
        maxLive = 0
        t.write = function (str)
        {
            t.out.push(str)
            return maxLive = _k_.max(maxLive,cursorImages())
        }
        setup({layout:[0,0,45,12],hide:'mapscr',lines:['abcdefghijabcdefghijabcdefghijabcdefghij'],cursors:[[[0,0]]]})
        frame = function ()
        {
            var erases

            erases = ked.screen.eraseRects
            editor.draw()
            ked.screen.render()
            t.removeImgs()
            return editor.showCursorsOutsideRects(erases)
        }
        frame()
        compare(maxLive,1)
        setup({layout:[0,0,45,12],hide:'mapscr',lines:['abcdefghijabcdefghijabcdefghijabcdefghij'],cursors:[[[1,0]]]})
        frame()
        compare(maxLive,1)
        t.write = write
        t.headless = headless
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
        setup({layout:[0,0,45,10],hide:'mapscr',lines:['banana','x'],mc:[0,1]})
        compare(typed('b'),'bananax')
        compare(editor.complete.words,['banana'])
        compare(typed('a'),'bananax')
        compare(editor.complete.visible,true)
        compare(typed('tab'),'bananax')
        compare(editor.complete.visible,false)
        setup({layout:[0,0,45,10],hide:'mapscr',lines:['banana','x'],mc:[0,1]})
        compare(typed('b a n a n a'),'bananax')
        compare(editor.complete.visible,false)
        setup({layout:[0,0,45,10],hide:'mapscr',lines:['banana','x'],mc:[0,1]})
        compare(typed('b a x'),'baxx')
        compare(editor.complete.visible,false)
        setup({layout:[0,0,45,10],hide:'mapscr',lines:['banana','x'],mc:[0,1]})
        compare(typed('b a n esc'),'banx')
        setup({layout:[0,0,45,10],hide:'mapscr',lines:['banana',''],mc:[0,1]})
        compare(typed('b a tab'),'banana')
    })
    await section("typing into a completion keeps the selection", async function ()
    {
        setup({layout:[0,0,45,10],hide:'mapscr',lines:['banana','bandana',''],mc:[0,2]})
        typed('b down')
        compare(editor.complete.currentWord(),'bandana')
        typed('a n')
        compare(editor.complete.currentWord(),'bandana')
        compare(typed('tab'),'bandana')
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
    setup({ext:'kode',lines:['class Foo'],mc:[5,0]})
    compare(editor.syntaxColorAtMainCursor(),(color.hex(theme.syntax.keyword)))
    setup({ext:'kode',mc:[0,0]})
    compare(editor.syntaxColorAtMainCursor(),(color.hex(theme.syntax.keyword)))
    setup({ext:'kode',mc:[20,0]})
    compare(editor.syntaxColorAtMainCursor(),null)
}
toExport["syntaxColorAtMainCursor"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZWRpdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9lZGl0LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQ1UsVUFBQTtJQUFTO0lBQUs7O09BQ0wsY0FBWjs7T0FDWSxXQUFQOztPQUNPLFlBQVo7T0FBa0IsWUFBbEI7O0FBRVAsWUFBUSxRQUFRO0FBRWhCLFNBQVMsSUFBSTtBQUNiLFFBQVMsT0FBTztBQUNoQixRQUFTLE9BQU87QUFDaEIsS0FBUyxPQUFPLE1BQU07O0FBRXRCLGdCQUFNLE9BQU0sT0FBSzs7SUFDYixPQUFPO1dBQ1AsT0FBTyxNQUFNLE9BQU0sS0FBSyxRQUFRLE1BQU0sTUFBTSxLQUFLOzs7QUFFckQsa0JBQVE7Ozs7d0JBQ29DLEtBQUssTUFBTTs7O1FBQWhCO1FBQW5DLElBQUksSUFBRyxFQUFFLFdBQVUsSUFBSSxJQUFJOztJQUMzQixPQUFPO1dBQ1AsSUFBSSxPQUFPLElBQUksTUFBTSxhQUFhLElBQUksTUFBTSxJQUFJOzs7Ozs7UUFNNUMsT0FBTSxRQUFRLEVBQUUsRUFBRSxHQUFHLElBQUksT0FBTyxTQUFTLEdBQUcsR0FBRztRQUUvQyxJQUFJO1FBQ2tCLFFBQXRCLE1BQU0sYUFBYSxHQUFLO1FBQ3hCLElBQUk7UUFDa0IsUUFBdEIsTUFBTSxhQUFhLEdBQUs7UUFDQSxRQUF4QixLQUFLLElBQUksTUFBTSxFQUFFLE9BQVM7Ozs7UUFJMUIsT0FBTSxRQUFRLEVBQUUsRUFBRSxHQUFHLElBQUksT0FBTyxHQUFHLFNBQVMsU0FBUztRQUVyRCxJQUFJO1FBQ2tCLFFBQXRCLE1BQU0sYUFBYSxHQUFLO1FBQ0YsUUFBdEIsTUFBTSxFQUFFLGFBQWtCLEVBQUUsRUFBRSxFQUFFO1FBRWhDLElBQUk7UUFDa0IsUUFBdEIsTUFBTSxhQUFhLEdBQUs7UUFDRixRQUF0QixNQUFNLEVBQUUsYUFBa0IsRUFBRSxFQUFFLEVBQUU7UUFFaEMsSUFBSTtRQUNrQixRQUF0QixNQUFNLGFBQWEsR0FBSztRQUNGLFFBQXRCLE1BQU0sRUFBRSxhQUFrQixFQUFFLEVBQUUsRUFBRTs7OztRQUloQyxPQUFNLFFBQVEsRUFBRSxFQUFFLEdBQUcsSUFBSSxPQUFPLFNBQVMsV0FBVyxFQUFFO1FBRXRELElBQUk7UUFFb0IsUUFBeEIsS0FBSyxJQUFJLE1BQU0sRUFBRSxPQUFTO1FBQ0YsUUFBeEIsTUFBTSxjQUFxQixFQUFFOzs7O1FBSTdCLE9BQU0sUUFBUSxFQUFFLEVBQUUsR0FBRyxJQUFJLEtBQUssU0FBUyxLQUFLLEtBQUssT0FBTyxVQUNsRCxXQUFXLEVBQUUsS0FBSyxhQUFhLEVBQUUsRUFBRSxFQUFFO1FBRWhCLFFBQTNCLElBQUksT0FBTyxFQUFFLEdBQUcsSUFBSSxLQUFTO1FBQ0YsUUFBM0IsSUFBSSxPQUFPLEVBQUUsR0FBRyxLQUFHLEdBQUcsS0FBTztRQUNGLFFBQTNCLElBQUksT0FBTyxFQUFFLEdBQUcsS0FBRyxHQUFHLEtBQU87UUFDRixRQUEzQixJQUFJLE9BQU8sRUFBRSxHQUFHLEtBQUcsR0FBRyxLQUFPO1FBRTdCLE9BQU0sUUFBUSxFQUFFLEVBQUUsR0FBRyxJQUFJLEtBQUssU0FBUyxLQUFLLEtBQUssT0FBTyxTQUFTLEdBQUcsU0FBUyxVQUN2RSxXQUFXLEVBQUUsS0FBSyxhQUFhLEVBQUUsRUFBRSxFQUFFO1FBRWhCLFFBQTNCLElBQUksT0FBTyxFQUFFLEdBQUcsSUFBSSxLQUFTO1FBQ0YsUUFBM0IsSUFBSSxPQUFPLEVBQUUsR0FBRyxJQUFJLEtBQVM7UUFDRixRQUEzQixJQUFJLE9BQU8sRUFBRSxHQUFHLElBQUksS0FBUztRQUNGLFFBQTNCLElBQUksT0FBTyxFQUFFLEdBQUcsS0FBRyxHQUFHLEtBQU87UUFDRixRQUEzQixJQUFJLE9BQU8sRUFBRSxHQUFHLEtBQUcsR0FBRyxLQUFPOzs7O1FBSTdCLE9BQU0sUUFBUSxFQUFFLEVBQUUsR0FBRyxJQUFJLEtBQUssU0FBUyxLQUFLLEtBQUssT0FBTyxVQUNsRCxhQUFhLEVBQUUsRUFBRSxFQUFFLElBQUksV0FBVyxFQUFFO1FBRWYsUUFBM0IsSUFBSSxPQUFPLEVBQUUsR0FBRyxJQUFJLEtBQVM7UUFDRixRQUEzQixJQUFJLE9BQU8sRUFBRSxHQUFHLEtBQUcsR0FBRyxLQUFPO1FBQ0YsUUFBM0IsSUFBSSxPQUFPLEVBQUUsR0FBRyxLQUFHLEdBQUcsS0FBTzs7OztRQUk3QixJQUFJLElBQUksT0FBTztRQUVmLE9BQU0sUUFBUSxFQUFFLEVBQUUsR0FBRyxJQUFJLEtBQUssU0FBUyxPQUFPLE9BQU8sV0FBVyxFQUFFO1FBRWxFLE9BQU8sR0FBRztRQUNWLEVBQUUsU0FBUyxJQUFJLEVBQUUsRUFBRSxLQUFLLEtBQUssS0FBSyxLQUFLO1FBQ3ZDLEVBQUUsUUFBUSxJQUFJLEdBQUcsSUFBSTtRQUVyQixPQUFPO1FBQ1AsT0FBTyxVQUFVLE1BQU0sSUFBSSxHQUFHLElBQUk7UUFFbEMsRUFBRTtRQUNGLE9BQU87UUFFK0IsU0FBckMsRUFBRSxVQUFVLE1BQU0sT0FBTyxTQUFTLEdBQUs7UUFFeEMsT0FBTyxHQUFHO1FBQ1YsRUFBRSxTQUFTLElBQUksRUFBRSxFQUFFLEtBQUssS0FBSyxLQUFLLEtBQUs7UUFDdkMsRUFBRSxRQUFRLElBQUksR0FBRyxJQUFJO1FBRXJCLE9BQU87UUFDUCxPQUFPLFVBQVUsTUFBTSxJQUFJLEdBQUcsSUFBSTtRQUVsQyxFQUFFO1FBQ0YsT0FBTywwQkFBMEIsRUFBRSxFQUFFLEdBQUc7UUFFWixRQUE1QixFQUFFLFVBQVUsU0FBUyxPQUFTO1FBRTlCLEVBQUU7YUFFRSxRQUFhLEVBQUU7O1lBQVYsT0FBUSxFQUFFO2NBQ2QsR0FBRyxNQUFNLEtBQUssTUFBTTtnQkFDUSxLQUFLLE9BQU07O2dCQUF4QyxFQUFFLGlCQUFZLGFBQVE7OztRQUUxQixRQUFXLEVBQUU7UUFDYixXQUFXLEVBQUU7UUFDYixFQUFFLFdBQVc7UUFFYjs7OztZQUNJLElBQUk7aUJBQ0EsUUFBYSxFQUFFOztnQkFBVixPQUFRLEVBQUU7b0JBQ0wsS0FBSyxPQUFNOztvQkFBckIsS0FBSzs7O21CQUNUOztRQUVKLFVBQVU7UUFFVixFQUFFLGtCQUFTOztZQUNQLEVBQUUsSUFBSSxLQUFLO21CQUNYLGtCQUFjLFFBQVE7O1FBRTFCLE9BQU0sUUFBUSxFQUFFLEVBQUUsR0FBRyxJQUFJLEtBQUssU0FBUyxPQUFPLDRDQUE0QyxXQUFXLEVBQUU7UUFFdkc7Ozs7WUFDSSxTQUFTLElBQUksT0FBTztZQUNwQixPQUFPO1lBQ1AsSUFBSSxPQUFPO1lBQ1gsRUFBRTttQkFDRixPQUFPLHdCQUF3Qjs7UUFFbkM7UUFFUSxRQUFSLFFBQVU7UUFFVixPQUFNLFFBQVEsRUFBRSxFQUFFLEdBQUcsSUFBSSxLQUFLLFNBQVMsT0FBTyw0Q0FBNEMsV0FBVyxFQUFFO1FBRXZHO1FBRVEsUUFBUixRQUFVO1FBRVYsRUFBRSxRQUFXO1FBQ2IsRUFBRSxXQUFXOzs7O1FBSWIsUUFBUSxLQUFLLGFBQWE7Ozs7UUFPMUIsU0FBUyxLQUFLLGFBQWE7Ozs7Ozs7OztRQVczQixRQUFRLEtBQUssYUFBYTs7UUFLd0MsUUFBbEUsS0FBSyxtQ0FBbUMsUUFBUSxFQUFFLEVBQUUsRUFBRSxNQUFNLEVBQUUsTUFBTyxRQUFRLEVBQUU7UUFDYixRQUFsRSxLQUFLLG1DQUFtQyxRQUFRLEVBQUUsRUFBRSxFQUFFLE1BQU0sRUFBRSxPQUFRLEtBQUssYUFBYSxLQUFLLGlCQUFpQixFQUFFO1FBQzlDLFFBQWxFLEtBQUssbUNBQW1DLFFBQVEsRUFBRSxFQUFFLEVBQUUsTUFBTSxFQUFFLE9BQVEsS0FBSyxpQkFBaUIsRUFBRTtRQUM1QixRQUFsRSxLQUFLLG1DQUFtQyxRQUFRLEVBQUUsRUFBRSxFQUFFLE1BQU0sRUFBRSxPQUFRLEtBQUssY0FBYyxLQUFLLGdCQUFnQixFQUFFO1FBQzlDLFFBQWxFLEtBQUssbUNBQW1DLFFBQVEsRUFBRSxFQUFFLEVBQUUsTUFBTSxFQUFFLE9BQVEsS0FBSyxtQkFBbUIsRUFBRTtRQUM5QixRQUFsRSxLQUFLLG1DQUFtQyxRQUFRLEVBQUUsRUFBRSxFQUFFLE1BQU0sRUFBRSxPQUFRLEtBQUssZUFBZSxFQUFFO1FBRTVGLFFBQVEsS0FBSyxhQUFhOzs7UUFNOEMsUUFBeEUsS0FBSyxtQ0FBbUMsUUFBUSxFQUFFLEVBQUUsRUFBRSxNQUFNLEVBQUUsSUFBSSxFQUFFLE9BQVEsS0FBSyxhQUFhLEVBQUU7UUFHeEIsUUFBeEUsS0FBSyxtQ0FBbUMsUUFBUSxFQUFFLEVBQUUsRUFBRSxNQUFNLEVBQUUsSUFBSSxTQUFVLEtBQUssSUFBSSxLQUFLLFVBQVUsS0FBSyxhQUFhLEVBQUU7Ozs7OztZQU1wSCxRQUFRLEtBQUssYUFDVDs7WUFLb0QsUUFBeEQsS0FBSyxzQkFBc0IsTUFBTSxLQUFXLEVBQUUsTUFBYSxLQUFLLE1BQU0sb0JBQW9CLEVBQUU7WUFDcEMsUUFBeEQsS0FBSyxzQkFBc0IsTUFBTSxPQUFXLEVBQUUsTUFBYSxLQUFLLE1BQU0sc0JBQXNCLEVBQUU7WUFDdEMsUUFBeEQsS0FBSyxzQkFBc0IsTUFBTSxPQUFXLEVBQUUsSUFBSSxFQUFFLE1BQU8sS0FBSyxNQUFNLHdCQUF3QixFQUFFLElBQUksRUFBRTtZQUU5QyxRQUF4RCxLQUFLLHNCQUFzQixNQUFNLE1BQVcsRUFBRSxJQUFJLEVBQUUsTUFBTyxLQUFLLE1BQU0sc0JBQXNCLEVBQUUsSUFBSSxFQUFFO1lBQ3RDLFFBQTlELEtBQUssc0JBQXNCLE1BQU0sTUFBVyxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsTUFBTyxLQUFLLE1BQU0sdUJBQXVCLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRTtZQUNqQyxRQUFoRixLQUFLLHNCQUFzQixNQUFNLE1BQVcsRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFLE1BQU8sS0FBSyxNQUFNLDBCQUEwQixFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7WUFFdEcsUUFBbEQsS0FBSyxzQkFBc0IsTUFBTSxNQUFXLEVBQUUsTUFBTyxLQUFLLE1BQU0scUJBQXFCLEVBQUU7WUFDYixRQUExRSxLQUFLLHNCQUFzQixLQUFLLE1BQU0sbUJBQW1CLE1BQVcsRUFBRSxNQUFPLEtBQUssTUFBTSxzQkFBc0IsRUFBRTs7OztZQUloSCxRQUFRLEtBQUssYUFDVDs7WUFLb0QsUUFBeEQsS0FBSyxzQkFBc0IsTUFBTSxTQUFXLEVBQUUsTUFBYSxLQUFLLE1BQU0sMEJBQTBCLEVBQUU7WUFDMUMsUUFBeEQsS0FBSyxzQkFBc0IsTUFBTSxTQUFXLEVBQUUsTUFBYSxLQUFLLE1BQU0sd0JBQTBCLEVBQUU7WUFDMUMsUUFBeEQsS0FBSyxzQkFBc0IsTUFBTSxTQUFXLEVBQUUsTUFBYSxLQUFLLE1BQU0sMEJBQTBCLEVBQUU7WUFFMUMsUUFBeEQsS0FBSyxzQkFBc0IsTUFBTSxRQUFXLEVBQUUsTUFBYSxLQUFLLE1BQU0sdUJBQXVCLEVBQUU7WUFFL0YsUUFBUSxLQUFLLGFBQ1Q7O1lBS29FLFFBQXhFLEtBQUssc0JBQXNCLE1BQU0sU0FBYyxFQUFFLElBQUksRUFBRSxNQUFvQixLQUFLLE1BQU0sa0JBQW9CLEVBQUUsSUFBSSxFQUFFO1lBQzFDLFFBQXhFLEtBQUssc0JBQXNCLE1BQU0sU0FBYyxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFLE1BQVEsS0FBSyxNQUFNLG9CQUFvQixFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFO1lBQ3RELFFBQXhFLEtBQUssc0JBQXNCLE1BQU0sWUFBYyxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFLE1BQVEsS0FBSyxNQUFNLG9CQUFvQixFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFOzs7O1lBSTlILFFBQVEsS0FBSyxhQUNUOztZQUswQyxRQUE5QyxLQUFLLHNCQUFzQixNQUFNLE9BQU8sRUFBRSxNQUFPLEtBQUssTUFBTSxzQkFBc0IsRUFBRTtZQUN0QyxRQUE5QyxLQUFLLHNCQUFzQixNQUFNLE9BQU8sRUFBRSxNQUFPLEtBQUssTUFBTSxzQkFBc0IsRUFBRTtZQUV0QyxRQUE5QyxLQUFLLHNCQUFzQixNQUFNLE9BQU8sRUFBRSxNQUFPLEtBQUssTUFBTSxzQkFBc0IsRUFBRTtZQUN0QyxRQUE5QyxLQUFLLHNCQUFzQixNQUFNLE9BQU8sRUFBRSxNQUFPLEtBQUssTUFBTSxzQkFBc0IsRUFBRTtZQUN0QyxRQUE5QyxLQUFLLHNCQUFzQixNQUFNLE9BQU8sRUFBRSxNQUFPLEtBQUssTUFBTSxzQkFBc0IsRUFBRTtZQUVoQyxRQUFwRCxLQUFLLHNCQUFzQixNQUFNLE9BQU8sRUFBRSxJQUFJLEVBQUUsTUFBTyxLQUFLLE1BQU0sd0JBQXdCLEVBQUUsSUFBSSxFQUFFO1lBRWxHLFFBQVEsS0FBSyxhQUNUOzs7O1lBTzRELFFBQWhFLEtBQUssc0JBQXNCLE1BQU0sT0FBTyxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFLE1BQU8sS0FBSyxNQUFNLDRCQUE0QixFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFOzs7O1lBSTlILFFBQVEsS0FBSyxhQUNUOzs7WUFNNEMsUUFBaEQsS0FBSyxzQkFBc0IsTUFBTSxPQUFTLEVBQUUsTUFBTyxLQUFLLE1BQU0sOEJBQThCLEVBQUU7WUFDOUMsUUFBaEQsS0FBSyxzQkFBc0IsTUFBTSxPQUFTLEVBQUUsTUFBTyxLQUFLLE1BQU0sOEJBQThCLEVBQUU7WUFDOUMsUUFBaEQsS0FBSyxzQkFBc0IsTUFBTSxPQUFTLEVBQUUsTUFBTyxLQUFLLE1BQU0sa0NBQWtDLEVBQUU7WUFDbEQsUUFBaEQsS0FBSyxzQkFBc0IsTUFBTSxTQUFTLEVBQUUsTUFBTyxLQUFLLE1BQU0sMENBQTBDLEVBQUU7Ozs7O1FBSTlHLFFBQVEsS0FBSyxhQUFhOztRQUtrQyxRQUE1RCxLQUFLLHVCQUF1QixRQUFRLEVBQUUsRUFBRSxFQUFFLElBQUksS0FBSyxJQUFJLE9BQVEsS0FBSyxNQUFNLG9CQUFvQixFQUFFO1FBQzFCLFFBQXRFLEtBQUssdUJBQXVCLFFBQVEsRUFBRSxFQUFFLEVBQUUsSUFBSSxFQUFFLEVBQUUsRUFBRSxJQUFJLEtBQUssSUFBSSxPQUFRLEtBQUssTUFBTSxzQkFBc0IsRUFBRSxJQUFJLEVBQUU7UUFFdEQsUUFBNUQsS0FBSyx1QkFBdUIsUUFBUSxFQUFFLEVBQUUsRUFBRSxJQUFJLEtBQUssSUFBSSxPQUFRLEtBQUssTUFBTSxvQkFBb0IsRUFBRTtRQUMxQixRQUF0RSxLQUFLLHVCQUF1QixRQUFRLEVBQUUsRUFBRSxFQUFFLElBQUksRUFBRSxFQUFFLEVBQUUsSUFBSSxLQUFLLElBQUksT0FBUSxLQUFLLE1BQU0sc0JBQXNCLEVBQUUsSUFBSSxFQUFFO1FBRXRELFFBQTVELEtBQUssdUJBQXVCLFFBQVEsRUFBRSxFQUFFLEVBQUUsSUFBSSxLQUFLLElBQUksT0FBUSxLQUFLLE1BQU0sb0JBQW9CLEVBQUU7UUFDMUIsUUFBdEUsS0FBSyx1QkFBdUIsUUFBUSxFQUFFLEVBQUUsRUFBRSxJQUFJLEVBQUUsRUFBRSxFQUFFLElBQUksS0FBSyxJQUFJLE9BQVEsS0FBSyxNQUFNLHNCQUFzQixFQUFFLElBQUksRUFBRTtRQUVyRCxRQUE3RCxLQUFLLHVCQUF1QixRQUFRLEVBQUUsRUFBRSxFQUFFLElBQUksS0FBSyxLQUFLLE9BQVEsS0FBSyxNQUFNLHNCQUFzQixFQUFFO1FBQ3RDLFFBQTdELEtBQUssdUJBQXVCLFFBQVEsRUFBRSxFQUFFLEVBQUUsSUFBSSxLQUFLLEtBQUssT0FBUSxLQUFLLE1BQU0sc0JBQXNCLEVBQUU7UUFDN0IsUUFBdEUsS0FBSyx1QkFBdUIsUUFBUSxFQUFFLEVBQUUsRUFBRSxJQUFJLEVBQUUsRUFBRSxFQUFFLElBQUksS0FBSyxJQUFJLE9BQVEsS0FBSyxNQUFNLHNCQUFzQixFQUFFLElBQUksRUFBRTs7OztRQUlsSCxRQUFRLFdBQVcsSUFBSSxJQUFJO1FBQzNCLE9BQVE7UUFDUixPQUFRO1FBRXlFLFFBQWpGLEtBQUssK0NBQStDLE1BQU0sS0FBSyxNQUFNLEdBQUssVUFBVyxJQUFJLElBQUk7UUFDWixRQUFqRixLQUFLLCtDQUErQyxNQUFNLEtBQUssTUFBTSxHQUFLLFVBQVcsSUFBSSxJQUFJO1FBQ1osUUFBakYsS0FBSywrQ0FBK0MsTUFBTSxLQUFLLE1BQU0sRUFBRSxHQUFHLFVBQVcsSUFBSSxJQUFJO1FBQ1osUUFBakYsS0FBSywrQ0FBK0MsTUFBTSxLQUFLLE1BQU0sRUFBRSxHQUFHLFVBQVcsSUFBSSxJQUFJO1FBRWQsUUFBL0UsS0FBSywrQ0FBK0MsTUFBTSxLQUFLLE1BQU0sR0FBSyxRQUFTLElBQUksSUFBSTtRQUNaLFFBQS9FLEtBQUssK0NBQStDLE1BQU0sS0FBSyxNQUFNLEdBQUssUUFBUyxJQUFJLElBQUk7UUFDWixRQUEvRSxLQUFLLCtDQUErQyxNQUFNLEtBQUssTUFBTSxFQUFFLEdBQUcsUUFBUyxJQUFJLElBQUk7UUFDWixRQUEvRSxLQUFLLCtDQUErQyxNQUFNLEtBQUssTUFBTSxFQUFFLEdBQUcsUUFBUyxJQUFJLElBQUk7UUFFUSxRQUFuRyxLQUFLLCtDQUErQyxNQUFNLEtBQUssWUFBWSxFQUFFLE1BQVksR0FBRyxVQUFXLElBQUksSUFBSSxVQUFVLEVBQUU7UUFDeEIsUUFBbkcsS0FBSywrQ0FBK0MsTUFBTSxLQUFLLFlBQVksRUFBRSxJQUFJLEVBQUUsTUFBTSxHQUFHLFVBQVcsSUFBSSxJQUFJLFVBQVUsRUFBRSxJQUFJLEVBQUU7UUFDOUIsUUFBbkcsS0FBSywrQ0FBK0MsTUFBTSxLQUFLLFlBQVksRUFBRSxJQUFJLEVBQUUsTUFBTSxHQUFHLFVBQVcsSUFBSSxJQUFJLFVBQVUsRUFBRSxJQUFJLEVBQUU7UUFFaEMsUUFBakcsS0FBSywrQ0FBK0MsTUFBTSxLQUFLLFlBQVksRUFBRSxNQUFZLEdBQUcsUUFBUyxJQUFJLElBQUksVUFBVSxFQUFFO1FBQ3hCLFFBQWpHLEtBQUssK0NBQStDLE1BQU0sS0FBSyxZQUFZLEVBQUUsSUFBSSxFQUFFLE1BQU0sR0FBRyxRQUFTLElBQUksSUFBSSxVQUFVLEVBQUUsSUFBSSxFQUFFO1FBQzlCLFFBQWpHLEtBQUssK0NBQStDLE1BQU0sS0FBSyxZQUFZLEVBQUUsSUFBSSxFQUFFLE1BQU0sR0FBRyxRQUFTLElBQUksSUFBSSxVQUFVLEVBQUUsSUFBSSxFQUFFO1FBRS9ILFFBQVEsV0FBVyxJQUFJLElBQUksSUFBSSxJQUFJO1FBRTBFLFFBQTdHLEtBQUssK0NBQStDLE1BQU0sS0FBSyxZQUFZLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxNQUFNLEVBQUUsRUFBRSxHQUFHLFFBQVcsSUFBSSxJQUFJLElBQUksSUFBSSxVQUFVLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRTtRQUM1QyxRQUE3RyxLQUFLLCtDQUErQyxNQUFNLEtBQUssWUFBWSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsTUFBTSxFQUFFLEVBQUUsR0FBRyxVQUFXLElBQUksSUFBSSxJQUFJLElBQUksVUFBVSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7Ozs7UUFJekosSUFBSSxLQUFLLFlBQVk7UUFDckIsSUFBSSxLQUFLLFlBQVk7UUFFZCxRQUFQLE1BQUssRUFBSTtRQUNZLFFBQXJCLEVBQUUsY0FBSzs7bUJBQU0sRUFBRTtZQUFTLE1BQU07Ozs7UUFJOUIsUUFBUSxLQUFLLGFBQWE7Ozs7Ozs7Ozs7O1FBY29ELFFBQTlFLEtBQUssMEJBQTBCLElBQVMsSUFBUyxRQUFnQztRQUNILFFBQTlFLEtBQUssMEJBQTBCLElBQVMsS0FBVSxZQUErQjtRQUNILFFBQTlFLEtBQUssMEJBQTBCLElBQVMsS0FBVSxZQUErQixPQUFPO1FBQ1YsUUFBOUUsS0FBSywwQkFBMEIsS0FBUyxNQUFVO1FBQzRCLFFBQTlFLEtBQUssMEJBQTBCLElBQVMsS0FBVSwwQkFBK0IsT0FBTztRQUNWLFFBQTlFLEtBQUssMEJBQTBCLE1BQVMsS0FBVTtRQUM0QixRQUE5RSxLQUFLLDBCQUEwQixPQUFTLEtBQVUsYUFBK0IsS0FBSyxLQUFLO1FBQ2IsUUFBOUUsS0FBSywwQkFBMEIsUUFBUyxLQUFVO1FBQzRCLFFBQTlFLEtBQUssMEJBQTBCLFNBQVMsS0FBVSxhQUErQixLQUFLLEtBQUs7UUFDYixRQUE5RSxLQUFLLDBCQUEwQixPQUFTLFFBQVU7UUFDNEIsUUFBOUUsS0FBSywwQkFBMEIsSUFBUyxLQUFVLE9BQU8sU0FBd0IsTUFBTTtRQUNULFFBQTlFLEtBQUssMEJBQTBCLEtBQVMsTUFBVSxRQUFRLFVBQXVCLE9BQU87UUFDVixRQUE5RSxLQUFLLDBCQUEwQixLQUFTLE1BQVUsVUFBVSxXQUFxQixPQUFPO1FBQ1YsUUFBOUUsS0FBSywwQkFBMEIsS0FBUyxLQUFVLE1BQU0sUUFBUSxjQUFpQjtRQUNILFFBQTlFLEtBQUssMEJBQTBCLEtBQVMsS0FBVSxNQUFNLFFBQVEsY0FBaUI7UUFDSCxRQUE5RSxLQUFLLDBCQUEwQixNQUFTLEtBQVUsUUFBUSxRQUFRO1FBQ1ksUUFBOUUsS0FBSywwQkFBMEIsUUFBUyxLQUFVLE9BQU8sU0FBd0IsT0FBTztRQUNWLFFBQTlFLEtBQUssMEJBQTBCLFFBQVMsTUFBVSxTQUErQjtRQUNILFFBQTlFLEtBQUssMEJBQTBCLEtBQVMsTUFBVSxRQUFRO1FBQ29CLFFBQTlFLEtBQUssMEJBQTBCLElBQU0sS0FBYSxpQkFBK0IsU0FBUztRQUNaLFFBQTlFLEtBQUssMEJBQTBCLElBQU0sS0FBYSxpQkFBK0I7UUFDSCxRQUE5RSxLQUFLLDBCQUEwQixJQUFNLEtBQWEsa0JBQStCO1FBQ0gsUUFBOUUsS0FBSywwQkFBMEIsSUFBTSxLQUFhLE1BQU07UUFDc0IsUUFBOUUsS0FBSywwQkFBMEIsV0FBVyxPQUFRLGdCQUErQjs7OztRQUlqRixPQUFNLFFBQVEsRUFBRSxFQUFFLEdBQUcsSUFBSSxLQUFLLFNBQVMsT0FBTyxTQUFTLEtBQUssSUFBSSxFQUFFO1FBQ3RELFFBQVosTUFBTSxLQUFRO1FBQ1UsUUFBeEIsT0FBTyxTQUFTLE9BQVc7UUFDZixRQUFaLE1BQU0sS0FBUTtRQUNVLFFBQXhCLE9BQU8sU0FBUyxRQUFVO1FBQ2QsUUFBWixNQUFNLE9BQVE7UUFDVSxRQUF4QixPQUFPLFNBQVMsUUFBVTtRQUUxQixPQUFNLFFBQVEsRUFBRSxFQUFFLEdBQUcsSUFBSSxLQUFLLFNBQVMsT0FBTyxTQUFTLEtBQUssSUFBSSxFQUFFO1FBQzlDLFFBQXBCLE1BQU0sZUFBZ0I7UUFDRSxRQUF4QixPQUFPLFNBQVMsUUFBVTtRQUUxQixPQUFNLFFBQVEsRUFBRSxFQUFFLEdBQUcsSUFBSSxLQUFLLFNBQVMsT0FBTyxTQUFTLEtBQUssSUFBSSxFQUFFO1FBQ3BELFFBQWQsTUFBTSxTQUFVO1FBQ1EsUUFBeEIsT0FBTyxTQUFTLFFBQVU7UUFFMUIsT0FBTSxRQUFRLEVBQUUsRUFBRSxHQUFHLElBQUksS0FBSyxTQUFTLE9BQU8sU0FBUyxLQUFLLElBQUksRUFBRTtRQUNoRCxRQUFsQixNQUFNLGFBQWM7UUFFcEIsT0FBTSxRQUFRLEVBQUUsRUFBRSxHQUFHLElBQUksS0FBSyxTQUFTLE9BQU8sU0FBUyxJQUFJLElBQUksRUFBRTtRQUNqRCxRQUFoQixNQUFNLFdBQVk7Ozs7UUFJbEIsT0FBTSxRQUFRLEVBQUUsRUFBRSxHQUFHLElBQUksS0FBSyxTQUFTLE9BQU8sU0FBUyxVQUFVLElBQUksSUFBSSxFQUFFO1FBQzNFLE1BQU07UUFDd0IsUUFBOUIsT0FBTyxTQUFTLGNBQWdCO1FBQ2hDLE1BQU07UUFDd0IsUUFBOUIsT0FBTyxTQUFTLGNBQWdCO1FBQ3BCLFFBQVosTUFBTSxPQUFROzs7O1FBSWQsUUFBUSxLQUFLLGFBQ1Q7OztRQUtKLE9BQU8sWUFBWSxFQUFFLEVBQUUsRUFBRTtRQUN6QixPQUFPLFlBQVksRUFBRSxJQUFJLEVBQUU7UUFDc0MsUUFBakUsS0FBSyxzQ0FBc0MsTUFBTSxLQUFLLE1BQU0sRUFBRSxNQUFPLEtBQUssVUFBVSxLQUFLLGNBQWMsS0FBSyxpQkFBaUIsRUFBRSxFQUFFLEVBQUUsTUFBTSxFQUFFLElBQUksRUFBRTs7OztRQUlqSixRQUFRLEtBQUssYUFDVDs7O1FBS0osT0FBTyxZQUFZLEVBQUUsRUFBRSxFQUFFO1FBQ3pCLE9BQU8sWUFBWSxFQUFFLElBQUksRUFBRTtRQUN3QyxRQUFuRSxLQUFLLHdDQUF3QyxNQUFNLEtBQUssTUFBTSxFQUFFLE1BQU8sS0FBSyxNQUFNLEtBQUssTUFBTSxLQUFLLGFBQWEsRUFBRSxFQUFFLEVBQUUsTUFBTSxFQUFFLElBQUksRUFBRTs7Ozs7O0lBS25JLE9BQU0sSUFBSSxPQUFPLE9BQU8sYUFBYSxJQUFJLEVBQUU7SUFFVixRQUFqQyxPQUFPLDJCQUE2QixNQUFNLElBQUksTUFBTSxPQUFPO0lBRTNELE9BQU0sSUFBSSxPQUFPLElBQUksRUFBRTtJQUVVLFFBQWpDLE9BQU8sMkJBQTZCLE1BQU0sSUFBSSxNQUFNLE9BQU87SUFFM0QsT0FBTSxJQUFJLE9BQU8sSUFBSSxHQUFHO0lBRVMsUUFBakMsT0FBTywwQkFBNEIifQ==
//# sourceURL=../../../kode/ked/test/edit.kode
