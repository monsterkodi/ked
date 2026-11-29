var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}}

var absol, absrect, autonode, back, bad, clls, container, dims, fit, fst, i, loaded, mkst, nap, node, nodes, page, put, res, rgns, sheet, sheeted, size, st, tab, text, tiles, tree, zwh, _268_58_, _269_58_, _293_54_, _298_54_, _311_54_, _347_22_, _374_68_, _390_38_, _444_20_

import sds from "../../kxk/sds.js"

import belt from "../edit/tool/belt.js"
import layout from "../edit/tool/layout.js"

import cells from "../view/screen/cells.js"

import editor from "../edit/editor.js"

import harness from "../util/harness.js"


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
                    var cols, gaps, i, r, rows, xs, ys, _65_70_, _67_70_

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
                        if (r.x + r.w !== (((_65_70_=(xs[i + 1] != null ? xs[i + 1].x : undefined)) != null ? _65_70_ : size)))
                        {
                            gaps.push(`x${i}`)
                        }
                    }
                    var list1 = _k_.list(ys)
                    for (i = 0; i < list1.length; i++)
                    {
                        r = list1[i]
                        if (r.y + r.h !== (((_67_70_=(ys[i + 1] != null ? ys[i + 1].y : undefined)) != null ? _67_70_ : size)))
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
        await section("created by typing", async function ()
        {
            node = autonode(3,2)
            compare(node.fit,true)
            compare(node.editor.hasFocus(),true)
            compare(sheeted.state.rectree.children.length,1)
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9wb3BvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQXFCLFVBQVg7O09BQ1csV0FBVDtPQUFjLGFBQWQ7O09BQ1MsWUFBUjs7T0FDUSxhQUFkOztPQUNjLGNBQWQ7OztBQUVQLGdCQUFVOzs7O0lBQVEsUUFBUSxNQUFNO0lBQU8sRUFBRSxPQUFLLEtBQUs7SUFBTyxFQUFFLE9BQUssS0FBSztXQUFNOzs7QUFDNUUsaUJBQVUsTUFBSzs7WUFBUyxNQUFNLElBQUksTUFBTSxRQUFROzs7QUFDaEQsa0JBQVUsTUFBSzs7V0FBUSxPQUFPLFdBQVcsS0FBSyxLQUFLOzs7QUFDbkQsb0JBQVUsTUFBSzs7V0FBUSxNQUFNLEtBQUssTUFBTTs7O0FBQ3hDLGlCQUFVLE1BQUssTUFBSzs7V0FBUSxJQUFJLElBQUksT0FBTyxVQUFVLEtBQUssS0FBSyxPQUFPOzs7QUFDdEUsZ0JBQVUsTUFBSyxNQUFLOztXQUFPLE9BQU8sVUFBVSxLQUFLLEtBQUssTUFBTTs7O0FBQzVELGdCQUFVLE1BQUs7Ozs7SUFBUSxJQUFJLEtBQUssS0FBSztJQUFRLE9BQU8sV0FBVztXQUFJOztBQUVuRSxVQUFVOztBQUVWLGtCQUFROzs7O0lBQ0osUUFBUTtJQUNSLFFBQVEsU0FBUSxLQUFLLEdBQUcsS0FBSztJQUM3QixjQUFjLE9BQU8sRUFBRSxPQUFPO0lBQzlCLFFBQVEsT0FBTyxFQUFFLEVBQUUsR0FBRztJQUN0QixRQUFRLFlBQVksU0FBUztJQUM3QixRQUFRLE1BQU07SUFDZCxRQUFRLE1BQU07V0FDZCxRQUFRLE1BQU0sUUFBUSxTQUFTOzs7QUFFbkMscUJBQVcsR0FBRTs7SUFDVDtJQUNBLFFBQVEsTUFBTSxjQUFjLEVBQUU7SUFDOUIsUUFBUSxNQUFNLE9BQU87V0FDckIsUUFBUSxNQUFNLFFBQVEsU0FBUzs7O0FBRW5DLG1CQUFTOztXQUFPLE9BQU8sT0FBTyxRQUFRLEtBQUssS0FBSyxPQUFPLE1BQU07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S0FBSyxHQUFHLEtBQUssYUFBYyxFQUFFLEVBQUU7WUFFNUMsUUFBUyxRQUFRLElBQUksRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLFdBQVksT0FBTyxLQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUU7WUFDdkMsUUFBcEMsTUFBTSxLQUFLLEVBQUUsS0FBSyxHQUFHLEtBQUssYUFBYyxFQUFFLEVBQUUsSUFBSSxFQUFFLEVBQUU7Ozs7O1FBSUUsUUFBMUQsU0FBUyxLQUFLLEdBQUcsS0FBSyxLQUFNLEtBQUssSUFBSSxFQUFFLEVBQUUsTUFBTSxJQUFLLElBQUksRUFBSTtRQUNGLFFBQTFELFNBQVMsS0FBSyxHQUFHLEtBQUssS0FBTSxLQUFLLElBQUksRUFBRSxFQUFFLE1BQU0sSUFBSyxJQUFJLEVBQUk7UUFDRSxRQUE5RCxTQUFTLEtBQUssR0FBRyxLQUFLLEtBQU0sS0FBSyxJQUFJLEVBQUUsRUFBRSxFQUFFLEVBQUUsTUFBTSxJQUFLLElBQUksRUFBSTtRQUNOLFFBQTFELFNBQVMsS0FBSyxHQUFHLEtBQUssSUFBTSxLQUFLLElBQUksRUFBRSxFQUFFLE1BQU0sSUFBSyxJQUFJLEVBQUk7UUFDQyxRQUE3RCxTQUFTLEtBQUssR0FBRyxLQUFLLEtBQU0sUUFBUSxJQUFJLEVBQUUsRUFBRSxNQUFNLElBQUssSUFBSSxFQUFJIn0=
//# sourceURL=../../../kode/ked/test/popo.kode
