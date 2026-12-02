var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var bad, batched, brackets, brk, c, cells, l, line, lines, lines2, matches, newLines, newRanges, one, pairs, pos, posl, ranges, rect, res, rngs, segls, spans, spec, sps, strings, strs, text, wide, zero

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let immutable = kxk.immutable

import belt from "../edit/tool/belt.js"

toExport["tool belt"] = async function ()
{
    await section("cells", async function ()
    {
        l = belt.linesForText(`012
abc
XYZ`)
        cells = belt.cellsForLines(l)
        rect = belt.cellsInRect(cells,0,0,1,1)
        var list = _k_.list(rect)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            c = list[_a_]
            c.cell.fg = [255,0,0]
        }
        compare(cells[0][0].fg,[255,0,0])
        compare(cells[1][1].fg,[255,0,0])
        compare(cells[2][2].fg,[])
        compare(belt.clampCellRect(cells,0,0,1,1),[0,0,1,1])
        compare(belt.clampCellRect(cells,-1,-1,1,1),[0,0,1,1])
        compare(belt.cellsInRect(cells,0,0,1,1).map(function (n)
        {
            return n.cell.char
        }),['0','1','a','b'])
        compare(belt.cellsInRect(cells,1,1,1,1).map(function (n)
        {
            return n.cell.char
        }),['b'])
        compare(belt.cellsInRect(cells,0,0,2,0).map(function (n)
        {
            return n.cell.char
        }),['0','1','2'])
        compare(belt.cellsInRect(cells,1,2,2,2).map(function (n)
        {
            return n.cell.char
        }),['Y','Z'])
        compare(belt.cellNeighborsAtPos(cells,0,0).map(function (n)
        {
            return n.cell.char
        }),['0','1','a','b'])
    })
    await section("extendLineRangesToPosition", async function ()
    {
        lines = ['123','45','6']
        compare(belt.extendLineRangesFromPositionToPosition(lines,immutable([]),[0,0],[0,2]),[[0,0,0,2]])
        compare(belt.extendLineRangesFromPositionToPosition(lines,immutable([[0,0,1,0],[2,0,3,0]]),[1,1],[0,2]),[[0,0,1,0],[2,0,3,0],[1,1,0,2]])
    })
    await section("ascii header without a word does nothing", async function ()
    {
        lines = ['x = y']
        ;[lines2,posl,ranges] = belt.insertAsciiHeaderForPositionsAndRanges(lines,[[2,0]],[])
        compare(lines2,['x = y'])
        compare(posl,[[2,0]])
        compare(ranges,[])
    })
    await section("removeFromLineRangesBetweenPositions", async function ()
    {
        compare(belt.removeFromLineRangesBetweenPositions([[2,0,4,0]],[4,0],[3,0]),[[2,0,3,0]])
        compare(belt.removeFromLineRangesBetweenPositions([[3,0,5,0]],[3,0],[4,0]),[[4,0,5,0]])
        compare(belt.removeFromLineRangesBetweenPositions([[0,0,0,2]],[0,2],[0,1]),[[0,0,0,1]])
        compare(belt.removeFromLineRangesBetweenPositions([[3,0,4,0]],[4,0],[3,0]),[])
        compare(belt.removeFromLineRangesBetweenPositions([[2,0,3,0],[5,0,6,0]],[4,0],[3,0]),[[2,0,3,0],[5,0,6,0]])
    })
    await section("jumpDelta", async function ()
    {
        line = '1  '
        compare(belt.jumpDelta(line,0,1,['empty']),1)
        compare(belt.jumpDelta(line,1,1,['empty']),1)
        compare(belt.jumpDelta(line,2,1,['empty']),1)
        compare(belt.jumpDelta(line,3,1,['empty']),1)
        compare(belt.jumpDelta(line,4,1,['empty']),1)
        line = '    a = b ->  '
        compare(belt.jumpDelta(line,0,1,['ws']),4)
        compare(belt.jumpDelta(line,1,1,['ws']),3)
        compare(belt.jumpDelta(line,2,1,['ws']),2)
        compare(belt.jumpDelta(line,3,1,['ws']),1)
        compare(belt.jumpDelta(line,4,1,['ws']),1)
        compare(belt.jumpDelta(line,5,1,['ws']),1)
        compare(belt.jumpDelta(line,6,1,['ws']),1)
        compare(belt.jumpDelta(line,7,1,['ws']),1)
        compare(belt.jumpDelta(line,8,1,['ws']),1)
        compare(belt.jumpDelta(line,9,1,['ws']),1)
        compare(belt.jumpDelta(line,10,1,['ws']),1)
        compare(belt.jumpDelta(line,11,1,['ws']),1)
        compare(belt.jumpDelta(line,12,1,['ws']),2)
        line = '  ab += cd ;;  '
        compare(belt.jumpDelta(line,0,1,['word']),1)
        compare(belt.jumpDelta(line,1,1,['word']),1)
        compare(belt.jumpDelta(line,2,1,['word']),2)
        compare(belt.jumpDelta(line,3,1,['word']),1)
        compare(belt.jumpDelta(line,4,1,['word']),1)
        compare(belt.jumpDelta(line,5,1,['word']),1)
        compare(belt.jumpDelta(line,6,1,['word']),1)
        compare(belt.jumpDelta(line,7,1,['word']),1)
        compare(belt.jumpDelta(line,8,1,['word']),2)
        compare(belt.jumpDelta(line,9,1,['word']),1)
        compare(belt.jumpDelta(line,10,1,['word']),1)
        compare(belt.jumpDelta(line,11,1,['word']),1)
        compare(belt.jumpDelta(line,0,1,['punct']),1)
        compare(belt.jumpDelta(line,1,1,['punct']),1)
        compare(belt.jumpDelta(line,2,1,['punct']),1)
        compare(belt.jumpDelta(line,3,1,['punct']),1)
        compare(belt.jumpDelta(line,4,1,['punct']),1)
        compare(belt.jumpDelta(line,5,1,['punct']),2)
        compare(belt.jumpDelta(line,6,1,['punct']),1)
        compare(belt.jumpDelta(line,7,1,['punct']),1)
        compare(belt.jumpDelta(line,8,1,['punct']),1)
        compare(belt.jumpDelta(line,9,1,['punct']),1)
        compare(belt.jumpDelta(line,10,1,['punct']),1)
        compare(belt.jumpDelta(line,11,1,['punct']),2)
        compare(belt.jumpDelta(line,0,1,['ws','word','punct']),2)
        compare(belt.jumpDelta(line,1,1,['ws','word','punct']),1)
        compare(belt.jumpDelta(line,2,1,['ws','word','punct']),2)
        compare(belt.jumpDelta(line,3,1,['ws','word','punct']),1)
        compare(belt.jumpDelta(line,4,1,['ws','word','punct']),1)
        compare(belt.jumpDelta(line,5,1,['ws','word','punct']),2)
        compare(belt.jumpDelta(line,6,1,['ws','word','punct']),1)
        compare(belt.jumpDelta(line,7,1,['ws','word','punct']),1)
        compare(belt.jumpDelta(line,8,1,['ws','word','punct']),2)
        compare(belt.jumpDelta(line,9,1,['ws','word','punct']),1)
        compare(belt.jumpDelta(line,10,1,['ws','word','punct']),1)
        compare(belt.jumpDelta(line,11,1,['ws','word','punct']),2)
        compare(belt.jumpDelta(line,0,-1,['ws','word','punct']),0)
        compare(belt.jumpDelta(line,1,-1,['ws','word','punct']),-1)
        compare(belt.jumpDelta(line,2,-1,['ws','word','punct']),-2)
        compare(belt.jumpDelta(line,3,-1,['ws','word','punct']),-1)
        compare(belt.jumpDelta(line,4,-1,['ws','word','punct']),-2)
        compare(belt.jumpDelta(line,5,-1,['ws','word','punct']),-1)
        compare(belt.jumpDelta(line,6,-1,['ws','word','punct']),-1)
        compare(belt.jumpDelta(line,7,-1,['ws','word','punct']),-2)
        compare(belt.jumpDelta(line,8,-1,['ws','word','punct']),-1)
        compare(belt.jumpDelta(line,9,-1,['ws','word','punct']),-1)
        compare(belt.jumpDelta(line,10,-1,['ws','word','punct']),-2)
        compare(belt.jumpDelta(line,11,-1,['ws','word','punct']),-1)
        line = '  '
        compare(belt.jumpDelta(line,5,-1,['empty']),-3)
        compare(belt.jumpDelta(line,4,-1,['empty']),-2)
        compare(belt.jumpDelta(line,3,-1,['empty']),-1)
        compare(belt.jumpDelta(line,5,-1,['ws']),-1)
        compare(belt.jumpDelta(line,4,-1,['ws']),-1)
        compare(belt.jumpDelta(line,3,-1,['ws']),-1)
        compare(belt.jumpDelta(line,2,-1,['ws']),-2)
    })
    await section("isPosInsideRange", async function ()
    {
        compare(belt.isPosInsideRange([0,0],[0,0,1,0]),true)
        compare(belt.isPosInsideRange([1,0],[0,0,1,0]),true)
        compare(belt.isPosInsideRange([0,1],[0,0,1,0]),false)
        compare(belt.isPosInsideRange([7,1],[5,2,10,2]),false)
        compare(belt.isPosInsideRange([7,2],[5,2,10,2]),true)
        compare(belt.isPosInsideRange([5,2],[5,2,10,2]),true)
        compare(belt.isPosInsideRange([10,2],[5,2,10,2]),true)
        compare(belt.isPosInsideRange([4,2],[5,2,10,2]),false)
        compare(belt.isPosInsideRange([11,2],[5,2,10,2]),false)
        compare(belt.isPosInsideRange([7,3],[5,2,10,2]),false)
    })
    await section("rangeContainsRange", async function ()
    {
        compare(belt.rangeContainsRange([0,0,1,0],[0,0,0,0]),true)
        compare(belt.rangeContainsRange([0,0,1,0],[1,0,1,0]),true)
    })
    await section("normalizeRanges", async function ()
    {
        compare(belt.normalizeRanges([]),[])
        compare(belt.normalizeRanges([[0,1,3,4]]),[[0,1,3,4]])
        compare(belt.normalizeRanges([[0,4,3,1]]),[[3,1,0,4]])
        compare(belt.normalizeRanges([[3,1,0,4]]),[[3,1,0,4]])
        compare(belt.normalizeRanges([[3,4,2,4]]),[[2,4,3,4]])
        compare(belt.normalizeRanges([[0,0,9,9],[1,1,2,2]]),[[0,0,9,9],[1,1,2,2]])
        compare(belt.normalizeRanges([[1,1,2,2],[0,0,9,9]]),[[0,0,9,9],[1,1,2,2]])
    })
    await section("mergeLineSelections", async function ()
    {
        lines = ['1234567890','1234567890','1234567890']
        compare(belt.mergeLineSelections(lines,[[0,0,9,9],[1,1,2,2]]),[[0,0,9,9]])
        compare(belt.mergeLineSelections(lines,[[1,1,2,2],[0,0,9,9]]),[[0,0,9,9]])
        compare(belt.mergeLineSelections(lines,[[1,1,2,2],[0,0,9,9],[0,0,10,0],[0,8,9,9]]),[[0,0,9,9]])
        compare(belt.mergeLineSelections(lines,[[4,0,6,0],[8,0,10,0]]),[[4,0,6,0],[8,0,10,0]])
        compare(belt.mergeLineSelections(lines,[[4,0,6,0],[7,0,10,0]]),[[4,0,6,0],[7,0,10,0]])
        compare(belt.mergeLineSelections(lines,[[4,0,6,0],[6,0,10,0]]),[[4,0,10,0]])
        compare(belt.mergeLineSelections(lines,[[4,0,6,0],[5,0,10,0]]),[[4,0,10,0]])
        compare(belt.mergeLineSelections(lines,[[4,1,10,1],[0,2,4,2]]),[[4,1,4,2]])
    })
    await section("rangeOfClosestWordToPos", async function ()
    {
        lines = ['1 2  3   4','   ab ghij']
        compare(belt.rangeOfClosestWordToPos(lines,[0,0]),[0,0,1,0])
        compare(belt.rangeOfClosestWordToPos(lines,[1,0]),[0,0,1,0])
        compare(belt.rangeOfClosestWordToPos(lines,[2,0]),[2,0,3,0])
        compare(belt.rangeOfClosestWordToPos(lines,[3,0]),[2,0,3,0])
        compare(belt.rangeOfClosestWordToPos(lines,[4,0]),[2,0,3,0])
        compare(belt.rangeOfClosestWordToPos(lines,[5,0]),[5,0,6,0])
        compare(belt.rangeOfClosestWordToPos(lines,[0,1]),[3,1,5,1])
        compare(belt.rangeOfClosestWordToPos(lines,[5,1]),[3,1,5,1])
        compare(belt.rangeOfClosestWordToPos(lines,[6,1]),[6,1,10,1])
    })
    await section("rangeOfWordOrWhitespaceLeftToPos", async function ()
    {
        lines = ['1 2  3   4','   ab  ghij']
        compare(belt.rangeOfWordOrWhitespaceLeftToPos(lines,[0,0]),undefined)
        compare(belt.rangeOfWordOrWhitespaceLeftToPos(lines,[1,0]),[0,0,1,0])
        compare(belt.rangeOfWordOrWhitespaceLeftToPos(lines,[1,1]),[0,1,1,1])
        compare(belt.rangeOfWordOrWhitespaceLeftToPos(lines,[3,1]),[0,1,3,1])
        segls = kseg.segls(lines.join('\n'))
        compare(belt.rangeOfWordOrWhitespaceLeftToPos(segls,[0,0]),undefined)
        compare(belt.rangeOfWordOrWhitespaceLeftToPos(segls,[1,0]),[0,0,1,0])
        compare(belt.rangeOfWordOrWhitespaceLeftToPos(segls,[1,1]),[0,1,1,1])
        compare(belt.rangeOfWordOrWhitespaceLeftToPos(segls,[3,1]),[0,1,3,1])
        segls = kseg.segls('  🧑🌾  ab🌾cde')
        compare(belt.rangeOfWordOrWhitespaceLeftToPos(segls,[1,0]),[0,0,1,0])
        compare(belt.rangeOfWordOrWhitespaceLeftToPos(segls,[2,0]),[0,0,2,0])
        compare(belt.rangeOfWordOrWhitespaceLeftToPos(segls,[3,0]),[2,0,3,0])
        compare(belt.rangeOfWordOrWhitespaceLeftToPos(segls,[4,0]),[2,0,3,0])
        compare(belt.rangeOfWordOrWhitespaceLeftToPos(segls,[5,0]),[3,0,4,0])
        compare(belt.rangeOfWordOrWhitespaceLeftToPos(segls,[6,0]),[3,0,4,0])
        compare(belt.rangeOfWordOrWhitespaceLeftToPos(segls,[7,0]),[4,0,5,0])
        compare(belt.rangeOfWordOrWhitespaceLeftToPos(segls,[8,0]),[4,0,6,0])
    })
    await section("chunkBeforePos", async function ()
    {
        segls = kseg.segls('\n1.4   x:z')
        compare(belt.chunkBeforePos(segls,[0,0]),'')
        compare(belt.chunkBeforePos(segls,[1,0]),'')
        compare(belt.chunkBeforePos(segls,[0,1]),'')
        compare(belt.chunkBeforePos(segls,[1,1]),'1')
        compare(belt.chunkBeforePos(segls,[3,1]),'1.4')
        compare(belt.chunkBeforePos(segls,[5,1]),'')
        compare(belt.chunkBeforePos(segls,[9,1]),'x:z')
    })
    await section("chunkAfterPos", async function ()
    {
        segls = kseg.segls('\n1.4   x:z')
        compare(belt.chunkAfterPos(segls,[0,0]),'')
        compare(belt.chunkAfterPos(segls,[1,0]),'')
        compare(belt.chunkAfterPos(segls,[0,1]),'1.4')
        compare(belt.chunkAfterPos(segls,[1,1]),'.4')
        compare(belt.chunkAfterPos(segls,[3,1]),'')
        compare(belt.chunkAfterPos(segls,[5,1]),'')
        compare(belt.chunkAfterPos(segls,[6,1]),'x:z')
        compare(belt.chunkAfterPos(segls,[7,1]),':z')
    })
    await section("isFullLineRange", async function ()
    {
        lines = ['','124','abcdef']
        compare(belt.isFullLineRange(lines,[0,0,0,1]),true)
        compare(belt.isFullLineRange(lines,[0,0,0,0]),true)
        compare(belt.isFullLineRange(lines,[0,1,3,1]),true)
        compare(belt.isFullLineRange(lines,[0,1,5,1]),true)
        compare(belt.isFullLineRange(lines,[0,1,2,1]),false)
        compare(belt.isFullLineRange(lines,[1,1,3,1]),false)
    })
    await section("line index map", async function ()
    {
        compare(belt.lineIndexMap(['a','b','c'],['a','b','c']),[0,1,2])
        compare(belt.lineIndexMap(['a','b','c'],['x','a','b','c']),[1,2,3])
        compare(belt.lineIndexMap(['a','b','c'],['a','x','b','c']),[0,2,3])
        compare(belt.lineIndexMap(['a','b','c'],['a','x','y','b','c']),[0,3,4])
        compare(belt.lineIndexMap(['a','b','c'],['b','c']),[0,0,1])
        compare(belt.lineIndexMap(['a','b','c','d'],['a','c','d']),[0,1,1,2])
        compare(belt.lineIndexMap(['a','b','c'],['a']),[0,0,0])
        compare(belt.lineIndexMap(['a','b','c'],['a','B','c']),[0,1,2])
        compare(belt.lineIndexMap(['a','b'],['x','y','z']),[0,1])
        compare(belt.lineIndexMap(['c','a','c','d','a','c'],['a','d','d']),[0,0,1,2,2,2])
        compare(belt.lineIndexMap([],['a']),[])
    })
    await section("lineIndicesForRangesAndPositions", async function ()
    {
        compare(belt.lineIndicesForRangesAndPositions([],[[1,1],[1,2],[1,3]]),[1,2,3])
        compare(belt.lineIndicesForRangesAndPositions([[0,0,2,0]],[[1,1],[1,2],[1,3]]),[0,1,2,3])
        compare(belt.lineIndicesForRangesAndPositions([[0,1,2,2]],[[1,6],[1,5],[1,4]]),[1,2,4,5,6])
    })
    await section("linesIndicesForSpans", async function ()
    {
        compare(belt.lineIndicesForSpans([]),[])
        compare(belt.lineIndicesForSpans([[0,1,0]]),[1])
        compare(belt.lineIndicesForSpans([[0,1,0],[1,1,1]]),[1])
    })
    await section("blockRangesForRangesAndPositions", async function ()
    {
        lines = kseg.segls(`line 1
line 2`)
        compare(belt.blockRangesForRangesAndPositions(lines,[],[[0,0],[0,1]]),[[0,0,6,1]])
        compare(belt.blockRangesForRangesAndPositions(lines,[[0,0,5,1]],[[0,0]]),[[0,0,6,1]])
        compare(belt.blockRangesForRangesAndPositions(lines,[[0,1,5,1]],[[0,0]]),[[0,0,6,1]])
        lines = kseg.segls(`line 1
line 2
line 3
line 4
line 5
line 6`)
        compare(belt.blockRangesForRangesAndPositions(lines,[],[[1,1],[1,2],[1,3]]),[[0,1,6,3]])
        compare(belt.blockRangesForRangesAndPositions(lines,[],[[6,5],[4,3],[2,1]]),[[0,1,6,1],[0,3,6,3],[0,5,6,5]])
    })
    await section("isSpanLineRange", async function ()
    {
        lines = ['','124','abcdef']
        compare(belt.isSpanLineRange(lines,[0,1,1,1]),true)
        compare(belt.isSpanLineRange(lines,[0,0,0,0]),false)
        compare(belt.isSpanLineRange(lines,[0,1,3,1]),false)
        compare(belt.isSpanLineRange(lines,[1,1,1,2]),false)
    })
    await section("isPosAfterSpan", async function ()
    {
        compare(belt.isPosAfterSpan([0,0],[1,0,5]),false)
        compare(belt.isPosAfterSpan([4,0],[1,0,5]),false)
        compare(belt.isPosAfterSpan([5,0],[1,0,5]),true)
        compare(belt.isPosAfterSpan([6,0],[1,0,5]),true)
        compare(belt.isPosAfterSpan([0,1],[1,0,5]),true)
    })
    await section("isPosBeforeSpan", async function ()
    {
        compare(belt.isPosBeforeSpan([0,0],[1,0,3]),true)
        compare(belt.isPosBeforeSpan([1,0],[1,0,3]),false)
        compare(belt.isPosBeforeSpan([3,1],[1,0,3]),false)
    })
    await section("isPosInsideSpan", async function ()
    {
        compare(belt.isPosInsideSpan([0,0],[1,0,3]),false)
        compare(belt.isPosInsideSpan([1,0],[1,0,3]),true)
        compare(belt.isPosInsideSpan([2,0],[1,0,3]),true)
        compare(belt.isPosInsideSpan([3,0],[1,0,3]),false)
    })
    await section("nextSpanAfterPos", async function ()
    {
        spans = [[1,0,3],[6,0,8],[2,1,5]]
        compare(belt.nextSpanAfterPos(spans,[4,0]),[6,0,8])
        compare(belt.nextSpanAfterPos(spans,[0,0]),[1,0,3])
        spans = [[0,21,11],[2,22,11],[5,23,11],[7,24,11]]
        compare(belt.nextSpanAfterPos(spans,[11,21]),[2,22,11])
        compare(belt.nextSpanAfterPos(spans,[11,22]),[5,23,11])
        compare(belt.nextSpanAfterPos(spans,[11,23]),[7,24,11])
        compare(belt.nextSpanAfterPos(spans,[11,24]),[0,21,11])
        spans = [[2,1,5],[2,2,5],[2,3,5]]
        compare(belt.nextSpanAfterPos(spans,[5,2]),[2,3,5])
        compare(belt.nextSpanAfterPos(spans,[5,3]),[2,1,5])
        compare(belt.nextSpanAfterPos(spans,[5,1]),[2,2,5])
        spans = [[1,4,3],[3,4,5]]
        compare(belt.nextSpanAfterPos(spans,[0,0]),[1,4,3])
        compare(belt.nextSpanAfterPos(spans,[3,4]),[3,4,5])
        compare(belt.nextSpanAfterPos(spans,[5,4]),[1,4,3])
    })
    await section("prevSpanBeforePos", async function ()
    {
        spans = [[1,0,3],[6,0,8],[2,1,5]]
        compare(belt.prevSpanBeforePos(spans,[0,0]),[2,1,5])
        compare(belt.prevSpanBeforePos(spans,[1,0]),[2,1,5])
        compare(belt.prevSpanBeforePos(spans,[2,0]),[2,1,5])
        compare(belt.prevSpanBeforePos(spans,[3,0]),[1,0,3])
        compare(belt.prevSpanBeforePos(spans,[4,0]),[1,0,3])
        compare(belt.prevSpanBeforePos(spans,[6,0]),[1,0,3])
        compare(belt.prevSpanBeforePos(spans,[7,0]),[1,0,3])
        compare(belt.prevSpanBeforePos(spans,[9,0]),[6,0,8])
        compare(belt.prevSpanBeforePos(spans,[0,1]),[6,0,8])
    })
    await section("normalizePositions", async function ()
    {
        compare(belt.normalizePositions([[0,0],[1,0],[2,0]]),[[0,0],[1,0],[2,0]])
        compare(belt.normalizePositions([[1,0],[2,0],[0,0]]),[[0,0],[1,0],[2,0]])
        compare(belt.normalizePositions([[1,0],[2,0],[1,0]]),[[1,0],[2,0]])
        compare(belt.normalizePositions([[2,2],[3,3],[1,1]]),[[1,1],[2,2],[3,3]])
        compare(belt.normalizePositions([[2,2],[0,3],[11,1]]),[[11,1],[2,2],[0,3]])
    })
    await section("lineRangeAtPos", async function ()
    {
        lines = belt.seglsForText(`🌾🧑`)
        compare(belt.lineRangeAtPos(lines,[0,0]),[0,0,4,0])
    })
    await section("seglRangeAtPos", async function ()
    {
        lines = belt.seglsForText(`🧑🌾`)
        compare(belt.seglRangeAtPos(lines,[0,0]),[0,0,2,0])
    })
    await section("lineRangesInRange", async function ()
    {
        lines = belt.seglsForText(`1

12
abc`)
        compare(belt.lineRangesInRange(lines,[0,0,0,2]),[[0,0,1,0],[0,1,0,1],[0,2,2,2]])
    })
    await section("splitLineRanges", async function ()
    {
        lines = belt.linesForText(`1

12
abc`)
        compare(belt.splitLineRanges(lines,[[0,0,1,2]]),[[0,0,1,0],[0,1,0,1],[0,2,1,2]])
        compare(belt.splitLineRanges(lines,[[0,2,1,2],[2,2,3,2]]),[[0,2,1,2],[2,2,3,2]])
    })
    await section("seglsForText", async function ()
    {
        segls = belt.seglsForText(`123
456

abc
def`)
        compare(segls,[['1','2','3'],['4','5','6'],[],['a','b','c'],['d','e','f']])
    })
    await section("seglsForRange", async function ()
    {
        compare(belt.seglsForRange(segls,[0,0,3,4]),[['1','2','3'],['4','5','6'],[],['a','b','c'],['d','e','f']])
        compare(belt.seglsForRange(segls,[0,0,0,0]),[[]])
        compare(belt.seglsForRange(segls,[0,0,1,0]),[['1']])
        compare(belt.seglsForRange(segls,[3,0,0,1]),[[],[]])
        compare(belt.seglsForRange(segls,[3,0,1,1]),[[],['4']])
    })
    await section("replaceTextsInLineRanges", async function ()
    {
        lines = belt.seglsForText(`b1
b2
--
a1
a2`)
        ;[newLines,newRanges] = belt.replaceTextsInLineRanges(lines,[[0,0,2,1],[0,3,2,4]],['a1\na2','b1\nb2'])
        compare(newLines.map(function (l)
        {
            return kseg.str(l)
        }),['a1','a2','--','b1','b2'])
        compare(newRanges,[[0,0,2,1],[0,3,2,4]])
        lines = belt.linesForText('dcab')
        ;[newLines,newRanges] = belt.replaceTextsInLineRanges(lines,[[0,0,2,0],[2,0,4,0]],['ab','dc'])
        compare(newLines.map(function (l)
        {
            return kseg.str(l)
        }),['abdc'])
        compare(newRanges,[[0,0,2,0],[2,0,4,0]])
        lines = belt.seglsForText(`banana
--
apple`)
        ;[newLines,newRanges] = belt.replaceTextsInLineRanges(lines,[[0,0,6,0],[0,2,5,2]],['apple','banana'])
        compare(newLines.map(function (l)
        {
            return kseg.str(l)
        }),['apple','--','banana'])
        compare(newRanges,[[0,0,5,0],[0,2,6,2]])
    })
    await section("rangesForLinesSplitAtPositions", async function ()
    {
        lines = belt.linesForText(`123
456

abc
def`)
        compare(belt.rangesForLinesSplitAtPositions(lines,[]),[])
        compare(belt.rangesForLinesSplitAtPositions(lines,[[0,0]]),[[0,0,0,0],[0,0,3,4]])
        compare(belt.rangesForLinesSplitAtPositions(lines,[[1,0]]),[[0,0,1,0],[1,0,3,4]])
        compare(belt.rangesForLinesSplitAtPositions(lines,[[0,2]]),[[0,0,0,2],[0,2,3,4]])
        compare(belt.rangesForLinesSplitAtPositions(lines,[[0,0],[1,0]]),[[0,0,0,0],[0,0,1,0],[1,0,3,4]])
        compare(belt.rangesForLinesSplitAtPositions(lines,[[3,0],[3,1]]),[[0,0,3,0],[3,0,3,1],[3,1,3,4]])
        compare(belt.rangesForLinesSplitAtPositions(lines,[[0,5]]),[[0,0,3,4],[3,4,3,4]])
    })
    await section("rangesOfStringsInText", async function ()
    {
        compare(belt.rangesOfStringsInText("hello"),[])
        compare(belt.rangesOfStringsInText("he'll'o"),[[2,0,6,0]])
    })
    await section("widthOfLines", async function ()
    {
        text = "ｔｈｅ　ｑｕｉｃｋ　ｂｒｏｗｎ　ｆｏｘ　ｊｕｍｐｓ"
        lines = belt.linesForText(text)
        compare(belt.widthOfLines(lines),50)
    })
    await section("isRangeInString", async function ()
    {
        lines = belt.linesForText(`123
'456'

'abc'
def`)
        compare(belt.isRangeInString(lines,[0,0,0,0]),false)
        compare(belt.isRangeInString(lines,[0,2,0,2]),false)
        compare(belt.isRangeInString(lines,[0,3,0,3]),false)
        compare(belt.isRangeInString(lines,[1,3,5,3]),false)
        compare(belt.isRangeInString(lines,[1,1,1,1]),true)
        compare(belt.isRangeInString(lines,[1,3,2,3]),true)
        compare(belt.isRangeInString(lines,[1,3,3,3]),true)
        compare(belt.isRangeInString(lines,[1,3,4,3]),true)
    })
    await section("rangesOfPairsSurroundingPositions", async function ()
    {
        lines = belt.linesForText(`01234567

'45""6'
'a#\{\}c'
[[{()}]]`)
        pairs = [["'","'"],['"','"'],['#{','}'],['[',']'],['(',')']]
        posl = [[4,0],[4,1],[4,2],[4,3],[4,4]]
        compare(belt.rangesOfPairsSurroundingPositions(lines,pairs,posl),[[3,2,5,2],[2,3,5,3],[3,4,5,4]])
    })
    await section("rangesOfNestedPairsAtPositions", async function ()
    {
        lines = belt.linesForText(`01234567

'45""6'
'a#\{\}c'
[[{()}]]`)
        posl = [[4,0],[4,1],[4,2],[4,3],[4,4]]
        compare(belt.rangesOfNestedPairsAtPositions(lines,posl),[[0,2,6,2],[0,3,6,3],[0,4,7,4],[1,4,6,4],[2,4,5,4],[3,4,4,4]])
    })
    await section("spansOfNestedPairsAtPositions", async function ()
    {
        lines = belt.linesForText(`01234567

'45""6'
'a#\{\}c'
[[{()}]]`)
        posl = [[4,0],[4,1],[4,2],[4,3],[4,4]]
        compare(belt.spansOfNestedPairsAtPositions(lines,posl),[[[0,2,1],[6,2,7],[0,3,1],[6,3,7],[0,4,1],[7,4,8],[1,4,2],[6,4,7],[2,4,3],[5,4,6],[3,4,4],[4,4,5]],[[0,4,1],[7,4,8],[1,4,2],[6,4,7],[2,4,3],[5,4,6],[3,4,4],[4,4,5]],[[0,2,1],[6,2,7],[0,3,1],[6,3,7]]])
        lines = belt.linesForText(`[[{()}]]`)
        posl = [[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0]]
        one = []
        var list1 = _k_.list(posl)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            pos = list1[_b_]
            ;[sps,brk,strs] = belt.spansOfNestedPairsAtPositions(lines,[pos])
            one = one.concat(sps)
        }
        ;[batched,brk,strs] = belt.spansOfNestedPairsAtPositions(lines,posl)
        compare(batched,one)
        one = []
        var list2 = _k_.list(posl)
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            pos = list2[_c_]
            rngs = belt.rangesOfNestedPairsAtPositions(lines,[pos])
            one = one.concat(rngs)
        }
        compare(belt.rangesOfNestedPairsAtPositions(lines,posl),one)
        compare(belt.spansOfNestedPairsAtPositions(lines,[[3,0]]),[[[0,0,1],[7,0,8],[1,0,2],[6,0,7],[2,0,3],[5,0,6],[3,0,4],[4,0,5]],[[0,0,1],[7,0,8],[1,0,2],[6,0,7],[2,0,3],[5,0,6],[3,0,4],[4,0,5]],[]])
    })
    await section("openCloseSpansForPositions", async function ()
    {
        segls = kseg.segls(`[[{()}]]
'45""6'
'a{}c'`)
        compare(belt.openCloseSpansForPositions(segls,[[0,0]]),[[0,0,1],[7,0,8]])
        compare(belt.openCloseSpansForPositions(segls,[[1,0]]),[[1,0,2],[6,0,7]])
        compare(belt.openCloseSpansForPositions(segls,[[2,0]]),[[2,0,3],[5,0,6]])
        compare(belt.openCloseSpansForPositions(segls,[[3,0]]),[[3,0,4],[4,0,5]])
        compare(belt.openCloseSpansForPositions(segls,[[4,0]]),[[3,0,4],[4,0,5]])
        compare(belt.openCloseSpansForPositions(segls,[[5,0]]),[[2,0,3],[5,0,6]])
        compare(belt.openCloseSpansForPositions(segls,[[6,0]]),[[1,0,2],[6,0,7]])
        compare(belt.openCloseSpansForPositions(segls,[[7,0]]),[[0,0,1],[7,0,8]])
        compare(belt.openCloseSpansForPositions(segls,[[8,0]]),[[0,0,1],[7,0,8]])
        compare(belt.openCloseSpansForPositions(segls,[[0,1]]),[])
        compare(belt.openCloseSpansForPositions(segls,[[6,1]]),[])
        compare(belt.stringDelimiterSpansForPositions(segls,[[0,1]]),[[0,1,1],[6,1,7]])
        compare(belt.stringDelimiterSpansForPositions(segls,[[6,1]]),[[0,1,1],[6,1,7]])
        compare(belt.normalizeSpans(belt.openCloseSpansForPositions(segls,[[2,2]])),[[2,2,3],[3,2,4]])
        compare(belt.normalizeSpans(belt.openCloseSpansForPositions(segls,[[3,2]])),[[2,2,3],[3,2,4]])
        compare(belt.normalizeSpans(belt.openCloseSpansForPositions(segls,[[4,2]])),[[2,2,3],[3,2,4]])
        compare(belt.normalizeSpans(belt.stringDelimiterSpansForPositions(segls,[[2,2]])),[[0,2,1],[5,2,6]])
        compare(belt.normalizeSpans(belt.stringDelimiterSpansForPositions(segls,[[3,2]])),[[0,2,1],[5,2,6]])
        compare(belt.normalizeSpans(belt.stringDelimiterSpansForPositions(segls,[[4,2]])),[[0,2,1],[5,2,6]])
        segls = kseg.segls(`next = lines[ap[1]][ap[0]]  `)
        compare(belt.openCloseSpansForPositions(segls,[[25,0]]),[[19,0,20],[25,0,26]])
        compare(belt.openCloseSpansForPositions(segls,[[26,0]]),[[19,0,20],[25,0,26]])
        segls = kseg.segls(`s[2]`)
        compare(belt.openCloseSpansForPositions(segls,[[4,0]]),[[1,0,2],[3,0,4]])
        segls = kseg.segls(`x(日本)y`)
        compare(belt.openCloseSpansForPositions(segls,[[2,0]]),[[1,0,2],[6,0,7]])
        compare(belt.openCloseSpansForPositions(segls,[[6,0]]),[[1,0,2],[6,0,7]])
        compare(belt.openCloseSpansForPositions(segls,[[7,0]]),[[1,0,2],[6,0,7]])
        compare(belt.openCloseSpansForPositions(segls,[[8,0]]),[])
        ;[spans,brackets,strings] = belt.spansOfNestedPairsAtPositions(segls,[[2,0]])
        compare(spans,[[1,0,2],[6,0,7]])
        compare(brackets,[[1,0,2],[6,0,7]])
        compare(strings,[])
        compare(belt.rangesOfNestedPairsAtPositions(segls,[[2,0]]),[[1,0,6,0]])
        segls = kseg.segls(`(日本)`)
        compare(belt.openCloseSpansForPositions(segls,[[6,0]]),[[0,0,1],[5,0,6]])
        segls = kseg.segls(`(a)`)
        compare(belt.openCloseSpansForPositions(segls,[[20,0]]),[[0,0,1],[2,0,3]])
        compare(belt.openCloseSpansForPositions(segls,[[1,0]]),[[0,0,1],[2,0,3]])
        segls = kseg.segls(`f(a,
  b,
  c)`)
        compare(belt.openCloseSpansForPositions(segls,[[2,0]]),[[1,0,2],[3,2,4]])
        compare(belt.openCloseSpansForPositions(segls,[[2,2]]),[[1,0,2],[3,2,4]])
        compare(belt.openCloseSpansForPositions(segls,[[40,0]]),[[1,0,2],[3,2,4]])
        compare(belt.openCloseSpansForPositions(segls,[[40,2]]),[[1,0,2],[3,2,4]])
        compare(belt.openCloseSpansForPositions(segls,[[2,3]]),[])
        segls = kseg.segls(`foo(bar
baz
qux`)
        compare(belt.openCloseSpansForPositions(segls,[[4,0]]),[])
        compare(belt.openCloseSpansForPositions(segls,[[4,2]]),[])
        segls = kseg.segls(`foo)bar
baz
qux`)
        compare(belt.openCloseSpansForPositions(segls,[[4,0]]),[])
        segls = kseg.segls(`foo
baz)
qux`)
        compare(belt.openCloseSpansForPositions(segls,[[3,1]]),[])
        segls = kseg.segls(`([)] x`)
        compare(belt.openCloseSpansForPositions(segls,[[1,0]]),[])
        compare(belt.openCloseSpansForPositions(segls,[[3,0]]),[])
        segls = kseg.segls(`((((((((((x))))))))))`)
        compare(belt.openCloseSpansForPositions(segls,[[10,0]]),[[9,0,10],[11,0,12]])
        compare(belt.openCloseSpansForPositions(segls,[[0,0]]),[[0,0,1],[20,0,21]])
        compare(belt.openCloseSpansForPositions(segls,[[20,0]]),[[0,0,1],[20,0,21]])
        segls = kseg.segls(`(日本)a(日本)`)
        compare(belt.openCloseSpansForPositions(segls,[[0,0]]),[[0,0,1],[5,0,6]])
        compare(belt.openCloseSpansForPositions(segls,[[7,0]]),[[7,0,8],[12,0,13]])
        compare(belt.openCloseSpansForPositions(segls,[[8,0]]),[[7,0,8],[12,0,13]])
        segls = kseg.segls(`[a](b) c`)
        compare(belt.openCloseSpansForPositions(segls,[[6,0]]),[[3,0,4],[5,0,6]])
        compare(belt.openCloseSpansForPositions(segls,[[7,0]]),[])
    })
    await section("bracketIndex", async function ()
    {
        compare(belt.bracketIndex(kseg.segls('abc')),[])
        compare(belt.bracketIndex(kseg.segls('')),[])
        compare(belt.bracketIndex(kseg.segls('()[]{}')),[[0,0,'('],[0,1,')'],[0,2,'['],[0,3,']'],[0,4,'{'],[0,5,'}']])
        segls = kseg.segls(`ab(
日本]`)
        compare(belt.bracketIndex(segls),[[0,2,'('],[1,2,']']])
        compare(belt.bracketIndex(kseg.segls("'a(b'")),[[0,2,'(']])
    })
    await section("positionColumns", async function ()
    {
        compare(belt.positionColumns([[0,0],[0,1]]),[[[0,0],[0,1]]])
        compare(belt.positionColumns([[0,0],[0,1],[1,1]]),[[[0,0],[0,1]],[[1,1]]])
    })
    await section("indexOfExtremePositionInDirection", async function ()
    {
        posl = [[12,3],[4,4],[3,6],[10,6],[5,7],[13,8],[2,11]]
        compare(belt.indexOfExtremePositionInDirection(posl,'left'),6)
        compare(belt.indexOfExtremePositionInDirection(posl,'down'),6)
        compare(belt.indexOfExtremePositionInDirection(posl,'right'),5)
        compare(belt.indexOfExtremePositionInDirection(posl,'up'),0)
        posl = [[3,3],[3,4],[3,5]]
        compare(belt.indexOfExtremePositionInDirection(posl,'left',0),0)
        compare(belt.indexOfExtremePositionInDirection(posl,'left',1),1)
        compare(belt.indexOfExtremePositionInDirection(posl,'left',2),2)
        compare(belt.indexOfExtremePositionInDirection(posl,'right',0),0)
        compare(belt.indexOfExtremePositionInDirection(posl,'right',1),1)
        compare(belt.indexOfExtremePositionInDirection(posl,'right',2),2)
    })
    await section("ex command parsing", async function ()
    {
        compare(belt.parseEx('s/foo/bar/'),{name:'s',bang:false,args:'/foo/bar/',range:null})
        compare(belt.parseEx('wq!'),{name:'wq',bang:true,args:'',range:null})
        compare(belt.parseEx('q!'),{name:'q',bang:true,args:'',range:null})
        compare(belt.parseEx('w out.txt'),{name:'w',bang:false,args:'out.txt',range:null})
        compare(belt.parseEx('%s/foo/bar/g'),{name:'s',bang:false,args:'/foo/bar/g',range:{kind:'all'}})
        compare(belt.parseEx("'<,'>s/a/b/"),{name:'s',bang:false,args:'/a/b/',range:{kind:'visual'}})
        compare(belt.parseEx('5,9s/a/b/g'),{name:'s',bang:false,args:'/a/b/g',range:{from:5,to:9}})
        compare(belt.parseEx('5s/a/b/'),{name:'s',bang:false,args:'/a/b/',range:{from:5,to:5}})
        compare(belt.parseEx('.,$s/a/b/'),{name:'s',bang:false,args:'/a/b/',range:{from:'current',to:'last'}})
        compare(belt.parseEx('normal I# '),{name:'normal',bang:false,args:'I# ',range:null})
        compare(belt.parseEx('normal  x'),{name:'normal',bang:false,args:' x',range:null})
        compare(belt.parseEx('g/pat/d'),{name:'g',bang:false,args:'/pat/d',range:null})
        compare(belt.parseEx('g!/pat/d'),{name:'g',bang:true,args:'/pat/d',range:null})
        compare(belt.parseEx('%g/pat/normal I# '),{name:'g',bang:false,args:'/pat/normal I# ',range:{kind:'all'}})
        compare(belt.parseEx('g /pat/d'),{name:'g',bang:false,args:'/pat/d',range:null})
    })
    await section("global parsing", async function ()
    {
        compare(belt.parseGlobal('/pat/d'),{pattern:'pat',command:'d'})
        compare(belt.parseGlobal(' /pat/normal I# '),{pattern:'pat',command:'normal I# '})
        compare(belt.parseGlobal('/a\\/b/d'),{pattern:'a/b',command:'d'})
        compare(belt.parseGlobal('/pat/').error,'command required')
        compare(belt.parseGlobal('/pat').error,'command required')
        compare(belt.parseGlobal('').error,'argument required')
    })
    await section("substitute parsing", async function ()
    {
        compare(belt.parseSubstitute('/foo/bar/g'),{pattern:'foo',tokens:[{kind:'literal',text:'bar'}],flags:{g:true,i:false,c:false},hasReplacement:true})
        compare(belt.parseSubstitute('#a/b#c#'),{pattern:'a/b',tokens:[{kind:'literal',text:'c'}],flags:{g:false,i:false,c:false},hasReplacement:true})
        compare(belt.parseSubstitute('/a\\/b/c/').pattern,'a/b')
        compare(belt.parseSubstitute('/a\\/b/c/').tokens,[{kind:'literal',text:'c'}])
        compare(belt.parseSubstitute('/a/&x/').tokens,[{kind:'whole'},{kind:'literal',text:'x'}])
        compare(belt.parseSubstitute('/(a)(b)/\\2\\1/').tokens,[{kind:'group',index:2},{kind:'group',index:1}])
        compare(belt.parseSubstitute('/a/b/ig').flags,{g:true,i:true,c:false})
        compare(belt.parseSubstitute('/a/b/igi').flags,{g:true,i:true,c:false})
        compare(belt.parseSubstitute('/a/b/c').flags,{g:false,i:false,c:true})
        compare(belt.parseSubstitute('/a/b/gci').flags,{g:true,i:true,c:true})
        compare(belt.parseSubstitutePattern('/foo'),{pattern:'foo',open:true})
        compare(belt.parseSubstitutePattern('/'),{pattern:'',open:true})
        compare(belt.parseSubstitutePattern('/foo/bar'),{pattern:'foo',open:false})
        compare(belt.parseSubstitutePattern('/a\\/b'),{pattern:'a/b',open:true})
        compare(belt.parseSubstitutePattern('foo'),undefined)
        compare(belt.parseSubstitutePattern(''),undefined)
        compare(belt.parseSubstitute('/a/b').pattern,'a')
        compare(belt.parseSubstitute('/a/b').tokens,[{kind:'literal',text:'b'}])
        compare(belt.parseSubstitute('/a').tokens,[])
        compare(belt.parseSubstitute('/a/b').hasReplacement,true)
        compare(belt.parseSubstitute('/a/b/').hasReplacement,true)
        compare(belt.parseSubstitute('/a//').hasReplacement,true)
        compare(belt.parseSubstitute('/a//g').hasReplacement,true)
        compare(belt.parseSubstitute('/a').hasReplacement,false)
        compare(belt.parseSubstitute('/a/').hasReplacement,false)
        compare(belt.parseSubstitute('/a/g').hasReplacement,false)
        compare(belt.parseSubstitute('/a/gi').hasReplacement,false)
        compare(belt.parseSubstitute('/a/gi').flags,{g:true,i:true,c:false})
        compare(belt.parseSubstitute('/a/i').flags,{g:false,i:true,c:false})
        compare(belt.parseSubstitute('/a/g').flags,{g:true,i:false,c:false})
        compare(belt.parseSubstitute('').error,'argument required')
        compare(belt.parseSubstitute('foo').error,'invalid delimiter')
        compare(belt.parseSubstitute('//x/').error,'no previous pattern')
        compare(belt.parseSubstitute('/a/b/x').error,'unknown flag: x')
        compare(belt.parseSubstitute('/a/\\n/').error,'multi-line replacement not supported')
        bad = belt.parseSubstitute('/[/x/')
        compare(bad.error.startsWith('invalid pattern'),true)
    })
    await section("substitute lines", async function ()
    {
        spec = belt.parseSubstitute('/one/1/g')
        res = belt.substituteLine('one two one',spec)
        compare(res.line,'1 two 1')
        compare(res.matches.length,2)
        compare(res.matches[0].x1,0)
        compare(res.matches[0].x2,3)
        compare(res.matches[1].x1,8)
        compare(res.matches[1].x2,11)
        compare(belt.substituteLine('one two one',belt.parseSubstitute('/one/1/')).line,'1 two one')
        compare(belt.substituteLine('ab',belt.parseSubstitute('/(a)(b)/\\2\\1/')).line,'ba')
        compare(belt.substituteLine('foo',belt.parseSubstitute('/o/[&]/')).line,'f[o]o')
        compare(belt.substituteLine('one ONE',belt.parseSubstitute('/ONE/x/i')).line,'x ONE')
        compare(belt.substituteLine('foo',belt.parseSubstitute('/o//g')).line,'f')
        compare(belt.substituteLine('nope',belt.parseSubstitute('/x/y/')).matches,[])
        wide = belt.substituteLine('a日b',belt.parseSubstitute('/日/x/'))
        compare(wide.line,'axb')
        compare(wide.matches[0].x1,1)
        compare(wide.matches[0].x2,3)
        zero = belt.substituteLine('ab',belt.parseSubstitute('/^/x/g'))
        compare(zero.line,'xab')
        compare(zero.matches.length,1)
        compare(zero.matches[0].x1,0)
        compare(zero.matches[0].x2,0)
    })
    await section("line matches", async function ()
    {
        spec = belt.parseSubstitute('/one/1/g')
        compare(belt.lineMatches('one two one',spec).length,2)
        compare(belt.lineMatches('one two one',spec,5).length,1)
        compare(belt.lineMatches('one two one',spec,5)[0].x1,8)
        compare(belt.lineMatches('one two one',spec,9).length,0)
    })
    await section("pattern spans", async function ()
    {
        lines = kseg.segls("one two one\nthree one")
        compare(belt.patternSpans(lines,'one'),[[0,0,3],[8,0,11],[6,1,9]])
        compare(belt.patternSpans(lines,'one',true),[[0,0,3],[8,0,11],[6,1,9]])
        compare(belt.patternSpans(lines,'ONE'),[])
        compare(belt.patternSpans(lines,'ONE',true),[[0,0,3],[8,0,11],[6,1,9]])
        compare(belt.patternSpans(lines,'['),[])
    })
    await section("joining substitutions", async function ()
    {
        line = 'one two one'
        spec = belt.parseSubstitute('/one/1/g')
        matches = belt.substituteLine(line,spec).matches
        compare(belt.joinSubstitution(line,matches,spec.tokens),'1 two 1')
    })
}
toExport["tool belt"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYmVsdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9iZWx0LmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQ1UsVUFBQTtJQUFTO0lBQUs7O09BQ0wsV0FBUDs7Ozs7O1FBTUosSUFBSSxLQUFLLGFBQWE7OztRQU10QixRQUFRLEtBQUssY0FBYztRQUUzQixPQUFPLEtBQUssWUFBWSxNQUFNLEVBQUUsRUFBRSxFQUFFOzRCQUMzQjs7O1lBQUw7WUFDQSxFQUFFLEtBQUssTUFBTSxJQUFJLEVBQUU7O1FBRVIsUUFBZixNQUFNLEdBQUcsR0FBRyxJQUFNLElBQUksRUFBRTtRQUNULFFBQWYsTUFBTSxHQUFHLEdBQUcsSUFBTSxJQUFJLEVBQUU7UUFDVCxRQUFmLE1BQU0sR0FBRyxHQUFHO1FBRXFCLFFBQWpDLEtBQUssY0FBYyxNQUFNLEVBQUUsRUFBRSxFQUFFLElBQUssRUFBRSxFQUFFLEVBQUU7UUFDUCxRQUFuQyxLQUFLLGNBQWMsTUFBTSxHQUFHLEdBQUcsRUFBRSxJQUFLLEVBQUUsRUFBRSxFQUFFO1FBRVksUUFBeEQsS0FBSyxZQUFZLE1BQU0sRUFBRSxFQUFFLEVBQUUsR0FBRyxjQUFLOzttQkFBTSxFQUFFLEtBQUs7WUFBUyxJQUFJLElBQUksSUFBSTtRQUNmLFFBQXhELEtBQUssWUFBWSxNQUFNLEVBQUUsRUFBRSxFQUFFLEdBQUcsY0FBSzs7bUJBQU0sRUFBRSxLQUFLO1lBQVM7UUFDSCxRQUF4RCxLQUFLLFlBQVksTUFBTSxFQUFFLEVBQUUsRUFBRSxHQUFHLGNBQUs7O21CQUFNLEVBQUUsS0FBSztZQUFTLElBQUksSUFBSTtRQUNYLFFBQXhELEtBQUssWUFBWSxNQUFNLEVBQUUsRUFBRSxFQUFFLEdBQUcsY0FBSzs7bUJBQU0sRUFBRSxLQUFLO1lBQVMsSUFBSTtRQUVKLFFBQTNELEtBQUssbUJBQW1CLE1BQU0sRUFBRSxHQUFHLGNBQUs7O21CQUFNLEVBQUUsS0FBSztZQUFTLElBQUksSUFBSSxJQUFJOzs7O1FBSTFFLFNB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LE9BQU8sVUFBWTtRQUNILFFBQWhELEtBQUssVUFBVSxLQUFLLEVBQUksR0FBRyxLQUFLLE9BQU8sVUFBWTtRQUNILFFBQWhELEtBQUssVUFBVSxLQUFLLEVBQUksR0FBRyxLQUFLLE9BQU8sVUFBWTtRQUNILFFBQWhELEtBQUssVUFBVSxLQUFLLEVBQUksR0FBRyxLQUFLLE9BQU8sVUFBWTtRQUNILFFBQWhELEtBQUssVUFBVSxLQUFLLEVBQUksR0FBRyxLQUFLLE9BQU8sVUFBWTtRQUNILFFBQWhELEtBQUssVUFBVSxLQUFLLEVBQUksR0FBRyxLQUFLLE9BQU8sVUFBWTtRQUNILFFBQWhELEtBQUssVUFBVSxLQUFLLEVBQUksR0FBRyxLQUFLLE9BQU8sVUFBWTtRQUNILFFBQWhELEtBQUssVUFBVSxLQUFLLEdBQUksR0FBRyxLQUFLLE9BQU8sVUFBWTtRQUNILFFBQWhELEtBQUssVUFBVSxLQUFLLEdBQUksR0FBRyxLQUFLLE9BQU8sVUFBWTtRQUVGLFFBQWpELEtBQUssVUFBVSxLQUFLLEVBQUksSUFBSSxLQUFLLE9BQU8sVUFBYTtRQUNKLFFBQWpELEtBQUssVUFBVSxLQUFLLEVBQUksSUFBSSxLQUFLLE9BQU8sVUFBWTtRQUNILFFBQWpELEtBQUssVUFBVSxLQUFLLEVBQUksSUFBSSxLQUFLLE9BQU8sVUFBWTtRQUNILFFBQWpELEtBQUssVUFBVSxLQUFLLEVBQUksSUFBSSxLQUFLLE9BQU8sVUFBWTtRQUNILFFBQWpELEtBQUssVUFBVSxLQUFLLEVBQUksSUFBSSxLQUFLLE9BQU8sVUFBWTtRQUNILFFBQWpELEtBQUssVUFBVSxLQUFLLEVBQUksSUFBSSxLQUFLLE9BQU8sVUFBWTtRQUNILFFBQWpELEtBQUssVUFBVSxLQUFLLEVBQUksSUFBSSxLQUFLLE9BQU8sVUFBWTtRQUNILFFBQWpELEtBQUssVUFBVSxLQUFLLEVBQUksSUFBSSxLQUFLLE9BQU8sVUFBWTtRQUNILFFBQWpELEtBQUssVUFBVSxLQUFLLEVBQUksSUFBSSxLQUFLLE9BQU8sVUFBWTtRQUNILFFBQWpELEtBQUssVUFBVSxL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VCxRQUFsRCxLQUFLLGlDQUFpQyxPQUFPLEVBQUUsS0FBTSxFQUFFLEVBQUUsRUFBRTtRQUNULFFBQWxELEtBQUssaUNBQWlDLE9BQU8sRUFBRSxLQUFNLEVBQUUsRUFBRSxFQUFFOzs7O1FBSTNELFFBQVEsS0FBSyxNQUFNO1FBRWEsUUFBaEMsS0FBSyxlQUFlLE9BQU8sRUFBRSxJQUFLO1FBQ0YsUUFBaEMsS0FBSyxlQUFlLE9BQU8sRUFBRSxJQUFLO1FBQ0YsUUFBaEMsS0FBSyxlQUFlLE9BQU8sRUFBRSxJQUFLO1FBQ0YsUUFBaEMsS0FBSyxlQUFlLE9BQU8sRUFBRSxJQUFLO1FBQ0YsUUFBaEMsS0FBSyxlQUFlLE9BQU8sRUFBRSxJQUFLO1FBQ0YsUUFBaEMsS0FBSyxlQUFlLE9BQU8sRUFBRSxJQUFLO1FBQ0YsUUFBaEMsS0FBSyxlQUFlLE9BQU8sRUFBRSxJQUFLOzs7O1FBSWxDLFFBQVEsS0FBSyxNQUFNO1FBRVksUUFBL0IsS0FBSyxjQUFjLE9BQU8sRUFBRSxJQUFLO1FBQ0YsUUFBL0IsS0FBSyxjQUFjLE9BQU8sRUFBRSxJQUFLO1FBQ0YsUUFBL0IsS0FBSyxjQUFjLE9BQU8sRUFBRSxJQUFLO1FBQ0YsUUFBL0IsS0FBSyxjQUFjLE9BQU8sRUFBRSxJQUFLO1FBQ0YsUUFBL0IsS0FBSyxjQUFjLE9BQU8sRUFBRSxJQUFLO1FBQ0YsUUFBL0IsS0FBSyxjQUFjLE9BQU8sRUFBRSxJQUFLO1FBQ0YsUUFBL0IsS0FBSyxjQUFjLE9BQU8sRUFBRSxJQUFLO1FBQ0YsUUFBL0IsS0FBSyxjQUFjLE9BQU8sRUFBRSxJQUFLOzs7O1FBSWpDLFNBQVMsR0FBRyxNQUFNO1FBRW1CLFFBQXJDLEtBQUssZ0JBQWdCLE9BQU8sRUFBRSxFQUFFLEVBQUUsSUFBSztRQUNGLFFBQXJDLEtBQUssZ0JBQWdCLE9BQU8sRUFBRSxFQUFFLEVBQUUsSUFBSztRQUNGLFFBQXJDLEtBQUssZ0JBQWdCLE9BQU8sRUFBRSxFQUFFLEVBQUUsSUFBSztRQUNGLFFBQXJDLEtBQUssZ0JBQWdCLE9BQU8sRUFBRSxFQUFFLEVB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LEVBQUUsSUFBSzs7OztRQUlMLFFBQWxDLEtBQUssZ0JBQWdCLEVBQUUsSUFBSSxFQUFFLEVBQUUsSUFBSztRQUNGLFFBQWxDLEtBQUssZ0JBQWdCLEVBQUUsSUFBSSxFQUFFLEVBQUUsSUFBSztRQUNGLFFBQWxDLEtBQUssZ0JBQWdCLEVBQUUsSUFBSSxFQUFFLEVBQUUsSUFBSztRQUNGLFFBQWxDLEtBQUssZ0JBQWdCLEVBQUUsSUFBSSxFQUFFLEVBQUUsSUFBSztRQUNGLFFBQWxDLEtBQUssZ0JBQWdCLEVBQUUsSUFBSSxFQUFFLEVBQUUsSUFBSzs7OztRQUlELFFBQW5DLEtBQUssaUJBQWlCLEVBQUUsSUFBSSxFQUFFLEVBQUUsSUFBSztRQUNGLFFBQW5DLEtBQUssaUJBQWlCLEVBQUUsSUFBSSxFQUFFLEVBQUUsSUFBSztRQUNGLFFBQW5DLEtBQUssaUJBQWlCLEVBQUUsSUFBSSxFQUFFLEVBQUUsSUFBSzs7OztRQUlGLFFBQW5DLEtBQUssaUJBQWlCLEVBQUUsSUFBSSxFQUFFLEVBQUUsSUFBSztRQUNGLFFBQW5DLEtBQUssaUJBQWlCLEVBQUUsSUFBSSxFQUFFLEVBQUUsSUFBSztRQUNGLFFBQW5DLEtBQUssaUJBQWlCLEVBQUUsSUFBSSxFQUFFLEVBQUUsSUFBSztRQUNGLFFBQW5DLEtBQUssaUJBQWlCLEVBQUUsSUFBSSxFQUFFLEVBQUUsSUFBSzs7OztRQUlyQyxVQUFVLEVBQUUsRUFBRSxJQUFJLEVBQUUsRUFBRSxJQUFJLEVBQUUsRUFBRTtRQUVJLFFBQWxDLEtBQUssaUJBQWlCLE9BQU8sRUFBRSxLQUFNLEVBQUUsRUFBRTtRQUNQLFFBQWxDLEtBQUssaUJBQWlCLE9BQU8sRUFBRSxLQUFNLEVBQUUsRUFBRTtRQUV6QyxVQUFVLEVBQUUsR0FBRyxLQUFLLEVBQUUsR0FBRyxLQUFLLEVBQUUsR0FBRyxLQUFLLEVBQUUsR0FBRztRQUVULFFBQXBDLEtBQUssaUJBQWlCLE9BQU8sR0FBRyxNQUFPLEVBQUUsR0FBRztRQUNSLFFBQXBDLEtBQUssaUJBQWlCLE9BQU8sR0FBRyxNQUFPLEVBQUUsR0FBRztRQUNSLFFBQXBDLEtBQUssaUJBQWlCLE9BQU8sR0FBRyxNQUFPLEVBQUUsR0FBRztRQUNSLFFBQXBDLEtBQUssaUJBQWlCLE9BQU8sR0FBRyxNQUFPLEVBQUUsR0FBRztRQUU1QyxVQUFVLEVBQUUsRUFBRSxJQUFJLEVBQUUsRUFBRSxJQUFJLEVBQUUsRUFBRTtRQUVNLFFBQXBDLEtBQUssaUJBQWlCLE9BQU8sRUFBRSxLQUFRLEVBQUUsRUFBRTtRQUNQLFFBQXBDLEtBQUssaUJBQWlCLE9BQU8sRUFBRSxLQUFRLEVBQUUsRUFBRTtRQUNQLFFBQXBDLEtBQUssaUJBQWlCLE9BQU8sRUFBRSxLQUFRLEVBQUUsRUFBRTtRQUUzQyxVQUFVLEVBQUUsRUFBRSxJQUFJLEVBQUUsRUFBRTtRQUVZLFFBQWxDLEtBQUssaUJBQWlCLE9BQU8sRUFBRSxLQUFNLEVBQUUsRUFBRTtRQUNQLFFBQWxDLEtBQUssaUJBQWlCLE9BQU8sRUFBRSxLQUFNLEVBQUUsRUFBRTtRQUNQLFFBQWxDLEtBQUssaUJBQWlCLE9BQU8sRUFBRSxLQUFNLEVBQUUsRUFBRTs7OztRQUl6QyxVQUFVLEVBQUUsRUFBRSxJQUFJLEVBQUUsRUFBRSxJQUFJLEVBQUUsRUFBRTtRQUVLLFFBQW5DLEtBQUssa0JBQWtCLE9BQU8sRUFBRSxLQUFNLEVBQUUsRUFBRTtRQUNQLFFBQW5DLEtBQUssa0JBQWtCLE9BQU8sRUFBRSxLQUFNLEVBQUUsRUFBRTtRQUNQLFFBQW5DLEtBQUssa0JBQWtCLE9BQU8sRUFBRSxLQUFNLEVBQUUsRUFBRTtRQUNQLFFBQW5DLEtBQUssa0JBQWtCLE9BQU8sRUFBRSxLQUFNLEVBQUUsRUFBRTtRQUNQLFFBQW5DLEtBQUssa0JBQWtCLE9BQU8sRUFBRSxLQUFNLEVBQUUsRUFBRTtRQUNQLFFBQW5DLEtBQUssa0JBQWtCLE9BQU8sRUFBRSxLQUFNLEVBQUUsRUFBRTtRQUNQLFFBQW5DLEtBQUssa0JBQWtCLE9BQU8sRUFBRSxLQUFNLEVBQUUsRUFBRTtRQUNQLFFBQW5DLEtBQUssa0JBQWtCLE9BQU8sRUFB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
//# sourceURL=../../../kode/ked/test/belt.kode
