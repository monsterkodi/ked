var toExport = {}
var cells, count, cur, imgs, keys, li, mul, names, parsed, r, s, sel, st, text, tmpx, txt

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

txt = function (t)
{
    return compare(kseg.str(s.s.lines),t)
}

cur = function (x, y)
{
    return compare(s.mainCursor(),[x,y])
}

mul = function (...c)
{
    return compare(s.allCursors(),c)
}

sel = function (...r)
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3RhdGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3Qvc3RhdGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQ1UsVUFBQTtJQUFTO0lBQUs7O09BQ0wsV0FBUDtPQUFZLGVBQVo7O09BQ08sWUFBWjtPQUFrQixXQUFsQjs7T0FDWSxnQkFBWjs7QUFFUCxPQUFPLEtBQUssU0FBUzs7QUFFckIsT0FBTyxlQUFJOztJQUFXLFlBQUksS0FBSyxjQUFLOztrQkFBUztPQUFLLEtBQUs7O0FBRXZELFNBQVEsS0FBSyxHQUFHLEtBQUs7QUFDckIsUUFBUSxNQUFNLE1BQU07O0FBRXBCLGdCQUFNOztXQUE0QixRQUFwQixLQUFLLElBQUksRUFBRSxFQUFFLE9BQVM7OztBQUNwQyxnQkFBTSxHQUFFOztXQUFxQixRQUFmLEVBQUUsY0FBZ0IsRUFBRTs7O0FBQ2xDLGdCQUFNOztXQUF1QixRQUFmLEVBQUUsYUFBZTs7O0FBQy9CLGdCQUFNOztXQUEwQixRQUFsQixFQUFFLGdCQUFrQjs7OztJQUloQyxPQUFPOzs7SUFNUCxFQUFFLE9BQU8sTUFBTTtJQUNmLEVBQUUsVUFBVSxLQUFLLGFBQWE7SUFFOUIsSUFBSTs7O1FBSUUsRUFBRSxjQUFjLEVBQUU7UUFFbEIsSUFBSSxFQUFFO1FBRU4sRUFBRSxPQUFPO1FBRVQsSUFBSSxFQUFFO1FBQ04sSUFBSTs7O1FBTUosRUFBRSxPQUFPO1FBRVQsSUFBSSxFQUFFO1FBQ04sSUFBSTs7OztRQUlKLEVBQUUsMkJBQTJCO1FBQzdCLElBQUksRUFBRTtRQUNOLElBQUk7OztRQUtKLEVBQUUsMkJBQTJCO1FBRTdCLElBQUksRUFBRTtRQUNOLElBQUk7Ozs7UUFJSixFQUFFLGNBQWdCO1FBRWxCLEtBQUssRUFBRSxJQUFJLEVBQUU7UUFFYixFQUFFLGNBQWdCO1FBRWxCLEtBQUssRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFO1FBRW5CLEVBQUUsWUFBWTtRQUVkLEtBQUssRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFO1FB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
