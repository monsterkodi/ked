var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var absol, absrect, bad, clls, container, fit, fst, i, mkst, nap, node, nodes, page, res, rgns, size, st, tab, text, tiles, tree, zwh, _240_50_, _241_50_, _265_46_, _270_46_, _283_46_, _319_18_, _346_64_, _362_34_

import sds from "../../kxk/sds.js"

import layout from "../edit/tool/layout.js"

import cells from "../view/screen/cells.js"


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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGF5b3V0LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2xheW91dC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFxQixVQUFYOztPQUNXLGFBQVQ7O09BQ1MsWUFBUjs7O0FBRWIsZ0JBQVU7Ozs7SUFBUSxRQUFRLE1BQU07SUFBTyxFQUFFLE9BQUssS0FBSztJQUFPLEVBQUUsT0FBSyxLQUFLO1dBQU07OztBQUM1RSxpQkFBVSxNQUFLOztZQUFTLE1BQU0sSUFBSSxNQUFNLFFBQVE7OztBQUNoRCxrQkFBVSxNQUFLOztXQUFRLE9BQU8sV0FBVyxLQUFLLEtBQUs7OztBQUNuRCxvQkFBVSxNQUFLOztXQUFRLE1BQU0sS0FBSyxNQUFNOzs7QUFDeEMsaUJBQVUsTUFBSyxNQUFLOztXQUFRLElBQUksSUFBSSxPQUFPLFVBQVUsS0FBSyxLQUFLLE9BQU87OztBQUN0RSxnQkFBVSxNQUFLLE1BQUs7O1dBQU8sT0FBTyxVQUFVLEtBQUssS0FBSyxNQUFNOzs7QUFDNUQsZ0JBQVUsTUFBSzs7OztJQUFRLElBQUksS0FBSyxLQUFLO0lBQVEsT0FBTyxXQUFXO1dBQUk7Ozs7Ozs7O1lBUUksUUFBL0QsU0FBUyxLQUFLLElBQUksS0FBSyxLQUFNLEVBQUUsTUFBTSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsU0FBVyxLQUFLLEVBQUUsR0FBRyxFQUFFLEVBQUUsRUFBRSxHQUFHLEVBQUUsSUFBSSxLQUFLLEVBQUUsR0FBRyxFQUFFLEVBQUUsRUFBRSxHQUFHLEVBQUU7WUFDakQsUUFBL0QsU0FBUyxLQUFLLEdBQUcsS0FBSyxJQUFPLEVBQUUsTUFBTSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsU0FBVyxLQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRyxLQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUU7WUFDNUMsUUFBL0QsU0FBUyxLQUFLLEdBQUcsS0FBSyxJQUFPLEVBQUUsTUFBTSxFQUFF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QUksRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLFdBQVksT0FBTyxLQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUU7WUFDdkMsUUFBcEMsTUFBTSxLQUFLLEVBQUUsS0FBSyxHQUFHLEtBQUssYUFBYyxFQUFFLEVBQUUsSUFBSSxFQUFFLEVBQUU7Ozs7O1FBSU0sUUFBMUQsU0FBUyxLQUFLLEdBQUcsS0FBSyxLQUFNLEtBQUssSUFBSSxFQUFFLEVBQUUsTUFBTSxJQUFLLElBQUksRUFBSTtRQUNGLFFBQTFELFNBQVMsS0FBSyxHQUFHLEtBQUssS0FBTSxLQUFLLElBQUksRUFBRSxFQUFFLE1BQU0sSUFBSyxJQUFJLEVBQUk7UUFDRSxRQUE5RCxTQUFTLEtBQUssR0FBRyxLQUFLLEtBQU0sS0FBSyxJQUFJLEVBQUUsRUFBRSxFQUFFLEVBQUUsTUFBTSxJQUFLLElBQUksRUFBSTtRQUNOLFFBQTFELFNBQVMsS0FBSyxHQUFHLEtBQUssSUFBTSxLQUFLLElBQUksRUFBRSxFQUFFLE1BQU0sSUFBSyxJQUFJLEVBQUk7UUFDQyxRQUE3RCxTQUFTLEtBQUssR0FBRyxLQUFLLEtBQU0sUUFBUSxJQUFJLEVBQUUsRUFBRSxNQUFNLElBQUssSUFBSSxFQUFJIn0=
//# sourceURL=../../../kode/ked/test/layout.kode
