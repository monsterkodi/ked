var toExport = {}
var file, i, nutshell, rect, saved, sheenode, sheetree, shown, syntax, tint

import kxk from "../../kxk.js"
let noon = kxk.noon

import harness from "../util/harness.js"

import theme from "../theme/theme.js"
import icons from "../theme/icons.js"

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
        compare([tint(4,3),tint(6,3),tint(12,3)],[theme.syntax.sheet_icon_label,theme.syntax.sheet_label,theme.syntax.sheet_arg_label])
        compare([tint(4,5),tint(6,5),tint(9,5)],[theme.syntax.sheet_icon_bg,theme.syntax.sheet_bg,theme.syntax.sheet_arg_bg])
        compare(sheetree.items[1].title,`    ${icons.sheetnode.text} text a = 1`)
        pick(1)
        compare(field('text'),'a = 1')
        compare(field('syntax'),'kode')
        compare(field('x'),'2')
        syntax = function (dir)
        {
            ked.wheel(input('syntax').cells.x,input('syntax').cells.y,dir)
            return field('syntax')
        }
        compare(syntax('down'),'noon')
        compare(syntax('up'),'kode')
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
    await section("the tree filter selects like the arrow keys", async function ()
    {
        rect = function ()
        {
            return ked.editor.cells.cellRect
        }
        ked.focus(sheetree)
        ked.type('hello')
        compare(field('text'),'hello')
        compare(rect(),sheetree.current().rect.abs)
        compare(rect().y,6)
        ked.key('esc')
        ked.type('input')
        compare(field('text'),'7')
        compare(rect().y,6)
        compare(rect().x,30)
        ked.key('esc')
    })
    await section("the cell rect stays when the tree collapses", async function ()
    {
        nutshell = ked.nutshell
        nutshell.setActive(true)
        nutshell.show()
        nutshell.resize(1)
        ked.focus(sheetree)
        ked.type('#111')
        ked.key('esc')
        shown = function ()
        {
            ked.draw()
            return [(ked.editor.state.cellRectId != null),ked.editor.cells.cellRect.h === ked.editor.cells.rows]
        }
        for (i = 0; i < ked.t.rows(); i++)
        {
            if (sheetree.cells.rows <= 1)
            {
                break
            }
            ked.key('ctrl+cmd+up')
            ked.draw()
        }
        compare(sheetree.cells.rows,1)
        compare(shown(),[true,true])
        ked.key('ctrl+cmd+up')
        compare(shown(),[true,true])
        compare(sheetree.cells.rows,0)
        nutshell.resize(10)
        nutshell.hide()
        nutshell.setActive(false)
        ked.draw()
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZXRzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L3NoZWV0cy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FBVSxVQUFBO0lBQU07O09BQ0EsY0FBVDs7T0FDUyxZQUFUO09BQWUsWUFBZjs7T0FDSCxTQUFBOztBQUVKLFdBQVcsSUFBSSxPQUFPLFVBQVU7QUFDaEMsV0FBVyxJQUFJLE9BQU8sVUFBVTtBQUNoQyxPQUFXLElBQUksU0FBUzs7ZUFFeEI7O1VBQ00sSUFBSSxLQUFLO1NBQ2dCLElBQUksT0FBTzs7ZUFBdEMsSUFBSSxJQUFJOzs7O1NBRVosT0FBUTs7V0FBSyxJQUFJLElBQUksU0FBRyxVQUFJLElBQUksT0FBTyxNQUFNLGlCQUFqQixJQUFJLE9BQU8sTUFBTSxRQUFHOzs7U0FDaEQsTUFBUTs7V0FBTyxJQUFJLE1BQU0sU0FBUyxNQUFNLElBQUUsRUFBRSxTQUFTLE1BQU0sSUFBRTs7O1NBQzdELE9BQVE7O1dBQVEsU0FBUyxVQUFVLGVBQU07O2VBQU0sRUFBRSxLQUFLLGFBQWE7Ozs7U0FDbkUsT0FBUTs7V0FBUSxNQUFNLE1BQU07OztTQUU1QixNQUFPLE1BQUs7Ozs7SUFDUixJQUFJLE1BQU07SUFDVixJQUFJLElBQUk7U0FDSixJQUFLLE9BQUksU0FBUyxVQUFVOztZQUNuQixJQUFJLGNBQWEsTUFBTSxNQUFNOztZQUF0Qzs7UUFDQSxJQUFJLElBQUk7O1dBQ1osSUFBSSxLQUFLOzs7Ozs7Y0FNSDtRQUVRLFFBQVYsTUFBTSxHQUFNO1FBQ0YsUUFBVixNQUFNLEdBQU07UUFDRixRQUFWLE1BQU0sR0FBTTtRQUNGLFFBQVYsTUFBTSxHQUFNO1FBQ0YsUUFBVixNQUFNLElBQU07UUFDRixRQUFWLE1BQU0sSUFBTTtRQUVaLGlCQUFPLEdBQUU7O21CQUFLLFNBQVMsTUFBTSxPQUFPLEVBQUU7O1FBQ0wsU0FBaEMsS0FBSyxFQUFFLEdBQUcsS0FBSyxFQUFFLEdBQUcsS0FBSyxHQUFHLEtBQU8sTUFBTSxPQUFPLGlCQUFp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
