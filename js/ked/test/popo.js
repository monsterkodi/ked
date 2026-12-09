var toExport = {}
var a, b, back, bg, boxes, cells, cols, csz, cx, cy, deleted, dims, ed, focused, idsOf, loaded, mark, node, onSheetFocus, put, rects, resized, rows, sent, sheet, sheetree, st, text, typed, vt, w

import fs from "fs"
import v8 from "v8"
import vm from "vm"

import kxk from "../../kxk.js"
let sleep = kxk.sleep
let slash = kxk.slash
let util = kxk.util
let post = kxk.post

import mode from "../edit/mode.js"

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
    }, true)
    await section("sue areas of a sheet span the rows of a box", async function ()
    {
        sheet([{bg:'#333',x:0,y:0,r:0,b:0,children:[{bg:'#123',x:3,y:2,w:4,h:3}]}])
        rows = ked.editor.cells.rows
        cols = ked.editor.cells.cols
        boxes = ked.editor.state.s.sue.map(function (a)
        {
            return [a.x,a.y,a.value[1],a.value[2],a.value[3]]
        })
        compare(boxes,[[0,0,cols,2,'#333'],[0,2,3,3,'#333'],[3,2,4,3,'#123'],[7,2,cols - 7,3,'#333'],[0,5,cols,rows - 5,'#333']])
        sheet([])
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
        await section("cellrect images are kept per size", async function ()
        {
            cells = ked.editor.cells
            csz = ked.t.cellsz
            idsOf = function (w)
            {
                return cells.cellRectImageIdsFor({x:0,y:0,w:w,h:3},csz,[255,255,255])
            }
            a = idsOf(101)
            b = idsOf(102)
            sent = ked.t.imgIds
            compare(idsOf(101),a)
            compare(idsOf(102),b)
            compare(idsOf(101),a)
            compare(ked.t.imgIds,sent)
            mark = ked.t.out.length
            for (w = 103; w < 111; w++)
            {
                idsOf(w)
            }
            deleted = ked.t.out.slice(mark).join('')
            compare(deleted.includes(`a=d,d=I,i=${b[0]}\x1b`),true)
            compare(deleted.includes(`a=d,d=I,i=${a[0]}\x1b`),true)
            compare(idsOf(110),idsOf(110))
            compare(deleted.includes(`a=d,d=I,i=${idsOf(109)[0]}\x1b`),false)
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
        await section("clicks in wrapped nodes", async function ()
        {
            node = loaded({x:1,y:1,w:10,h:4,lines:['aaaa bbbbbbbb']})
            st = node.editor.state
            st.toggleWrapAll()
            ked.draw()
            cx = node.editor.cells.x
            cy = node.editor.cells.y
            compare(node.editor.cells.cols,10)
            ked.editor.onMouse({type:'press',cell:[cx + 7,cy],button:'left',count:1})
            compare(st.mainCursor(),[5,0])
            compare(node.editor.cursorCell(st.s.main),[7,0])
            ked.editor.onMouse({type:'press',cell:[cx + 2,cy + 1],button:'left',count:3})
            compare(st.s.selections,[[5,0,13,0]])
        })
        await section("mouse in nodes", async function ()
        {
            node = loaded({x:1,y:1,w:10,h:2,lines:['alpha beta']})
            ked.draw()
            ed = node.editor
            st = ed.state
            cx = ed.cells.x
            cy = ed.cells.y
            ked.editor.grabFocus()
            ked.editor.onMouse({type:'move',cell:[cx + 1,cy]})
            compare(ed.hasFocus(),false)
            focused = []
            onSheetFocus = function (n)
            {
                return focused.push(n)
            }
            post.on('sheet.focus',onSheetFocus)
            ked.editor.onMouse({type:'press',cell:[cx + 1,cy],button:'left',count:1})
            post.removeListener('sheet.focus',onSheetFocus)
            compare(ed.hasFocus(),true)
            compare(st.mainCursor(),[1,0])
            compare(focused[0] === node,true)
            compare(focused.length,1)
            ked.editor.onMouse({type:'press',cell:[cx + 4,cy],button:'left',count:1,shift:true})
            compare(st.s.selections,[[1,0,4,0]])
            ked.editor.onMouse({type:'press',cell:[cx + 6,cy],button:'left',count:1})
            ked.editor.onMouse({type:'drag',cell:[cx + 9,cy],button:'left'})
            ked.editor.onMouse({type:'release',cell:[cx + 9,cy],button:'left'})
            compare(st.s.selections,[[6,0,9,0]])
        })
    }, true)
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9wb3BvLmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUFJLFNBQUE7T0FBRyxTQUFBO09BQUcsU0FBQTs7T0FDQSxVQUFBO0lBQVc7SUFBTTtJQUFNO0lBQUs7O09BQ2pCLFdBQWQ7O09BQ2MsV0FBVDtPQUFjLGFBQWQ7O09BQ1MsWUFBUjs7T0FDUSxjQUFkOztBQUVQLFdBQVcsSUFBSSxPQUFPLFVBQVU7O0FBRWhDLGtCQUFROztJQUNKLElBQUksT0FBTyxZQUFXLFNBQVM7SUFDL0IsSUFBSSxPQUFPLE1BQU07SUFDakIsSUFBSSxPQUFPLE1BQU07V0FDakIsSUFBSSxPQUFPLE1BQU0sUUFBUSxTQUFTOztBQUV0Qzs7QUFFQSxrQkFBUSxHQUFFOztJQUNOO0lBQ0EsSUFBSSxPQUFPLE1BQU0sY0FBYyxFQUFFO0lBQ2pDLElBQUksT0FBTyxNQUFNLE9BQU87V0FDeEIsSUFBSSxPQUFPLE1BQU0sUUFBUSxTQUFTOzs7QUFFdEMsbUJBQVM7O1dBQU8sT0FBTyxPQUFPLFFBQVEsS0FBSyxLQUFLLE9BQU8sTUFBTTs7QUFFN0QsU0FBUyxNQUFNLEVBQUU7O0FBQ2pCOztXQUFXLEdBQUcsYUFBYSxpQkFBUTs7ZUFBTSxJQUFJLEVBQUUsU0FBUyxFQUFFLE9BQU07T0FBWTs7O0FBRTVFLG9CQUFVLE1BQUs7Ozs7SUFDWCxPQUFPLElBQUksRUFBRSxJQUFJO0lBQ2pCLElBQUksS0FBSztJQUNULElBQUk7V0FDSixJQUFJLEVBQUUsSUFBSSxNQUFNLE1BQU0sS0FBSyxJQUFJLE1BQU0sY0FBYyxjQUFLOztRQUFRLEdBQUcsZUFBZTtlQUFPOzs7O0FBRTdGLGdCQUFPLE1BQUs7O1dBQVEsS0FBSyxPQUFPLE1BQU0sT0FBTzs7O0FBQzdDLGlCQUFPLE1BQUs7Ozs7U0FBNkMsSUFBSyxPQUFJOztRQUE5QyxLQUFLLE9BQU8sTUFBTSxPQUFPOzs7O0FBQzdDLGlCQUFPOztZQUFjLEtBQUssRUFBRSxLQUFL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
