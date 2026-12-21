var toExport = {}
var editor, state

import harness from "../util/harness.js"

editor = ked.editor
state = editor.state

async function loadSheet ()
{
    return await ked.load('files/sheet/multi.sheet')
}

function name (node)
{
    var _8_26_

    return ((_8_26_=node.label) != null ? _8_26_ : node.syntax)
}

function find (label, node = state.rectree)
{
    var child, found, _11_31_

    if (name(node) === label)
    {
        return node
    }
    var list = ((_11_31_=node.children) != null ? _11_31_ : [])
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

function at (x, y, opt = {})
{
    return ked.click(x + editor.cells.x,y + editor.cells.y)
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
    await section("cleanup", async function ()
    {
        ked.cleanup()
    })
}
toExport["multisel"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXVsdGlzZWwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbXVsdGlzZWwua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQWMsY0FBUDs7QUFFUCxTQUFTLElBQUk7QUFDYixRQUFTLE9BQU87O2VBRWhCOztpQkFBa0IsSUFBSSxLQUFLOzs7U0FFM0IsTUFBTzs7OztvQkFBUSxLQUFLLDBCQUFRLEtBQUs7OztTQUNqQyxNQUFRLE9BQU0sT0FBSyxNQUFNOzs7O1FBQ1gsS0FBSyxVQUFTOztlQUF0Qjs7eUJBQ1csS0FBSzs7O1FBQWQ7WUFDRyxRQUFRLEtBQUssTUFBTTs7bUJBQVU7Ozs7O1NBRXhDOztXQUFZLE1BQU0scUJBQXFCLElBQUk7OztTQUMzQyxJQUFTLEdBQUUsR0FBRTs7V0FBVSxJQUFJLE1BQU0sSUFBRSxPQUFPLE1BQU0sRUFBRSxJQUFFLE9BQU8sTUFBTTs7Ozs7O2NBTXZEO1FBRU8sUUFBVDtRQUVBLE1BQU0sa0JBQWtCLEtBQUssT0FBTyxLQUFLLE9BQU8sS0FBSyxPQUFPO1FBQ25ELFFBQVQsVUFBWSxNQUFNO1FBRWxCLE1BQU0sa0JBQWtCLEtBQUs7UUFDcEIsUUFBVDtRQUVBLEdBQUcsRUFBRTtRQUNMLE1BQU0sZ0JBQWdCLEtBQUs7UUFDbEIsUUFBVCxVQUFZLE1BQU07UUFFbEIsTUFBTSxnQkFBZ0IsS0FBSztRQUNsQixRQUFULFVBQVksTUFBTSxRQUFRO1FBRTFCLE1BQU0sZ0JBQWdCLEtBQUs7UUFDbEIsUUFBVCxVQUFZLE1BQU07UUFFbEIsTUFBTSxnQkFBZ0IsS0FBSztRQUNsQixRQUFUO1FBQzhCLFFBQTlCLEtBQUssTUFBTSxtQkFBcUI7UUFFaEMsTUFBTSxnQkFBZ0IsS0FBSztRQUNsQixRQUFULFVBQVksUUFBUTtRQUVwQixHQUFHLEVBQUU7UUFDSSxRQUFUOzs7O1FBSUEsTUFBTSxrQkFBa0IsS0FBSyxPQUFPLEtBQUs7UUFFekMsSUFBSSxJQUFJO1FBQ1IsSUFBSSxJQUFJO1FBRUMsUUFBVCxVQUFZLE1BQU07UUFDd0MsUUFBMUQsTUFBTSxxQkFBcUIsY0FBSzs7bUJBQU0sTUFBSyxLQUFLLEtBQUs7WUFBUSxLQUFLOzs7O1FBSWxFLElBQUkifQ==
