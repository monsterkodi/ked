var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var differ, diffTab, dot, editor, emit, events, file, hear, heard, id, item, moved, opened, repo, row, shown, single, state, stored, tabs, tf, title, x

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post
let slash = kxk.slash
let noon = kxk.noon

import mode from "../edit/mode.js"

import harness from "../util/harness.js"

import theme from "../theme/theme.js"

import fs from "fs"
import child_process from "child_process"

editor = ked.editor
state = editor.state
title = ked.title
tabs = title.titletabs

function files ()
{
    return tabs.tabs.map(function (t)
    {
        return t.file
    })
}

async function fresh ()
{
    tabs.clear()
    return await ked.load('files/text/ipsum.txt')
}

async function parkDisk (text, dirty)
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

function press (combo)
{
    return ked.onKey(combo,{combo:combo})
}

function shows (word)
{
    return state.s.lines.some(function (line)
    {
        return kseg.str(line).includes(word)
    })
}

function gitRepo ()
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

function shownFiles (shown)
{
    return shown.files.map(function (f)
    {
        return f.path
    })
}

function names ()
{
    return files().map(function (f)
    {
        return (f != null ? f.split('/').pop() : undefined)
    })
}

function titleRow ()
{
    title.layout(0,0,ked.screen.cols,1)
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
        compare(tabs.files[0].bubble.rounded.includes('●'),false)
        ked.loadTab(tabs.tabs[0])
        state.insert('x')
        ked.loadTab(tabs.tabs[0])
        compare(tabs.isDirty(tabs.tabs[0]),true)
        compare(tabs.anyDirty(),true)
        tf = tabs.files[0]
        row = titleRow()
        dot = tf.bubble.rounded.indexOf('●')
        compare(row[tf.cells.x + dot],'●')
        compare(tf.bubble.rounded.slice(-1),title.crumps.bubble.rounded.slice(-1))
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
        compare(tabs.files[0].value.endsWith('moved.txt'),true)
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
            return f.value.split('/').pop()
        }),['single.txt','ipsum.txt'])
        compare(tabs.files.map(function (f)
        {
            return row.slice(f.cells.x + 2, f.cells.x + f.bubble.rounded.length - 1).trim()
        }),['single.txt','ipsum.txt'])
        compare(title.crumps.value,'untitled')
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
        compare(row.slice(x + 2, x + tabs.files[0].bubble.rounded.length - 1).trim(),'ipsum.txt')
    })
    await section("the current file shows the dirty dot", async function ()
    {
        await fresh()
        titleRow()
        compare(title.crumps.bubble.rounded.includes('●'),false)
        state.insert('x')
        row = titleRow()
        tf = title.crumps.bubble
        dot = tf.rounded.indexOf('●')
        compare(row[tf.cells.x + dot],'●')
        compare(ked.screen.get_fg(tf.cells.x + dot,0),theme.title.dirty)
        state.undo()
        titleRow()
        compare(title.crumps.bubble.rounded.includes('●'),false)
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
    await section("the differ shows the changes of the current file", async function ()
    {
        differ = ked.differ
        shown = function ()
        {
            return mode.get(differ.diffed.state,'delta').patch.map(function (f)
            {
                return f.newPath
            })
        }
        opened = async function (file)
        {
            await ked.load(`repo/${file}`)
            return await differ.file()
        }
        repo = gitRepo()
        fs.writeFileSync(slash.path(repo,'a.js'),'var a = 3\n')
        await opened('b.txt')
        compare(differ.visible(),false)
        await opened('a.kode')
        compare(differ.diffed.visible(),true)
        compare(differ.diffed.hasFocus(),true)
        compare(differ.input.current(),'')
        compare(shown(),['a.kode'])
        press('esc')
        press('esc')
        compare(differ.visible(),false)
        compare(editor.hasFocus(),true)
        await opened('c.kode')
        compare(shown(),['c.kode'])
        differ.hide()
        await opened('a.js')
        compare(shown(),['a.js'])
        differ.hide()
        await differ.status()
        compare(shown(),['a.kode','c.kode'])
        compare(differ.input.current(),'▸')
        differ.input.set('')
        differ.hide()
        mode.stop(differ.diffed.state,'delta')
        editor.grabFocus()
        tabs.clear()
    })
    await section("cleanup", async function ()
    {
        ked.cleanup()
    })
}
toExport["tabs"]._section_ = true
toExport["tabs"]._slow_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGFicy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC90YWJzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQVUsVUFBQTtJQUFPO0lBQUs7SUFBSztJQUFNOztPQUNoQixXQUFWOztPQUNVLGNBQVY7O09BQ1UsWUFBVjs7T0FDSCxTQUFBO09BQUcsb0JBQUE7O0FBRVAsU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPO0FBQ2hCLFFBQVMsSUFBSTtBQUNiLE9BQVMsTUFBTTs7U0FFZjs7V0FBVyxLQUFLLEtBQUssY0FBSzs7ZUFBTSxFQUFFOzs7O2VBRWxDOztJQUNJLEtBQUs7aUJBQ0gsSUFBSSxLQUFLOzs7ZUFFZixVQUFXLE1BQUs7Ozs7SUFDWixLQUFLO0lBQ0wsT0FBTyxJQUFJLFNBQVM7SUFDcEIsR0FBRyxjQUFjLEtBQUs7VUFDcEIsSUFBSSxLQUFLO1FBQ1M7O1FBQXBCLE1BQU0sT0FBTzs7SUFDYixJQUFJO0lBQ0osR0FBRyxjQUFjLEtBQUs7V0FDdEI7OztTQUVKLE9BQVE7O1dBQVMsSUFBSSxNQUFNLE9BQU8sTUFBTTs7O1NBRXhDLE9BQVE7O1dBQVEsTUFBTSxFQUFFLE1BQU0sZUFBTTs7ZUFBUyxLQUFLLElBQUksTUFBTSxTQUFTOzs7O1NBRXJFOzs7O0lBQ0ksR0FBRyxPQUFPLElBQUksU0FBUyxTQUFRLFVBQVUsS0FBSyxNQUFNO0lBQ3BELE1BQU0sSUFBSSxRQUFRO0lBQ2xCLGdCQUFNLE1BQUs7O2VBQVEsR0FBRyxjQUFjLE1BQU0sS0FBSyxJQUFJLE1BQU07O0lBQ3pELGVBQU07O2VBQU8sY0FBYyxTQUFTLEtBQUksSUFBSTs7SUFDNUMsR0FBRztJQUNILElBQUksU0FBUztJQUNiLElBQUksUUFBUztJQUNiLElBQUksT0FBUztJQUNiLEdBQUc7SUFDSCxJQUFJLFNBQVM7SUFDYixJQUFJLE9BQVM7SUFDYixHQUFHO0lBQ0gsSUFBSSxRQUFTO0lBQ2IsR0FBRztJQUNILElBQUksU0FBUztJQUNiLElBQUksU0FBUztXQUNiOzs7U0FFSixZQUFhOztXQUFTLE1BQU0sTUFBTSxjQUFLOztlQUFNLEVBQUU7Ozs7U0FFL0M7O1dBQVcsUUFBUSxjQUFLOztnQkFBTSxZQUFBLEVBQUcsTUFBTSxLQUFLOzs7O1NBRTVDOztJQUNJLE1BQU0sT0FBTyxFQUFFLEVBQUUsSUFBSSxPQUFPLEtBQUs7SUFDakMsSUFBSSxPQUFPO0lBQ1gsTUFBTTtXQUNOLElBQUksT0FBTyxJQUFJOzs7Ozs7Y0FNVDtRQUNGLE1BQU0sT0FBTztRQUViLElBQUksTUFBTSxTQUFTLE1BQU07UUFFTyxRQUFoQyxLQUFLLEtBQUssT0FBd0I7UUFDSyxRQUF2QyxLQUFLLEtBQUssR0FBRyxLQUFLLFNBQVMsYUFBYztRQUNULFFBQWhDLE1BQU0sVUFBNEI7UUFDRixRQUFoQyxNQUFNLFVBQTRCO1FBQ0YsUUFBaEMsSUFBSSxZQUE4Qjs7OztjQUloQztRQUNGLE1BQU0sYUFBYSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEdBQUcsT0FBTyxJQUFJLEVBQUU7UUFDakQsS0FBSyxNQUFNO1FBRVAsU0FBSixZQUFNO1FBRU4sSUFBSTtRQUUwQixRQUE5QixLQUFLLEtBQUssR0FBRyxNQUFNLFdBQWE7UUFFaEMsTUFBTSxhQUFhLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRyxPQUFPLElBQUksRUFBRTtRQUNqRCxJQUFJLFFBQVEsS0FBSyxLQUFLO1FBRVEsUUFBOUIsS0FBSyxLQUFLLEdBQUcsTUFBTSxXQUFhO1FBRWhDLE1BQU0sWUFBWSxLQUFLLE9BQU8sSUFBSSxFQUFFOzs7O2NBSWxDO1FBQ0YsTUFBTSxPQUFPO1FBQ2IsSUFBSTtRQUNKLE1BQU0sT0FBTztRQUViLElBQUksUUFBUSxLQUFLLEtBQUs7UUFFZSxRQUFyQyxJQUFJLFlBQVksU0FBUyxhQUFjO1FBQ0YsUUFBckMsTUFBTSxVQUFVLFdBQVcsVUFBWTtRQUNGLFFBQXJDLE1BQU0sVUFBaUM7UUFDRixRQUFyQyxTQUF3QztRQUNILFFBQXJDLEtBQUssS0FBSyxHQUFHLE1BQU0sRUFBRSxNQUFNLE9BQVk7UUFFdkMsTUFBTTtRQUMrQixRQUFyQyxNQUFNLFVBQVUsV0FBVyxTQUFZO1FBRXZDLElBQUksUUFBUSxLQUFLLEtBQUs7UUFFTixRQUFoQixNQUFNLFVBQVk7UUFDRixRQUFoQixJQUFJLFlBQWM7Ozs7Y0FJaEI7UUFDRixJQUFJO1FBQ0o7UUFDQSxVQUFVLGdCQUFnQixlQUFlLGlCQUFpQjtRQUMxRCxPQUFTLE1BQU07UUFDZixNQUFNLGlCQUFRLE1BQUU7O1lBQ1osTUFBTSxLQUFLO21CQUNYLEtBQUssS0FBSyxNQUFNLEtBQUU7O1FBRXRCLElBQUksUUFBUSxLQUFLLEtBQUs7ZUFFZixNQUFNO1FBQ29CLFFBQWpDLE9BQU8saUJBQVE7OzBCQUFNLEVBQUs7V0FBUzs7OztjQUlqQztRQUNGLElBQUk7UUFFSixNQUFNO1FBRStCLFFBQXJDLElBQUksWUFBWSxTQUFTLGFBQWM7UUFDRixRQUFyQyxLQUFLLEtBQUssT0FBNkI7UUFFdkMsTUFBTTtRQUVVLFFBQWhCLElBQUksWUFBYztRQUNGLFFBQWhCLE1BQU0sVUFBWTs7OztjQUloQjtRQUNGLElBQUk7UUFDSixNQUFNLE9BQU87UUFFYixNQUFNO1FBRVksUUFBbEIsTUFBTSxVQUFjO1FBQ0YsUUFBbEIsS0FBSyxLQUFLLE9BQVU7UUFFcEIsTUFBTTtRQUNOLE1BQU07UUFFWSxRQUFsQixNQUFNLFVBQWM7UUFFcEIsTUFBTTtRQUUrQixRQUFyQyxJQUFJLFlBQVksU0FBUyxhQUFjO1FBQ0YsUUFBckMsS0FBSyxLQUFLLE9BQTZCOzs7O2NBSXJDO1FBQ0YsSUFBSTtRQUU4QixRQUFsQyxLQUFLLFFBQVEsS0FBSyxLQUFLLElBQWE7UUFDRixRQUFsQyxLQUFLLFdBQStCO1FBQ00sUUFBMUMsS0FBSyxNQUFNLEdBQUcsT0FBTyxRQUFRLFNBQVMsS0FBTTtRQUU1QyxJQUFJLFFBQVEsS0FBSyxLQUFLO1FBQ3RCLE1BQU0sT0FBTztRQUNiLElBQUksUUFBUSxLQUFLLEtBQUs7UUFFWSxRQUFsQyxLQUFLLFFBQVEsS0FBSyxLQUFLLElBQWE7UUFDRixRQUFsQyxLQUFLLFdBQStCO1FBRXBDLEtBQU0sS0FBSyxNQUFNO1FBQ2pCLE1BQU07UUFDTixNQUFNLEdBQUcsT0FBTyxRQUFRLFFBQVE7UUFDSyxRQUFyQyxJQUFJLEdBQUcsTUFBTSxJQUFFLEtBQXdCO1FBQ0YsUUFBckMsR0FBRyxPQUFPLFFBQVEsTUFBTSxJQUFlLE1BQU0sT0FBTyxPQUFPLFFBQVEsTUFBTTtRQUNwQyxRQUFyQyxJQUFJLE9BQU8sT0FBTyxHQUFHLE1BQU0sSUFBRSxJQUFJLEdBQU0sTUFBTSxNQUFNOzs7O1FBSW5ELGFBQVEsU0FBUztRQUNqQixLQUFLLEtBQUssZUFBYyxLQUFLLEtBQUssT0FBTztRQUV0QixRQUFuQixLQUFLLEtBQUssR0FBRyxNQUFRO2NBRW5CLElBQUksUUFBUSxLQUFLLEtBQUs7UUFFUixRQUFoQixNQUFNLFVBQVk7UUFFbEIsYUFBUSxTQUFTLFFBQVE7UUFDekIsS0FBSyxLQUFLLGVBQWMsS0FBSyxLQUFLLE9BQU87Y0FFdkMsSUFBSSxRQUFRLEtBQUssS0FBSztRQUVSLFFBQWhCLE1BQU0sVUFBWTs7OztRQUlsQixhQUFTLFNBQVM7UUFDbEIsUUFBUSxJQUFJLFNBQVM7UUFDckIsS0FBSyxLQUFLLGVBQWMsS0FBSyxNQUFNLFFBQVEsS0FBSyxPQUFPO1FBRTNCLFFBQTVCLEtBQUssS0FBSyxHQUFHLEtBQWlCO1FBQ1csUUFBekMsS0FBSyxNQUFNLEdBQUcsTUFBTSxTQUFTLGFBQWM7UUFFM0MsYUFBUSxTQUFTO1FBQ2pCLEtBQUssS0FBSyxlQUFjLEtBQUssS0FBSyxPQUFPO1FBRXhCLFFBQWpCLEtBQUssS0FBSyxPQUFTO1FBRW5CLGFBQVEsU0FBUyxTQUFTO1FBQzFCLEtBQUssS0FBSyxlQUFjLEtBQUssS0FBSyxPQUFPO1FBRXhCLFFBQWpCLEtBQUssS0FBSyxPQUFTOzs7O2NBSWpCO1FBQ0YsSUFBSTtjQUNGLElBQUksS0FBSztRQUNYLElBQUk7Y0FDRixJQUFJLEtBQUs7UUFFWCxJQUFJO1FBRWlDLFFBQXJDLEtBQUssS0FBSyxPQUE2QjtRQUNGLFFBQXJDLElBQUksWUFBWSxTQUFTLGFBQWM7Y0FFckM7UUFDRixNQUFNLE9BQU87UUFDYixJQUFJO2NBQ0YsSUFBSSxLQUFLO1FBRVgsSUFBSTtRQUVhLFFBQWpCLEtBQUssS0FBSyxPQUFTO1FBRW5CLElBQUk7UUFFa0MsUUFBdEMsS0FBSyxLQUFLLE9BQThCO1FBQ0YsUUFBdEMsSUFBSSxZQUFZLFNBQVMsY0FBZTs7OztjQUl0QztRQUNGLE1BQU0sT0FBTztRQUNiLElBQUk7Y0FFRixJQUFJLEtBQUs7UUFFeUIsUUFBcEMsTUFBTSxVQUFVLFdBQVcsVUFBVztRQUNGLFFBQXBDLFNBQXVDO1FBRXZDLElBQUk7Y0FDRixJQUFJLFNBQVMsSUFBSSxTQUFTLHdCQUF3QixFQUFFO1FBRW5DLFFBQW5CLE1BQU0sY0FBZ0IsRUFBRTs7OztjQUl0QjtRQUNGLElBQUksUUFBUSxJQUFJLGVBQWUsSUFBSSxTQUFTLHdCQUF3QixJQUFJLFNBQVM7UUFFakYsSUFBSTtRQUVzQixRQUExQixTQUE2QixZQUFZO1FBQ2YsUUFBMUIsS0FBSyxLQUFLLEdBQUcsTUFBZTtRQUNGLFFBQTFCLEtBQUssUUFBUSxLQUFLLEtBQUssSUFBSztjQUUxQixJQUFJLFFBQVEsS0FBSyxLQUFLO1FBRWMsUUFBdEMsSUFBSSxZQUFZLFNBQVMsY0FBZTtRQUNGLFFBQXRDLFNBQXlDLFlBQVk7UUFDZixRQUF0QyxNQUFNLFVBQWtDO2NBRXRDLElBQUksUUFBUSxLQUFLLEtBQUs7UUFFYSxRQUFyQyxJQUFJLFlBQVksU0FBUyxhQUFjO1FBQ0YsUUFBckMsU0FBd0MsYUFBYTtRQUVyRCxJQUFJLFFBQVEsSUFBSTs7OztRQUloQjtRQUNBLGlCQUFTOzttQkFBUyxNQUFNLEtBQUs7O1FBQzdCLEtBQUssZUFBZSxlQUFlLElBQUk7UUFDdkMsS0FBSyxHQUFHLGVBQWU7UUFFdkIsU0FBUyxJQUFJLFNBQVM7UUFDdEIsUUFBUyxLQUFLLE9BQU8sS0FBSztRQUMxQixJQUFJLE9BQU8sUUFBUSxXQUFXLFFBQVEsTUFBTSxJQUFJO1FBQ2hELElBQUksT0FBTyxRQUFRLFdBQVcsYUFBYTtRQUUzQyxLQUFLLGVBQWUsZUFBZTtRQUNuQyxLQUFLLEdBQUcsZUFBZSxJQUFJO1FBQ3JCLFFBQU4sT0FBUyxPQUFPOzs7O2NBSWQ7UUFDRixNQUFNLE9BQU87Y0FFWCxJQUFJLFFBQVEsSUFBSSxTQUFTO1FBRVcsUUFBdEMsSUFBSSxZQUFZLFNBQVMsY0FBZTtRQUNGLFFBQXRDLFNBQXlDO1FBQ0gsUUFBdEMsS0FBSyxRQUFRLEtBQUssS0FBSyxJQUFpQjtjQUV0QyxJQUFJLFFBQVEsSUFBSSxTQUFTO1FBSVMsUUFBcEMsU0FBdUM7UUFFdkMsSUFBSTtRQUNKLEtBQUs7Y0FFSCxJQUFJLFFBQVEsSUFBSSxTQUFTO1FBRVcsUUFBdEMsSUFBSSxZQUFZLFNBQVMsY0FBZTtRQUNGLFFBQXRDLEtBQUssS0FBSyxPQUE4Qjs7OztjQUl0QztRQUNGLElBQUk7Y0FDRixJQUFJLEtBQUs7UUFDWCxJQUFJO1FBRUosTUFBTTtRQUMwQyxRQUFoRCxLQUFLLE1BQU0sY0FBSzs7bUJBQU0sRUFBRSxNQUFNLE1BQU0sS0FBSztZQUFVLGFBQWE7UUFDcUIsUUFBckYsS0FBSyxNQUFNLGNBQUs7O21CQUFNLFVBQUksRUFBRSxNQUFNLElBQUUsR0FBSSxFQUFFLE1BQU0sSUFBRSxFQUFFLE9BQU8sUUFBUSxTQUFPLEdBQUc7WUFBVyxhQUFhO1FBQ2xGLFFBQW5CLE1BQU0sT0FBTyxNQUFROzs7O2NBSW5CO1FBQ0YsSUFBSTtRQUNKLE1BQU0sT0FBTztRQUNiLE1BQU0sYUFBYSxFQUFFLElBQUksRUFBRTtRQUUzQixNQUFNO1FBQ04sSUFBTSxLQUFLLE1BQU0sR0FBRyxNQUFNO1FBQ0wsUUFBckIsSUFBSSxRQUFRLE9BQU8sRUFBSTtRQUNGLFFBQXJCLElBQUksUUFBUSxPQUFPLEVBQUk7UUFDbUMsUUFBMUQsVUFBSSxJQUFFLEdBQUksSUFBRSxLQUFLLE1BQU0sR0FBRyxPQUFPLFFBQVEsU0FBTyxHQUFHLE9BQVM7Ozs7Y0FJMUQ7UUFFRjtRQUN5QyxRQUF6QyxNQUFNLE9BQU8sT0FBTyxRQUFRLFNBQVMsS0FBTTtRQUUzQyxNQUFNLE9BQU87UUFFYixNQUFNO1FBQ04sS0FBTSxNQUFNLE9BQU87UUFDbkIsTUFBTSxHQUFHLFFBQVEsUUFBUTtRQUNXLFFBQXBDLElBQUksR0FBRyxNQUFNLElBQUUsS0FBdUI7UUFDRixRQUFwQyxJQUFJLE9BQU8sT0FBTyxHQUFHLE1BQU0sSUFBRSxJQUFJLEdBQUssTUFBTSxNQUFNO1FBRWxELE1BQU07UUFFTjtRQUN5QyxRQUF6QyxNQUFNLE9BQU8sT0FBTyxRQUFRLFNBQVMsS0FBTTs7OztjQUl6QztRQUNGLElBQUk7Y0FDRixJQUFJLEtBQUs7UUFDWCxJQUFJO1FBRUosSUFBSSxVQUFVO1FBRXVCLFFBQXJDLElBQUksWUFBWSxTQUFTLGFBQWM7UUFDL0IsUUFBUixTQUFXLFVBQVU7UUFFckIsSUFBSSxVQUFVO1FBRXVCLFFBQXJDLElBQUksWUFBWSxTQUFTLGFBQWM7UUFFdkMsS0FBSzs7OztjQUlIO1FBQ0YsT0FBTyxJQUFJLFNBQVM7UUFDcEIsT0FBTztjQUNMLElBQUksYUFBWSxJQUFJLE9BQU8sS0FBSztRQUVqQixRQUFqQixLQUFLLE9BQU8sS0FBTztRQUNVLFFBQTdCLEtBQUssU0FBUyxNQUFNLFNBQVc7UUFDaEIsUUFBZixNQUFNLFNBQVc7UUFDSixRQUFiLE1BQU0sT0FBUztRQUNQLFFBQVIsU0FBVztRQUNLLFFBQWhCLEtBQUssV0FBYTtjQUVoQixJQUFJLFFBQVEsS0FBSyxLQUFLO1FBRVIsUUFBaEIsSUFBSSxZQUFjO1FBQ1csUUFBN0IsS0FBSyxTQUFTLE1BQU0sU0FBVztRQUNoQixRQUFmLE1BQU0sU0FBVztRQUNKLFFBQWIsTUFBTSxPQUFTO1FBQ0csUUFBbEIsS0FBSyxLQUFLLEdBQUcsS0FBTztRQUNELFFBQW5CLEtBQUssS0FBSyxHQUFHLE1BQVE7Y0FFbkIsSUFBSSxRQUFRLEtBQUssS0FBSztRQUVLLFFBQTdCLEtBQUssU0FBUyxNQUFNLFNBQVc7UUFDbEIsUUFBYixNQUFNLE9BQVM7UUFDZixJQUFJO1FBQ1ksUUFBaEIsSUFBSSxZQUFjO1FBQ2xCLEtBQUs7Ozs7Y0FJSDtRQUNGLE9BQU87Y0FDTCxJQUFJLGFBQVksSUFBSSxPQUFPLEtBQUs7UUFFbEMsSUFBSTtRQUNKLFNBQVMsS0FBSyxNQUFNLEtBQUssVUFBVSxJQUFJLFFBQVEsSUFBSSxnQkFBZSxPQUFPO1FBQ3ZELFFBQWxCLE9BQU8sR0FBRyxLQUFVO1FBQ0YsUUFBbEIsT0FBTyxHQUFHLFFBQVU7UUFFcEIsS0FBSztRQUNMLElBQUksUUFBUSxJQUFJLGNBQWM7Y0FDNUIsSUFBSTtRQUVXLFFBQWpCLEtBQUssT0FBTyxLQUFPO1FBQ0QsUUFBbEIsS0FBSyxPQUFPLE1BQVE7UUFDUyxRQUE3QixLQUFLLFNBQVMsTUFBTSxTQUFXO1FBQ2xCLFFBQWIsTUFBTSxPQUFTO1FBRWYsSUFBSSxRQUFRLElBQUk7Y0FDZDs7OztjQUlBO1FBQ0YsT0FBTyxJQUFJLFNBQVM7UUFDcEIsT0FBTztRQUNQOzttQkFBYSxLQUFLLEtBQUssZUFBTTs7dUJBQU0sRUFBRSxTQUFROzs7Y0FDM0MsSUFBSSxhQUFZLElBQUksT0FBTyxLQUFLO1FBQ2xDLElBQUk7UUFDeUIsUUFBN0IsS0FBSyxTQUFTLE1BQU0sU0FBVztRQUNuQixRQUFaLEtBQUssUUFBUyxLQUFLO2NBRWpCLElBQUksUUFBUTtRQUNlLFFBQTdCLEtBQUssU0FBUyxNQUFNLFNBQVc7Y0FDN0IsSUFBSSxTQUFTLElBQUksU0FBUztRQUNDLFFBQTdCLEtBQUssU0FBUyxNQUFNLFNBQVc7UUFDbkIsUUFBWixLQUFLLE9BQVM7UUFDRSxRQUFoQixJQUFJLFlBQWMsSUFBSSxTQUFTO1FBQ2YsUUFBaEIsVUFBVSxNQUFRO2NBRWhCLElBQUksUUFBUTtjQUNaLElBQUksUUFBUSxLQUFLLEtBQUssZUFBTTs7bUJBQU0sRUFBRSxTQUFROztRQUNqQixRQUE3QixLQUFLLFNBQVMsTUFBTSxTQUFXO1FBQ2YsUUFBaEIsSUFBSSxZQUFjO1FBQ2xCLEtBQUs7Ozs7Y0FJSDtRQUNGLE9BQU87UUFFUCxjQUFTLElBQUksYUFBWSxJQUFJLE9BQU8sS0FBSztRQUN2QixRQUFsQixXQUFXLFFBQVU7UUFDQyxRQUF0QixNQUFNLE1BQU0sR0FBRyxPQUFTO1FBQ1AsUUFBakIsS0FBSyxPQUFPLEtBQU87UUFDRCxRQUFsQixLQUFLLE9BQU8sTUFBUTtRQUNKLFFBQWhCLEtBQUssT0FBTyxJQUFNO1FBQ1AsUUFBWCxNQUFNLEtBQU8sTUFBTSxNQUFNO1FBQ0ksUUFBN0IsS0FBSyxTQUFTLE1BQU0sU0FBVztRQUNsQixRQUFiLE1BQU0sT0FBUztRQUNQLFFBQVIsU0FBVztRQUVYLGNBQVMsSUFBSSxhQUFZLElBQUksZUFBZSxLQUFLO1FBQy9CLFFBQWxCLFdBQVcsUUFBVSxTQUFTO1FBQ1osUUFBbEIsS0FBSyxPQUFPLE1BQVE7UUFDWixRQUFSLFNBQVcsVUFBVTtRQUVyQixjQUFTLElBQUksYUFBWSxLQUFLO1FBQ1osUUFBbEIsV0FBVyxRQUFVLFNBQVM7UUFDUixRQUF0QixNQUFNLE1BQU0sR0FBRyxPQUFTO1FBQ04sUUFBbEIsS0FBSyxPQUFPLE1BQVE7UUFFcEIsY0FBUyxJQUFJLGFBQVksSUFBSSxlQUFlLE9BQU8sVUFBVSxLQUFLO1FBQ2hELFFBQWxCLFdBQVcsUUFBVTtRQUNILFFBQWxCLEtBQUssT0FBTyxNQUFRO1FBRXBCLGNBQVMsSUFBSSxhQUFZLE9BQU8sUUFBUSxVQUFVLEtBQUs7UUFDckMsUUFBbEIsV0FBVyxRQUFVO1FBRXJCLGNBQVMsSUFBSSxhQUFZLElBQUksZUFBZSxPQUFPLFFBQVEsS0FBSztRQUM5QyxRQUFsQixXQUFXLFFBQVU7UUFFSixRQUFqQixLQUFLLEtBQUssT0FBUztRQUNuQixJQUFJO1FBQ2MsUUFBbEIsS0FBSyxPQUFPLE1BQVE7UUFDSCxRQUFqQixLQUFLLEtBQUssT0FBUztRQUNuQixLQUFLO1FBQ0wsSUFBSTtRQUd5QixRQUE3QixLQUFLLFNBQVMsTUFBTSxTQUFXOzs7O2NBSTdCO1FBQ0YsT0FBTztjQUNMLElBQUksYUFBWSxJQUFJLE9BQU8sS0FBSztjQUNoQyxJQUFJLGFBQVksSUFBSSxPQUFPLEtBQUs7UUFDMUIsUUFBUixTQUFXO1FBQ08sUUFBbEIsS0FBSyxPQUFPLE1BQVE7UUFDcEIsS0FBSztRQUNMLElBQUk7Ozs7Y0FJRjtRQUNGLE9BQU87Y0FDTCxJQUFJLGFBQVksSUFBSSxPQUFPLEtBQUssS0FBSyxJQUFJO1FBQ3pCLFFBQWxCLEtBQUssT0FBTyxNQUFRO2NBQ2xCLElBQUksYUFBWSxJQUFJLE9BQU8sS0FBSztRQUNKLFFBQTlCLEtBQUssS0FBSyxjQUFLOzttQkFBTSxFQUFFO1lBQVUsT0FBTztjQUN0QyxJQUFJLGFBQVksSUFBSSxlQUFlLEtBQUssS0FBSyxJQUFJO1FBQ3JCLFFBQTlCLEtBQUssS0FBSyxjQUFLOzttQkFBTSxFQUFFO1lBQVUsT0FBTztRQUN0QixRQUFsQixLQUFLLE9BQU8sTUFBUTtRQUNwQixLQUFLO1FBQ0wsSUFBSTs7OztjQUlGO1FBQ0YsT0FBTztjQUNMLElBQUksYUFBWSxJQUFJLE9BQU8sS0FBSztRQUNsQyxNQUFNO1FBQ04sTUFBTTtRQUNZLFFBQWxCLEtBQUssT0FBTyxNQUFRO1FBQ1MsUUFBN0IsS0FBSyxTQUFTLE1BQU0sU0FBVztRQUMvQixJQUFJO1FBQ1EsUUFBWixLQUFLLE9BQVM7UUFDRSxRQUFoQixJQUFJLFlBQWMsSUFBSSxTQUFTO1FBQ0YsUUFBN0IsS0FBSyxTQUFTLE1BQU0sU0FBVzs7OztjQUk3QjtRQUNGLE9BQU87UUFDUCxjQUFTLElBQUksYUFBWSxJQUFJLE9BQU8sT0FBTyxZQUFZLEtBQUs7UUFDdEQsUUFBTixPQUFRO1FBQ0ksUUFBWixLQUFLLE9BQVM7UUFFZCxjQUFTLElBQUksYUFBWSxJQUFJLE9BQU8sS0FBSztRQUNuQyxRQUFOLE9BQVEsTUFBTTtRQUNkLGNBQVMsSUFBSSxhQUFZLElBQUksT0FBTyxLQUFLO1FBQ25DLFFBQU4sT0FBUSxNQUFNO1FBQ0YsUUFBWixLQUFLLE9BQVM7Ozs7UUFJZCxTQUFTLElBQUk7UUFDYjs7bUJBQVksS0FBSyxJQUFJLE9BQU8sT0FBTyxNQUFNLFNBQVMsTUFBTSxjQUFLOzt1QkFBTSxFQUFFOzs7UUFDckUseUJBQVM7O2tCQUNILElBQUksYUFBYTt5QkFDakIsT0FBTzs7UUFFYixPQUFPO1FBQ1AsR0FBRyxjQUFjLE1BQU0sS0FBSyxLQUFLLFFBQVE7Y0FFdkMsT0FBTztRQUNRLFFBQWpCLE9BQU8sVUFBWTtjQUVqQixPQUFPO1FBQ2dCLFFBQXpCLE9BQU8sT0FBTyxVQUFhO1FBQ0YsUUFBekIsT0FBTyxPQUFPLFdBQWE7UUFDRixRQUF6QixPQUFPLE1BQU0sVUFBYztRQUNuQixRQUFSLFNBQVc7UUFFWCxNQUFNO1FBQ04sTUFBTTtRQUNZLFFBQWxCLE9BQU8sVUFBYTtRQUNGLFFBQWxCLE9BQU8sV0FBYTtjQUVsQixPQUFPO1FBQ0QsUUFBUixTQUFXO1FBQ1gsT0FBTztjQUVMLE9BQU87UUFDRCxRQUFSLFNBQVc7UUFDWCxPQUFPO2NBRUwsT0FBTztRQUNELFFBQVIsU0FBVyxTQUFTO1FBQ0csUUFBdkIsT0FBTyxNQUFNLFVBQVk7UUFDekIsT0FBTyxNQUFNLElBQUk7UUFDakIsT0FBTztRQUVQLEtBQUssS0FBSyxPQUFPLE9BQU8sTUFBTTtRQUM5QixPQUFPO1FBQ1AsS0FBSzs7OztRQUlMLElBQUkifQ==
