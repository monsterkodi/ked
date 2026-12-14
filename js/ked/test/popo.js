var toExport = {}
var a, b, back, bg, bgAt, boxes, braille, cells, charAt, cols, csz, cx, cy, deleted, dims, ed, focused, idsOf, loaded, mark, node, onSheetFocus, put, rects, resized, rows, sent, sheet, sheetree, shown, st, sx, sy, text, typed, vt, w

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
    await section("the sheet editor hides its cursor while a node has focus", async function ()
    {
        node = sheet([{text:'md',lines:['x'],x:1,y:1,w:5,h:2}])
        ked.editor.grabFocus()
        ked.draw()
        compare(Object.keys(ked.editor.cursorIds).length,1)
        node.editor.grabFocus()
        ked.draw()
        compare(Object.keys(ked.editor.cursorIds).length,0)
        ked.editor.grabFocus()
        ked.draw()
        compare(Object.keys(ked.editor.cursorIds).length,1)
    })
    await section("a loaded sheet selects its first node", async function ()
    {
        sheet([])
        ked.editor.setRectree({children:[{bg:'#333',x:2,y:1,w:10,h:4,children:[{label:'hi',x:1,y:1}]}]})
        ked.editor.state.loadLines([''])
        ked.editor.state.setMainCursor(0,0)
        post.emit('file.loaded','x.sheet')
        compare(sheetree.current().bg,'#333')
        compare(ked.editor.cells.cellRect,{x:2,y:1,w:10,h:4})
        compare(ked.editor.state.mainCursor(),[2,1])
        compare(sheetree.hasFocus(),false)
    })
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
    await section("spinner nodes", async function ()
    {
        sx = function (node, dx)
        {
            return ked.editor.cells.x + node.rect.abs.x + dx
        }
        sy = function (node)
        {
            return ked.editor.cells.y + node.rect.abs.y
        }
        charAt = function (node, dx)
        {
            return ked.screen.get_char(sx(node,dx),sy(node))
        }
        bgAt = function (node, dx)
        {
            return ked.screen.get_bg(sx(node,dx),sy(node))
        }
        braille = function (c)
        {
            return (c != null) && (0x2800 < c.codePointAt(0) && c.codePointAt(0) < 0x2900)
        }
        shown = function (node)
        {
            return (function() { var r = []; for (var i = 0; i < node.rect.abs.w; i++){ r.push(i); } return r; }).apply(this).filter(function (dx)
            {
                return braille(charAt(node,dx))
            }).length
        }
        node = sheet([{spinner:'raider',fg:'#f00',bg:'#123',x:2,y:1,w:10,h:5}])
        ked.draw()
        compare(node.rect.abs,{x:2,y:1,w:10,h:1})
        compare(shown(node) > 0,true)
        compare(bgAt(node,9),[0x11,0x22,0x33])
        compare(nodeinfo.typeOfNode(node),'spinner')
        node = sheet([{spinner:'kitt',scale:3,x:2,y:1,w:12,h:9}])
        compare(node.rect.abs,{x:2,y:1,w:12,h:3})
        node = sheet([{spinner:'nothing',fg:'#0f0',x:0,y:0,w:6}])
        ked.draw()
        compare(shown(node) > 0,true)
        sheet([])
    })
    await section("fit mode", async function ()
    {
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9wb3BvLmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUFJLFNBQUE7T0FBRyxTQUFBO09BQUcsU0FBQTs7T0FDQSxVQUFBO0lBQVc7SUFBTTtJQUFNO0lBQUs7O09BQ2pCLFdBQWQ7O09BQ2MsV0FBVDtPQUFjLGFBQWQ7T0FBcUIsZUFBckI7O09BQ1MsWUFBUjs7T0FDUSxjQUFkOztBQUVQLFdBQVcsSUFBSSxPQUFPLFVBQVU7O0FBRWhDLGtCQUFROztJQUNKLElBQUksT0FBTyxZQUFXLFNBQVM7SUFDL0IsSUFBSSxPQUFPLE1BQU07SUFDakIsSUFBSSxPQUFPLE1BQU07V0FDakIsSUFBSSxPQUFPLE1BQU0sUUFBUSxTQUFTOztBQUV0Qzs7QUFFQSxrQkFBUSxHQUFFOztJQUNOO0lBQ0EsSUFBSSxPQUFPLE1BQU0sY0FBYyxFQUFFO0lBQ2pDLElBQUksT0FBTyxNQUFNLE9BQU87V0FDeEIsSUFBSSxPQUFPLE1BQU0sUUFBUSxTQUFTOzs7QUFFdEMsbUJBQVM7O1dBQU8sT0FBTyxPQUFPLFFBQVEsS0FBSyxLQUFLLE9BQU8sTUFBTTs7QUFFN0QsU0FBUyxNQUFNLEVBQUU7O0FBQ2pCOztXQUFXLEdBQUcsYUFBYSxpQkFBUTs7ZUFBTSxJQUFJLEVBQUUsU0FBUyxFQUFFLE9BQU07T0FBWTs7O0FBRTVFLG9CQUFVLE1BQUs7Ozs7SUFDWCxPQUFPLElBQUksRUFBRSxJQUFJO0lBQ2pCLElBQUksS0FBSztJQUNULElBQUk7V0FDSixJQUFJLEVBQUUsSUFBSSxNQUFNLE1BQU0sS0FBSyxJQUFJLE1BQU0sY0FBYyxjQUFLOztRQUFRLEdBQUcsZUFBZTtlQUFPOzs7O0FBRTdGLGdCQUFPLE1BQUs7O1dBQVEsS0FBSyxPQUFPLE1BQU0sT0FBTzs7O0FBQzdDLGlCQUFPLE1BQUs7Ozs7U0FBNkMsSUFBSyxPQUFJOztRQUE5QyxLQUFLLE9BQU8sTUFBTSxPQUFPOzs7O0FBQzdDLGlCQUFPOztZQUFjLEtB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
