var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var bad, clls, container, fit, i, node, nodes, page, res, size, st, tab, text, tiles, tree

import sds from "../../kxk/sds.js"

import layout from "../edit/tool/layout.js"
import nodeinfo from "../edit/tool/nodeinfo.js"

import cells from "../view/screen/cells.js"


function zwh (clls)
{
    var c

    c = new cells(null)
    c.cols = clls.cols
    c.rows = clls.rows
    return c
}

function mkst (clls, tree)
{
    return {cells:zwh(clls),rectree:tree}
}

function absol (clls, tree)
{
    return layout.absolutize(mkst(clls,tree))
}

function absrect (clls, tree)
{
    return absol(clls,tree).rect
}

function rgns (clls, tree, path)
{
    return sds.get(layout.regionize(mkst(clls,tree)),path)
}

function nap (clls, tree, pos)
{
    return layout.nodeAtPos(mkst(clls,tree),pos)
}

function fst (clls, tree)
{
    var s

    s = mkst(clls,tree)
    layout.absolutize(s)
    return s
}
toExport["layout"] = async function ()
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
                var cols, gaps, i, r, rows, xs, ys, _37_62_, _39_62_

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
                    if (r.x + r.w !== (((_37_62_=(xs[i + 1] != null ? xs[i + 1].x : undefined)) != null ? _37_62_ : size)))
                    {
                        gaps.push(`x${i}`)
                    }
                }
                var list1 = _k_.list(ys)
                for (i = 0; i < list1.length; i++)
                {
                    r = list1[i]
                    if (r.y + r.h !== (((_39_62_=(ys[i + 1] != null ? ys[i + 1].y : undefined)) != null ? _39_62_ : size)))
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
        compare(nodeinfo.typeOfNode(tree),'bg')
        compare(nodeinfo.argOfNode(tree),'#000')
        compare(nodeinfo.typeOfNode(container),undefined)
        compare(nodeinfo.typeOfNode(text),'text')
        compare(nodeinfo.argOfNode(text),'hi')
        compare(nodeinfo.typeOfNode({text:'md',erase:'bg'}),'text')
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
        compare(sds.get(tree,'children.0'),{syntax:'md',text:['a'],fit:true,x:3,y:2,w:2,h:1})
        tree = {pattern:'x',x:1,y:1,w:6,h:3}
        layout.addTextNode(mkst({cols:10,rows:5},tree),[3,2],'a')
        compare(sds.get(tree,'children.0'),{syntax:'md',text:['a'],fit:true,x:2,y:1,w:2,h:1})
        tree = {x:2,y:2,w:4,h:2}
        layout.addTextNode(mkst({cols:10,rows:10},tree),[8,8],'ab\nc')
        compare(sds.get(tree,'children.0'),{syntax:'md',text:['ab','c'],fit:true,x:6,y:6,w:3,h:2})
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
toExport["layout"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGF5b3V0LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2xheW91dC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFxQixVQUFYOztPQUNXLGFBQVQ7T0FBZ0IsZUFBaEI7O09BQ1MsWUFBUjs7O1NBRWIsS0FBVTs7OztJQUFRLFFBQVEsTUFBTTtJQUFPLEVBQUUsT0FBSyxLQUFLO0lBQU8sRUFBRSxPQUFLLEtBQUs7V0FBTTs7O1NBQzVFLE1BQVUsTUFBSzs7WUFBUyxNQUFNLElBQUksTUFBTSxRQUFROzs7U0FDaEQsT0FBVSxNQUFLOztXQUFRLE9BQU8sV0FBVyxLQUFLLEtBQUs7OztTQUNuRCxTQUFVLE1BQUs7O1dBQVEsTUFBTSxLQUFLLE1BQU07OztTQUN4QyxNQUFVLE1BQUssTUFBSzs7V0FBUSxJQUFJLElBQUksT0FBTyxVQUFVLEtBQUssS0FBSyxPQUFPOzs7U0FDdEUsS0FBVSxNQUFLLE1BQUs7O1dBQU8sT0FBTyxVQUFVLEtBQUssS0FBSyxNQUFNOzs7U0FDNUQsS0FBVSxNQUFLOzs7O0lBQVEsSUFBSSxLQUFLLEtBQUs7SUFBUSxPQUFPLFdBQVc7V0FBSTs7Ozs7Ozs7WUFRSSxRQUEvRCxTQUFTLEtBQUssSUFBSSxLQUFLLEtBQU0sRUFBRSxNQUFNLEVBQUUsTUFBTSxFQUFFLE1BQU0sRUFBRSxTQUFXLEtBQUssRUFBRSxHQUFHLEVBQUUsRUFBRSxFQUFFLEdBQUcsRUFBRSxJQUFJLEtBQUssRUFBRSxHQUFHLEVBQUUsRUFBRSxFQUFFLEdBQUcsRUFBRTtZQUNqRCxRQUEvRCxTQUFTLEtBQUssR0FBRyxLQUFLLElBQU8sRUFBRSxNQUFNLEVBQUUsTUFBTSxFQUFFLE1BQU0sRUFBRSxTQUFXLEtBQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHLEtBQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRTtZQUM1QyxRQUEvRCxTQUFTLEtBQUssR0FBRyxLQUFLLElBQU8sRUFBRSxNQUFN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
