var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var actions, bad, c, cells, colors, crumbs, editor, file, fresh, funcolHidden, i, icon, items, loadText, logged, m, markd, name, novim, press, row, saved, setup, start, state, stored, tabs, text, texts, title, titlefile, titleRow, type, w, want, wantOf, write, ws, _622_29_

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
        for (type in msg.ICONS)
        {
            icon = msg.ICONS[type]
            m = new msg(ked.screen,'title_test')
            m.fill('q',{type:type})
            compare([type,m.icon()],[type,icon])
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
    await section("ked errors are messages", async function ()
    {
        file = ked.currentFile
        ked.currentFile = null
        await ked.saveFile()
        compare(title.msg.text,'no file name')
        ked.currentFile = file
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
        compare(title.msg.text,'shown')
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
        compare(title.msg.text,'shown')
        state.insert('T')
        await ked.reloadFile()
        compare(state.s.lines.map(function (l)
        {
            return kseg.str(l)
        }),['Sone','two'])
        tabs.clear()
        tabs.active = null
        title.clearMessage()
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
        compare(!_k_.empty((((_622_29_=markd.markup(2)) != null ? _622_29_.hide : undefined))),true)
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
            var _717_36_, _717_46_

            return ((_717_36_=t.file) != null ? _717_36_ : ((_717_46_=t.label) != null ? _717_46_ : 'untitled'))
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGl0bGUuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3Rlc3QvdGl0bGUua29kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7T0FBSSxTQUFBOztPQUNNLFVBQUE7SUFBVTtJQUFLO0lBQUs7SUFBSztJQUFNOztPQUNyQixXQUFiOztPQUNhLFdBQVI7O09BQ1EsWUFBYjtPQUFtQixZQUFuQjtPQUF5QixZQUF6Qjs7T0FDYSxjQUFiOztPQUNhLFVBQVI7O0FBRVosU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPO0FBQ2hCLFFBQVMsT0FBTztBQUNoQixRQUFTLElBQUk7QUFDYixRQUFTLE1BQU07QUFDZixTQUFTLE1BQU07O0FBRWYsa0JBQVE7O1FBQ00sTUFBTSxNQUFNLEdBQUcsTUFBTSxFQUFFLEtBQUs7O2VBQXBDOztXQUNGLE9BQU8sTUFBTSxHQUFHLE1BQU0sRUFBRSxLQUFLOzs7QUFFakMscUJBQVcsTUFBSyxJQUFFLEdBQUUsSUFBRTs7SUFDbEIsT0FBTSxLQUFLLEtBQUssSUFBSSxFQUFFLEdBQUcsS0FBSztXQUM5QixPQUFPOzs7QUFFWCxxQkFBVzs7SUFDUCxNQUFNLE9BQU8sRUFBRSxFQUFFLEVBQUU7SUFDbkIsSUFBSSxPQUFPO0lBQ1gsTUFBTTtXQUNOLElBQUksT0FBTyxJQUFJOzs7Ozs7UUFNWCxNQUFNLFFBQVE7UUFDZCxJQUFJO1FBQ3FDLFFBQXpDLElBQUksT0FBTyxJQUFJLEdBQUcsU0FBUyxLQUFnQjtRQUNGLFFBQXpDLElBQUksT0FBTyxJQUFJLEdBQUcsU0FBUyxRQUFnQjtRQUNGLFFBQXpDLElBQUksT0FBTyxJQUFJLEdBQUcsU0FBUyxlQUFnQjs7OztRQUkzQyxPQUFNLEtBQUssS0FBSyxJQUFJLEVBQUU7UUFDdEIsT0FBTztRQUVQLElBQUksTUFBTSxnQkFBZ0IsTUFBTSxlQUFlLElBQUksU0FBUyxJQUFJLFFBQVEsS0FBSztRQUV4QyxRQUFyQyxNQUFNLEVBQUUsTUFBTSxjQUFLOzttQkFBTSxLQUFLLElBQUk7WUFBTSxJQUFJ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
