var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var a, all, b, before, c, check, clippo, cols, copied, corners, cps, draw, drawn, editor, full, hexbg, info, key, L, mat, matrix, mk, n1bg, n2bg, n3bg, R, row, s, setup, state, typed, uni, unikoview, w, x

import clip from "../../kxk/clip.js"
import kseg from "../../kxk/kseg.js"
import post from "../../kxk/post.js"

import detector from "../util/detector.js"
import harness from "../util/harness.js"

import bubbles from "../view/base/bubbles.js"

import uniko from "../view/colmns/uniko.js"

import theme from "../theme/theme.js"

editor = ked.editor
setup = editor.setup
state = editor.state
clippo = ked.clippo
unikoview = ked.funcol.uniko
matrix = unikoview.matrix
info = unikoview.info

key = function (view, combo, char = '')
{
    return view.onKey(combo,{type:'press',combo:combo,char:char})
}

typed = function (view, text)
{
    var ch

    var list = _k_.list(text.split(''))
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        ch = list[_a_]
        key(view,ch,ch)
    }
}

mk = function (history, current)
{
    clippo.hide()
    setup({layout:[0,0,80,20],hide:'mapscr',lines:['start'],mc:[0,0]})
    clippo.readClipboard = function ()
    {
        return current
    }
    return clippo.history = history
}

uni = function (rows = 16)
{
    unikoview.hide()
    setup({layout:[0,0,80,24],hide:'mapscr',lines:['abc'],mc:[1,0]})
    unikoview.layout(0,0,60,rows)
    return unikoview.show()
}

mat = function (cols, rows)
{
    ked.screen.init()
    matrix.layout(0,0,cols,rows)
    return matrix.setItems([])
}
toExport["clippo"] = async function ()
{
    await section("entries", async function ()
    {
        mk(['older','current','oldest'],'current')
        clippo.show()
        compare(clippo.history,['current','older','oldest'])
        compare(clippo.choices.currentIndex(),0)
        compare(clippo.choices.hasFocus(),true)
        compare(clippo.choices.state.s.selections,[])
        mk(['one\ntwo','old'],'new')
        clippo.show()
        compare(clippo.choices.state.s.lines.map(function (line)
        {
            return kseg.str(line)
        }),['','new','','one','two','','old'])
        compare(clippo.dividerRows,[0,2,5])
        compare(clippo.entryStart,[0,2,5])
        mk(['const greet = (name) => name',"use ../../kxk ▪ post"],'current')
        clippo.show()
        compare(clippo.choices.state.syntax.getClasses(3)[0],'keyword')
        clippo.hide()
    })
    await section("navigation", async function ()
    {
        mk(['new','middle','old'],'new')
        clippo.show()
        key(clippo,'down')
        compare(clippo.choices.currentIndex(),clippo.entryStart[1])
        key(clippo,'up')
        compare(clippo.choices.currentIndex(),clippo.entryStart[0])
        key(clippo,'alt+.')
        compare(clippo.choices.currentIndex(),clippo.entryStart[1])
        key(clippo,'alt+.')
        compare(clippo.choices.currentIndex(),clippo.entryStart[2])
        key(clippo,'alt+,')
        compare(clippo.choices.currentIndex(),clippo.entryStart[1])
        clippo.hide()
    })
    await section("search", async function ()
    {
        mk(['one'],'one')
        clippo.show()
        compare(clippo.choices.hasFocus(),true)
        key(clippo,'tab')
        compare(clippo.input.hasFocus(),true)
        key(clippo,'tab')
        compare(clippo.choices.hasFocus(),true)
        mk(['alpha','beta','alphabet'],'gamma')
        clippo.show()
        key(clippo,'tab')
        typed(clippo,'alpha')
        compare(clippo.matchEntries,[1,3])
        compare(clippo.choices.currentIndex(),clippo.entryStart[1])
        key(clippo,'down')
        compare(clippo.choices.currentIndex(),clippo.entryStart[3])
        key(clippo,'up')
        compare(clippo.choices.currentIndex(),clippo.entryStart[1])
        clippo.hide()
    })
    await section("insert", async function ()
    {
        mk(['hello'],'hello')
        clippo.show()
        key(clippo,'return')
        compare(clippo.hidden(),true)
        compare(kseg.str(state.s.lines),'hellostart')
        compare(editor.hasFocus(),true)
        mk(['hello'],'hello')
        clippo.show()
        key(clippo,'space')
        compare(clippo.hidden(),false)
        compare(kseg.str(state.s.lines),'hellostart')
        mk(['alpha','beta','alphabet'],'gamma')
        clippo.show()
        key(clippo,'tab')
        typed(clippo,'alpha')
        key(clippo,'down')
        key(clippo,'return')
        compare(clippo.hidden(),true)
        compare(kseg.str(state.s.lines),'alphabetstart')
        clippo.hide()
    })
}
toExport["clippo"]._section_ = true
toExport["detector"] = async function ()
{
    await section("languages", async function ()
    {
        compare(detector.detectExt(''),'kode')
        compare(detector.detectExt('ordinary words only'),'kode')
        compare(detector.detectExt('{\n  "name": "kodi",\n  "ok": true\n}'),'json')
        compare(detector.detectExt("log 'hello'"),'kode')
        compare(detector.detectExt("use ../../kxk ▪ post\nlog 'hi'"),'kode')
        compare(detector.detectExt('function foo() { const x = 1; return x; }'),'js')
        compare(detector.detectExt('async function load() { await fetch(url) }'),'js')
        compare(detector.detectExt('const greet = (name) => console.log(name)'),'js')
        compare(detector.detectExt('function f() {\n  return 1;\n}'),'js')
        compare(detector.detectExt('console.log("hi")'),'js')
        compare(detector.detectExt('interface Foo { readonly name: string }'),'ts')
        compare(detector.detectExt('const x: number = 1'),'ts')
        compare(detector.detectExt('def greet(name):\n    print(name)'),'py')
        compare(detector.detectExt('class Foo:\n    def __init__(self):\n        self.x = 1'),'py')
        compare(detector.detectExt('for f in *.txt; do cat "$f"; done'),'sh')
        compare(detector.detectExt('#!/bin/bash\necho "$HOME" | grep home'),'sh')
        compare(detector.detectExt('#!/usr/bin/fish\nset x 1'),'fish')
        compare(detector.detectExt('pub fn main() void { var x: u32 = 1; }'),'zig')
        compare(detector.detectExt('const std = @import("std");'),'zig')
        compare(detector.detectExt('#include <stdio.h>\nint main(void) { return 0; }'),'c')
        compare(detector.detectExt('template <typename T>\nclass Foo { public: T x; };'),'cpp')
        compare(detector.detectExt('@interface Foo : NSObject\n@end'),'mm')
        compare(detector.detectExt('proc greet(name: string): string =\n  echo name'),'nim')
        compare(detector.detectExt('func greet(name: String) -> String { return name }'),'swift')
        compare(detector.detectExt('using System;\nclass Program { static void Main() { Console.WriteLine("hi"); } }'),'cs')
        compare(detector.detectExt('local x = 1\nprint(x)'),'lua')
        compare(detector.detectExt('function foo()\n  return 1\nend'),'lua')
        compare(detector.detectExt('unless x then y else z'),'coffee')
        compare(detector.detectExt('x = -> 42'),'coffee')
        compare(detector.detectExt('<div class="foo">hello</div>'),'html')
        compare(detector.detectExt('<!DOCTYPE html>\n<html><body><p>hi</p></body></html>'),'html')
        compare(detector.detectExt('body { color: #fff; margin: 0; }'),'css')
        compare(detector.detectExt('body\n  color #fff\n  margin 0'),'styl')
        compare(detector.detectExt('$color: red;\n.foo { color: $color; }'),'scss')
        compare(detector.detectExt('<svg viewBox="0 0 10 10"><circle r="4"/></svg>'),'svg')
        compare(detector.detectExt('# heading\nsome **bold** text'),'md')
        compare(detector.detectExt('name: foo\nitems:\n  - a\n  - b'),'yml')
        compare(detector.detectExt('[user]\n\tname = Foo\n\temail = a@b.c'),'ini')
        compare(detector.detectExt('key = value'),'ini')
        compare(detector.detectExt('<?xml version="1.0"?><plist><dict><key>a</key></dict></plist>'),'plist')
        compare(detector.detectExt('file     = dirent.name'),'kode')
        compare(detector.detectExt('this["onFileChange"] = this["onFileChange"].bind(this)'),'js')
        compare(detector.detectExt('let slash = kxk.slash'),'js')
        compare(detector.detectExt('let kstr = kxk.kstr'),'js')
        compare(detector.detectExt('GtkWidget* window = nullptr;'),'cpp')
        compare(detector.detectExt('static JsonNode* node_null ()\n{\n    return json_node_new(JSON_NODE_NULL);\n}'),'cpp')
        compare(detector.detectExt('return json_node_new(JSON_NODE_NULL);'),'cpp')
        compare(detector.detectExt('return foo();'),'kode')
        compare(detector.detectExt('{'),'kode')
    })
}
toExport["detector"]._section_ = true
toExport["uniko"] = async function ()
{
    await section("filter", async function ()
    {
        uni()
        all = matrix.numItems()
        unikoview.filter('GREEK')
        compare(matrix.numItems() > 0,true)
        unikoview.filter('sqrt')
        unikoview.filter('')
        compare(matrix.numItems(),all)
        unikoview.hide()
    })
    await section("ranges and sets", async function ()
    {
        cps = function (fc, n)
        {
            return (function() { var r = []; for (var i = fc; i < fc + n; i++){ r.push(i); } return r; }).apply(this).map(function (c)
            {
                return String.fromCodePoint(c)
            })
        }
        corners = ['◜','◝','◞','◟']
        compare(uniko.parse('◜◝◞◟'),corners)
        compare(uniko.parse('◜+3'),corners)
        compare(uniko.parse('◜-◟'),corners)
        compare(uniko.parse('◟-◜'),corners)
        compare(uniko.parse('  ◜  ◝◞   ◟ '),corners)
        compare(uniko.parse('◜   +   3'),corners)
        compare(uniko.parse('◜  -  ◟'),corners)
        compare(uniko.parse('25ef 0x25cc'),['◯','◌'])
        compare(uniko.parse('25EF   0X25CC'),['◯','◌'])
        compare(uniko.parse('0x25ef+3'),cps(0x25ef,4))
        compare(uniko.parse('0x25ef  +  3'),cps(0x25ef,4))
        compare(uniko.parse('25ef-25fa'),cps(0x25ef,12))
        compare(uniko.parse('25ef - 0x25fa'),cps(0x25ef,12))
        compare(uniko.parse('◜-0x25df'),corners)
        compare(uniko.parse('◜ 25ef+1 ◜'),['◜','◯','◰'])
        compare(uniko.parse('1f308'),['🌈'])
        compare(uniko.parse('0x41'),['A'])
        compare(uniko.parse('◜+'),['◜'])
        compare(uniko.parse('◜ -'),['◜'])
        compare(uniko.parse('d7ff-0xd801'),[String.fromCodePoint(0xd7ff)])
        compare(uniko.parse('0x1f-0x21'),[' ','!'])
        compare(uniko.parse('0x10ffff+5'),[String.fromCodePoint(0x10ffff)])
        compare(uniko.parse('0x0-0x10ffff').length,0x10000)
        compare(uniko.parse(''),null)
        compare(uniko.parse('sqrt'),null)
        compare(uniko.parse('face'),null)
        compare(uniko.parse('2'),null)
        compare(uniko.parse('sub 2'),null)
        compare(uniko.parse('less-than'),null)
        compare(uniko.parse('◜+x'),null)
        compare(uniko.parse('◜+0x3'),null)
        compare(uniko.parse('0x'),null)
        uni()
        unikoview.filter('◜+3')
        compare(matrix.items.map(function (i)
        {
            return i.char
        }),corners)
        unikoview.filter('0x25ef')
        compare(matrix.items[0].search,'symbol circle open')
        unikoview.filter('0x2600')
        compare(matrix.items,[{char:'☀',search:''}])
        unikoview.filter('circle open')
        compare(matrix.items.map(function (i)
        {
            return i.char
        }).includes('◯'),true)
        unikoview.hide()
    })
    await section("focus", async function ()
    {
        uni()
        matrix.hasFocus()
        compare(matrix.selectedIndex,0)
        key(unikoview,'s','s')
        compare(unikoview.input.hasFocus(),true)
        compare(unikoview.input.current(),'s')
        unikoview.hide()
    })
    await section("insert", async function ()
    {
        check = function ()
        {
            compare(kseg.str(state.s.lines[0]),'a√bc')
            compare(unikoview.hidden(),false)
            compare(matrix.hasFocus(),true)
            return compare(editor.hasFocus(),false)
        }
        uni()
        unikoview.filter('sqrt')
        key(unikoview,'return','')
        check()
        uni()
        unikoview.filter('sqrt')
        key(unikoview,'space',' ')
        check()
        uni(14)
        unikoview.filter('sqrt')
        unikoview.onMouse({type:'press',cell:[2,3],button:'left',count:1})
        check()
        unikoview.hide()
    })
    await section("copy", async function ()
    {
        uni()
        copied = []
        before = clip.copy
        clip.copy = function (text)
        {
            return copied.push(text)
        }
        unikoview.filter('sqrt')
        key(unikoview,'cmd+c','')
        compare(copied,['√'])
        compare(unikoview.hidden(),false)
        clip.copy = before
        unikoview.hide()
    })
    await section("escape", async function ()
    {
        uni()
        key(unikoview,'esc','')
        compare(kseg.str(state.s.lines[0]),'abc')
        compare(unikoview.hidden(),true)
        compare(editor.hasFocus(),true)
    })
    await section("scale", async function ()
    {
        uni()
        compare(matrix.scale,2)
        key(unikoview,'cmd+up','')
        compare(matrix.scale,3)
        key(unikoview,'cmd+up','')
        key(unikoview,'cmd+up','')
        compare(matrix.scale,3)
        key(unikoview,'cmd+down','')
        compare(matrix.scale,2)
        key(unikoview,'cmd+down','')
        key(unikoview,'cmd+down','')
        compare(matrix.scale,1)
        matrix.incScale(1)
        unikoview.hide()
    })
    await section("info bubbles", async function ()
    {
        L = ''
        R = ''
        full = `${L}ldots${R} ellipsis${R} dot${R} 2026${R}`
        drawn = function (text)
        {
            uni()
            matrix.setItems([{char:'…',search:'ldots ellipsis dot'}])
            unikoview.input.set(text)
            ked.screen.init()
            unikoview.draw()
            return ked.screen.row(1)
        }
        row = drawn('')
        compare(row.slice(59 - full.length,59),full)
        compare(row.length,59)
        s = 59 - full.length
        n1bg = ked.screen.get_bg(s + 1,1)
        n2bg = ked.screen.get_bg(s + 8,1)
        n3bg = ked.screen.get_bg(s + 18,1)
        hexbg = ked.screen.get_bg(s + 23,1)
        compare((n1bg[0] !== n2bg[0]),true)
        compare(ked.screen.get_fg(s + 6,1),n1bg)
        compare(ked.screen.get_bg(s + 6,1),n2bg)
        compare(ked.screen.get_bg(s + 7,1),n2bg)
        compare(ked.screen.get_fg(s + 21,1),n3bg)
        compare(ked.screen.get_bg(s + 21,1),hexbg)
        row = drawn('x'.repeat(26))
        compare(row.trimEnd().endsWith(full),true)
        row = drawn('x'.repeat(27))
        compare(row.slice(1,28),'x'.repeat(27))
        compare(row.includes('0x2026'),false)
        row = drawn('x'.repeat(40))
        compare(row.slice(1,41),'x'.repeat(40))
        compare(row.trimEnd().endsWith(`${L}ldots${R}`),true)
        row = drawn('x'.repeat(49))
        compare(row.trimEnd().endsWith(`${L}ldots${R}`),true)
        row = drawn('x'.repeat(50))
        compare(row.trimEnd(),' ' + 'x'.repeat(50))
        uni()
        unikoview.filter('nothing matches this')
        ked.screen.init()
        unikoview.draw()
        compare(ked.screen.row(1).includes(L),false)
        unikoview.hide()
    })
}
toExport["uniko"]._section_ = true
toExport["bubbles"] = async function ()
{
    await section("caps", async function ()
    {
        L = ''
        R = ''
        a = [1,1,1]
        b = [2,2,2]
        c = [3,3,3]
        w = [9,9,9]
        draw = function (pointRight, padLast = false)
        {
            ked.screen.init()
            info.setColor('empty',c)
            info.pointRight = pointRight
            info.padLast = padLast
            info.set([{text:'ab',fg:w,bg:a},{text:'中',fg:w,bg:b}])
            info.layout(2,0,((padLast ? 12 : info.width())),1)
            return info.draw()
        }
        compare(bubbles.width([{text:'ab'},{text:'中'}]),8)
        compare(bubbles.width([]),0)
        draw(false)
        compare(ked.screen.row(0),`  ${L}ab ${L}中 ${R}`)
        compare(ked.screen.get_fg(2,0),a)
        compare(ked.screen.get_bg(2,0),c)
        compare(ked.screen.get_fg(3,0),w)
        compare(ked.screen.get_bg(3,0),a)
        compare(ked.screen.get_bg(5,0),a)
        compare(ked.screen.get_fg(6,0),b)
        compare(ked.screen.get_bg(6,0),a)
        compare(ked.screen.get_bg(7,0),b)
        compare(ked.screen.get_fg(9,0),b)
        compare(ked.screen.get_bg(9,0),c)
        draw(true)
        compare(ked.screen.row(0),`  ${L}ab${R} 中 ${R}`)
        compare(ked.screen.get_fg(5,0),a)
        compare(ked.screen.get_bg(5,0),b)
        compare(ked.screen.get_bg(6,0),b)
        compare(ked.screen.get_fg(9,0),b)
        compare(ked.screen.get_bg(9,0),c)
        draw(false,true)
        compare(ked.screen.row(0),`  ${L}ab ${L}中     ${R}`)
        compare(ked.screen.get_bg(12,0),b)
        compare(ked.screen.get_fg(13,0),b)
        compare(ked.screen.get_bg(13,0),c)
        ked.screen.init()
        info.set([])
        info.layout(0,0,10,1)
        info.draw()
        compare(ked.screen.row(0),'')
        info.pointRight = true
        info.padLast = false
    })
}
toExport["bubbles"]._section_ = true
toExport["matrix"] = async function ()
{
    await section("selection", async function ()
    {
        mat(10,5)
        matrix.setItems(['a','b','c','d','e','f','g','h','i','j','k','l'])
        compare(matrix.selectedText(),'a')
        compare(matrix.moveSelection('right'),true)
        compare(matrix.selectedText(),'b')
        cols = matrix.columns()
        matrix.setItems(['a','b','c','d','e','f','g','h','i','j','k','l'])
        compare(matrix.selectedIndex,0)
        compare(matrix.moveSelection('down'),true)
        compare(matrix.selectedIndex,cols)
        matrix.setItems(['a','b','c'])
        compare(matrix.moveSelection('left'),false)
        compare(matrix.selectedIndex,0)
        compare(matrix.moveSelection('up'),false)
        compare(matrix.selectedIndex,0)
    })
    await section("focus", async function ()
    {
        mat(10,5)
        compare(!matrix.hasFocus(),true)
        post.emit('focus',matrix.name)
        compare(matrix.hasFocus(),true)
        post.emit('focus','somewhere_else')
        compare(!matrix.hasFocus(),true)
    })
    await section("scale", async function ()
    {
        mat(20,20)
        compare(matrix.scale,2)
        compare(matrix.viewportRows(),10)
        matrix.incScale(1)
        compare(matrix.scale,3)
        compare(matrix.viewportRows(),6)
        compare(matrix.cellAtPos(3,4),[0,1])
        matrix.incScale(1)
        compare(matrix.scale,3)
        compare(matrix.viewportRows(),6)
        compare(matrix.cellAtPos(3,3),[0,1])
        matrix.incScale(-1)
        matrix.incScale(-1)
        compare(matrix.scale,1)
        compare(matrix.viewportRows(),20)
        var list = [2,3]
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            s = list[_b_]
            mat(24,20)
            while (matrix.scale > 1)
            {
                matrix.incScale(-1)
            }
            while (matrix.scale < s)
            {
                matrix.incScale(1)
            }
            matrix.setItems(['a'])
            matrix.draw()
            x = s
            compare(ked.screen.get_char(x - s,0),ked.screen.scaled_char('',s,1))
            compare(ked.screen.get_char(x,0),ked.screen.scaled_char('a',s,1))
            compare(ked.screen.get_char(x + s,0),ked.screen.scaled_char('',s,1))
        }
        while (matrix.scale > 2)
        {
            matrix.incScale(-1)
        }
        while (matrix.scale < 2)
        {
            matrix.incScale(1)
        }
        unikoview.filter('')
    })
}
toExport["matrix"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidG9vbHMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvdG9vbHMua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FDc0IsV0FBWjtPQUFpQixXQUFqQjtPQUFzQixXQUF0Qjs7T0FDWSxlQUFmO09BQXdCLGNBQXhCOztPQUNlLGNBQVY7O09BQ1UsWUFBVjs7T0FDVSxZQUFmOztBQUVQLFNBQWMsSUFBSTtBQUNsQixRQUFjLE9BQU87QUFDckIsUUFBYyxPQUFPO0FBQ3JCLFNBQWMsSUFBSTtBQUNsQixZQUFjLElBQUksT0FBTztBQUN6QixTQUFjLFVBQVU7QUFDeEIsT0FBYyxVQUFVOztBQUV4QixnQkFBUSxNQUFLLE9BQU0sT0FBSzs7V0FBTSxLQUFLLE1BQU0sT0FBTSxLQUFLLFFBQVEsTUFBTSxNQUFNLEtBQUs7OztBQUM3RSxrQkFBUSxNQUFLOzs7O3dCQUEwQyxLQUFLLE1BQU07OztRQUFqQjtRQUFuQixJQUFJLEtBQUssR0FBRzs7OztBQUUxQyxlQUFNLFNBQVE7O0lBQ1YsT0FBTztJQUNQLE9BQU0sUUFBUSxFQUFFLEVBQUUsR0FBRyxJQUFJLEtBQUssU0FBUyxPQUFPLFNBQVMsSUFBSSxFQUFFO0lBQzdELE9BQU87O2VBQW1COztXQUMxQixPQUFPLFVBQWdCOzs7QUFFM0IsZ0JBQU8sT0FBSzs7SUFDUixVQUFVO0lBQ1YsT0FBTSxRQUFRLEVBQUUsRUFBRSxHQUFHLElBQUksS0FBSyxTQUFTLE9BQU8sT0FBTyxJQUFJLEVBQUU7SUFDM0QsVUFBVSxPQUFPLEVBQUUsRUFBRSxHQUFHO1dBQ3hCLFVBQVU7OztBQUVkLGdCQUFPLE1BQUs7O0lBQ1IsSUFBSSxPQUFPO0lBQ1gsT0FBTyxPQUFPLEVBQUUsRUFBRSxLQUFLO1dBQ3ZCLE9BQU87Ozs7OztRQU9ILElBQUksUUFBUSxVQUFVLFVBQVU7UUFFaEMsT0FBTztRQUVRLFFBQWYsT0FBTyxTQUFXLFVBQVUsUUFBUTtRQUNOLFFBQTlCLE9BQU8sUUFBUSxlQUFpQjtRQUNOLFFBQTFCLE9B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
//# sourceURL=../../../kode/ked/test/tools.kode
