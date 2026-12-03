var toExport = {}
var _k_ = {dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }}

var back, bg, collect, cols, cx, cy, dims, file, loaded, m, node, pnodes, popoActive, pstate, put, rects, refs, resized, rows, sheet, sheetree, size, st, text, typed, vt, _109_16_, _53_19_, _59_35_

import fs from "fs"
import v8 from "v8"
import vm from "vm"

import kxk from "../../kxk.js"
let sleep = kxk.sleep
let slash = kxk.slash
let util = kxk.util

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
        await section("clicks in wrapped nodes", async function ()
        {
            node = loaded({x:1,y:1,w:10,h:4,lines:['aaaa bbbbbbbb']})
            st = node.editor.state
            st.toggleWrapAll()
            ked.draw()
            cx = node.editor.cells.x
            cy = node.editor.cells.y
            compare(node.editor.cells.cols,10)
            ked.editor.onChildMouse({type:'press',cell:[cx + 7,cy],button:'left',count:1})
            compare(st.mainCursor(),[5,0])
            compare(node.editor.cursorCell(st.s.main),[7,0])
            ked.editor.onChildMouse({type:'press',cell:[cx + 2,cy + 1],button:'left',count:3})
            compare(st.s.selections,[[5,0,13,0]])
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
    await section("modes", async function ()
    {
        await section("closing a sheet does not leak modes", async function ()
        {
            popoActive = function ()
            {
                return Object.keys(mode.active).filter(function (name)
                {
                    return name.startsWith('node_')
                })
            }
            v8.setFlagsFromString('--expose-gc')
            collect = vm.runInNewContext('gc')
            await ked.load('sheet/lang.sheet')
            ked.draw()
            pnodes = ked.editor.state.popoEditors()
            compare(pnodes.length > 0,true)
            pstate = pnodes[0].editor.state
            mode.start(pstate,'salter')
            compare(mode.isActive(pstate,'salter'),true)
            compare(popoActive().includes(pstate.name),true)
            refs = [new WeakRef(pstate),new WeakRef(mode.get(pstate,'salter'))]
            pnodes = pstate = null
            ked.newFile()
            compare(popoActive(),[])
            await sleep(10)
            collect()
            await sleep(10)
            compare(refs.map(function (r)
            {
                var _191_33_

                return (r.deref() != null)
            }),[false,false])
        })
    })
    ked.newFile()
}
toExport["popo"]._section_ = true
toExport["popo slow"] = async function ()
{
    await section("moving the main cursor in a large sheet", async function ()
    {
        size = ked.t.size
        ked.t.size = [200,60]
        file = util.testPath('files/sheet/rects.sheet')
        fs.copyFileSync(slash.path(_k_.dir(),'../../../kode/ked/test/sheets/rects.sheet'),file)
        await ked.loadFile(file)
        ked.editor.grabFocus()
        ked.editor.state.setMainCursor(0,0)
        ked.draw()
        compare(ked.editor.state.popoEditors().length,3)
        var list1 = ['down','down','down','right','right','right','right']
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            m = list1[_b_]
            ked.key(m)
            ked.draw()
        }
        compare(ked.editor.state.mainCursor(),[4,3])
        ked.t.size = size
        ked.newFile()
        ked.draw()
    })
}
toExport["popo slow"]._section_ = true
toExport["popo slow"]._slow_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9wb3BvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQUksU0FBQTtPQUFHLFNBQUE7T0FBRyxTQUFBOztPQUNBLFVBQUE7SUFBVztJQUFNO0lBQU07O09BQ1osV0FBZDs7T0FDYyxXQUFUO09BQWMsYUFBZDs7T0FDUyxZQUFSOztPQUNRLGNBQWQ7O0FBRVAsV0FBVyxJQUFJLE9BQU8sVUFBVTs7QUFFaEMsa0JBQVE7O0lBQ0osSUFBSSxPQUFPLFlBQVcsU0FBUztJQUMvQixJQUFJLE9BQU8sTUFBTTtJQUNqQixJQUFJLE9BQU8sTUFBTTtXQUNqQixJQUFJLE9BQU8sTUFBTSxRQUFRLFNBQVM7O0FBRXRDOztBQUVBLGtCQUFRLEdBQUU7O0lBQ047SUFDQSxJQUFJLE9BQU8sTUFBTSxjQUFjLEVBQUU7SUFDakMsSUFBSSxPQUFPLE1BQU0sT0FBTztXQUN4QixJQUFJLE9BQU8sTUFBTSxRQUFRLFNBQVM7OztBQUV0QyxtQkFBUzs7V0FBTyxPQUFPLE9BQU8sUUFBUSxLQUFLLEtBQUssT0FBTyxNQUFNOztBQUU3RCxTQUFTLE1BQU0sRUFBRTs7QUFDakI7O1dBQVcsR0FBRyxhQUFhLGlCQUFROztlQUFNLElBQUksRUFBRSxTQUFTLEVBQUUsT0FBTTtPQUFZOzs7QUFFNUUsb0JBQVUsTUFBSzs7OztJQUNYLE9BQU8sSUFBSSxFQUFFLElBQUk7SUFDakIsSUFBSSxLQUFLO0lBQ1QsSUFBSTtXQUNKLElBQUksRUFBRSxJQUFJLE1BQU0sTUFBTSxLQUFLLElBQUksTUFBTSxjQUFjLGNBQUs7O1FBQVEsR0FBRyxlQUFlO2VBQU87Ozs7QUFFN0YsZ0JBQU8sTUFBSzs7V0FBUSxLQUFLLE9BQU8sTUFBTSxPQUFPOzs7QUFDN0MsaUJBQU8sTUFBSzs7OztTQUE2QyxJQUFLLE9BQUk7O1FBQTlDLEtBQUssT0FBTyxNQUFNLE9BQU87Ozs7QUFDN0MsaUJBQU87O1lBQWMsS0FBSyxFQUFFLEtBQUs7Ozs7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
//# sourceURL=../../../kode/ked/test/popo.kode
