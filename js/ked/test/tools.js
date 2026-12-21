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
toExport["tools"] = async function ()
{
    await section("clippo", async function ()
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
    })
    await section("detector", async function ()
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
    await section("uniko", async function ()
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
    await section("bubbles", async function ()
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
    })
    await section("matrix", async function ()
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
    })
    await section("cleanup", async function ()
    {
        ked.newFile()
    })
}
toExport["tools"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidG9vbHMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvdG9vbHMua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FDc0IsV0FBWjtPQUFpQixXQUFqQjtPQUFzQixXQUF0Qjs7T0FDWSxlQUFmO09BQXdCLGNBQXhCOztPQUNlLGNBQVY7O09BQ1UsWUFBVjs7T0FDVSxZQUFmOztBQUVQLFNBQWMsSUFBSTtBQUNsQixRQUFjLE9BQU87QUFDckIsUUFBYyxPQUFPO0FBQ3JCLFNBQWMsSUFBSTtBQUNsQixZQUFjLElBQUksT0FBTztBQUN6QixTQUFjLFVBQVU7QUFDeEIsT0FBYyxVQUFVOztTQUV4QixLQUFRLE1BQUssT0FBTSxPQUFLOztXQUFNLEtBQUssTUFBTSxPQUFNLEtBQUssUUFBUSxNQUFNLE1BQU0sS0FBSzs7O1NBQzdFLE9BQVEsTUFBSzs7Ozt3QkFBMEMsS0FBSyxNQUFNOzs7UUFBakI7UUFBbkIsSUFBSSxLQUFLLEdBQUc7Ozs7U0FFMUMsSUFBTSxTQUFROztJQUNWLE9BQU87SUFDUCxPQUFNLFFBQVEsRUFBRSxFQUFFLEdBQUcsSUFBRyxPQUFPLFNBQVMsSUFBSSxFQUFFO0lBQzlDLE9BQU87O2VBQW1COztXQUMxQixPQUFPLFVBQWdCOzs7U0FFM0IsS0FBTyxPQUFLOztJQUNSLFVBQVU7SUFDVixPQUFNLFFBQVEsRUFBRSxFQUFFLEdBQUcsSUFBRyxPQUFPLE9BQU8sSUFBSSxFQUFFO0lBQzVDLFVBQVUsT0FBTyxFQUFFLEVBQUUsR0FBRztXQUN4QixVQUFVOzs7U0FFZCxLQUFPLE1BQUs7O0lBQ1IsSUFBSSxPQUFPO0lBQ1gsT0FBTyxPQUFPLEVBQUUsRUFBRSxLQUFLO1dBQ3ZCLE9BQU87Ozs7Ozs7O1lBUUgsSUFBSSxRQUFRLFVBQVUsVUFBVTtZQUVoQyxPQUFPO1lBRVEsUUFBZixPQUFPLFNBQVcsVUFBVSxRQUFRO1lBQ04sUUFBOUIsT0FBTyxRQUFRLGVBQWlCO1lBQ04sUUFBMUIsT0FBTyxRQUFRLFdBQWE7WUFDTSxRQUFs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
