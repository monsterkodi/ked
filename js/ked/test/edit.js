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
            setup({layout:[0,0,30,6],lines:[line,'b'],view:[vx,0],hide:'mapscr'})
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
        setup({layout:[0,0,30,6],lines:['\tab','x\ty','\t\tz'],hide:'mapscr'})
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
        setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['abcdef'],cursors:[[2,0]],selections:[[0,0,2,0]]})
        compare(cells.get_mark(0,0),'selection')
        compare(cells.get_mark(1,0),'selection')
        compare(cells.get_mark(2,0),'main')
        compare(cells.get_mark(3,0),undefined)
        setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['abcdef','','ghijkl','mnopqr'],cursors:[[4,3]],selections:[[0,0,4,3]]})
        compare(cells.get_mark(0,0),'selection')
        compare(cells.get_mark(0,2),'selection')
        compare(cells.get_mark(0,3),'selection')
        compare(cells.get_mark(3,3),'selection')
        compare(cells.get_mark(4,3),'main')
    })
    await section("highlight cells", async function ()
    {
        setup({layout:[0,0,45,10],hide:'mapscr',init:true,lines:['abcdef'],highlights:[[0,0,3,0]],cursors:[[5,0]]})
        compare(cells.get_mark(0,0),'highlight')
        compare(cells.get_mark(2,0),'highlight')
        compare(cells.get_mark(3,0),undefined)
    })
    await section("cursor images", async function ()
    {
        t = ked.screen.t
        setup({layout:[0,0,45,12],hide:'mapscr',lines:['abc'],cursors:[[0,0]]})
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
        setup({layout:[0,0,45,12],hide:'mapscr',lines:['abcdefghijabcdefghijabcdefghijabcdefghij'],cursors:[[0,0]]})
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
        setup({layout:[0,0,45,12],hide:'mapscr',lines:['abcdefghijabcdefghijabcdefghijabcdefghij'],cursors:[[1,0]]})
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
}
toExport["edit"]._section_ = true
toExport["editor registry"] = async function ()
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
}
toExport["editor registry"]._section_ = true
toExport["syntaxAtPos"] = async function ()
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
}
toExport["syntaxAtPos"]._section_ = true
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZWRpdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9lZGl0LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQ1UsVUFBQTtJQUFTO0lBQUs7O09BQ0wsY0FBWjs7T0FDWSxXQUFQOztPQUNPLFlBQVo7T0FBa0IsWUFBbEI7O0FBRVAsU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPO0FBQ2hCLFFBQVMsT0FBTztBQUNoQixRQUFTLE9BQU87O1NBRWhCLEtBQU0sT0FBTSxPQUFLOztJQUNiLE9BQU87V0FDUCxPQUFPLE1BQU0sT0FBTSxLQUFLLFFBQVEsTUFBTSxNQUFNLEtBQUs7OztTQUVyRCxPQUFROzs7O3dCQUNvQyxLQUFLLE1BQU07OztRQUFoQjtRQUFuQyxJQUFJLElBQUcsRUFBRSxXQUFVLElBQUksSUFBSTs7SUFDM0IsT0FBTztXQUNQLE1BQU0sSUFBSSxNQUFNLGFBQWEsSUFBSTs7O1NBRXJDLE9BQVEsTUFBSyxHQUFFLEdBQUU7Ozs7SUFDYixRQUFRLE9BQU8sTUFBTSxJQUFFLEVBQUUsT0FBTyxNQUFNLElBQUU7V0FDeEMsT0FBTyxRQUFRLE9BQU8sUUFBUSxLQUFLLEtBQUssS0FBSyxLQUFLLE9BQU8sT0FBTyxNQUFNLEdBQUc7Ozs7OztRQU1yRSxPQUFPLFNBQVMsSUFBSSxPQUFPLE1BQU07UUFDakMsZ0JBQU87O1lBQ0gsT0FBTSxRQUFRLEVBQUUsRUFBRSxHQUFHLEdBQUcsT0FBTyxLQUFLLEtBQUssTUFBTSxHQUFHLEdBQUcsS0FBSzttQkFDMUQsTUFBTSxJQUFJOztRQUVQLFFBQVAsSUFBSSxHQUFLO1FBQ0YsUUFBUCxJQUFJLEdBQUs7UUFDRixRQUFQLElBQUksR0FBSztRQUNGLFFBQVAsSUFBSSxHQUFLO1FBQ0YsUUFBUCxJQUFJLElBQUs7UUFDRixRQUFQLElBQUksSUFBSztRQUNGLFFBQVAsSUFBSSxJQUFLO1FBQ0YsUUFBUCxJQUFJLElBQUs7Ozs7UUFJVCxPQUFNLFFBQVEsRUFBRSxFQUFFLEdBQUcsR0FBRyxPQUFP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
