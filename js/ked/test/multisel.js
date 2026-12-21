var toExport = {}
var editor, i, seen, spot, state, vt

import harness from "../util/harness.js"

import vterm from "../view/screen/vterm.js"

editor = ked.editor
state = editor.state

async function loadSheet ()
{
    return await ked.load('files/sheet/multi.sheet')
}

function name (node)
{
    var _9_26_, _9_40_

    return ((_9_26_=node.label) != null ? _9_26_ : ((_9_40_=node.syntax) != null ? _9_40_ : ((node.bg === '#222222' ? 'bg' : null))))
}

function find (label, node = state.rectree)
{
    var child, found, _12_31_

    if (name(node) === label)
    {
        return node
    }
    var list = ((_12_31_=node.children) != null ? _12_31_ : [])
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
        at(31,4)
        shift(32,5)
        ked.key('ctrl+alt+right')
        compare(spot(['bg','inner']),[[31,4],[1,1]])
    })
    await section("cleanup", async function ()
    {
        ked.cleanup()
    })
}
toExport["multisel"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXVsdGlzZWwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbXVsdGlzZWwua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQXFCLGNBQWQ7O09BQ2MsWUFBUjs7QUFFYixTQUFTLElBQUk7QUFDYixRQUFTLE9BQU87O2VBRWhCOztpQkFBa0IsSUFBSSxLQUFLOzs7U0FFM0IsTUFBTzs7OztvQkFBUSxLQUFLLG1DQUFRLEtBQUssNkJBQVUsS0FBSyxPQUFNLFlBQVksT0FBTzs7O1NBQ3pFLE1BQVEsT0FBTSxPQUFLLE1BQU07Ozs7UUFDWCxLQUFLLFVBQVM7O2VBQXRCOzt5QkFDVyxLQUFLOzs7UUFBZDtZQUNHLFFBQVEsS0FBSyxNQUFNOzttQkFBVTs7Ozs7U0FFeEM7O1dBQVksTUFBTSxxQkFBcUIsSUFBSTs7O1NBQzNDLElBQVMsR0FBRTs7V0FBSyxJQUFJLE1BQU0sSUFBRSxPQUFPLE1BQU0sRUFBRSxJQUFFLE9BQU8sTUFBTTs7O1NBQzFELE9BQVMsR0FBRTs7V0FBSyxJQUFJLE1BQU0sSUFBRSxPQUFPLE1BQU0sRUFBRSxJQUFFLE9BQU8sTUFBTSxFQUFFLEdBQUUsTUFBTTs7QUFFcEUsU0FBVyxNQUFNLEVBQUU7QUFDbkIsT0FBTzs7U0FDUDs7SUFDSSxJQUFJO0lBQ0osSUFBSSxFQUFFLElBQUksTUFBTSxNQUFNLEtBQUssSUFBSSxNQUFNLGNBQWMsY0FBSzs7ZUFBUSxHQUFHLGVBQWU7O0lBQ2xGLE9BQU8sSUFBSSxFQUFFLElBQUk7V0FDakIsR0FBRyxhQUFhLGlCQUFROztlQUFNLElBQUksRUFBRSxTQUFTLEVBQUUsT0FBTTtPQUFZLFNBQVM7Ozs7OztjQU1wRTtRQUVPLFFBQVQ7UUFFQSxNQUFNLGtCQUFrQixLQUFLLE9BQU8sS0FBSyxPQUFPLEtBQUssT0FBTztRQUNuRCxRQUFULFVBQVksTUFBTTtRQUVsQixNQUFNLGtCQUFrQixLQUFLO1FBQ3BCLFFBQVQ7UUFFQSxHQUFHLEVBQUU7UUFDTCxNQUFNLGdCQUFnQixLQUFLO1FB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
