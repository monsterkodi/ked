var toExport = {}
var column, editor, i, multi, setup, state

import fs from "fs"

import harness from "../util/harness.js"

import belt from "../edit/tool/belt.js"

editor = ked.editor
setup = editor.setup
state = editor.state

multi = function ()
{
    return belt.linesForText(fs.readFileSync(ked.testPath('files/text/multi.txt'),'utf8'))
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYnJja3RzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2JyY2t0cy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FBSSxTQUFBOztPQUNZLGNBQVQ7O09BQ1ksV0FBUDs7QUFFWixTQUFTLElBQUk7QUFDYixRQUFTLE9BQU87QUFDaEIsUUFBUyxPQUFPOztBQUVoQjs7V0FBVyxLQUFLLGFBQWEsR0FBRyxhQUFhLElBQUksU0FBUyx3QkFBd0I7OztBQUVsRixtQkFBUyxHQUFFLElBQUU7O2tEQUFPLE9BQUksK0NBQUcsY0FBSzs7Z0JBQU8sS0FBRyxJQUFFLEdBQUc7Ozs7Ozs7UUFNdkMsT0FBTSxRQUFRLEVBQUUsRUFBRSxHQUFHLElBQUksTUFBTSxRQUFRLEtBQUssS0FBSyxRQUFRLE9BQU8sR0FBRyxLQUFLO2FBRXBFLElBQUssT0FBSTs7WUFBSyxNQUFNLFlBQVk7O1FBRVYsUUFBMUIsTUFBTSxFQUFFLFFBQVEsT0FBWTtRQUNGLFFBQTFCLE1BQU0sRUFBRSxXQUFXLE9BQVM7UUFFNUIsT0FBTSxRQUFRLEVBQUUsRUFBRSxHQUFHLElBQUksTUFBTSxRQUFRLEtBQUssS0FBSyxRQUFRLE9BQU8sR0FBRyxLQUFLO2FBRXBFLElBQUssT0FBSTs7WUFBSyxNQUFNLFlBQVk7O1FBRWIsUUFBdkIsTUFBTSxFQUFFLFFBQVEsT0FBUztRQUNGLFFBQXZCLE1BQU0sRUFBRSxhQUFtQixFQUFFLEVBQUUsSUFBSSxLQUFLLEVBQUU7UUFFMUMsT0FBTSJ9
//# sourceURL=../../../kode/ked/test/brckts.kode
