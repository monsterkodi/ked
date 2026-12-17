var toExport = {}
var a, b, bg, bgAt, boxes, braille, cells, charAt, cols, csz, cx, cy, deleted, ed, focused, idsOf, mark, node, nodes, now, onSheetFocus, row, rows, sent, sheenode, sheetree, shown, st, sx, sy, text, vt, w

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

function sheet (nodes)
{
    ked.editor.setRectree({children:nodes})
    ked.editor.state.attachEditors()
    ked.editor.state.redrawSheet()
    return ked.editor.state.rectree.children[0]
}
sheet([])

function typed (x, y)
{
    sheet([])
    ked.editor.state.setMainCursor(x,y)
    ked.editor.state.insert('a')
    return ked.editor.state.rectree.children[0]
}

function loaded (opt)
{
    return sheet([Object.assign({text:'md',lines:['x']},opt)])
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
    await section("spinner animation field", async function ()
    {
        sheenode = ked.funcol.sheeditor.sheenode
        row = function (node)
        {
            return (function() { var r = []; for (var i = 0; i < node.rect.abs.w; i++){ r.push(i); } return r; }).apply(this).map(function (dx)
            {
                return ked.screen.get_char(ked.editor.cells.x + node.rect.abs.x + dx,ked.editor.cells.y + node.rect.abs.y)
            }).join('')
        }
        now = Date.now
        Date.now = function ()
        {
            return 1000
        }
        sheet([{spinner:'comet',x:0,y:0,w:10},{spinner:'wave',x:0,y:2,w:10}])
        ked.draw()
        nodes = ked.editor.state.rectree.children
        compare(row(nodes[0]) === row(nodes[1]),false)
        sheenode.onNode(nodes[0])
        sheenode.onArgAction(0,'change','wave')
        ked.draw()
        nodes = ked.editor.state.rectree.children
        compare(nodes[0].spinner,'wave')
        compare(row(nodes[0]),row(nodes[1]))
        Date.now = now
        sheet([])
    })
    await section("spinner fps", async function ()
    {
        row = function (node)
        {
            return (function() { var r = []; for (var i = 0; i < node.rect.abs.w; i++){ r.push(i); } return r; }).apply(this).map(function (dx)
            {
                return ked.screen.get_char(ked.editor.cells.x + node.rect.abs.x + dx,ked.editor.cells.y + node.rect.abs.y)
            }).join('')
        }
        now = Date.now
        Date.now = function ()
        {
            return 1000
        }
        sheet([{spinner:'raider',fps:2,x:0,y:0,w:10},{spinner:'raider',fps:10,x:0,y:2,w:10},{spinner:'raider',fps:30,x:0,y:4,w:10},{spinner:'raider',x:0,y:6,w:10}])
        ked.draw()
        nodes = ked.editor.state.rectree.children
        compare(row(nodes[0]) === row(nodes[1]),false)
        compare(row(nodes[1]) === row(nodes[2]),false)
        compare(row(nodes[1]),row(nodes[3]))
        Date.now = now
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9wb3BvLmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUFJLFNBQUE7T0FBRyxTQUFBO09BQUcsU0FBQTs7T0FDQSxVQUFBO0lBQVc7SUFBTTtJQUFNO0lBQUs7O09BQ2pCLFdBQWQ7O09BQ2MsV0FBVDtPQUFjLGFBQWQ7T0FBcUIsZUFBckI7O09BQ1MsWUFBUjs7T0FDUSxjQUFkOztBQUVQLFdBQVcsSUFBSSxPQUFPLFVBQVU7O1NBRWhDLE9BQVE7O0lBQ0osSUFBSSxPQUFPLFlBQVcsU0FBUztJQUMvQixJQUFJLE9BQU8sTUFBTTtJQUNqQixJQUFJLE9BQU8sTUFBTTtXQUNqQixJQUFJLE9BQU8sTUFBTSxRQUFRLFNBQVM7O0FBRXRDOztTQUVBLE9BQVEsR0FBRTs7SUFDTjtJQUNBLElBQUksT0FBTyxNQUFNLGNBQWMsRUFBRTtJQUNqQyxJQUFJLE9BQU8sTUFBTSxPQUFPO1dBQ3hCLElBQUksT0FBTyxNQUFNLFFBQVEsU0FBUzs7O1NBRXRDLFFBQVM7O1dBQU8sT0FBTyxPQUFPLFFBQVEsS0FBSyxLQUFLLE9BQU8sTUFBTTs7QUFFN0QsU0FBUyxNQUFNLEVBQUU7O1NBQ2pCOztXQUFXLEdBQUcsYUFBYSxpQkFBUTs7ZUFBTSxJQUFJLEVBQUUsU0FBUyxFQUFFLE9BQU07T0FBWTs7O1NBRTVFLFNBQVUsTUFBSzs7OztJQUNYLE9BQU8sSUFBSSxFQUFFLElBQUk7SUFDakIsSUFBSSxLQUFLO0lBQ1QsSUFBSTtXQUNKLElBQUksRUFBRSxJQUFJLE1BQU0sTUFBTSxLQUFLLElBQUksTUFBTSxjQUFjLGNBQUs7O1FBQVEsR0FBRyxlQUFlO2VBQU87Ozs7U0FFN0YsS0FBTyxNQUFLOztXQUFRLEtBQUssT0FBTyxNQUFNLE9BQU87OztTQUM3QyxNQUFPLE1BQUs7Ozs7U0FBNkMsSUFBSyxPQUFJOztRQUE5QyxLQUFLLE9BQU8sTUFBTSxPQUFPOzs7O1NBQzdDLE1BQU87O1lBQWMsS0FBSyxFQUFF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
