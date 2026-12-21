var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var file, i, node, nutshell, rect, row, saved, sheenode, sheetree, shown, syntax, tint, visit, x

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
        compare((syntax('down') !== 'kode'),true)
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
    await section("typing several characters into an argument", async function ()
    {
        ked.focus(sheetree)
        ked.type('hello')
        ked.key('esc')
        edit('text','howdy')
        compare(field('text'),'howdy')
        compare(sheet(7),'   howdy                       7')
        edit('text','hello')
        compare(sheet(7),'   hello                       7')
    })
    await section("the hidden scale field is out of reach", async function ()
    {
        visit = function (filter)
        {
            var i, names

            ked.focus(sheetree)
            ked.type(filter)
            ked.key('esc')
            ked.key('tab')
            names = [ked.focusName]
            for (i = 0; i < 12; i++)
            {
                ked.key('down')
                if (_k_.in(ked.focusName,names))
                {
                    break
                }
                names.push(ked.focusName)
            }
            return names.map(function (n)
            {
                return n.split('_').pop()
            })
        }
        compare(visit('a = 1'),['text','syntax','x','w','r','y','h','s','b'])
        compare(visit('#222'),['color','x','w','r','y','h','b'])
        node = sheetree.current()
        row = input('y').cells.y
        for (x = sheenode.cells.x; x < sheenode.cells.x + sheenode.cells.cols; x++)
        {
            ked.wheel(x,row,'up')
            ked.wheel(x,row,'down')
        }
        compare((node.scale != null),false)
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZXRzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L3NoZWV0cy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFVLFVBQUE7SUFBTTs7T0FDQSxjQUFUOztPQUNTLFlBQVQ7T0FBZSxZQUFmOztPQUNILFNBQUE7O0FBRUosV0FBVyxJQUFJLE9BQU8sVUFBVTtBQUNoQyxXQUFXLElBQUksT0FBTyxVQUFVO0FBQ2hDLE9BQVcsSUFBSSxTQUFTOztlQUV4Qjs7VUFDTSxJQUFJLEtBQUs7U0FDZ0IsSUFBSSxPQUFPOztlQUF0QyxJQUFJLElBQUk7Ozs7U0FFWixPQUFROztXQUFLLElBQUksSUFBSSxTQUFHLFVBQUksSUFBSSxPQUFPLE1BQU0saUJBQWpCLElBQUksT0FBTyxNQUFNLFFBQUc7OztTQUNoRCxNQUFROztXQUFPLElBQUksTUFBTSxTQUFTLE1BQU0sSUFBRSxFQUFFLFNBQVMsTUFBTSxJQUFFOzs7U0FDN0QsT0FBUTs7V0FBUSxTQUFTLFVBQVUsZUFBTTs7ZUFBTSxFQUFFLEtBQUssYUFBYTs7OztTQUNuRSxPQUFROztXQUFRLE1BQU0sTUFBTTs7O1NBRTVCLE1BQU8sTUFBSzs7OztJQUNSLElBQUksTUFBTTtJQUNWLElBQUksSUFBSTtTQUNKLElBQUssT0FBSSxTQUFTLFVBQVU7O1lBQ25CLElBQUksY0FBYSxNQUFNLE1BQU07O1lBQXRDOztRQUNBLElBQUksSUFBSTs7V0FDWixJQUFJLEtBQUs7Ozs7OztjQU1IO1FBRVEsUUFBVixNQUFNLEdBQU07UUFDRixRQUFWLE1BQU0sR0FBTTtRQUNGLFFBQVYsTUFBTSxHQUFNO1FBQ0YsUUFBVixNQUFNLEdBQU07UUFDRixRQUFWLE1BQU0sSUFBTTtRQUNGLFFBQVYsTUFBTSxJQUFNO1FBRVosaUJBQU8sR0FBRTs7bUJBQUssU0FBUyxNQUFNLE9BQU8sRUFBRTs7UUFDTCxTQUFoQyxLQUFLLEVBQUUsR0FBRyxLQUFLLEVBQUUsR0FBRyxLQUFLLEdBQUcsS0FBTyxNQUFNLE9BQU8saUJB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
