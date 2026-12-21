var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var bad, clls, container, fit, i, node, nodes, page, res, size, st, tab, text, tiles, tree

import sds from "../../kxk/sds.js"

import layout from "../edit/tool/layout.js"
import nodeinfo from "../edit/tool/nodeinfo.js"

import cells from "../view/screen/cells.js"

import icons from "../theme/icons.js"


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
                var cols, gaps, i, r, rows, xs, ys, _38_62_, _40_62_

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
                    if (r.x + r.w !== (((_38_62_=(xs[i + 1] != null ? xs[i + 1].x : undefined)) != null ? _38_62_ : size)))
                    {
                        gaps.push(`x${i}`)
                    }
                }
                var list1 = _k_.list(ys)
                for (i = 0; i < list1.length; i++)
                {
                    r = list1[i]
                    if (r.y + r.h !== (((_40_62_=(ys[i + 1] != null ? ys[i + 1].y : undefined)) != null ? _40_62_ : size)))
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
        compare(tree.title,`  ${icons.sheetnode.bg} bg #000`)
        compare(tree.rect.abs,{x:2,y:2,w:20,h:10})
        container = sds.get(tree,'children.0')
        compare(container.title,`    ${icons.sheetnode.box} box`)
        text = sds.get(tree,'children.0.children.0')
        compare(text.title,`      ${icons.sheetnode.text} text hi`)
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
        compare(sds.get(page,'children.0.title'),`  ${icons.sheetnode.rect} rect`)
        compare(sds.get(page,'children.1.title'),`  ${icons.sheetnode.box} box`)
        compare(sds.get(page,'children.1.children.0.title'),`    ${icons.sheetnode.rect} rect`)
        page = {children:[{text:['','two']},{radio:['a','b']},{input:7},{label:''}]}
        layout.titlify(mkst({cols:30,rows:20},page))
        compare(page.children.map(function (c)
        {
            return c.title.slice(5)
        }),['text','radio a','input 7','label'])
        compare(Object.keys(nodeinfo.TYPES).concat(['box','rect']).filter(function (t)
        {
            return !(icons.sheetnode != null ? icons.sheetnode[t] : undefined)
        }),[])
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGF5b3V0LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2xheW91dC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFxQixVQUFYOztPQUNXLGFBQVQ7T0FBZ0IsZUFBaEI7O09BQ1MsWUFBUjs7T0FDUSxZQUFkOzs7U0FFUCxLQUFVOzs7O0lBQVEsUUFBUSxNQUFNO0lBQU8sRUFBRSxPQUFLLEtBQUs7SUFBTyxFQUFFLE9BQUssS0FBSztXQUFNOzs7U0FDNUUsTUFBVSxNQUFLOztZQUFTLE1BQU0sSUFBSSxNQUFNLFFBQVE7OztTQUNoRCxPQUFVLE1BQUs7O1dBQVEsT0FBTyxXQUFXLEtBQUssS0FBSzs7O1NBQ25ELFNBQVUsTUFBSzs7V0FBUSxNQUFNLEtBQUssTUFBTTs7O1NBQ3hDLE1BQVUsTUFBSyxNQUFLOztXQUFRLElBQUksSUFBSSxPQUFPLFVBQVUsS0FBSyxLQUFLLE9BQU87OztTQUN0RSxLQUFVLE1BQUssTUFBSzs7V0FBTyxPQUFPLFVBQVUsS0FBSyxLQUFLLE1BQU07OztTQUM1RCxLQUFVLE1BQUs7Ozs7SUFBUSxJQUFJLEtBQUssS0FBSztJQUFRLE9BQU8sV0FBVztXQUFJOzs7Ozs7OztZQVFJLFFBQS9ELFNBQVMsS0FBSyxJQUFJLEtBQUssS0FBTSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsTUFBTSxFQUFFLFNBQVcsS0FBSyxFQUFFLEdBQUcsRUFBRSxFQUFFLEVBQUUsR0FBRyxFQUFFLElBQUksS0FBSyxFQUFFLEdBQUcsRUFBRSxFQUFFLEVBQUUsR0FBRyxFQUFFO1lBQ2pELFFBQS9ELFNBQVMsS0FBSyxHQUFHLEtBQUssSUFBTyxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsTUFBTSxFQUFFLFNBQVcsS0FBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEdBQUcsS0FBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFO1lBQzVDLFFBQS9ELFNBQVMsS0FBSyxHQUFHLEtBQUssSUFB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
