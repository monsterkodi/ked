var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var bad, c, cells, colors, crumbs, editor, file, funcolHidden, i, items, loadText, logged, markd, msg, name, novim, press, row, saved, setup, start, state, stored, tabs, text, texts, title, titlefile, titleRow, w, want, write, ws, _563_29_

import fs from "fs"

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let util = kxk.util
let post = kxk.post
let sleep = kxk.sleep
let noon = kxk.noon

import mode from "../edit/mode.js"

import belt from "../edit/tool/belt.js"

import theme from "../theme/theme.js"
import icons from "../theme/icons.js"

import harness from "../util/harness.js"

import msgbubble from "../view/base/msgbubble.js"

editor = ked.editor
setup = editor.setup
state = editor.state
title = ked.title
novim = title.titlenovim
crumbs = title.crumbs

press = function (c)
{
    if (title.onKey(c,{combo:c,char:c}))
    {
        return true
    }
    return editor.onKey(c,{combo:c,char:c})
}

loadText = function (text, x = 0, y = 0)
{
    setup({text:text,mc:[x,y],mode:'novim'})
    return editor.grabFocus()
}

titleRow = function (w)
{
    title.layout(0,0,w,1)
    ked.screen.init()
    title.draw()
    return ked.screen.row(0)
}
toExport["title"] = async function ()
{
    await section("title setFile", async function ()
    {
        title.setFile('~/s/ked/kode/doesntexist')
        ked.draw()
        compare(ked.screen.row(0).includes('~'),true)
        compare(ked.screen.row(0).includes('kode'),true)
        compare(ked.screen.row(0).includes('doesntexist'),true)
    })
    await section("the crumbs show the folder of a file", async function ()
    {
        title.setFile('~/s/ked/kode/doesntexist')
        title.layout(0,0,80,1)
        ked.screen.init()
        title.draw()
        row = ked.screen.row(0)
        compare(row.includes('~'),true)
        compare(row.includes('kode'),true)
        compare(row.includes('doesntexist'),true)
    })
    await section("the title file has an icon and file colors", async function ()
    {
        titlefile = title.titlefile
        titlefile.set('~/s/ked/kode/foo.kode')
        compare(titlefile.rounded.includes(' foo'),true)
        compare(titlefile.rounded.includes('.kode'),false)
        compare(titlefile.syntax.getClass(0,0),'file_icon_kode')
        compare(titlefile.syntax.getClass(2,0),'file_kode')
        titlefile.layout(0,0,20,1)
        ked.screen.init()
        titlefile.draw()
        compare(ked.screen.get_fg(1,0),theme.syntax.file_icon_kode)
        compare(ked.screen.get_fg(3,0),theme.syntax.file_kode)
        titlefile.set('~/s/ked/kode/foo.txt')
        compare(titlefile.rounded.includes(' foo.txt'),true)
        compare(titlefile.syntax.getClass(5,0),'file_ext_txt')
        titlefile.set('~/s/ked/.todo')
        compare(titlefile.syntax.getClass(2,0),'file_todo')
    })
    await section("the novim command line", async function ()
    {
        loadText('one two')
        press(':')
        compare(novim.input.visible(),true)
        compare(novim.input.hasFocus(),true)
        var list = _k_.list('s/one')
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            c = list[_a_]
            press(c)
        }
        compare(state.s.highlights,[[0,0,3]])
        press('/')
        compare(state.s.highlights,[[0,0,3]])
        var list1 = _k_.list('1/')
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            c = list1[_b_]
            press(c)
        }
        press('return')
        compare(kseg.str(state.s.lines),'1 two')
        compare(novim.input.visible(),false)
        compare(state.hasFocus,true)
        compare(state.s.highlights,[])
        press(':')
        press('s')
        press('x')
        press('delete')
        compare(novim.input.current(),'s')
        press('esc')
        compare(novim.input.visible(),false)
        compare(kseg.str(state.s.lines),'1 two')
        loadText("a\nb\nc")
        press('V')
        press('j')
        press(':')
        compare(novim.input.current(),"'<,'>")
        press('esc')
        compare(novim.input.visible(),false)
        compare(state.novim.visual,'line')
        state.stopVisual()
        loadText('aa aa')
        press(':')
        var list2 = _k_.list('%s/aa/b/gc')
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            c = list2[_c_]
            press(c)
        }
        press('return')
        compare(state.s.highlights,[[0,0,2],[3,0,5]])
        compare(state.s.selections,[[0,0,2,0]])
        press('n')
        compare(state.s.selections,[[3,0,5,0]])
        press('y')
        compare(kseg.str(state.s.lines),'aa b')
        compare(state.s.highlights,[])
        loadText("foo bar foo")
        press('/')
        compare(novim.vinder.visible(),true)
        compare(novim.vinder.hasFocus(),true)
        compare(novim.vinder.current(),'foo')
        compare(state.s.highlights,[[0,0,3],[8,0,11]])
        for (i = 0; i < 4; i++)
        {
            press('delete')
        }
        compare(novim.vinder.current(),'')
        compare(state.s.highlights,[])
        press('b')
        compare(novim.vinder.current(),'b')
        compare(state.s.highlights,[[4,0,5]])
        press('esc')
        compare(novim.vinder.visible(),false)
        compare(state.s.highlights,[])
        compare(state.hasFocus,true)
        loadText("foo\nfoo")
        press('/')
        press('return')
        compare(novim.vinder.visible(),false)
        compare(state.s.highlights,[[0,0,3],[0,1,3]])
        compare(state.hasFocus,true)
        loadText("foo bar foo",2)
        press('/')
        compare(state.mainCursor(),[0,0])
        press('return')
        compare(state.mainCursor(),[0,0])
        state.setMainCursor(0,0)
        editor.grabFocus()
        press('/')
        press('return')
        compare(state.mainCursor(),[0,0])
        loadText("alpha beta alpha",7)
        press('/')
        compare(state.mainCursor(),[6,0])
        var list3 = _k_.list('alpha')
        for (var _d_ = 0; _d_ < list3.length; _d_++)
        {
            c = list3[_d_]
            press(c)
        }
        press('return')
        compare(state.mainCursor(),[11,0])
        loadText("foo bar foo",8)
        press('/')
        var list4 = _k_.list('bar')
        for (var _e_ = 0; _e_ < list4.length; _e_++)
        {
            c = list4[_e_]
            press(c)
        }
        press('return')
        compare(state.mainCursor(),[4,0])
        mode.stop(state,'novim')
    })
    await section("reverse search and the match position", async function ()
    {
        loadText("foo\nbar\nfoo\nbar\nfoo",0,4)
        press('?')
        compare(novim.vinder.visible(),true)
        compare(novim.vinder.current(),'foo')
        compare(state.s.highlights,[[0,0,3],[0,2,3],[0,4,3]])
        press('return')
        compare(novim.vinder.visible(),false)
        compare(state.mainCursor(),[0,4])
        compare(novim.novimText,'3/3')
        press('n')
        compare(state.mainCursor(),[0,2])
        compare(novim.novimText,'2/3')
        press('N')
        compare(state.mainCursor(),[0,4])
        compare(novim.novimText,'3/3')
        press('n')
        press('n')
        compare(state.mainCursor(),[0,0])
        compare(novim.novimText,'1/3')
        mode.stop(state,'novim')
    })
    await section("macro recording indicator", async function ()
    {
        loadText("one\ntwo")
        press('q')
        press('a')
        compare(novim.novimText,'recording @a')
        press('q')
        compare(novim.novimText,'recorded @a')
        mode.stop(state,'novim')
    })
    await section("novim history is navigated with up and down", async function ()
    {
        ked.session.clear()
        loadText('alpha beta alpha')
        press('/')
        var list5 = _k_.list('beta')
        for (var _f_ = 0; _f_ < list5.length; _f_++)
        {
            c = list5[_f_]
            press(c)
        }
        press('return')
        state.setMainCursor(0,0)
        editor.grabFocus()
        press('/')
        compare(novim.vinder.current(),'alpha')
        press('up')
        compare(novim.vinder.current(),'beta')
        press('down')
        compare(novim.vinder.current(),'alpha')
        press('esc')
        press(':')
        var list6 = _k_.list('foo')
        for (var _10_ = 0; _10_ < list6.length; _10_++)
        {
            c = list6[_10_]
            press(c)
        }
        press('return')
        press(':')
        compare(novim.input.current(),'')
        press('up')
        compare(novim.input.current(),'foo')
        press('down')
        compare(novim.input.current(),'')
        press('esc')
        ked.session.clear()
        mode.stop(state,'novim')
    })
}
toExport["title"]._section_ = true
toExport["messages"] = async function ()
{
    await section("a message bubble is made from the message post", async function ()
    {
        compare(msgbubble.make('hi'),{text:'hi',level:'info',symbol:'⦿',fg:undefined,body:undefined,timeout:undefined})
        compare(msgbubble.make('hi',{symbol:'✔',fg:'#0f0'}),{text:'hi',level:'info',symbol:'✔',fg:[0,255,0],body:undefined,timeout:undefined})
        compare(msgbubble.make({error:'bad'}),{text:'bad',level:'error',symbol:'⚠',fg:undefined,body:undefined,timeout:undefined})
        compare(msgbubble.make({info:'',symbol:'✔'}),{text:'',level:'info',symbol:'✔',fg:undefined,body:undefined,timeout:undefined})
        compare(msgbubble.make('t',{body:'b',timeout:0}),{text:'t',level:'info',symbol:'⦿',fg:undefined,body:'b',timeout:0})
        compare(msgbubble.make({error:'e',timeout:500}),{text:'e',level:'error',symbol:'⚠',fg:undefined,body:undefined,timeout:500})
        compare(msgbubble.make('t',{body:''}),{text:'t',level:'info',symbol:'⦿',fg:undefined,body:undefined,timeout:undefined})
    })
    await section("a message bubble measures and draws in graphemes", async function ()
    {
        compare(msgbubble.symbolText({text:'abc',symbol:'✔'}),'✔ abc')
        compare(msgbubble.symbolText({text:'',symbol:'✔'}),'✔')
        compare(msgbubble.width({text:'abc',symbol:'✔'}),7)
        compare(msgbubble.width({text:'abc',symbol:'✉︎'}),7)
        msg = msgbubble.make('markdown',{symbol:'✉︎'})
        title.titlemsg.layout(0,0,30,1)
        ked.screen.init()
        msgbubble.draw(title.titlemsg.cells,0,0,12,msg,theme.title.dark)
        cells = (function() { var r = []; for (var i = 0; i < 12; i++){ r.push(i); } return r; }).apply(this).map(function (i)
        {
            return ked.screen.get_char(i,0)
        })
        compare(cells,['','✉︎',' ','m','a','r','k','d','o','w','n',''])
        msg = msgbubble.make('markdown',{symbol:'✉︎'})
        ked.screen.init()
        msgbubble.draw(title.titlemsg.cells,0,0,8,msg,theme.title.dark)
        compare([0,1,2,3,4,5,6,7].map(function (i)
        {
            return ked.screen.get_char(i,0)
        }),['','✉︎',' ','m','a','r','…',''])
        ked.screen.init()
        msgbubble.draw(title.titlemsg.cells,0,0,3,msg,theme.title.dark)
        compare([0,1,2].map(function (i)
        {
            return ked.screen.get_char(i,0)
        }),['','✉︎',''])
        ked.screen.init()
        msgbubble.draw(title.titlemsg.cells,0,0,2,msg,theme.title.dark)
        compare(ked.screen.get_char(0,0),' ')
    })
    await section("the width budget shrinks in order", async function ()
    {
        items = [{want:10},{want:10,min:4},{want:10,min:3}]
        compare(title.hbox_shrink(items,30),[10,10,10])
        compare(title.hbox_shrink(items,25),[5,10,10])
        compare(title.hbox_shrink(items,12),[0,4,8])
        compare(title.hbox_shrink(items,5),[0,4,3])
    })
    await section("a message sits at the right end until it is clicked", async function ()
    {
        title.setFile('~/s/ked/kode/foo.kode')
        post.emit('message',{error:'no file name'})
        row = titleRow(80)
        compare(row.includes('⚠ no file name'),true)
        compare(row.indexOf('⚠'),80 - 1 - ('no file name'.length + 4) + 1)
        funcolHidden = ked.funcol.hidden()
        title.onMouse({type:'press',cell:[75,0],button:'left',count:1})
        compare(ked.funcol.hidden(),funcolHidden)
        compare(titleRow(80).includes('⚠'),false)
    })
    await section("the call site sets the symbol and its color", async function ()
    {
        title.setFile('~/s/ked/kode/foo.kode')
        post.emit('message','built',{symbol:'✔',fg:'#0f0'})
        row = titleRow(80)
        compare(row.includes('✔ built'),true)
        compare(ked.screen.get_fg(row.indexOf('✔'),0),[0,255,0])
        title.titlemsg.clear()
    })
    await section("novim shrinks first, then the message, then the crumbs", async function ()
    {
        loadText('one')
        title.setFile('~/s/ked/kode/foo.kode')
        novim.novimText = 'a long novim status'
        post.emit('message','a long message text')
        titleRow(200)
        want = Object.assign({},title.widths)
        bad = []
        for (w = 30; w <= ked.screen.cols; w++)
        {
            row = titleRow(w)
            ws = title.widths
            if (ws.message < 3)
            {
                bad.push([w,'message below 3'])
            }
            if (ws.message < want.message && ws.novim > 0)
            {
                bad.push([w,'message before novim'])
            }
            if (ws.crumbs < want.crumbs && ws.message > 3)
            {
                bad.push([w,'crumbs before message'])
            }
            if (!row.includes(' foo'))
            {
                bad.push([w,'file name'])
            }
            if (!row.includes('⦿'))
            {
                bad.push([w,'symbol'])
            }
            if ((3 < ws.message && ws.message < want.message) && !row.includes('…'))
            {
                bad.push([w,'ellipsis'])
            }
        }
        compare(bad,[])
        row = titleRow(30)
        compare(title.widths.message,3)
        compare(row.includes('⦿'),true)
        compare(row.includes('…'),false)
        title.titlemsg.clear()
        mode.stop(state,'novim')
    })
    await section("a message without text shows only its symbol", async function ()
    {
        title.setFile('~/s/ked/kode/foo.kode')
        post.emit('message',{info:'',symbol:'✔',fg:'#0f0'})
        row = titleRow(80)
        compare(title.widths.message,3)
        compare(row.includes('✔'),true)
        compare(ked.screen.get_fg(row.indexOf('✔'),0),[0,255,0])
        title.titlemsg.clear()
    })
    await section("ked errors are messages", async function ()
    {
        file = ked.currentFile
        ked.currentFile = null
        await ked.saveFile()
        compare(title.titlemsg.text,'no file name')
        ked.currentFile = file
        title.titlemsg.clear()
    })
    await section("a message with a body is logged", async function ()
    {
        logged = []
        write = ked.logfile.write
        ked.logfile.write = function (txt)
        {
            return logged.push(txt)
        }
        post.emit('message','plain')
        post.emit('message','long',{body:'one\ntwo',symbol:'✉︎'})
        post.emit('message',{error:'bad'})
        ked.logfile.write = write
        title.titlemsg.clear()
        title.titletabs.clear()
        compare(logged,['✉︎ long\none\ntwo','⚠ bad'])
    })
    await section("a message tab colors its whole name", async function ()
    {
        tabs = title.titletabs
        tabs.clear()
        post.emit('message','markdown please',{body:'text'})
        titleRow(120)
        name = 'markdown please'
        cells = (function() { var r = []; for (var i = 0; i < 120; i++){ r.push(i); } return r; }).apply(this).map(function (i)
        {
            return ked.screen.get_char(i,0)
        })
        start = (function() { var r = []; for (var i = 0; i < 120; i++){ r.push(i); } return r; }).apply(this).find(function (i)
        {
            return cells.slice(i,i + name.length).join('') === name
        })
        compare((start > 0),true)
        colors = (function() { var r = []; for (var i = 0; i < 'markdown please'.length; i++){ r.push(i); } return r; }).apply(this).map(function (i)
        {
            return ked.screen.get_fg(start + i,0).join(',')
        })
        compare(colors.filter(function (c)
        {
            return c !== colors[0]
        }),[])
        tabs.clear()
    })
    await section("a message with a body becomes the last tab", async function ()
    {
        tabs = title.titletabs
        tabs.clear()
        file = ked.currentFile
        post.emit('message','shown')
        post.emit('message','first',{body:'one\ntwo'})
        post.emit('message','second',{body:'three'})
        compare(tabs.tabs.map(function (t)
        {
            return t.label
        }),['first','second'])
        compare(tabs.tabs[0].state.s.lines.map(function (l)
        {
            return kseg.str(l)
        }),['one','two'])
        compare(tabs.tabs[1].state.s.lines.map(function (l)
        {
            return kseg.str(l)
        }),['three'])
        compare(tabs.tabs[0].state.wrap.ranges,[[0,1]])
        compare(tabs.tabs[1].state.wrap.ranges,[[0,0]])
        compare(tabs.tabs.map(function (t)
        {
            return t.state.syntax.ext
        }),['md','md'])
        compare(tabs.tabs.map(function (t)
        {
            return t.modes
        }),[['markd'],['markd']])
        compare(tabs.files.map(function (f)
        {
            return f.row.text
        }),[`${icons.msg} first`,`${icons.msg} second`])
        compare(title.titlemsg.text,'shown')
        compare(ked.currentFile,file)
        compare((tabs.active != null),false)
        await ked.loadTab(tabs.tabs[0],'drop')
        compare(state.s.lines.map(function (l)
        {
            return kseg.str(l)
        }),['one','two'])
        compare(tabs.tabs.map(function (t)
        {
            return t.label
        }),['second'])
        compare(tabs.active.label,'first')
        compare(tabs.active.text,'one\ntwo')
        compare(state.wrapsAll(),true)
        compare(state.syntax.ext,'md')
        compare(mode.isActive(state,'markd'),true)
        compare(title.titlefile.row.text,`${icons.msg} first`)
        title.fit()
        compare(title.titlefile.row.text,`${icons.msg} first`)
        state.insert('X')
        compare(state.isDirty(),true)
        state.toggleWrapAll()
        compare(state.wrapsAll(),false)
        await ked.reloadFile()
        compare(state.s.lines.map(function (l)
        {
            return kseg.str(l)
        }),['one','two'])
        compare(state.isDirty(),false)
        compare(state.mainCursor(),[0,0])
        compare(state.wrapsAll(),true)
        compare(state.syntax.ext,'md')
        ked.newTab()
        compare(tabs.tabs.map(function (t)
        {
            return t.label
        }),['first','second'])
        await ked.loadTab(tabs.tabs[0],'drop')
        state.insert('Y')
        state.moveCursors('eof')
        await ked.editFile()
        compare(state.s.lines.map(function (l)
        {
            return kseg.str(l)
        }),['one','two'])
        compare(state.isDirty(),false)
        state.insert('S')
        saved = await ked.saveFile()
        compare(saved,true)
        compare(state.isDirty(),false)
        compare(tabs.active.text,'Sone\ntwo')
        compare(title.titlemsg.text,'shown')
        state.insert('T')
        await ked.reloadFile()
        compare(state.s.lines.map(function (l)
        {
            return kseg.str(l)
        }),['Sone','two'])
        tabs.clear()
        tabs.active = null
        title.titlemsg.clear()
    })
    await section("a message tab hides the markup", async function ()
    {
        tabs = title.titletabs
        tabs.clear()
        post.emit('message','md',{body:'# Head\n\nSome **bold** text'})
        await ked.loadTab(tabs.tabs[0],'drop')
        state.setCursors([[0,0]])
        markd = mode.get(state,'markd')
        compare(state.markd === markd,true)
        compare(!_k_.empty((((_563_29_=markd.markup(2)) != null ? _563_29_.hide : undefined))),true)
        tabs.clear()
        tabs.active = null
    })
    await section("every buffer without a file owns its meta", async function ()
    {
        tabs = title.titletabs
        tabs.clear()
        post.emit('message','orig',{body:'original body'})
        await ked.loadTab(tabs.tabs[0],'drop')
        compare(tabs.active.text,'original body')
        ked.createFile()
        compare(tabs.tabs.map(function (t)
        {
            return t.label
        }),['orig'])
        compare(tabs.tabs[0].text,'original body')
        compare(tabs.active,{text:''})
        state.insert('zzz')
        saved = await ked.saveFile()
        compare(saved,true)
        compare(tabs.active.text,'zzz')
        compare(tabs.tabs[0].text,'original body')
        state.insert('q')
        await ked.reloadFile()
        compare(kseg.str(state.s.lines),'zzz')
        tabs.clear()
        tabs.active = null
    })
    await section("a message body with tabs is detabbed", async function ()
    {
        tabs = title.titletabs
        tabs.clear()
        post.emit('message','tabs',{body:'a\tb\n\tc\n\t'})
        compare(tabs.tabs[0].text,'a   b\n    c\n    ')
        compare(tabs.tabs[0].state.s.lines.map(function (l)
        {
            return kseg.str(l)
        }),['a   b','    c','    '])
        tabs.clear()
    })
    await section("a new file keeps what is in the way", async function ()
    {
        tabs = title.titletabs
        tabs.clear()
        ked.newFile()
        ked.createFile()
        compare(tabs.tabs.length,0)
        state.insert('draft')
        ked.createFile()
        compare(tabs.tabs.length,1)
        compare((tabs.tabs[0].label != null),false)
        compare(tabs.tabs[0].state.s.lines.map(function (l)
        {
            return kseg.str(l)
        }),['draft'])
        compare(tabs.active,{text:''})
        compare(kseg.str(state.s.lines),'')
        tabs.clear()
        tabs.active = null
    })
    await section("opening a file parks a message tab", async function ()
    {
        tabs = title.titletabs
        tabs.clear()
        file = ked.testFile('notes/a.txt')
        fs.writeFileSync(file,'file text')
        post.emit('message','kept',{body:'kept body'})
        await ked.loadTab(tabs.tabs[0],'drop')
        await ked.loadFile(file)
        compare(tabs.active,null)
        compare(tabs.tabs.map(function (t)
        {
            return t.label
        }),['kept'])
        compare(tabs.tabs[0].text,'kept body')
        tabs.clear()
    })
    await section("notes are stored in the session", async function ()
    {
        tabs = title.titletabs
        tabs.clear()
        file = ked.testFile('notes/b.txt')
        fs.writeFileSync(file,'file text')
        tabs.restore([file])
        post.emit('message','first',{body:'one\ntwo'})
        tabs.append(ked.makeNote(undefined,'draft'))
        tabs.append(ked.makeNote(undefined,''))
        ked.saveTabs()
        stored = ked.session.get('editor▸tabs')
        compare(stored,[file,{label:'first',text:'one\ntwo'},{text:'draft'}])
        tabs.clear()
        await ked.restoreTabs()
        compare(tabs.tabs.map(function (t)
        {
            var _658_36_, _658_46_

            return ((_658_36_=t.file) != null ? _658_36_ : ((_658_46_=t.label) != null ? _658_46_ : 'untitled'))
        }),[file,'first','untitled'])
        compare(tabs.tabs[1].text,'one\ntwo')
        compare(tabs.tabs[1].state.syntax.ext,'md')
        compare(tabs.tabs[1].modes,['markd'])
        compare(tabs.tabs[2].state.syntax.ext,'txt')
        compare(tabs.tabs[2].modes,[])
        tabs.clear()
        tabs.active = null
    })
    await section("the note in the editor is stored and restored", async function ()
    {
        tabs = title.titletabs
        tabs.clear()
        post.emit('message','now',{body:'# a\n- b: c'})
        await ked.loadTab(tabs.tabs[0],'drop')
        state.insert('x')
        ked.saveTabs()
        compare(ked.session.get('editor▸tabs'),[{label:'now',text:'x# a\n- b: c',current:true}])
        tabs.clear()
        tabs.active = null
        ked.newFile()
        await ked.restoreTabs()
        compare(tabs.active.label,'now')
        compare(tabs.active.text,'x# a\n- b: c')
        compare(state.s.lines.map(function (l)
        {
            return kseg.str(l)
        }),['x# a','- b: c'])
        compare(state.isDirty(),false)
        compare(tabs.tabs.length,0)
        tabs.clear()
        tabs.active = null
    })
    await section("an empty untitled buffer is the current one", async function ()
    {
        tabs = title.titletabs
        tabs.clear()
        ked.newFile()
        ked.saveTabs()
        compare(ked.session.get('editor▸tabs'),[{text:'',current:true}])
        tabs.clear()
        tabs.active = null
        ked.newFile()
        tabs.append(ked.makeNote(undefined,''))
        ked.saveTabs()
        compare(ked.session.get('editor▸tabs'),[{text:'',current:true}])
        tabs.clear()
        tabs.active = null
        await ked.restoreTabs()
        compare(tabs.active,{text:''})
        compare(tabs.tabs.length,0)
        compare(state.s.lines.length,1)
        ked.newFile()
        state.insert('x')
        ked.saveTabs()
        compare(ked.session.get('editor▸tabs'),[{text:'x',current:true}])
        tabs.clear()
        tabs.active = null
        ked.newFile()
    })
    await section("the last buffer comes back after a start", async function ()
    {
        tabs = title.titletabs
        tabs.clear()
        file = ked.testFile('notes/c.txt')
        fs.writeFileSync(file,'c text')
        ked.newFile()
        ked.setCurrentFile()
        tabs.active = null
        tabs.restore([file])
        ked.session.del('editor▸file')
        await ked.restoreCurrent()
        compare(ked.currentFile,file)
        compare(tabs.tabs.length,0)
        ked.newFile()
        tabs.restore([file])
        await ked.restoreCurrent()
        compare((ked.currentFile != null),false)
        compare(tabs.tabs.length,1)
        tabs.clear()
        tabs.active = null
        ked.newFile()
    })
    await section("session text survives the noon format", async function ()
    {
        texts = ['','- one\na: b\n\n  indented\n#x\nit\'s\n"q"\n| pipe\ntab\there\n ','\nlead','trail\n','\n\n',' ','a...b\n...\nc']
        var list7 = _k_.list(texts)
        for (var _11_ = 0; _11_ < list7.length; _11_++)
        {
            text = list7[_11_]
            compare(noon.parse(noon.stringify({tabs:[{label:'t',text:text}]},{indent:4,maxalign:8})),{tabs:[{label:'t',text:text}]})
        }
    })
}
toExport["messages"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvdGl0bGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBSSxTQUFBOztPQUNNLFVBQUE7SUFBVTtJQUFLO0lBQUs7SUFBSztJQUFNOztPQUNyQixXQUFiOztPQUNhLFdBQVI7O09BQ1EsWUFBYjtPQUFtQixZQUFuQjs7T0FDYSxjQUFiOztPQUNhLGdCQUFSOztBQUVaLFNBQVMsSUFBSTtBQUNiLFFBQVMsT0FBTztBQUNoQixRQUFTLE9BQU87QUFDaEIsUUFBUyxJQUFJO0FBQ2IsUUFBUyxNQUFNO0FBQ2YsU0FBUyxNQUFNOztBQUVmLGtCQUFROztRQUNNLE1BQU0sTUFBTSxHQUFHLE1BQU0sRUFBRSxLQUFLOztlQUFwQzs7V0FDRixPQUFPLE1BQU0sR0FBRyxNQUFNLEVBQUUsS0FBSzs7O0FBRWpDLHFCQUFXLE1BQUssSUFBRSxHQUFFLElBQUU7O0lBQ2xCLE9BQU0sS0FBSyxLQUFLLElBQUksRUFBRSxHQUFHLEtBQUs7V0FDOUIsT0FBTzs7O0FBRVgscUJBQVc7O0lBQ1AsTUFBTSxPQUFPLEVBQUUsRUFBRSxFQUFFO0lBQ25CLElBQUksT0FBTztJQUNYLE1BQU07V0FDTixJQUFJLE9BQU8sSUFBSTs7Ozs7O1FBTVgsTUFBTSxRQUFRO1FBQ2QsSUFBSTtRQUNxQyxRQUF6QyxJQUFJLE9BQU8sSUFBSSxHQUFHLFNBQVMsS0FBZ0I7UUFDRixRQUF6QyxJQUFJLE9BQU8sSUFBSSxHQUFHLFNBQVMsUUFBZ0I7UUFDRixRQUF6QyxJQUFJLE9BQU8sSUFBSSxHQUFHLFNBQVMsZUFBZ0I7Ozs7UUFJM0MsTUFBTSxRQUFRO1FBQ2QsTUFBTSxPQUFPLEVBQUUsRUFBRSxHQUFHO1FBQ3BCLElBQUksT0FBTztRQUNYLE1BQU07UUFFTixNQUFNLElBQUksT0FBTyxJQUFJO1FBRU0sUUFBM0IsSUFBSSxTQUFTLEtBQWdCO1FBQ0YsUUFBM0IsSUFBSSxTQUFTLFFBQWdCO1FBQ0YsUUFBM0IsSUFBSSxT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
