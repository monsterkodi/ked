var toExport = {}
var _k_ = {isStr: function (o) {return typeof o === 'string' || o instanceof String}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var a, b, blank, c, calls, ch, choices, classes, clss, crumbs, dir, e, editor, exp, f, file, flat, gi, greet, hole, i, input, keep, lim, line, lines, loading, log, name, next, old, opaque, origGetClass, other, own, r, rest, row, rows, running, s, s2, same, shadowed, stat, temp, text, x, y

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
let post = kxk.post

import mode from "../edit/mode.js"

import rounded from "../util/img/rounded.js"

import fs from "fs"

editor = ked.editor
crumbs = ked.dircol.crumps
choices = ked.quicky.choices
input = ked.input
greet = ked.menu.greet

function logText (...items)
{
    return items.map(function (i)
    {
        return (_k_.isStr(i) ? i : logfile.marker(i[0],i[1]))
    }).join('\n') + '\n'
}

function alive (...pids)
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
            config.data = null
            config.presets = {}
            post.emit('config.loaded',config.data)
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
        await section("query returns the recent lines", async function ()
        {
            log = new logfile('q-1',{test:true})
            compare(log.query(10),[])
            log.write('one')
            log.write('two\nthree')
            log.write('\x1b[31mfour\x1b[0m')
            compare(log.query(10),['one','two','three','four'])
            compare(log.query(2),['three','four'])
            compare(log.query(10,'T'),['two','three'])
            compare(log.query(1,'o'),['four'])
            compare(log.query(10,'xyz'),[])
        })
        await section("query keeps only the last 1000 lines", async function ()
        {
            log = new logfile('q-2',{test:true})
            for (i = 0; i < 1005; i++)
            {
                log.write(`line ${i}`)
            }
            compare(log.query(2000).length,1000)
            compare(log.query(2000)[0],'line 5')
            compare(log.query(1),['line 1004'])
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
    await section("tabs", async function ()
    {
        s = new syntax('test')
        s.setExt('plist')
        s.setLines(['\t<key>a</key>','x\t\t<b>','\t中<c>'])
        compare(s.getClass(1,0),'punct keyword')
        compare(s.getClass(2,0),'keyword')
        compare(s.getClass(5,0),'punct keyword')
        compare(s.getClass(6,0),'text')
        compare(s.getClass(9,0),'keyword')
        compare(s.getClass(12,0),'punct keyword')
        compare(s.getClass(0,1),'text')
        compare(s.getClass(3,1),'punct keyword')
        compare(s.getClass(4,1),'keyword')
        compare(s.getClass(1,2),'text unicode cjk')
        compare(s.getClass(2,2),'punct keyword')
        compare(s.getClass(3,2),'keyword')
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
toExport["harness"] = async function ()
{
    await section("dirt lists what differs from a fresh ked", async function ()
    {
        editor.setup({lines:['dirty']})
        compare(harness.dirt().lines,'dirty')
        editor.setup({lines:['']})
        compare(harness.dirt().lines,undefined)
    })
    await section("setup without a layout restores the neutral size", async function ()
    {
        editor.setup({layout:[0,0,30,6],lines:['abc']})
        compare(harness.dirt().editor,[5,0,29,5])
        editor.setup({lines:['']})
        compare(harness.dirt().editor,undefined)
    })
    await section("the map is off unless a test shows it", async function ()
    {
        compare(editor.mapscr.visible(),false)
        post.emit('popup.hide','macro')
        post.emit('greet.hide')
        compare(editor.mapscr.visible(),false)
        editor.setup({show:'mapscr'})
        compare(editor.mapscr.visible(),true)
        ked.cleanup()
        compare(editor.mapscr.visible(),false)
    })
}
toExport["harness"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidXRpbC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC91dGlsLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQ2MsV0FBUDtPQUFZLGNBQVo7T0FBb0IsYUFBcEI7T0FBMkIsY0FBM0I7T0FBbUMsYUFBbkM7T0FBMEMsY0FBMUM7O09BRWMsYUFBUjs7T0FDUSxXQUFYO09BQWdCLFVBQWhCO09BQW9CLGNBQXBCO09BQTRCLFlBQTVCO09BQWtDLFdBQWxDOztPQUNBLFVBQUE7SUFBVztJQUFNOztPQUNOLFdBQWQ7O09BQ2MsY0FBQTs7T0FDakIsU0FBQTs7QUFFSixTQUFVLElBQUk7QUFDZCxTQUFVLElBQUksT0FBTztBQUNyQixVQUFVLElBQUksT0FBTztBQUNyQixRQUFVLElBQUk7QUFDZCxRQUFVLElBQUksS0FBSzs7U0FFbkIsU0FBVTs7V0FBWSxNQUFNLGNBQUs7O2dCQUFXLFVBQUwsS0FBVyxJQUFJLFFBQVEsT0FBTyxFQUFFLEdBQUcsRUFBRTtPQUFLLEtBQUssUUFBUTs7O1NBQzlGLE9BQVU7O3FCQUFZOztzQkFBUSxJQUFPOzs7Ozs7Ozs7WUFTSSxTQUFoQyxLQUFLLGtCQUFrQixTQUFXO2tCQUVqQyxLQUFLO1lBRXdCLFFBQS9CLEtBQUssUUFBUSxTQUFTLFNBQVc7WUFDYixRQUFwQixLQUFLLFFBQVEsT0FBUztZQUV0QixVQUFVLE9BQU87WUFFa0IsU0FBbEMsT0FBTyxrQkFBa0IsU0FBVztrQkFFbkM7a0JBQ0EsT0FBTztZQUVhLFNBQXJCLE9BQU8sU0FBUSxNQUFRO1lBRXhCLE9BQU8sT0FBVTtZQUNqQixPQUFPO1lBQ1AsS0FBSyxLQUFLLGdCQUFnQixPQUFPO1lBRWpDLFFBQVE7WUFFUixRQUFRLFNBQVEsTUFBTTtZQUVRLFNBQTdCLEVBQUUsa0JBQWtCLFNBQVc7a0JBRTlCLEVBQUU7Ozs7Ozs7WUFNSixRQUFRLFNBQVEsTUFBTTtZQUVYLFFBQVgsRUFBRSxTQUFXO1lBQ1AsUUFBTixFQUFFLElBQU0sTUFBTSxTQUFTO1lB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
