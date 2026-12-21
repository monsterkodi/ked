var toExport = {}
var editor, i, seen, state, vt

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
    var _9_26_

    return ((_9_26_=node.label) != null ? _9_26_ : node.syntax)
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
    await section("cleanup", async function ()
    {
        ked.cleanup()
    })
}
toExport["multisel"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXVsdGlzZWwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbXVsdGlzZWwua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQXFCLGNBQWQ7O09BQ2MsWUFBUjs7QUFFYixTQUFTLElBQUk7QUFDYixRQUFTLE9BQU87O2VBRWhCOztpQkFBa0IsSUFBSSxLQUFLOzs7U0FFM0IsTUFBTzs7OztvQkFBUSxLQUFLLDBCQUFRLEtBQUs7OztTQUNqQyxNQUFRLE9BQU0sT0FBSyxNQUFNOzs7O1FBQ1gsS0FBSyxVQUFTOztlQUF0Qjs7eUJBQ1csS0FBSzs7O1FBQWQ7WUFDRyxRQUFRLEtBQUssTUFBTTs7bUJBQVU7Ozs7O1NBRXhDOztXQUFZLE1BQU0scUJBQXFCLElBQUk7OztTQUMzQyxJQUFTLEdBQUU7O1dBQUssSUFBSSxNQUFNLElBQUUsT0FBTyxNQUFNLEVBQUUsSUFBRSxPQUFPLE1BQU07OztTQUMxRCxPQUFTLEdBQUU7O1dBQUssSUFBSSxNQUFNLElBQUUsT0FBTyxNQUFNLEVBQUUsSUFBRSxPQUFPLE1BQU0sRUFBRSxHQUFFLE1BQU07O0FBRXBFLFNBQVcsTUFBTSxFQUFFO0FBQ25CLE9BQU87O1NBQ1A7O0lBQ0ksSUFBSTtJQUNKLElBQUksRUFBRSxJQUFJLE1BQU0sTUFBTSxLQUFLLElBQUksTUFBTSxjQUFjLGNBQUs7O2VBQVEsR0FBRyxlQUFlOztJQUNsRixPQUFPLElBQUksRUFBRSxJQUFJO1dBQ2pCLEdBQUcsYUFBYSxpQkFBUTs7ZUFBTSxJQUFJLEVBQUUsU0FBUyxFQUFFLE9BQU07T0FBWSxTQUFTOzs7Ozs7Y0FNcEU7UUFFTyxRQUFUO1FBRUEsTUFBTSxrQkFBa0IsS0FBSyxPQUFPLEtBQUssT0FBTyxLQUFLLE9BQU87UUFDbkQsUUFBVCxVQUFZLE1BQU07UUFFbEIsTUFBTSxrQkFBa0IsS0FBSztRQUNwQixRQUFUO1FBRUEsR0FBRyxFQUFFO1FBQ0wsTUFBTSxnQkFBZ0IsS0FBSztRQUNsQixRQUFULFVBQVksTUFBTTtRQUVsQixNQUFNLGdCQUFnQixLQUFLO1FBQ2xCLFFBQVQsVUFBWSxNQUFNLFFBQVE7UUFFMUIsTUFBTSxnQkFBZ0IsS0FBSztRQUNsQixRQUFULFVBQVksTUFBTTtRQUVsQixNQUFNLGdCQUFnQixLQUFLO1FBQ2xCLFFBQVQ7UUFDOEIsUUFBOUIsS0FBSyxNQUFNLG1CQUFxQjtRQUVoQyxNQUFNLGdCQUFnQixLQUFLO1FBQ2xCLFFBQVQsVUFBWSxRQUFRO1FBRXBCLEdBQUcsRUFBRTtRQUNJLFFBQVQ7Ozs7UUFJQSxNQUFNLGtCQUFrQixLQUFLLE9BQU8sS0FBSztRQUV6QyxJQUFJLElBQUk7UUFDUixJQUFJLElBQUk7UUFFQyxRQUFULFVBQVksTUFBTTtRQUN3QyxRQUExRCxNQUFNLHFCQUFxQixjQUFLOzttQkFBTSxNQUFLLEtBQUssS0FBSztZQUFRLEtBQUs7Ozs7UUFJbEUsR0FBRyxFQUFFO1FBQ0ksUUFBVCxTQUFXO1FBRVgsTUFBTSxrQkFBa0IsS0FBSyxPQUFPLEtBQUssT0FBTyxLQUFLO1FBQzVDLFFBQVQsU0FBVztRQUVYLE1BQU07UUFDRyxRQUFULFNBQVc7UUFFWCxHQUFHLEVBQUU7UUFDSSxRQUFULFNBQVc7UUFDWCxJQUFJLElBQUk7UUFDUixNQUFNLGtCQUFrQixLQUFLLE1BQU0sS0FBSyxPQUFPLEtBQUs7UUFDM0MsUUFBVCxTQUFXO1FBRVgsSUFBSSxJQUFJO1FBQ0MsUUFBVDtRQUNTLFFBQVQsU0FBVztRQUVYLElBQUksSUFBSTs7OztRQUlSLEdBQUcsRUFBRTthQUNrQixJQUFLLE9BQUk7O1lBQWhDLElBQUksSUFBSTs7UUFDQyxRQUFULFVBQVksS0FBSztRQUNSLFFBQVQsU0FBVzthQUVTLElBQUssT0FBSTs7WUFBN0IsSUFBSSxJQUFJOztRQUNDLFFBQVQsVUFBWSxLQUFLO1FBRWpCLElBQUksSUFBSTtRQUNDLFFBQVQ7UUFDUyxRQUFULFNBQVc7UUFFWCxNQUFNLGdCQUFnQixLQUFLO1FBQzNCLElBQUksSUFBSTtRQUNDLFFBQVQsVUFBWSxLQUFLOzs7O1FBSWpCLEdBQUcsRUFBRTtRQUNMLE1BQU0sR0FBRztRQUNBLFFBQVQsVUFBWSxNQUFNO1FBRWxCLE1BQU0sRUFBRTtRQUNDLFFBQVQsVUFBWSxNQUFNLE1BQU07UUFDZixRQUFULFNBQVc7UUFDRyxRQUFkLElBQUksVUFBWSxPQUFPO1FBRXZCLE1BQU0sR0FBRztRQUNBLFFBQVQsVUFBWSxNQUFNO1FBQ0MsUUFBbkIsTUFBTSxjQUFnQixFQUFFO1FBRXhCLE1BQU0sRUFBRTtRQUNDLFFBQVQ7UUFDOEIsUUFBOUIsS0FBSyxNQUFNLG1CQUFxQjtRQUVoQyxHQUFHLEdBQUc7UUFDTixNQUFNLEdBQUc7UUFDQSxRQUFULFVBQVksUUFBUTtRQUVwQixHQUFHLEdBQUc7UUFDRyxRQUFUOzs7O1FBSUEsSUFBSSJ9
