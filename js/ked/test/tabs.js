var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var dot, editor, emit, events, file, files, fresh, heard, moved, names, parkDisk, press, row, state, tabs, tf, title, titleRow, x

import kxk from "../../kxk.js"
let post = kxk.post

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

titleRow = function ()
{
    title.layout(0,0,200,1)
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGFicy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC90YWJzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQVUsVUFBQTtJQUFNOztPQUNDLGNBQVY7O09BQ1UsWUFBVjs7T0FDSCxTQUFBOztBQUVKLFNBQVMsSUFBSTtBQUNiLFFBQVMsT0FBTztBQUNoQixRQUFTLElBQUk7QUFDYixPQUFTLE1BQU07O0FBRWY7O1dBQVcsS0FBSyxLQUFLLGNBQUs7O2VBQU0sRUFBRTs7OztBQUVsQzs7SUFDSSxLQUFLO2lCQUNILElBQUksS0FBSzs7O0FBRWYsMkJBQVcsTUFBSzs7OztJQUNaLEtBQUs7SUFDTCxPQUFPLElBQUksU0FBUztJQUNwQixHQUFHLGNBQWMsS0FBSztVQUNwQixJQUFJLEtBQUs7UUFDUzs7UUFBcEIsTUFBTSxPQUFPOztJQUNiLElBQUk7SUFDSixHQUFHLGNBQWMsS0FBSztXQUN0Qjs7O0FBRUosa0JBQVE7O1dBQVMsSUFBSSxNQUFNLE9BQU8sTUFBTTs7O0FBRXhDOztXQUFXLFFBQVEsY0FBSzs7Z0JBQU0sWUFBQSxFQUFHLE1BQU0sS0FBSzs7OztBQUU1Qzs7SUFDSSxNQUFNLE9BQU8sRUFBRSxFQUFFLElBQUk7SUFDckIsSUFBSSxPQUFPO0lBQ1gsTUFBTTtXQUNOLElBQUksT0FBTyxJQUFJOzs7Ozs7Y0FNVDtRQUNGLE1BQU0sT0FBTztRQUViLElBQUksTUFBTSxTQUFTLE1BQU07UUFFTyxRQUFoQyxLQUFLLEtBQUssT0FBd0I7UUFDSyxRQUF2QyxLQUFLLEtBQUssR0FBRyxLQUFLLFNBQVMsYUFBYztRQUNULFFBQWhDLE1BQU0sVUFBNEI7UUFDRixRQUFoQyxNQUFNLFVBQTRCO1FBQ0YsUUFBaEMsSUFBSSxZQUE4Qjs7OztjQUloQztRQUNGLE1BQU0sT0FBTztRQUNiLElBQUk7UUFDSixNQUFNLE9BQU87UUFFYixJQUFJLFFBQVEsS0FBSyxLQUFLO1FBRWUsUUFBckMsSUFBSSxZQUFZLFNBQVMsYUFBYztRQUNGLFFBQXJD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
