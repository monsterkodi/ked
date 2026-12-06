var toExport = {}
var _k_ = {isStr: function (o) {return typeof o === 'string' || o instanceof String}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var a, alive, b, blank, c, calls, ch, choices, classes, clss, crumbs, dir, draw, draws, e, editor, exp, f, file, flat, gi, greet, hole, i, input, keep, lim, line, lines, loading, logText, name, next, old, opaque, origGetClass, other, own, prev, r, rest, row, rows, running, s, s2, same, shadowed, stat, temp, text, x, y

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

import fs from "fs"

editor = ked.editor
crumbs = ked.dircol.crumbs
choices = ked.quicky.choices
input = ked.input
greet = ked.menu.greet

logText = function (...items)
{
    return items.map(function (i)
    {
        return (_k_.isStr(i) ? i : logfile.marker(i[0],i[1]))
    }).join('\n') + '\n'
}

alive = function (...pids)
{
    return function (pid)
    {
        return _k_.in(pid,pids)
    }
}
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
    await section("cleanOldSessions keeps the newest and the running", async function ()
    {
        dir = util.testDir('ked-session-clean-test')
        running = `1xa000-${process.pid}.noon`
        old = (function () { var r_a_ = []; for (i = 0; i < 13; i++)  { r_a_.push(`1xa01${i.toString(36)}.noon`)  } return r_a_ }).bind(this)()
        temp = '.1xa010.noon.123'
        var list = _k_.list([running,temp].concat(old))
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            name = list[_b_]
            fs.writeFileSync(slash.path(dir,name),'')
        }
        s = new session({fresh:true})
        s.dir = dir
        await s.cleanOldSessions()
        compare(fs.readdirSync(dir).sort(),[temp,running].concat(old.slice(2)))
        await s.cleanOldSessions(20)
        compare(fs.readdirSync(dir).length,13)
        await nfs.remove(dir)
    })
}
toExport["session"]._section_ = true
toExport["logfile"] = async function ()
{
    await section("prune cuts finished sessions", async function ()
    {
        a = logText(['start','a-1'],'aaa',['end','a-1'])
        b = logText(['start','b-2'],'bbb',['end','b-2'])
        c = logText(['start','c-3'],'ccc',['end','c-3'])
        compare(logfile.prune(a + b + c,{keep:0,alive:alive()}),c)
        compare(logfile.prune(a + b + c,{keep:c.length,alive:alive()}),c)
        compare(logfile.prune(a + b + c,{keep:c.length + 1,alive:alive()}),b + c)
        compare(logfile.prune(c,{keep:0,alive:alive()}),c)
    })
    await section("prune keeps running sessions", async function ()
    {
        a = logText(['start','a-1'],'aaa')
        b = logText(['start','b-2'],'bbb',['end','b-2'])
        c = logText(['start','c-3'],'ccc')
        compare(logfile.prune(a + b + c,{keep:0,alive:alive(1)}),a + b + c)
        compare(logfile.prune(a + b + c,{keep:0,alive:alive(3)}),c)
        compare(logfile.prune(a + b + c,{keep:0,alive:alive()}),c)
    })
    await section("prune treats a restarted session by its last marker", async function ()
    {
        a = logText(['start','a-1'],'aaa',['end','a-1'])
        r = logText(['start','a-1'],'rrr')
        e = logText(['end','a-1'])
        b = logText(['start','b-2'],'bbb',['end','b-2'])
        compare(logfile.prune(a + r + b,{keep:0,alive:alive(1)}),r + b)
        compare(logfile.prune(a + r + e + b,{keep:0,alive:alive(1)}),b)
    })
    await section("prune keeps interleaved lines after the cut", async function ()
    {
        text = logText(['start','a-1'],'a1',['start','b-2'],'a2',['end','a-1'],'b1')
        rest = logText(['start','b-2'],'a2',['end','a-1'],'b1')
        compare(logfile.prune(text,{keep:0,alive:alive(2)}),rest)
    })
    await section("pruneFile rewrites only above max", async function ()
    {
        file = util.testFile('logfile/ked.log')
        a = logText(['start','a-1'],'aaa',['end','a-1'])
        b = logText(['start','b-2'],'bbb',['end','b-2'])
        fs.writeFileSync(file,a + b)
        logfile.pruneFile(file,{max:Buffer.byteLength(a + b),keep:0,alive:alive()})
        compare(fs.readFileSync(file,'utf8'),a + b)
        logfile.pruneFile(file,{max:10,keep:0,alive:alive()})
        compare(fs.readFileSync(file,'utf8'),b)
        logfile.pruneFile(util.testPath('logfile/missing.log'),{max:10,keep:0,alive:alive()})
        compare(fs.existsSync(util.testPath('logfile/missing.log')),false)
    })
}
toExport["logfile"]._section_ = true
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
        var list1 = ['text/new.txt','sheet/new.sheet']
        for (var _c_ = 0; _c_ < list1.length; _c_++)
        {
            f = list1[_c_]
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
        var list2 = [0,2,4,6]
        for (var _d_ = 0; _d_ < list2.length; _d_++)
        {
            gi = list2[_d_]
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
        var list3 = ['borderBottomRight','borderBottom','borderLeftBottom','borderRight','borderRightTop']
        for (var _e_ = 0; _e_ < list3.length; _e_++)
        {
            name = list3[_e_]
            shadowed = rounded[name](8,16,[255,0,0,255],false)
            flat = rounded[name](8,16,[255,0,0,255],true)
            compare((opaque(flat) < opaque(shadowed)),true)
        }
    })
}
toExport["rounded"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidXRpbC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC91dGlsLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQ2MsV0FBUDtPQUFZLGNBQVo7T0FBb0IsYUFBcEI7T0FBMkIsY0FBM0I7T0FBbUMsYUFBbkM7T0FBMEMsY0FBMUM7O09BRWMsYUFBUjs7T0FDUSxXQUFYO09BQWdCLFVBQWhCO09BQW9CLGNBQXBCO09BQTRCLFlBQTVCO09BQWtDLFdBQWxDOztPQUNBLFVBQUE7SUFBVzs7T0FDQSxXQUFkOztPQUNjLGNBQUE7O09BQ2pCLFNBQUE7O0FBRUosU0FBVSxJQUFJO0FBQ2QsU0FBVSxJQUFJLE9BQU87QUFDckIsVUFBVSxJQUFJLE9BQU87QUFDckIsUUFBVSxJQUFJO0FBQ2QsUUFBVSxJQUFJLEtBQUs7O0FBRW5CLG9CQUFVOztXQUFZLE1BQU0sY0FBSzs7Z0JBQVcsVUFBTCxLQUFXLElBQUksUUFBUSxPQUFPLEVBQUUsR0FBRyxFQUFFO09BQUssS0FBSyxRQUFROzs7QUFDOUYsa0JBQVU7O3FCQUFZOztzQkFBUSxJQUFPOzs7Ozs7O1FBT0ksU0FBaEMsS0FBSyxrQkFBa0IsU0FBVztjQUVqQyxLQUFLO1FBRXdCLFFBQS9CLEtBQUssUUFBUSxTQUFTLFNBQVc7UUFDYixRQUFwQixLQUFLLFFBQVEsT0FBUztRQUV0QixVQUFVLE9BQU87UUFFa0IsU0FBbEMsT0FBTyxrQkFBa0IsU0FBVztjQUVuQztjQUNBLE9BQU87UUFFYSxTQUFyQixPQUFPLFNBQVEsTUFBUTtRQUV4QixRQUFRO1FBRVIsUUFBUSxTQUFRLE1BQU07UUFFUSxTQUE3QixFQUFFLGtCQUFrQixTQUFXO2NBRTlCLEVBQUU7Ozs7Ozs7O1FBTUosUUFBUSxTQUFRLE1BQU07UUFFWCxRQUFYLEVBQUUsU0FBVztRQUNQLFFBQU4sRUFBRSxJQUFNLE1BQU0sU0FBUztRQUNoQixRQUFQLEVBQUUsS0FBTyxNQUFNLEtBQUssRUFBRSxPQUFPLEVBQUU7UUFFL0IsUUFBUSxTQUFRLE1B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
