var toExport = {}
var blank, calls, ch, choices, classes, clss, crumbs, dir, editor, exp, f, gi, greet, hole, input, ked, keep, lim, line, lines, loading, next, origGetClass, row, s, s2, same, stat, x, y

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

import mode from "../edit/mode.js"

ked = await harness.ked()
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
}
toExport["session"]._section_ = true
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
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidXRpbC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC91dGlsLmtvZGUiXSwibWFwcGluZ3MiOiI7OztPQUNjLFdBQVA7T0FBWSxjQUFaO09BQW9CLGFBQXBCO09BQTJCLGNBQTNCO09BQW1DLGFBQW5DO09BQTBDLGNBQTFDOztPQUVjLGFBQVI7O09BQ1EsV0FBWDtPQUFnQixVQUFoQjtPQUFvQixjQUFwQjtPQUE0QixZQUE1QjtPQUFrQyxXQUFsQzs7T0FDVyxXQUFkOztBQUVQLFlBQVEsUUFBUTtBQUVoQixTQUFVLElBQUk7QUFDZCxTQUFVLElBQUksT0FBTztBQUNyQixVQUFVLElBQUksT0FBTztBQUNyQixRQUFVLElBQUk7QUFDZCxRQUFVLElBQUksS0FBSzs7Ozs7UUFPc0IsU0FBaEMsS0FBSyxrQkFBa0IsU0FBVztjQUVqQyxLQUFLO1FBRXdCLFFBQS9CLEtBQUssUUFBUSxTQUFTLFNBQVc7UUFDYixRQUFwQixLQUFLLFFBQVEsT0FBUztRQUV0QixVQUFVLE9BQU87UUFFa0IsU0FBbEMsT0FBTyxrQkFBa0IsU0FBVztjQUVuQztjQUNBLE9BQU87UUFFYSxTQUFyQixPQUFPLFNBQVEsTUFBUTtRQUV4QixRQUFRO1FBRVIsUUFBUSxTQUFRLE1BQU07UUFFUSxTQUE3QixFQUFFLGtCQUFrQixTQUFXO2NBRTlCLEVBQUU7Ozs7Ozs7O1FBTUosUUFBUSxTQUFRLE1BQU07UUFFWCxRQUFYLEVBQUUsU0FBVztRQUNQLFFBQU4sRUFBRSxJQUFNLE1BQU0sU0FBUztRQUNoQixRQUFQLEVBQUUsS0FBTyxNQUFNLEtBQUssRUFBRSxPQUFPLEVBQUU7UUFFL0IsUUFBUSxTQUFRLE1BQU0sS0FBSyxTQUFTO1FBRXpCLFFBQVgsRUFBRSxTQUFXO1FBQ1AsUUFBTixFQUFFLElBQU0sTUFBTSxTQUFTO1FBQ2hCLFFBQVAsRUFBRSxLQUFPLE1BQU0sS0FBSyxFQUFFLE9BQU8sRUFBRTs7OztRQUkvQixNQUFNLEtBQUssUUFBUTtjQUVqQixJQUFJLE9BQU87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
//# sourceURL=../../../kode/ked/test/util.kode
