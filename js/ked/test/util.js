var toExport = {}
var _k_ = {isStr: function (o) {return typeof o === 'string' || o instanceof String}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var a, alive, b, blank, c, calls, ch, choices, classes, clss, crumbs, dir, e, editor, exp, f, file, flat, gi, greet, hole, i, input, keep, lim, line, lines, loading, logText, name, next, old, opaque, origGetClass, other, own, r, rest, row, rows, running, s, s2, same, shadowed, stat, temp, text, x, y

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
toExport["util"] = async function ()
{
    await section("startup", async function ()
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
    })
    await section("session", async function ()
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
    await section("logfile", async function ()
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
    })
    await section("harness", async function ()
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
    })
}
toExport["util"]._section_ = true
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidXRpbC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC91dGlsLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQ2MsV0FBUDtPQUFZLGNBQVo7T0FBb0IsYUFBcEI7T0FBMkIsY0FBM0I7T0FBbUMsYUFBbkM7T0FBMEMsY0FBMUM7O09BRWMsYUFBUjs7T0FDUSxXQUFYO09BQWdCLFVBQWhCO09BQW9CLGNBQXBCO09BQTRCLFlBQTVCO09BQWtDLFdBQWxDOztPQUNBLFVBQUE7SUFBVzs7T0FDQSxXQUFkOztPQUNjLGNBQUE7O09BQ2pCLFNBQUE7O0FBRUosU0FBVSxJQUFJO0FBQ2QsU0FBVSxJQUFJLE9BQU87QUFDckIsVUFBVSxJQUFJLE9BQU87QUFDckIsUUFBVSxJQUFJO0FBQ2QsUUFBVSxJQUFJLEtBQUs7O0FBRW5CLG9CQUFVOztXQUFZLE1BQU0sY0FBSzs7Z0JBQVcsVUFBTCxLQUFXLElBQUksUUFBUSxPQUFPLEVBQUUsR0FBRyxFQUFFO09BQUssS0FBSyxRQUFROzs7QUFDOUYsa0JBQVU7O3FCQUFZOztzQkFBUSxJQUFPOzs7Ozs7Ozs7WUFTSSxTQUFoQyxLQUFLLGtCQUFrQixTQUFXO2tCQUVqQyxLQUFLO1lBRXdCLFFBQS9CLEtBQUssUUFBUSxTQUFTLFNBQVc7WUFDYixRQUFwQixLQUFLLFFBQVEsT0FBUztZQUV0QixVQUFVLE9BQU87WUFFa0IsU0FBbEMsT0FBTyxrQkFBa0IsU0FBVztrQkFFbkM7a0JBQ0EsT0FBTztZQUVhLFNBQXJCLE9BQU8sU0FBUSxNQUFRO1lBRXhCLFFBQVE7WUFFUixRQUFRLFNBQVEsTUFBTTtZQUVRLFNBQTdCLEVBQUUsa0JBQWtCLFNBQVc7a0JBRTlCLEVBQUU7Ozs7Ozs7WUFNSixRQUFRLFNBQVEsTUFBTTtZQUVYLFFBQVgsRUFBRSxTQUFXO1lBQ1AsUUFBTixFQUFFLElBQU0sTUFBTSxTQUFTO1lBQ2hCLFFBQVAsRUFBRSxLQUFPLE1BQU0sS0FBSyxFQUFFLE9BQU8sRUFBRTtZQUUvQixRQUFRLFNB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
