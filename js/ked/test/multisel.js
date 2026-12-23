var toExport = {}
var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var bg, colors, copy, count, edit, editor, field, i, input, kids, leaf, main, node, over, paste, picker, rows, scales, seen, sheenode, sheetree, shown, size, spot, state, there, tint, vt, xs, ys

import kxk from "../../kxk.js"
let post = kxk.post
let clip = kxk.clip

import harness from "../util/harness.js"

import layout from "../edit/tool/layout.js"

import vterm from "../view/screen/vterm.js"

import theme from "../theme/theme.js"

editor = ked.editor
state = editor.state
sheetree = ked.funcol.sheeditor.sheetree

async function loadSheet (name)
{
    await ked.load(`files/sheet/${name}.sheet`)
    return ked.arrange()
}

function name (node)
{
    var _15_26_, _15_40_

    return ((_15_26_=node.label) != null ? _15_26_ : ((_15_40_=node.syntax) != null ? _15_40_ : ((node.bg === '#222222' ? 'bg' : null))))
}

function find (label, node = state.rectree)
{
    var child, found, _18_31_

    if (name(node) === label)
    {
        return node
    }
    var list = ((_18_31_=node.children) != null ? _18_31_ : [])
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
        await loadSheet('multi')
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
        compare(state.mainCursor(),[3,4])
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
        compare(state.mainCursor(),[33,5])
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
        compare([tint('one'),tint('two')],[theme.sheetree.selected,theme.sheetree.selected])
        compare((tint('three') === theme.sheetree.selected),false)
        compare(tint('md'),theme.sheetree.main)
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
    await section("the tree keeps showing the loaded node on hover", async function ()
    {
        over = function (n)
        {
            var row

            row = sheetree.fuzzied.indexOf(find(n)) - sheetree.state.s.view[1]
            return ked.move(sheetree.cells.x + 6,sheetree.cells.y + row)
        }
        leaf('two')
        ked.move(editor.cells.x + 40,editor.cells.y + 8)
        compare(tint('two'),theme.sheetree.main)
        compare(frames(),1)
        over('three')
        compare([tint('two'),tint('three')],[theme.sheetree.main,theme.sheetree.hover])
        compare(name(sheetree.current()),'three')
        compare(frames(),2)
        ked.focus(editor)
        compare(name(sheetree.current()),'two')
        compare((tint('three') === theme.sheetree.hover),false)
        compare(frames(),1)
        over('three')
        over('two')
        compare(tint('two'),theme.sheetree.main)
        compare((tint('three') === theme.sheetree.hover),false)
        leaf('md',{alt:true})
        over('one')
        compare([tint('md'),tint('two'),tint('one')],[theme.sheetree.main,theme.sheetree.selected,theme.sheetree.hover])
        over('two')
        compare(tint('two'),theme.sheetree.hover)
        ked.move(editor.cells.x + 40,editor.cells.y + 8)
        ked.key('esc')
    })
    await section("tree keys act on the main node, not the hovered", async function ()
    {
        copy = clip.copy
        paste = clip.paste
        clip.copy = function (text)
        {
            return clip.text = text
        }
        clip.paste = function ()
        {
            return clip.text
        }
        count = function (names)
        {
            return names.map(function (n)
            {
                return sheetree.fuzzied.filter(function (i)
                {
                    return name(i) === n
                }).length
            })
        }
        leaf('two')
        over('three')
        compare(ked.focusName,sheetree.name)
        ked.key('cmd+c')
        ked.key('cmd+v')
        compare(count(['two','three']),[2,1])
        ked.key('cmd+z')
        compare(count(['two','three']),[1,1])
        leaf('two')
        over('three')
        ked.key('backspace')
        compare(count(['two','three']),[0,1])
        ked.key('cmd+z')
        leaf('two')
        leaf('md',{alt:true})
        over('one')
        ked.key('backspace')
        compare(count(['two','md','one']),[0,0,1])
        ked.key('cmd+z')
        compare(count(['two','md','one']),[1,1,1])
        clip.copy = copy
        clip.paste = paste
        ked.move(editor.cells.x + 40,editor.cells.y + 8)
        ked.key('esc')
    })
    await section("an added node becomes the main one", async function ()
    {
        main = function ()
        {
            return [name(state.cursorSheetNode()),name(sheetree.current())]
        }
        at(3,1)
        alt(13,1)
        compare(main(),['two','two'])
        leaf('md',{alt:true})
        compare(main(),['md','md'])
        compare(picked(),['one','two','md'])
        alt(3,1)
        compare(main(),['md','md'])
        compare(picked(),['two','md'])
        ked.key('esc')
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
        compare(field('text').current(),'two')
        compare((field('s') != null),false)
        ked.type('7',field('y'))
        compare(spot(['one','two']),[[2,7],[12,7]])
        ked.type('hey',field('text'))
        compare(picked(),['hey','hey'])
    })
    await section("moving keeps a cursor selection in staggered nodes", async function ()
    {
        await loadSheet('staggered')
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
                var _439_64_

                return [((_439_64_=find(n).scale) != null ? _439_64_ : 1),find(n).w,find(n).h]
            })
        }
        await loadSheet('scaled')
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
        ked.key('ctrl+alt+backspace')
        compare(there(),[false,false,false])
        compare(picked(),[])
        ked.key('cmd+z')
        compare(there(),[true,true,true])
        at(3,5)
        leaf('kode',{alt:true})
        leaf('md',{alt:true})
        ked.focus(sheetree)
        ked.key('backspace')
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
        ked.key('ctrl+alt+backspace')
        compare(there(),[false,false,true])
        compare(state.s.cursors.length,1)
        compare(picked(),[])
    })
    await section("copy and paste take all selected nodes", async function ()
    {
        copy = clip.copy
        paste = clip.paste
        clip.copy = function (text)
        {
            return clip.text = text
        }
        clip.paste = function ()
        {
            return clip.text
        }
        bg = function ()
        {
            return state.rectree.children[0]
        }
        kids = function ()
        {
            var _499_34_

            return (((_499_34_=bg().children) != null ? _499_34_ : [])).map(name)
        }
        xs = function ()
        {
            return bg().children.map(function (n)
            {
                return n.x
            })
        }
        ys = function ()
        {
            return bg().children.map(function (n)
            {
                return n.y
            })
        }
        ked.key('cmd+z')
        at(3,5)
        leaf('kode',{alt:true})
        leaf('md',{alt:true})
        ked.focus(sheetree)
        ked.key('cmd+c')
        ked.key('cmd+v')
        compare(kids(),['kode','md','kode','md','c','c'])
        compare((state.selectedSheetNodes()[0] === bg().children[2]),true)
        compare(picked(),['kode','md','c'])
        compare(xs(),[2,2,3,3,3,2])
        compare(ys(),[1,3,2,4,6,5])
        ked.focus(editor)
        ked.key('ctrl+alt+right')
        compare(xs(),[2,2,4,4,4,2])
        ked.key('cmd+z')
        ked.key('cmd+z')
        compare(kids(),['kode','md','c'])
        at(3,5)
        leaf('kode',{alt:true})
        leaf('md',{alt:true})
        ked.focus(sheetree)
        ked.key('cmd+x')
        compare(kids(),[])
        ked.key('cmd+v')
        compare(kids(),['kode','md','c'])
        clip.text = JSON.stringify({sheenode:layout.dataNode(find('kode'))})
        leaf('md')
        ked.focus(sheetree)
        ked.key('cmd+v')
        compare(kids(),['kode','md','kode','c'])
        clip.copy = copy
        clip.paste = paste
    })
    await section("the editor deletes any node under the cursor", async function ()
    {
        ked.funcol.close()
        at(3,5)
        ked.key('ctrl+alt+delete')
        compare((find('c') != null),false)
        ked.key('cmd+z')
        compare((find('c') != null),true)
    })
    await section("mixed selections keep rows and edit shared args", async function ()
    {
        if (!ked.funcol.visible())
        {
            ked.key('alt+cmd+]')
        }
        await loadSheet('nodes')
        node = ked.funcol.sheeditor.sheenode
        kids = function ()
        {
            return state.rectree.children[0].children
        }
        input = function (n)
        {
            return node.focusRing.find(function (i)
            {
                return i.name.endsWith(`_${n}`)
            })
        }
        edit = function (n, text)
        {
            ked.focus(sheetree)
            ked.key('tab')
            for (i = 0; i < node.focusRing.length; i++)
            {
                if (ked.focusName === input(n).name)
                {
                    break
                }
                ked.key('down')
            }
            return ked.type(text)
        }
        at(3,6)
        rows = sheetree.cells.rows
        alt(31,6)
        compare(sheetree.cells.rows,rows)
        compare([(input('text') != null),(input('max') != null)],[true,false])
        edit('text','hi')
        compare([kids()[2].label,kids()[3].input],['hi','hi'])
        at(45,3)
        at(3,1)
        ked.key('esc')
        rows = sheetree.cells.rows
        alt(3,6)
        compare(picked(),['kode','hi'])
        compare(sheetree.cells.rows,rows)
        compare([(input('text') != null),(input('syntax') != null)],[false,false])
        alt(31,1)
        compare([(input('text') != null),(input('syntax') != null)],[false,false])
        alt(3,6)
        compare([(input('text') != null),(input('syntax') != null)],[true,true])
        compare(sheetree.cells.rows,rows)
        compare(picked(),['kode','md'])
        at(3,1)
        compare(picked(),[])
        ked.key('esc')
    })
    await section("cleanup", async function ()
    {
        ked.cleanup()
    })
}
toExport["multisel"]._section_ = true
toExport["multisel"]._slow_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXVsdGlzZWwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvbXVsdGlzZWwua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBVSxVQUFBO0lBQVc7SUFBSzs7T0FDTCxjQUFkOztPQUNjLGFBQVQ7O09BQ1MsWUFBUjs7T0FDUSxZQUFkOztBQUVQLFNBQVcsSUFBSTtBQUNmLFFBQVcsT0FBTztBQUNsQixXQUFXLElBQUksT0FBTyxVQUFVOztlQUVoQyxXQUFZOztVQUNOLElBQUksb0JBQW9CO1dBQzFCLElBQUk7OztTQUVSLE1BQU87Ozs7cUJBQVEsS0FBSyxxQ0FBUSxLQUFLLDhCQUFVLEtBQUssT0FBTSxZQUFZLE9BQU87OztTQUN6RSxNQUFRLE9BQU0sT0FBSyxNQUFNOzs7O1FBQ1gsS0FBSyxVQUFTOztlQUF0Qjs7eUJBQ1csS0FBSzs7O1FBQWQ7WUFDRyxRQUFRLEtBQUssTUFBTTs7bUJBQVU7Ozs7O1NBRXhDOztXQUFZLE1BQU0scUJBQXFCLElBQUk7OztTQUMzQyxJQUFTLEdBQUU7O1dBQUssSUFBSSxNQUFNLElBQUUsT0FBTyxNQUFNLEVBQUUsSUFBRSxPQUFPLE1BQU07OztTQUMxRCxPQUFTLEdBQUU7O1dBQUssSUFBSSxNQUFNLElBQUUsT0FBTyxNQUFNLEVBQUUsSUFBRSxPQUFPLE1BQU0sRUFBRSxHQUFFLE1BQU07OztTQUNwRSxLQUFTLEdBQUU7O1dBQUssSUFBSSxNQUFNLElBQUUsT0FBTyxNQUFNLEVBQUUsSUFBRSxPQUFPLE1BQU0sRUFBRSxHQUFFLElBQUk7O0FBRWxFLFNBQVcsTUFBTSxFQUFFO0FBQ25CLE9BQU87O1NBQ1A7O0lBQ0ksSUFBSTtJQUNKLElBQUksRUFBRSxJQUFJLE1BQU0sTUFBTSxLQUFLLElBQUksTUFBTSxjQUFjLGNBQUs7O2VBQVEsR0FBRyxlQUFlOztJQUNsRixPQUFPLElBQUksRUFBRSxJQUFJO1dBQ2pCLEdBQUcsYUFBYSxpQkFBUTs7ZUFBTSxJQUFJLEVBQUUsU0FBUyxFQUFFLE9BQU07T0FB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
