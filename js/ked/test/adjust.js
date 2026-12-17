var toExport = {}
var cells, i, lines, s, saved

import kxk from "../../kxk.js"
let kseg = kxk.kseg

import belt from "../edit/tool/belt.js"

import state from "../edit/state.js"

import config from "../util/config.js"

cells = {cols:40,rows:20}
s = new state(cells,'test')
lines = (function () { var r_a_ = []; for (i = 0; i < 100; i++)  { r_a_.push(`line ${i}`)  } return r_a_ }).bind(this)()
saved = null

function adjst (cursors, opt)
{
    s.setCursors(cursors,{adjust:opt.adjust})
    return s.viewTopRow()
}

function start (cursors, opt)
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYWRqdXN0LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2FkanVzdC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FBVSxVQUFBO0lBQVM7O09BQ0EsV0FBUDs7T0FDTyxZQUFaOztPQUNZLGFBQVo7O0FBRVAsU0FBUSxLQUFLLEdBQUcsS0FBSztBQUNyQixRQUFRLE1BQU0sTUFBTTtBQUVwQiwyQ0FBeUIsSUFBSyxPQUFJLCtCQUFqQjtBQUVqQixRQUFROztTQUVSLE9BQVEsU0FBUTs7SUFDWixFQUFFLFdBQVcsU0FBUSxPQUFPLElBQUk7V0FDaEMsRUFBRTs7O1NBRU4sT0FBUSxTQUFROzs7O0lBQ1osU0FBQSxnQkFBQSxRQUFTLE9BQU87SUFDaEIsT0FBTyxRQUFPLFFBQVEsVUFBVSxFQUFFLGFBQWE7SUFDL0MsZ0JBQU0sSUFBSSwwQkFBTztJQUNqQixFQUFFLFVBQVUsS0FBSyxhQUFhLE1BQU0sS0FBSztJQUN6QyxFQUFFLFNBQVMsRUFBRTtJQUNiLEVBQUUsYUFBYSxFQUFFLE9BQU0sT0FBTztXQUM5QixNQUFNLFFBQVE7Ozs7OztRQU00QixRQUF0QyxRQUFRLEVBQUUsTUFBSyxRQUFRLE9BQU8sVUFBVTtRQUNGLFFBQXRDLFFBQVEsRUFBRSxNQUFLLFFBQVEsT0FBTyxVQUFVO1FBQ0YsUUFBdEMsUUFBUSxFQUFFLE1BQUssUUFBUSxPQUFPLFVBQVU7UUFDRixRQUF0QyxRQUFRLEVBQUUsTUFBSyxRQUFRLE9BQU8sVUFBVTs7OztRQUlXLFFBQW5ELFFBQVEsRUFBRSxNQUFLLFFBQVEsT0FBTyxPQUFPLE9BQU8sU0FBUztRQUNGLFFBQW5ELFFBQVEsRUFBRSxNQUFLLFFBQVEsT0FBTyxPQUFPLE9BQU8sU0FBUztRQUNGLFFBQW5ELFFBQVEsRUFBRSxNQUFLLFFBQVEsT0FBTyxPQUFPLE9BQU8sU0FBUzs7OztRQUlMLFFBQWhELFFBQVEsRUFBRSxNQUFLLFFBQVEsT0FBTyxPQUFPLElBQUksRUFBRSxPQUFPO1FBQ0YsUUFBaEQsUUFBUSxFQUFFLE1BQUssUUFBUSxPQUFPLE9BQU8sSUFBSSxFQUFFLE9BQU87UUFDTSxRQUF4RCxRQUFRLEVBQUUsTUFBSyxRQUFRLE9BQU8sT0FBTyxJQUFJLEVBQUUsS0FBSyxLQUFLLEtBQUs7Ozs7UUFJVixRQUFoRCxRQUFRLEVBQUUsTUFBSyxRQUFRLE9BQU8sT0FBTyxJQUFJLEVBQUUsT0FBTzs7OztRQUlaLFFBQXRDLFFBQVEsRUFBRSxNQUFLLFFBQVEsT0FBTyxVQUFVOzs7O1FBSW1CLFFBQTNELFFBQVEsRUFBRSxNQUFLLFFBQVEsT0FBTyxRQUFRLEdBQUcsT0FBVSxLQUFLLEtBQUs7UUFDRixRQUEzRCxRQUFRLEVBQUUsTUFBSyxRQUFRLE9BQU8sUUFBUSxHQUFHLFVBQVUsS0FBSyxLQUFLO1FBQ0YsUUFBM0QsUUFBUSxFQUFFLE1BQUssUUFBUSxPQUFPLFFBQVEsR0FBRyxVQUFVLEtBQUssS0FBSzs7OztRQUlPLFFBQXBFLFFBQVEsRUFBRSxNQUFLLFFBQVEsT0FBTyxRQUFRLEdBQUcsTUFBUyxPQUFPLEdBQUcsS0FBSyxLQUFLO1FBQ0YsUUFBcEUsUUFBUSxFQUFFLE1BQUssUUFBUSxPQUFPLFFBQVEsR0FBRyxTQUFTLE9BQU8sR0FBRyxLQUFLLEtBQUs7Ozs7UUFJdkIsUUFBL0MsUUFBUSxFQUFFLEtBQUksUUFBUSxPQUFPLFFBQVEsR0FBRyxTQUFTOzs7O1FBSVAsUUFBMUMsUUFBUSxFQUFFLE1BQUssT0FBTyxTQUFzQjtRQUNGLFFBQTFDLFFBQVEsRUFBRSxNQUFLLE9BQU8sUUFBUSxLQUFLLEtBQVM7Ozs7UUFJaEIsUUFBNUIsUUFBUSxFQUFFLE1BQUssT0FBTyxPQUFRO1FBQ0YsUUFBNUIsUUFBUSxFQUFFLE1BQUssT0FBTyxRQUFROzs7O1FBSTlCLE9BQU8sT0FBTyJ9
