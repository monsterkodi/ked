var toExport = {}
var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}}

var c, editor, es, gx, i, l, layout, roundTripCells, roundTripPositions, row, rows, screen, setup, st, w, width, wrapAll

import kxk from "../../kxk.js"
let kseg = kxk.kseg

import sue from "../edit/tool/sue.js"

import state from "../edit/state.js"

st = new state({cols:55,rows:66},'wrap')

layout = function (text, cols, word = true, indent = 0, runs = [])
{
    var line

    line = kseg(text)
    return st.wrapLayout(line,sue.cellPositionsForLine([line],0,runs),cols,word,indent)
}

rows = function (text, cols, word = true, indent = 0, runs = [])
{
    var l, line

    l = layout(text,cols,word,indent,runs)
    line = kseg(text)
    return l.starts.map(function (s, k)
    {
        return kseg.str(line.slice(s,st.wrapRowEnd(l,k)))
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
            ;[x,dx,dy] = st.wrapPos(l,k,col)
            cell = st.wrapCell(l,x,dx,dy)
            if (!(_k_.eql(cell, [col,k])))
            {
                bad.push([k,col,cell])
            }
        }
    }
    return bad
}
editor = ked.editor
setup = editor.setup
es = editor.state
screen = ked.screen
gx = editor.cells.x

width = function ()
{
    setup({layout:[0,0,30,8],hide:'mapscr'})
    return editor.cells.cols
}

wrapAll = function (o)
{
    setup(Object.assign({layout:[0,0,30,8],hide:'mapscr'},o))
    es.setWrapRanges([[0,es.s.lines.length - 1]])
    return editor.draw()
}

roundTripPositions = function (l)
{
    var bad, col, k, pos, x

    bad = []
    for (x = 0; x <= l.len + 2; x++)
    {
        ;[col,k] = st.wrapCell(l,x)
        pos = st.wrapPos(l,k,col)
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
        compare(st.wrapCell(l,0),[0,0])
        compare(st.wrapCell(l,2),[2,0])
        compare(st.wrapCell(l,3),[0,1])
        compare(st.wrapCell(l,3,0,-1),[3,0])
        compare(st.wrapCell(l,3,1,-1),[4,0])
        compare(st.wrapCell(l,8),[5,1])
        compare(st.wrapCell(l,10),[7,1])
        i = layout('aaaaaaa',4,true,2)
        compare(st.wrapCell(i,4),[2,1])
        compare(st.wrapCell(i,4,-1),[1,1])
        compare(st.wrapCell(i,7),[3,2])
    })
    await section("cell to position", async function ()
    {
        l = layout('aa bb cc',5)
        compare(st.wrapPos(l,0,1),[1,0,0])
        compare(st.wrapPos(l,0,3),[3,0,-1])
        compare(st.wrapPos(l,0,4),[3,1,-1])
        compare(st.wrapPos(l,1,0),[3,0,0])
        compare(st.wrapPos(l,1,7),[10,0,0])
        i = layout('aaaaaaa',4,true,2)
        compare(st.wrapPos(i,1,0),[4,-2,0])
        compare(st.wrapPos(i,1,2),[4,0,0])
        compare(st.wrapPos(i,1,3),[5,0,0])
        w = layout('a🐈b',10)
        compare(st.wrapPos(w,0,2),[1,0,0])
        compare(st.wrapPos(w,0,3),[2,0,0])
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
        w = width()
        wrapAll({lines:['a'.repeat(w) + 'b'.repeat(w) + 'ccc','z']})
        compare(es.lineHeight(0),3)
        compare(es.lineHeight(1),1)
        compare(screen.get_char(gx,0),'a')
        compare(screen.get_char(gx,1),'b')
        compare(screen.get_char(gx,2),'c')
        compare(screen.get_char(gx + 3,2),' ')
        compare(screen.get_char(gx,3),'z')
    })
    await section("the gutter numbers the first row", async function ()
    {
        w = width()
        wrapAll({lines:['a'.repeat(2 * w),'z']})
        compare(screen.row(0).slice(0,gx).trim(),'1')
        compare(screen.row(1).slice(0,gx).trim(),'')
        compare(screen.row(2).slice(0,gx).trim(),'2')
    })
    await section("cursors and clicks map to rows", async function ()
    {
        w = width()
        wrapAll({lines:['a'.repeat(2 * w) + 'bbb','z']})
        compare(editor.posCell(2 * w + 1,0),[1,2])
        compare(editor.posCell(w,0),[0,1])
        compare(es.posForCell(2,1),[w + 2,0])
        compare(es.posForCell(1,2),[2 * w + 1,0])
        compare(es.posForCell(0,3),[0,1])
    })
    await section("no horizontal scroll when all lines wrap", async function ()
    {
        w = width()
        wrapAll({lines:['a'.repeat(3 * w)]})
        es.setMainCursor(3 * w - 1,0)
        compare(es.s.view[0],0)
        es.scrollView('right')
        compare(es.s.view[0],0)
    })
    await section("a word wraps as a whole", async function ()
    {
        w = width()
        wrapAll({lines:['a'.repeat(w - 2) + ' bbbb']})
        compare(screen.get_char(gx,1),'b')
        compare(screen.get_char(gx + w - 1,0),' ')
    })
    await section("a tall line is cut by row", async function ()
    {
        w = width()
        wrapAll({lines:['a'.repeat(w) + 'b'.repeat(w) + 'c'.repeat(w),'z','1','2','3','4','5','6','7','8']})
        es.setScrollTop(1)
        editor.draw()
        compare(screen.get_char(gx,0),'b')
        compare(screen.get_char(gx,1),'c')
        compare(screen.get_char(gx,2),'z')
    })
    await section("the last line can be scrolled into", async function ()
    {
        w = width()
        wrapAll({lines:['z','a'.repeat(10 * w)]})
        compare(es.maxTopRow(),11 - editor.cells.rows)
    })
    await section("the cursor row is kept in view", async function ()
    {
        w = width()
        wrapAll({lines:['a'.repeat(20 * w)]})
        es.setMainCursor(15 * w,0)
        row = es.rowOfLine(0) + 15
        compare(row >= 0 && row < editor.cells.rows,true)
    })
    await section("selections follow the rows", async function ()
    {
        w = width()
        wrapAll({lines:['a'.repeat(2 * w)]})
        es.setSelections([[w,0,w + 2,0]])
        editor.draw()
        compare(screen.get_bg(gx,1) !== screen.get_bg(gx + 5,1),true)
        compare(screen.get_bg(gx,0) === screen.get_bg(gx + 5,1),true)
    })
    await section("single wrapped lines scroll sideways", async function ()
    {
        w = width()
        setup({layout:[0,0,30,8],hide:'mapscr',lines:['0123456789'.repeat(w),'xyz']})
        es.setWrapRanges([[1,1]])
        es.setWrapRanges([[0,0]])
        es.setView([2,0])
        editor.draw()
        compare(es.s.view[0],2)
        compare(screen.get_char(gx,0),'2')
    })
    await section("the keys toggle wrapping", async function ()
    {
        setup({layout:[0,0,30,8],hide:'mapscr',lines:['a','b']})
        editor.onKey('alt+w')
        compare(es.wrap.ranges,[[0,1]])
        editor.onKey('ctrl+alt+w')
        compare(es.wrap.word,false)
        editor.onKey('ctrl+alt+w')
        editor.onKey('alt+w')
        compare(es.wrap.ranges,[])
        editor.onKey('ctrl+w')
        compare(es.wrap.ranges,[[0,0]])
        es.setWrapRanges([])
    })
}
toExport["wrapped editor"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid3JhcC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC93cmFwLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQVUsVUFBQTtJQUFNOztPQUNHLFVBQVA7O09BQ08sWUFBWjs7QUFFUCxTQUFTLE9BQU8sS0FBSyxHQUFHLEtBQUssSUFBSTs7QUFFakMsbUJBQVUsTUFBSyxNQUFLLE9BQUssTUFBSyxTQUFPLEdBQUU7Ozs7SUFDbkMsT0FBTyxLQUFLO1dBQ1osR0FBRyxXQUFXLEtBQUssSUFBSSxzQkFBc0IsTUFBTSxFQUFFLE1BQU0sS0FBSyxLQUFLOzs7QUFFekUsaUJBQVEsTUFBSyxNQUFLLE9BQUssTUFBSyxTQUFPLEdBQUU7Ozs7SUFDakMsSUFBSSxPQUFPLEtBQUssS0FBSyxLQUFLLE9BQU87SUFDakMsT0FBTyxLQUFLO1dBQ1osRUFBRSxPQUFPLGNBQUssR0FBRTs7ZUFBTSxLQUFLLElBQUksS0FBSyxNQUFNLEVBQUUsR0FBRyxXQUFXLEVBQUU7Ozs7QUFFaEUsMkJBQWtCLEdBQUUsVUFBUzs7OztJQUN6QjtTQUNJLElBQUssT0FBSTs7YUFDTCxNQUFPLFNBQUk7O2NBQ1YsRUFBRSxHQUFHLE1BQU0sR0FBRyxRQUFRLEVBQUUsRUFBRTtZQUMzQixPQUFPLEdBQUcsU0FBUyxFQUFFLEVBQUUsR0FBRzswQkFDSSxPQUFVLElBQUk7O2dCQUE1QyxJQUFJLE1BQU0sRUFBRSxJQUFJOzs7O1dBQ3hCOztBQUVKLFNBQVMsSUFBSTtBQUNiLFFBQVMsT0FBTztBQUNoQixLQUFTLE9BQU87QUFDaEIsU0FBUyxJQUFJO0FBQ2IsS0FBUyxPQUFPLE1BQU07O0FBRXRCOztJQUNJLE9BQU0sUUFBUSxFQUFFLEVBQUUsR0FBRyxHQUFHLEtBQUs7V0FDN0IsT0FBTyxNQUFNOzs7QUFFakIsb0JBQVU7O0lBQ04sTUFBTSxPQUFPLFFBQVEsUUFBUSxFQUFFLEVBQUUsR0FBRyxHQUFHLEtBQUssVUFBVTtJQUN0RCxHQUFHLGdCQUFnQixFQUFFLEdBQUcsRUFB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
//# sourceURL=../../../kode/ked/test/wrap.kode
