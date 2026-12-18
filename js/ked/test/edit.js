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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZWRpdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9lZGl0LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQ1UsVUFBQTtJQUFTO0lBQUs7O09BQ0wsY0FBWjs7T0FDWSxXQUFQOztPQUNPLFlBQVo7T0FBa0IsWUFBbEI7O0FBRVAsU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPO0FBQ2hCLFFBQVMsT0FBTztBQUNoQixRQUFTLE9BQU87O1NBRWhCLEtBQU0sT0FBTSxPQUFLOztJQUNiLE9BQU87V0FDUCxPQUFPLE1BQU0sT0FBTSxLQUFLLFFBQVEsTUFBTSxNQUFNLEtBQUs7OztTQUVyRCxPQUFROzs7O3dCQUNvQyxLQUFLLE1BQU07OztRQUFoQjtRQUFuQyxJQUFJLElBQUcsRUFBRSxXQUFVLElBQUksSUFBSTs7SUFDM0IsT0FBTztXQUNQLE1BQU0sSUFBSSxNQUFNLGFBQWEsSUFBSTs7O1NBRXJDLE9BQVEsTUFBSyxHQUFFLEdBQUU7Ozs7SUFDYixRQUFRLE9BQU8sTUFBTSxJQUFFLEVBQUUsT0FBTyxNQUFNLElBQUU7V0FDeEMsT0FBTyxRQUFRLE9BQU8sUUFBUSxLQUFLLEtBQUssS0FBSyxLQUFLLE9BQU8sT0FBTyxNQUFNLEdBQUc7Ozs7OztRQU1yRSxPQUFPLFNBQVMsSUFBSSxPQUFPLE1BQU07UUFDakMsZ0JBQU87O1lBQ0gsT0FBTSxRQUFRLEVBQUUsRUFBRSxHQUFHLEdBQUcsT0FBTyxLQUFLLEtBQUssTUFBTSxHQUFHLEdBQUcsS0FBSzttQkFDMUQsTUFBTSxJQUFJOztRQUVQLFFBQVAsSUFBSSxHQUFLO1FBQ0YsUUFBUCxJQUFJLEdBQUs7UUFDRixRQUFQLElBQUksR0FBSztRQUNGLFFBQVAsSUFBSSxHQUFLO1FBQ0YsUUFBUCxJQUFJLElBQUs7UUFDRixRQUFQLElBQUksSUFBSztRQUNGLFFBQVAsSUFBSSxJQUFLO1FBQ0YsUUFBUCxJQUFJLElBQUs7Ozs7UUFJVCxPQUFNLFFBQVEsRUFBRSxFQUFFLEdBQUcsSUFBSSxPQUFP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
