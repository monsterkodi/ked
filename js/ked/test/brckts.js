var toExport = {}
var _k_ = {dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }}

var column, editor, i, multi, setup, state

import fs from "fs"

import kxk from "../../kxk.js"
let slash = kxk.slash

import harness from "../util/harness.js"

import belt from "../edit/tool/belt.js"

editor = ked.editor
setup = editor.setup
state = editor.state

multi = function ()
{
    return belt.linesForText(fs.readFileSync(slash.path(_k_.dir(),'../../../kode/ked/test/files/text/multi.txt'),'utf8'))
}

column = function (y, n = 40)
{
    return (function() { var r = []; for (var i = 0; i < n; i++){ r.push(i); } return r; }).apply(this).map(function (i)
    {
        return [10 + i * 55,y]
    })
}
toExport["brckts slow"] = async function ()
{
    await section("a column of cursors in long lines", async function ()
    {
        setup({layout:[0,0,60,40],lines:multi(),wrap:true,cursors:column(0),mode:'brckts'})
        for (i = 0; i < 20; i++)
        {
            state.moveCursors('right')
        }
        compare(state.s.cursors.length,40)
        compare(state.s.highlights.length,0)
        setup({layout:[0,0,60,40],lines:multi(),wrap:true,cursors:column(2),mode:'brckts'})
        for (i = 0; i < 20; i++)
        {
            state.moveCursors('right')
        }
        compare(state.s.cursors.length,40)
        compare(state.s.highlights,[[0,2,1],[2274,2,2275]])
        setup({mode:[]})
    })
}
toExport["brckts slow"]._section_ = true
toExport["brckts slow"]._slow_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYnJja3RzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2JyY2t0cy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFJLFNBQUE7O09BQ00sVUFBQTtJQUFNOztPQUNBLGNBQVQ7O09BQ1ksV0FBUDs7QUFFWixTQUFTLElBQUk7QUFDYixRQUFTLE9BQU87QUFDaEIsUUFBUyxPQUFPOztBQUVoQjs7V0FBVyxLQUFLLGFBQWEsR0FBRyxhQUFhLE1BQU0sS0FBTSxVQUFJLCtDQUErQzs7O0FBRTVHLG1CQUFTLEdBQUUsSUFBRTs7a0RBQU8sT0FBSSwrQ0FBRyxjQUFLOztnQkFBTyxLQUFHLElBQUUsR0FBRzs7Ozs7OztRQU12QyxPQUFNLFFBQVEsRUFBRSxFQUFFLEdBQUcsSUFBSSxNQUFNLFFBQVEsS0FBSyxLQUFLLFFBQVEsT0FBTyxHQUFHLEtBQUs7YUFFcEUsSUFBSyxPQUFJOztZQUFLLE1BQU0sWUFBWTs7UUFFVixRQUExQixNQUFNLEVBQUUsUUFBUSxPQUFZO1FBQ0YsUUFBMUIsTUFBTSxFQUFFLFdBQVcsT0FBUztRQUU1QixPQUFNLFFBQVEsRUFBRSxFQUFFLEdBQUcsSUFBSSxNQUFNLFFBQVEsS0FBSyxLQUFLLFFBQVEsT0FBTyxHQUFHLEtBQUs7YUFFcEUsSUFBSyxPQUFJOztZQUFLLE1BQU0sWUFBWTs7UUFFYixRQUF2QixNQUFNLEVBQUUsUUFBUSxPQUFTO1FBQ0YsUUFBdkIsTUFBTSxFQUFFLGFBQW1CLEVBQUUsRUFBRSxJQUFJLEtBQUssRUFBRTtRQUUxQyxPQUFNIn0=
//# sourceURL=../../../kode/ked/test/brckts.kode
