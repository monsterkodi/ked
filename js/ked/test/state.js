var toExport = {}
var cells, count, imgs, keys, li, names, parsed, r, s, st, text, tmpx

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let util = kxk.util

import belt from "../edit/tool/belt.js"
import register from "../edit/tool/register.js"

import state from "../edit/state.js"
import mode from "../edit/mode.js"

import dumpstate from "../util/dumpstate.js"

tmpx = util.testPath('x')

global.lf = function (...args)
{
    console.log(args.map(function (a)
    {
        return `${a}`
    }).join(' '))
}
cells = {cols:55,rows:66}
s = new state(cells,'test')

function txt (t)
{
    return compare(kseg.str(s.s.lines),t)
}

function cur (x, y)
{
    return compare(s.mainCursor(),[x,y])
}

function mul (...c)
{
    return compare(s.allCursors(),c)
}

function sel (...r)
{
    return compare(s.allSelections(),r)
}
toExport["state"] = async function ()
{
    text = `line 1
line 2
line 3`
    s.syntax.ext = 'kode'
    s.loadLines(belt.linesForText(text))
    txt(text)
    await section("editing", async function ()
    {
        s.setMainCursor(1,1)
        cur(1,1)
        s.insert('x')
        cur(2,1)
        txt(`line 1
lxine 2
line 3`)
        s.delete('back')
        cur(1,1)
        txt(text)
    })
    await section("move lines", async function ()
    {
        s.moveSelectionOrCursorLines('up')
        cur(1,0)
        txt(`line 2
line 1
line 3`)
        s.moveSelectionOrCursorLines('down')
        cur(1,1)
        txt(text)
    })
    await section("multiple", async function ()
    {
        s.expandCursors('up')
        mul([1,0],[1,1])
        s.expandCursors('down')
        mul([1,0],[1,1],[1,2])
        s.moveCursors('left')
        mul([0,0],[0,1],[0,2])
        s.moveCursorsAndSelect('right')
        mul([1,0],[1,1],[1,2])
        sel([0,0,1,0],[0,1,1,1],[0,2,1,2])
        s.moveCursors('right',{jump:['ws','word','empty','punct']})
        mul([4,0],[4,1],[4,2])
        sel([0,0,1,0],[0,1,1,1],[0,2,1,2])
        s.selectAllLines()
        mul([4,0],[4,1],[4,2])
        sel([0,0,6,2])
        s.selectAllLines()
        mul([4,0],[4,1],[4,2])
        sel()
        s.moveCursors('right')
        s.moveCursorsAndSelect('left',{jump:['word']})
        s.moveCursorsAndSelect('left',{jump:['word']})
        mul([0,0],[0,1],[0,2])
        sel([0,0,5,0],[0,1,5,1],[0,2,5,2])
        s.insert('\n')
        mul([0,1],[0,3],[0,5])
        sel()
        txt(`
1

2

3`)
    })
    await section("backtrack selection", async function ()
    {
        s.loadLines(belt.linesForText('abcdef'))
        s.setMainCursor(2,0)
        s.moveCursorsAndSelect('right')
        cur(3,0)
        sel([2,0,3,0])
        s.moveCursorsAndSelect('right')
        cur(4,0)
        sel([2,0,4,0])
        s.moveCursorsAndSelect('left')
        cur(3,0)
        sel([2,0,3,0])
        s.moveCursorsAndSelect('left')
        cur(2,0)
        sel()
        s.moveCursorsAndSelect('left')
        cur(1,0)
        sel([1,0,2,0])
    })
    await section("select to a position", async function ()
    {
        s.loadLines(belt.linesForText('abcdef\nghij'))
        s.setMainCursor(1,0)
        s.setMainCursorAndSelect(3,0)
        cur(3,0)
        sel([1,0,3,0])
        s.setMainCursorAndSelect(2,1)
        cur(2,1)
        sel([1,0,2,1])
        s.setMainCursorAndSelect(0,0)
        sel([0,0,2,1])
    })
    await section("backtrack selection stays sticky after moving", async function ()
    {
        s.loadLines(belt.linesForText('abcdef'))
        s.setMainCursor(2,0)
        s.moveCursorsAndSelect('right')
        s.moveCursorsAndSelect('right')
        s.moveCursors('right')
        cur(5,0)
        sel([2,0,4,0])
        s.moveCursorsAndSelect('right')
        cur(6,0)
        sel([2,0,4,0],[5,0,6,0])
    })
    await section("backtrack selection with multiple cursors", async function ()
    {
        s.loadLines(belt.linesForText("one\ntwo\nthree\nfour"))
        s.setCursors([[0,0],[0,1]])
        s.moveCursorsAndSelect('down')
        mul([0,1],[0,2])
        sel([0,0,0,2])
        s.moveCursorsAndSelect('down')
        mul([0,2],[0,3])
        sel([0,0,0,3])
        s.moveCursorsAndSelect('up')
        mul([0,1],[0,2])
        sel([0,0,0,2])
        s.moveCursorsAndSelect('up')
        mul([0,0],[0,1])
        sel()
    })
    await section("backtrack selection past end of line", async function ()
    {
        s.loadLines(belt.linesForText("abc\ndefgh"))
        s.setMainCursor(5,0)
        s.moveCursorsAndSelect('down')
        cur(5,1)
        sel([3,0,5,1])
        s.moveCursorsAndSelect('up')
        cur(5,0)
        sel()
    })
    await section("unicode", async function ()
    {
        text = `s = "🧑🌾"
line 3`
        s.syntax.ext = 'kode'
        s.loadSegls(belt.seglsForText(text))
        txt(text)
        s.toggleCommentAtSelectionOrCursorLines()
        txt(`# s = "🧑🌾"
line 3`)
        s.toggleCommentAtSelectionOrCursorLines()
        txt(text)
    })
    await section("cursor right of a wide character", async function ()
    {
        s.loadLines(['ab🌾c','x'])
        s.setMainCursor(0,0)
        s.moveCursors('eol')
        cur(4,0)
        compare(s.cursorCell(s.s.main),[5,0])
        s.moveCursors('left')
        cur(3,0)
        compare(s.cursorCell(s.s.main),[4,0])
        s.insert('Z')
        txt("ab🌾Zc\nx")
        cur(4,0)
        compare(s.cursorCell(s.s.main),[5,0])
        compare(s.posForCell(2,0),[2,0])
        compare(s.posForCell(4,0),[3,0])
        compare(s.posForCell(6,0),[5,0])
        compare(s.posForCell(9,0),[8,0])
        s.loadLines(['x','ab🌾c'])
        s.setMainCursor(0,0)
        s.moveCursors('eof')
        cur(4,1)
    })
    await section("selection", async function ()
    {
        text = `'a'        ▸ 1
'🔧'       ▸ 2
'字'       ▸ 2
'字的模块' ▸ 8
'👁'        ▸ 1
'🖌'        ▸ 1
'🛠'        ▸ 1
'🧑‍🌾'       ▸ 4
'🔥'       ▸ 2
'💩'       ▸ 2`
        s.syntax.ext = 'kode'
        s.loadSegls(belt.seglsForText(text))
        txt(text)
        s.selectAllLines()
        sel([0,0,13,9])
        s.moveCursorsToEndOfSelections()
        sel([0,0,13,9])
        mul([14,0],[13,1],[13,2],[10,3],[14,4],[14,5],[14,6],[13,7],[13,8],[13,9])
        s.deselect()
        sel()
        mul([14,0],[13,1],[13,2],[10,3],[14,4],[14,5],[14,6],[13,7],[13,8],[13,9])
        s.moveCursors('bol')
        mul([0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[0,8],[0,9])
        s.selectMoreLines()
        sel([0,0,13,9])
        mul([14,0],[13,1],[13,2],[10,3],[14,4],[14,5],[14,6],[13,7],[13,8],[13,9])
        s.deselect()
        s.delete('back')
        txt(`'a'        ▸ 
'🔧'       ▸ 
'字'       ▸ 
'字的模块' ▸ 
'👁'        ▸ 
'🖌'        ▸ 
'🛠'        ▸ 
'🧑‍🌾'       ▸ 
'🔥'       ▸ 
'💩'       ▸ `)
        s.delete('back')
        s.moveCursors('left')
        s.delete('back')
        txt(`'a'       ▸
'🔧'      ▸
'字'      ▸
'字的模块'▸
'👁'       ▸
'🖌'       ▸
'🛠'       ▸
'🧑‍🌾'      ▸
'🔥'      ▸
'💩'      ▸`)
        s.delete('back',true)
        txt(`'a'▸
'🔧'▸
'字'▸
'字的模块▸
'👁'▸
'🖌'▸
'🛠'▸
'🧑‍🌾'▸
'🔥'▸
'💩'▸`)
    })
    await section("empty", async function ()
    {
        s.syntax.ext = 'kode'
        s.loadLines(belt.linesForText(''))
        txt('')
        cur(0,0)
        s.insert('\n')
        txt('\n')
        cur(0,1)
        compare(s.s.lines,[[],[]])
    })
    await section("delete back", async function ()
    {
        text = `xxxx            1
xxxx         .  2
xxxx    .       3`
        s.syntax.ext = 'kode'
        s.loadLines(belt.linesForText(text))
        s.setMainCursor(16,0)
        s.expandCursors('down')
        s.expandCursors('down')
        s.expandCursors('down')
        mul([16,0],[16,1],[16,2])
        s.delete('back')
        mul([14,0],[14,1],[14,2])
        s.delete('back')
        mul([13,0],[13,1],[13,2])
        s.delete('back')
        mul([12,0],[12,1],[12,2])
        s.delete('back')
        mul([9,0],[9,1],[9,2])
        s.delete('back')
        mul([8,0],[8,1],[8,2])
        s.delete('back')
        mul([4,0],[4,1],[4,2])
    })
    await section("cloneSelectionAndCursorLines", async function ()
    {
        text = `line 1
line 2
line 3`
        s.loadLines(belt.linesForText(text))
        s.cloneSelectionAndCursorLines('down')
        txt(`line 1
line 1
line 2
line 3`)
        mul([0,1])
        s.expandCursors('down')
        mul([0,1],[0,2])
        s.cloneSelectionAndCursorLines('down')
        txt(`line 1
line 1
line 2
line 1
line 2
line 3`)
        mul([0,3],[0,4])
        s.expandCursors('down')
        s.moveCursors('right')
        mul([1,3],[1,4],[1,5])
        s.cloneSelectionAndCursorLines('down')
        txt(`line 1
line 1
line 2
line 1
line 2
line 3
line 1
line 2
line 3`)
    })
    await section("sortSelectionsOrCursorLines sorts cursor lines", async function ()
    {
        text = `line 2
line 3
line 1`
        s.loadLines(belt.linesForText(text))
        s.setCursors([[2,0],[2,1],[2,2]])
        s.sortSelectionsOrCursorLines()
        txt(`line 1
line 2
line 3`)
        sel([0,0,6,2])
        mul([6,0],[6,1],[6,2])
        s.sortSelectionsOrCursorLines()
        txt(`line 3
line 2
line 1`)
        sel([0,0,6,2])
        mul([6,0],[6,1],[6,2])
    })
    await section("sortSelectionsOrCursorLines toggles sort direction", async function ()
    {
        text = `line 3
--
line 1
--
line 2`
        s.loadLines(belt.linesForText(text))
        s.setCursors([[0,0],[0,2],[0,4]])
        s.sortSelectionsOrCursorLines()
        txt(`line 1
--
line 2
--
line 3`)
        sel([0,0,6,0],[0,2,6,2],[0,4,6,4])
        mul([6,0],[6,2],[6,4])
        s.sortSelectionsOrCursorLines()
        txt(`line 3
--
line 2
--
line 1`)
        sel([0,0,6,0],[0,2,6,2],[0,4,6,4])
        mul([6,0],[6,2],[6,4])
        s.sortSelectionsOrCursorLines()
        txt(`line 1
--
line 2
--
line 3`)
        sel([0,0,6,0],[0,2,6,2],[0,4,6,4])
        mul([6,0],[6,2],[6,4])
    })
    await section("sortSelections adjusts range widths and cursors", async function ()
    {
        text = `banana
--
apple
--
cherry`
        s.loadLines(belt.linesForText(text))
        s.setSelections([[0,0,6,0],[0,2,5,2],[0,4,6,4]])
        s.setCursors([[6,0],[5,2],[6,4]])
        s.sortSelectionsOrCursorLines()
        txt(`apple
--
banana
--
cherry`)
        sel([0,0,5,0],[0,2,6,2],[0,4,6,4])
        mul([5,0],[6,2],[6,4])
        s.sortSelectionsOrCursorLines()
        txt(`cherry
--
banana
--
apple`)
        sel([0,0,6,0],[0,2,6,2],[0,4,5,4])
        mul([6,0],[6,2],[5,4])
    })
    await section("sortSelections splits multi line selections", async function ()
    {
        text = `c
b
a`
        s.loadLines(belt.linesForText(text))
        s.setSelections([[0,0,1,2]])
        s.setCursors([[1,2]])
        s.sortSelectionsOrCursorLines()
        txt(`a
b
c`)
        sel([0,0,1,2])
        mul([1,0],[1,1],[1,2])
        s.sortSelectionsOrCursorLines()
        txt(`c
b
a`)
        sel([0,0,1,2])
        mul([1,0],[1,1],[1,2])
    })
    await section("deleteRanges", async function ()
    {
        text = `line 1
line 2
line 3`
        s.loadLines(belt.linesForText(text))
        s.deleteRanges([[0,0,2,0]])
        txt(`ne 1
line 2
line 3`)
        s.deleteRanges([[2,0,2,1]])
        txt(`nene 2
line 3`)
        s.deleteRanges([[6,0,0,1]])
        txt(`nene 2line 3`)
    })
    await section("joinLines", async function ()
    {
        text = `line 1
line 2
line 3`
        s.loadLines(belt.linesForText(text))
        s.joinLines()
        txt(`line 1line 2
line 3`)
    })
    await section("undo keeps the cached lines in sync", async function ()
    {
        s.syntax.ext = 'kode'
        s.loadLines(['aaa','bbb','ccc'])
        s.setMainCursor(1,1)
        s.insert('x')
        s.undo()
        txt('aaa\nbbb\nccc')
        compare(kseg.str(s.segls),'aaa\nbbb\nccc')
        s.redo()
        txt('aaa\nbxbb\nccc')
        compare(kseg.str(s.segls),'aaa\nbxbb\nccc')
    })
    await section("undo invalidates the display row cache", async function ()
    {
        s.syntax.ext = 'md'
        s.applyScales({enabled:true,md:{h1:3}})
        s.loadLines(['# h1','text'])
        compare(s.totalRows(),4)
        s.setLines(['# h1','# h1','text'])
        compare(s.totalRows(),7)
        s.undo()
        compare(s.totalRows(),4)
    })
    await section("the widest line follows edits", async function ()
    {
        s.syntax.ext = 'txt'
        s.loadLines(['a','bb'])
        s.rowPrefix()
        compare(s.maxWidthCache,2)
        s.setMainCursor(1,0)
        s.insert('xx')
        s.rowPrefix()
        compare(s.maxWidthCache,3)
        s.setMainCursor(2,1)
        s.insert('yyyyyyyy')
        s.rowPrefix()
        compare(s.maxWidthCache,10)
        txt('axx\nbbyyyyyyyy')
    })
    await section("replaceLineRanges applies all edits in one undo step", async function ()
    {
        s.loadLines(['a','b','c','d','e'])
        s.replaceLineRanges([[1,1,[kseg('B')]],[3,1,[kseg('D1'),kseg('D2')]]])
        txt('a\nB\nc\nD1\nD2\ne')
        s.undo()
        txt('a\nb\nc\nd\ne')
    })
    await section("replaceLineRanges moves cursors after changed lines", async function ()
    {
        s.loadLines(['a','b','c','d'])
        s.setCursors([[0,0],[2,3]])
        s.replaceLineRanges([[1,1,[kseg('B1'),kseg('B2')]]])
        compare(s.allCursors(),[[0,0],[1,4]])
    })
    await section("replaceLineRanges moves cursors out of removals", async function ()
    {
        s.loadLines(['a','b','c','d'])
        s.setCursors([[0,2]])
        s.replaceLineRanges([[1,2,[]]])
        compare(s.s.lines.length,2)
        compare(s.mainCursor(),[0,1])
    })
    await section("styling a multi line selection covers every line", async function ()
    {
        s.loadLines(['abcd','efgh','ijkl'])
        s.setSelections([[2,0,2,2]])
        s.toggleSueFlag('u')
        compare(s.s.sue.length,3)
        compare(s.s.sue[0].value,[34,2,1,'u'])
        compare(s.s.sue[1].value,[34,4,1,'u'])
        compare(s.s.sue[2].value,[34,2,1,'u'])
        s.toggleSueFlag('u')
        compare(s.s.sue,[])
    })
    await section("the sue areas of a line follow every change", async function ()
    {
        s.loadLines(['abcd','efgh','ijkl'])
        s.setSelections([[2,0,2,2]])
        s.toggleSueFlag('u')
        compare(s.sueOnLine(0).map(function (a)
        {
            return a.value
        }),[[34,2,1,'u']])
        compare(s.sueOnLine(1).map(function (a)
        {
            return a.value
        }),[[34,4,1,'u']])
        compare(s.sueOnLine(3),[])
        s.setSelections([[0,1,4,1]])
        s.toggleSueFlag('u')
        compare(s.sueOnLine(1),[])
        compare(s.sueOnLine(2).map(function (a)
        {
            return a.value
        }),[[34,2,1,'u']])
        s.setSelections([[0,0,4,2]])
        s.toggleSueFlag('u')
        for (li = 0; li < 3; li++)
        {
            compare(s.sueOnLine(li),s.s.sue.filter(function (a)
            {
                return a.y === li
            }))
        }
    })
    await section("the cells of a line come from its cached layout", async function ()
    {
        s.loadLines(['ab','cde'])
        compare(s.lineCells(1),[0,1,2,3])
        compare((s.lineCells(1) === s.lineLayout(1).cells),true)
        compare((s.lineCells(1) === s.lineCells(1)),true)
        s.loadLines(['ab','c🌾e'])
        compare(s.lineCells(1),[0,1,3,4])
    })
    await section("styling with several cursors styles every word", async function ()
    {
        s.loadLines(['one two three'])
        s.setSelections([])
        s.setCursors([[0,0],[8,0]])
        s.toggleSueFlag('s')
        compare(s.s.sue.length,2)
        compare(s.s.sue[0].x,0)
        compare(s.s.sue[0].value,[34,3,1,'s'])
        compare(s.s.sue[1].x,8)
        compare(s.s.sue[1].value,[34,5,1,'s'])
    })
    await section("a partial selection is scaled by a run", async function ()
    {
        s.loadLines(['xx BIG yy'])
        s.setSelections([[3,0,6,0]])
        s.stepScales(1)
        compare(s.s.sue,[{x:3,y:0,value:[41,-1,1,2]},{x:6,y:0,value:[99,-1,1,41]}])
        s.stepScales(1)
        compare(s.s.sue[0].value,[41,-1,1,3])
        s.stepScales(-1)
        s.stepScales(-1)
        compare(s.s.sue,[])
    })
    await section("typing at the start of a run joins the run", async function ()
    {
        s.loadLines(['xx BIG yy'])
        s.setSelections([[3,0,6,0]])
        s.stepScales(1)
        s.setSelections([])
        s.setMainCursor(3,0)
        s.insert('X')
        txt('xx XBIG yy')
        compare(s.s.sue,[{x:3,y:0,value:[41,-1,1,2]},{x:7,y:0,value:[99,-1,1,41]}])
    })
    await section("typing at the end of a run joins the run", async function ()
    {
        s.loadLines(['xx BIG yy'])
        s.setSelections([[3,0,6,0]])
        s.stepScales(1)
        s.setSelections([])
        s.setMainCursor(6,0)
        s.insert('X')
        txt('xx BIGX yy')
        compare(s.s.sue,[{x:3,y:0,value:[41,-1,1,2]},{x:7,y:0,value:[99,-1,1,41]}])
    })
    await section("typing before a run stays outside it", async function ()
    {
        s.loadLines(['xx BIG yy'])
        s.setSelections([[3,0,6,0]])
        s.stepScales(1)
        s.setSelections([])
        s.setMainCursor(2,0)
        s.insert('X')
        txt('xxX BIG yy')
        compare(s.s.sue,[{x:4,y:0,value:[41,-1,1,2]},{x:7,y:0,value:[99,-1,1,41]}])
    })
    await section("a whole line selection scales the line", async function ()
    {
        s.loadLines(['abcd'])
        s.setSelections([[0,0,4,0]])
        s.stepScales(1)
        compare(s.s.sue,[{x:0,y:0,value:[40,-1,1,2]}])
    })
    await section("cursors scale their lines", async function ()
    {
        s.loadLines(['a','b'])
        s.setSelections([])
        s.setCursors([[0,0],[0,1]])
        s.stepScales(1)
        compare(s.s.sue.length,2)
        compare(s.s.sue[0].value,[40,-1,1,2])
    })
    await section("clearing takes the runs away too", async function ()
    {
        s.loadLines(['xx BIG yy'])
        s.setSelections([[3,0,6,0]])
        s.stepScales(1)
        s.clearScales()
        compare(s.s.sue,[])
    })
    await section("clearing decoration on a multiline selection", async function ()
    {
        s.loadLines(['aaaa','bbbb','cccc'])
        s.setSue(0,0,[31,4,1,'#f00'])
        s.setSue(0,1,[31,4,1,'#f00'])
        s.setSue(0,2,[31,4,1,'#f00'])
        s.setSelections([[2,0,2,2]])
        s.clearSueAtCursorOrSelection()
        compare(s.s.sue,[{x:0,y:0,value:[31,2,1,'#f00']},{x:2,y:2,value:[31,2,1,'#f00']}])
    })
    await section("clearing decoration on full lines removes areas", async function ()
    {
        s.loadLines(['aaaa','bbbb','cccc'])
        s.setSue(0,0,[31,4,1,'#f00'])
        s.setSue(0,1,[31,4,1,'#f00'])
        s.setSue(0,2,[31,4,1,'#f00'])
        s.setSelections([[0,0,0,2]])
        s.clearSueAtCursorOrSelection()
        compare(s.s.sue,[{x:0,y:2,value:[31,4,1,'#f00']}])
    })
}
toExport["state"]._section_ = true
toExport["dumpstate"] = async function ()
{
    await section("a plain state carries its file", async function ()
    {
        s = new state(cells,'plain')
        compare(dumpstate.tags(s,tmpx),`[file: ${tmpx}]`)
    })
    await section("the active modes and a pending ex command are shown", async function ()
    {
        await mode.loaded
        s = new state(cells,'modes')
        s.allowedModes.unype = true
        s.allowedModes.novim = true
        s.startMode('unype')
        s.startMode('novim')
        mode.get(s,'novim').ex = 'q'
        compare(dumpstate.tags(s,tmpx),`[modes: novim unype] [pending: :q] [file: ${tmpx}]`)
    })
    await section("a changed buffer is dirty", async function ()
    {
        s = new state(cells,'dirty')
        s.clearHistory()
        s.insert('x')
        compare(dumpstate.tags(s,tmpx),`[dirty] [undo 1] [file: ${tmpx}]`)
        compare(dumpstate.tags(s,tmpx,'editor'),`[focus: editor] [dirty] [undo 1] [file: ${tmpx}]`)
    })
    await section("scaled cursors show their height", async function ()
    {
        imgs = [{i:1,x:4,y:2,h:60},{i:2,x:1,y:0,h:20},{i:2,x:3,y:0,h:40},{i:2,x:5,y:1,h:20},{i:3,x:0,y:0,h:200}]
        names = {1:'cursor',2:'multi',3:'cellrect'}
        compare(dumpstate.imageBoxes(imgs,names,20),['cursor 4:2 h3','multi 1:0-5:1×2','multi 3:0 h2','cellrect 0:0'])
    })
}
toExport["dumpstate"]._section_ = true
toExport["registers"] = async function ()
{
    await section("named and unnamed registers", async function ()
    {
        r = new register
        r.write('"',{lines:['one'],linewise:false},'yank')
        compare(r.read('"').lines,['one'])
        compare(r.read('0').lines,['one'])
        r.write('a',{lines:['aye'],linewise:false},'yank')
        compare(r.read('a').lines,['aye'])
        compare(r.read('"').lines,['aye'])
        compare(r.read('0').lines,['one'])
        r.write('A',{lines:['two'],linewise:true},'yank')
        compare(r.read('a').lines,['aye','two'])
    })
    await section("numbered registers", async function ()
    {
        r = new register
        r.write('a',{lines:['first'],linewise:true},'delete')
        compare(r.read('"').lines,['first'])
        compare(r.read('1').lines,['first'])
        r.write('b',{lines:['second'],linewise:true},'delete')
        compare(r.read('1').lines,['second'])
        compare(r.read('2').lines,['first'])
        r.write('x',{lines:['small'],linewise:false},'delete')
        compare(r.read('-').lines,['small'])
        compare(r.read('1').lines,['second'])
    })
    await section("black hole", async function ()
    {
        r = new register
        r.write('a',{lines:['keep'],linewise:true},'delete')
        r.write('_',{lines:['gone'],linewise:true},'delete')
        compare(r.read('"').lines,['keep'])
        compare(r.read('a').lines,['keep'])
        compare(r.read('1').lines,['keep'])
    })
    await section("macro registers", async function ()
    {
        r = new register
        keys = [{key:'x',combo:'x',char:'x'},{key:'return',combo:'return',char:'\n'}]
        r.setMacro('a',keys)
        compare(r.read('a').keys.length,2)
        compare(register.textForValue(r.read('a')),"x\n")
        r.setMacro('A',[{key:'j',combo:'j',char:'j'}])
        compare(r.read('a').keys.length,3)
        compare(register.textForValue(r.read('a')),"x\nj")
        parsed = register.keysForText("x<Esc>y")
        compare(parsed.length,3)
        compare(parsed[1].key,'esc')
    })
    await section("a silent cursor restore", async function ()
    {
        st = new state({cols:20,rows:6},'silent_state')
        st.loadLines(['abc','def','ghi'])
        count = 0
        st.on('cursorsSet',function ()
        {
            return count += 1
        })
        st.setCursors([[1,1]])
        compare(count,1)
        st.setCursors([[2,2]],{silent:true})
        compare(count,1)
        compare(st.mainCursor(),[2,2])
    })
    await section("dirty", async function ()
    {
        st = new state({cols:20,rows:6},'dirty_state')
        st.loadLines(['abc','def','ghi'])
        compare(st.isDirty(),false)
        st.setSelections([[0,0,2,1]])
        st.clearCursorsHighlightsAndSelections()
        compare(st.isDirty(),false)
        st.setSelections([[0,0,2,1]])
        st.deleteSelection()
        compare(st.isDirty(),true)
        st.undo()
        compare(kseg.str(st.s.lines),'abc\ndef\nghi')
        compare(st.isDirty(),false)
        st.insert('x')
        compare(st.isDirty(),true)
        st.undo()
        compare(st.isDirty(),false)
        st.redo()
        compare(st.isDirty(),true)
        st.clearHistory()
        compare(st.isDirty(),false)
        st.changeSue([{x:0,y:0,value:'a'}])
        compare(st.isDirty(),true)
        st.undo()
        compare(st.isDirty(),false)
    })
}
toExport["registers"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3RhdGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvc3RhdGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQ1UsVUFBQTtJQUFTO0lBQUs7O09BQ0wsV0FBUDtPQUFZLGVBQVo7O09BQ08sWUFBWjtPQUFrQixXQUFsQjs7T0FDWSxnQkFBWjs7QUFFUCxPQUFPLEtBQUssU0FBUzs7QUFFckIsT0FBTyxlQUFJOztJQUFXLFlBQUksS0FBSyxjQUFLOztrQkFBUztPQUFLLEtBQUs7O0FBRXZELFNBQVEsS0FBSyxHQUFHLEtBQUs7QUFDckIsUUFBUSxNQUFNLE1BQU07O1NBRXBCLEtBQU07O1dBQTRCLFFBQXBCLEtBQUssSUFBSSxFQUFFLEVBQUUsT0FBUzs7O1NBQ3BDLEtBQU0sR0FBRTs7V0FBcUIsUUFBZixFQUFFLGNBQWdCLEVBQUU7OztTQUNsQyxLQUFNOztXQUF1QixRQUFmLEVBQUUsYUFBZTs7O1NBQy9CLEtBQU07O1dBQTBCLFFBQWxCLEVBQUUsZ0JBQWtCOzs7O0lBSWhDLE9BQU87OztJQU1QLEVBQUUsT0FBTyxNQUFNO0lBQ2YsRUFBRSxVQUFVLEtBQUssYUFBYTtJQUU5QixJQUFJOzs7UUFJRSxFQUFFLGNBQWMsRUFBRTtRQUVsQixJQUFJLEVBQUU7UUFFTixFQUFFLE9BQU87UUFFVCxJQUFJLEVBQUU7UUFDTixJQUFJOzs7UUFNSixFQUFFLE9BQU87UUFFVCxJQUFJLEVBQUU7UUFDTixJQUFJOzs7O1FBSUosRUFBRSwyQkFBMkI7UUFDN0IsSUFBSSxFQUFFO1FBQ04sSUFBSTs7O1FBS0osRUFBRSwyQkFBMkI7UUFFN0IsSUFBSSxFQUFFO1FBQ04sSUFBSTs7OztRQUlKLEVBQUUsY0FBZ0I7UUFFbEIsS0FBSyxFQUFFLElBQUksRUFBRTtRQUViLEVBQUUsY0FBZ0I7UUFFbEIsS0FBSyxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7UUFFbkIsRUFBRSxZQUFZO1FBRWQsS0FBSyxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7UUFFbkIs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
