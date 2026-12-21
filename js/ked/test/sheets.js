var toExport = {}
var file, saved, sheenode, sheetree

import kxk from "../../kxk.js"
let noon = kxk.noon

import harness from "../util/harness.js"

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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZXRzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L3NoZWV0cy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FBVSxVQUFBO0lBQU07O09BQ0EsY0FBVDs7T0FDSCxTQUFBOztBQUVKLFdBQVcsSUFBSSxPQUFPLFVBQVU7QUFDaEMsV0FBVyxJQUFJLE9BQU8sVUFBVTtBQUNoQyxPQUFXLElBQUksU0FBUzs7ZUFFeEI7O1VBQ00sSUFBSSxLQUFLO1NBQ2dCLElBQUksT0FBTzs7ZUFBdEMsSUFBSSxJQUFJOzs7O1NBRVosT0FBUTs7V0FBSyxJQUFJLElBQUksU0FBRyxVQUFJLElBQUksT0FBTyxNQUFNLGlCQUFqQixJQUFJLE9BQU8sTUFBTSxRQUFHOzs7U0FDaEQsTUFBUTs7V0FBTyxJQUFJLE1BQU0sU0FBUyxNQUFNLElBQUUsRUFBRSxTQUFTLE1BQU0sSUFBRTs7O1NBQzdELE9BQVE7O1dBQVEsU0FBUyxVQUFVLGVBQU07O2VBQU0sRUFBRSxLQUFLLGFBQWE7Ozs7U0FDbkUsT0FBUTs7V0FBUSxNQUFNLE1BQU07OztTQUU1QixNQUFPLE1BQUs7Ozs7SUFDUixJQUFJLE1BQU07SUFDVixJQUFJLElBQUk7U0FDSixJQUFLLE9BQUksU0FBUyxVQUFVOztZQUNuQixJQUFJLGNBQWEsTUFBTSxNQUFNOztZQUF0Qzs7UUFDQSxJQUFJLElBQUk7O1dBQ1osSUFBSSxLQUFLOzs7Ozs7Y0FNSDtRQUVRLFFBQVYsTUFBTSxHQUFNO1FBQ0YsUUFBVixNQUFNLEdBQU07UUFDRixRQUFWLE1BQU0sR0FBTTtRQUNGLFFBQVYsTUFBTSxHQUFNO1FBQ0YsUUFBVixNQUFNLElBQU07UUFDRixRQUFWLE1BQU0sSUFBTTtRQUVaLEtBQUs7UUFFVyxRQUFoQixNQUFNLFFBQVk7UUFDRixRQUFoQixNQUFNLFVBQVk7UUFDRixRQUFoQixNQUFNLEtBQVk7UUFFbEIsSUFBSSxNQUFNLEVBQUU7UUFDWixJQUFJLEtBQUs7UUFFSyxRQUFkLE1BQU0sR0FBVTtRQUNGLFFBQWQsTUFBTSxRQUFVO1FBRWhCLEtBQUssT0FBTztRQUVFLFFBQWQsTUFBTSxHQUFVO1FBQ0YsUUFBZCxNQUFNLEdBQVU7UUFDRixRQUFkLE1BQU0sR0FBVTtRQUVoQixJQUFJLE1BQU0sRUFBRTtRQUNaLElBQUksSUFBSTtRQUVNLFFBQWQsTUFBTSxHQUFVO1FBQ0YsUUFBZCxNQUFNLEdBQVU7UUFDRixRQUFkLE1BQU0sUUFBVTs7OztRQUloQixLQUFLLElBQUk7UUFFRSxRQUFYLE1BQU0sR0FBTztRQUNGLFFBQVgsTUFBTSxLQUFPO1FBRWIsSUFBSSxNQUFNO1FBQ1YsSUFBSSxJQUFJO1FBRU0sUUFBZCxNQUFNLEdBQVU7UUFDRixRQUFkLE1BQU0sS0FBVTtRQUNGLFFBQWQsTUFBTSxRQUFVO1FBRWhCLElBQUksSUFBSTtRQUVHLFFBQVgsTUFBTSxHQUFPO1FBQ0YsUUFBWCxNQUFNLEtBQU87UUFFYixJQUFJLElBQUk7UUFDUixLQUFLLElBQUk7UUFFRSxRQUFYLE1BQU0sR0FBTztRQUNGLFFBQVgsTUFBTSxLQUFPO1FBRWIsSUFBSSxNQUFNLEVBQUU7UUFDWixJQUFJLElBQUk7UUFDUixJQUFJLElBQUk7UUFFTSxRQUFkLE1BQU0sR0FBVTtRQUNGLFFBQWQsTUFBTSxLQUFVO1FBQ0YsUUFBZCxNQUFNLFFBQVU7Ozs7Y0FJZCxJQUFJLElBQUk7UUFDVixRQUFRLEtBQUssTUFBTSxHQUFHLGFBQWEsS0FBSyxTQUFTLFNBQVMsR0FBRztRQUVuQyxRQUExQixNQUFNLElBQXVCLE9BQU8sT0FBTyxNQUFNLFNBQVMsWUFBWSxTQUFTLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHLEVBQUU7UUFDcEUsUUFBMUIsTUFBTSxJQUF1QixPQUFPLEtBQUssTUFBTSxXQUFXLElBQUksS0FBSyxFQUFFLEdBQUcsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFO1FBQ3hELFFBQTFCLE1BQU0sR0FBRyxTQUFTLEdBQUcsTUFBUSxZQUFZOzs7O1FBSXpDLElBQUkifQ==
