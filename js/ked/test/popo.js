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
        }),['  bg','    text'])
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9wb3BvLmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUFJLFNBQUE7T0FBRyxTQUFBO09BQUcsU0FBQTs7T0FDQSxVQUFBO0lBQVc7SUFBTTtJQUFNO0lBQUs7O09BQ2pCLFdBQWQ7O09BQ2MsV0FBVDtPQUFjLGFBQWQ7T0FBcUIsZUFBckI7O09BQ1MsWUFBUjs7T0FDUSxjQUFkOztBQUVQLFNBQVcsSUFBSTtBQUNmLFFBQVcsT0FBTztBQUNsQixXQUFXLElBQUksT0FBTyxVQUFVOztTQUVoQyxPQUFROztJQUNKLE9BQU8sWUFBVyxTQUFTO0lBQzNCLE1BQU07SUFDTixNQUFNO1dBQ04sTUFBTSxRQUFRLFNBQVM7O0FBRTNCOztTQUVBLE9BQVEsR0FBRTs7SUFDTjtJQUNBLE1BQU0sY0FBYyxFQUFFO0lBQ3RCLE1BQU0sT0FBTztXQUNiLE1BQU0sUUFBUSxTQUFTOzs7U0FFM0IsUUFBUzs7V0FBTyxPQUFPLE9BQU8sUUFBUSxPQUFPLEtBQUssTUFBTSxNQUFNOztBQUU5RCxTQUFTLE1BQU0sRUFBRTs7U0FDakI7O1dBQVcsR0FBRyxhQUFhLGlCQUFROztlQUFNLElBQUksRUFBRSxTQUFTLEVBQUUsT0FBTTtPQUFZOzs7U0FFNUUsU0FBVSxNQUFLOzs7O0lBQ1gsT0FBTyxJQUFJLEVBQUUsSUFBSTtJQUNqQixJQUFJLEtBQUs7SUFDVCxJQUFJO1dBQ0osSUFBSSxFQUFFLElBQUksTUFBTSxNQUFNLEtBQUssSUFBSSxNQUFNLGNBQWMsY0FBSzs7UUFBUSxHQUFHLGVBQWU7ZUFBTzs7OztTQUU3RixLQUFPLE1BQUs7O1dBQVEsS0FBSyxPQUFPLE1BQU0sT0FBTzs7O1NBQzdDLE1BQU8sTUFBSzs7OztTQUE2QyxJQUFLLE9BQUk7O1FBQTlDLEtBQUssT0FBTyxNQUFNLE9BQU87Ozs7U0FDN0MsTUFBTzs7WUFBYyxLQUFLLEVBQUUsS0FBSzs7Ozs7O1FBTXpCLElBQUksSUFBSTtRQUVSLEtBQU8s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
