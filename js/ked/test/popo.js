var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {return l==='' || l===null || l===undefined || l!==l || typeof(l) === 'object' && Object.keys(l).length === 0}}

var absol, absrect, back, bad, clls, container, dims, fit, fst, i, ked, loaded, mkst, nap, node, nodes, page, put, rects, res, resized, rgns, size, st, tab, text, tiles, tree, typed, vt, zwh, _270_58_, _271_58_, _295_54_, _300_54_, _313_54_, _349_22_, _376_68_, _392_38_, _457_20_

import sds from "../../kxk/sds.js"

import belt from "../edit/tool/belt.js"
import layout from "../edit/tool/layout.js"

import cells from "../view/screen/cells.js"
import vterm from "../view/screen/vterm.js"

import harness from "../util/harness.js"

ked = await harness.ked()

typed = function (x, y)
{
    ked.editor.setRectree({children:[]})
    ked.editor.state.setMainCursor(x,y)
    ked.editor.state.insert('a')
    return ked.editor.state.rectree.children[0]
}

loaded = function (opt)
{
    ked.editor.setRectree({children:[Object.assign({text:'md',lines:['x']},opt)]})
    ked.editor.state.attachEditors()
    ked.editor.state.redrawSheet()
    return ked.editor.state.rectree.children[0]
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
                    var cols, gaps, i, r, rows, xs, ys, _67_70_, _69_70_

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
                        if (r.x + r.w !== (((_67_70_=(xs[i + 1] != null ? xs[i + 1].x : undefined)) != null ? _67_70_ : size)))
                        {
                            gaps.push(`x${i}`)
                        }
                    }
                    var list1 = _k_.list(ys)
                    for (i = 0; i < list1.length; i++)
                    {
                        r = list1[i]
                        if (r.y + r.h !== (((_69_70_=(ys[i + 1] != null ? ys[i + 1].y : undefined)) != null ? _69_70_ : size)))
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
            node = typed(3,0)
            ked.draw()
            vt.feedPlacements(ked.t.written())
            var list = ['bc','\n','defgh','\n','ijklmnop','\n']
            for (var _c_ = 0; _c_ < list.length; _c_++)
            {
                text = list[_c_]
                compare(Math.min(...resized(node,text)),4)
                compare(vt.lost,0)
                compare(ked.editor.cells.cellRect,node.rect.abs)
            }
        })
        await section("created by typing", async function ()
        {
            node = typed(3,0)
            compare(node.fit,true)
            compare(node.editor.hasFocus(),true)
            compare(ked.editor.state.rectree.children.length,1)
            compare(dims(node),[2,1])
        })
        await section("following the text", async function ()
        {
            node = typed(3,0)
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
            node = typed(3,0)
            layout.resizeNode(ked.editor.state,node,'more cols')
            compare((node.fit != null),false)
            put(node,'xyz')
            compare(node.w,3)
        })
        await section("room", async function ()
        {
            node = typed(50,0)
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG9wby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9wb3BvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQXFCLFVBQVg7O09BQ1csV0FBVDtPQUFjLGFBQWQ7O09BQ1MsWUFBUjtPQUFjLFlBQWQ7O09BQ1EsY0FBZDs7QUFFUCxZQUFRLFFBQVE7O0FBRWhCLGtCQUFRLEdBQUU7O0lBQ04sSUFBSSxPQUFPLFlBQVk7SUFDdkIsSUFBSSxPQUFPLE1BQU0sY0FBYyxFQUFFO0lBQ2pDLElBQUksT0FBTyxNQUFNLE9BQU87V0FDeEIsSUFBSSxPQUFPLE1BQU0sUUFBUSxTQUFTOzs7QUFFdEMsbUJBQVM7O0lBQ0wsSUFBSSxPQUFPLFlBQVksVUFBVSxPQUFPLFFBQVEsS0FBSyxLQUFLLE9BQU8sTUFBTTtJQUN2RSxJQUFJLE9BQU8sTUFBTTtJQUNqQixJQUFJLE9BQU8sTUFBTTtXQUNqQixJQUFJLE9BQU8sTUFBTSxRQUFRLFNBQVM7O0FBRXRDLFNBQVEsTUFBTSxFQUFFOztBQUNoQjs7V0FBVyxHQUFHLGFBQWEsaUJBQVE7O2VBQU0sSUFBSSxFQUFFLFNBQVMsRUFBRSxPQUFNO09BQVk7OztBQUU1RSxvQkFBVSxNQUFLOzs7O0lBQ1gsT0FBTyxJQUFJLEVBQUUsSUFBSTtJQUNqQixJQUFJLEtBQUs7SUFDVCxJQUFJO1dBQ0osSUFBSSxFQUFFLElBQUksTUFBTSxNQUFNLEtBQUssSUFBSSxNQUFNLGNBQWMsY0FBSzs7UUFBUSxHQUFHLGVBQWU7ZUFBTzs7OztBQUU3RixnQkFBVTs7OztJQUFRLFFBQVEsTUFBTTtJQUFPLEVBQUUsT0FBSyxLQUFLO0lBQU8sRUFBRSxPQUFLLEtBQUs7V0FBTTs7O0FBQzVFLGlCQUFVLE1BQUs7O1lBQVMsTUFBTSxJQUFJLE1BQU0sUUFBUTs7O0FBQ2hELGtCQUFVLE1BQUs7O1dBQVEsT0FBTyxXQUFXLEtBQUssS0FBSzs7O0FBQ25ELG9CQUFVLE1BQUs7O1dBQVEsTUFBTSxLQUFLLE1BQU07OztBQUN4QyxpQkFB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
//# sourceURL=../../../kode/ked/test/popo.kode
