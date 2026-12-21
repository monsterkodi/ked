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
            ked.funcol.close()
            ked.draw()
        }, true)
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
        ked.cleanup()
    })
}
toExport["tools"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidG9vbHMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvdG9vbHMua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FDc0IsV0FBWjtPQUFpQixXQUFqQjtPQUFzQixXQUF0Qjs7T0FDWSxlQUFmO09BQXdCLGNBQXhCOztPQUNlLGNBQVY7O09BQ1UsWUFBVjs7T0FDVSxZQUFmOztBQUVQLFNBQWMsSUFBSTtBQUNsQixRQUFjLE9BQU87QUFDckIsUUFBYyxPQUFPO0FBQ3JCLFNBQWMsSUFBSTtBQUNsQixZQUFjLElBQUksT0FBTztBQUN6QixTQUFjLFVBQVU7QUFDeEIsT0FBYyxVQUFVOztTQUV4QixLQUFRLE1BQUssT0FBTSxPQUFLOztXQUFNLEtBQUssTUFBTSxPQUFNLEtBQUssUUFBUSxNQUFNLE1BQU0sS0FBSzs7O1NBQzdFLE9BQVEsTUFBSzs7Ozt3QkFBMEMsS0FBSyxNQUFNOzs7UUFBakI7UUFBbkIsSUFBSSxLQUFLLEdBQUc7Ozs7U0FFMUMsSUFBTSxTQUFROztJQUNWLE9BQU87SUFDUCxPQUFNLFFBQVEsRUFBRSxFQUFFLEdBQUcsSUFBSSxPQUFPLFNBQVMsSUFBSSxFQUFFO0lBQy9DLE9BQU87O2VBQW1COztXQUMxQixPQUFPLFVBQWdCOzs7U0FFM0IsS0FBTyxPQUFLOztJQUNSLFVBQVU7SUFDVixPQUFNLFFBQVEsRUFBRSxFQUFFLEdBQUcsSUFBSSxPQUFPLE9BQU8sSUFBSSxFQUFFO0lBQzdDLFVBQVUsT0FBTyxFQUFFLEVBQUUsR0FBRztXQUN4QixVQUFVOzs7U0FFZCxLQUFPLE1BQUs7O0lBQ1IsSUFBSSxPQUFPO0lBQ1gsT0FBTyxPQUFPLEVBQUUsRUFBRSxLQUFLO1dBQ3ZCLE9BQU87Ozs7Ozs7O1lBUUMsSUFBSSxRQUFRLFVBQVUsVUFBVTtZQUVoQyxPQUFPO1lBRVEsUUFBZixPQUFPLFNBQVcsVUFBVSxRQUFRO1lBQ04sUUFBOUIsT0FBTyxRQUFRLGVBQWlCO1lBQ04sUUFBMUIsT0FBTyxRQUFRLFdBQWE7WUFDTSxRQUFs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
