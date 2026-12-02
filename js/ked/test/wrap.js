var toExport = {}
var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}}

var c, i, l, layout, roundTripCells, roundTripPositions, rows, st, w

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
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid3JhcC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC93cmFwLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQVUsVUFBQTtJQUFNOztPQUNHLFVBQVA7O09BQ08sWUFBWjs7QUFFUCxTQUFTLE9BQU8sS0FBSyxHQUFHLEtBQUssSUFBSTs7QUFFakMsbUJBQVUsTUFBSyxNQUFLLE9BQUssTUFBSyxTQUFPLEdBQUU7Ozs7SUFDbkMsT0FBTyxLQUFLO1dBQ1osR0FBRyxXQUFXLEtBQUssSUFBSSxzQkFBc0IsTUFBTSxFQUFFLE1BQU0sS0FBSyxLQUFLOzs7QUFFekUsaUJBQVEsTUFBSyxNQUFLLE9BQUssTUFBSyxTQUFPLEdBQUU7Ozs7SUFDakMsSUFBSSxPQUFPLEtBQUssS0FBSyxLQUFLLE9BQU87SUFDakMsT0FBTyxLQUFLO1dBQ1osRUFBRSxPQUFPLGNBQUssR0FBRTs7ZUFBTSxLQUFLLElBQUksS0FBSyxNQUFNLEVBQUUsR0FBRyxXQUFXLEVBQUU7Ozs7QUFFaEUsMkJBQWtCLEdBQUUsVUFBUzs7OztJQUN6QjtTQUNJLElBQUssT0FBSTs7YUFDTCxNQUFPLFNBQUk7O2NBQ1YsRUFBRSxHQUFHLE1BQU0sR0FBRyxRQUFRLEVBQUUsRUFBRTtZQUMzQixPQUFPLEdBQUcsU0FBUyxFQUFFLEVBQUUsR0FBRzswQkFDSSxPQUFVLElBQUk7O2dCQUE1QyxJQUFJLE1BQU0sRUFBRSxJQUFJOzs7O1dBQ3hCOzs7QUFFSiwrQkFBc0I7Ozs7SUFDbEI7U0FDSSxJQUFLLFFBQUcsRUFBRSxNQUFJOztVQUNiLElBQUksS0FBSyxHQUFHLFNBQVMsRUFBRTtRQUN4QixNQUFNLEdBQUcsUUFBUSxFQUFFLEVBQUU7c0JBQ0ksTUFBUyxFQUFFLEVBQUU7O1lBQXRDLElBQUksTUFBTSxFQUFFOzs7V0FDaEI7Ozs7OztRQU1vQyxRQUFoQyxLQUFLLE1BQU0sSUFBd0I7UUFDSCxRQUFoQyxLQUFLLEdBQUcsSUFBMkI7UUFDSCxRQUFoQyxLQUFLLFdBQVcsSUFBbUIsTUFBTTtRQUNULFFBQWhDLEtBQUssV0FBVyxFQUFFLFFBQWlCLFFBQVE7UUFDWCxRQUFoQyxLQUFLLFdBQVcsSUFBbUIsTUFBTSxNQUFNO1FBQ2YsUUFBaEMsS0FBSyxRQUFRLElBQXNCLE1BQU07UUFDVCxRQUFoQyxLQUFLLFVBQVUsRUFBRSxLQUFLLElBQWEsT0FBTyxLQUFLO1FBQ2YsUUFBaEMsS0FBSyxVQUFVLEVBQUUsS0FBSyxJQUFhLE9BQU8sS0FBSztRQUNmLFFBQWhDLEtBQUssTUFBTSxFQUFFLEtBQUssSUFBSSxFQUFFLEVBQUUsTUFBUyxLQUFLOzs7O1FBSXhDLElBQUksT0FBTyxXQUFXO1FBRUEsUUFBdEIsR0FBRyxTQUFTLEVBQUUsSUFBVyxFQUFFO1FBQ0wsUUFBdEIsR0FBRyxTQUFTLEVBQUUsSUFBVyxFQUFFO1FBQ0wsUUFBdEIsR0FBRyxTQUFTLEVBQUUsSUFBVyxFQUFFO1FBQ0wsUUFBdEIsR0FBRyxTQUFTLEVBQUUsRUFBRSxFQUFFLEtBQU8sRUFBRTtRQUNMLFFBQXRCLEdBQUcsU0FBUyxFQUFFLEVBQUUsRUFBRSxLQUFPLEVBQUU7UUFDTCxRQUF0QixHQUFHLFNBQVMsRUFBRSxJQUFXLEVBQUU7UUFDTCxRQUF0QixHQUFHLFNBQVMsRUFBRSxLQUFXLEVBQUU7UUFFM0IsSUFBSSxPQUFPLFVBQVUsRUFBRSxLQUFLO1FBRU4sUUFBdEIsR0FBRyxTQUFTLEVBQUUsSUFBVyxFQUFFO1FBQ0wsUUFBdEIsR0FBRyxTQUFTLEVBQUUsRUFBRSxLQUFTLEVBQUU7UUFDTCxRQUF0QixHQUFHLFNBQVMsRUFBRSxJQUFXLEVBQUU7Ozs7UUFJM0IsSUFBSSxPQUFPLFdBQVc7UUFFQSxRQUF0QixHQUFHLFFBQVEsRUFBRSxFQUFFLElBQVUsRUFBRSxFQUFFO1FBQ1AsUUFBdEIsR0FBRyxRQUFRLEVBQUUsRUFBRSxJQUFVLEVBQUUsRUFBRTtRQUNQLFFBQXRCLEdBQUcsUUFBUSxFQUFFLEVBQUUsSUFBVSxFQUFFLEVBQUU7UUFDUCxRQUF0QixHQUFHLFFBQVEsRUFBRSxFQUFFLElBQVUsRUFBRSxFQUFFO1FBQ1AsUUFBdEIsR0FBRyxRQUFRLEVBQUUsRUFBRSxJQUFVLEdBQUcsRUFBRTtRQUU5QixJQUFJLE9BQU8sVUFBVSxFQUFFLEtBQUs7UUFFTixRQUF0QixHQUFHLFFBQVEsRUFBRSxFQUFFLElBQVUsRUFBRSxHQUFHO1FBQ1IsUUFBdEIsR0FBRyxRQUFRLEVBQUUsRUFBRSxJQUFVLEVBQUUsRUFBRTtRQUNQLFFBQXRCLEdBQUcsUUFBUSxFQUFFLEVBQUUsSUFBVSxFQUFFLEVBQUU7UUFFN0IsSUFBSSxPQUFPLE9BQU87UUFFSSxRQUF0QixHQUFHLFFBQVEsRUFBRSxFQUFFLElBQVUsRUFBRSxFQUFFO1FBQ1AsUUFBdEIsR0FBRyxRQUFRLEVBQUUsRUFBRSxJQUFVLEVBQUUsRUFBRTs7OztRQUk3QixJQUFJLE9BQU8saUJBQWlCO1FBQ0gsUUFBekIsZUFBZSxFQUFFLEVBQUU7UUFDTSxRQUF6QixtQkFBbUI7UUFFbkIsSUFBSSxPQUFPLGlCQUFpQixFQUFFLEtBQUs7UUFDVixRQUF6QixlQUFlLEVBQUUsRUFBRTtRQUNNLFFBQXpCLG1CQUFtQjtRQUVuQixJQUFJLE9BQU8saUJBQWlCLEVBQUU7UUFDTCxRQUF6QixlQUFlLEVBQUUsRUFBRTtRQUNNLFFBQXpCLG1CQUFtQiJ9
//# sourceURL=../../../kode/ked/test/wrap.kode
