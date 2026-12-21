var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var a, all, b, before, c, check, clippo, cols, copied, corners, cps, draw, drawn, editor, full, hexbg, info, L, matrix, n1bg, n2bg, n3bg, R, row, s, setup, shown, state, unikoview, w, x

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

function key (view, combo, char = '')
{
    return view.onKey(combo,{type:'press',combo:combo,char:char})
}

function typed (view, text)
{
    var ch

    var list = _k_.list(text.split(''))
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        ch = list[_a_]
        key(view,ch,ch)
    }
}

function mk (history, current)
{
    clippo.hide()
    setup({layout:[0,0,80,20],lines:['start'],mc:[0,0]})
    clippo.readClipboard = function ()
    {
        return current
    }
    return clippo.history = history
}

function uni (rows = 16)
{
    unikoview.hide()
    setup({layout:[0,0,80,24],lines:['abc'],mc:[1,0]})
    unikoview.layout(0,0,60,rows)
    return unikoview.show()
}

function mat (cols, rows)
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
    await section("alt+u opens it and esc closes it", async function ()
    {
        if (ked.funcol.visible())
        {
            ked.key('alt+cmd+]')
        }
        setup({lines:['abc'],mc:[1,0]})
        ked.focus(editor)
        shown = function ()
        {
            return (function() { var r = []; for (var i = 1; i < ked.screen.rows; i++){ r.push(i); } return r; }).apply(this).some(function (y)
            {
                return ked.row(y).slice(ked.funcol.cells.x, -1).includes('symbol')
            })
        }
        compare(shown(),false)
        ked.key('alt+u')
        compare(shown(),true)
        ked.key('esc')
        compare(shown(),false)
        ked.key('alt+u')
        ked.type('x')
        compare(shown(),true)
        ked.key('esc')
        compare(shown(),false)
    })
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidG9vbHMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvdG9vbHMua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FDc0IsV0FBWjtPQUFpQixXQUFqQjtPQUFzQixXQUF0Qjs7T0FDWSxlQUFmO09BQXdCLGNBQXhCOztPQUNlLGNBQVY7O09BQ1UsWUFBVjs7T0FDVSxZQUFmOztBQUVQLFNBQWMsSUFBSTtBQUNsQixRQUFjLE9BQU87QUFDckIsUUFBYyxPQUFPO0FBQ3JCLFNBQWMsSUFBSTtBQUNsQixZQUFjLElBQUksT0FBTztBQUN6QixTQUFjLFVBQVU7QUFDeEIsT0FBYyxVQUFVOztTQUV4QixLQUFRLE1BQUssT0FBTSxPQUFLOztXQUFNLEtBQUssTUFBTSxPQUFNLEtBQUssUUFBUSxNQUFNLE1BQU0sS0FBSzs7O1NBQzdFLE9BQVEsTUFBSzs7Ozt3QkFBMEMsS0FBSyxNQUFNOzs7UUFBakI7UUFBbkIsSUFBSSxLQUFLLEdBQUc7Ozs7U0FFMUMsSUFBTSxTQUFROztJQUNWLE9BQU87SUFDUCxPQUFNLFFBQVEsRUFBRSxFQUFFLEdBQUcsSUFBRyxPQUFPLFNBQVMsSUFBSSxFQUFFO0lBQzlDLE9BQU87O2VBQW1COztXQUMxQixPQUFPLFVBQWdCOzs7U0FFM0IsS0FBTyxPQUFLOztJQUNSLFVBQVU7SUFDVixPQUFNLFFBQVEsRUFBRSxFQUFFLEdBQUcsSUFBRyxPQUFPLE9BQU8sSUFBSSxFQUFFO0lBQzVDLFVBQVUsT0FBTyxFQUFFLEVBQUUsR0FBRztXQUN4QixVQUFVOzs7U0FFZCxLQUFPLE1BQUs7O0lBQ1IsSUFBSSxPQUFPO0lBQ1gsT0FBTyxPQUFPLEVBQUUsRUFBRSxLQUFLO1dBQ3ZCLE9BQU87Ozs7OztRQU9ILElBQUksUUFBUSxVQUFVLFVBQVU7UUFFaEMsT0FBTztRQUVRLFFBQWYsT0FBTyxTQUFXLFVBQVUsUUFBUTtRQUNOLFFBQTlCLE9BQU8sUUFBUSxlQUFpQjtRQUNOLFFBQTFCLE9BQU8sUUFBUSxXQUFhO1FBQ00sUUFBbEMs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
