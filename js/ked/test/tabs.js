var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var decision, dot, editor, emit, end, events, file, files, fresh, full, gitRepo, hear, heard, id, item, moved, names, one, openDiff, opened, parkDisk, press, repo, row, shown, shownFiles, shows, single, state, tabs, tf, three, title, titleRow, two, x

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

gitRepo = function ()
{
    var dir, put, sh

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
        compare(tabs.active.dir,slash.dir(file))
        compare(title.file,slash.tilde(slash.dir(file)))
        titleRow()
        compare(title.titlefile.rounded.includes('(4efcca)'),true)
        await ked.loadTab(tabs.tabs[0])
        await ked.loadTab(tabs.tabs[0])
        compare(title.file,slash.tilde(slash.dir(file)))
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
        compare(tabs.active.dir,slash.dir(file))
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
        compare(tabs.active.decide,undefined)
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
        compare(tabs.active,null)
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
        compare(ked.closeDiffTabs(),0)
        tabs.clear()
        ked.closeTab()
    })
    await section("a git diff tab is no review", async function ()
    {
        await fresh()
        repo = gitRepo()
        await ked.showDiffTab({rev:'HEAD',repo:repo})
        ked.saveOrAccept()
        ked.reloadOrReject()
        compare(tabs.active.label,'HEAD')
        compare(ked.closeDiffTabs(),0)
        compare(tabs.active.label,'HEAD')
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
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGFicy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC90YWJzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQVUsVUFBQTtJQUFNO0lBQUs7O09BQ0wsV0FBTjs7T0FDTyxXQUFWOztPQUNVLGNBQVY7O09BQ1UsWUFBVjs7T0FDSCxTQUFBO09BQUcsb0JBQUE7O0FBRVAsU0FBUyxJQUFJO0FBQ2IsUUFBUyxPQUFPO0FBQ2hCLFFBQVMsSUFBSTtBQUNiLE9BQVMsTUFBTTs7QUFFZjs7V0FBVyxLQUFLLEtBQUssY0FBSzs7ZUFBTSxFQUFFOzs7O0FBRWxDOztJQUNJLEtBQUs7aUJBQ0gsSUFBSSxLQUFLOzs7QUFFZiwyQkFBVyxNQUFLOzs7O0lBQ1osS0FBSztJQUNMLE9BQU8sSUFBSSxTQUFTO0lBQ3BCLEdBQUcsY0FBYyxLQUFLO1VBQ3BCLElBQUksS0FBSztRQUNTOztRQUFwQixNQUFNLE9BQU87O0lBQ2IsSUFBSTtJQUNKLEdBQUcsY0FBYyxLQUFLO1dBQ3RCOzs7QUFFSixrQkFBUTs7V0FBUyxJQUFJLE1BQU0sT0FBTyxNQUFNOzs7QUFFeEMsMkJBQVcsTUFBSzs7OztJQUNaLE9BQU8sR0FBRyxhQUFhLEtBQUssUUFBUSxRQUFRLFFBQVE7aUJBQ2xELElBQUksYUFBWSxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUs7OztBQUUvQyxrQkFBUTs7V0FBUSxNQUFNLEVBQUUsTUFBTSxlQUFNOztlQUFTLEtBQUssSUFBSSxNQUFNLFNBQVM7Ozs7QUFFckU7Ozs7SUFDSSxNQUFNLElBQUksUUFBUTtJQUNsQixnQkFBTSxNQUFLOztlQUFRLEdBQUcsY0FBYyxNQUFNLEtBQUssSUFBSSxNQUFNOztJQUN6RCxlQUFNOztlQUFPLGNBQWMsU0FBUyxLQUFJLElBQUk7O0lBQzVDLEdBQUc7SUFDSCxJQUFJLFNBQVM7SUFDYixJQUFJLFFBQVM7SUFDYixJQUFJLE9BQVM7SUFDYixHQUFHO0lBQ0gsSUFBSSxTQUFTO0lBQ2IsSUFBSSxPQUFTO0lBQ2IsR0FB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
