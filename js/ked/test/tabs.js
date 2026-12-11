var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var diffTab, dot, editor, emit, events, file, files, fresh, gitRepo, hear, heard, id, item, moved, names, parkDisk, press, repo, row, shown, shownFiles, shows, single, state, tabs, tf, title, titleRow, x

import kxk from "../../kxk.js"
let post = kxk.post
let slash = kxk.slash

import kseg from "../../kxk/kseg.js"

import mode from "../edit/mode.js"

import harness from "../util/harness.js"

import theme from "../theme/theme.js"

import fs from "fs"
import child_process from "child_process"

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

shows = function (word)
{
    return state.s.lines.some(function (line)
    {
        return kseg.str(line).includes(word)
    })
}

gitRepo = function ()
{
    var dir, put, sh

    fs.rmSync(ked.testPath('repo'),{recursive:true,force:true})
    dir = ked.testDir('repo')
    put = function (file, text)
    {
        return fs.writeFileSync(slash.path(dir,file),text)
    }
    sh = function (cmd)
    {
        return child_process.execSync(cmd,{cwd:dir})
    }
    sh('git init -q && git config user.email t@t && git config user.name t')
    put('a.kode','a = 1\n')
    put('b.txt','bee\n')
    put('a.js','var a = 1\n')
    sh('git add -A && git commit -qm one')
    put('a.kode','a = 2\n')
    put('a.js','var a = 2\n')
    sh('git commit -qam two')
    put('b.txt','BEE\n')
    sh('git commit -qam three')
    put('a.kode','a = 3\n')
    put('c.kode','c = 1\n')
    return dir
}

shownFiles = function (shown)
{
    return shown.files.map(function (f)
    {
        return f.path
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
        repo = gitRepo()
        await ked.showDiffTab({rev:'HEAD',repo:repo})
        compare(tabs.active.kind,'diff')
        compare(mode.isActive(state,'delta'),true)
        compare(state.readOnly,true)
        compare(shows('BEE'),true)
        compare(names(),['ipsum.txt'])
        compare(tabs.anyDirty(),false)
        await ked.loadTab(tabs.tabs[0])
        compare(ked.currentFile,file)
        compare(mode.isActive(state,'delta'),false)
        compare(state.readOnly,false)
        compare(shows('BEE'),false)
        compare(tabs.tabs[0].kind,'diff')
        compare(tabs.tabs[0].label,'HEAD')
        await ked.loadTab(tabs.tabs[0])
        compare(mode.isActive(state,'delta'),true)
        compare(shows('BEE'),true)
        ked.closeTab()
        compare(ked.currentFile,file)
        tabs.clear()
    })
    await section("leaving a diff tab parks it", async function ()
    {
        await fresh()
        file = ked.testPath('files/text/ipsum.txt')
        repo = gitRepo()
        diffTab = function ()
        {
            return tabs.tabs.find(function (t)
            {
                return t.kind === 'diff'
            })
        }
        await ked.showDiffTab({rev:'HEAD',repo:repo})
        ked.newTab()
        compare(mode.isActive(state,'delta'),false)
        compare(tabs.active,{text:''})
        await ked.loadTab(diffTab())
        compare(mode.isActive(state,'delta'),true)
        await ked.loadFile(ked.testPath('files/text/multi.txt'))
        compare(mode.isActive(state,'delta'),false)
        compare(tabs.active,null)
        compare(ked.currentFile,ked.testPath('files/text/multi.txt'))
        compare(diffTab().label,'HEAD')
        await ked.loadTab(diffTab())
        await ked.loadTab(tabs.tabs.find(function (t)
        {
            return t.file === file
        }))
        compare(mode.isActive(state,'delta'),false)
        compare(ked.currentFile,file)
        tabs.clear()
    })
    await section("a git diff in a tab", async function ()
    {
        await fresh()
        repo = gitRepo()
        shown = await ked.showDiffTab({rev:'HEAD',repo:repo})
        compare(shownFiles(shown),['b.txt'])
        compare(shown.files[0].status,'modified')
        compare(tabs.active.kind,'diff')
        compare(tabs.active.label,'HEAD')
        compare(tabs.active.dir,repo)
        compare(title.file,slash.tilde(repo))
        compare(mode.isActive(state,'delta'),true)
        compare(shows('BEE'),true)
        compare(names(),['ipsum.txt'])
        shown = await ked.showDiffTab({rev:'HEAD~2..HEAD',repo:repo})
        compare(shownFiles(shown),['a.kode','b.txt'])
        compare(tabs.active.label,'HEAD~2..HEAD')
        compare(names(),[undefined,'ipsum.txt'])
        shown = await ked.showDiffTab({repo:repo})
        compare(shownFiles(shown),['a.kode','c.kode'])
        compare(shown.files[1].status,'added')
        compare(tabs.active.label,'changes')
        shown = await ked.showDiffTab({rev:'HEAD~2..HEAD',paths:['*.kode'],repo:repo})
        compare(shownFiles(shown),['a.kode'])
        compare(tabs.active.label,'HEAD~2..HEAD *.kode')
        shown = await ked.showDiffTab({paths:['b.txt','c.kode'],repo:repo})
        compare(shownFiles(shown),['c.kode'])
        shown = await ked.showDiffTab({rev:'HEAD~2..HEAD',paths:['a.js'],repo:repo})
        compare(shownFiles(shown),['a.js'])
        compare(tabs.tabs.length,6)
        ked.closeTab()
        compare(tabs.active.label,'changes b.txt c.kode')
        compare(tabs.tabs.length,5)
        tabs.clear()
        ked.closeTab()
        compare(mode.isActive(state,'delta'),false)
    })
    await section("a git diff tab of the same diff replaces it", async function ()
    {
        await fresh()
        repo = gitRepo()
        await ked.showDiffTab({rev:'HEAD',repo:repo})
        await ked.showDiffTab({rev:'HEAD',repo:repo})
        compare(names(),['ipsum.txt'])
        compare(tabs.active.label,'HEAD')
        tabs.clear()
        ked.closeTab()
    })
    await section("a named git diff tab", async function ()
    {
        await fresh()
        repo = gitRepo()
        await ked.showDiffTab({rev:'HEAD',repo:repo,tab:'mine'})
        compare(tabs.active.label,'mine')
        await ked.showDiffTab({rev:'HEAD',repo:repo})
        compare(tabs.tabs.map(function (t)
        {
            return t.label
        }),['mine',undefined])
        await ked.showDiffTab({rev:'HEAD~2..HEAD',repo:repo,tab:'mine'})
        compare(tabs.tabs.map(function (t)
        {
            return t.label
        }),['HEAD',undefined])
        compare(tabs.active.label,'mine')
        tabs.clear()
        ked.closeTab()
    })
    await section("save and reload leave a git diff tab alone", async function ()
    {
        await fresh()
        repo = gitRepo()
        await ked.showDiffTab({rev:'HEAD',repo:repo})
        press('cmd+s')
        press('cmd+r')
        compare(tabs.active.label,'HEAD')
        compare(mode.isActive(state,'delta'),true)
        ked.closeTab()
        compare(tabs.active,null)
        compare(ked.currentFile,ked.testPath('files/text/ipsum.txt'))
        compare(mode.isActive(state,'delta'),false)
    })
    await section("a git diff without changes or with a bad revision", async function ()
    {
        await fresh()
        repo = gitRepo()
        shown = await ked.showDiffTab({rev:'HEAD',paths:['nope.txt'],repo:repo})
        compare(shown,{files:[]})
        compare(tabs.active,null)
        shown = await ked.showDiffTab({rev:'nope',repo:repo})
        compare(shown,{error:'unknown revision: nope'})
        shown = await ked.showDiffTab({rev:'HEAD',repo:'/'})
        compare(shown,{error:'not in a git repo: /'})
        compare(tabs.active,null)
    })
}
toExport["tabs"]._section_ = true
toExport["tabs"]._slow_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGFicy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC90YWJzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQVUsVUFBQTtJQUFNO0lBQUs7O09BQ0wsV0FBTjs7T0FDTyxXQUFWOztPQUNVLGNBQVY7O09BQ1UsWUFBVjs7T0FDSCxTQUFBO09BQUcsb0JBQUE7O0FBRVAsU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPO0FBQ2hCLFFBQVMsSUFBSTtBQUNiLE9BQVMsTUFBTTs7QUFFZjs7V0FBVyxLQUFLLEtBQUssY0FBSzs7ZUFBTSxFQUFFOzs7O0FBRWxDOztJQUNJLEtBQUs7aUJBQ0gsSUFBSSxLQUFLOzs7QUFFZiwyQkFBVyxNQUFLOzs7O0lBQ1osS0FBSztJQUNMLE9BQU8sSUFBSSxTQUFTO0lBQ3BCLEdBQUcsY0FBYyxLQUFLO1VBQ3BCLElBQUksS0FBSztRQUNTOztRQUFwQixNQUFNLE9BQU87O0lBQ2IsSUFBSTtJQUNKLEdBQUcsY0FBYyxLQUFLO1dBQ3RCOzs7QUFFSixrQkFBUTs7V0FBUyxJQUFJLE1BQU0sT0FBTyxNQUFNOzs7QUFFeEMsa0JBQVE7O1dBQVEsTUFBTSxFQUFFLE1BQU0sZUFBTTs7ZUFBUyxLQUFLLElBQUksTUFBTSxTQUFTOzs7O0FBRXJFOzs7O0lBQ0ksR0FBRyxPQUFPLElBQUksU0FBUyxTQUFRLFVBQVUsS0FBSyxNQUFNO0lBQ3BELE1BQU0sSUFBSSxRQUFRO0lBQ2xCLGdCQUFNLE1BQUs7O2VBQVEsR0FBRyxjQUFjLE1BQU0sS0FBSyxJQUFJLE1BQU07O0lBQ3pELGVBQU07O2VBQU8sY0FBYyxTQUFTLEtBQUksSUFBSTs7SUFDNUMsR0FBRztJQUNILElBQUksU0FBUztJQUNiLElBQUksUUFBUztJQUNiLElBQUksT0FBUztJQUNiLEdBQUc7SUFDSCxJQUFJLFNBQVM7SUFDYixJQUFJLE9BQVM7SUFDYixHQUFHO0lBQ0gsSUFBSSxRQUFTO0lBQ2IsR0FBRztJQUNILElBQUksU0FBUztJQUNiLElBQUksU0FBUztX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
