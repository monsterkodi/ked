var toExport = {}
var blank, calls, ch, choices, classes, clss, crumbs, dir, draw, draws, editor, exp, f, flat, gi, greet, hole, i, input, keep, lim, line, lines, loading, name, next, opaque, origGetClass, other, own, prev, row, rows, s, s2, same, shadowed, stat, x, y

import leak from "../util/leak.js"
import logfile from "../util/logfile.js"
import syntax from "../util/syntax.js"
import harness from "../util/harness.js"
import config from "../util/config.js"
import session from "../util/session.js"

import screen from "../view/screen/screen.js"

import kseg from "../../kxk/kseg.js"
import nfs from "../../kxk/nfs.js"
import watcher from "../../kxk/watcher.js"
import slash from "../../kxk/slash.js"
import util from "../../kxk/util.js"

import kxk from "../../kxk.js"
let sleep = kxk.sleep

import mode from "../edit/mode.js"

import rounded from "../util/img/rounded.js"

editor = ked.editor
crumbs = ked.dircol.crumbs
choices = ked.quicky.choices
input = ked.input
greet = ked.menu.greet
toExport["startup"] = async function ()
{
    await section("loaded", async function ()
    {
        compare((mode.loaded instanceof Promise),true)
        await mode.loaded
        compare(mode.names().includes('novim'),true)
        compare(mode.pending.length,0)
        loading = config.load()
        compare((config.loaded instanceof Promise),true)
        await loading
        await config.loaded
        compare((config.data !== null),true)
        watcher.close()
        s = new session({fresh:true})
        compare((s.loaded instanceof Promise),true)
        await s.loaded
    })
}
toExport["startup"]._section_ = true
toExport["session"] = async function ()
{
    await section("directories", async function ()
    {
        s = new session({fresh:true})
        compare(s.headless,false)
        compare(s.dir,slash.absolute("~/.config/ked/sessions/"))
        compare(s.file,slash.path(s.dir,`${s.name}.noon`))
        s = new session({fresh:true,headless:true})
        compare(s.headless,true)
        compare(s.dir,slash.absolute("~/.config/ked/headless-sessions/"))
        compare(s.file,slash.path(s.dir,`${s.name}.noon`))
    })
    await section("history", async function ()
    {
        dir = util.testDir('ked-session-history-test')
        await nfs.remove(dir)
        s = new session({fresh:true})
        s.dir = dir
        s.file = slash.path(dir,'history.noon')
        s.set('novim▸history▸ex',['w','foo'])
        s.set('novim▸history▸search',['bar'])
        await s.save()
        s2 = new session({fresh:true})
        s2.dir = dir
        s2.file = slash.path(dir,'other.noon')
        await s2.loadAndMerge()
        compare(s2.get('novim▸history▸ex'),['w','foo'])
        compare(s2.get('novim▸history▸search'),['bar'])
        s2.clear()
        await nfs.remove(dir)
    })
    await section("restart keeps its own session", async function ()
    {
        dir = util.testDir('ked-session-restart-test')
        own = new session({fresh:true})
        own.file = slash.path(dir,'a.noon')
        own.set('editor▸file','own.kode')
        await own.save()
        other = new session({fresh:true})
        other.file = slash.path(dir,'b.noon')
        other.set('editor▸file','other.kode')
        await other.save()
        s = new session({fresh:true,name:'a'})
        compare(s.name,'a')
        s.dir = dir
        s.file = slash.path(dir,'a.noon')
        await s.loadAndMerge()
        compare(s.get('editor▸file'),'own.kode')
        s.clear()
        s = new session({fresh:true})
        s.dir = dir
        s.file = slash.path(dir,'c.noon')
        await s.loadAndMerge()
        compare(s.get('editor▸file'),'other.kode')
        s.clear()
        await nfs.remove(dir)
    })
}
toExport["session"]._section_ = true
toExport["redraw"] = async function ()
{
    await section("waits only for the rest of the frame", async function ()
    {
        prev = ked.lastDraw
        ked.lastDraw = 100
        compare(ked.redrawWait(100),16)
        compare(ked.redrawWait(110),6)
        compare(ked.redrawWait(116),0)
        compare(ked.redrawWait(300),0)
        ked.lastDraw = null
        compare(ked.redrawWait(5),0)
        ked.lastDraw = prev
    })
    await section("requests are merged into one draw", async function ()
    {
        draw = ked.draw
        draws = 0
        ked.draw = function ()
        {
            draws += 1
            return draw()
        }
        await sleep(20)
        draws = 0
        for (i = 0; i < 5; i++)
        {
            ked.redraw()
        }
        compare(draws,0)
        await sleep(10)
        compare(draws,1)
        await sleep(20)
        ked.redraw()
        ked.draw()
        compare(draws,2)
        await sleep(30)
        compare(draws,2)
        ked.draw = draw
    })
}
toExport["redraw"]._section_ = true
toExport["harness"] = async function ()
{
    await section("fixture", async function ()
    {
        dir = util.testPath('files')
        var list = ['text/new.txt','sheet/new.sheet']
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            f = list[_a_]
            stat = await nfs.isFile(slash.path(dir,f))
            compare((stat != null ? stat.isFile() : undefined),true)
        }
    })
    await section("write", async function ()
    {
        ked.screen.t.out = []
        compare(ked.screen.t.written(),'')
        ked.screen.t.write('hello')
        compare(ked.screen.t.written(),'hello')
    })
    await section("views", async function ()
    {
        ked.screen.init()
        crumbs.layout(0,0,30,1)
        crumbs.set('/home/kodi/s')
        crumbs.draw()
        row = ked.screen.row(0)
        compare(row.includes('kodi'),true)
        compare(row.includes('s'),true)
        compare(ked.screen.row(1),'')
        choices.layout(0,0,20,3)
        choices.set(['one','two','three'])
        choices.select(0)
        compare(choices.currentIndex(),0)
        ked.key('down',choices)
        compare(choices.currentIndex(),1)
        input.layout(0,0,20,1)
        ked.type('xyz',input)
        compare(input.hasFocus(),true)
        compare(input.current(),'xyz')
        input.set('')
        editor.grabFocus()
    })
    await section("marks", async function ()
    {
        ked.screen.init()
        input.layout(0,0,20,1)
        input.state.loadLines(['abc'])
        input.grabFocus()
        input.state.setMainCursor(1,0)
        input.draw()
        compare(ked.screen.row(0),'abc')
        compare(ked.screen.textMarked()[0],`a${screen.MAIN_MARK}b${screen.END_MARK}c`)
        input.set('')
        editor.grabFocus()
        ked.screen.init()
        ked.screen.set(0,0,'a')
        ked.screen.set_mark(0,0,'selection')
        compare(ked.screen.textMarked()[0],`${screen.SELECT_MARK}a${screen.END_MARK}`)
        ked.screen.init()
        ked.screen.set(0,0,'a')
        ked.screen.set_mark(0,0,'highlight')
        compare(ked.screen.textMarked()[0],`${screen.HILGHT_MARK}a${screen.END_MARK}`)
    })
    await section("colors", async function ()
    {
        ked.screen.init()
        ked.screen.set(0,0,'a',[10,20,30],[1,2,3])
        line = ked.screen.textColored()[0]
        compare(line.includes('\x1b[48;2;1;2;3m'),true)
        compare(line.includes('\x1b[38;2;10;20;30m'),true)
        compare(line.includes('a'),true)
        compare(line.endsWith('\x1b[0m'),true)
        ked.screen.init()
        ked.screen.set(0,0,'a',[10,20,30],[1,2,3])
        ked.screen.set_mark(0,0,'main')
        line = ked.screen.textColored()[0]
        compare(line.includes(`${screen.MAIN_MARK}a${screen.END_MARK}`),true)
        ked.screen.init()
        ked.screen.set(0,0,'a',[10,20,30],[1,2,3])
        ked.screen.set_mark(0,0,'selection')
        line = ked.screen.textColored()[0]
        compare(line.includes(`${screen.SELECT_MARK}a${screen.END_MARK}`),true)
        ked.screen.init()
        ked.screen.set(0,0,'a',[10,20,30],[1,2,3])
        ked.screen.set_mark(0,0,'highlight')
        line = ked.screen.textColored()[0]
        compare(line.includes(`${screen.HILGHT_MARK}a${screen.END_MARK}`),true)
    })
}
toExport["harness"]._section_ = true
toExport["greeter"] = async function ()
{
    ked.screen.init()
    greet.show()
    greet.layout(0,0)
    greet.draw()
    compare(ked.screen.get_bg(0,23),[0,0,0])
    compare(ked.screen.get_bg(79,0),[0,0,0])
    greet.hide()
}
toExport["greeter"]._section_ = true
toExport["greeter"]._slow_ = true
toExport["syntax"] = async function ()
{
    await section("argument", async function ()
    {
        s = new syntax('test')
        s.setExt('kode')
        s.setLines(['class Foo'])
        x = 0
        y = 0
        clss = s.getClass(x,y)
        ch = 'F'
        compare(s.getColor(x,y,clss),s.getColor(x,y))
        compare(s.getChar(x,y,ch,clss),s.getChar(x,y,ch))
        origGetClass = s.getClass
        calls = 0
        s.getClass = function (cx, cy)
        {
            calls += 1
            return origGetClass(cx,cy)
        }
        s.getColor(x,y,clss)
        s.getChar(x,y,ch,clss)
        compare(calls,0)
        s.getColor(x,y)
        s.getChar(x,y,ch)
        compare(calls,2)
    })
    await section("getClasses", async function ()
    {
        s = new syntax('test')
        s.setExt('kode')
        lines = ['# header','f = (a) -> a + 1','   indented',"u = '🌈'",'']
        s.setLines(lines)
        lim = 40
        for (y = 0; y < lines.length; y++)
        {
            classes = s.getClasses(y)
            for (x = 0; x < lim; x++)
            {
                clss = classes[x]
                clss = (clss != null ? clss : 'text')
                exp = s.getClass(x,y)
                compare(clss,exp)
            }
        }
        compare(s.getClasses(4).length,0)
        compare((s.getClasses(1) === s.getClasses(1)),true)
        s.setLines(['# header','g = 2'])
        compare(s.getClasses(1)[0],s.getClass(0,1))
        compare(s.getClasses(1).length,5)
        s.setLines(lines)
        s.diss[0] = [{start:0,length:1,clss:''}]
        blank = s.getClasses(0)[0]
        compare(blank,'')
        hole = s.getClasses(0)[1]
        hole = (hole != null ? hole : 'text')
        compare(hole,'text')
    })
    await section("spans", async function ()
    {
        rows = [[{start:0,length:2,clss:'a'},{start:3,length:1,clss:'b'}],undefined]
        s = new syntax('test')
        s.setSpans(function (y)
        {
            return rows[y]
        })
        s.setLines(['xx y','zz'])
        compare(s.getClass(0,0),'a')
        compare(s.getClass(1,0),'a')
        compare(s.getClass(2,0),'text')
        compare(s.getClass(3,0),'b')
        compare(s.getClass(0,1),'text')
        compare(s.getClasses(0)[3],'b')
        rows[1] = [{start:0,length:2,clss:'c'}]
        s.setLines(['xx y','zz'])
        compare(s.getClass(1,1),'c')
        rows[2] = [{start:1,length:1,clss:'d'}]
        s.addSegl(kseg('qq'),'txt')
        compare(s.getClass(1,2),'d')
        compare(s.getClass(0,2),'text')
    })
    await section("wide characters", async function ()
    {
        s = new syntax('test')
        s.setExt('md')
        s.setLines(['ぁ あ ぃ い x','中x🌈y','a↔b'])
        classes = s.getClasses(0)
        var list1 = [0,2,4,6]
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            gi = list1[_b_]
            compare(classes[gi],'text unicode cjk')
        }
        compare(classes[8],'text')
        compare(s.getClass(2,0),'text unicode cjk')
        compare(s.getClass(8,0),'text')
        compare(s.getClass(0,1),'text unicode cjk')
        compare(s.getClass(1,1),'text')
        compare(s.getClass(2,1),'text unicode')
        compare(s.getClass(3,1),'text')
        compare(s.getClass(1,2),'text unicode arrow')
        compare(s.getClass(2,2),'text')
        s.addSegl(kseg('中x'),'md')
        compare(s.getClass(1,3),'text')
    })
    await section("setSegls", async function ()
    {
        same = function (edited, next)
        {
            var fresh

            fresh = new syntax('test')
            fresh.setExt('kode')
            fresh.setLines(next)
            for (y = 0; y < next.length; y++)
            {
                for (x = 0; x < 8; x++)
                {
                    compare(edited.getClass(x,y),fresh.getClass(x,y))
                }
            }
        }
        s = new syntax('test')
        s.setExt('kode')
        lines = kseg.segls(['a = 1','b = 2','c = 3'])
        s.setSegls(lines)
        keep = s.diss[0]
        next = [lines[0],kseg('bee = 22'),kseg('c = 333')]
        s.setSegls(next,lines)
        compare(s.diss[0] === keep,true)
        same(s,next)
        s = new syntax('test')
        s.setExt('kode')
        lines = ['a = 1','b = 2']
        s.setLines(lines)
        next = [lines[0],lines[1],kseg('c = 3')]
        s.setSegls(next,lines)
        compare(s.diss.length,3)
        same(s,next)
    })
}
toExport["syntax"]._section_ = true
toExport["rounded"] = async function ()
{
    await section("flat borders have no shadow", async function ()
    {
        opaque = function (img)
        {
            return Array.from(new Uint8Array(img.buff)).filter(function (v, i)
            {
                return i % 4 === 3 && v > 0
            }).length
        }
        var list2 = ['borderBottomRight','borderBottom','borderLeftBottom','borderRight','borderRightTop']
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            name = list2[_c_]
            shadowed = rounded[name](8,16,[255,0,0,255],false)
            flat = rounded[name](8,16,[255,0,0,255],true)
            compare((opaque(flat) < opaque(shadowed)),true)
        }
    })
}
toExport["rounded"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidXRpbC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC91dGlsLmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUNjLFdBQVA7T0FBWSxjQUFaO09BQW9CLGFBQXBCO09BQTJCLGNBQTNCO09BQW1DLGFBQW5DO09BQTBDLGNBQTFDOztPQUVjLGFBQVI7O09BQ1EsV0FBWDtPQUFnQixVQUFoQjtPQUFvQixjQUFwQjtPQUE0QixZQUE1QjtPQUFrQyxXQUFsQzs7T0FDQSxVQUFBO0lBQVc7O09BQ0EsV0FBZDs7T0FDYyxjQUFBOztBQUVyQixTQUFVLElBQUk7QUFDZCxTQUFVLElBQUksT0FBTztBQUNyQixVQUFVLElBQUksT0FBTztBQUNyQixRQUFVLElBQUk7QUFDZCxRQUFVLElBQUksS0FBSzs7Ozs7UUFPc0IsU0FBaEMsS0FBSyxrQkFBa0IsU0FBVztjQUVqQyxLQUFLO1FBRXdCLFFBQS9CLEtBQUssUUFBUSxTQUFTLFNBQVc7UUFDYixRQUFwQixLQUFLLFFBQVEsT0FBUztRQUV0QixVQUFVLE9BQU87UUFFa0IsU0FBbEMsT0FBTyxrQkFBa0IsU0FBVztjQUVuQztjQUNBLE9BQU87UUFFYSxTQUFyQixPQUFPLFNBQVEsTUFBUTtRQUV4QixRQUFRO1FBRVIsUUFBUSxTQUFRLE1BQU07UUFFUSxTQUE3QixFQUFFLGtCQUFrQixTQUFXO2NBRTlCLEVBQUU7Ozs7Ozs7O1FBTUosUUFBUSxTQUFRLE1BQU07UUFFWCxRQUFYLEVBQUUsU0FBVztRQUNQLFFBQU4sRUFBRSxJQUFNLE1BQU0sU0FBUztRQUNoQixRQUFQLEVBQUUsS0FBTyxNQUFNLEtBQUssRUFBRSxPQUFPLEVBQUU7UUFFL0IsUUFBUSxTQUFRLE1BQU0sS0FBSyxTQUFTO1FBRXpCLFFBQVgsRUFBRSxTQUFXO1FBQ1AsUUFBTixFQUFFLElBQU0sTUFBTSxTQUFTO1FBQ2hCLFFBQVAsRUFBRSxLQUFPLE1BQU0sS0FBSyxFQUFFLE9BQU8sRUFBRTs7OztRQUkvQixNQUFNLEtBQUssUUFBUTtjQUVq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
