var toExport = {}
var adjst, cells, i, lines, s, saved, start

import kxk from "../../kxk.js"
let kseg = kxk.kseg

import belt from "../edit/tool/belt.js"

import state from "../edit/state.js"

import config from "../util/config.js"

cells = {cols:40,rows:20}
s = new state(cells,'test')
lines = (function () { var r_a_ = []; for (i = 0; i < 100; i++)  { r_a_.push(`line ${i}`)  } return r_a_ }).bind(this)()
saved = null

adjst = function (cursors, opt)
{
    s.setCursors(cursors,{adjust:opt.adjust})
    return s.viewTopRow()
}

start = function (cursors, opt)
{
    var top, _20_19_

    saved = (saved != null ? saved : config.data)
    config.data = {cursor:{topOffset:3,bottomOffset:4}}
    top = ((_20_19_=opt.view) != null ? _20_19_ : 0)
    s.loadLines(belt.linesForText(lines.join('\n')))
    s.setView([0,top])
    s.setCursors([[0,top]],{adjust:false})
    return adjst(cursors,opt)
}
toExport["adjust"] = async function ()
{
    await section("jump scrolls only outside the margins", async function ()
    {
        compare(start([[0,10]],{adjust:{policy:'jump'}}),0)
        compare(adjst([[0,50]],{adjust:{policy:'jump'}}),35)
        compare(adjst([[0,30]],{adjust:{policy:'jump'}}),27)
        compare(adjst([[0,40]],{adjust:{policy:'jump'}}),27)
    })
    await section("jump without margins only reveals", async function ()
    {
        compare(start([[0,19]],{adjust:{policy:'jump',margin:false}}),0)
        compare(adjst([[0,20]],{adjust:{policy:'jump',margin:false}}),1)
        compare(adjst([[0,50]],{adjust:{policy:'jump',margin:false}}),31)
    })
    await section("move follows the cursor in single steps", async function ()
    {
        compare(start([[0,16]],{adjust:{policy:'move',mc:[0,15]}}),1)
        compare(adjst([[0,17]],{adjust:{policy:'move',mc:[0,16]}}),2)
        compare(start([[0,42]],{adjust:{policy:'move',mc:[0,43]},view:40}),39)
    })
    await section("move keeps a far cursor visible", async function ()
    {
        compare(start([[0,60]],{adjust:{policy:'move',mc:[0,15]}}),41)
    })
    await section("move without a previous cursor acts like jump", async function ()
    {
        compare(start([[0,50]],{adjust:{policy:'move'}}),35)
    })
    await section("force places the cursor row", async function ()
    {
        compare(start([[0,45]],{adjust:{policy:'force',at:'top'},view:40}),42)
        compare(start([[0,45]],{adjust:{policy:'force',at:'bottom'},view:40}),30)
        compare(start([[0,45]],{adjust:{policy:'force',at:'center'},view:40}),36)
    })
    await section("force takes an explicit offset", async function ()
    {
        compare(start([[0,45]],{adjust:{policy:'force',at:'top',offset:0},view:40}),45)
        compare(start([[0,45]],{adjust:{policy:'force',at:'bottom',offset:0},view:40}),26)
    })
    await section("force stays inside the buffer", async function ()
    {
        compare(start([[0,2]],{adjust:{policy:'force',at:'top'}}),0)
    })
    await section("a policy name alone is enough", async function ()
    {
        compare(start([[0,50]],{adjust:'jump'}),35)
        compare(start([[0,45]],{adjust:'force',view:40}),42)
    })
    await section("true reveals without margins, false keeps the view", async function ()
    {
        compare(start([[0,50]],{adjust:true}),31)
        compare(start([[0,50]],{adjust:false}),0)
    })
    await section("config restored", async function ()
    {
        config.data = saved
    })
}
toExport["adjust"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYWRqdXN0LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2FkanVzdC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FBVSxVQUFBO0lBQVM7O09BQ0EsV0FBUDs7T0FDTyxZQUFaOztPQUNZLGFBQVo7O0FBRVAsU0FBUSxLQUFLLEdBQUcsS0FBSztBQUNyQixRQUFRLE1BQU0sTUFBTTtBQUVwQiwyQ0FBeUIsSUFBSyxPQUFJLCtCQUFqQjtBQUVqQixRQUFROztBQUVSLGtCQUFRLFNBQVE7O0lBQ1osRUFBRSxXQUFXLFNBQVEsT0FBTyxJQUFJO1dBQ2hDLEVBQUU7OztBQUVOLGtCQUFRLFNBQVE7Ozs7SUFDWixTQUFBLGdCQUFBLFFBQVMsT0FBTztJQUNoQixPQUFPLFFBQU8sUUFBUSxVQUFVLEVBQUUsYUFBYTtJQUMvQyxnQkFBTSxJQUFJLDBCQUFPO0lBQ2pCLEVBQUUsVUFBVSxLQUFLLGFBQWEsTUFBTSxLQUFLO0lBQ3pDLEVBQUUsU0FBUyxFQUFFO0lBQ2IsRUFBRSxhQUFhLEVBQUUsT0FBTSxPQUFPO1dBQzlCLE1BQU0sUUFBUTs7Ozs7O1FBTTRCLFFBQXRDLFFBQVEsRUFBRSxNQUFLLFFBQVEsT0FBTyxVQUFVO1FBQ0YsUUFBdEMsUUFBUSxFQUFFLE1BQUssUUFBUSxPQUFPLFVBQVU7UUFDRixRQUF0QyxRQUFRLEVBQUUsTUFBSyxRQUFRLE9BQU8sVUFBVTtRQUNGLFFBQXRDLFFBQVEsRUFBRSxNQUFLLFFBQVEsT0FBTyxVQUFVOzs7O1FBSVcsUUFBbkQsUUFBUSxFQUFFLE1BQUssUUFBUSxPQUFPLE9BQU8sT0FBTyxTQUFTO1FBQ0YsUUFBbkQsUUFBUSxFQUFFLE1BQUssUUFBUSxPQUFPLE9BQU8sT0FBTyxTQUFTO1FBQ0YsUUFBbkQsUUFBUSxFQUFFLE1BQUssUUFBUSxPQUFPLE9BQU8sT0FBTyxTQUFTOzs7O1FBSUwsUUFBaEQsUUFBUSxFQUFFLE1BQUssUUFBUSxPQUFPLE9BQU8sSUFBSSxFQUFFLE9BQU87UUFDRixRQUFoRCxRQUFRLEVBQUUsTUFBSyxRQUFRLE9BQU8sT0FBTyxJQUFJLEVBQUUsT0FBTztRQUNNLFFBQXhELFFBQVEsRUFBRSxNQUFLLFFBQVEsT0FBTyxPQUFPLElBQUksRUFBRSxLQUFLLEtBQUssS0FBSzs7OztRQUlWLFFBQWhELFFBQVEsRUFBRSxNQUFLLFFBQVEsT0FBTyxPQUFPLElBQUksRUFBRSxPQUFPOzs7O1FBSVosUUFBdEMsUUFBUSxFQUFFLE1BQUssUUFBUSxPQUFPLFVBQVU7Ozs7UUFJbUIsUUFBM0QsUUFBUSxFQUFFLE1BQUssUUFBUSxPQUFPLFFBQVEsR0FBRyxPQUFVLEtBQUssS0FBSztRQUNGLFFBQTNELFFBQVEsRUFBRSxNQUFLLFFBQVEsT0FBTyxRQUFRLEdBQUcsVUFBVSxLQUFLLEtBQUs7UUFDRixRQUEzRCxRQUFRLEVBQUUsTUFBSyxRQUFRLE9BQU8sUUFBUSxHQUFHLFVBQVUsS0FBSyxLQUFLOzs7O1FBSU8sUUFBcEUsUUFBUSxFQUFFLE1BQUssUUFBUSxPQUFPLFFBQVEsR0FBRyxNQUFTLE9BQU8sR0FBRyxLQUFLLEtBQUs7UUFDRixRQUFwRSxRQUFRLEVBQUUsTUFBSyxRQUFRLE9BQU8sUUFBUSxHQUFHLFNBQVMsT0FBTyxHQUFHLEtBQUssS0FBSzs7OztRQUl2QixRQUEvQyxRQUFRLEVBQUUsS0FBSSxRQUFRLE9BQU8sUUFBUSxHQUFHLFNBQVM7Ozs7UUFJUCxRQUExQyxRQUFRLEVBQUUsTUFBSyxPQUFPLFNBQXNCO1FBQ0YsUUFBMUMsUUFBUSxFQUFFLE1BQUssT0FBTyxRQUFRLEtBQUssS0FBUzs7OztRQUloQixRQUE1QixRQUFRLEVBQUUsTUFBSyxPQUFPLE9BQVE7UUFDRixRQUE1QixRQUFRLEVBQUUsTUFBSyxPQUFPLFFBQVE7Ozs7UUFJOUIsT0FBTyxPQUFPIn0=
//# sourceURL=../../../kode/ked/test/adjust.kode
