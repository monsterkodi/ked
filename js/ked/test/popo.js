var toExport = {}
var back, bg, collect, cols, cx, cy, dims, loaded, node, pnodes, popoActive, pstate, put, rects, refs, resized, rows, sheet, sheetree, st, text, typed, vt, _109_16_, _53_19_, _59_35_

import v8 from "v8"
import vm from "vm"

import kxk from "../../kxk.js"
let sleep = kxk.sleep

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
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9wb3BvLmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUFJLFNBQUE7T0FBRyxTQUFBOztPQUNHLFVBQUE7SUFBVzs7T0FDQSxXQUFkOztPQUNjLFdBQVQ7T0FBYyxhQUFkOztPQUNTLFlBQVI7O09BQ1EsY0FBZDs7QUFFUCxXQUFXLElBQUksT0FBTyxVQUFVOztBQUVoQyxrQkFBUTs7SUFDSixJQUFJLE9BQU8sWUFBVyxTQUFTO0lBQy9CLElBQUksT0FBTyxNQUFNO0lBQ2pCLElBQUksT0FBTyxNQUFNO1dBQ2pCLElBQUksT0FBTyxNQUFNLFFBQVEsU0FBUzs7QUFFdEM7O0FBRUEsa0JBQVEsR0FBRTs7SUFDTjtJQUNBLElBQUksT0FBTyxNQUFNLGNBQWMsRUFBRTtJQUNqQyxJQUFJLE9BQU8sTUFBTSxPQUFPO1dBQ3hCLElBQUksT0FBTyxNQUFNLFFBQVEsU0FBUzs7O0FBRXRDLG1CQUFTOztXQUFPLE9BQU8sT0FBTyxRQUFRLEtBQUssS0FBSyxPQUFPLE1BQU07O0FBRTdELFNBQVMsTUFBTSxFQUFFOztBQUNqQjs7V0FBVyxHQUFHLGFBQWEsaUJBQVE7O2VBQU0sSUFBSSxFQUFFLFNBQVMsRUFBRSxPQUFNO09BQVk7OztBQUU1RSxvQkFBVSxNQUFLOzs7O0lBQ1gsT0FBTyxJQUFJLEVBQUUsSUFBSTtJQUNqQixJQUFJLEtBQUs7SUFDVCxJQUFJO1dBQ0osSUFBSSxFQUFFLElBQUksTUFBTSxNQUFNLEtBQUssSUFBSSxNQUFNLGNBQWMsY0FBSzs7UUFBUSxHQUFHLGVBQWU7ZUFBTzs7OztBQUU3RixnQkFBTyxNQUFLOztXQUFRLEtBQUssT0FBTyxNQUFNLE9BQU87OztBQUM3QyxpQkFBTyxNQUFLOzs7O1NBQTZDLElBQUssT0FBSTs7UUFBOUMsS0FBSyxPQUFPLE1BQU0sT0FBTzs7OztBQUM3QyxpQkFBTzs7WUFBYyxLQUFLLEVBQUUsS0FBSzs7Ozs7O1FBTXpCLElBQUksSUFBSTtRQUVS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
//# sourceURL=../../../kode/ked/test/popo.kode
