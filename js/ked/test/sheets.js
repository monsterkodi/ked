var toExport = {}
var file, saved, sheenode, sheetree, tint

import kxk from "../../kxk.js"
let noon = kxk.noon

import harness from "../util/harness.js"

import theme from "../theme/theme.js"

import fs from "fs"

sheetree = ked.funcol.sheeditor.sheetree
sheenode = ked.funcol.sheeditor.sheenode
file = ked.testPath('files/sheet/nodes.sheet')

async function loadSheet ()
{
    await ked.load('files/sheet/nodes.sheet')
    if (!ked.funcol.visible())
    {
        return ked.key('alt+cmd+]')
    }
}

function sheet (y)
{
    return ked.row(y).slice(0, typeof ked.funcol.cells.x === 'number' ? ked.funcol.cells.x : -1).trimEnd()
}

function pick (row)
{
    return ked.click(sheetree.cells.x + 4,sheetree.cells.y + row)
}

function input (name)
{
    return sheenode.focusRing.find(function (i)
    {
        return i.name.endsWith(`_${name}`)
    })
}

function field (name)
{
    return input(name).current()
}

function edit (name, text)
{
    var i

    ked.focus(sheetree)
    ked.key('tab')
    for (i = 0; i < sheenode.focusRing.length; i++)
    {
        if (ked.focusName === input(name).name)
        {
            break
        }
        ked.key('down')
    }
    return ked.type(text)
}
toExport["sheets"] = async function ()
{
    await section("text nodes", async function ()
    {
        await loadSheet()
        compare(sheet(2),'   a = 1                       # title')
        compare(sheet(3),'   b = a + 1')
        compare(sheet(4),'   log b')
        compare(sheet(7),'   hello                       7')
        compare(sheet(11),'    inner one')
        compare(sheet(12),'    inner two')
        tint = function (x, y)
        {
            return sheetree.cells.get_fg(x,y)
        }
        compare([tint(4,3),tint(6,3)],[theme.syntax.sheet_icon_label,theme.syntax.sheet_label])
        compare([tint(4,5),tint(6,5)],[theme.syntax.sheet_icon_bg,theme.syntax.sheet_bg])
        pick(1)
        compare(field('text'),'a = 1')
        compare(field('syntax'),'kode')
        compare(field('x'),'2')
        ked.click(8,2)
        ked.type('0')
        compare(sheet(2),'   a = 10                      # title')
        compare(field('text'),'a = 10')
        edit('text','q')
        compare(sheet(2),'   q                           # title')
        compare(sheet(3),'   b = a + 1')
        compare(sheet(4),'   log b')
        ked.click(5,3)
        ked.key('cmd+z')
        compare(sheet(2),'   a = 10                      # title')
        compare(sheet(3),'   b = a + 1')
        compare(field('text'),'a = 10')
    })
    await section("undo keeps tree and node editor in sync", async function ()
    {
        edit('x','4')
        compare(sheet(2),'     a = 10                    # title')
        compare(field('x'),'4')
        ked.focus(sheetree)
        ked.key('cmd+z')
        compare(sheet(2),'   a = 10                      # title')
        compare(field('x'),'2')
        compare(field('text'),'a = 10')
        ked.key('shift+cmd+z')
        compare(sheet(2),'     a = 10                    # title')
        compare(field('x'),'4')
        ked.key('cmd+z')
        edit('x','6')
        compare(sheet(2),'       a = 10                  # title')
        compare(field('x'),'6')
        ked.click(9,2)
        ked.key('esc')
        ked.key('cmd+z')
        compare(sheet(2),'   a = 10                      # title')
        compare(field('x'),'2')
        compare(field('text'),'a = 10')
    })
    await section("saving writes text and syntax", async function ()
    {
        await ked.key('cmd+s')
        saved = noon.parse(fs.readFileSync(file,'utf8')).children[0].children
        compare(saved[0],{syntax:'kode',text:['a = 10','b = a + 1','log b'],x:2,y:1,w:20,h:3})
        compare(saved[1],{syntax:'md',text:['# title'],fit:true,x:30,y:1,w:8,h:1})
        compare(saved[4].children[0].text,['inner one','inner two'])
    })
    await section("cleanup", async function ()
    {
        ked.cleanup()
    })
}
toExport["sheets"]._section_ = true
toExport["sheets"]._slow_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZXRzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L3NoZWV0cy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FBVSxVQUFBO0lBQU07O09BQ0EsY0FBVDs7T0FDUyxZQUFUOztPQUNILFNBQUE7O0FBRUosV0FBVyxJQUFJLE9BQU8sVUFBVTtBQUNoQyxXQUFXLElBQUksT0FBTyxVQUFVO0FBQ2hDLE9BQVcsSUFBSSxTQUFTOztlQUV4Qjs7VUFDTSxJQUFJLEtBQUs7U0FDZ0IsSUFBSSxPQUFPOztlQUF0QyxJQUFJLElBQUk7Ozs7U0FFWixPQUFROztXQUFLLElBQUksSUFBSSxTQUFHLFVBQUksSUFBSSxPQUFPLE1BQU0saUJBQWpCLElBQUksT0FBTyxNQUFNLFFBQUc7OztTQUNoRCxNQUFROztXQUFPLElBQUksTUFBTSxTQUFTLE1BQU0sSUFBRSxFQUFFLFNBQVMsTUFBTSxJQUFFOzs7U0FDN0QsT0FBUTs7V0FBUSxTQUFTLFVBQVUsZUFBTTs7ZUFBTSxFQUFFLEtBQUssYUFBYTs7OztTQUNuRSxPQUFROztXQUFRLE1BQU0sTUFBTTs7O1NBRTVCLE1BQU8sTUFBSzs7OztJQUNSLElBQUksTUFBTTtJQUNWLElBQUksSUFBSTtTQUNKLElBQUssT0FBSSxTQUFTLFVBQVU7O1lBQ25CLElBQUksY0FBYSxNQUFNLE1BQU07O1lBQXRDOztRQUNBLElBQUksSUFBSTs7V0FDWixJQUFJLEtBQUs7Ozs7OztjQU1IO1FBRVEsUUFBVixNQUFNLEdBQU07UUFDRixRQUFWLE1BQU0sR0FBTTtRQUNGLFFBQVYsTUFBTSxHQUFNO1FBQ0YsUUFBVixNQUFNLEdBQU07UUFDRixRQUFWLE1BQU0sSUFBTTtRQUNGLFFBQVYsTUFBTSxJQUFNO1FBRVosaUJBQU8sR0FBRTs7bUJBQUssU0FBUyxNQUFNLE9BQU8sRUFBRTs7UUFDaEIsU0FBckIsS0FBSyxFQUFFLEdBQUcsS0FBSyxFQUFFLEtBQU8sTUFBTSxPQUFPLGlCQUFpQixNQUFNLE9BQU87UUFDOUMsU0FBckIsS0FBSyxFQUFFLEdBQUcsS0FBSyxFQUFFLEtBQU8sTUFBTSxPQUFPLGNBQWlCLE1BQU0sT0FBTztRQUNwRSxLQUFLO1FBRVcsUUFBaEIsTUFBTSxRQUFZO1FBQ0YsUUFBaEIsTUFBTSxVQUFZO1FBQ0YsUUFBaEIsTUFBTSxLQUFZO1FBRWxCLElBQUksTUFBTSxFQUFFO1FBQ1osSUFBSSxLQUFLO1FBRUssUUFBZCxNQUFNLEdBQVU7UUFDRixRQUFkLE1BQU0sUUFBVTtRQUVoQixLQUFLLE9BQU87UUFFRSxRQUFkLE1BQU0sR0FBVTtRQUNGLFFBQWQsTUFBTSxHQUFVO1FBQ0YsUUFBZCxNQUFNLEdBQVU7UUFFaEIsSUFBSSxNQUFNLEVBQUU7UUFDWixJQUFJLElBQUk7UUFFTSxRQUFkLE1BQU0sR0FBVTtRQUNGLFFBQWQsTUFBTSxHQUFVO1FBQ0YsUUFBZCxNQUFNLFFBQVU7Ozs7UUFJaEIsS0FBSyxJQUFJO1FBRUUsUUFBWCxNQUFNLEdBQU87UUFDRixRQUFYLE1BQU0sS0FBTztRQUViLElBQUksTUFBTTtRQUNWLElBQUksSUFBSTtRQUVNLFFBQWQsTUFBTSxHQUFVO1FBQ0YsUUFBZCxNQUFNLEtBQVU7UUFDRixRQUFkLE1BQU0sUUFBVTtRQUVoQixJQUFJLElBQUk7UUFFRyxRQUFYLE1BQU0sR0FBTztRQUNGLFFBQVgsTUFBTSxLQUFPO1FBRWIsSUFBSSxJQUFJO1FBQ1IsS0FBSyxJQUFJO1FBRUUsUUFBWCxNQUFNLEdBQU87UUFDRixRQUFYLE1BQU0sS0FBTztRQUViLElBQUksTUFBTSxFQUFFO1FBQ1osSUFBSSxJQUFJO1FBQ1IsSUFBSSxJQUFJO1FBRU0sUUFBZCxNQUFNLEdBQVU7UUFDRixRQUFkLE1BQU0sS0FBVTtRQUNGLFFBQWQsTUFBTSxRQUFVOzs7O2NBSWQsSUFBSSxJQUFJO1FBQ1YsUUFBUSxLQUFLLE1BQU0sR0FBRyxhQUFhLEtBQUssU0FBUyxTQUFTLEdBQUc7UUFFbkMsUUFBMUIsTUFBTSxJQUF1QixPQUFPLE9BQU8sTUFBTSxTQUFTLFlBQVksU0FBUyxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRyxFQUFFO1FBQ3BFLFFBQTFCLE1BQU0sSUFBdUIsT0FBTyxLQUFLLE1BQU0sV0FBVyxJQUFJLEtBQUssRUFBRSxHQUFHLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRTtRQUN4RCxRQUExQixNQUFNLEdBQUcsU0FBUyxHQUFHLE1BQVEsWUFBWTs7OztRQUl6QyxJQUFJIn0=
