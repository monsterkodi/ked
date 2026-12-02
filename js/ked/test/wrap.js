var toExport = {}
var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}}

var c, cursorCells, editor, gx, i, l, layout, mainCell, roundTripCells, roundTripPositions, rows, screen, setup, state, w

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

roundTripCells = function (l, rowCount, cols)
{
    var bad, cell, col, dx, dy, k, x

    bad = []
    for (k = 0; k < rowCount; k++)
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
        compare(rows('aa bb cc',5),['aa ','bb cc'])
        compare(rows('aa bb cc',5,false),['aa bb',' cc'])
        compare(rows('abcdefgh',3),['abc','def','gh'])
        compare(rows('a🐈🐈',4),['a🐈','🐈'])
        compare(rows('aaaaaaa',4,true,2),['aaaa','aa','a'])
        compare(rows('aaaaaaa',4,true,3),['aaaa','aa','a'])
        compare(rows('abc',3,true,0,[[1,2,2]]),['ab','c'])
    })
    await section("position to cell", async function ()
    {
        l = layout('aa bb cc',5)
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
        l = layout('aa bb cc',5)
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
        compare(roundTripCells(l,4,5),[])
        compare(roundTripPositions(l),[])
        i = layout('aaaa bbbb cccc',6,true,2)
        compare(roundTripCells(i,3,6),[])
        compare(roundTripPositions(i),[])
        c = layout('aa bb cc dd ee',4,false)
        compare(roundTripCells(c,4,4),[])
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
    await section("the gutter numbers the first row", async function ()
    {
        setup({layout:[0,0,15,8],hide:'mapscr',wrap:true,lines:['aaaaaaaaaaaaaaaaaaaa','z']})
        compare(screen.row(0).slice(0,gx).trim(),'1')
        compare(screen.row(1).slice(0,gx).trim(),'')
        compare(screen.row(2).slice(0,gx).trim(),'2')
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid3JhcC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC93cmFwLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQVUsVUFBQTtJQUFNOztPQUNHLFVBQVA7O0FBRVosU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPO0FBQ2hCLFFBQVMsT0FBTztBQUNoQixTQUFTLElBQUk7QUFDYixLQUFTLE9BQU8sTUFBTTs7QUFFdEI7O1dBQWlCLE1BQU0sRUFBRSxRQUFRLGNBQUssR0FBRTs7ZUFBTSxPQUFPLFdBQVc7Ozs7QUFDaEU7O1dBQWlCLE9BQU8sV0FBVyxNQUFNLEVBQUU7OztBQUUzQyxtQkFBVSxNQUFLLE1BQUssT0FBSyxNQUFLLFNBQU8sR0FBRTs7OztJQUNuQyxPQUFPLEtBQUs7V0FDWixNQUFNLFdBQVcsS0FBSyxJQUFJLHNCQUFzQixNQUFNLEVBQUUsTUFBTSxLQUFLLEtBQUs7OztBQUU1RSxpQkFBUSxNQUFLLE1BQUssT0FBSyxNQUFLLFNBQU8sR0FBRTs7OztJQUNqQyxJQUFJLE9BQU8sS0FBSyxLQUFLLEtBQUssT0FBTztJQUNqQyxPQUFPLEtBQUs7V0FDWixFQUFFLE9BQU8sY0FBSyxHQUFFOztlQUFNLEtBQUssSUFBSSxLQUFLLE1BQU0sRUFBRSxNQUFNLFdBQVcsRUFBRTs7OztBQUVuRSwyQkFBa0IsR0FBRSxVQUFTOzs7O0lBQ3pCO1NBQ0ksSUFBSyxPQUFJOzthQUNMLE1BQU8sU0FBSTs7Y0FDVixFQUFFLEdBQUcsTUFBTSxNQUFNLFFBQVEsRUFBRSxFQUFFO1lBQzlCLE9BQU8sTUFBTSxTQUFTLEVBQUUsRUFBRSxHQUFHOzBCQUNDLE9BQVUsSUFBSTs7Z0JBQTVDLElBQUksTUFBTSxFQUFFLElBQUk7Ozs7V0FDeEI7OztBQUVKLCtCQUFzQjs7OztJQUNsQjtTQUNJLElBQUssUUFBRyxFQUFFLE1BQUk7O1VBQ2IsSUFBSSxLQUFLLE1BQU0sU0FBUyxFQUFFO1FBQzNCLE1BQU0sTUFBTSxRQUFRLEVBQUUsRUFBRTtzQkFDQyxNQUFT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
//# sourceURL=../../../kode/ked/test/wrap.kode
