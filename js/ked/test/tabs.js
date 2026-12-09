var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var decision, dot, editor, emit, end, events, file, files, fresh, full, hear, heard, id, item, moved, names, one, openDiff, opened, parkDisk, press, row, shows, single, state, tabs, tf, three, title, titleRow, two, x

import kxk from "../../kxk.js"
let post = kxk.post
let slash = kxk.slash

import kseg from "../../kxk/kseg.js"

import mode from "../edit/mode.js"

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

openDiff = async function (name, file)
{
    var text

    text = fs.readFileSync(file,'utf8').replace('ipsum','IPSUM')
    return await ked.openDiffTab({name:name,file:file,text:text})
}

shows = function (word)
{
    return state.s.lines.some(function (line)
    {
        return kseg.str(line).includes(word)
    })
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
    await section("all tabs close at once", async function ()
    {
        await fresh()
        ked.newTab()
        await ked.load('files/text/single.txt')
        ked.newTab()
        await ked.load('files/text/multi.txt')
        ked.closeAllTabs()
        compare(tabs.tabs.length,0)
        compare(ked.currentFile.endsWith('multi.txt'),true)
        await fresh()
        state.insert('x')
        ked.newTab()
        await ked.load('files/text/single.txt')
        ked.closeAllTabs()
        compare(tabs.tabs.length,1)
        ked.closeAllTabs()
        compare(tabs.tabs.length,0)
        compare(ked.currentFile.endsWith('single.txt'),true)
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
    await section("a diff tab shows the patch", async function ()
    {
        await fresh()
        file = ked.testPath('files/text/ipsum.txt')
        opened = await openDiff('d1',file)
        compare(tabs.active.kind,'diff')
        compare(tabs.active.name,'d1')
        compare(mode.isActive(state,'delta'),true)
        compare(state.readOnly,true)
        compare(ked.currentFile,undefined)
        compare(shows('IPSUM'),true)
        compare(names(),['ipsum.txt'])
        compare(tabs.anyDirty(),false)
        await ked.loadTab(tabs.tabs[0])
        compare(ked.currentFile,file)
        compare(mode.isActive(state,'delta'),false)
        compare(state.readOnly,false)
        compare(shows('IPSUM'),false)
        compare(tabs.tabs[0].kind,'diff')
        compare(tabs.tabs[0].label,'d1')
        await ked.loadTab(tabs.tabs[0])
        compare(mode.isActive(state,'delta'),true)
        compare(shows('IPSUM'),true)
        ked.decideDiff(false)
        tabs.clear()
    })
    await section("a diff tab is decided", async function ()
    {
        await fresh()
        file = ked.testPath('files/text/ipsum.txt')
        opened = await openDiff('d1',file)
        ked.decideDiff(true)
        decision = await opened.decided
        compare(decision,'accept')
        compare(ked.currentFile,file)
        compare(tabs.active,null)
        compare(tabs.tabs.length,0)
        compare(mode.isActive(state,'delta'),false)
        opened = await openDiff('d2',file)
        ked.closeTab()
        decision = await opened.decided
        compare(decision,'reject')
        compare(ked.currentFile,file)
        compare(tabs.tabs.length,0)
        opened = await openDiff('d3',file)
        ked.reloadOrReject()
        decision = await opened.decided
        compare(decision,'reject')
        compare(ked.currentFile,file)
        compare(tabs.tabs.length,0)
    })
    await section("claude closes diff tabs", async function ()
    {
        await fresh()
        file = ked.testPath('files/text/ipsum.txt')
        one = await openDiff('d1',file)
        two = await openDiff('d2',file)
        compare(names(),[undefined,'ipsum.txt'])
        ked.closeDiffTab('d1')
        decision = await one.decided
        compare(decision,'reject')
        compare(tabs.active.name,'d2')
        compare(names(),['ipsum.txt'])
        three = await openDiff('d3',file)
        compare(ked.closeDiffTabs(),2)
        decision = await two.decided
        compare(decision,'reject')
        decision = await three.decided
        compare(decision,'reject')
        compare(ked.currentFile,file)
        compare(tabs.tabs.length,0)
    })
    await section("a diff tab shows its name without claude's prefix", async function ()
    {
        await fresh()
        file = ked.testPath('files/text/ipsum.txt')
        opened = await openDiff('✻ [Claude Code] ipsum.txt (4efcca) ⧉',file)
        compare(tabs.active.label,'ipsum.txt (4efcca) ⧉')
        compare(tabs.active.path,file)
        compare(title.file,slash.tilde(file))
        titleRow()
        compare(title.titlefile.rounded.includes('(4efcca)'),true)
        await ked.loadTab(tabs.tabs[0])
        await ked.loadTab(tabs.tabs[0])
        compare(title.file,slash.tilde(file))
        compare(tabs.active.label,'ipsum.txt (4efcca) ⧉')
        ked.newTab()
        compare(tabs.tabs[0].label,'ipsum.txt (4efcca) ⧉')
        ked.closeDiffTabs()
        tabs.clear()
    })
    await section("several diff tabs are decided one after the other", async function ()
    {
        await fresh()
        file = ked.testPath('files/text/ipsum.txt')
        one = await openDiff('d1',file)
        two = await openDiff('d2',file)
        compare(tabs.active.name,'d2')
        compare(tabs.diffTabs().length,1)
        ked.decideDiff(true)
        decision = await two.decided
        compare(decision,'accept')
        compare(tabs.active.name,'d1')
        compare(mode.isActive(state,'delta'),true)
        compare(shows('IPSUM'),true)
        compare(names(),['ipsum.txt'])
        ked.reloadOrReject()
        decision = await one.decided
        compare(decision,'reject')
        compare(ked.currentFile,file)
        compare(mode.isActive(state,'delta'),false)
        compare(tabs.tabs.length,0)
    })
    await section("leaving a diff tab keeps it pending", async function ()
    {
        await fresh()
        file = ked.testPath('files/text/ipsum.txt')
        opened = await openDiff('d1',file)
        ked.newTab()
        compare(mode.isActive(state,'delta'),false)
        compare(tabs.active,null)
        compare(tabs.diffTabs().length,1)
        await ked.loadTab(tabs.diffTab('d1'))
        compare(mode.isActive(state,'delta'),true)
        await ked.loadFile(ked.testPath('files/text/multi.txt'))
        compare(mode.isActive(state,'delta'),false)
        compare(tabs.active,null)
        compare(ked.currentFile,ked.testPath('files/text/multi.txt'))
        compare((tabs.diffTab('d1').decide != null),true)
        await ked.loadTab(tabs.diffTab('d1'))
        await ked.loadTab(tabs.tabs.find(function (t)
        {
            return t.file === file
        }))
        compare(mode.isActive(state,'delta'),false)
        compare(ked.currentFile,file)
        compare(ked.closeDiffTabs(),1)
        decision = await opened.decided
        compare(decision,'reject')
        tabs.clear()
    })
    await section("a diff tab for a new file", async function ()
    {
        await fresh()
        file = ked.testPath('files/text/brandnew.txt')
        opened = await ked.openDiffTab({name:'n1',file:file,text:'fresh\nlines\n'})
        compare(tabs.active.kind,'diff')
        compare(tabs.active.path,file)
        compare(mode.isActive(state,'delta'),true)
        compare(mode.get(state,'delta').solo,true)
        compare(shows('fresh'),true)
        compare(shows('lines'),true)
        ked.decideDiff(true)
        decision = await opened.decided
        compare(decision,'accept')
        compare(mode.isActive(state,'delta'),false)
        compare(ked.currentFile,ked.testPath('files/text/ipsum.txt'))
        opened = await ked.openDiffTab({name:'n2',file:file,text:'fresh\n'})
        await ked.loadTab(tabs.tabs[0])
        opened = await openDiff('d1',ked.testPath('files/text/ipsum.txt'))
        compare(mode.get(state,'delta').solo,false)
        compare(ked.closeDiffTabs(),2)
        tabs.clear()
    })
    await section("a diff tab with the same name replaces it", async function ()
    {
        await fresh()
        file = ked.testPath('files/text/ipsum.txt')
        one = await openDiff('d1',file)
        two = await openDiff('d1',file)
        decision = await one.decided
        compare(decision,'reject')
        compare(tabs.active.name,'d1')
        compare(names(),['ipsum.txt'])
        ked.decideDiff(false)
        tabs.clear()
    })
}
toExport["tabs"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGFicy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC90YWJzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQVUsVUFBQTtJQUFNO0lBQUs7O09BQ0wsV0FBTjs7T0FDTyxXQUFWOztPQUNVLGNBQVY7O09BQ1UsWUFBVjs7T0FDSCxTQUFBOztBQUVKLFNBQVMsSUFBSTtBQUNiLFFBQVMsT0FBTztBQUNoQixRQUFTLElBQUk7QUFDYixPQUFTLE1BQU07O0FBRWY7O1dBQVcsS0FBSyxLQUFLLGNBQUs7O2VBQU0sRUFBRTs7OztBQUVsQzs7SUFDSSxLQUFLO2lCQUNILElBQUksS0FBSzs7O0FBRWYsMkJBQVcsTUFBSzs7OztJQUNaLEtBQUs7SUFDTCxPQUFPLElBQUksU0FBUztJQUNwQixHQUFHLGNBQWMsS0FBSztVQUNwQixJQUFJLEtBQUs7UUFDUzs7UUFBcEIsTUFBTSxPQUFPOztJQUNiLElBQUk7SUFDSixHQUFHLGNBQWMsS0FBSztXQUN0Qjs7O0FBRUosa0JBQVE7O1dBQVMsSUFBSSxNQUFNLE9BQU8sTUFBTTs7O0FBRXhDLDJCQUFXLE1BQUs7Ozs7SUFDWixPQUFPLEdBQUcsYUFBYSxLQUFLLFFBQVEsUUFBUSxRQUFRO2lCQUNsRCxJQUFJLGFBQVksS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLOzs7QUFFL0Msa0JBQVE7O1dBQVEsTUFBTSxFQUFFLE1BQU0sZUFBTTs7ZUFBUyxLQUFLLElBQUksTUFBTSxTQUFTOzs7O0FBRXJFOztXQUFXLFFBQVEsY0FBSzs7Z0JBQU0sWUFBQSxFQUFHLE1BQU0sS0FBSzs7OztBQUU1QyxxQkFBVyxJQUFFOztJQUNULE1BQU0sT0FBTyxFQUFFLEVBQUUsRUFBRTtJQUNuQixJQUFJLE9BQU87SUFDWCxNQUFNO1dBQ04sSUFBSSxPQUFPLElBQUk7Ozs7OztjQU1UO1FBQ0YsTUFBTSxPQUFPO1FBRWIsSUFBSSxNQUFNLFNBQVMsTUFBTTtRQUVPLFFBQWhDLEtBQUssS0FBSyxPQUF3QjtRQUNLLFFBQXZDLEtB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
