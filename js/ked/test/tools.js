var toExport = {}
var a, all, b, before, bs, c, check, cols, copied, corners, cps, draw, e, full, h, hexbg, info, L, m, mat, mk, n1bg, n2bg, n3bg, R, row, s, u, uni, w, x

import clip from "../../kxk/clip.js"
import kseg from "../../kxk/kseg.js"
import post from "../../kxk/post.js"

import detector from "../util/detector.js"
import harness from "../util/harness.js"

import editor from "../edit/editor.js"
import specs from "../edit/specs.js"

import matrix from "../view/base/matrix.js"
import bubbles from "../view/base/bubbles.js"

import uniko from "../view/colmns/uniko.js"

import clippo from "../view/menu/clippo.js"

import theme from "../theme/theme.js"


mk = function (history, current)
{
    var c, e, h, opt

    h = new harness({cols:80,rows:20})
    e = new editor(h.screen,'editor',[])
    e.cells.layout(0,0,80,20)
    e.state.loadLines(['start'])
    e.state.setMainCursor(0,0)
    opt = {watch:false,readClipboard:(function ()
    {
        return current
    })}
    c = new clippo(h.screen,e,'clippo',opt)
    c.history = history
    return [h,e,c]
}

uni = function (rows = 16)
{
    var e, h, u

    h = new harness({cols:60,rows:30})
    e = new editor(h.screen,'test_editor',[])
    e.state.loadLines(['abc'])
    e.state.setMainCursor(1,0)
    u = new uniko(h.screen,e,'test_uniko')
    u.layout(0,0,60,rows)
    u.show()
    return [h,e,u]
}

mat = function (cols, rows)
{
    var h, m

    h = new harness({cols:cols,rows:rows})
    m = new matrix(h.screen,'test_matrix')
    m.layout(0,0,cols,rows)
    return [h,m]
}
toExport["clippo"] = async function ()
{
    await section("entries", async function ()
    {
        ;[h,e,c] = mk(['older','current','oldest'],'current')
        c.show()
        compare(c.history,['current','older','oldest'])
        compare(c.choices.currentIndex(),0)
        compare(c.choices.hasFocus(),true)
        compare(c.choices.state.s.selections,[])
        ;[h,e,c] = mk(['one\ntwo','old'],'new')
        c.show()
        compare(c.choices.state.s.lines.map(function (line)
        {
            return kseg.str(line)
        }),['','new','','one','two','','old'])
        compare(c.dividerRows,[0,2,5])
        compare(c.entryStart,[0,2,5])
        ;[h,e,c] = mk(['const greet = (name) => name',"use ../../kxk ▪ post"],'current')
        c.show()
        compare(c.choices.state.syntax.getClasses(3)[0],'keyword')
    })
    await section("navigation", async function ()
    {
        ;[h,e,c] = mk(['new','middle','old'],'new')
        c.show()
        h.key(c,'down')
        compare(c.choices.currentIndex(),c.entryStart[1])
        h.key(c,'up')
        compare(c.choices.currentIndex(),c.entryStart[0])
        h.key(c,'alt+.')
        compare(c.choices.currentIndex(),c.entryStart[1])
        h.key(c,'alt+.')
        compare(c.choices.currentIndex(),c.entryStart[2])
        h.key(c,'alt+,')
        compare(c.choices.currentIndex(),c.entryStart[1])
    })
    await section("search", async function ()
    {
        ;[h,e,c] = mk(['one'],'one')
        c.show()
        compare(c.choices.hasFocus(),true)
        h.key(c,'tab')
        compare(c.input.hasFocus(),true)
        h.key(c,'tab')
        compare(c.choices.hasFocus(),true)
        ;[h,e,c] = mk(['alpha','beta','alphabet'],'gamma')
        c.show()
        h.key(c,'tab')
        h.type(c,'alpha')
        compare(c.matchEntries,[1,3])
        compare(c.choices.currentIndex(),c.entryStart[1])
        h.key(c,'down')
        compare(c.choices.currentIndex(),c.entryStart[3])
        h.key(c,'up')
        compare(c.choices.currentIndex(),c.entryStart[1])
    })
    await section("insert", async function ()
    {
        ;[h,e,c] = mk(['hello'],'hello')
        c.show()
        h.key(c,'return')
        compare(c.hidden(),true)
        compare(kseg.str(e.state.s.lines),'hellostart')
        compare(e.hasFocus(),true)
        ;[h,e,c] = mk(['hello'],'hello')
        c.show()
        h.key(c,'space')
        compare(c.hidden(),false)
        compare(kseg.str(e.state.s.lines),'hellostart')
        ;[h,e,c] = mk(['alpha','beta','alphabet'],'gamma')
        c.show()
        h.key(c,'tab')
        h.type(c,'alpha')
        h.key(c,'down')
        h.key(c,'return')
        compare(c.hidden(),true)
        compare(kseg.str(e.state.s.lines),'alphabetstart')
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
        ;[h,e,u] = uni()
        all = u.matrix.numItems()
        u.filter('GREEK')
        compare(u.matrix.numItems() > 0,true)
        u.filter('sqrt')
        u.filter('')
        compare(u.matrix.numItems(),all)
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
        ;[h,e,u] = uni()
        u.filter('◜+3')
        compare(u.matrix.items.map(function (i)
        {
            return i.char
        }),corners)
        u.filter('0x25ef')
        compare(u.matrix.items[0].search,'symbol circle open')
        u.filter('0x2600')
        compare(u.matrix.items,[{char:'☀',search:''}])
        u.filter('circle open')
        compare(u.matrix.items.map(function (i)
        {
            return i.char
        }).includes('◯'),true)
    })
    await section("focus", async function ()
    {
        ;[h,e,u] = uni()
        u.matrix.hasFocus()
        compare(u.matrix.selectedIndex,0)
        h.key(u,'s','s')
        compare(u.input.hasFocus(),true)
        compare(u.input.current(),'s')
    })
    await section("insert", async function ()
    {
        check = function (e, u)
        {
            compare(kseg.str(e.state.s.lines[0]),'a√bc')
            compare(u.hidden(),false)
            compare(u.matrix.hasFocus(),true)
            return compare(e.hasFocus(),false)
        }
        ;[h,e,u] = uni()
        u.filter('sqrt')
        h.key(u,'return','')
        check(e,u)
        ;[h,e,u] = uni()
        u.filter('sqrt')
        h.key(u,'space',' ')
        check(e,u)
        ;[h,e,u] = uni(14)
        u.filter('sqrt')
        u.onMouse({type:'press',cell:[2,3],button:'left',count:1})
        check(e,u)
    })
    await section("copy", async function ()
    {
        ;[h,e,u] = uni()
        copied = []
        before = clip.copy
        clip.copy = function (text)
        {
            return copied.push(text)
        }
        u.filter('sqrt')
        h.key(u,'cmd+c','')
        compare(copied,['√'])
        compare(u.hidden(),false)
        clip.copy = before
    })
    await section("escape", async function ()
    {
        ;[h,e,u] = uni()
        h.key(u,'esc','')
        compare(kseg.str(e.state.s.lines[0]),'abc')
        compare(u.hidden(),true)
        compare(e.hasFocus(),true)
    })
    await section("scale", async function ()
    {
        ;[h,e,u] = uni()
        compare(u.matrix.scale,2)
        h.key(u,'cmd+up','')
        compare(u.matrix.scale,3)
        h.key(u,'cmd+up','')
        h.key(u,'cmd+up','')
        compare(u.matrix.scale,3)
        h.key(u,'cmd+down','')
        compare(u.matrix.scale,2)
        h.key(u,'cmd+down','')
        h.key(u,'cmd+down','')
        compare(u.matrix.scale,1)
    })
    await section("info bubbles", async function ()
    {
        L = ''
        R = ''
        full = `${L}ldots${R} ellipsis${R} dot${R} 2026${R}`
        info = function (text)
        {
            ;[h,e,u] = uni()
            u.matrix.setItems([{char:'…',search:'ldots ellipsis dot'}])
            u.input.set(text)
            u.draw()
            return [h,u,h.row(1)]
        }
        ;[h,u,row] = info('')
        compare(row.slice(59 - full.length,59),full)
        compare(row.length,59)
        s = 59 - full.length
        n1bg = h.screen.get_bg(s + 1,1)
        n2bg = h.screen.get_bg(s + 8,1)
        n3bg = h.screen.get_bg(s + 18,1)
        hexbg = h.screen.get_bg(s + 23,1)
        compare((n1bg[0] !== n2bg[0]),true)
        compare(h.screen.get_fg(s + 6,1),n1bg)
        compare(h.screen.get_bg(s + 6,1),n2bg)
        compare(h.screen.get_bg(s + 7,1),n2bg)
        compare(h.screen.get_fg(s + 21,1),n3bg)
        compare(h.screen.get_bg(s + 21,1),hexbg)
        row = info('x'.repeat(26))[2]
        compare(row.trimEnd().endsWith(full),true)
        row = info('x'.repeat(27))[2]
        compare(row.slice(1,28),'x'.repeat(27))
        compare(row.includes('0x2026'),false)
        row = info('x'.repeat(40))[2]
        compare(row.slice(1,41),'x'.repeat(40))
        compare(row.trimEnd().endsWith(`${L}ldots${R}`),true)
        row = info('x'.repeat(49))[2]
        compare(row.trimEnd().endsWith(`${L}ldots${R}`),true)
        row = info('x'.repeat(50))[2]
        compare(row.trimEnd(),' ' + 'x'.repeat(50))
        ;[h,e,u] = uni()
        u.filter('nothing matches this')
        u.draw()
        compare(h.row(1).includes(L),false)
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
            var bs

            h = new harness({cols:20,rows:2})
            bs = new bubbles(h.screen,'test_bubbles')
            bs.setColor('empty',c)
            bs.pointRight = pointRight
            bs.padLast = padLast
            bs.set([{text:'ab',fg:w,bg:a},{text:'中',fg:w,bg:b}])
            bs.layout(2,0,((padLast ? 12 : bs.width())),1)
            bs.draw()
            return h
        }
        compare(bubbles.width([{text:'ab'},{text:'中'}]),8)
        compare(bubbles.width([]),0)
        h = draw(false)
        compare(h.row(0),`  ${L}ab ${L}中 ${R}`)
        compare(h.screen.get_fg(2,0),a)
        compare(h.screen.get_bg(2,0),c)
        compare(h.screen.get_fg(3,0),w)
        compare(h.screen.get_bg(3,0),a)
        compare(h.screen.get_bg(5,0),a)
        compare(h.screen.get_fg(6,0),b)
        compare(h.screen.get_bg(6,0),a)
        compare(h.screen.get_bg(7,0),b)
        compare(h.screen.get_fg(9,0),b)
        compare(h.screen.get_bg(9,0),c)
        h = draw(true)
        compare(h.row(0),`  ${L}ab${R} 中 ${R}`)
        compare(h.screen.get_fg(5,0),a)
        compare(h.screen.get_bg(5,0),b)
        compare(h.screen.get_bg(6,0),b)
        compare(h.screen.get_fg(9,0),b)
        compare(h.screen.get_bg(9,0),c)
        h = draw(false,true)
        compare(h.row(0),`  ${L}ab ${L}中     ${R}`)
        compare(h.screen.get_bg(12,0),b)
        compare(h.screen.get_fg(13,0),b)
        compare(h.screen.get_bg(13,0),c)
        h = new harness({cols:20,rows:2})
        bs = new bubbles(h.screen,'test_bubbles')
        bs.layout(0,0,10,1)
        bs.draw()
        compare(h.row(0),'')
    })
}
toExport["bubbles"]._section_ = true
toExport["matrix"] = async function ()
{
    await section("selection", async function ()
    {
        ;[h,m] = mat(10,5)
        m.setItems(['a','b','c','d','e','f','g','h','i','j','k','l'])
        compare(m.selectedText(),'a')
        compare(m.moveSelection('right'),true)
        compare(m.selectedText(),'b')
        cols = m.columns()
        m.setItems(['a','b','c','d','e','f','g','h','i','j','k','l'])
        compare(m.selectedIndex,0)
        compare(m.moveSelection('down'),true)
        compare(m.selectedIndex,cols)
        m.setItems(['a','b','c'])
        compare(m.moveSelection('left'),false)
        compare(m.selectedIndex,0)
        compare(m.moveSelection('up'),false)
        compare(m.selectedIndex,0)
    })
    await section("focus", async function ()
    {
        ;[h,m] = mat(10,5)
        compare(!m.hasFocus(),true)
        h.focus(m)
        compare(m.hasFocus(),true)
        post.emit('focus','somewhere_else')
        compare(!m.hasFocus(),true)
    })
    await section("scale", async function ()
    {
        ;[h,m] = mat(20,20)
        compare(m.scale,2)
        compare(m.viewportRows(),10)
        m.incScale(1)
        compare(m.scale,3)
        compare(m.viewportRows(),6)
        compare(m.cellAtPos(3,4),[0,1])
        m.incScale(1)
        compare(m.scale,3)
        compare(m.viewportRows(),6)
        compare(m.cellAtPos(3,3),[0,1])
        m.incScale(-1)
        m.incScale(-1)
        compare(m.scale,1)
        compare(m.viewportRows(),20)
        var list = [2,3]
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            s = list[_a_]
            ;[h,m] = mat(24,20)
            while (m.scale < s)
            {
                m.incScale(1)
            }
            m.setItems(['a'])
            m.draw()
            x = s
            compare(h.screen.get_char(x - s,0),'')
            compare(h.screen.get_char(x,0),'a')
            compare(h.screen.get_char(x + s,0),'')
        }
    })
}
toExport["matrix"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidG9vbHMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvdG9vbHMua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQ3NCLFdBQVo7T0FBaUIsV0FBakI7T0FBc0IsV0FBdEI7O09BQ1ksZUFBZjtPQUF3QixjQUF4Qjs7T0FDZSxhQUFmO09BQXNCLFlBQXRCOztPQUNlLGFBQVY7T0FBaUIsY0FBakI7O09BQ1UsWUFBVjs7T0FDVSxhQUFUOztPQUNTLFlBQWY7OztBQUVQLGVBQU0sU0FBUTs7OztJQUNWLFFBQVEsU0FBUSxLQUFLLEdBQUcsS0FBSztJQUM3QixRQUFRLE9BQU8sRUFBRSxPQUFPO0lBQ3hCLEVBQUUsTUFBTSxPQUFPLEVBQUUsRUFBRSxHQUFHO0lBQ3RCLEVBQUUsTUFBTSxXQUFXO0lBQ25CLEVBQUUsTUFBTSxjQUFjLEVBQUU7SUFDeEIsT0FBTSxNQUFNLE1BQU07O2VBQWtCOztJQUNwQyxRQUFRLE9BQU8sRUFBRSxPQUFPLEVBQUUsU0FBUztJQUNuQyxFQUFFLFVBQVU7WUFDWCxFQUFFLEVBQUU7OztBQUVULGdCQUFPLE9BQUs7Ozs7SUFDUixRQUFRLFNBQVEsS0FBSyxHQUFHLEtBQUs7SUFDN0IsUUFBUSxPQUFPLEVBQUUsT0FBTztJQUN4QixFQUFFLE1BQU0sV0FBVztJQUNuQixFQUFFLE1BQU0sY0FBYyxFQUFFO0lBQ3hCLFFBQVEsTUFBTSxFQUFFLE9BQU8sRUFBRTtJQUN6QixFQUFFLE9BQU8sRUFBRSxFQUFFLEdBQUc7SUFDaEIsRUFBRTtZQUNELEVBQUUsRUFBRTs7O0FBRVQsZ0JBQU8sTUFBSzs7OztJQUNSLFFBQVEsU0FBUSxLQUFLLEtBQUssS0FBSztJQUMvQixRQUFRLE9BQU8sRUFBRSxPQUFPO0lBQ3hCLEVBQUUsT0FBTyxFQUFFLEVBQUUsS0FBSztZQUNqQixFQUFFOzs7Ozs7VUFPRSxFQUFFLEVBQUUsS0FBSyxJQUFJLFFBQVEsVUFBVSxVQUFVO1FBRTFDLEVBQUU7UUFFUSxRQUFWLEVBQUUsU0FBVyxVQUFVLFFBQVE7UUFDTixRQUF6QixFQUFFLFFBQVEsZUFBaUI7UUFDTixRQUFyQixFQUFFLFFBQVEsV0FBYTtRQUNNLFFBQTdCLEVBQUUsUUFBUSxNQUFNLEVBQUU7VUFFakIsRUFBRSxFQUFFLEtBQUssSUFBSSxXQUFXLE9BQU87UUFFaEMsRUFBRTtRQUVvRCxRQUF0RCxFQUFFLFFBQVEsTUFBTSxFQUFFLE1BQU0sY0FBSzs7bUJBQVMsS0FBSyxJQUFJO1lBQVUsR0FBRyxNQUFNLEdBQUcsTUFBTSxNQUFNLEdBQUc7UUFDdEUsUUFBZCxFQUFFLGFBQWUsRUFBRSxFQUFFO1FBQ1AsUUFBZCxFQUFFLFlBQWUsRUFBRSxFQUFFO1VBRXBCLEVBQUUsRUFBRSxLQUFLLElBQUksK0JBQStCLHdCQUF3QjtRQUVyRSxFQUFFO1FBRXNDLFFBQXhDLEVBQUUsUUFBUSxNQUFNLE9BQU8sV0FBVyxHQUFHLEdBQUs7Ozs7VUFJekMsRUFBRSxFQUFFLEtBQUssSUFBSSxNQUFNLFNBQVMsT0FBTztRQUVwQyxFQUFFO1FBRUYsRUFBRSxJQUFJLEVBQUU7UUFDaUIsUUFBekIsRUFBRSxRQUFRLGVBQWlCLEVBQUUsV0FBVztRQUV4QyxFQUFFLElBQUksRUFBRTtRQUNpQixRQUF6QixFQUFFLFFBQVEsZUFBaUIsRUFBRSxXQUFXO1FBRXhDLEVBQUUsSUFBSSxFQUFFO1FBQ2lCLFFBQXpCLEVBQUUsUUFBUSxlQUFpQixFQUFFLFdBQVc7UUFFeEMsRUFBRSxJQUFJLEVBQUU7UUFDaUIsUUFBekIsRUFBRSxRQUFRLGVBQWlCLEVBQUUsV0FBVztRQUV4QyxFQUFFLElBQUksRUFBRTtRQUNpQixRQUF6QixFQUFFLFFBQVEsZUFBaUIsRUFBRSxXQUFXOzs7O1VBSXZDLEVBQUUsRUFBRSxLQUFLLElBQUksT0FBTztRQUVyQixFQUFFO1FBRW1CLFFBQXJCLEVBQUUsUUFBUSxXQUFhO1FBRXZCLEVBQUUsSUFBSSxFQUFFO1FBQ1csUUFBbkIsRUFBRSxNQUFNLFdBQWE7UUFFckIsRUFBRSxJQUFJLEVBQUU7UUFDYSxRQUFyQixFQUFFLFFBQVEsV0FBYTtVQUV0QixFQUFFLEVBQUUsS0FBSyxJQUFJLFFBQVEsT0FBTyxZQUFZO1FBRXpDLEVBQUU7UUFFRixFQUFFLElBQUksRUFBRTtRQUNSLEVBQUUsS0FBSyxFQUFFO1FBRU0sUUFBZixFQUFFLGNBQWdCLEVBQUU7UUFDSyxRQUF6QixFQUFFLFFBQVEsZUFBaUIsRUFBRSxXQUFXO1FBRXhDLEVBQUUsSUFBSSxFQUFFO1FBQ2lCLFFBQXpCLEVBQUUsUUFBUSxlQUFpQixFQUFFLFdBQVc7UUFFeEMsRUFBRSxJQUFJLEVBQUU7UUFDaUIsUUFBekIsRUFBRSxRQUFRLGVBQWlCLEVBQUUsV0FBVzs7OztVQUl2QyxFQUFFLEVBQUUsS0FBSyxJQUFJLFNBQVM7UUFFdkIsRUFBRTtRQUVGLEVBQUUsSUFBSSxFQUFFO1FBRUcsUUFBWCxFQUFFLFNBQVc7UUFDYSxRQUExQixLQUFLLElBQUksRUFBRSxNQUFNLEVBQUUsT0FBUztRQUNmLFFBQWIsRUFBRSxXQUFhO1VBRWQsRUFBRSxFQUFFLEtBQUssSUFBSSxTQUFTO1FBRXZCLEVBQUU7UUFFRixFQUFFLElBQUksRUFBRTtRQUVHLFFBQVgsRUFBRSxTQUFXO1FBQ2EsUUFBMUIsS0FBSyxJQUFJLEVBQUUsTUFBTSxFQUFFLE9BQVM7VUFFM0IsRUFBRSxFQUFFLEtBQUssSUFBSSxRQUFRLE9BQU8sWUFBWTtRQUV6QyxFQUFFO1FBRUYsRUFBRSxJQUFJLEVBQUU7UUFDUixFQUFFLEtBQUssRUFBRTtRQUVULEVBQUUsSUFBSSxFQUFFO1FBQ1IsRUFBRSxJQUFJLEVBQUU7UUFFRyxRQUFYLEVBQUUsU0FBVztRQUNhLFFBQTFCLEtBQUssSUFBSSxFQUFFLE1BQU0sRUFBRSxPQUFTOzs7Ozs7OztRQU9MLFFBQXZCLFNBQVMsVUFBVSxJQUFNO1FBQ2lCLFFBQTFDLFNBQVMsVUFBVSx1QkFBeUI7UUFDZ0IsUUFBNUQsU0FBUyxVQUFVLHlDQUEyQztRQUM1QixRQUFsQyxTQUFTLFVBQVUsZUFBaUI7UUFDaUIsUUFBckQsU0FBUyxVQUFVLGtDQUFvQztRQUVTLFFBQWhFLFNBQVMsVUFBVSw2Q0FBK0M7UUFDRCxRQUFqRSxTQUFTLFVBQVUsOENBQWdEO1FBQ0gsUUFBaEUsU0FBUyxVQUFVLDZDQUErQztRQUNiLFFBQXJELFNBQVMsVUFBVSxrQ0FBb0M7UUFDZixRQUF4QyxTQUFTLFVBQVUscUJBQXVCO1FBQ29CLFFBQTlELFNBQVMsVUFBVSwyQ0FBNkM7UUFDdEIsUUFBMUMsU0FBUyxVQUFVLHVCQUF5QjtRQUVZLFFBQXhELFNBQVMsVUFBVSxxQ0FBdUM7UUFDb0IsUUFBOUUsU0FBUyxVQUFVLDJEQUE2RDtRQUN4QixRQUF4RCxTQUFTLFVBQVUscUNBQXVDO1FBQ0UsUUFBNUQsU0FBUyxVQUFVLHlDQUEyQztRQUNmLFFBQS9DLFNBQVMsVUFBVSw0QkFBOEI7UUFDWSxRQUE3RCxTQUFTLFVBQVUsMENBQTRDO1FBQ2IsUUFBbEQsU0FBUyxVQUFVLCtCQUFpQztRQUNtQixRQUF2RSxTQUFTLFVBQVUsb0RBQXNEO1FBQ0EsUUFBekUsU0FBUyxVQUFVLHNEQUF3RDtRQUNyQixRQUF0RCxTQUFTLFVBQVUsbUNBQXFDO1FBQ2MsUUFBdEUsU0FBUyxVQUFVLG1EQUFxRDtRQUNDLFFBQXpFLFNBQVMsVUFBVSxzREFBd0Q7UUFDNEIsUUFBdkcsU0FBUyxVQUFVLG9GQUFzRjtRQUM3RCxRQUE1QyxTQUFTLFVBQVUseUJBQTJCO1FBQ1EsUUFBdEQsU0FBUyxVQUFVLG1DQUFxQztRQUNYLFFBQTdDLFNBQVMsVUFBVSwwQkFBNEI7UUFDZixRQUFoQyxTQUFTLFVBQVUsYUFBZTtRQUNpQixRQUFuRCxTQUFTLFVBQVUsZ0NBQWtDO1FBQ3NCLFFBQTNFLFNBQVMsVUFBVSx3REFBMEQ7UUFDdEIsUUFBdkQsU0FBUyxVQUFVLG9DQUFzQztRQUNKLFFBQXJELFNBQVMsVUFBVSxrQ0FBb0M7UUFDSyxRQUE1RCxTQUFTLFVBQVUseUNBQTJDO1FBQ08sUUFBckUsU0FBUyxVQUFVLGtEQUFvRDtRQUNuQixRQUFwRCxTQUFTLFVBQVUsaUNBQW1DO1FBQ0EsUUFBdEQsU0FBUyxVQUFVLG1DQUFxQztRQUNJLFFBQTVELFNBQVMsVUFBVSx5Q0FBMkM7UUFDNUIsUUFBbEMsU0FBUyxVQUFVLGVBQWlCO1FBQ2dELFFBQXBGLFNBQVMsVUFBVSxpRUFBbUU7UUFFekMsUUFBN0MsU0FBUyxVQUFVLDBCQUE0QjtRQUM4QixRQUE3RSxTQUFTLFVBQVUsMERBQTREO1FBQ25DLFFBQTVDLFNBQVMsVUFBVSx5QkFBMkI7UUFDSixRQUExQyxTQUFTLFVBQVUsdUJBQXlCO1FBQ08sUUFBbkQsU0FBUyxVQUFVLGdDQUFrQztRQUNnRCxRQUFyRyxTQUFTLFVBQVUsa0ZBQW9GO1FBQzNDLFFBQTVELFNBQVMsVUFBVSx5Q0FBMkM7UUFDMUIsUUFBcEMsU0FBUyxVQUFVLGlCQUFtQjtRQUNkLFFBQXhCLFNBQVMsVUFBVSxLQUFPOzs7Ozs7OztVQU96QixFQUFFLEVBQUUsS0FBSztRQUVWLE1BQU0sRUFBRSxPQUFPO1FBRWYsRUFBRSxPQUFPO1FBRWUsUUFBeEIsRUFBRSxPQUFPLGFBQWEsRUFBSTtRQUUxQixFQUFFLE9BQU87UUFDVCxFQUFFLE9BQU87UUFFVyxRQUFwQixFQUFFLE9BQU8sV0FBYTs7OztRQUl0QixnQkFBTyxJQUFHOzswREFBTyxRQUFLLEtBQUcsK0NBQUcsY0FBSzs7dUJBQU0sT0FBTyxjQUFjOzs7UUFDNUQsV0FBVyxJQUFJLElBQUksSUFBSTtRQUVTLFFBQWhDLE1BQU0sTUFBTSxRQUFzQjtRQUNGLFFBQWhDLE1BQU0sTUFBTSxPQUFzQjtRQUNGLFFBQWhDLE1BQU0sTUFBTSxPQUFzQjtRQUNGLFFBQWhDLE1BQU0sTUFBTSxPQUFzQjtRQUNGLFFBQWhDLE1BQU0sTUFBTSxnQkFBc0I7UUFDRixRQUFoQyxNQUFNLE1BQU0sYUFBc0I7UUFDRixRQUFoQyxNQUFNLE1BQU0sV0FBc0I7UUFFRixRQUFoQyxNQUFNLE1BQU0sZ0JBQXVCLElBQUk7UUFDUCxRQUFoQyxNQUFNLE1BQU0sa0JBQXVCLElBQUk7UUFDUCxRQUFoQyxNQUFNLE1BQU0sWUFBc0IsSUFBSSxPQUFPO1FBQ2IsUUFBaEMsTUFBTSxNQUFNLGdCQUFzQixJQUFJLE9BQU87UUFDYixRQUFoQyxNQUFNLE1BQU0sYUFBc0IsSUFBSSxPQUFPO1FBQ2IsUUFBaEMsTUFBTSxNQUFNLGlCQUFzQixJQUFJLE9BQU87UUFDYixRQUFoQyxNQUFNLE1BQU0sWUFBc0I7UUFDRixRQUFoQyxNQUFNLE1BQU0sZUFBdUIsSUFBSSxJQUFJO1FBQ1gsUUFBaEMsTUFBTSxNQUFNLFVBQXVCO1FBQ0gsUUFBaEMsTUFBTSxNQUFNLFNBQXVCO1FBRUgsUUFBaEMsTUFBTSxNQUFNLE9BQXVCO1FBQ0gsUUFBaEMsTUFBTSxNQUFNLFFBQXVCO1FBRUgsUUFBaEMsTUFBTSxNQUFNLGdCQUF1QixPQUFPLGNBQWM7UUFDeEIsUUFBaEMsTUFBTSxNQUFNLGNBQXVCLElBQUk7UUFDUCxRQUFoQyxNQUFNLE1BQU0sZUFBdUIsT0FBTyxjQUFjO1FBQ3JCLFFBQW5DLE1BQU0sTUFBTSxnQkFBZ0IsT0FBUztRQUVMLFFBQWhDLE1BQU0sTUFBTSxJQUFzQjtRQUNGLFFBQWhDLE1BQU0sTUFBTSxRQUFzQjtRQUNGLFFBQWhDLE1BQU0sTUFBTSxRQUFzQjtRQUNGLFFBQWhDLE1BQU0sTUFBTSxLQUFzQjtRQUNGLFFBQWhDLE1BQU0sTUFBTSxTQUFzQjtRQUNGLFFBQWhDLE1BQU0sTUFBTSxhQUFzQjtRQUNGLFFBQWhDLE1BQU0sTUFBTSxPQUFzQjtRQUNGLFFBQWhDLE1BQU0sTUFBTSxTQUFzQjtRQUNGLFFBQWhDLE1BQU0sTUFBTSxNQUFzQjtVQUVqQyxFQUFFLEVBQUUsS0FBSztRQUVWLEVBQUUsT0FBTztRQUN5QixRQUFsQyxFQUFFLE9BQU8sTUFBTSxjQUFLOzttQkFBTSxFQUFFO1dBQVE7UUFFcEMsRUFBRSxPQUFPO1FBQ2dCLFFBQXpCLEVBQUUsT0FBTyxNQUFNLEdBQUcsT0FBUztRQUUzQixFQUFFLE9BQU87UUFDTSxRQUFmLEVBQUUsT0FBTyxRQUFTLEtBQUssSUFBSSxPQUFPO1FBRWxDLEVBQUUsT0FBTztRQUN1QyxRQUFoRCxFQUFFLE9BQU8sTUFBTSxjQUFLOzttQkFBTSxFQUFFO1dBQU0sU0FBUyxLQUFPOzs7O1VBSWpELEVBQUUsRUFBRSxLQUFLO1FBRVYsRUFBRSxPQUFPO1FBQ2MsUUFBdkIsRUFBRSxPQUFPLGNBQWdCO1FBRXpCLEVBQUUsSUFBSSxFQUFFLElBQUk7UUFFTyxRQUFuQixFQUFFLE1BQU0sV0FBYTtRQUNILFFBQWxCLEVBQUUsTUFBTSxVQUFZOzs7O1FBSXBCLGtCQUFTLEdBQUU7O1lBQ3NCLFFBQTdCLEtBQUssSUFBSSxFQUFFLE1BQU0sRUFBRSxNQUFNLElBQU07WUFDcEIsUUFBWCxFQUFFLFNBQVc7WUFDTyxRQUFwQixFQUFFLE9BQU8sV0FBYTttQkFDVCxRQUFiLEVBQUUsV0FBYTs7VUFFbEIsRUFBRSxFQUFFLEtBQUs7UUFFVixFQUFFLE9BQU87UUFDVCxFQUFFLElBQUksRUFBRSxTQUFTO1FBRWpCLE1BQU0sRUFBRTtVQUVQLEVBQUUsRUFBRSxLQUFLO1FBRVYsRUFBRSxPQUFPO1FBQ1QsRUFBRSxJQUFJLEVBQUUsUUFBUTtRQUVoQixNQUFNLEVBQUU7VUFFUCxFQUFFLEVBQUUsS0FBSyxJQUFJO1FBRWQsRUFBRSxPQUFPO1FBRVQsRUFBRSxTQUNFLEtBQVEsUUFDUixNQUFTLEVBQUUsR0FDWCxPQUFRLE9BQ1IsTUFBUTtRQUVaLE1BQU0sRUFBRTs7OztVQUlQLEVBQUUsRUFBRSxLQUFLO1FBRVY7UUFDQSxTQUFTLEtBQUs7UUFDZCxLQUFLLGlCQUFROzttQkFBUyxPQUFPLEtBQUs7O1FBRWxDLEVBQUUsT0FBTztRQUNULEVBQUUsSUFBSSxFQUFFLFFBQVE7UUFFVCxRQUFQLFFBQVU7UUFDQyxRQUFYLEVBQUUsU0FBVztRQUViLEtBQUssT0FBTzs7OztVQUlYLEVBQUUsRUFBRSxLQUFLO1FBRVYsRUFBRSxJQUFJLEVBQUUsTUFBTTtRQUVlLFFBQTdCLEtBQUssSUFBSSxFQUFFLE1BQU0sRUFBRSxNQUFNLElBQU07UUFDcEIsUUFBWCxFQUFFLFNBQVc7UUFDQSxRQUFiLEVBQUUsV0FBYTs7OztVQUlkLEVBQUUsRUFBRSxLQUFLO1FBRUssUUFBZixFQUFFLE9BQU8sTUFBUTtRQUVqQixFQUFFLElBQUksRUFBRSxTQUFTO1FBRUYsUUFBZixFQUFFLE9BQU8sTUFBUTtRQUVqQixFQUFFLElBQUksRUFBRSxTQUFTO1FBQ2pCLEVBQUUsSUFBSSxFQUFFLFNBQVM7UUFFRixRQUFmLEVBQUUsT0FBTyxNQUFRO1FBRWpCLEVBQUUsSUFBSSxFQUFFLFdBQVc7UUFFSixRQUFmLEVBQUUsT0FBTyxNQUFRO1FBRWpCLEVBQUUsSUFBSSxFQUFFLFdBQVc7UUFDbkIsRUFBRSxJQUFJLEVBQUUsV0FBVztRQUVKLFFBQWYsRUFBRSxPQUFPLE1BQVE7Ozs7UUFJakIsSUFBSTtRQUNKLElBQUk7UUFDSixVQUFVLFNBQVMsYUFBYSxRQUFRLFNBQVM7UUFFakQsaUJBQVE7O2NBQ0gsRUFBRSxFQUFFLEtBQUs7WUFDVixFQUFFLE9BQU8sV0FBVSxLQUFLLElBQUksT0FBTztZQUNuQyxFQUFFLE1BQU0sSUFBSTtZQUNaLEVBQUU7b0JBQ0QsRUFBRSxFQUFFLEVBQUUsSUFBSTs7VUFFZCxFQUFFLEVBQUUsT0FBTyxLQUFLO1FBRWEsUUFBOUIsSUFBSSxNQUFNLEtBQUcsS0FBSyxPQUFRLElBQU07UUFDRixRQUE5QixJQUFJLE9BQTRCO1FBRWhDLElBQVEsS0FBRyxLQUFLO1FBQ2hCLE9BQVEsRUFBRSxPQUFPLE9BQU8sSUFBRSxFQUFHO1FBQzdCLE9BQVEsRUFBRSxPQUFPLE9BQU8sSUFBRSxFQUFHO1FBQzdCLE9BQVEsRUFBRSxPQUFPLE9BQU8sSUFBRSxHQUFHO1FBQzdCLFFBQVEsRUFBRSxPQUFPLE9BQU8sSUFBRSxHQUFHO1FBQ1IsU0FBcEIsS0FBSyxPQUFNLEtBQUssSUFBTTtRQUNBLFFBQXZCLEVBQUUsT0FBTyxPQUFPLElBQUUsRUFBRSxHQUFLO1FBQ0YsUUFBdkIsRUFBRSxPQUFPLE9BQU8sSUFBRSxFQUFFLEdBQUs7UUFDRixRQUF2QixFQUFFLE9BQU8sT0FBTyxJQUFFLEVBQUUsR0FBSztRQUNELFFBQXhCLEVBQUUsT0FBTyxPQUFPLElBQUUsR0FBRyxHQUFLO1FBQ0YsUUFBeEIsRUFBRSxPQUFPLE9BQU8sSUFBRSxHQUFHLEdBQUs7UUFFMUIsTUFBTSxLQUFLLElBQUksT0FBTyxLQUFLO1FBQ0MsUUFBNUIsSUFBSSxVQUFVLFNBQVMsTUFBTztRQUU5QixNQUFNLEtBQUssSUFBSSxPQUFPLEtBQUs7UUFDWCxRQUFoQixJQUFJLE1BQU0sRUFBRSxJQUFNLElBQUksT0FBTztRQUMyQixRQUF4RCxJQUFJLFNBQVMsVUFBNkM7UUFFMUQsTUFBTSxLQUFLLElBQUksT0FBTyxLQUFLO1FBQ1gsUUFBaEIsSUFBSSxNQUFNLEVBQUUsSUFBTSxJQUFJLE9BQU87UUFDVSxRQUF2QyxJQUFJLFVBQVUsWUFBWSxTQUFTLEtBQU07UUFFekMsTUFBTSxLQUFLLElBQUksT0FBTyxLQUFLO1FBQ1ksUUFBdkMsSUFBSSxVQUFVLFlBQVksU0FBUyxLQUFNO1FBRXpDLE1BQU0sS0FBSyxJQUFJLE9BQU8sS0FBSztRQUNiLFFBQWQsSUFBSSxVQUFZLE1BQU0sSUFBSSxPQUFPO1VBRWhDLEVBQUUsRUFBRSxLQUFLO1FBQ1YsRUFBRSxPQUFPO1FBQ1QsRUFBRTtRQUNtQixRQUFyQixFQUFFLElBQUksR0FBRyxTQUFTLEdBQUs7Ozs7Ozs7O1FBT3ZCLElBQUk7UUFDSixJQUFJO1FBQ0osS0FBSyxFQUFFLEVBQUU7UUFDVCxLQUFLLEVBQUUsRUFBRTtRQUNULEtBQUssRUFBRSxFQUFFO1FBQ1QsS0FBSyxFQUFFLEVBQUU7UUFFVCxpQkFBUSxZQUFXLFVBQVE7Ozs7WUFDdkIsUUFBUSxTQUFRLEtBQUssR0FBRyxLQUFLO1lBQzdCLFNBQVMsUUFBUSxFQUFFLE9BQU87WUFDMUIsR0FBRyxTQUFTLFFBQVE7WUFDcEIsR0FBRyxhQUFhO1lBQ2hCLEdBQUcsVUFBYTtZQUNoQixHQUFHLE1BQU0sS0FBSyxLQUFLLEdBQUcsRUFBRSxHQUFHLElBQUksS0FBSyxJQUFJLEdBQUcsRUFBRSxHQUFHO1lBQ2hELEdBQUcsT0FBTyxFQUFFLElBQUcsVUFBVSxLQUFLLEdBQUcsVUFBUztZQUMxQyxHQUFHO21CQUNIOztRQUVvQyxRQUF4QyxRQUFRLFFBQVEsS0FBSyxPQUFPLEtBQUssT0FBUztRQUNELFFBQXpDLFFBQVEsVUFBbUM7UUFFM0MsSUFBSSxLQUFLO1FBQ0EsUUFBVCxFQUFFLElBQUksUUFBVSxPQUFPLE1BQU07UUFDUixRQUFyQixFQUFFLE9BQU8sT0FBTyxFQUFFLEdBQUs7UUFDRixRQUFyQixFQUFFLE9BQU8sT0FBTyxFQUFFLEdBQUs7UUFDRixRQUFyQixFQUFFLE9BQU8sT0FBTyxFQUFFLEdBQUs7UUFDRixRQUFyQixFQUFFLE9BQU8sT0FBTyxFQUFFLEdBQUs7UUFDRixRQUFyQixFQUFFLE9BQU8sT0FBTyxFQUFFLEdBQUs7UUFDRixRQUFyQixFQUFFLE9BQU8sT0FBTyxFQUFFLEdBQUs7UUFDRixRQUFyQixFQUFFLE9BQU8sT0FBTyxFQUFFLEdBQUs7UUFDRixRQUFyQixFQUFFLE9BQU8sT0FBTyxFQUFFLEdBQUs7UUFDRixRQUFyQixFQUFFLE9BQU8sT0FBTyxFQUFFLEdBQUs7UUFDRixRQUFyQixFQUFFLE9BQU8sT0FBTyxFQUFFLEdBQUs7UUFFdkIsSUFBSSxLQUFLO1FBQ0EsUUFBVCxFQUFFLElBQUksUUFBVSxNQUFNLE9BQU87UUFDUixRQUFyQixFQUFFLE9BQU8sT0FBTyxFQUFFLEdBQUs7UUFDRixRQUFyQixFQUFFLE9BQU8sT0FBTyxFQUFFLEdBQUs7UUFDRixRQUFyQixFQUFFLE9BQU8sT0FBTyxFQUFFLEdBQUs7UUFDRixRQUFyQixFQUFFLE9BQU8sT0FBTyxFQUFFLEdBQUs7UUFDRixRQUFyQixFQUFFLE9BQU8sT0FBTyxFQUFFLEdBQUs7UUFFdkIsSUFBSSxLQUFLLE1BQU07UUFDTixRQUFULEVBQUUsSUFBSSxRQUFVLE9BQU8sVUFBVTtRQUNYLFFBQXRCLEVBQUUsT0FBTyxPQUFPLEdBQUcsR0FBSztRQUNGLFFBQXRCLEVBQUUsT0FBTyxPQUFPLEdBQUcsR0FBSztRQUNGLFFBQXRCLEVBQUUsT0FBTyxPQUFPLEdBQUcsR0FBSztRQUV4QixRQUFRLFNBQVEsS0FBSyxHQUFHLEtBQUs7UUFDN0IsU0FBUyxRQUFRLEVBQUUsT0FBTztRQUMxQixHQUFHLE9BQU8sRUFBRSxFQUFFLEdBQUc7UUFDakIsR0FBRztRQUNNLFFBQVQsRUFBRSxJQUFJLEdBQUs7Ozs7Ozs7O1VBT1YsRUFBRSxLQUFLLElBQUksR0FBRztRQUNmLEVBQUUsVUFBVSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUk7UUFFdkMsUUFBakIsRUFBRSxlQUFpQjtRQUVLLFFBQXhCLEVBQUUsY0FBYyxTQUFVO1FBQ1QsUUFBakIsRUFBRSxlQUFpQjtRQUVuQixPQUFPLEVBQUU7UUFFVCxFQUFFLFVBQVUsSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJO1FBQ3hDLFFBQWhCLEVBQUUsY0FBZ0I7UUFFSyxRQUF2QixFQUFFLGNBQWMsUUFBUztRQUNULFFBQWhCLEVBQUUsY0FBZ0I7UUFFbEIsRUFBRSxVQUFVLElBQUksSUFBSTtRQUVHLFFBQXZCLEVBQUUsY0FBYyxRQUFTO1FBQ1QsUUFBaEIsRUFBRSxjQUFnQjtRQUVHLFFBQXJCLEVBQUUsY0FBYyxNQUFPO1FBQ1AsUUFBaEIsRUFBRSxjQUFnQjs7OztVQUlqQixFQUFFLEtBQUssSUFBSSxHQUFHO1FBRUUsU0FBYixFQUFFLFdBQWE7UUFFbkIsRUFBRSxNQUFNO1FBRUssUUFBYixFQUFFLFdBQWE7UUFFZixLQUFLLEtBQUssUUFBUTtRQUVELFNBQWIsRUFBRSxXQUFhOzs7O1VBSWxCLEVBQUUsS0FBSyxJQUFJLEdBQUc7UUFFUCxRQUFSLEVBQUUsTUFBUTtRQUNPLFFBQWpCLEVBQUUsZUFBaUI7UUFFbkIsRUFBRSxTQUFTO1FBRUgsUUFBUixFQUFFLE1BQVE7UUFDTyxRQUFqQixFQUFFLGVBQWlCO1FBQ0YsUUFBakIsRUFBRSxVQUFVLEVBQUUsSUFBTSxFQUFFO1FBRXRCLEVBQUUsU0FBUztRQUVILFFBQVIsRUFBRSxNQUFRO1FBQ08sUUFBakIsRUFBRSxlQUFpQjtRQUNGLFFBQWpCLEVBQUUsVUFBVSxFQUFFLElBQU0sRUFBRTtRQUV0QixFQUFFLFNBQVM7UUFDWCxFQUFFLFNBQVM7UUFFSCxRQUFSLEVBQUUsTUFBUTtRQUNPLFFBQWpCLEVBQUUsZUFBaUI7b0JBRVQsRUFBRTs7O1lBQVI7Y0FFQyxFQUFFLEtBQUssSUFBSSxHQUFHO21CQUVULEVBQUUsUUFBUTs7Z0JBQ1osRUFBRSxTQUFTOztZQUVmLEVBQUUsVUFBVTtZQUNaLEVBQUU7WUFFRixJQUFJO1lBRXFCLFFBQXpCLEVBQUUsT0FBTyxTQUFTLElBQUUsRUFBRSxHQUFLO1lBQ0YsUUFBekIsRUFBRSxPQUFPLFNBQVMsRUFBSSxHQUFLO1lBQ0YsUUFBekIsRUFBRSxPQUFPLFNBQVMsSUFBRSxFQUFFLEdBQUsifQ==
//# sourceURL=../../../kode/ked/test/tools.kode
