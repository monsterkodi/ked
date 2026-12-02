var toExport = {}
var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}}

var c, cursorCells, dimFg, editor, gx, i, l, layout, mainCell, mainFg, mapCursor, mapPixel, mapRows, roundTripCells, roundTripPositions, rows, screen, setup, state, texts, w

import kxk from "../../kxk.js"
let kseg = kxk.kseg

import sue from "../edit/tool/sue.js"

editor = ked.editor
setup = editor.setup
state = editor.state
screen = ked.screen
gx = editor.cells.x

cursorCells = function ()
{
    return state.s.cursors.map(function (c, i)
    {
        return editor.cursorCell(i)
    })
}

mainCell = function ()
{
    return editor.cursorCell(state.s.main)
}

texts = function ()
{
    return state.s.lines.map(function (l)
    {
        return l.join('')
    })
}

mapCursor = function (idx)
{
    var m, p

    m = editor.mapscr
    p = m.cursorPixel(idx)
    return [p[0] - m.mapX,p[1] - m.mapY]
}

mapRows = function (li)
{
    var m, r

    m = editor.mapscr
    r = m.rowsOfRanges(li,state.s.selections)
    return [r[0] - m.mapY,r[1]]
}

mapPixel = function (y, px, py)
{
    var data, i, m

    m = editor.mapscr
    data = m.lineData(y)
    m.imageForLine(data,state.s.lines[y],y,m.imageHeight(y))
    i = (py * m.imageWidth() + px) * 3
    return _k_.eql([data[i],data[i + 1],data[i + 2]], m.color.bg)
}

layout = function (text, cols, word = true, indent = 0, runs = [])
{
    var line

    line = kseg(text)
    return state.wrapLayout(line,sue.cellPositionsForLine([line],0,runs),cols,word,indent)
}

rows = function (text, cols, word = true, indent = 0, runs = [])
{
    var l, line

    l = layout(text,cols,word,indent,runs)
    line = kseg(text)
    return l.starts.map(function (s, k)
    {
        return kseg.str(line.slice(s,state.wrapRowEnd(l,k)))
    })
}

roundTripCells = function (l, cols)
{
    var bad, cell, col, dx, dy, k, x

    bad = []
    for (k = 0; k < l.starts.length; k++)
    {
        for (col = 0; col < cols; col++)
        {
            ;[x,dx,dy] = state.wrapPos(l,k,col)
            cell = state.wrapCell(l,x,dx,dy)
            if (!(_k_.eql(cell, [col,k])))
            {
                bad.push([k,col,cell])
            }
        }
    }
    return bad
}

roundTripPositions = function (l)
{
    var bad, col, k, pos, x

    bad = []
    for (x = 0; x <= l.len + 2; x++)
    {
        ;[col,k] = state.wrapCell(l,x)
        pos = state.wrapPos(l,k,col)
        if (!(_k_.eql(pos, [x,0,0])))
        {
            bad.push([x,pos])
        }
    }
    return bad
}
toExport["wrap"] = async function ()
{
    await section("rows", async function ()
    {
        compare(rows('abc',5),['abc'])
        compare(rows('',5),[''])
        compare(rows('aa bbb c',5),['aa ','bbb c'])
        compare(rows('aa bb cc',5),['aa bb',' cc'])
        compare(rows('aaaa bbbb',4),['aaaa',' ','bbbb'])
        compare(rows('aa bb cc',5,false),['aa bb',' cc'])
        compare(rows('abcdefgh',3),['abc','def','gh'])
        compare(rows('a🐈🐈',4),['a🐈','🐈'])
        compare(rows('aaaaaaa',4,true,2),['aaaa','aa','a'])
        compare(rows('aaaaaaa',4,true,3),['aaaa','aa','a'])
        compare(rows('abc',3,true,0,[[1,2,2]]),['ab','c'])
        compare(rows('      abcdefgh',10,true,5),['      abcd','efgh'])
        compare(rows('    abcd ef',6,true,3),['    ab','cd ','ef'])
        compare(rows('  ab  cd',4,true,2),['  ab','  ','cd'])
    })
    await section("position to cell", async function ()
    {
        l = layout('aa bbb c',5)
        compare(state.wrapCell(l,0),[0,0])
        compare(state.wrapCell(l,2),[2,0])
        compare(state.wrapCell(l,3),[0,1])
        compare(state.wrapCell(l,3,0,-1),[3,0])
        compare(state.wrapCell(l,3,1,-1),[4,0])
        compare(state.wrapCell(l,8),[5,1])
        compare(state.wrapCell(l,10),[7,1])
        i = layout('aaaaaaa',4,true,2)
        compare(state.wrapCell(i,4),[2,1])
        compare(state.wrapCell(i,4,-1),[1,1])
        compare(state.wrapCell(i,7),[3,2])
    })
    await section("cell to position", async function ()
    {
        l = layout('aa bbb c',5)
        compare(state.wrapPos(l,0,1),[1,0,0])
        compare(state.wrapPos(l,0,3),[3,0,-1])
        compare(state.wrapPos(l,0,4),[3,1,-1])
        compare(state.wrapPos(l,1,0),[3,0,0])
        compare(state.wrapPos(l,1,7),[10,0,0])
        i = layout('aaaaaaa',4,true,2)
        compare(state.wrapPos(i,1,0),[4,-2,0])
        compare(state.wrapPos(i,1,2),[4,0,0])
        compare(state.wrapPos(i,1,3),[5,0,0])
        w = layout('a🐈b',10)
        compare(state.wrapPos(w,0,2),[1,0,0])
        compare(state.wrapPos(w,0,3),[2,0,0])
    })
    await section("round trips", async function ()
    {
        l = layout('aa bb cc dd ee',5)
        compare(roundTripCells(l,5),[])
        compare(roundTripPositions(l),[])
        i = layout('aaaa bbbb cccc',6,true,2)
        compare(roundTripCells(i,6),[])
        compare(roundTripPositions(i),[])
        c = layout('aa bb cc dd ee',4,false)
        compare(roundTripCells(c,4),[])
        compare(roundTripPositions(c),[])
    })
}
toExport["wrap"]._section_ = true
toExport["wrapped editor"] = async function ()
{
    await section("rows of a wrapped line", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaaaaaaaabbbbbbbbbbccc','z']})
        compare(editor.cells.cols,10)
        compare(state.lineHeight(0),3)
        compare(state.lineHeight(1),1)
        compare(screen.get_char(gx,0),'a')
        compare(screen.get_char(gx,1),'b')
        compare(screen.get_char(gx,2),'c')
        compare(screen.get_char(gx + 3,2),' ')
        compare(screen.get_char(gx,3),'z')
    })
    await section("the gutter numbers the first row and marks the others", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaaaaaaaaaaaaaaaaaaaa','z']})
        compare(screen.row(0).slice(0,gx).trim(),'1')
        compare(screen.row(1).slice(0,gx).trim(),'⮐')
        compare(screen.row(2).slice(0,gx).trim(),'⮐')
        compare(screen.row(3).slice(0,gx).trim(),'2')
        compare(screen.row(1).slice(0,gx),screen.row(0).slice(0,gx).replace('1','⮐'))
    })
    await section("continuation rows are indented", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['  aaaa bbbb cccc','z']})
        compare(state.lineLayout(0).starts,[0,7,12])
        compare(state.lineLayout(0).indent,2)
        compare(editor.posCell(7,0),[2,1])
        compare(editor.posCell(12,0),[2,2])
        compare(screen.row(1).slice(gx,gx + 7),'  bbbb')
        compare(state.posAndOffsetForCell(0,1),[[7,0],[-2,0]])
        compare(state.posAndOffsetForCell(3,1),[[8,0],[0,0]])
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaa bbbb cccc','z']})
        compare(state.lineLayout(0).indent,0)
        setup({ext:'md',layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['- aaaa bbbb cccc','z']})
        compare(state.lineLayout(0).indent,2)
        setup({ext:'kode',layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['# aaaa bbbb cccc','z']})
        compare(state.lineLayout(0).indent,2)
    })
    await section("left walks into the indent and stops", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['  aaaa bbbb cccc','z'],mc:[8,0]})
        state.moveCursors('left')
        compare(mainCell(),[2,1])
        state.moveCursors('left')
        compare(mainCell(),[1,1])
        state.moveCursors('left')
        compare(mainCell(),[0,1])
        state.moveCursors('left')
        compare(mainCell(),[0,1])
        state.moveCursors('right')
        compare(mainCell(),[1,1])
        state.moveCursors('right')
        compare(mainCell(),[2,1])
        compare(state.mainCursor(),[7,0])
        state.moveCursors('right')
        compare(mainCell(),[3,1])
    })
    await section("up and down keep the column in the indent", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['  aaaa bbbb cccc','z'],mc:[1,0]})
        state.moveCursors('down')
        compare(mainCell(),[1,1])
        state.moveCursors('down')
        compare(mainCell(),[1,2])
        state.moveCursors('down')
        compare(mainCell(),[1,3])
        state.moveCursors('up')
        compare(mainCell(),[1,2])
    })
    await section("bol in a continuation row goes to its text, then to the row start", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['  aaaa bbbb cccc','z'],mc:[9,0]})
        state.moveCursors('bol')
        compare(mainCell(),[2,1])
        state.moveCursors('bol')
        compare(mainCell(),[0,1])
        state.moveCursors('bol')
        compare(mainCell(),[2,1])
        state.moveCursors('ind_bol')
        compare(mainCell(),[0,1])
        state.moveCursors('eol')
        compare(mainCell(),[7,1])
    })
    await section("typing in the indent inserts at the row text", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['  aaaa bbbb cccc','z'],mc:[7,0]})
        state.moveCursors('left')
        state.insert('x')
        compare(texts()[0],'  aaaa xbbbb cccc')
    })
    await section("the map draws visual rows", async function ()
    {
        setup({layout:[0,0,16,8],show:'mapscr',wrap:true,lines:['aaa bbbbbbbb','cc'],mc:[7,0],selections:[[4,0,12,0]]})
        editor.mapscr.createImages()
        editor.mapscr.calcView()
        compare(editor.cells.cols,10)
        compare(editor.mapscr.imageRows(0),[[0,4,0],[4,12,0]])
        compare(editor.mapscr.imageRows(1),[[0,2,0]])
        compare(editor.mapscr.imageHeight(0),2)
        compare(editor.mapscr.imageHeight(1),1)
        compare(editor.mapscr.lineOffset(1),8)
        compare(mapCursor(0),[6,4])
        compare(mapRows(0),[4,4])
        compare(mapPixel(0,0,0),false)
        compare(mapPixel(0,6,0),true)
        compare(mapPixel(0,0,1),false)
        compare(mapPixel(0,6,1),false)
        compare(mapPixel(0,8,0),true)
        state.toggleWrapAll()
        compare(editor.mapscr.imageRows(0),[[0,12,0]])
        compare(editor.mapscr.imageHeight(0),1)
        compare(mapPixel(0,8,0),false)
    })
    await section("the main cursor row lights its marker", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaaaaaaaaaaaaaaaaaaaa','z'],mc:[1,0]})
        mainFg = screen.get_fg(gx - 2,0)
        dimFg = screen.get_fg(gx - 2,1)
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaaaaaaaaaaaaaaaaaaaa','z'],mc:[12,0]})
        compare(screen.get_fg(gx - 2,1),mainFg)
        compare(screen.get_fg(gx - 2,0),screen.get_fg(gx - 2,3))
        compare(screen.get_fg(gx - 2,2),dimFg)
        compare(mainFg !== dimFg,true)
    })
    await section("cursors and clicks map to rows", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaaaaaaaaaaaaaaaaaabbb','z']})
        compare(editor.posCell(21,0),[1,2])
        compare(editor.posCell(10,0),[0,1])
        compare(state.posForCell(2,1),[12,0])
        compare(state.posForCell(1,2),[21,0])
        compare(state.posForCell(0,3),[0,1])
    })
    await section("no horizontal scroll when all lines wrap", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa'],mc:[29,0]})
        compare(state.s.view[0],0)
        state.scrollView('right')
        compare(state.s.view[0],0)
    })
    await section("a word wraps as a whole", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaaaaaa bbbb']})
        compare(screen.get_char(gx,1),'b')
        compare(screen.get_char(gx + 8,0),' ')
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,word:false,lines:['aaaaaaaa bbbb']})
        compare(screen.get_char(gx + 9,0),'b')
        compare(screen.get_char(gx,1),'b')
    })
    await section("a tall line is cut by row", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaaaaaaaabbbbbbbbbbcccccccccc','z','1','2','3','4','5','6','7','8'],func:function ()
        {
            return state.setScrollTop(1)
        }})
        compare(screen.get_char(gx,0),'b')
        compare(screen.get_char(gx,1),'c')
        compare(screen.get_char(gx,2),'z')
    })
    await section("the last line can be scrolled into", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['z','a'.repeat(100)]})
        compare(state.maxTopRow(),3)
    })
    await section("the cursor row is kept in view", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['a'.repeat(200)],mc:[150,0]})
        compare(state.rowOfLine(0) + 15,7)
    })
    await section("selections follow the rows", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaaaaaaaaaaaaaaaaaa'],selections:[[10,0,12,0]]})
        compare(screen.get_bg(gx,1) !== screen.get_bg(gx + 5,1),true)
        compare(screen.get_bg(gx,0) === screen.get_bg(gx + 5,1),true)
    })
    await section("single wrapped lines scroll sideways", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:[[0,0]],view:[2,0],lines:['0123456789'.repeat(3),'xyz']})
        compare(state.s.view[0],2)
        compare(screen.get_char(gx,0),'2')
    })
    await section("up and down move by rows", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaa bbbbbbbb','cc'],mc:[2,0]})
        state.moveCursors('down')
        compare(state.mainCursor(),[7,0])
        state.moveCursors('down')
        compare(state.mainCursor(),[2,1])
        state.moveCursors('up')
        compare(state.mainCursor(),[7,0])
        state.moveCursors('up')
        compare(state.mainCursor(),[2,0])
        state.moveCursors('up')
        compare(state.mainCursor(),[2,0])
    })
    await section("a cursor keeps its column in a gap", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaa bbbbbbbb','cc'],mc:[12,0]})
        state.moveCursors('up')
        compare(state.mainCursor(),[5,0])
        compare(state.mainCursorOffset(),[2,-1])
        compare(mainCell(),[7,0])
        state.moveCursors('down')
        compare(state.mainCursor(),[12,0])
        compare(state.mainCursorOffset(),[0,0])
        state.moveCursors('down')
        compare(state.mainCursor(),[7,1])
    })
    await section("a column of cursors stays a column", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaaaaaaaaaa','b','cccccccccccc'],cursors:[[5,0],[15,0]]})
        compare(cursorCells(),[[5,0],[5,1]])
        state.moveCursors('down')
        compare(cursorCells(),[[5,1],[5,2]])
        state.moveCursors('down')
        compare(cursorCells(),[[5,2],[5,3]])
        state.moveCursors('up')
        state.moveCursors('up')
        compare(cursorCells(),[[5,0],[5,1]])
    })
    await section("left and right walk the gap", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaa bbbbbbbb','cc'],mc:[4,0]})
        state.moveCursors('right')
        compare(state.mainCursor(),[5,0])
        compare(state.mainCursorOffset(),[0,-1])
        state.moveCursors('right')
        compare(state.mainCursorOffset(),[1,-1])
        compare(mainCell(),[6,0])
        state.moveCursors('left')
        compare(state.mainCursorOffset(),[0,-1])
        state.moveCursors('left')
        compare(state.mainCursor(),[4,0])
        compare(state.mainCursorOffset(),[0,0])
    })
    await section("right stops at the edge when all lines wrap", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaa bbbbbbbb','cc'],mc:[4,0]})
        for (i = 0; i < 6; i++)
        {
            state.moveCursors('right')
        }
        compare(mainCell(),[10,0])
        state.moveCursors('right')
        compare(mainCell(),[10,0])
        compare(state.s.view[0],0)
    })
    await section("right never stops in single wrapped lines", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:[[0,0]],lines:['aaaa bbbbbbbb','cc'],mc:[4,0]})
        for (i = 0; i < 13; i++)
        {
            state.moveCursors('right')
        }
        compare(state.mainCursor(),[5,0])
        compare(state.mainCursorOffset(),[12,-1])
        compare(state.s.view[0],7)
        compare(mainCell(),[10,0])
    })
    await section("left stops at the start of a row", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaa bbbbbbbb','cc'],mc:[6,0]})
        state.moveCursors('left')
        compare(state.mainCursor(),[5,0])
        compare(mainCell(),[0,1])
        state.moveCursors('left')
        compare(mainCell(),[0,1])
    })
    await section("bol and eol stay in the row", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaa bbbbbbbb','cc'],mc:[2,0]})
        state.moveCursors('eol')
        compare(state.mainCursor(),[5,0])
        compare(mainCell(),[5,0])
        state.moveCursors('bol')
        compare(state.mainCursor(),[0,0])
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaa bbbbbbbb','cc'],mc:[7,0]})
        state.moveCursors('eol')
        compare(state.mainCursor(),[13,0])
        state.moveCursors('bol')
        compare(state.mainCursor(),[5,0])
        compare(mainCell(),[0,1])
        state.moveCursors(['bos','ind_bol'])
        compare(mainCell(),[0,1])
        state.moveCursors(['eos','ind_eol'])
        compare(state.mainCursor(),[13,0])
    })
    await section("cmd up and down add cursors by rows", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaa bbbbbbbb','cc'],mc:[12,0]})
        state.expandCursors('up')
        compare(cursorCells(),[[7,0],[7,1]])
        state.expandCursors('down')
        compare(cursorCells(),[[7,0],[7,1],[7,2]])
    })
    await section("cursors share a gap", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaa bbbbbbbb','cc'],cursors:[[12,0],[13,0]]})
        state.moveCursors('up')
        compare(state.s.cursors.length,2)
        compare(cursorCells(),[[7,0],[8,0]])
        state.moveCursors('down')
        compare(state.s.cursors,[[12,0],[13,0]])
    })
    await section("clicks land in the gap", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaa bbbbbbbb','cc']})
        compare(state.posAndOffsetForCell(7,0),[[5,0],[2,-1]])
        compare(state.posAndOffsetForCell(2,1),[[7,0],[0,0]])
        compare(state.posForCell(7,0),[5,0])
        state.setMainCursorAtCell(7,0)
        compare(state.mainCursor(),[5,0])
        compare(mainCell(),[7,0])
    })
    await section("a click keeps the view", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:[[0,0]],view:[3,0],lines:['aaaa bbbbbbbb','cccccccccccccccccccc']})
        state.setMainCursorAtCell(10,0)
        compare(state.mainCursor(),[5,0])
        compare(state.mainCursorOffset(),[8,-1])
        compare(state.s.view[0],3)
        compare(mainCell(),[10,0])
    })
    await section("offsets belong to their cursors", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaa bbbbbbbb','cc'],mc:[12,0]})
        state.moveCursors('up')
        compare(state.mainCursorOffset(),[2,-1])
        state.setCursors([[5,0]])
        compare(state.mainCursorOffset(),[2,-1])
        state.setCursors([[5,0,0,0]])
        compare(state.mainCursorOffset(),[0,0])
        state.moveCursors('down')
        state.moveCursors('up')
        state.insert('x')
        state.undo()
        compare(state.mainCursorOffset(),[0,0])
    })
    await section("typing in a gap pads the row", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aa bbbbbbbbb'],cursors:[[3,0,2,-1]]})
        compare(mainCell(),[5,0])
        state.insert('x ')
        compare(state.s.lines[0].join(''),'aa   x bbbbbbbbb')
        compare(state.mainCursor(),[7,0])
        compare(mainCell(),[7,0])
        state.undo()
        compare(state.s.lines[0].join(''),'aa bbbbbbbbb')
    })
    await section("typed text stays where it was typed", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaa bbbbbbbb','cc'],cursors:[[5,0,2,-1]]})
        state.insert('x')
        compare(state.s.lines[0].join(''),'aaaa   x bbbbbbbb')
        compare(state.mainCursor(),[8,0])
        compare(mainCell(),[8,0])
        state.insert(' ')
        compare(mainCell(),[9,0])
        state.insert('y')
        compare(state.s.lines[0].join(''),'aaaa   x y bbbbbbbb')
        compare(mainCell(),[10,0])
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaa bbbbbbbb','cc'],cursors:[[5,0,2,-1]]})
        state.insert('\n')
        compare(state.s.lines[0].join(''),'aaaa   ')
        compare(state.s.lines[1].join(''),'bbbbbbbb')
    })
    await section("typing behind the breaking space stays on the row", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaa bbbbbbbb','cc'],cursors:[[5,0,0,-1]]})
        compare(mainCell(),[5,0])
        state.insert('x')
        compare(state.s.lines[0].join(''),'aaaa x bbbbbbbb')
        compare(mainCell(),[6,0])
        state.insert('y')
        compare(state.s.lines[0].join(''),'aaaa xy bbbbbbbb')
        compare(mainCell(),[7,0])
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaa bbbbbbbb','cc'],cursors:[[5,0]]})
        compare(mainCell(),[0,1])
        state.insert('x')
        compare(state.s.lines[0].join(''),'aaaa xbbbbbbbb')
        compare(mainCell(),[1,1])
    })
    await section("typing at a row end stays on the row", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaaaaaaa bbb'],mc:[9,0]})
        state.insert('x')
        compare(state.s.lines[0].join(''),'aaaaaaaaax bbb')
        compare(state.mainCursor(),[10,0])
        compare(mainCell(),[10,0])
        state.insert('y')
        compare(mainCell(),[1,1])
    })
    await section("cursors in one gap type apart", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aa bbbbbbbbb'],cursors:[[3,0,2,-1],[3,0,4,-1]]})
        compare(state.s.cursors.length,2)
        state.insert('x')
        compare(state.s.lines[0].join(''),'aa   x  x bbbbbbbbb')
        compare(state.s.cursors,[[6,0],[9,0]])
        compare(cursorCells(),[[6,0],[9,0]])
    })
    await section("shift arrows select by rows", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaa bbbbbbbb','cc'],mc:[2,0]})
        state.moveCursorsAndSelect('down')
        compare(state.mainCursor(),[7,0])
        compare(state.s.selections,[[2,0,7,0]])
        state.moveCursorsAndSelect('down')
        compare(state.s.selections,[[2,0,2,1]])
        state.moveCursorsAndSelect('up')
        compare(state.s.selections,[[2,0,7,0]])
        state.moveCursorsAndSelect('up')
        compare(state.s.selections,[])
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaa bbbbbbbb','cc'],mc:[4,0]})
        state.moveCursorsAndSelect('right')
        compare(state.s.selections,[[4,0,5,0]])
        compare(mainCell(),[5,0])
        state.moveCursorsAndSelect('ind_bol')
        compare(state.s.selections,[[0,0,4,0]])
    })
    await section("shift down on the last row selects to the end", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaa bbbbbbbb','cc'],mc:[1,1]})
        state.moveCursorsAndSelect('down')
        compare(state.mainCursor(),[2,1])
        compare(state.s.selections,[[1,1,2,1]])
    })
    await section("more and less lines select rows", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaa bbbbbbbb','cc'],mc:[2,0]})
        state.selectMoreLines()
        compare(state.s.selections,[[0,0,5,0]])
        compare(mainCell(),[5,0])
        state.selectMoreLines()
        compare(state.s.selections,[[0,0,13,0]])
        state.selectMoreLines()
        compare(state.s.selections,[[0,0,2,1]])
        state.selectLessLines()
        compare(state.s.selections,[[0,0,13,0]])
        state.selectLessLines()
        compare(state.s.selections,[[0,0,5,0]])
        state.selectLessLines()
        compare(state.s.selections,[])
    })
    await section("a click selects the row and cursor lines select rows", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaa bbbbbbbb','cc']})
        state.selectLine(0,7)
        compare(state.s.selections,[[5,0,13,0]])
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaa bbbbbbbb','cc'],cursors:[[2,0],[7,0]]})
        state.selectCursorLines()
        compare(state.s.selections,[[0,0,13,0]])
    })
    await section("selected rows get the line colour", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaa bbbbbbbb','cc']})
        compare(state.isSpanRange([0,0,5,0]),false)
        compare(state.isSpanRange([5,0,13,0]),false)
        compare(state.isSpanRange([1,0,5,0]),true)
        compare(state.isSpanRange([0,0,4,0]),true)
        compare(state.isSpanRange([0,1,1,1]),true)
    })
    await section("copy takes the cursor row", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaa bbbbbbbb','cc'],mc:[7,0]})
        compare(state.textOfSelectionOrCursorLines(),'bbbbbbbb')
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaa bbbbbbbb','cc'],cursors:[[2,0],[7,0],[1,1]]})
        compare(state.textOfSelectionOrCursorLines(),'aaaa \nbbbbbbbb\ncc')
    })
    await section("rows move inside their line", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaaaa bbbbbb cccccc','z'],mc:[8,0]})
        state.moveSelectionOrCursorLines('up')
        compare(state.s.lines[0].join(''),'bbbbbb aaaaaa cccccc')
        compare(state.mainCursor(),[1,0])
        state.moveSelectionOrCursorLines('down')
        compare(state.s.lines[0].join(''),'z')
        compare(state.s.lines[1].join(''),'bbbbbb aaaaaa cccccc')
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaaaa bbbbbb cccccc','z'],mc:[8,0]})
        state.moveSelectionOrCursorLines('down')
        compare(state.s.lines[0].join(''),'aaaaaa cccccc bbbbbb')
        compare(state.mainCursor(),[15,0])
    })
    await section("the last row moves down as a line of its own", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaaaa bbbbbb cccccc','z'],mc:[16,0]})
        state.moveSelectionOrCursorLines('down')
        compare(texts(),['aaaaaa bbbbbb','z','cccccc'])
        compare(state.mainCursor(),[2,2])
        state.undo()
        compare(texts(),['aaaaaa bbbbbb cccccc','z'])
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['z','aaaaaa bbbbbb cccccc'],mc:[16,1]})
        state.moveSelectionOrCursorLines('down')
        compare(texts(),['z','aaaaaa bbbbbb','cccccc'])
        compare(state.mainCursor(),[2,2])
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaaaa bbbbbb cccccc dddddd','z'],selections:[[8,0,27,0]],mc:[27,0]})
        state.moveSelectionOrCursorLines('down')
        compare(texts(),['aaaaaa','z','bbbbbb cccccc dddddd'])
        compare(state.s.selections,[[1,2,20,2]])
    })
    await section("selected rows move together", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaaaa bbbbbb cccccc dddddd','z'],selections:[[8,0,16,0]],mc:[16,0]})
        state.moveSelectionOrCursorLines('up')
        compare(state.s.lines[0].join(''),'bbbbbb cccccc aaaaaa dddddd')
        compare(state.s.selections,[[1,0,9,0]])
    })
    await section("rows are duplicated inside their line", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaaaa bbbbbb cccccc','z'],mc:[8,0]})
        state.cloneSelectionAndCursorLines('down')
        compare(state.s.lines[0].join(''),'aaaaaa bbbbbb bbbbbb cccccc')
        compare(state.mainCursor(),[15,0])
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaaaa bbbbbb cccccc','z'],mc:[16,0]})
        state.cloneSelectionAndCursorLines('up')
        compare(state.s.lines[0].join(''),'aaaaaa bbbbbb cccccc cccccc')
        compare(state.mainCursor(),[16,0])
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaaaa bbbbbb cccccc','z'],mc:[1,0]})
        state.cloneSelectionAndCursorLines('down')
        compare(state.s.lines.length,3)
        compare(state.mainCursor(),[1,1])
    })
    await section("the keys toggle wrapping", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',lines:['a','b']})
        editor.onKey('alt+w')
        compare(state.wrap.ranges,[[0,1]])
        editor.onKey('ctrl+alt+w')
        compare(state.wrap.word,false)
        editor.onKey('ctrl+alt+w')
        editor.onKey('alt+w')
        compare(state.wrap.ranges,[])
        editor.onKey('ctrl+w')
        compare(state.wrap.ranges,[[0,0]])
    })
}
toExport["wrapped editor"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid3JhcC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC93cmFwLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQVUsVUFBQTtJQUFNOztPQUNHLFVBQVA7O0FBRVosU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPO0FBQ2hCLFFBQVMsT0FBTztBQUNoQixTQUFTLElBQUk7QUFDYixLQUFTLE9BQU8sTUFBTTs7QUFFdEI7O1dBQWlCLE1BQU0sRUFBRSxRQUFRLGNBQUssR0FBRTs7ZUFBTSxPQUFPLFdBQVc7Ozs7QUFDaEU7O1dBQWlCLE9BQU8sV0FBVyxNQUFNLEVBQUU7OztBQUMzQzs7V0FBaUIsTUFBTSxFQUFFLE1BQU0sY0FBSzs7ZUFBTSxFQUFFLEtBQUs7Ozs7QUFFakQsc0JBQVk7Ozs7SUFDUixJQUFJLE9BQU87SUFDWCxJQUFJLEVBQUUsWUFBWTtZQUNqQixFQUFFLEtBQUcsRUFBRSxLQUFLLEVBQUUsS0FBRyxFQUFFOzs7QUFFeEIsb0JBQVU7Ozs7SUFDTixJQUFJLE9BQU87SUFDWCxJQUFJLEVBQUUsYUFBYSxHQUFHLE1BQU0sRUFBRTtZQUM3QixFQUFFLEtBQUcsRUFBRSxLQUFLLEVBQUU7OztBQUVuQixxQkFBVyxHQUFFLElBQUc7Ozs7SUFDWixJQUFJLE9BQU87SUFDWCxPQUFPLEVBQUUsU0FBUztJQUNsQixFQUFFLGFBQWEsS0FBSyxNQUFNLEVBQUUsTUFBTSxHQUFHLEVBQUUsRUFBRSxZQUFZO0lBQ3JELEtBQUssS0FBRyxFQUFFLGVBQWUsTUFBSTtvQkFDNUIsS0FBSyxHQUFHLEtBQUssSUFBRSxHQUFHLEtBQUssSUFBRSxLQUFRLEVBQUUsTUFBTTs7O0FBRTlDLG1CQUFVLE1BQUssTUFBSyxPQUFLLE1BQUssU0FBTyxHQUFFOzs7O0lBQ25DLE9BQU8sS0FBSztXQUNaLE1BQU0sV0FBVyxLQUFLLElBQUksc0JBQXNCLE1BQU0sRUFBRSxNQUFNLEtBQUssS0FBSzs7O0FBRTVFLGlCQUFRLE1BQUssTUFBSyxPQUFLLE1BQUssU0FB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
//# sourceURL=../../../kode/ked/test/wrap.kode
