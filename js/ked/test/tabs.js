var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var dot, editor, emit, end, events, file, files, fresh, full, hear, heard, id, item, moved, names, parkDisk, press, row, single, state, tabs, tf, title, titleRow, x

import kxk from "../../kxk.js"
let post = kxk.post
let slash = kxk.slash

import harness from "../util/harness.js"

import theme from "../theme/theme.js"

import fs from "fs"

editor = ked.editor
state = editor.state
title = ked.title
tabs = title.titletabs

files = function ()
{
    return tabs.tabs.map(function (t)
    {
        return t.file
    })
}

fresh = async function ()
{
    tabs.clear()
    return await ked.load('files/text/ipsum.txt')
}

parkDisk = async function (text, dirty)
{
    var file

    tabs.clear()
    file = ked.testFile('tabs/disk.txt')
    fs.writeFileSync(file,'before')
    await ked.load('tabs/disk.txt')
    if (dirty)
    {
        state.insert('x')
    }
    ked.newTab()
    fs.writeFileSync(file,text)
    return file
}

press = function (combo)
{
    return ked.onKey(combo,{combo:combo})
}

names = function ()
{
    return files().map(function (f)
    {
        return (f != null ? f.split('/').pop() : undefined)
    })
}

titleRow = function (w = 200)
{
    title.layout(0,0,w,1)
    ked.screen.init()
    title.draw()
    return ked.screen.row(0)
}
toExport["tabs"] = async function ()
{
    await section("cmd+t parks the buffer", async function ()
    {
        await fresh()
        state.insert('x')
        ked.onKey('cmd+t',{combo:'cmd+t'})
        compare(tabs.tabs.length,1)
        compare(tabs.tabs[0].file.endsWith('ipsum.txt'),true)
        compare(state.getText(),'')
        compare(state.isDirty(),false)
        compare(ked.currentFile,undefined)
    })
    await section("the cell rect stays with the editor", async function ()
    {
        await fresh()
        state.setCellRect({x:1,y:1,w:3,h:2},false,[255,0,0])
        id = state.cellRectId
        compare((id != null),true)
        ked.newTab()
        compare(tabs.tabs[0].state.cellRectId,undefined)
        state.setCellRect({x:2,y:1,w:3,h:2},false,[255,0,0])
        ked.loadTab(tabs.tabs[0])
        compare(tabs.tabs[0].state.cellRectId,undefined)
        state.setCellRect(null,false,[255,0,0])
    })
    await section("loading a tab swaps it in", async function ()
    {
        await fresh()
        state.insert('x')
        ked.newTab()
        state.insert('new')
        ked.loadTab(tabs.tabs[0])
        compare(ked.currentFile.endsWith('ipsum.txt'),true)
        compare(state.getText().startsWith('xLorem'),true)
        compare(state.isDirty(),true)
        compare(files(),[undefined])
        compare(tabs.tabs[0].state.s.lines.length,1)
        state.undo()
        compare(state.getText().startsWith('Lorem'),true)
        ked.loadTab(tabs.tabs[0])
        compare(state.getText(),'new')
        compare(ked.currentFile,undefined)
    })
    await section("the parked buffer becomes the first tab", async function ()
    {
        await fresh()
        ked.newTab()
        await ked.load('files/text/single.txt')
        ked.newTab()
        compare(files().map(function (f)
        {
            return (f != null ? f.split('/').pop() : undefined)
        }),['single.txt','ipsum.txt'])
        ked.loadTab(tabs.tabs[1])
        compare(files().map(function (f)
        {
            return (f != null ? f.split('/').pop() : undefined)
        }),[undefined,'single.txt'])
    })
    await section("listeners hear the swap", async function ()
    {
        await fresh()
        ked.newTab()
        heard = []
        events = ['lines.changed','view.changed','colors.changed','cursorsSet']
        emit = state.emit
        state.emit = function (e, ...args)
        {
            heard.push(e)
            return emit.call(state,e,...args)
        }
        ked.loadTab(tabs.tabs[0])
        delete state.emit
        compare(events.filter(function (e)
        {
            return _k_.in(e,heard)
        }),events)
    })
    await section("shift+cmd+t closes the buffer", async function ()
    {
        await fresh()
        ked.newTab()
        press('shift+cmd+t')
        compare(ked.currentFile.endsWith('ipsum.txt'),true)
        compare(tabs.tabs.length,0)
        press('shift+cmd+t')
        compare(ked.currentFile,undefined)
        compare(state.getText(),'')
    })
    await section("a dirty buffer closes on the second press", async function ()
    {
        await fresh()
        ked.newTab()
        state.insert('x')
        press('shift+cmd+t')
        compare(state.getText(),'x')
        compare(tabs.tabs.length,1)
        press('right')
        press('shift+cmd+t')
        compare(state.getText(),'x')
        press('shift+cmd+t')
        compare(ked.currentFile.endsWith('ipsum.txt'),true)
        compare(tabs.tabs.length,0)
    })
    await section("a parked tab knows if it is dirty", async function ()
    {
        await fresh()
        ked.newTab()
        compare(tabs.isDirty(tabs.tabs[0]),false)
        compare(tabs.anyDirty(),false)
        compare(tabs.files[0].rounded.includes('●'),false)
        ked.loadTab(tabs.tabs[0])
        state.insert('x')
        ked.loadTab(tabs.tabs[0])
        compare(tabs.isDirty(tabs.tabs[0]),true)
        compare(tabs.anyDirty(),true)
        tf = tabs.files[0]
        row = titleRow()
        dot = tf.rounded.indexOf('●')
        compare(row[tf.cells.x + dot],'●')
        compare(tf.rounded.slice(-1),title.titlefile.rounded.slice(-1))
        compare(ked.screen.get_fg(tf.cells.x + dot,0),theme.title.dirty)
    })
    await section("a parked file that changes on disk", async function ()
    {
        file = await parkDisk('after')
        post.emit('file.change',{path:file,change:'modify'})
        compare(tabs.tabs[0].stale,true)
        await ked.loadTab(tabs.tabs[0])
        compare(state.getText(),'after')
        file = await parkDisk('after',true)
        post.emit('file.change',{path:file,change:'modify'})
        await ked.loadTab(tabs.tabs[0])
        compare(state.getText(),'xbefore')
    })
    await section("a parked file that moves or goes away", async function ()
    {
        file = await parkDisk('before')
        moved = ked.testPath('tabs/moved.txt')
        post.emit('file.change',{path:moved,oldPath:file,change:'rename'})
        compare(tabs.tabs[0].file,moved)
        compare(tabs.files[0].file.endsWith('moved.txt'),true)
        file = await parkDisk('before')
        post.emit('file.change',{path:file,change:'delete'})
        compare(tabs.tabs.length,0)
        file = await parkDisk('before',true)
        post.emit('file.change',{path:file,change:'delete'})
        compare(tabs.tabs.length,1)
    })
    await section("opening a parked file switches to its tab", async function ()
    {
        await fresh()
        state.insert('x')
        ked.newTab()
        await ked.load('files/text/ipsum.txt')
        compare(state.getText().startsWith('xLorem'),true)
        compare(names(),[undefined])
        ked.newTab()
        await ked.loadFile(ked.testPath('files/text/ipsum.txt'),3,2)
        compare(state.mainCursor(),[2,3])
    })
    await section("the session keeps the clean file tabs", async function ()
    {
        await fresh()
        ked.newTab()
        await ked.load('files/text/single.txt')
        state.insert('x')
        ked.newTab()
        compare(tabs.paths().map(function (f)
        {
            return f.split('/').pop()
        }),['ipsum.txt'])
        ked.saveTabs()
        compare(ked.session.get('editor▸tabs').map(function (f)
        {
            return f.split('/').pop()
        }),['ipsum.txt'])
        tabs.clear()
        ked.saveTabs()
        compare(ked.session.get('editor▸tabs'),undefined)
    })
    await section("restored tabs load when they are loaded", async function ()
    {
        await fresh()
        ked.session.set('editor▸tabs',[ked.testPath('files/text/multi.txt'),ked.testPath('files/text/single.txt')])
        ked.restoreTabs()
        compare(names(),['multi.txt','single.txt'])
        compare(tabs.tabs[0].state,undefined)
        compare(tabs.isDirty(tabs.tabs[0]),false)
        await ked.loadTab(tabs.tabs[1])
        compare(ked.currentFile.endsWith('single.txt'),true)
        compare(names(),['ipsum.txt','multi.txt'])
        compare(state.isDirty(),false)
        await ked.loadTab(tabs.tabs[0])
        compare(ked.currentFile.endsWith('ipsum.txt'),true)
        compare(names(),['single.txt','multi.txt'])
        ked.session.del('editor▸tabs')
    })
    await section("dircol opens a file in a tab with cmd", async function ()
    {
        heard = []
        hear = function (path)
        {
            return heard.push(path)
        }
        post.removeListener('file.openTab',ked.openTab)
        post.on('file.openTab',hear)
        single = ked.testPath('files/text/single.txt')
        item = {type:'file',path:single}
        ked.dircol.dirtree.emitAction('click',item,{cmd:true})
        ked.dircol.dirtree.emitAction('cmd+return',item,{})
        post.removeListener('file.openTab',hear)
        post.on('file.openTab',ked.openTab)
        compare(heard,[single,single])
    })
    await section("a file opens in a new tab", async function ()
    {
        await fresh()
        state.insert('x')
        await ked.openTab(ked.testPath('files/text/single.txt'))
        compare(ked.currentFile.endsWith('single.txt'),true)
        compare(names(),['ipsum.txt'])
        compare(tabs.isDirty(tabs.tabs[0]),true)
        await ked.openTab(ked.testPath('files/text/ipsum.txt'))
        compare(state.getText().startsWith('xLorem'),true)
        compare(names(),['single.txt'])
        ked.newFile()
        tabs.clear()
        await ked.openTab(ked.testPath('files/text/single.txt'))
        compare(ked.currentFile.endsWith('single.txt'),true)
        compare(tabs.tabs.length,0)
    })
    await section("the bubbles show the parked files", async function ()
    {
        await fresh()
        ked.newTab()
        await ked.load('files/text/single.txt')
        ked.newTab()
        row = titleRow()
        compare(tabs.files.map(function (f)
        {
            return f.file.split('/').pop()
        }),['single.txt','ipsum.txt'])
        compare(tabs.files.map(function (f)
        {
            return row.slice(f.cells.x + 2, f.cells.x + f.rounded.length - 1).trim()
        }),['single.txt','ipsum.txt'])
        compare(title.titlefile.file,'untitled')
    })
    await section("the bubbles follow the marks", async function ()
    {
        await fresh()
        ked.newTab()
        state.insert('x')
        state.setCursors([[0,0],[1,0]])
        row = titleRow()
        x = tabs.files[0].cells.x
        compare(row.indexOf('<') < x,true)
        compare(row.indexOf('♦') < x,true)
        compare(row.slice(x + 2, x + tabs.files[0].rounded.length - 1).trim(),'ipsum.txt')
    })
    await section("the bubbles shorten with …", async function ()
    {
        await fresh()
        ked.newTab()
        await ked.load('files/text/single.txt')
        ked.newTab()
        tabs.fit(200)
        full = tabs.rounded.length
        compare(tabs.rounded.includes('…'),false)
        tabs.fit(full - 4)
        compare(tabs.rounded.length <= full - 4,true)
        compare(tabs.files.map(function (f)
        {
            return f.rounded.includes('…')
        }),[true,true])
        compare(tabs.files.map(function (f)
        {
            return f.file
        }),tabs.tabs.map(function (t)
        {
            return slash.tilde(t.file)
        }))
        tabs.fit(200)
        compare(tabs.rounded.length,full)
        row = titleRow(40)
        end = tabs.files.slice(-1)[0]
        compare(end.cells.x + end.rounded.length <= 40,true)
        compare(tabs.rounded.includes('…'),true)
    })
    await section("the current file shows the dirty dot", async function ()
    {
        await fresh()
        titleRow()
        compare(title.titlefile.rounded.includes('●'),false)
        state.insert('x')
        row = titleRow()
        tf = title.titlefile
        dot = tf.rounded.indexOf('●')
        compare(row[tf.cells.x + dot],'●')
        compare(ked.screen.get_fg(tf.cells.x + dot,0),theme.title.dirty)
        state.undo()
        titleRow()
        compare(title.titlefile.rounded.includes('●'),false)
    })
    await section("a tab loads by its position", async function ()
    {
        await fresh()
        ked.newTab()
        await ked.load('files/text/single.txt')
        ked.newTab()
        ked.loadTabAt(1)
        compare(ked.currentFile.endsWith('ipsum.txt'),true)
        compare(names(),[undefined,'single.txt'])
        ked.loadTabAt(5)
        compare(ked.currentFile.endsWith('ipsum.txt'),true)
        tabs.clear()
    })
}
toExport["tabs"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGFicy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC90YWJzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQVUsVUFBQTtJQUFNO0lBQUs7O09BQ0osY0FBVjs7T0FDVSxZQUFWOztPQUNILFNBQUE7O0FBRUosU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPO0FBQ2hCLFFBQVMsSUFBSTtBQUNiLE9BQVMsTUFBTTs7QUFFZjs7V0FBVyxLQUFLLEtBQUssY0FBSzs7ZUFBTSxFQUFFOzs7O0FBRWxDOztJQUNJLEtBQUs7aUJBQ0gsSUFBSSxLQUFLOzs7QUFFZiwyQkFBVyxNQUFLOzs7O0lBQ1osS0FBSztJQUNMLE9BQU8sSUFBSSxTQUFTO0lBQ3BCLEdBQUcsY0FBYyxLQUFLO1VBQ3BCLElBQUksS0FBSztRQUNTOztRQUFwQixNQUFNLE9BQU87O0lBQ2IsSUFBSTtJQUNKLEdBQUcsY0FBYyxLQUFLO1dBQ3RCOzs7QUFFSixrQkFBUTs7V0FBUyxJQUFJLE1BQU0sT0FBTyxNQUFNOzs7QUFFeEM7O1dBQVcsUUFBUSxjQUFLOztnQkFBTSxZQUFBLEVBQUcsTUFBTSxLQUFLOzs7O0FBRTVDLHFCQUFXLElBQUU7O0lBQ1QsTUFBTSxPQUFPLEVBQUUsRUFBRSxFQUFFO0lBQ25CLElBQUksT0FBTztJQUNYLE1BQU07V0FDTixJQUFJLE9BQU8sSUFBSTs7Ozs7O2NBTVQ7UUFDRixNQUFNLE9BQU87UUFFYixJQUFJLE1BQU0sU0FBUyxNQUFNO1FBRU8sUUFBaEMsS0FBSyxLQUFLLE9BQXdCO1FBQ0ssUUFBdkMsS0FBSyxLQUFLLEdBQUcsS0FBSyxTQUFTLGFBQWM7UUFDVCxRQUFoQyxNQUFNLFVBQTRCO1FBQ0YsUUFBaEMsTUFBTSxVQUE0QjtRQUNGLFFBQWhDLElBQUksWUFBOEI7Ozs7Y0FJaEM7UUFDRixNQUFNLGFBQWEsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxHQUFHLE9BQU8sSUFBSSxFQUFFO1FBQ2pELEtBQUssTUFBTTtRQUVQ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
