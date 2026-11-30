var toExport = {}
var back, bg, cols, dims, ked, loaded, node, put, rects, resized, rows, sheet, sheetree, text, typed, vt, _108_16_, _52_19_, _58_35_

import belt from "../edit/tool/belt.js"
import layout from "../edit/tool/layout.js"

import vterm from "../view/screen/vterm.js"

import harness from "../util/harness.js"

ked = await harness.ked()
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9wb3BvLmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUFxQixXQUFUO09BQWMsYUFBZDs7T0FDUyxZQUFSOztPQUNRLGNBQWQ7O0FBRVAsWUFBUSxRQUFRO0FBRWhCLFdBQVcsSUFBSSxPQUFPLFVBQVU7O0FBRWhDLGtCQUFROztJQUNKLElBQUksT0FBTyxZQUFZLFNBQVM7SUFDaEMsSUFBSSxPQUFPLE1BQU07SUFDakIsSUFBSSxPQUFPLE1BQU07V0FDakIsSUFBSSxPQUFPLE1BQU0sUUFBUSxTQUFTOztBQUV0Qzs7QUFFQSxrQkFBUSxHQUFFOztJQUNOO0lBQ0EsSUFBSSxPQUFPLE1BQU0sY0FBYyxFQUFFO0lBQ2pDLElBQUksT0FBTyxNQUFNLE9BQU87V0FDeEIsSUFBSSxPQUFPLE1BQU0sUUFBUSxTQUFTOzs7QUFFdEMsbUJBQVM7O1dBQU8sT0FBTyxPQUFPLFFBQVEsS0FBSyxLQUFLLE9BQU8sTUFBTTs7QUFFN0QsU0FBUSxNQUFNLEVBQUU7O0FBQ2hCOztXQUFXLEdBQUcsYUFBYSxpQkFBUTs7ZUFBTSxJQUFJLEVBQUUsU0FBUyxFQUFFLE9BQU07T0FBWTs7O0FBRTVFLG9CQUFVLE1BQUs7Ozs7SUFDWCxPQUFPLElBQUksRUFBRSxJQUFJO0lBQ2pCLElBQUksS0FBSztJQUNULElBQUk7V0FDSixJQUFJLEVBQUUsSUFBSSxNQUFNLE1BQU0sS0FBSyxJQUFJLE1BQU0sY0FBYyxjQUFLOztRQUFRLEdBQUcsZUFBZTtlQUFPOzs7O0FBRTdGLGdCQUFPLE1BQUs7O1dBQVEsS0FBSyxPQUFPLE1BQU0sT0FBTzs7O0FBQzdDLGlCQUFPLE1BQUs7Ozs7U0FBNkMsSUFBSyxPQUFJOztRQUE5QyxLQUFLLE9BQU8sTUFBTSxPQUFPOzs7O0FBQzdDLGlCQUFPOztZQUFjLEtBQUssRUFBRSxLQUFLOzs7Ozs7UUFNekIsSUFBSSxJQUFJO1FBRVIsS0FBTyxJQUFJLE9BQU8sTUFBTSxRQUFRLFNBQVM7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
//# sourceURL=../../../kode/ked/test/popo.kode
