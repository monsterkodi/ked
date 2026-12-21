var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var copy, count, file, i, node, nutshell, paste, pasted, rect, row, saved, sheenode, sheetree, shown, syntax, tint, visit, x

import kxk from "../../kxk.js"
let noon = kxk.noon
let clip = kxk.clip

import harness from "../util/harness.js"

import layout from "../edit/tool/layout.js"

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
        compare(sheetree.items[1].title,`    ${icons.sheenode.text} text a = 1`)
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
    await section("copied nodes paste with all their keys", async function ()
    {
        copy = clip.copy
        paste = clip.paste
        clip.copy = function (text)
        {
            return clip.text = text
        }
        clip.paste = function ()
        {
            return clip.text
        }
        pasted = function (filter)
        {
            var count

            ked.focus(sheetree)
            ked.type(filter)
            ked.key('esc')
            count = sheetree.items.length
            node = sheetree.current()
            ked.key('cmd+c')
            ked.key('cmd+v')
            return [sheetree.items.length - count,(sheetree.current() !== node),layout.ownProps(sheetree.current())]
        }
        compare(pasted('a = 10'),[1,true,{syntax:'kode',text:['a = 10','b = a + 1','log b'],x:2,y:1,w:20,h:3}])
        compare(pasted('input'),[1,true,{input:'7',max:99,x:30,y:6,w:4,h:1}])
        count = sheetree.items.length
        clip.text = '{"x":1,"y":1,"w":2,"h":1}'
        ked.key('cmd+v')
        compare(sheetree.items.length - count,0)
        for (i = 0; i < 2; i++)
        {
            ked.key('cmd+z')
        }
        clip.copy = copy
        clip.paste = paste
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2hlZXRzLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L3NoZWV0cy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFVLFVBQUE7SUFBVTtJQUFLOztPQUNMLGNBQWI7O09BQ2EsYUFBUjs7T0FDSSxZQUFUO09BQWUsWUFBZjs7T0FDSCxTQUFBOztBQUVKLFdBQVcsSUFBSSxPQUFPLFVBQVU7QUFDaEMsV0FBVyxJQUFJLE9BQU8sVUFBVTtBQUNoQyxPQUFXLElBQUksU0FBUzs7ZUFFeEI7O1VBQ00sSUFBSSxLQUFLO1NBQ2dCLElBQUksT0FBTzs7ZUFBdEMsSUFBSSxJQUFJOzs7O1NBRVosT0FBUTs7V0FBSyxJQUFJLElBQUksU0FBRyxVQUFJLElBQUksT0FBTyxNQUFNLGlCQUFqQixJQUFJLE9BQU8sTUFBTSxRQUFHOzs7U0FDaEQsTUFBUTs7V0FBTyxJQUFJLE1BQU0sU0FBUyxNQUFNLElBQUUsRUFBRSxTQUFTLE1BQU0sSUFBRTs7O1NBQzdELE9BQVE7O1dBQVEsU0FBUyxVQUFVLGVBQU07O2VBQU0sRUFBRSxLQUFLLGFBQWE7Ozs7U0FDbkUsT0FBUTs7V0FBUSxNQUFNLE1BQU07OztTQUU1QixNQUFPLE1BQUs7Ozs7SUFDUixJQUFJLE1BQU07SUFDVixJQUFJLElBQUk7U0FDSixJQUFLLE9BQUksU0FBUyxVQUFVOztZQUNuQixJQUFJLGNBQWEsTUFBTSxNQUFNOztZQUF0Qzs7UUFDQSxJQUFJLElBQUk7O1dBQ1osSUFBSSxLQUFLOzs7Ozs7Y0FNSDtRQUVRLFFBQVYsTUFBTSxHQUFNO1FBQ0YsUUFBVixNQUFNLEdBQU07UUFDRixRQUFWLE1BQU0sR0FBTTtRQUNGLFFBQVYsTUFBTSxHQUFNO1FBQ0YsUUFBVixNQUFNLElBQU07UUFDRixRQUFWLE1BQU0sSUFBTTtRQUVaLGlCQUFPLEdBQUU7O21CQUFLLFNBQVMsTUFBTSxPQUFPLEVBQUU7O1FBQ0wsU0FBaEMsS0FBSyxFQUFFLEdBQUcsS0FBSyxFQUFFLEdBQUcsS0FBSyxHQUFHLEtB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
