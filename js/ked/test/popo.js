var toExport = {}
var back, bg, cols, dims, loaded, node, put, rects, resized, rows, sheet, sheetree, text, typed, vt, _106_16_, _50_19_, _56_35_

import belt from "../edit/tool/belt.js"
import layout from "../edit/tool/layout.js"

import vterm from "../view/screen/vterm.js"

import harness from "../util/harness.js"

sheetree = ked.funcol.sheeditor.sheetree

sheet = function (nodes)
{
    ked.editor.setRectree({children:nodes})
    ked.editor.state.attachEditors()
    ked.editor.state.redrawSheet()
    return ked.editor.state.rectree.children[0]
}
sheet([])

typed = function (x, y)
{
    sheet([])
    ked.editor.state.setMainCursor(x,y)
    ked.editor.state.insert('a')
    return ked.editor.state.rectree.children[0]
}

loaded = function (opt)
{
    return sheet([Object.assign({text:'md',lines:['x']},opt)])
}
vt = new vterm(0,0)

rects = function ()
{
    return vt.placements().filter(function (p)
    {
        return ked.t.imgNames[p.i] === 'cellrect'
    }).length
}

resized = function (node, text)
{
    var mark

    mark = ked.t.out.length
    put(node,text)
    ked.draw()
    return ked.t.out.slice(mark).join('').split(/(?=\x1b_G)/).map(function (cmd)
    {
        vt.feedPlacements(cmd)
        return rects()
    })
}

put = function (node, text)
{
    return node.editor.state.insert(text)
}

back = function (node, n)
{
    var i

    for (i = 0; i < n; i++)
    {
        node.editor.state.delete('back')
    }
}

dims = function (node)
{
    return [node.w,node.h]
}
toExport["popo"] = async function ()
{
    await section("new sheet", async function ()
    {
        ked.key('shift+cmd+n')
        bg = ked.editor.state.rectree.children[0]
        text = bg.children[0]
        cols = ked.editor.cells.cols
        rows = ked.editor.cells.rows
        compare(bg.rect.abs,{x:0,y:0,w:cols,h:rows})
        compare(text.text,'md')
        compare(text.rect.abs,{x:2,y:1,w:cols - 4,h:rows - 2})
        compare((text.editor != null),true)
        compare(ked.editor.state.s.lines.length,rows)
        compare(sheetree.hidden(),false)
        compare(sheetree.items.map(function (item)
        {
            return item.title
        }),['  bg','    text'])
        compare(ked.editor.cells.cellRect,bg.rect.abs)
        compare((ked.editor.state.cellRectId != null),true)
    })
    await section("fit mode", async function ()
    {
        await section("cellrect while resizing", async function ()
        {
            node = typed(3,2)
            ked.draw()
            vt.feedPlacements(ked.t.written())
            var list = ['bc','\n','defgh','\n','ijklmnop','\n']
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                text = list[_a_]
                compare(Math.min(...resized(node,text)),4)
                compare(vt.lost,0)
                compare(ked.editor.cells.cellRect,node.rect.abs)
            }
        })
        await section("created by typing", async function ()
        {
            node = typed(3,2)
            compare(node.fit,true)
            compare(node.editor.hasFocus(),true)
            compare(ked.editor.state.rectree.children.length,1)
            compare(dims(node),[2,1])
            compare(node.y,2)
        })
        await section("following the text", async function ()
        {
            node = typed(3,2)
            put(node,'bc')
            compare(dims(node),[4,1])
            compare(node.rect.abs.w,4)
            put(node,'\n')
            compare(dims(node),[4,2])
            put(node,'defgh')
            compare(dims(node),[6,2])
            back(node,4)
            compare(dims(node),[4,2])
            back(node,2)
            compare(dims(node),[4,1])
        })
        await section("ending fit mode", async function ()
        {
            node = typed(3,2)
            layout.resizeNode(ked.editor.state,node,'more cols')
            compare((node.fit != null),false)
            put(node,'xyz')
            compare(node.w,3)
        })
        await section("room", async function ()
        {
            node = typed(50,2)
            put(node,'a long long long long text')
            compare(node.rect.abs.x + node.rect.abs.w,ked.editor.cells.cols)
        })
        await section("loaded nodes", async function ()
        {
            node = loaded({x:1,y:1,w:5,h:3})
            put(node,'abc')
            compare(dims(node),[5,3])
            node = loaded({x:1,y:1,w:2,h:1,fit:true})
            put(node,'abc')
            compare(dims(node),[5,1])
        })
    })
    await section("fill", async function ()
    {
        await section("pattern", async function ()
        {
            compare(belt.pattern({pattern:'0123456789',type:'repeat'},[[10,2,20]]),['0123456789'])
            compare(belt.pattern({pattern:'0123456789',type:'repeat'},[[5,2,20],[5,3,15],[0,4,15]]),['567890123456789','5678901234','012345678901234'])
            compare(belt.pattern({pattern:'ab',type:'repeat'},[[0,0,3],[1,0,2]]),['aba','b'])
            compare(belt.pattern({pattern:'ab',type:'repeat'},[]),[])
            compare(belt.pattern({pattern:'ab',type:'repeat'},[[5,0,5]]),[''])
        })
    })
    ked.newFile()
}
toExport["popo"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9wb3BvLmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUFxQixXQUFUO09BQWMsYUFBZDs7T0FDUyxZQUFSOztPQUNRLGNBQWQ7O0FBRVAsV0FBVyxJQUFJLE9BQU8sVUFBVTs7QUFFaEMsa0JBQVE7O0lBQ0osSUFBSSxPQUFPLFlBQVcsU0FBUztJQUMvQixJQUFJLE9BQU8sTUFBTTtJQUNqQixJQUFJLE9BQU8sTUFBTTtXQUNqQixJQUFJLE9BQU8sTUFBTSxRQUFRLFNBQVM7O0FBRXRDOztBQUVBLGtCQUFRLEdBQUU7O0lBQ047SUFDQSxJQUFJLE9BQU8sTUFBTSxjQUFjLEVBQUU7SUFDakMsSUFBSSxPQUFPLE1BQU0sT0FBTztXQUN4QixJQUFJLE9BQU8sTUFBTSxRQUFRLFNBQVM7OztBQUV0QyxtQkFBUzs7V0FBTyxPQUFPLE9BQU8sUUFBUSxLQUFLLEtBQUssT0FBTyxNQUFNOztBQUU3RCxTQUFTLE1BQU0sRUFBRTs7QUFDakI7O1dBQVcsR0FBRyxhQUFhLGlCQUFROztlQUFNLElBQUksRUFBRSxTQUFTLEVBQUUsT0FBTTtPQUFZOzs7QUFFNUUsb0JBQVUsTUFBSzs7OztJQUNYLE9BQU8sSUFBSSxFQUFFLElBQUk7SUFDakIsSUFBSSxLQUFLO0lBQ1QsSUFBSTtXQUNKLElBQUksRUFBRSxJQUFJLE1BQU0sTUFBTSxLQUFLLElBQUksTUFBTSxjQUFjLGNBQUs7O1FBQVEsR0FBRyxlQUFlO2VBQU87Ozs7QUFFN0YsZ0JBQU8sTUFBSzs7V0FBUSxLQUFLLE9BQU8sTUFBTSxPQUFPOzs7QUFDN0MsaUJBQU8sTUFBSzs7OztTQUE2QyxJQUFLLE9BQUk7O1FBQTlDLEtBQUssT0FBTyxNQUFNLE9BQU87Ozs7QUFDN0MsaUJBQU87O1lBQWMsS0FBSyxFQUFFLEtBQUs7Ozs7OztRQU16QixJQUFJLElBQUk7UUFFUixLQUFPLElBQUksT0FBTyxNQUFNLFFBQVEsU0FBUztRQUN6QyxPQUFPLEdBQUcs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
//# sourceURL=../../../kode/ked/test/popo.kode
