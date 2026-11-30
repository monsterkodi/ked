var toExport = {}
var blank, c, calls, ch, classes, clss, dir, exp, g, gi, h, hole, i, keep, lim, line, lines, loading, next, origGetClass, row, s, s2, same, x, y

import leak from "../util/leak.js"
import logfile from "../util/logfile.js"
import syntax from "../util/syntax.js"
import harness from "../util/harness.js"
import config from "../util/config.js"
import session from "../util/session.js"

import input from "../view/base/input.js"
import crumbs from "../view/base/crumbs.js"

import choices from "../view/menu/choices.js"
import greet from "../view/menu/greet.js"

import screen from "../view/screen/screen.js"

import kxk from "../../kxk.js"
let kseg = kxk.kseg

import nfs from "../../kxk/nfs.js"
import slash from "../../kxk/slash.js"
import watcher from "../../kxk/watcher.js"
import testdir from "../../kxk/testdir.js"

import mode from "../edit/mode.js"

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
        s = new session({fresh:true,headless_colors:true})
        compare(s.headless,true)
        compare(s.dir,slash.absolute("~/.config/ked/headless-sessions/"))
    })
    await section("history", async function ()
    {
        dir = testdir('ked-session-history-test')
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
}
toExport["session"]._section_ = true
toExport["harness"] = async function ()
{
    await section("write", async function ()
    {
        h = new harness
        compare(h.t.written(),'')
        h.t.write('hello')
        compare(h.t.written(),'hello')
    })
    await section("views", async function ()
    {
        h = new harness
        c = new crumbs(h.screen,'test_crumbs')
        c.layout(0,0,30,1)
        c.set('/home/kodi/s')
        c.draw()
        row = h.row(0)
        compare(row.includes('kodi'),true)
        compare(row.includes('s'),true)
        compare(h.row(1),'')
        h = new harness
        c = new choices(h.screen,'test_choices')
        c.layout(0,0,20,3)
        c.set(['one','two','three'])
        c.select(0)
        compare(c.currentIndex(),0)
        h.key(c,'down')
        compare(c.currentIndex(),1)
        h = new harness
        i = new input(h.screen,'test_input')
        i.layout(0,0,20,1)
        h.focus(i)
        compare(i.hasFocus(),true)
        h.type(i,'xyz')
        compare(i.current(),'xyz')
    })
    await section("marks", async function ()
    {
        h = new harness
        i = new input(h.screen,'test_input')
        i.layout(0,0,20,1)
        i.state.loadLines(['abc'])
        h.focus(i)
        i.state.setMainCursor(1,0)
        i.draw()
        compare(h.row(0),'abc')
        compare(h.rowMarked(0),`a${screen.MAIN_MARK}b${screen.END_MARK}c`)
        h = new harness
        h.screen.set(0,0,'a')
        h.screen.set_mark(0,0,'selection')
        compare(h.rowMarked(0),`${screen.SELECT_MARK}a${screen.END_MARK}`)
        h = new harness
        h.screen.set(0,0,'a')
        h.screen.set_mark(0,0,'highlight')
        compare(h.rowMarked(0),`${screen.HILGHT_MARK}a${screen.END_MARK}`)
    })
    await section("colors", async function ()
    {
        h = new harness
        h.screen.set(0,0,'a',[10,20,30],[1,2,3])
        line = h.screen.textColored()[0]
        compare(line.includes('\x1b[48;2;1;2;3m'),true)
        compare(line.includes('\x1b[38;2;10;20;30m'),true)
        compare(line.includes('a'),true)
        compare(line.endsWith('\x1b[0m'),true)
        h = new harness
        h.screen.set(0,0,'a',[10,20,30],[1,2,3])
        h.screen.set_mark(0,0,'main')
        line = h.screen.textColored()[0]
        compare(line.includes(`${screen.MAIN_MARK}a${screen.END_MARK}`),true)
        h = new harness
        h.screen.set(0,0,'a',[10,20,30],[1,2,3])
        h.screen.set_mark(0,0,'selection')
        line = h.screen.textColored()[0]
        compare(line.includes(`${screen.SELECT_MARK}a${screen.END_MARK}`),true)
        h = new harness
        h.screen.set(0,0,'a',[10,20,30],[1,2,3])
        h.screen.set_mark(0,0,'highlight')
        line = h.screen.textColored()[0]
        compare(line.includes(`${screen.HILGHT_MARK}a${screen.END_MARK}`),true)
    })
}
toExport["harness"]._section_ = true
toExport["greeter"] = async function ()
{
    h = new harness
    g = new greet(h.screen)
    g.show()
    g.layout(0,0)
    g.draw()
    compare(h.screen.get_bg(0,23),[0,0,0])
    compare(h.screen.get_bg(79,0),[0,0,0])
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
        s.diss[0] = [{start:0,length:1,clss:''}]
        blank = s.getClasses(0)[0]
        compare(blank,'')
        hole = s.getClasses(0)[1]
        hole = (hole != null ? hole : 'text')
        compare(hole,'text')
    })
    await section("wide characters", async function ()
    {
        s = new syntax('test')
        s.setExt('md')
        s.setLines(['ぁ あ ぃ い x','中x🌈y','a↔b'])
        classes = s.getClasses(0)
        var list = [0,2,4,6]
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            gi = list[_a_]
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
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidXRpbC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC91dGlsLmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUNjLFdBQVA7T0FBWSxjQUFaO09BQW9CLGFBQXBCO09BQTJCLGNBQTNCO09BQW1DLGFBQW5DO09BQTBDLGNBQTFDOztPQUVjLFlBQVQ7T0FBZSxhQUFmOztPQUNTLGNBQVI7T0FBZ0IsWUFBaEI7O09BQ1EsYUFBUjs7T0FDSCxVQUFBO0lBQVc7O09BQ0EsVUFBWDtPQUFlLFlBQWY7T0FBcUIsY0FBckI7T0FBNkIsY0FBN0I7O09BQ1csV0FBZDs7Ozs7O1FBT2tDLFNBQWhDLEtBQUssa0JBQWtCLFNBQVc7Y0FFakMsS0FBSztRQUV3QixRQUEvQixLQUFLLFFBQVEsU0FBUyxTQUFXO1FBQ2IsUUFBcEIsS0FBSyxRQUFRLE9BQVM7UUFFdEIsVUFBVSxPQUFPO1FBRWtCLFNBQWxDLE9BQU8sa0JBQWtCLFNBQVc7Y0FFbkM7Y0FDQSxPQUFPO1FBRWEsU0FBckIsT0FBTyxTQUFRLE1BQVE7UUFFeEIsUUFBUTtRQUVSLFFBQVEsU0FBUSxNQUFNO1FBRVEsU0FBN0IsRUFBRSxrQkFBa0IsU0FBVztjQUU5QixFQUFFOzs7Ozs7OztRQU1KLFFBQVEsU0FBUSxNQUFNO1FBRVgsUUFBWCxFQUFFLFNBQVc7UUFDUCxRQUFOLEVBQUUsSUFBTSxNQUFNLFNBQVM7UUFDaEIsUUFBUCxFQUFFLEtBQU8sTUFBTSxLQUFLLEVBQUUsT0FBTyxFQUFFO1FBRS9CLFFBQVEsU0FBUSxNQUFNLEtBQUssU0FBUztRQUV6QixRQUFYLEVBQUUsU0FBVztRQUNQLFFBQU4sRUFBRSxJQUFNLE1BQU0sU0FBUztRQUNoQixRQUFQLEVBQUUsS0FBTyxNQUFNLEtBQUssRUFBRSxPQUFPLEVBQUU7UUFFL0IsUUFBUSxTQUFRLE1BQU0sS0FBSyxnQkFBZ0I7UUFFaEMsUUFBWCxFQUFFLFNBQVc7UUFDUCxRQUFOLEVBQUUsSUFBTSxNQUFNLFNBQVM7Ozs7UUFJdkIsTUFBTSxRQUFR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
//# sourceURL=../../../kode/ked/test/util.kode
