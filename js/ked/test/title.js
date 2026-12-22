var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var actions, bad, c, cells, colors, editor, file, fresh, funcolHidden, i, items, logged, m, markd, name, novim, row, saved, setup, start, state, stored, tabs, text, texts, title, titlefile, type, w, want, wantOf, write, ws, _551_29_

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
import color from "../theme/color.js"

import harness from "../util/harness.js"

import msg from "../view/base/msg.js"

editor = ked.editor
setup = editor.setup
state = editor.state
title = ked.title
novim = title.titlenovim

function press (c)
{
    if (title.onKey(c,{combo:c,char:c}))
    {
        return true
    }
    return editor.onKey(c,{combo:c,char:c})
}

function loadText (text, x = 0, y = 0)
{
    setup({text:text,mc:[x,y],mode:'novim'})
    return editor.grabFocus()
}

function titleRow (w)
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
        titlefile = title.crumps
        titlefile.omitDir = true
        titlefile.set('~/s/ked/kode/foo.kode')
        titlefile.layout(0,0,20,1)
        compare(titlefile.bubble.rounded.includes(' foo'),true)
        compare(titlefile.bubble.rounded.includes('.kode'),false)
        compare(titlefile.bubble.syntax.getClass(1,0),'file_icon_kode')
        compare(titlefile.bubble.syntax.getClass(3,0),'file_kode')
        ked.screen.init()
        titlefile.draw()
        compare(ked.screen.get_fg(1,0),theme.syntax.file_icon_kode)
        compare(ked.screen.get_fg(3,0),theme.syntax.file_kode)
        titlefile.set('~/s/ked/kode/foo.txt')
        titlefile.layout(0,0,20,1)
        compare(titlefile.bubble.rounded.includes(' foo.txt'),true)
        compare(titlefile.bubble.syntax.getClass(6,0),'file_ext_txt')
        titlefile.set('~/s/ked/.todo')
        titlefile.layout(0,0,20,1)
        compare(titlefile.bubble.syntax.getClass(3,0),'file_todo')
        titlefile.omitDir = false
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
        press('backspace')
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
            press('backspace')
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
    await section("cleanup", async function ()
    {
        ked.newFile()
    })
}
toExport["title"]._section_ = true
toExport["messages"] = async function ()
{
    await section("a message bubble is made from the message post", async function ()
    {
        compare(msg.parse('hi'),{text:'hi',type:'info',symbol:undefined,fg:undefined,body:undefined,timeout:undefined})
        compare(msg.parse('hi',{symbol:'✔',fg:'#0f0'}),{text:'hi',type:'info',symbol:'✔',fg:[0,255,0],body:undefined,timeout:undefined})
        compare(msg.parse({error:'bad'}),{text:'bad',type:'error',symbol:undefined,fg:undefined,body:undefined,timeout:undefined})
        compare(msg.parse({info:'',symbol:'✔'}),{text:'',type:'info',symbol:'✔',fg:undefined,body:undefined,timeout:undefined})
        compare(msg.parse('t',{body:'b',timeout:0}),{text:'t',type:'info',symbol:undefined,fg:undefined,body:'b',timeout:0})
        compare(msg.parse({error:'e',timeout:500}),{text:'e',type:'error',symbol:undefined,fg:undefined,body:undefined,timeout:500})
        compare(msg.parse('t',{body:''}),{text:'t',type:'info',symbol:undefined,fg:undefined,body:undefined,timeout:undefined})
    })
    await section("the type decides the icon", async function ()
    {
        compare(msg.parse('q',{type:'ask'}).type,'ask')
        compare(msg.parse('q',{type:'nope'}).type,'info')
        compare(msg.parse({error:'q',type:'ask'}).type,'error')
        compare(msg.parse('q',{type:'tool',symbol:'x'}).symbol,'x')
        for (type in theme.message)
        {
            colors = theme.message[type]
            m = new msg(ked.screen,'title_test')
            m.fill('q',{type:type})
            compare([type,m.icon()],[type,icons[type]])
            compare(!_k_.empty((m.icon())),true)
        }
    })
    await section("a message bubble measures and draws in graphemes", async function ()
    {
        fresh = function (text, opt)
        {
            m = new msg(ked.screen,'title_test')
            m.fill(text,opt)
            m.setColor('empty',theme.title.dark)
            return m
        }
        wantOf = function (text, opt)
        {
            return fresh(text,opt).want()
        }
        compare(fresh('abc',{symbol:'✔'}).symbolText(),'✔ abc')
        compare(fresh('',{symbol:'✔'}).symbolText(),'✔ ')
        compare(wantOf('abc',{symbol:'✔'}),7)
        compare(wantOf('abc',{symbol:'✉︎'}),7)
        m = fresh('markdown',{symbol:'✉︎'})
        m.layout(0,0,12,1)
        ked.screen.init()
        m.draw()
        cells = (function() { var r = []; for (var i = 0; i < 12; i++){ r.push(i); } return r; }).apply(this).map(function (i)
        {
            return ked.screen.get_char(i,0)
        })
        compare(cells,['','✉︎',' ','m','a','r','k','d','o','w','n',''])
        m.layout(0,0,8,1)
        ked.screen.init()
        m.draw()
        compare([0,1,2,3,4,5,6,7].map(function (i)
        {
            return ked.screen.get_char(i,0)
        }),['','✉︎',' ','m','a','r','…',''])
        m.layout(0,0,3,1)
        ked.screen.init()
        m.draw()
        compare([0,1,2].map(function (i)
        {
            return ked.screen.get_char(i,0)
        }),['','✉︎',''])
        m.layout(0,0,2,1)
        ked.screen.init()
        m.draw()
        compare(ked.screen.get_char(0,0),' ')
    })
    await section("a msg brightens on hover and emits its click", async function ()
    {
        m = new msg(ked.screen,'title_test')
        m.fill('hover me')
        m.setColor('empty',theme.title.dark)
        m.layout(5,0,12,1)
        actions = []
        m.on('action',function (action)
        {
            return actions.push(action)
        })
        ked.screen.init()
        m.draw()
        compare(ked.screen.get_bg(7,0),theme.message.info.bg)
        m.onMouse({type:'move',cell:[7,0]})
        compare(m.hover,true)
        ked.screen.init()
        m.draw()
        compare(ked.screen.get_bg(7,0),color.brighten(theme.message.info.bg,msg.HOVER))
        m.onMouse({type:'press',cell:[7,0],button:'left'})
        compare(actions,['enter','click'])
        m.onMouse({type:'move',cell:[30,0]})
        compare(m.hover,false)
        ked.screen.init()
        m.draw()
        compare(ked.screen.get_bg(7,0),theme.message.info.bg)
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
        title.clearMessage()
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
        title.clearMessage()
        mode.stop(state,'novim')
    })
    await section("a message without text shows only its symbol", async function ()
    {
        title.setFile('~/s/ked/kode/foo.kode')
        post.emit('message',{info:'',symbol:'✔',fg:'#0f0'})
        row = titleRow(80)
        compare(title.widths.message,4)
        compare(row.includes('✔'),true)
        compare(ked.screen.get_fg(row.indexOf('✔'),0),[0,255,0])
        title.clearMessage()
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
        title.clearMessage()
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
    await section("a message tab hides the markup", async function ()
    {
        tabs = title.titletabs
        tabs.clear()
        post.emit('message','md',{body:'# Head\n\nSome **bold** text'})
        await ked.loadTab(tabs.tabs[0],'drop')
        state.setCursors([[0,0]])
        markd = mode.get(state,'markd')
        compare(state.markd === markd,true)
        compare(!_k_.empty((((_551_29_=markd.markup(2)) != null ? _551_29_.hide : undefined))),true)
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
            var _646_36_, _646_46_

            return ((_646_36_=t.file) != null ? _646_36_ : ((_646_46_=t.label) != null ? _646_46_ : 'untitled'))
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvdGl0bGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBSSxTQUFBOztPQUNNLFVBQUE7SUFBVTtJQUFLO0lBQUs7SUFBSztJQUFNOztPQUNyQixXQUFiOztPQUNhLFdBQVI7O09BQ1EsWUFBYjtPQUFtQixZQUFuQjtPQUF5QixZQUF6Qjs7T0FDYSxjQUFiOztPQUNhLFVBQVI7O0FBRVosU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPO0FBQ2hCLFFBQVMsT0FBTztBQUNoQixRQUFTLElBQUk7QUFDYixRQUFTLE1BQU07O1NBRWYsT0FBUTs7UUFDTSxNQUFNLE1BQU0sR0FBRyxNQUFNLEVBQUUsS0FBSzs7ZUFBcEM7O1dBQ0YsT0FBTyxNQUFNLEdBQUcsTUFBTSxFQUFFLEtBQUs7OztTQUVqQyxVQUFXLE1BQUssSUFBRSxHQUFFLElBQUU7O0lBQ2xCLE9BQU0sS0FBSyxLQUFLLElBQUksRUFBRSxHQUFHLEtBQUs7V0FDOUIsT0FBTzs7O1NBRVgsVUFBVzs7SUFDUCxNQUFNLE9BQU8sRUFBRSxFQUFFLEVBQUU7SUFDbkIsSUFBSSxPQUFPO0lBQ1gsTUFBTTtXQUNOLElBQUksT0FBTyxJQUFJOzs7Ozs7UUFNWCxNQUFNLFFBQVE7UUFDZCxJQUFJO1FBQ3FDLFFBQXpDLElBQUksT0FBTyxJQUFJLEdBQUcsU0FBUyxLQUFnQjtRQUNGLFFBQXpDLElBQUksT0FBTyxJQUFJLEdBQUcsU0FBUyxRQUFnQjtRQUNGLFFBQXpDLElBQUksT0FBTyxJQUFJLEdBQUcsU0FBUyxlQUFnQjs7OztRQUkzQyxPQUFNLEtBQUssS0FBSyxJQUFJLEVBQUU7UUFDdEIsT0FBTztRQUVQLElBQUksTUFBTSxnQkFBZ0IsTUFBTSxlQUFlLElBQUksU0FBUyxJQUFJLFFBQVEsS0FBSztRQUV4QyxRQUFyQyxNQUFNLEVBQUUsTUFBTSxjQUFLOzttQkFBTSxLQUFLLElBQUk7WUFBTSxJQUFJOzs7O1FBSTVDLE1BQU0sUUFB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
