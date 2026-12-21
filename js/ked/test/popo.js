var toExport = {}
var a, b, bg, boxes, cells, cols, csz, cx, cy, deleted, ed, editor, focused, idsOf, mark, node, onSheetFocus, rows, sent, sheetree, st, state, text, vt, w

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
import nodeinfo from "../edit/tool/nodeinfo.js"

import vterm from "../view/screen/vterm.js"

import harness from "../util/harness.js"

import icons from "../theme/icons.js"

editor = ked.editor
state = editor.state
sheetree = ked.funcol.sheeditor.sheetree

function sheet (nodes)
{
    editor.setRectree({children:nodes})
    state.attachEditors()
    state.redrawSheet()
    return state.rectree.children[0]
}
sheet([])

function typed (x, y)
{
    sheet([])
    state.setMainCursor(x,y)
    state.insert('a')
    return state.rectree.children[0]
}

function loaded (opt)
{
    return sheet([Object.assign({syntax:'md',text:['x']},opt)])
}
vt = new vterm(0,0)

function rects ()
{
    return vt.placements().filter(function (p)
    {
        return ked.t.imgNames[p.i] === 'cellrect'
    }).length
}

function resized (node, text)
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

function put (node, text)
{
    return node.editor.state.insert(text)
}

function back (node, n)
{
    var i

    for (i = 0; i < n; i++)
    {
        node.editor.state.delete('back')
    }
}

function dims (node)
{
    return [node.w,node.h]
}
toExport["popo"] = async function ()
{
    await section("new sheet", async function ()
    {
        ked.key('shift+cmd+n')
        bg = state.rectree.children[0]
        text = bg.children[0]
        cols = editor.cells.cols
        rows = editor.cells.rows
        compare(bg.rect.abs,{x:0,y:0,w:cols,h:rows})
        compare(text.syntax,'md')
        compare(text.rect.abs,{x:2,y:1,w:cols - 4,h:rows - 2})
        compare((text.editor != null),true)
        compare(state.s.lines.length,rows)
        compare(sheetree.hidden(),false)
        compare(sheetree.items.map(function (item)
        {
            return item.title
        }),[`  ${icons.sheetnode.bg} bg`,`    ${icons.sheetnode.text} text`])
        compare(editor.cells.cellRect,bg.rect.abs)
        compare((state.cellRectId != null),true)
    }, true)
    await section("the sheet editor hides its cursor while a node has focus", async function ()
    {
        node = sheet([{syntax:'md',text:['x'],x:1,y:1,w:5,h:2}])
        editor.grabFocus()
        ked.draw()
        compare(Object.keys(editor.cursorIds).length,1)
        node.editor.grabFocus()
        ked.draw()
        compare(Object.keys(editor.cursorIds).length,0)
        editor.grabFocus()
        ked.draw()
        compare(Object.keys(editor.cursorIds).length,1)
    })
    await section("a loaded sheet selects its first node", async function ()
    {
        sheet([])
        editor.setRectree({children:[{bg:'#333',x:2,y:1,w:10,h:4,children:[{label:'hi',x:1,y:1}]}]})
        state.loadLines([''])
        state.setMainCursor(0,0)
        post.emit('file.loaded','x.sheet')
        compare(sheetree.current().bg,'#333')
        compare(editor.cells.cellRect,{x:2,y:1,w:10,h:4})
        compare(state.mainCursor(),[2,1])
        compare(sheetree.hasFocus(),false)
    })
    await section("sue areas of a sheet span the rows of a box", async function ()
    {
        sheet([{bg:'#333',x:0,y:0,r:0,b:0,children:[{bg:'#123',x:3,y:2,w:4,h:3}]}])
        rows = editor.cells.rows
        cols = editor.cells.cols
        boxes = state.s.sue.map(function (a)
        {
            return [a.x,a.y,a.value[1],a.value[2],a.value[3]]
        })
        compare(boxes,[[0,0,cols,2,'#333'],[0,2,3,3,'#333'],[3,2,4,3,'#123'],[7,2,cols - 7,3,'#333'],[0,5,cols,rows - 5,'#333']])
        sheet([])
    })
    await section("fit mode", async function ()
    {
        await section("cellrect images are kept per size", async function ()
        {
            cells = editor.cells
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
            compare(state.rectree.children.length,1)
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
            layout.resizeNode(state,node,'more cols')
            compare((node.fit != null),false)
            put(node,'xyz')
            compare(node.w,3)
        })
        await section("room", async function ()
        {
            node = typed(50,2)
            put(node,'a long long long long long long long text')
            compare(node.rect.abs.x + node.rect.abs.w,editor.cells.cols)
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
            node = loaded({x:1,y:1,w:10,h:4,text:['aaaa bbbbbbbb']})
            st = node.editor.state
            st.toggleWrapAll()
            ked.draw()
            cx = node.editor.cells.x
            cy = node.editor.cells.y
            compare(node.editor.cells.cols,10)
            editor.onMouse({type:'press',cell:[cx + 7,cy],button:'left',count:1})
            compare(st.mainCursor(),[5,0])
            compare(node.editor.cursorCell(st.s.main),[7,0])
            editor.onMouse({type:'press',cell:[cx + 2,cy + 1],button:'left',count:3})
            compare(st.s.selections,[[5,0,13,0]])
        })
        await section("mouse in nodes", async function ()
        {
            node = loaded({x:1,y:1,w:10,h:2,text:['alpha beta']})
            ked.draw()
            ed = node.editor
            st = ed.state
            cx = ed.cells.x
            cy = ed.cells.y
            editor.grabFocus()
            editor.onMouse({type:'move',cell:[cx + 1,cy]})
            compare(ed.hasFocus(),false)
            focused = []
            onSheetFocus = function (n)
            {
                return focused.push(n)
            }
            post.on('sheet.focus',onSheetFocus)
            editor.onMouse({type:'press',cell:[cx + 1,cy],button:'left',count:1})
            post.removeListener('sheet.focus',onSheetFocus)
            compare(ed.hasFocus(),true)
            compare(st.mainCursor(),[1,0])
            compare(focused[0] === node,true)
            compare(focused.length,1)
            editor.onMouse({type:'press',cell:[cx + 4,cy],button:'left',count:1,shift:true})
            compare(st.s.selections,[[1,0,4,0]])
            editor.onMouse({type:'press',cell:[cx + 6,cy],button:'left',count:1})
            editor.onMouse({type:'drag',cell:[cx + 9,cy],button:'left'})
            editor.onMouse({type:'release',cell:[cx + 9,cy],button:'left'})
            compare(st.s.selections,[[6,0,9,0]])
        })
    }, true)
    await section("cleanup", async function ()
    {
        ked.cleanup()
    })
    await section("pattern", async function ()
    {
        compare(belt.pattern({pattern:'0123456789',type:'repeat'},[[10,2,20]]),['0123456789'])
        compare(belt.pattern({pattern:'0123456789',type:'repeat'},[[5,2,20],[5,3,15],[0,4,15]]),['567890123456789','5678901234','012345678901234'])
        compare(belt.pattern({pattern:'ab',type:'repeat'},[[0,0,3],[1,0,2]]),['aba','b'])
        compare(belt.pattern({pattern:'ab',type:'repeat'},[]),[])
        compare(belt.pattern({pattern:'ab',type:'repeat'},[[5,0,5]]),[''])
    })
}
toExport["popo"]._section_ = true
ked.newFile()
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9wb3BvLmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUFJLFNBQUE7T0FBRyxTQUFBO09BQUcsU0FBQTs7T0FDQSxVQUFBO0lBQVc7SUFBTTtJQUFNO0lBQUs7O09BQ2pCLFdBQWQ7O09BQ2MsV0FBVDtPQUFjLGFBQWQ7T0FBcUIsZUFBckI7O09BQ1MsWUFBUjs7T0FDUSxjQUFkOztPQUNjLFlBQWQ7O0FBRVAsU0FBVyxJQUFJO0FBQ2YsUUFBVyxPQUFPO0FBQ2xCLFdBQVcsSUFBSSxPQUFPLFVBQVU7O1NBRWhDLE9BQVE7O0lBQ0osT0FBTyxZQUFXLFNBQVM7SUFDM0IsTUFBTTtJQUNOLE1BQU07V0FDTixNQUFNLFFBQVEsU0FBUzs7QUFFM0I7O1NBRUEsT0FBUSxHQUFFOztJQUNOO0lBQ0EsTUFBTSxjQUFjLEVBQUU7SUFDdEIsTUFBTSxPQUFPO1dBQ2IsTUFBTSxRQUFRLFNBQVM7OztTQUUzQixRQUFTOztXQUFPLE9BQU8sT0FBTyxRQUFRLE9BQU8sS0FBSyxNQUFNLE1BQU07O0FBRTlELFNBQVMsTUFBTSxFQUFFOztTQUNqQjs7V0FBVyxHQUFHLGFBQWEsaUJBQVE7O2VBQU0sSUFBSSxFQUFFLFNBQVMsRUFBRSxPQUFNO09BQVk7OztTQUU1RSxTQUFVLE1BQUs7Ozs7SUFDWCxPQUFPLElBQUksRUFBRSxJQUFJO0lBQ2pCLElBQUksS0FBSztJQUNULElBQUk7V0FDSixJQUFJLEVBQUUsSUFBSSxNQUFNLE1BQU0sS0FBSyxJQUFJLE1BQU0sY0FBYyxjQUFLOztRQUFRLEdBQUcsZUFBZTtlQUFPOzs7O1NBRTdGLEtBQU8sTUFBSzs7V0FBUSxLQUFLLE9BQU8sTUFBTSxPQUFPOzs7U0FDN0MsTUFBTyxNQUFLOzs7O1NBQTZDLElBQUssT0FBSTs7UUFBOUMsS0FBSyxPQUFPLE1BQU0sT0FBTzs7OztTQUM3QyxNQUFPOztZQUFjLEtBQUssRUFBRSxLQUFLOzs7Ozs7UUFNekIsSUFBSSxJQUFJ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
