var toExport = {}
var colors, editor, field, i, leaf, picker, seen, sheenode, sheetree, spot, state, tint, vt

import harness from "../util/harness.js"

import vterm from "../view/screen/vterm.js"

import theme from "../theme/theme.js"

editor = ked.editor
state = editor.state
sheetree = ked.funcol.sheeditor.sheetree

async function loadSheet ()
{
    return await ked.load('files/sheet/multi.sheet')
}

function name (node)
{
    var _11_26_, _11_40_

    return ((_11_26_=node.label) != null ? _11_26_ : ((_11_40_=node.syntax) != null ? _11_40_ : ((node.bg === '#222222' ? 'bg' : null))))
}

function find (label, node = state.rectree)
{
    var child, found, _14_31_

    if (name(node) === label)
    {
        return node
    }
    var list = ((_14_31_=node.children) != null ? _14_31_ : [])
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        child = list[_a_]
        if (found = find(label,child))
        {
            return found
        }
    }
}

function picked ()
{
    return state.selectedSheetNodes().map(name)
}

function at (x, y)
{
    return ked.click(x + editor.cells.x,y + editor.cells.y)
}

function shift (x, y)
{
    return ked.click(x + editor.cells.x,y + editor.cells.y,1,{shift:true})
}

function alt (x, y)
{
    return ked.click(x + editor.cells.x,y + editor.cells.y,1,{alt:true})
}
vt = new vterm(0,0)
seen = 0

function frames ()
{
    ked.draw()
    ked.t.out.slice(seen).join('').split(/(?=\x1b_G)/).map(function (cmd)
    {
        return vt.feedPlacements(cmd)
    })
    seen = ked.t.out.length
    return vt.placements().filter(function (p)
    {
        return ked.t.imgNames[p.i] === 'cellrect'
    }).length / 4
}
toExport["multisel"] = async function ()
{
    await section("the state keeps several selected nodes", async function ()
    {
        await loadSheet()
        compare(picked(),[])
        state.selectSheetNodes([find('one'),find('two'),find('one'),null])
        compare(picked(),['one','two'])
        state.selectSheetNodes([find('three')])
        compare(picked(),[])
        at(3,1)
        state.toggleSheetNode(find('three'))
        compare(picked(),['one','three'])
        state.toggleSheetNode(find('inner'))
        compare(picked(),['one','three','inner'])
        state.toggleSheetNode(find('three'))
        compare(picked(),['one','inner'])
        state.toggleSheetNode(find('one'))
        compare(picked(),[])
        compare(name(state.cursorSheetNode()),'inner')
        state.toggleSheetNode(find('two'))
        compare(picked(),['inner','two'])
        at(3,1)
        compare(picked(),[])
    })
    await section("the selection survives undo", async function ()
    {
        state.selectSheetNodes([find('one'),find('inner')])
        ked.key('ctrl+alt+right')
        ked.key('cmd+z')
        compare(picked(),['one','inner'])
        compare(state.selectedSheetNodes().map(function (n)
        {
            return n === find(name(n))
        }),[true,true])
    })
    await section("selected nodes show their cell rects", async function ()
    {
        at(3,1)
        compare(frames(),1)
        state.selectSheetNodes([find('one'),find('two'),find('inner')])
        compare(frames(),3)
        state.clearSheetSelection()
        compare(frames(),1)
        at(3,4)
        compare(frames(),1)
        ked.key('esc')
        state.selectSheetNodes([find('md'),find('one'),find('two')])
        compare(frames(),3)
        ked.key('return')
        compare(picked(),[])
        compare(frames(),1)
        ked.key('esc')
    })
    await section("the selection follows the cursors", async function ()
    {
        at(3,1)
        for (i = 0; i < 3; i++)
        {
            ked.key('cmd+down')
        }
        compare(picked(),['md','one'])
        compare(frames(),2)
        for (i = 0; i < 10; i++)
        {
            ked.key('right')
        }
        compare(picked(),['md','two'])
        ked.key('esc')
        compare(picked(),[])
        compare(frames(),1)
        state.toggleSheetNode(find('three'))
        ked.key('left')
        compare(picked(),['md','three'])
    })
    await section("shift clicks toggle nodes", async function ()
    {
        at(3,1)
        shift(13,1)
        compare(picked(),['one','two'])
        shift(3,4)
        compare(picked(),['one','two','md'])
        compare(frames(),3)
        compare(ked.focusName,editor.name)
        shift(13,1)
        compare(picked(),['one','md'])
        compare(state.mainCursor(),[3,1])
        shift(3,1)
        compare(picked(),[])
        compare(name(state.cursorSheetNode()),'md')
        at(23,1)
        shift(32,5)
        compare(picked(),['three','inner'])
        alt(13,1)
        compare(picked(),['three','inner','two'])
        alt(32,5)
        compare(picked(),['three','two'])
        compare(state.s.cursors.length,1)
        at(23,1)
        compare(picked(),[])
    })
    await section("ctrl+alt+arrows move all selected nodes", async function ()
    {
        spot = function (names)
        {
            return names.map(function (n)
            {
                return [find(n).x,find(n).y]
            })
        }
        at(3,1)
        shift(13,1)
        shift(32,5)
        ked.key('ctrl+alt+right')
        compare(spot(['one','two','inner']),[[3,1],[13,1],[2,1]])
        compare(picked(),['one','two','inner'])
        compare(frames(),3)
        compare(state.mainCursor(),[4,1])
        ked.key('cmd+z')
        compare(spot(['one','two','inner']),[[2,1],[12,1],[1,1]])
        at(3,1)
        shift(3,4)
        for (i = 0; i < 2; i++)
        {
            ked.key('ctrl+alt+up')
        }
        compare(spot(['one','md']),[[2,0],[2,3]])
        ked.key('cmd+z')
        compare(spot(['one','md']),[[2,1],[2,4]])
        at(3,1)
        for (i = 0; i < 3; i++)
        {
            ked.key('cmd+down')
        }
        for (i = 0; i < 2; i++)
        {
            ked.key('ctrl+alt+right')
        }
        compare(spot(['one','md']),[[4,1],[4,4]])
        compare(picked(),['md','one'])
        compare(state.s.cursors,[[5,1],[5,2],[5,3],[5,4]])
        ked.key('cmd+z')
        ked.key('cmd+z')
        at(3,1)
        for (i = 0; i < 14; i++)
        {
            ked.key('ctrl+alt+right')
        }
        compare(spot(['one','two']),[[16,1],[12,1]])
        compare(name(state.cursorSheetNode()),'one')
        compare(name(sheetree.current()),'one')
        for (i = 0; i < 3; i++)
        {
            ked.key('cmd+z')
        }
        ked.key('ctrl+alt+right')
        compare(spot(['one','two']),[[14,1],[12,1]])
        for (i = 0; i < 12; i++)
        {
            ked.key('cmd+z')
        }
        compare(spot(['one','two']),[[2,1],[12,1]])
        at(3,1)
        for (i = 0; i < 3; i++)
        {
            ked.key('cmd+down')
        }
        for (i = 0; i < 14; i++)
        {
            ked.key('ctrl+alt+right')
        }
        compare(spot(['one','two','md']),[[16,1],[12,1],[16,4]])
        compare(picked(),['md','one'])
        for (i = 0; i < 14; i++)
        {
            ked.key('cmd+z')
        }
        compare(spot(['one','md']),[[2,1],[2,4]])
        at(31,4)
        shift(32,5)
        ked.key('ctrl+alt+right')
        compare(spot(['bg','inner']),[[31,4],[1,1]])
    })
    await section("the tree shows the selected nodes", async function ()
    {
        if (!ked.funcol.visible())
        {
            ked.key('alt+cmd+]')
        }
        tint = function (n)
        {
            var row, title

            ked.draw()
            row = sheetree.fuzzied.indexOf(find(n))
            title = sheetree.fuzzied[row].title
            return sheetree.cells.get_bg(title.length - title.trimStart().length + 2,row - sheetree.state.s.view[1])
        }
        at(3,1)
        shift(13,1)
        shift(3,4)
        compare([tint('two'),tint('md')],[theme.sheetree.selected,theme.sheetree.selected])
        compare((tint('three') === theme.sheetree.selected),false)
        compare((tint('one') === theme.sheetree.selected),false)
        at(23,1)
        compare((tint('two') === theme.sheetree.selected),false)
    })
    await section("shift clicks in the tree toggle nodes", async function ()
    {
        leaf = function (n, mod = {})
        {
            var row

            row = sheetree.fuzzied.indexOf(find(n)) - sheetree.state.s.view[1]
            return ked.click(sheetree.cells.x + 6,sheetree.cells.y + row,1,mod)
        }
        at(3,1)
        leaf('two',{shift:true})
        leaf('md',{shift:true})
        compare(picked(),['one','two','md'])
        compare(frames(),3)
        leaf('two',{shift:true})
        compare(picked(),['one','md'])
        leaf('two',{alt:true})
        compare(picked(),['one','md','two'])
        leaf('md',{alt:true})
        compare(picked(),['one','two'])
        leaf('three')
        compare(picked(),[])
        compare(name(state.cursorSheetNode()),'three')
        leaf('two',{shift:true})
        compare(picked(),['three','two'])
        ked.focus(sheetree)
        ked.key('down')
        compare(picked(),[])
    })
    await section("the colorpicker colors all selected nodes", async function ()
    {
        picker = ked.funcol.colorpicker
        colors = function ()
        {
            return ['one','two','md'].map(function (n)
            {
                return [find(n).fg,find(n).bg]
            })
        }
        at(3,1)
        shift(13,1)
        shift(3,4)
        ked.key('alt+c')
        ked.key('cmd+a',picker.red)
        ked.type('0')
        compare(colors(),[['#00ffff',undefined],['#00ffff','#333333'],['#00ffff',undefined]])
        compare(picked(),['one','two','md'])
        picker.hide()
        ked.focus(editor)
        ked.key('cmd+z')
        compare(colors(),[['#ffffff',undefined],[undefined,'#333333'],[undefined,undefined]])
    })
    await section("the node editor edits all selected nodes", async function ()
    {
        sheenode = ked.funcol.sheeditor.sheenode
        field = function (n)
        {
            return sheenode.focusRing.find(function (i)
            {
                return i.name.endsWith(`_${n}`)
            })
        }
        at(3,1)
        shift(3,4)
        compare((field('text') != null),false)
        compare((field('s') != null),true)
        ked.type('2',field('s'))
        compare([find('md').scale,(find('one').scale != null)],[2,false])
        at(3,1)
        shift(13,1)
        compare(field('text').current(),'one')
        compare((field('s') != null),false)
        ked.type('7',field('y'))
        compare(spot(['one','two']),[[2,7],[12,7]])
        ked.type('hey',field('text'))
        compare(picked(),['hey','hey'])
    })
    await section("moving keeps a cursor selection in staggered nodes", async function ()
    {
        await ked.load('files/sheet/staggered.sheet')
        at(2,1)
        for (i = 0; i < 4; i++)
        {
            ked.key('cmd+down')
        }
        compare(picked(),['five','one'])
        for (i = 0; i < 3; i++)
        {
            ked.key('ctrl+alt+right')
        }
        compare(picked(),['five','one'])
        compare(spot(['one','two','three','five']),[[5,1],[3,2],[4,3],[5,5]])
    })
    await section("cleanup", async function ()
    {
        ked.cleanup()
    })
}
toExport["multisel"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXVsdGlzZWwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbXVsdGlzZWwua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQXFCLGNBQWQ7O09BQ2MsWUFBUjs7T0FDUSxZQUFkOztBQUVQLFNBQVcsSUFBSTtBQUNmLFFBQVcsT0FBTztBQUNsQixXQUFXLElBQUksT0FBTyxVQUFVOztlQUVoQzs7aUJBQWtCLElBQUksS0FBSzs7O1NBRTNCLE1BQU87Ozs7cUJBQVEsS0FBSyxxQ0FBUSxLQUFLLDhCQUFVLEtBQUssT0FBTSxZQUFZLE9BQU87OztTQUN6RSxNQUFRLE9BQU0sT0FBSyxNQUFNOzs7O1FBQ1gsS0FBSyxVQUFTOztlQUF0Qjs7eUJBQ1csS0FBSzs7O1FBQWQ7WUFDRyxRQUFRLEtBQUssTUFBTTs7bUJBQVU7Ozs7O1NBRXhDOztXQUFZLE1BQU0scUJBQXFCLElBQUk7OztTQUMzQyxJQUFTLEdBQUU7O1dBQUssSUFBSSxNQUFNLElBQUUsT0FBTyxNQUFNLEVBQUUsSUFBRSxPQUFPLE1BQU07OztTQUMxRCxPQUFTLEdBQUU7O1dBQUssSUFBSSxNQUFNLElBQUUsT0FBTyxNQUFNLEVBQUUsSUFBRSxPQUFPLE1BQU0sRUFBRSxHQUFFLE1BQU07OztTQUNwRSxLQUFTLEdBQUU7O1dBQUssSUFBSSxNQUFNLElBQUUsT0FBTyxNQUFNLEVBQUUsSUFBRSxPQUFPLE1BQU0sRUFBRSxHQUFFLElBQUk7O0FBRWxFLFNBQVcsTUFBTSxFQUFFO0FBQ25CLE9BQU87O1NBQ1A7O0lBQ0ksSUFBSTtJQUNKLElBQUksRUFBRSxJQUFJLE1BQU0sTUFBTSxLQUFLLElBQUksTUFBTSxjQUFjLGNBQUs7O2VBQVEsR0FBRyxlQUFlOztJQUNsRixPQUFPLElBQUksRUFBRSxJQUFJO1dBQ2pCLEdBQUcsYUFBYSxpQkFBUTs7ZUFBTSxJQUFJLEVBQUUsU0FBUyxFQUFFLE9BQU07T0FBWSxTQUFTOzs7Ozs7Y0FNcEU7UUFFTyxRQUFUO1FBRUEsTUFBTSxrQkFBa0IsS0FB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
