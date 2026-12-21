var toExport = {}
var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var colors, editor, field, i, leaf, picker, scales, seen, sheenode, sheetree, shown, size, spot, state, there, tint, vt

import kxk from "../../kxk.js"
let post = kxk.post

import harness from "../util/harness.js"

import vterm from "../view/screen/vterm.js"

import theme from "../theme/theme.js"

editor = ked.editor
state = editor.state
sheetree = ked.funcol.sheeditor.sheetree

async function loadSheet ()
{
    return await ked.load('files/sheet/multi.sheet')
}

function name (node)
{
    var _12_26_, _12_40_

    return ((_12_26_=node.label) != null ? _12_26_ : ((_12_40_=node.syntax) != null ? _12_40_ : ((node.bg === '#222222' ? 'bg' : null))))
}

function find (label, node = state.rectree)
{
    var child, found, _15_31_

    if (name(node) === label)
    {
        return node
    }
    var list = ((_15_31_=node.children) != null ? _15_31_ : [])
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        child = list[_a_]
        if (found = find(label,child))
        {
            return found
        }
    }
}

function picked ()
{
    return state.selectedSheetNodes().map(name)
}

function at (x, y)
{
    return ked.click(x + editor.cells.x,y + editor.cells.y)
}

function shift (x, y)
{
    return ked.click(x + editor.cells.x,y + editor.cells.y,1,{shift:true})
}

function alt (x, y)
{
    return ked.click(x + editor.cells.x,y + editor.cells.y,1,{alt:true})
}
vt = new vterm(0,0)
seen = 0

function frames ()
{
    ked.draw()
    ked.t.out.slice(seen).join('').split(/(?=\x1b_G)/).map(function (cmd)
    {
        return vt.feedPlacements(cmd)
    })
    seen = ked.t.out.length
    return vt.placements().filter(function (p)
    {
        return ked.t.imgNames[p.i] === 'cellrect'
    }).length / 4
}
toExport["multisel"] = async function ()
{
    await section("the state keeps several selected nodes", async function ()
    {
        await loadSheet()
        compare(picked(),[])
        state.selectSheetNodes([find('one'),find('two'),find('one'),null])
        compare(picked(),['one','two'])
        state.selectSheetNodes([find('three')])
        compare(picked(),[])
        at(3,1)
        state.toggleSheetNode(find('three'))
        compare(picked(),['one','three'])
        state.toggleSheetNode(find('inner'))
        compare(picked(),['one','three','inner'])
        state.toggleSheetNode(find('three'))
        compare(picked(),['one','inner'])
        state.toggleSheetNode(find('one'))
        compare(picked(),[])
        compare(name(state.cursorSheetNode()),'inner')
        state.toggleSheetNode(find('two'))
        compare(picked(),['inner','two'])
        at(3,1)
        compare(picked(),[])
    })
    await section("the selection survives undo", async function ()
    {
        state.selectSheetNodes([find('one'),find('inner')])
        ked.key('ctrl+alt+right')
        ked.key('cmd+z')
        compare(picked(),['one','inner'])
        compare(state.selectedSheetNodes().map(function (n)
        {
            return n === find(name(n))
        }),[true,true])
    })
    await section("selected nodes show their cell rects", async function ()
    {
        at(3,1)
        compare(frames(),1)
        state.selectSheetNodes([find('one'),find('two'),find('inner')])
        compare(frames(),3)
        state.clearSheetSelection()
        compare(frames(),1)
        at(3,4)
        compare(frames(),1)
        ked.key('esc')
        state.selectSheetNodes([find('md'),find('one'),find('two')])
        compare(frames(),3)
        ked.key('return')
        compare(picked(),[])
        compare(frames(),1)
        ked.key('esc')
    })
    await section("the selection follows the cursors", async function ()
    {
        at(3,1)
        for (i = 0; i < 3; i++)
        {
            ked.key('cmd+down')
        }
        compare(picked(),['md','one'])
        compare(frames(),2)
        for (i = 0; i < 10; i++)
        {
            ked.key('right')
        }
        compare(picked(),['md','two'])
        ked.key('esc')
        compare(picked(),[])
        compare(frames(),1)
        state.toggleSheetNode(find('three'))
        ked.key('left')
        compare(picked(),['md','three'])
    })
    await section("shift clicks toggle nodes", async function ()
    {
        at(3,1)
        shift(13,1)
        compare(picked(),['one','two'])
        shift(3,4)
        compare(picked(),['one','two','md'])
        compare(frames(),3)
        compare(ked.focusName,editor.name)
        shift(13,1)
        compare(picked(),['one','md'])
        compare(state.mainCursor(),[3,1])
        shift(3,1)
        compare(picked(),[])
        compare(name(state.cursorSheetNode()),'md')
        at(23,1)
        shift(32,5)
        compare(picked(),['three','inner'])
        alt(13,1)
        compare(picked(),['three','inner','two'])
        alt(32,5)
        compare(picked(),['three','two'])
        compare(state.s.cursors.length,1)
        at(23,1)
        compare(picked(),[])
    })
    await section("ctrl+alt+arrows move all selected nodes", async function ()
    {
        spot = function (names)
        {
            return names.map(function (n)
            {
                return [find(n).x,find(n).y]
            })
        }
        at(3,1)
        shift(13,1)
        shift(32,5)
        ked.key('ctrl+alt+right')
        compare(spot(['one','two','inner']),[[3,1],[13,1],[2,1]])
        compare(picked(),['one','two','inner'])
        compare(frames(),3)
        compare(state.mainCursor(),[4,1])
        ked.key('cmd+z')
        compare(spot(['one','two','inner']),[[2,1],[12,1],[1,1]])
        at(3,1)
        shift(3,4)
        for (i = 0; i < 2; i++)
        {
            ked.key('ctrl+alt+up')
        }
        compare(spot(['one','md']),[[2,0],[2,3]])
        ked.key('cmd+z')
        compare(spot(['one','md']),[[2,1],[2,4]])
        at(3,1)
        for (i = 0; i < 3; i++)
        {
            ked.key('cmd+down')
        }
        for (i = 0; i < 2; i++)
        {
            ked.key('ctrl+alt+right')
        }
        compare(spot(['one','md']),[[4,1],[4,4]])
        compare(picked(),['md','one'])
        compare(state.s.cursors,[[5,1],[5,2],[5,3],[5,4]])
        ked.key('cmd+z')
        ked.key('cmd+z')
        at(3,1)
        for (i = 0; i < 14; i++)
        {
            ked.key('ctrl+alt+right')
        }
        compare(spot(['one','two']),[[16,1],[12,1]])
        compare(name(state.cursorSheetNode()),'one')
        compare(name(sheetree.current()),'one')
        for (i = 0; i < 3; i++)
        {
            ked.key('cmd+z')
        }
        ked.key('ctrl+alt+right')
        compare(spot(['one','two']),[[14,1],[12,1]])
        for (i = 0; i < 12; i++)
        {
            ked.key('cmd+z')
        }
        compare(spot(['one','two']),[[2,1],[12,1]])
        at(3,1)
        for (i = 0; i < 3; i++)
        {
            ked.key('cmd+down')
        }
        for (i = 0; i < 14; i++)
        {
            ked.key('ctrl+alt+right')
        }
        compare(spot(['one','two','md']),[[16,1],[12,1],[16,4]])
        compare(picked(),['md','one'])
        for (i = 0; i < 14; i++)
        {
            ked.key('cmd+z')
        }
        compare(spot(['one','md']),[[2,1],[2,4]])
        at(31,4)
        shift(32,5)
        ked.key('ctrl+alt+right')
        compare(spot(['bg','inner']),[[31,4],[1,1]])
    })
    await section("the tree shows the selected nodes", async function ()
    {
        if (!ked.funcol.visible())
        {
            ked.key('alt+cmd+]')
        }
        tint = function (n)
        {
            var row, title

            ked.draw()
            row = sheetree.fuzzied.indexOf(find(n))
            title = sheetree.fuzzied[row].title
            return sheetree.cells.get_bg(title.length - title.trimStart().length + 2,row - sheetree.state.s.view[1])
        }
        at(3,1)
        shift(13,1)
        shift(3,4)
        compare([tint('two'),tint('md')],[theme.sheetree.selected,theme.sheetree.selected])
        compare((tint('three') === theme.sheetree.selected),false)
        compare((tint('one') === theme.sheetree.selected),false)
        at(23,1)
        compare((tint('two') === theme.sheetree.selected),false)
    })
    await section("shift clicks in the tree toggle nodes", async function ()
    {
        leaf = function (n, mod = {})
        {
            var row

            row = sheetree.fuzzied.indexOf(find(n)) - sheetree.state.s.view[1]
            return ked.click(sheetree.cells.x + 6,sheetree.cells.y + row,1,mod)
        }
        at(3,1)
        leaf('two',{shift:true})
        leaf('md',{shift:true})
        compare(picked(),['one','two','md'])
        compare(frames(),3)
        leaf('two',{shift:true})
        compare(picked(),['one','md'])
        leaf('two',{alt:true})
        compare(picked(),['one','md','two'])
        leaf('md',{alt:true})
        compare(picked(),['one','two'])
        leaf('three')
        compare(picked(),[])
        compare(name(state.cursorSheetNode()),'three')
        leaf('two',{shift:true})
        compare(picked(),['three','two'])
        ked.focus(sheetree)
        ked.key('down')
        compare(picked(),[])
    })
    await section("the colorpicker colors all selected nodes", async function ()
    {
        picker = ked.funcol.colorpicker
        colors = function ()
        {
            return ['one','two','md'].map(function (n)
            {
                return [find(n).fg,find(n).bg]
            })
        }
        at(3,1)
        shift(13,1)
        shift(3,4)
        ked.key('alt+c')
        ked.key('cmd+a',picker.red)
        ked.type('0')
        compare(colors(),[['#00ffff',undefined],['#00ffff','#333333'],['#00ffff',undefined]])
        compare(picked(),['one','two','md'])
        picker.hide()
        ked.focus(editor)
        ked.key('cmd+z')
        compare(colors(),[['#ffffff',undefined],[undefined,'#333333'],[undefined,undefined]])
    })
    await section("the node editor edits all selected nodes", async function ()
    {
        sheenode = ked.funcol.sheeditor.sheenode
        field = function (n)
        {
            return sheenode.focusRing.find(function (i)
            {
                return i.name.endsWith(`_${n}`)
            })
        }
        at(3,1)
        shift(3,4)
        compare((field('text') != null),false)
        compare((field('s') != null),true)
        ked.type('2',field('s'))
        compare([find('md').scale,(find('one').scale != null)],[2,false])
        at(3,1)
        shift(13,1)
        compare(field('text').current(),'one')
        compare((field('s') != null),false)
        ked.type('7',field('y'))
        compare(spot(['one','two']),[[2,7],[12,7]])
        ked.type('hey',field('text'))
        compare(picked(),['hey','hey'])
    })
    await section("moving keeps a cursor selection in staggered nodes", async function ()
    {
        await ked.load('files/sheet/staggered.sheet')
        at(2,1)
        for (i = 0; i < 4; i++)
        {
            ked.key('cmd+down')
        }
        compare(picked(),['five','one'])
        shown = []
        seen = function (rect)
        {
            return shown.push(rect)
        }
        post.on('cells.rect',seen)
        for (i = 0; i < 3; i++)
        {
            ked.key('ctrl+alt+right')
        }
        post.removeListener('cells.rect',seen)
        compare(picked(),['five','one'])
        compare(spot(['one','two','three','five']),[[5,1],[3,2],[4,3],[5,5]])
        compare(shown.some(function (rect)
        {
            return _k_.eql(rect, state.rectree.children[0].rect.abs)
        }),false)
    })
    await section("resizing changes all selected nodes", async function ()
    {
        size = function (names)
        {
            return names.map(function (n)
            {
                return [find(n).w,find(n).h]
            })
        }
        for (i = 0; i < 3; i++)
        {
            ked.key('cmd+z')
        }
        at(2,1)
        for (i = 0; i < 4; i++)
        {
            ked.key('cmd+down')
        }
        for (i = 0; i < 2; i++)
        {
            ked.key('ctrl+alt+.')
        }
        ked.key("ctrl+alt+'")
        compare(size(['one','five','two']),[[8,2],[8,2],[6,1]])
        compare(picked(),['five','one'])
        compare(state.s.cursors.length,5)
        ked.key('cmd+z')
        compare(size(['one','five']),[[8,1],[8,1]])
        at(3,1)
        alt(6,4)
        for (i = 0; i < 7; i++)
        {
            ked.key('ctrl+alt+,')
        }
        compare(size(['one','four']),[[3,1],[1,1]])
    })
    await section("scaling changes all selected nodes that scale", async function ()
    {
        scales = function ()
        {
            return ['kode','md','c'].map(function (n)
            {
                var _344_64_

                return [((_344_64_=find(n).scale) != null ? _344_64_ : 1),find(n).w,find(n).h]
            })
        }
        await ked.load('files/sheet/scaled.sheet')
        at(3,5)
        alt(3,1)
        alt(3,3)
        ked.key('shift+alt+=')
        compare(scales(),[[2,12,2],[2,12,2],[1,6,1]])
        compare(picked(),['c','kode','md'])
        ked.key('shift+alt+=')
        ked.key('cmd+z')
        compare(scales(),[[2,12,2],[2,12,2],[1,6,1]])
        ked.key('shift+alt+0')
        compare(scales(),[[1,6,1],[1,6,1],[1,6,1]])
        compare(picked(),['c','kode','md'])
    })
    await section("deleting removes all selected nodes", async function ()
    {
        there = function ()
        {
            return ['kode','md','c'].map(function (n)
            {
                return (find(n) != null)
            })
        }
        at(3,5)
        alt(3,1)
        alt(3,3)
        ked.key('ctrl+alt+delete')
        compare(there(),[false,false,false])
        compare(picked(),[])
        ked.key('cmd+z')
        compare(there(),[true,true,true])
        at(3,5)
        leaf('kode',{alt:true})
        leaf('md',{alt:true})
        ked.focus(sheetree)
        ked.key('delete')
        compare(there(),[false,false,false])
        ked.focus(editor)
        ked.key('cmd+z')
        compare(there(),[true,true,true])
        at(3,1)
        ked.key('esc')
        for (i = 0; i < 2; i++)
        {
            ked.key('cmd+down')
        }
        ked.key('ctrl+alt+delete')
        compare(there(),[false,false,true])
        compare(state.s.cursors.length,1)
        compare(picked(),[])
    })
    await section("cleanup", async function ()
    {
        ked.cleanup()
    })
}
toExport["multisel"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXVsdGlzZWwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbXVsdGlzZWwua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVc7O09BQ0EsY0FBZDs7T0FDYyxZQUFSOztPQUNRLFlBQWQ7O0FBRVAsU0FBVyxJQUFJO0FBQ2YsUUFBVyxPQUFPO0FBQ2xCLFdBQVcsSUFBSSxPQUFPLFVBQVU7O2VBRWhDOztpQkFBa0IsSUFBSSxLQUFLOzs7U0FFM0IsTUFBTzs7OztxQkFBUSxLQUFLLHFDQUFRLEtBQUssOEJBQVUsS0FBSyxPQUFNLFlBQVksT0FBTzs7O1NBQ3pFLE1BQVEsT0FBTSxPQUFLLE1BQU07Ozs7UUFDWCxLQUFLLFVBQVM7O2VBQXRCOzt5QkFDVyxLQUFLOzs7UUFBZDtZQUNHLFFBQVEsS0FBSyxNQUFNOzttQkFBVTs7Ozs7U0FFeEM7O1dBQVksTUFBTSxxQkFBcUIsSUFBSTs7O1NBQzNDLElBQVMsR0FBRTs7V0FBSyxJQUFJLE1BQU0sSUFBRSxPQUFPLE1BQU0sRUFBRSxJQUFFLE9BQU8sTUFBTTs7O1NBQzFELE9BQVMsR0FBRTs7V0FBSyxJQUFJLE1BQU0sSUFBRSxPQUFPLE1BQU0sRUFBRSxJQUFFLE9BQU8sTUFBTSxFQUFFLEdBQUUsTUFBTTs7O1NBQ3BFLEtBQVMsR0FBRTs7V0FBSyxJQUFJLE1BQU0sSUFBRSxPQUFPLE1BQU0sRUFBRSxJQUFFLE9BQU8sTUFBTSxFQUFFLEdBQUUsSUFBSTs7QUFFbEUsU0FBVyxNQUFNLEVBQUU7QUFDbkIsT0FBTzs7U0FDUDs7SUFDSSxJQUFJO0lBQ0osSUFBSSxFQUFFLElBQUksTUFBTSxNQUFNLEtBQUssSUFBSSxNQUFNLGNBQWMsY0FBSzs7ZUFBUSxHQUFHLGVBQWU7O0lBQ2xGLE9BQU8sSUFBSSxFQUFFLElBQUk7V0FDakIsR0FBRyxhQUFhLGlCQUFROztlQUFNLElBQUksRUFBRSxTQUFTLEVBQUUsT0FBTTtPQUFZLFNBQVM7Ozs7OztjQU1wRTtRQUVPLFFBQVQ7UUFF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
