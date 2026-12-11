var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var diffTab, dot, editor, emit, events, file, files, fresh, gitRepo, hear, heard, id, item, moved, names, parkDisk, press, repo, row, shown, shownFiles, shows, single, state, stored, tabs, tf, title, titleRow, x

import kxk from "../../kxk.js"
let post = kxk.post
let slash = kxk.slash
let noon = kxk.noon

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
    await section("a diff tab survives a restart", async function ()
    {
        await fresh()
        repo = gitRepo()
        await ked.showDiffTab({rev:'HEAD',repo:repo})
        ked.saveTabs()
        stored = noon.parse(noon.stringify(ked.session.get('editor▸tabs'),{indent:4}))
        compare(stored[0].kind,'diff')
        compare(stored[0].current,true)
        tabs.clear()
        ked.session.set('editor▸tabs',stored)
        await ked.restoreTabs()
        compare(tabs.active.kind,'diff')
        compare(tabs.active.label,'HEAD')
        compare(mode.isActive(state,'delta'),true)
        compare(shows('BEE'),true)
        ked.session.del('editor▸tabs')
        await fresh()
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGFicy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC90YWJzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQVUsVUFBQTtJQUFNO0lBQUs7SUFBTTs7T0FDWCxXQUFOOztPQUNPLFdBQVY7O09BQ1UsY0FBVjs7T0FDVSxZQUFWOztPQUNILFNBQUE7T0FBRyxvQkFBQTs7QUFFUCxTQUFTLElBQUk7QUFDYixRQUFTLE9BQU87QUFDaEIsUUFBUyxJQUFJO0FBQ2IsT0FBUyxNQUFNOztBQUVmOztXQUFXLEtBQUssS0FBSyxjQUFLOztlQUFNLEVBQUU7Ozs7QUFFbEM7O0lBQ0ksS0FBSztpQkFDSCxJQUFJLEtBQUs7OztBQUVmLDJCQUFXLE1BQUs7Ozs7SUFDWixLQUFLO0lBQ0wsT0FBTyxJQUFJLFNBQVM7SUFDcEIsR0FBRyxjQUFjLEtBQUs7VUFDcEIsSUFBSSxLQUFLO1FBQ1M7O1FBQXBCLE1BQU0sT0FBTzs7SUFDYixJQUFJO0lBQ0osR0FBRyxjQUFjLEtBQUs7V0FDdEI7OztBQUVKLGtCQUFROztXQUFTLElBQUksTUFBTSxPQUFPLE1BQU07OztBQUV4QyxrQkFBUTs7V0FBUSxNQUFNLEVBQUUsTUFBTSxlQUFNOztlQUFTLEtBQUssSUFBSSxNQUFNLFNBQVM7Ozs7QUFFckU7Ozs7SUFDSSxHQUFHLE9BQU8sSUFBSSxTQUFTLFNBQVEsVUFBVSxLQUFLLE1BQU07SUFDcEQsTUFBTSxJQUFJLFFBQVE7SUFDbEIsZ0JBQU0sTUFBSzs7ZUFBUSxHQUFHLGNBQWMsTUFBTSxLQUFLLElBQUksTUFBTTs7SUFDekQsZUFBTTs7ZUFBTyxjQUFjLFNBQVMsS0FBSSxJQUFJOztJQUM1QyxHQUFHO0lBQ0gsSUFBSSxTQUFTO0lBQ2IsSUFBSSxRQUFTO0lBQ2IsSUFBSSxPQUFTO0lBQ2IsR0FBRztJQUNILElBQUksU0FBUztJQUNiLElBQUksT0FBUztJQUNiLEdBQUc7SUFDSCxJQUFJLFFBQVM7SUFDYixHQUFHO0lBQ0gsSUFBSSxTQUFTO0lBQ2IsSUFBSSxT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
