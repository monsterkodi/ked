var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var bad, c, cells, colors, crumbs, editor, file, funcolHidden, i, items, loadText, logged, markd, msg, name, novim, press, row, saved, setup, start, state, stored, tabs, text, texts, title, titlefile, titleRow, w, want, write, ws, _572_29_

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
    await section("shift+return is a return", async function ()
    {
        setup({text:'ab',mc:[1,0]})
        editor.grabFocus()
        ked.onKey('shift+return',{combo:'shift+return',key:'return',mod:'shift',char:'\n'})
        compare(state.s.lines.map(function (l)
        {
            return kseg.str(l)
        }),['a','b'])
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
        compare(!_k_.empty((((_572_29_=markd.markup(2)) != null ? _572_29_.hide : undefined))),true)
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
            var _667_36_, _667_46_

            return ((_667_36_=t.file) != null ? _667_36_ : ((_667_46_=t.label) != null ? _667_46_ : 'untitled'))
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvdGl0bGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBSSxTQUFBOztPQUNNLFVBQUE7SUFBVTtJQUFLO0lBQUs7SUFBSztJQUFNOztPQUNyQixXQUFiOztPQUNhLFdBQVI7O09BQ1EsWUFBYjtPQUFtQixZQUFuQjs7T0FDYSxjQUFiOztPQUNhLGdCQUFSOztBQUVaLFNBQVMsSUFBSTtBQUNiLFFBQVMsT0FBTztBQUNoQixRQUFTLE9BQU87QUFDaEIsUUFBUyxJQUFJO0FBQ2IsUUFBUyxNQUFNO0FBQ2YsU0FBUyxNQUFNOztBQUVmLGtCQUFROztRQUNNLE1BQU0sTUFBTSxHQUFHLE1BQU0sRUFBRSxLQUFLOztlQUFwQzs7V0FDRixPQUFPLE1BQU0sR0FBRyxNQUFNLEVBQUUsS0FBSzs7O0FBRWpDLHFCQUFXLE1BQUssSUFBRSxHQUFFLElBQUU7O0lBQ2xCLE9BQU0sS0FBSyxLQUFLLElBQUksRUFBRSxHQUFHLEtBQUs7V0FDOUIsT0FBTzs7O0FBRVgscUJBQVc7O0lBQ1AsTUFBTSxPQUFPLEVBQUUsRUFBRSxFQUFFO0lBQ25CLElBQUksT0FBTztJQUNYLE1BQU07V0FDTixJQUFJLE9BQU8sSUFBSTs7Ozs7O1FBTVgsTUFBTSxRQUFRO1FBQ2QsSUFBSTtRQUNxQyxRQUF6QyxJQUFJLE9BQU8sSUFBSSxHQUFHLFNBQVMsS0FBZ0I7UUFDRixRQUF6QyxJQUFJLE9BQU8sSUFBSSxHQUFHLFNBQVMsUUFBZ0I7UUFDRixRQUF6QyxJQUFJLE9BQU8sSUFBSSxHQUFHLFNBQVMsZUFBZ0I7Ozs7UUFJM0MsT0FBTSxLQUFLLEtBQUssSUFBSSxFQUFFO1FBQ3RCLE9BQU87UUFFUCxJQUFJLE1BQU0sZ0JBQWdCLE1BQU0sZUFBZSxJQUFJLFNBQVMsSUFBSSxRQUFRLEtBQUs7UUFFeEMsUUFBckMsTUFBTSxFQUFFLE1BQU0sY0FBSzs7bUJBQU0sS0FBSyxJQUFJO1lBQU0sSUFBSTs7OztRQUk1QyxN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
