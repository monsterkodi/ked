var toExport = {}
var cells, i, lines, s, saved, start, top

import kxk from "../../kxk.js"
let kseg = kxk.kseg

import belt from "../edit/tool/belt.js"

import state from "../edit/state.js"

import config from "../util/config.js"

cells = {cols:40,rows:20}
s = new state(cells,'test')
lines = (function () { var r_a_ = []; for (i = 0; i < 100; i++)  { r_a_.push(`line ${i}`)  } return r_a_ }).bind(this)()
saved = null

start = function (top)
{
    saved = (saved != null ? saved : config.data)
    config.data = {cursor:{topOffset:3,bottomOffset:4}}
    s.loadLines(belt.linesForText(lines.join('\n')))
    s.setView([0,top])
    return s.setCursors([[0,top]],{adjust:false})
}

top = function ()
{
    return s.viewTopRow()
}
toExport["adjust"] = async function ()
{
    await section("jump scrolls only outside the margins", async function ()
    {
        start(0)
        s.setCursors([[0,10]],{adjust:{policy:'jump'}})
        compare(top(),0)
        s.setCursors([[0,50]],{adjust:{policy:'jump'}})
        compare(top(),35)
        s.setCursors([[0,30]],{adjust:{policy:'jump'}})
        compare(top(),27)
        s.setCursors([[0,40]],{adjust:{policy:'jump'}})
        compare(top(),27)
    })
    await section("jump without margins only reveals", async function ()
    {
        start(0)
        s.setCursors([[0,19]],{adjust:{policy:'jump',margin:false}})
        compare(top(),0)
        s.setCursors([[0,20]],{adjust:{policy:'jump',margin:false}})
        compare(top(),1)
        s.setCursors([[0,50]],{adjust:{policy:'jump',margin:false}})
        compare(top(),31)
    })
    await section("move follows the cursor in single steps", async function ()
    {
        start(0)
        s.setCursors([[0,16]],{adjust:{policy:'move',mc:[0,15]}})
        compare(top(),1)
        s.setCursors([[0,17]],{adjust:{policy:'move',mc:[0,16]}})
        compare(top(),2)
        start(40)
        s.setCursors([[0,42]],{adjust:{policy:'move',mc:[0,43]}})
        compare(top(),39)
    })
    await section("move keeps a far cursor visible", async function ()
    {
        start(0)
        s.setCursors([[0,60]],{adjust:{policy:'move',mc:[0,15]}})
        compare(top(),41)
    })
    await section("move without a previous cursor acts like jump", async function ()
    {
        start(0)
        s.setCursors([[0,50]],{adjust:{policy:'move'}})
        compare(top(),35)
    })
    await section("force places the cursor row", async function ()
    {
        start(40)
        s.setCursors([[0,45]],{adjust:{policy:'force',at:'top'}})
        compare(top(),42)
        start(40)
        s.setCursors([[0,45]],{adjust:{policy:'force',at:'bottom'}})
        compare(top(),30)
        start(40)
        s.setCursors([[0,45]],{adjust:{policy:'force',at:'center'}})
        compare(top(),36)
    })
    await section("force takes an explicit offset", async function ()
    {
        start(40)
        s.setCursors([[0,45]],{adjust:{policy:'force',at:'top',offset:0}})
        compare(top(),45)
        start(40)
        s.setCursors([[0,45]],{adjust:{policy:'force',at:'bottom',offset:0}})
        compare(top(),26)
    })
    await section("force stays inside the buffer", async function ()
    {
        start(0)
        s.setCursors([[0,2]],{adjust:{policy:'force',at:'top'}})
        compare(top(),0)
    })
    await section("a policy name alone is enough", async function ()
    {
        start(0)
        s.setCursors([[0,50]],{adjust:'jump'})
        compare(top(),35)
        start(40)
        s.setCursors([[0,45]],{adjust:'force'})
        compare(top(),42)
    })
    await section("true reveals without margins, false keeps the view", async function ()
    {
        start(0)
        s.setCursors([[0,50]],{adjust:true})
        compare(top(),31)
        start(0)
        s.setCursors([[0,50]],{adjust:false})
        compare(top(),0)
    })
    await section("config restored", async function ()
    {
        config.data = saved
    })
}
toExport["adjust"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYWRqdXN0LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2FkanVzdC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FBVSxVQUFBO0lBQVM7O09BQ0EsV0FBUDs7T0FDTyxZQUFaOztPQUNZLGFBQVo7O0FBRVAsU0FBUSxLQUFLLEdBQUcsS0FBSztBQUNyQixRQUFRLE1BQU0sTUFBTTtBQUVwQiwyQ0FBeUIsSUFBSyxPQUFJLCtCQUFqQjtBQUVqQixRQUFROztBQUVSLGtCQUFROztJQUNKLFNBQUEsZ0JBQUEsUUFBUyxPQUFPO0lBQ2hCLE9BQU8sUUFBTyxRQUFRLFVBQVUsRUFBRSxhQUFhO0lBQy9DLEVBQUUsVUFBVSxLQUFLLGFBQWEsTUFBTSxLQUFLO0lBQ3pDLEVBQUUsU0FBUyxFQUFFO1dBQ2IsRUFBRSxhQUFhLEVBQUUsT0FBTSxPQUFPOzs7QUFFbEM7O1dBQVMsRUFBRTs7Ozs7O1FBU0gsTUFBTTtRQUNOLEVBQUUsYUFBYSxFQUFFLE1BQUssUUFBUSxPQUFPO1FBQy9CLFFBQU4sTUFBUTtRQUVSLEVBQUUsYUFBYSxFQUFFLE1BQUssUUFBUSxPQUFPO1FBQy9CLFFBQU4sTUFBUTtRQUVSLEVBQUUsYUFBYSxFQUFFLE1BQUssUUFBUSxPQUFPO1FBQy9CLFFBQU4sTUFBUTtRQUVSLEVBQUUsYUFBYSxFQUFFLE1BQUssUUFBUSxPQUFPO1FBQy9CLFFBQU4sTUFBUTs7OztRQUlSLE1BQU07UUFDTixFQUFFLGFBQWEsRUFBRSxNQUFLLFFBQVEsT0FBTyxPQUFPLE9BQU87UUFDN0MsUUFBTixNQUFRO1FBRVIsRUFBRSxhQUFhLEVBQUUsTUFBSyxRQUFRLE9BQU8sT0FBTyxPQUFPO1FBQzdDLFFBQU4sTUFBUTtRQUVSLEVBQUUsYUFBYSxFQUFFLE1BQUssUUFBUSxPQUFPLE9BQU8sT0FBTztRQUM3QyxRQUFOLE1BQVE7Ozs7UUFJUixNQUFNO1FBQ04sRUFBRSxhQUFhLEVBQUUsTUFBSyxRQUFRLE9BQU8sT0FBTyxJQUFJLEVBQUU7UUFDNUMsUUFBTixNQUFRO1FBRVIsRUFBRSxhQUFhLEVBQUUsTUFBSyxRQUFRLE9BQU8sT0FBTyxJQUFJLEVBQUU7UUFDNUMsUUFBTixNQUFRO1FBRVIsTUFBTTtRQUNOLEVBQUUsYUFBYSxFQUFFLE1BQUssUUFBUSxPQUFPLE9BQU8sSUFBSSxFQUFFO1FBQzVDLFFBQU4sTUFBUTs7OztRQUlSLE1BQU07UUFDTixFQUFFLGFBQWEsRUFBRSxNQUFLLFFBQVEsT0FBTyxPQUFPLElBQUksRUFBRTtRQUM1QyxRQUFOLE1BQVE7Ozs7UUFJUixNQUFNO1FBQ04sRUFBRSxhQUFhLEVBQUUsTUFBSyxRQUFRLE9BQU87UUFDL0IsUUFBTixNQUFROzs7O1FBSVIsTUFBTTtRQUNOLEVBQUUsYUFBYSxFQUFFLE1BQUssUUFBUSxPQUFPLFFBQVEsR0FBRztRQUMxQyxRQUFOLE1BQVE7UUFFUixNQUFNO1FBQ04sRUFBRSxhQUFhLEVBQUUsTUFBSyxRQUFRLE9BQU8sUUFBUSxHQUFHO1FBQzFDLFFBQU4sTUFBUTtRQUVSLE1BQU07UUFDTixFQUFFLGFBQWEsRUFBRSxNQUFLLFFBQVEsT0FBTyxRQUFRLEdBQUc7UUFDMUMsUUFBTixNQUFROzs7O1FBSVIsTUFBTTtRQUNOLEVBQUUsYUFBYSxFQUFFLE1BQUssUUFBUSxPQUFPLFFBQVEsR0FBRyxNQUFNLE9BQU87UUFDdkQsUUFBTixNQUFRO1FBRVIsTUFBTTtRQUNOLEVBQUUsYUFBYSxFQUFFLE1BQUssUUFBUSxPQUFPLFFBQVEsR0FBRyxTQUFTLE9BQU87UUFDMUQsUUFBTixNQUFROzs7O1FBSVIsTUFBTTtRQUNOLEVBQUUsYUFBYSxFQUFFLEtBQUksUUFBUSxPQUFPLFFBQVEsR0FBRztRQUN6QyxRQUFOLE1BQVE7Ozs7UUFJUixNQUFNO1FBQ04sRUFBRSxhQUFhLEVBQUUsTUFBSyxPQUFPO1FBQ3ZCLFFBQU4sTUFBUTtRQUVSLE1BQU07UUFDTixFQUFFLGFBQWEsRUFBRSxNQUFLLE9BQU87UUFDdkIsUUFBTixNQUFROzs7O1FBSVIsTUFBTTtRQUNOLEVBQUUsYUFBYSxFQUFFLE1BQUssT0FBTztRQUN2QixRQUFOLE1BQVE7UUFFUixNQUFNO1FBQ04sRUFBRSxhQUFhLEVBQUUsTUFBSyxPQUFPO1FBQ3ZCLFFBQU4sTUFBUTs7OztRQUlSLE9BQU8sT0FBTyJ9
//# sourceURL=../../../kode/ked/test/adjust.kode
