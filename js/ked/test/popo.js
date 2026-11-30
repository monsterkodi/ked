var toExport = {}
var _k_ = {empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var absol, absrect, autonode, back, bad, clls, container, dims, draws, fit, framed, fst, i, imgs, ked, loaded, lost, mkst, nap, node, nodes, ops, page, put, redrawing, res, rgns, sheet, sheeted, shown, size, spy, st, tab, text, tiles, tree, typed, unframed, zwh, _329_58_, _330_58_, _354_54_, _359_54_, _372_54_, _408_22_, _435_68_, _451_38_, _537_20_

import sds from "../../kxk/sds.js"

import belt from "../edit/tool/belt.js"
import layout from "../edit/tool/layout.js"

import cells from "../view/screen/cells.js"

import editor from "../edit/editor.js"

import harness from "../util/harness.js"

import fileeditor from "../view/editor/fileeditor.js"

import sheetree from "../view/colmns/sheetree.js"

import kxk from "../../kxk.js"
let post = kxk.post

ked = await harness.ked()

typed = function (x, y)
{
    ked.editor.setRectree({children:[]})
    ked.editor.state.setMainCursor(x,y)
    ked.editor.state.insert('a')
    return ked.editor.state.rectree.children[0]
}

zwh = function (clls)
{
    var c

    c = new cells(null)
    c.cols = clls.cols
    c.rows = clls.rows
    return c
}

mkst = function (clls, tree)
{
    return {cells:zwh(clls),rectree:tree}
}

absol = function (clls, tree)
{
    return layout.absolutize(mkst(clls,tree))
}

absrect = function (clls, tree)
{
    return absol(clls,tree).rect
}

rgns = function (clls, tree, path)
{
    return sds.get(layout.regionize(mkst(clls,tree)),path)
}

nap = function (clls, tree, pos)
{
    return layout.nodeAtPos(mkst(clls,tree),pos)
}

fst = function (clls, tree)
{
    var s

    s = mkst(clls,tree)
    layout.absolutize(s)
    return s
}
sheeted = null

sheet = function (nodes)
{
    var h

    harness.session()
    h = new harness({cols:40,rows:12})
    sheeted = new editor(h.screen,'popo_fit',[])
    sheeted.layout(0,0,40,12)
    sheeted.setRectree({children:nodes})
    sheeted.state.attachEditors()
    sheeted.state.redrawSheet()
    return sheeted.state.rectree.children[0]
}

autonode = function (x, y)
{
    sheet([])
    sheeted.state.setMainCursor(x,y)
    sheeted.state.insert('a')
    return sheeted.state.rectree.children[0]
}

loaded = function (opt)
{
    return sheet([Object.assign({text:'md',lines:['x']},opt)])
}
ops = []
draws = []
imgs = []

redrawing = function ()
{
    return sheeted.draw()
}
shown = {}
lost = 0

spy = function (t, name, op)
{
    var keep

    keep = t[name].bind(t)
    return t[name] = function (...args)
    {
        var id, pid

        ;[id,pid] = args
        imgs.push(op)
        switch (op)
        {
            case 'place':
                shown[`${id}:${pid}`] = true
                break
            case 'hide':
                delete shown[`${id}:${pid}`]
                break
            case 'delete':
                if (Object.keys(shown).some(function (k)
                    {
                        return k.startsWith(`${id}:`)
                    }))
                {
                    lost++
                }
                break
        }

        return keep(...args)
    }
}

framed = function ()
{
    var cells, h, keep, tree

    harness.session()
    h = new harness({cols:40,rows:12})
    sheeted = new fileeditor(h.screen,'popo_frame',[])
    sheeted.layout(0,0,40,12)
    tree = new sheetree(sheeted,'popo_sheetree',[])
    tree.layout(0,0,20,10)
    tree.show()
    sheeted.setRectree({children:[]})
    sheeted.state.attachEditors()
    sheeted.state.redrawSheet()
    post.on('redraw',redrawing)
    sheeted.on('draw',function ()
    {
        var _77_60_

        return draws.push((sheeted.state.cellRectId != null))
    })
    cells = sheeted.state.cells
    keep = {draw:cells.draw_cell_rect.bind(cells),hide:cells.hide_cell_rect.bind(cells)}
    cells.draw_cell_rect = function (rect, color)
    {
        ops.push('draw')
        return keep.draw(rect,color)
    }
    cells.hide_cell_rect = function (ids)
    {
        if (!_k_.empty(ids))
        {
            ops.push('hide')
        }
        return keep.hide(ids)
    }
    sheeted.state.setMainCursor(3,2)
    sheeted.state.insert('a')
    sheeted.draw()
    spy(h.t,'sendImg','send')
    spy(h.t,'placeOverlay','place')
    spy(h.t,'hideOverlay','hide')
    spy(h.t,'deleteImage','delete')
    ops = []
    draws = []
    imgs = []
    return sheeted.state.rectree.children[0]
}

unframed = function ()
{
    return post.removeListener('redraw',redrawing)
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
    await section("layout", async function ()
    {
        await section("absolutize", async function ()
        {
            await section("percentages", async function ()
            {
                compare(absrect({cols:100,rows:50},{x:'20%',y:'10%',r:'20%',b:'10%'}),{abs:{x:20,y:5,w:60,h:40},rel:{x:20,y:5,w:60,h:40}})
                compare(absrect({cols:10,rows:5},{x:'20%',y:'20%',r:'20%',b:'20%'}),{abs:{x:2,y:1,w:6,h:3},rel:{x:2,y:1,w:6,h:3}})
                compare(absrect({cols:10,rows:5},{x:'20%',y:'20%',w:'60%',h:'60%'}),{abs:{x:2,y:1,w:6,h:3},rel:{x:2,y:1,w:6,h:3}})
                tree = {x:10,y:10,w:'100%',h:'100%',children:[{x:'50%',y:'50%',w:'50%',h:'25%'}]}
                compare(absrect({cols:100,rows:100},tree),{abs:{x:10,y:10,w:90,h:90},rel:{x:10,y:10,w:90,h:90}})
                compare(sds.get(tree,'children.0.rect'),{abs:{x:55,y:55,w:45,h:22},rel:{x:45,y:45,w:45,h:22}})
            })
            await section("edges", async function ()
            {
                tiles = function (size)
                {
                    var cols, gaps, i, r, rows, xs, ys, _126_70_, _128_70_

                    cols = [0,20,40,60,80].map(function (p)
                    {
                        return {x:`${p}%`,y:0,w:'20%',h:1}
                    })
                    rows = [{x:0,y:'0%',w:1,h:'33%'},{x:0,y:'33%',w:1,h:'33%'},{x:0,y:'66%',w:1,b:'0%'}]
                    tree = absol({cols:size,rows:size},{x:0,y:0,w:'100%',h:'100%',children:cols.concat(rows)})
                    xs = tree.children.slice(0, 5).map(function (c)
                    {
                        return c.rect.abs
                    })
                    ys = tree.children.slice(5, 8).map(function (c)
                    {
                        return c.rect.abs
                    })
                    gaps = []
                    var list = _k_.list(xs)
                    for (i = 0; i < list.length; i++)
                    {
                        r = list[i]
                        if (r.x + r.w !== (((_126_70_=(xs[i + 1] != null ? xs[i + 1].x : undefined)) != null ? _126_70_ : size)))
                        {
                            gaps.push(`x${i}`)
                        }
                    }
                    var list1 = _k_.list(ys)
                    for (i = 0; i < list1.length; i++)
                    {
                        r = list1[i]
                        if (r.y + r.h !== (((_128_70_=(ys[i + 1] != null ? ys[i + 1].y : undefined)) != null ? _128_70_ : size)))
                        {
                            gaps.push(`y${i}`)
                        }
                    }
                    return gaps
                }
                bad = []
                for (size = 5; size <= 120; size++)
                {
                    if (!_k_.empty(tiles(size)))
                    {
                        bad.push(`${size}:${tiles(size)}`)
                    }
                }
                compare(bad,[])
                compare(absrect({cols:15,rows:10},{x:'20%',y:'10%',w:'20%',h:'30%'}),{abs:{x:3,y:1,w:3,h:3},rel:{x:3,y:1,w:3,h:3}})
                compare(absrect({cols:12,rows:10},{x:'25%',y:0,w:'50%',h:1}),{abs:{x:3,y:0,w:6,h:1},rel:{x:3,y:0,w:6,h:1}})
            })
            await section("cells", async function ()
            {
                compare(absrect({cols:100,rows:50},{x:3,y:4,w:20,h:10}),{abs:{x:3,y:4,w:20,h:10},rel:{x:3,y:4,w:20,h:10}})
                compare(absrect({cols:100,rows:50},{x:3,y:4,r:7,b:6}),{abs:{x:3,y:4,w:90,h:40},rel:{x:3,y:4,w:90,h:40}})
                compare(absrect({cols:100,rows:50},{x:'3',y:'4',w:'20',h:'10'}),{abs:{x:3,y:4,w:20,h:10},rel:{x:3,y:4,w:20,h:10}})
                compare(absrect({cols:100,rows:50},{x:3,y:'10%',w:20,h:'20%'}),{abs:{x:3,y:5,w:20,h:10},rel:{x:3,y:5,w:20,h:10}})
            })
            await section("nesting", async function ()
            {
                tree = absol({cols:20,rows:20},{x:1,y:1,w:10,h:10,children:[{x:1,y:1,w:'50%',h:'50%'},{x:0,y:'60%',w:4,h:2}]})
                compare(tree.rect,{abs:{x:1,y:1,w:10,h:10},rel:{x:1,y:1,w:10,h:10}})
                compare(sds.get(tree,'children.0.rect'),{abs:{x:2,y:2,w:5,h:5},rel:{x:1,y:1,w:5,h:5}})
                compare(sds.get(tree,'children.1.rect'),{abs:{x:1,y:7,w:4,h:2},rel:{x:0,y:6,w:4,h:2}})
                tree = absol({cols:100,rows:100},{x:0,y:0,w:'50%',h:'50%',children:[{x:'50%',y:'50%',w:'50%',h:'50%',children:[{x:0,y:0,w:'50%',h:'50%'}]}]})
                compare(tree.rect,{abs:{x:0,y:0,w:50,h:50},rel:{x:0,y:0,w:50,h:50}})
                compare(sds.get(tree,'children.0.rect'),{abs:{x:25,y:25,w:25,h:25},rel:{x:25,y:25,w:25,h:25}})
                compare(sds.get(tree,'children.0.children.0.rect'),{abs:{x:25,y:25,w:12,h:12},rel:{x:0,y:0,w:12,h:12}})
                tree = absol({cols:10,rows:10},{x:8,y:0,w:'100%',h:10,children:[{x:'50%',y:0,w:'50%',h:2}]})
                compare(tree.rect,{abs:{x:8,y:0,w:2,h:10},rel:{x:8,y:0,w:2,h:10}})
                compare(sds.get(tree,'children.0.rect'),{abs:{x:9,y:0,w:1,h:2},rel:{x:1,y:0,w:1,h:2}})
                tree = absol({cols:20,rows:20},{x:1,y:1,w:18,h:8,children:[{x:0,y:0,w:'50%',h:3,children:[{x:1,y:1,w:'50%',h:2}]},{x:'50%',y:0,w:'50%',h:3}]})
                compare(tree.rect,{abs:{x:1,y:1,w:18,h:8},rel:{x:1,y:1,w:18,h:8}})
                compare(sds.get(tree,'children.0.rect'),{abs:{x:1,y:1,w:9,h:3},rel:{x:0,y:0,w:9,h:3}})
                compare(sds.get(tree,'children.0.children.0.rect'),{abs:{x:2,y:2,w:4,h:2},rel:{x:1,y:1,w:4,h:2}})
                compare(sds.get(tree,'children.1.rect'),{abs:{x:10,y:1,w:9,h:3},rel:{x:9,y:0,w:9,h:3}})
            })
            await section("no space", async function ()
            {
                tree = absol({cols:10,rows:5},{x:0,y:0,w:10,h:5,children:[{x:20,y:20,w:5,h:5}]})
                compare(tree.rect,{abs:{x:0,y:0,w:10,h:5},rel:{x:0,y:0,w:10,h:5}})
                compare(sds.get(tree,'children.0.rect'),{abs:{x:10,y:5,w:0,h:0},rel:{x:10,y:5,w:0,h:0}})
                tree = absol({cols:10,rows:5},{x:0,y:0,w:10,h:5,children:[{x:8,y:3,w:5,h:5}]})
                compare(sds.get(tree,'children.0.rect'),{abs:{x:8,y:3,w:2,h:2},rel:{x:8,y:3,w:2,h:2}})
                tree = absol({cols:10,rows:5},{x:0,y:0,w:0,h:0,children:[{x:1,y:1,w:3,h:3}]})
                compare(tree.rect,{abs:{x:0,y:0,w:0,h:0},rel:{x:0,y:0,w:0,h:0}})
                compare(sds.get(tree,'children.0.rect'),{abs:{x:0,y:0,w:0,h:0},rel:{x:0,y:0,w:0,h:0}})
                tree = absol({cols:10,rows:10},{x:2,y:2,w:6,h:4,children:[{x:-2,y:-1,w:'100%',h:'100%'}]})
                compare(tree.rect,{abs:{x:2,y:2,w:6,h:4},rel:{x:2,y:2,w:6,h:4}})
                compare(sds.get(tree,'children.0.rect'),{abs:{x:2,y:2,w:6,h:4},rel:{x:0,y:0,w:6,h:4}})
                tree = absol({cols:10,rows:5},{x:0,y:0,w:5,h:5,children:[]})
                compare(tree.rect,{abs:{x:0,y:0,w:5,h:5},rel:{x:0,y:0,w:5,h:5}})
                compare(tree.children,[])
            })
            await section("permutations", async function ()
            {
                tree = absol({cols:100,rows:50},{x:'10%',y:'10%',r:'10%',b:10,children:[{x:4,y:2,w:'50%',b:'20%',children:[{x:'25%',y:3,r:6,h:'25%',children:[{x:2,y:'50%',w:12,h:2,children:[{x:0,y:0,r:'100%',b:'100%'}]}]}]}]})
                compare(tree.rect,{abs:{x:10,y:5,w:80,h:35},rel:{x:10,y:5,w:80,h:35}})
                compare(sds.get(tree,'children.0.rect.abs'),{x:14,y:7,w:40,h:26})
                compare(sds.get(tree,'children.0.children.0.rect.abs'),{x:24,y:10,w:24,h:6})
                compare(sds.get(tree,'children.0.children.0.children.0.rect.abs'),{x:26,y:13,w:12,h:2})
                compare(sds.get(tree,'children.0.children.0.children.0.children.0.rect.abs'),{x:26,y:13,w:0,h:0})
            })
        })
        await section("nodeAtPos", async function ()
        {
            await section("containment", async function ()
            {
                tree = {bg:'#000',children:[{text:'hello',x:2,y:1,w:5,h:2}]}
                res = nap({cols:10,rows:5},tree,[3,2])
                compare(res.text,'hello')
                compare(res.x,2)
                compare(res.y,1)
                compare(res.w,5)
                compare(res.h,2)
                res = nap({cols:10,rows:5},tree,[7,2])
                compare(res.bg,'#000')
                res = nap({cols:10,rows:5},tree,[3,3])
                compare(res.bg,'#000')
            })
            await section("percentages and anchors", async function ()
            {
                tree = {x:'20%',y:1,w:'40%',h:2}
                res = nap({cols:10,rows:5},tree,[2,1])
                compare(res.rect.abs,{x:2,y:1,w:4,h:2})
                res = nap({cols:10,rows:5},tree,[5,2])
                compare(res.rect.abs,{x:2,y:1,w:4,h:2})
                compare(!_k_.empty(nap({cols:10,rows:5},tree,[6,2])),false)
                compare(!_k_.empty(nap({cols:10,rows:5},tree,[2,3])),false)
                tree = {x:1,y:1,r:2,b:1}
                res = nap({cols:10,rows:5},tree,[7,3])
                compare(res.rect.abs,{x:1,y:1,w:7,h:3})
                compare(!_k_.empty(nap({cols:10,rows:5},tree,[8,3])),false)
            })
            await section("topmost", async function ()
            {
                tree = {bg:'#111',children:[{text:'x',x:1,y:1,w:2,h:2}]}
                compare(nap({cols:4,rows:4},tree,[2,2]).text,'x')
                tree = {children:[{text:'a',x:0,y:0,w:4,h:2},{text:'b',x:2,y:0,w:4,h:2}]}
                compare(nap({cols:6,rows:2},tree,[1,0]).text,'a')
                compare(nap({cols:6,rows:2},tree,[3,0]).text,'b')
                tree = {children:[{text:'outer',x:0,y:0,w:4,h:2,children:[{text:'inner',x:1,y:0,w:2,h:2}]}]}
                compare(nap({cols:4,rows:2},tree,[1,0]).text,'inner')
                compare(nap({cols:4,rows:2},tree,[3,0]).text,'outer')
            })
            await section("nested", async function ()
            {
                tree = {bg:'#000',x:2,y:2,w:20,h:10,children:[{x:3,y:2,w:10,h:5,children:[{text:'in',x:1,y:1,w:6,h:3}]}]}
                res = nap({cols:30,rows:20},tree,[9,6])
                compare(res.text,'in')
                compare(res.rect.abs,{x:6,y:5,w:6,h:3})
                compare(res.rect.rel,{x:1,y:1,w:6,h:3})
            })
            await section("empty and indexed", async function ()
            {
                res = nap({cols:4,rows:4},{children:[{text:'z',x:2,y:2,w:0,h:0}]},[2,2])
                compare(res.rect.abs,{x:0,y:0,w:4,h:4})
                compare(sds.get(res,'children.0.rect.abs'),{x:2,y:2,w:0,h:0})
                res = nap({cols:4,rows:4},{index:1,text:'i',x:1,y:1,w:2,h:2},[2,2])
                compare(res.index,1)
                compare(res.text,'i')
                compare(res.rect.abs,{x:1,y:1,w:2,h:2})
            })
        })
        await section("moveNode", async function ()
        {
            await section("absolute", async function ()
            {
                st = fst({cols:20,rows:6},{children:[{text:'move',x:2,y:2,w:4,h:2}]})
                tree = st.rectree
                layout.moveNode(st,tree.children[0],'left')
                compare(tree.children[0].x,1)
                layout.moveNode(st,tree.children[0],'left')
                compare(tree.children[0].x,0)
                layout.moveNode(st,tree.children[0],'left')
                compare(tree.children[0].x,0)
                layout.moveNode(st,tree.children[0],'right')
                compare(tree.children[0].x,1)
            })
            await section("relative", async function ()
            {
                st = fst({cols:20,rows:10},{children:[{text:'relm',x:'2%',y:'99%',w:'50%',h:'40%'}]})
                tree = st.rectree
                layout.moveNode(st,tree.children[0],'left')
                compare(tree.children[0].x,'1%')
                layout.moveNode(st,tree.children[0],'left')
                compare(tree.children[0].x,'0%')
                layout.moveNode(st,tree.children[0],'left')
                compare(tree.children[0].x,'0%')
                layout.moveNode(st,tree.children[0],'right')
                compare(tree.children[0].x,'1%')
            })
        })
        await section("resizeNode", async function ()
        {
            await section("absolute", async function ()
            {
                st = fst({cols:20,rows:6},{children:[{text:'size',x:2,y:2,w:4,h:2}]})
                tree = st.rectree
                layout.resizeNode(st,tree.children[0],'more cols')
                compare(tree.children[0].w,5)
                layout.resizeNode(st,tree.children[0],'more cols')
                compare(tree.children[0].w,6)
                layout.resizeNode(st,tree.children[0],'less cols')
                compare(tree.children[0].w,5)
                layout.resizeNode(st,tree.children[0],'more rows')
                compare(tree.children[0].h,3)
                layout.resizeNode(st,tree.children[0],'more rows')
                compare(tree.children[0].h,4)
                layout.resizeNode(st,tree.children[0],'more rows')
                compare(tree.children[0].h,4)
                layout.resizeNode(st,tree.children[0],'less rows')
                compare(tree.children[0].h,3)
            })
            await section("relative", async function ()
            {
                st = fst({cols:20,rows:10},{children:[{text:'a',x:2,y:2,w:'50%',h:'40%'}]})
                tree = st.rectree
                layout.resizeNode(st,tree.children[0],'more cols')
                compare(tree.children[0].w,'51%')
                layout.resizeNode(st,tree.children[0],'more cols')
                compare(tree.children[0].w,'52%')
                layout.resizeNode(st,tree.children[0],'less cols')
                compare(tree.children[0].w,'51%')
                layout.resizeNode(st,tree.children[0],'more rows')
                compare(tree.children[0].h,'41%')
                layout.resizeNode(st,tree.children[0],'more rows')
                compare(tree.children[0].h,'42%')
                layout.resizeNode(st,tree.children[0],'less rows')
                compare(tree.children[0].h,'41%')
            })
            await section("limits", async function ()
            {
                clls = {cols:20,rows:10}
                node = function (s)
                {
                    return s.rectree.children[0]
                }
                size = function (s, dir)
                {
                    layout.resizeNode(s,node(s),dir)
                    return node(s).rect.abs
                }
                st = fst(clls,{children:[{text:'a',x:2,y:2,w:1,h:1}]})
                compare((layout.resizeNode(st,node(st),'less cols') != null),false)
                compare((layout.resizeNode(st,node(st),'less rows') != null),false)
                compare(node(st).rect.abs,{x:2,y:2,w:1,h:1})
                st = fst(clls,{children:[{text:'a',x:2,y:2,r:2,h:1}]})
                compare(size(st,'more cols').w,17)
                compare(node(st).r,1)
                compare(size(st,'less cols').w,16)
                compare(node(st).r,2)
                st = fst(clls,{children:[{text:'a',x:2,y:2,r:2,b:2}]})
                compare(size(st,'more rows').h,7)
                compare(node(st).b,1)
                st = fst(clls,{x:4,y:2,w:10,h:6,children:[{x:2,y:1,w:3,h:2}]})
                for (i = 0; i < 9; i++)
                {
                    size(st,'more cols')
                }
                compare(node(st).w,8)
                for (i = 0; i < 9; i++)
                {
                    size(st,'more rows')
                }
                compare(node(st).h,5)
            })
            await section("scaled", async function ()
            {
                node = {text:'ab',x:0,y:0,w:4,h:4,scale:2}
                st = fst({cols:20,rows:10},{children:[node]})
                layout.resizeNode(st,node,'more rows')
                compare(node.rect.abs.h,6)
                layout.resizeNode(st,node,'less rows')
                compare(node.rect.abs.h,4)
                layout.resizeNode(st,node,'less rows')
                compare(node.rect.abs.h,2)
                compare((layout.resizeNode(st,node,'less rows') != null),false)
                compare(node.rect.abs.h,2)
                layout.resizeNode(st,node,'more cols')
                compare(node.rect.abs.w,6)
                layout.resizeNode(st,node,'less cols')
                compare(node.rect.abs.w,4)
                layout.resizeNode(st,node,'less cols')
                compare(node.rect.abs.w,2)
                compare((layout.resizeNode(st,node,'less cols') != null),false)
                st = fst({cols:20,rows:10},{children:[{text:'ab',x:0,y:0,w:7,h:3,scale:3}]})
                node = st.rectree.children[0]
                layout.resizeNode(st,node,'more cols')
                compare(node.w,9)
                layout.resizeNode(st,node,'less cols')
                compare(node.w,6)
                st = fst({cols:20,rows:10},{children:[{text:'ab',x:0,y:0,w:7,h:3,scale:3}]})
                node = st.rectree.children[0]
                layout.resizeNode(st,node,'less cols')
                compare(node.w,6)
                st = fst({cols:20,rows:10},{children:[{text:'ab',x:4,y:0,w:15,h:3,scale:3}]})
                node = st.rectree.children[0]
                layout.resizeNode(st,node,'more cols')
                compare(node.w,18)
                compare(node.rect.abs.w,16)
                compare((layout.resizeNode(st,node,'more cols') != null),false)
                layout.resizeNode(st,node,'less cols')
                compare(node.w,15)
                compare(node.rect.abs.w,15)
            })
        })
        await section("titlify", async function ()
        {
            tree = {bg:'#000',x:2,y:2,w:20,h:10,children:[{x:3,y:2,w:10,h:5,children:[{text:'hi',x:1,y:1,w:3,h:1}]}]}
            layout.titlify(mkst({cols:30,rows:20},layout.pageOf(tree)))
            compare(tree.title,'  bg')
            compare(tree.rect.abs,{x:2,y:2,w:20,h:10})
            container = sds.get(tree,'children.0')
            compare(container.title,'    box')
            text = sds.get(tree,'children.0.children.0')
            compare(text.title,'      text')
            compare(text.rect.abs,{x:6,y:5,w:3,h:1})
            compare(layout.typeOf(tree),'bg')
            compare(layout.argOf(tree),'#000')
            compare(layout.typeOf(container),null)
            compare(layout.typeOf(text),'text')
            compare(layout.argOf(text),'hi')
            compare(layout.typeOf({text:'md',erase:'bg'}),'text')
            tree = {bg:'#000',children:[{x:2,y:1,w:10,h:5,children:[{text:'hi',x:1,y:1,r:1,b:1}]}]}
            layout.titlify(mkst({cols:30,rows:20},tree))
            compare(sds.get(tree,'children.0.children.0.rect.abs'),{x:3,y:2,w:8,h:3})
            page = {children:[{x:1,y:1,w:4,h:2},{x:6,y:1,w:4,h:2,children:[{x:0,y:0,w:1,h:1}]}]}
            layout.titlify(mkst({cols:30,rows:20},page))
            compare((page.title != null),false)
            compare(sds.get(page,'children.0.title'),'  rect')
            compare(sds.get(page,'children.1.title'),'  box')
            compare(sds.get(page,'children.1.children.0.title'),'    rect')
        })
    })
    await section("pageOf", async function ()
    {
        compare(layout.pageOf({bg:'#333',children:[{text:'a'}]}),{children:[{bg:'#333',children:[{text:'a'}]}]})
        compare(layout.pageOf({x:1}),{children:[{x:1}]})
        page = {children:[{text:'a'}]}
        compare(layout.pageOf(page) === page,true)
        compare(layout.pageOf({}),{})
    })
    await section("addTextNode", async function ()
    {
        tree = {}
        compare(layout.addTextNode(mkst({cols:10,rows:5},tree),[3,2],'a') === tree.children[0],true)
        compare(sds.get(tree,'children.0'),{text:'md',lines:['a'],fit:true,x:3,y:2,w:2,h:1})
        tree = {pattern:'x',x:1,y:1,w:6,h:3}
        layout.addTextNode(mkst({cols:10,rows:5},tree),[3,2],'a')
        compare(sds.get(tree,'children.0'),{text:'md',lines:['a'],fit:true,x:2,y:1,w:2,h:1})
        tree = {x:2,y:2,w:4,h:2}
        layout.addTextNode(mkst({cols:10,rows:10},tree),[8,8],'ab\nc')
        compare(sds.get(tree,'children.0'),{text:'md',lines:['ab','c'],fit:true,x:6,y:6,w:3,h:2})
        compare((layout.addTextNode(mkst({cols:8,rows:2},null),[0,0],'X') != null),false)
    })
    await section("tabNode", async function ()
    {
        st = fst({cols:20,rows:10},{children:[{x:0,y:0,w:4,h:1},{x:0,y:2,w:4,h:1},{x:0,y:4,w:4,h:1}]})
        nodes = st.rectree.children
        tab = function (pos, dir)
        {
            return nodes.indexOf(layout.tabNode(nodes,pos,dir))
        }
        compare(tab([10,9],1),0)
        compare(tab([10,9],-1),2)
        compare(tab([1,0],1),1)
        compare(tab([1,2],1),2)
        compare(tab([1,2],-1),0)
        compare(tab([1,4],1),0)
        compare(tab([1,0],-1),2)
        compare((layout.tabNode([],[0,0],1) != null),false)
    })
    await section("fitSize", async function ()
    {
        fit = function (lines, scale = 1, room = null)
        {
            return layout.fitSize({text:'md',scale:scale},lines,room)
        }
        compare(fit(['ab']),{w:3,h:1})
        compare(fit(['ab','cde']),{w:4,h:2})
        compare(fit(['ab','','']),{w:3,h:3})
        compare(fit(['']),{w:1,h:1})
        compare(fit([]),{w:1,h:1})
        compare(fit(['日本']),{w:5,h:1})
        compare(fit(['ab','c'],2),{w:6,h:4})
        compare(fit(['abcdef','x','y'],1,{w:4,h:2}),{w:4,h:2})
        compare(fit(['ab','c'],2,{w:5,h:3}),{w:4,h:2})
        compare(fit(['ab'],2,{w:1,h:1}),{w:2,h:2})
    })
    await section("fit mode", async function ()
    {
        await section("cellrect while resizing", async function ()
        {
            node = framed()
            put(node,'bc')
            compare(ops.slice(),['draw','hide'])
            compare(draws.every(function (shown)
            {
                return shown
            }),true)
            compare(sheeted.cells.cellRect,node.rect.abs)
            ops = []
            put(node,'\n')
            compare(ops.slice(),['draw','hide'])
            compare(draws.every(function (shown)
            {
                return shown
            }),true)
            compare(sheeted.cells.cellRect,node.rect.abs)
            var list = ['defgh','\n','ijklmnop','\n']
            for (var _c_ = 0; _c_ < list.length; _c_++)
            {
                text = list[_c_]
                imgs = []
                put(node,text)
                compare(imgs.includes('place'),true)
                compare(lost,0)
            }
            unframed()
        })
        await section("created by typing", async function ()
        {
            node = autonode(3,2)
            compare(node.fit,true)
            compare(node.editor.hasFocus(),true)
            compare(sheeted.state.rectree.children.length,1)
            compare(dims(node),[2,1])
        })
        await section("created by typing", async function ()
        {
            node = typed(3,2)
            compare(node.fit,true)
            compare(node.editor.hasFocus(),true)
            compare(ked.editor.state.rectree.children.length,1)
            compare(dims(node),[2,1])
        })
        await section("following the text", async function ()
        {
            node = autonode(3,2)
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
            node = autonode(3,2)
            layout.resizeNode(sheeted.state,node,'more cols')
            compare((node.fit != null),false)
            put(node,'xyz')
            compare(node.w,3)
        })
        await section("room", async function ()
        {
            node = autonode(30,2)
            put(node,'a long long long long text')
            compare(node.rect.abs.x + node.rect.abs.w,40)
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
    await section("regionize", async function ()
    {
        await section("blocks", async function ()
        {
            tree = {w:10,h:2,children:[{text:'abcdefghij',x:0,y:0,w:10,h:2},{blocks:true,x:3,y:0,w:2,h:2}]}
            compare(rgns({rows:2,cols:10},tree,'children.0.regions'),[[0,0,3],[5,0,10],[0,1,3],[5,1,10]])
            tree = {blocks:true,x:0,y:0,w:8,h:2,children:[{text:'ab',x:0,y:0,w:8,h:2}]}
            compare(rgns({rows:2,cols:8},tree,'children.0.regions'),[[0,0,8],[0,1,8]])
            tree = {text:'ab',x:0,y:0,w:8,h:1,flows:false,children:[{blocks:true,x:2,y:0,w:2,h:1}]}
            compare(rgns({rows:1,cols:8},tree,'regions'),[[0,0,8]])
            tree = {pattern:'x',x:0,y:0,w:6,h:1,children:[{blocks:true,x:2,y:0,w:2,h:1}]}
            compare(rgns({rows:1,cols:6},tree,'regions'),[[0,0,2],[4,0,6]])
        })
    })
    await section("heights", async function ()
    {
        compare(absrect({cols:10,rows:10},{text:'a',h:2,scale:3}).abs.h,3)
        compare(absrect({cols:10,rows:10},{text:'a',h:7,scale:3}).abs.h,6)
        compare(absrect({cols:10,rows:10},{text:'a',y:1,b:1,scale:3}).abs.h,6)
        compare(absrect({cols:10,rows:2},{text:'a',h:3,scale:3}).abs.h,0)
        compare(absrect({cols:10,rows:10},{pattern:'a',h:2,scale:3}).abs.h,2)
    })
}
toExport["popo"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9wb3BvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQXFCLFVBQVg7O09BQ1csV0FBVDtPQUFjLGFBQWQ7O09BQ1MsWUFBUjs7T0FDUSxhQUFkOztPQUNjLGNBQWQ7O09BQ2MsaUJBQVQ7O09BQ1MsZUFBVDs7T0FDRixVQUFBO0lBQVc7O0FBRXJCLFlBQVEsUUFBUTs7QUFFaEIsa0JBQVEsR0FBRTs7SUFDTixJQUFJLE9BQU8sWUFBWTtJQUN2QixJQUFJLE9BQU8sTUFBTSxjQUFjLEVBQUU7SUFDakMsSUFBSSxPQUFPLE1BQU0sT0FBTztXQUN4QixJQUFJLE9BQU8sTUFBTSxRQUFRLFNBQVM7OztBQUV0QyxnQkFBVTs7OztJQUFRLFFBQVEsTUFBTTtJQUFPLEVBQUUsT0FBSyxLQUFLO0lBQU8sRUFBRSxPQUFLLEtBQUs7V0FBTTs7O0FBQzVFLGlCQUFVLE1BQUs7O1lBQVMsTUFBTSxJQUFJLE1BQU0sUUFBUTs7O0FBQ2hELGtCQUFVLE1BQUs7O1dBQVEsT0FBTyxXQUFXLEtBQUssS0FBSzs7O0FBQ25ELG9CQUFVLE1BQUs7O1dBQVEsTUFBTSxLQUFLLE1BQU07OztBQUN4QyxpQkFBVSxNQUFLLE1BQUs7O1dBQVEsSUFBSSxJQUFJLE9BQU8sVUFBVSxLQUFLLEtBQUssT0FBTzs7O0FBQ3RFLGdCQUFVLE1BQUssTUFBSzs7V0FBTyxPQUFPLFVBQVUsS0FBSyxLQUFLLE1BQU07OztBQUM1RCxnQkFBVSxNQUFLOzs7O0lBQVEsSUFBSSxLQUFLLEtBQUs7SUFBUSxPQUFPLFdBQVc7V0FBSTs7QUFFbkUsVUFBVTs7QUFFVixrQkFBUTs7OztJQUNKLFFBQVE7SUFDUixRQUFRLFNBQVEsS0FBSyxHQUFHLEtBQUs7SUFDN0IsY0FBYyxPQUFPLEVBQUUsT0FBTztJQUM5QixRQUFRLE9BQU8sRUFBRSxFQUFFLEdBQUc7SUFDdEIsUUFBUSxZQUFZLFNBQVM7SUFDN0IsUUFBUSxNQUFNO0lBQ2QsUUFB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WUFDdkMsUUFBcEMsTUFBTSxLQUFLLEVBQUUsS0FBSyxHQUFHLEtBQUssYUFBYyxFQUFFLEVBQUUsSUFBSSxFQUFFLEVBQUU7Ozs7O1FBSUUsUUFBMUQsU0FBUyxLQUFLLEdBQUcsS0FBSyxLQUFNLEtBQUssSUFBSSxFQUFFLEVBQUUsTUFBTSxJQUFLLElBQUksRUFBSTtRQUNGLFFBQTFELFNBQVMsS0FBSyxHQUFHLEtBQUssS0FBTSxLQUFLLElBQUksRUFBRSxFQUFFLE1BQU0sSUFBSyxJQUFJLEVBQUk7UUFDRSxRQUE5RCxTQUFTLEtBQUssR0FBRyxLQUFLLEtBQU0sS0FBSyxJQUFJLEVBQUUsRUFBRSxFQUFFLEVBQUUsTUFBTSxJQUFLLElBQUksRUFBSTtRQUNOLFFBQTFELFNBQVMsS0FBSyxHQUFHLEtBQUssSUFBTSxLQUFLLElBQUksRUFBRSxFQUFFLE1BQU0sSUFBSyxJQUFJLEVBQUk7UUFDQyxRQUE3RCxTQUFTLEtBQUssR0FBRyxLQUFLLEtBQU0sUUFBUSxJQUFJLEVBQUUsRUFBRSxNQUFNLElBQUssSUFBSSxFQUFJIn0=
//# sourceURL=../../../kode/ked/test/popo.kode
