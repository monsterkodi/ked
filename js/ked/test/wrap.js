var toExport = {}
var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}}

var c, editor, gx, i, l, layout, roundTripCells, roundTripPositions, rows, screen, setup, state, w

import kxk from "../../kxk.js"
let kseg = kxk.kseg

import sue from "../edit/tool/sue.js"

editor = ked.editor
setup = editor.setup
state = editor.state
screen = ked.screen
gx = editor.cells.x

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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid3JhcC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC93cmFwLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQVUsVUFBQTtJQUFNOztPQUNHLFVBQVA7O0FBRVosU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPO0FBQ2hCLFFBQVMsT0FBTztBQUNoQixTQUFTLElBQUk7QUFDYixLQUFTLE9BQU8sTUFBTTs7QUFFdEIsbUJBQVUsTUFBSyxNQUFLLE9BQUssTUFBSyxTQUFPLEdBQUU7Ozs7SUFDbkMsT0FBTyxLQUFLO1dBQ1osTUFBTSxXQUFXLEtBQUssSUFBSSxzQkFBc0IsTUFBTSxFQUFFLE1BQU0sS0FBSyxLQUFLOzs7QUFFNUUsaUJBQVEsTUFBSyxNQUFLLE9BQUssTUFBSyxTQUFPLEdBQUU7Ozs7SUFDakMsSUFBSSxPQUFPLEtBQUssS0FBSyxLQUFLLE9BQU87SUFDakMsT0FBTyxLQUFLO1dBQ1osRUFBRSxPQUFPLGNBQUssR0FBRTs7ZUFBTSxLQUFLLElBQUksS0FBSyxNQUFNLEVBQUUsTUFBTSxXQUFXLEVBQUU7Ozs7QUFFbkUsMkJBQWtCLEdBQUUsVUFBUzs7OztJQUN6QjtTQUNJLElBQUssT0FBSTs7YUFDTCxNQUFPLFNBQUk7O2NBQ1YsRUFBRSxHQUFHLE1BQU0sTUFBTSxRQUFRLEVBQUUsRUFBRTtZQUM5QixPQUFPLE1BQU0sU0FBUyxFQUFFLEVBQUUsR0FBRzswQkFDQyxPQUFVLElBQUk7O2dCQUE1QyxJQUFJLE1BQU0sRUFBRSxJQUFJOzs7O1dBQ3hCOzs7QUFFSiwrQkFBc0I7Ozs7SUFDbEI7U0FDSSxJQUFLLFFBQUcsRUFBRSxNQUFJOztVQUNiLElBQUksS0FBSyxNQUFNLFNBQVMsRUFBRTtRQUMzQixNQUFNLE1BQU0sUUFBUSxFQUFFLEVBQUU7c0JBQ0MsTUFBUyxFQUFFLEVBQUU7O1lBQXRDLElBQUksTUFBTSxFQUFFOzs7V0FDaEI7Ozs7OztRQU1vQyxRQUFoQyxLQUFLLE1BQU0sSUFBd0I7UUFDSCxRQUFoQyxLQUFLLEdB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
//# sourceURL=../../../kode/ked/test/wrap.kode
