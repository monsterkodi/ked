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

import kseg from "../../kxk/kseg.js"
import nfs from "../../kxk/nfs.js"
import watcher from "../../kxk/watcher.js"
import slash from "../../kxk/slash.js"
import util from "../../kxk/util.js"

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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidXRpbC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC91dGlsLmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUNjLFdBQVA7T0FBWSxjQUFaO09BQW9CLGFBQXBCO09BQTJCLGNBQTNCO09BQW1DLGFBQW5DO09BQTBDLGNBQTFDOztPQUVjLFlBQVQ7T0FBZSxhQUFmOztPQUNTLGNBQVI7T0FBZ0IsWUFBaEI7O09BQ1EsYUFBUjs7T0FDUSxXQUFYO09BQWdCLFVBQWhCO09BQW9CLGNBQXBCO09BQTRCLFlBQTVCO09BQWtDLFdBQWxDOztPQUNXLFdBQWQ7Ozs7OztRQU9rQyxTQUFoQyxLQUFLLGtCQUFrQixTQUFXO2NBRWpDLEtBQUs7UUFFd0IsUUFBL0IsS0FBSyxRQUFRLFNBQVMsU0FBVztRQUNiLFFBQXBCLEtBQUssUUFBUSxPQUFTO1FBRXRCLFVBQVUsT0FBTztRQUVrQixTQUFsQyxPQUFPLGtCQUFrQixTQUFXO2NBRW5DO2NBQ0EsT0FBTztRQUVhLFNBQXJCLE9BQU8sU0FBUSxNQUFRO1FBRXhCLFFBQVE7UUFFUixRQUFRLFNBQVEsTUFBTTtRQUVRLFNBQTdCLEVBQUUsa0JBQWtCLFNBQVc7Y0FFOUIsRUFBRTs7Ozs7Ozs7UUFNSixRQUFRLFNBQVEsTUFBTTtRQUVYLFFBQVgsRUFBRSxTQUFXO1FBQ1AsUUFBTixFQUFFLElBQU0sTUFBTSxTQUFTO1FBQ2hCLFFBQVAsRUFBRSxLQUFPLE1BQU0sS0FBSyxFQUFFLE9BQU8sRUFBRTtRQUUvQixRQUFRLFNBQVEsTUFBTSxLQUFLLFNBQVM7UUFFekIsUUFBWCxFQUFFLFNBQVc7UUFDUCxRQUFOLEVBQUUsSUFBTSxNQUFNLFNBQVM7UUFDaEIsUUFBUCxFQUFFLEtBQU8sTUFBTSxLQUFLLEVBQUUsT0FBTyxFQUFFO1FBRS9CLFFBQVEsU0FBUSxNQUFNLEtBQUssZ0JBQWdCO1FBRWhDLFFBQVgsRUFBRSxTQUFXO1FBQ1AsUUFBTixFQUFFLElBQU0sTUFBTSxTQUFTOzs7O1FBSXZCLE1BQU0sS0FBSyxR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
//# sourceURL=../../../kode/ked/test/util.kode
