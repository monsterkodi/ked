var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var a, args, b, cells, cls, cursorImages, editor, frame, headless, id, idpl, img, line, lines, maxLive, pl, posl, result, rngs, row, setup, state, syntax, t, unitOf, words, write

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let immutable = kxk.immutable

import harness from "../util/harness.js"

import belt from "../edit/tool/belt.js"

import color from "../theme/color.js"
import theme from "../theme/theme.js"

editor = ked.editor
setup = editor.setup
state = editor.state
cells = editor.cells

function key (combo, char = '')
{
    editor.grabFocus()
    return editor.onKey(combo,{type:'press',combo:combo,char:char})
}

function typed (keys)
{
    var k

    var list = _k_.list(keys.split(' '))
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        k = list[_a_]
        key(k,((k.length === 1 ? k : '')))
    }
    editor.draw()
    return cells.row(state.mainCursor()[1]).trim()
}

function mouse (type, x, y, opt = {})
{
    var cell

    cell = [editor.cells.x + x,editor.cells.y + y]
    return editor.onMouse(Object.assign({type:type,cell:cell,button:'left',count:1},opt))
}
toExport["edit"] = async function ()
{
    await section("horizontally scrolled long line", async function ()
    {
        line = 'ab🌾' + 'x'.repeat(40) + 'EN🌾z'
        row = function (vx)
        {
            setup({layout:[0,0,30,6],lines:[line,'b'],view:[vx,0]})
            return cells.row(0)
        }
        compare(row(0),'ab🌾 xxxxxxxxxxxxxxxxxxxxx')
        compare(row(2),'🌾 xxxxxxxxxxxxxxxxxxxxxxx')
        compare(row(3),'🌾xxxxxxxxxxxxxxxxxxxxxxxx')
        compare(row(4),'xxxxxxxxxxxxxxxxxxxxxxxxx')
        compare(row(30),'xxxxxxxxxxxxxxEN🌾 z')
        compare(row(40),'xxxxEN🌾 z')
        compare(row(45),'N🌾 z')
        compare(row(46),'🌾 z')
    })
    await section("tabs", async function ()
    {
        setup({layout:[0,0,30,6],lines:['\tab','x\ty','\t\tz']})
        compare(cells.row(0),'    ab')
        compare(cells.row(1),'x   y')
        compare(cells.row(2),'        z')
        compare(cells.get_char(0,0),' ')
        compare(cells.get_char(3,0),' ')
        compare(state.posForCell(4,0),[1,0])
        compare(state.posForCell(5,0),[2,0])
        compare(state.posForCell(4,1),[2,1])
        compare(ked.screen.renderString().includes('\t'),false)
    })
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
    await section("select down to end of last line", async function ()
    {
        setup({layout:[0,0,45,10],lines:['line a','line b'],cursors:[[2,1]]})
        key('shift+down')
        compare(state.mainCursor(),[6,1])
        compare(state.s.selections,[[2,1,6,1]])
    })
    await section("select up at bol includes cursor line", async function ()
    {
        setup({layout:[0,0,45,10],lines:['line a','line b','line c'],cursors:[[0,1]]})
        key('shift+up')
        compare(state.mainCursor(),[0,0])
        compare(state.s.selections,[[0,0,6,1]])
        key('shift+up')
        compare(state.mainCursor(),[0,0])
    })
    await section("mouse", async function ()
    {
        setup({layout:[0,0,45,10],lines:['alpha beta','gamma delta','x']})
        mouse('press',3,1)
        compare(state.mainCursor(),[3,1])
        compare(state.s.selections,[])
        mouse('drag',8,0)
        mouse('release',8,0)
        compare(state.s.selections,[[8,0,3,1]])
        compare(state.mainCursor(),[8,0])
        mouse('press',2,0)
        mouse('press',7,1,{shift:true})
        compare(state.s.selections,[[2,0,7,1]])
        compare(state.mainCursor(),[7,1])
        mouse('press',1,0)
        mouse('press',4,1,{alt:true})
        compare(state.s.cursors.map(function (c)
        {
            return [c[0],c[1]]
        }),[[1,0],[4,1]])
        mouse('press',7,0,{count:2})
        compare(state.s.selections,[[6,0,10,0]])
        mouse('drag',2,1)
        mouse('release',2,1)
        compare(state.s.selections,[[6,0,2,1]])
        mouse('press',2,1,{count:3})
        compare(state.s.selections,[[0,1,11,1]])
        mouse('press',1,2)
        mouse('drag',4,1)
        mouse('release',4,1)
        mouse('drag',0,0)
        compare(state.s.selections,[[4,1,1,2]])
    })
    await section("ascii header", async function ()
    {
        setup({layout:[0,0,45,10],lines:['x = y'],cursors:[[2,0]]})
        key('ctrl+3')
        compare(kseg.str(state.s.lines),'x = y')
        compare(state.mainCursor(),[2,0])
    })
    await section("selection", async function ()
    {
        setup({layout:[0,0,45,10],init:true,lines:['abcdef'],cursors:[[2,0]],selections:[[0,0,2,0]]})
        compare(cells.get_mark(0,0),'selection')
        compare(cells.get_mark(1,0),'selection')
        compare(cells.get_mark(2,0),'main')
        compare(cells.get_mark(3,0),undefined)
        setup({layout:[0,0,45,10],init:true,lines:['abcdef','','ghijkl','mnopqr'],cursors:[[4,3]],selections:[[0,0,4,3]]})
        compare(cells.get_mark(0,0),'selection')
        compare(cells.get_mark(0,2),'selection')
        compare(cells.get_mark(0,3),'selection')
        compare(cells.get_mark(3,3),'selection')
        compare(cells.get_mark(4,3),'main')
    })
    await section("highlight cells", async function ()
    {
        setup({layout:[0,0,45,10],init:true,lines:['abcdef'],highlights:[[0,0,3,0]],cursors:[[5,0]]})
        compare(cells.get_mark(0,0),'highlight')
        compare(cells.get_mark(2,0),'highlight')
        compare(cells.get_mark(3,0),undefined)
    })
    await section("cursor images", async function ()
    {
        t = ked.screen.t
        setup({layout:[0,0,45,12],lines:['abc'],cursors:[[0,0]]})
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
        setup({layout:[0,0,45,12],lines:['abcdefghijabcdefghijabcdefghijabcdefghij'],cursors:[[0,0]]})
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
        setup({layout:[0,0,45,12],lines:['abcdefghijabcdefghijabcdefghijabcdefghij'],cursors:[[1,0]]})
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
            compare(belt.insertTextAtPositions(lines,'ｔ',[[0,0]]),[kseg.segls('ｔline 1\nline 2'),[[1,0]]])
            compare(belt.insertTextAtPositions(kseg.segls('ｔline 1\nline 2'),'ｔ',[[1,0]]),[kseg.segls('ｔｔline 1\nline 2'),[[2,0]]])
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
    await section("lineRangesWithoutIndices", async function ()
    {
        compare(belt.lineRangesWithoutIndices([[0,5]],[]),[[0,5]])
        compare(belt.lineRangesWithoutIndices([[0,5]],[2]),[[0,1],[3,5]])
        compare(belt.lineRangesWithoutIndices([[0,5]],[0,5]),[[1,4]])
        compare(belt.lineRangesWithoutIndices([[0,5]],[1,2,3]),[[0,0],[4,5]])
        compare(belt.lineRangesWithoutIndices([[2,2],[4,6]],[2,6]),[[4,5]])
        compare(belt.lineRangesWithoutIndices([[2,2]],[7]),[[2,2]])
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
        compare(belt.moveLineRangesAndPositionsAtIndicesInDirection(lines,immutable([[0,1,0,1],[1,1,1,1]]),posl,[1,1],'down'),[['a','c','b'],[[0,2,0,2],[1,2,1,2]],[]])
        compare(belt.moveLineRangesAndPositionsAtIndicesInDirection(lines,immutable([[0,1,0,1],[1,1,1,1]]),posl,[1,1],'up'),[['b','a','c'],[[0,0,0,0],[1,0,1,0]],[]])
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
        setup({layout:[0,0,45,10],lines:['banana','x'],mc:[0,1]})
        compare(typed('b'),'bananax')
        compare(editor.complete.words,['banana'])
        compare(typed('a'),'bananax')
        compare(editor.complete.visible,true)
        compare(typed('tab'),'bananax')
        compare(editor.complete.visible,false)
        setup({layout:[0,0,45,10],lines:['banana','x'],mc:[0,1]})
        compare(typed('b a n a n a'),'bananax')
        compare(editor.complete.visible,false)
        setup({layout:[0,0,45,10],lines:['banana','x'],mc:[0,1]})
        compare(typed('b a x'),'baxx')
        compare(editor.complete.visible,false)
        setup({layout:[0,0,45,10],lines:['banana','x'],mc:[0,1]})
        compare(typed('b a n esc'),'banx')
        setup({layout:[0,0,45,10],lines:['banana',''],mc:[0,1]})
        compare(typed('b a tab'),'banana')
    })
    await section("typing into a completion keeps the selection", async function ()
    {
        setup({layout:[0,0,45,10],lines:['banana','bandana',''],mc:[0,2]})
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
    await section("scaled indent helpers", async function ()
    {
        await section("indentUnit", async function ()
        {
            compare(belt.indentUnit(1),4)
            compare(belt.indentUnit(2),2)
            compare(belt.indentUnit(3),1)
            compare(belt.indentUnit(4),1)
            compare(belt.indentUnit(7),1)
        })
        await section("scaledIndent", async function ()
        {
            compare(belt.scaledIndent(8,1,2),4)
            compare(belt.scaledIndent(4,2,1),8)
            compare(belt.scaledIndent(5,1,2),3)
            compare(belt.scaledIndent(6,1,4),2)
            compare(belt.scaledIndent(4,3,3),4)
            compare(belt.scaledIndent(0,1,3),0)
        })
        await section("tab with a unit", async function ()
        {
            lines = belt.seglsForText('line')
            compare(belt.insertTextAtPositions(lines,'\t',[[0,0]],2),[kseg.segls('  line'),[[2,0]]])
            compare(belt.insertTextAtPositions(lines,'\t',[[1,0]],2),[kseg.segls('l ine'),[[2,0]]])
            compare(belt.insertTextAtPositions(lines,'\t',[[0,0]],1),[kseg.segls(' line'),[[1,0]]])
            compare(belt.insertTextAtPositions(lines,'\t',[[0,0]]),[kseg.segls('    line'),[[4,0]]])
        })
        await section("baseStop", async function ()
        {
            compare(belt.baseStop(0,'tab'),4)
            compare(belt.baseStop(3,'tab'),4)
            compare(belt.baseStop(4,'tab'),8)
            compare(belt.baseStop(11,'tab'),12)
            compare(belt.baseStop(5,'indent'),9)
            compare(belt.baseStop(8,'indent'),12)
            compare(belt.baseStop(9,'deindent'),5)
            compare(belt.baseStop(3,'deindent'),0)
            compare(belt.baseStop(0,'deindent'),0)
            compare(belt.baseStop(8,'back'),4)
            compare(belt.baseStop(7,'back'),4)
            compare(belt.baseStop(3,'back'),0)
            compare(belt.baseStop(0,'back'),0)
        })
        await section("setIndentAtIndices", async function ()
        {
            lines = belt.seglsForText('        a\n    b\nc')
            compare(belt.setIndentAtIndices(lines,immutable([[0,0,8,0]]),immutable([[8,0],[6,1],[3,0]]),[[0,4],[1,6]]),[[kseg('    a'),kseg('      b'),kseg('c')],[[0,0,4,0]],[[4,0],[8,1],[3,0]]])
            compare(belt.setIndentAtIndices(lines,immutable([]),immutable([[2,0]]),[[0,8]]),[[kseg('        a'),kseg('    b'),kseg('c')],[],[[2,0]]])
        })
        await section("reindentLinesAtIndices", async function ()
        {
            lines = belt.seglsForText('        a\n    b\nc')
            compare(belt.reindentLinesAtIndices(lines,immutable([[0,0,8,0]]),immutable([[8,0],[6,1],[1,2]]),[[0,1,2],[1,2,1]]),[[kseg('    a'),kseg('        b'),kseg('c')],[[0,0,4,0]],[[4,0],[10,1],[1,2]],[[0,8],[1,8]]])
            compare(belt.reindentLinesAtIndices(lines,immutable([]),immutable([[2,0]]),[[0,1,2]]),[[kseg('    a'),kseg('    b'),kseg('c')],[],[[2,0]],[[0,8]]])
            compare(belt.reindentLinesAtIndices(lines,immutable([]),immutable([[0,2]]),[[2,1,3]]),[lines,[],[[0,2]],[[2,0]]])
        })
        await section("reindentLinesAtIndices with a remembered base", async function ()
        {
            lines = belt.seglsForText('    a')
            compare(belt.reindentLinesAtIndices(lines,immutable([]),immutable([[4,0]]),[[0,2,3,7]]),[[kseg('  a')],[],[[2,0]],[[0,7]]])
            compare(belt.reindentLinesAtIndices(lines,immutable([]),immutable([[4,0]]),[[0,2,3,20]]),[[kseg('   a')],[],[[3,0]],[[0,8]]])
            compare(belt.reindentLinesAtIndices(lines,immutable([]),immutable([[4,0]]),[[0,2,1,7]]),[[kseg('       a')],[],[[7,0]],[[0,7]]])
        })
        await section("indent with a unit per line", async function ()
        {
            lines = belt.seglsForText('a\nb')
            unitOf = function (i)
            {
                return (i === 0 ? 2 : 1)
            }
            compare(belt.indentLineRangesAndPositionsAtIndices(lines,immutable([]),immutable([[0,1]]),[0,1],unitOf),[[kseg('  a'),kseg(' b')],[],[[1,1]]])
            lines = belt.seglsForText('◆1\n  ◆2')
            unitOf = function (i)
            {
                return 2
            }
            compare(belt.deindentLineRangesAndPositionsAtIndices(lines,immutable([]),immutable([[2,1]]),[1],unitOf),[[kseg('◆1'),kseg('◆2')],[],[[0,1]]])
        })
    })
    await section("registry", async function ()
    {
        cls = ked.editor.constructor
        compare(cls.instances['editor'],ked.editor)
        a = new cls(ked.screen,'reg_a',['mouse'])
        compare(cls.instances['reg_a'],a)
        b = new cls(ked.screen,'reg_a',['mouse'])
        compare(cls.instances['reg_a'],b)
        a.del()
        compare(cls.instances['reg_a'],b)
        b.del()
        compare((cls.instances['reg_a'] != null),false)
    })
    await section("syntax", async function ()
    {
        await section("syntaxAtPos", async function ()
        {
            setup({ext:'kode',lines:['class Foo','x']})
            syntax = editor.syntaxAtPos([0,0])
            compare(syntax.x,0)
            compare(syntax.color,color.hex(theme.syntax.keyword))
            compare(syntax.class.length > 0,true)
            compare(syntax.class,editor.state.syntax.getClass(0,0))
            compare(editor.syntaxAtPos([1,0]).x,1)
            compare(editor.syntaxAtPos([5,0]).x,5)
            compare(editor.syntaxAtPos([8,0]).x,8)
            compare(editor.syntaxAtPos([5,0]).class,editor.state.syntax.getClass(5,0))
            compare(editor.syntaxAtPos([9,0]),null)
            compare(editor.syntaxAtPos([20,0]),null)
            compare(editor.syntaxAtPos([-1,0]),null)
            compare(editor.syntaxAtPos([0,5]),null)
            compare(editor.syntaxAtPos([0,-1]),null)
        })
        await section("syntaxColorAtMainCursor", async function ()
        {
            setup({ext:'kode',lines:['class Foo'],mc:[5,0]})
            compare(editor.syntaxColorAtMainCursor(),(color.hex(theme.syntax.keyword)))
            setup({ext:'kode',mc:[0,0]})
            compare(editor.syntaxColorAtMainCursor(),(color.hex(theme.syntax.keyword)))
            setup({ext:'kode',mc:[20,0]})
            compare(editor.syntaxColorAtMainCursor(),null)
        })
    })
    await section("cleanup", async function ()
    {
        ked.newFile()
    })
}
toExport["edit"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZWRpdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9lZGl0LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQ1UsVUFBQTtJQUFTO0lBQUs7O09BQ0wsY0FBWjs7T0FDWSxXQUFQOztPQUNPLFlBQVo7T0FBa0IsWUFBbEI7O0FBRVAsU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPO0FBQ2hCLFFBQVMsT0FBTztBQUNoQixRQUFTLE9BQU87O1NBRWhCLEtBQU0sT0FBTSxPQUFLOztJQUNiLE9BQU87V0FDUCxPQUFPLE1BQU0sT0FBTSxLQUFLLFFBQVEsTUFBTSxNQUFNLEtBQUs7OztTQUVyRCxPQUFROzs7O3dCQUNvQyxLQUFLLE1BQU07OztRQUFoQjtRQUFuQyxJQUFJLElBQUcsRUFBRSxXQUFVLElBQUksSUFBSTs7SUFDM0IsT0FBTztXQUNQLE1BQU0sSUFBSSxNQUFNLGFBQWEsSUFBSTs7O1NBRXJDLE9BQVEsTUFBSyxHQUFFLEdBQUU7Ozs7SUFDYixRQUFRLE9BQU8sTUFBTSxJQUFFLEVBQUUsT0FBTyxNQUFNLElBQUU7V0FDeEMsT0FBTyxRQUFRLE9BQU8sUUFBUSxLQUFLLEtBQUssS0FBSyxLQUFLLE9BQU8sT0FBTyxNQUFNLEdBQUc7Ozs7OztRQU1yRSxPQUFPLFNBQVMsSUFBSSxPQUFPLE1BQU07UUFDakMsZ0JBQU87O1lBQ0gsT0FBTSxRQUFRLEVBQUUsRUFBRSxHQUFHLEdBQUcsT0FBTyxLQUFLLEtBQUssTUFBTSxHQUFHO21CQUNsRCxNQUFNLElBQUk7O1FBRVAsUUFBUCxJQUFJLEdBQUs7UUFDRixRQUFQLElBQUksR0FBSztRQUNGLFFBQVAsSUFBSSxHQUFLO1FBQ0YsUUFBUCxJQUFJLEdBQUs7UUFDRixRQUFQLElBQUksSUFBSztRQUNGLFFBQVAsSUFBSSxJQUFLO1FBQ0YsUUFBUCxJQUFJLElBQUs7UUFDRixRQUFQLElBQUksSUFBSzs7OztRQUlULE9BQU0sUUFBUSxFQUFFLEVBQUUsR0FBRyxHQUFHLE9BQU8sT0FBTyxPQUFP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
