var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var baseFile, capture, child, childFile, childLineMarked, cppTree, d, dirA, dircolAt, dirPath, e, f, fileA, fileB, filePath, funcolAt, h, item, itemA, itemB, items, ked, ked_sess, newDircol, orig, origStatus, origWatch, root, rootA, rootB, rootDecorated, rootDir, rootLineMarked, sent, status, statusA, statusB, supr, tree

import fs from "fs"

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let post = kxk.post
let slash = kxk.slash
let sleep = kxk.sleep
let watcher = kxk.watcher

import testdir from "../../kxk/testdir.js"

import editor from "../edit/editor.js"

import harness from "../util/harness.js"
import git from "../util/git.js"

import indexer from "../index/indexer.js"

import dircol from "../view/colmns/dircol.js"
import dirtree from "../view/colmns/dirtree.js"
import funcol from "../view/colmns/funcol.js"
import funtree from "../view/colmns/funtree.js"

ked = await harness.ked()
ked_sess = harness.session

dircolAt = async function (root)
{
    var d, e, h

    ked_sess()
    h = new harness({cols:100,rows:30})
    e = new editor(h.screen,'test_editor',[])
    d = new dircol(h.screen,e,[])
    d.layout(0,0,100,30)
    d.setRoot(root)
    return d
}

funcolAt = function (lines, col)
{
    var e, f, h

    ked_sess()
    h = new harness({cols:100,rows:30})
    e = new editor(h.screen,'test_editor',[])
    e.state.loadLines(lines)
    e.state.setMainCursor(col,0)
    f = new funcol(h.screen,e,[])
    return [h,e,f]
}

capture = function ()
{
    var orig, sent

    sent = []
    orig = post.emit
    post.emit = function (event, ...args)
    {
        return sent.push([event].concat(args))
    }
    return [sent,orig]
}

tree = async function (name, base, child)
{
    var baseFile, childFile, e, f, h, idx, root

    ked_sess()
    root = testdir(`ked-funtree-${name}`)
    baseFile = slash.path(root,'base.kode')
    childFile = slash.path(root,'child.kode')
    fs.rmSync(root,{recursive:true,force:true})
    fs.mkdirSync(root,{recursive:true})
    fs.writeFileSync(baseFile,base)
    fs.writeFileSync(childFile,child)
    idx = new indexer
    await idx.index(baseFile)
    await idx.index(childFile)
    h = new harness({cols:100,rows:30})
    e = new editor(h.screen,'test_funtree_editor',[])
    e.currentFile = childFile
    f = new funtree(e,'test_funtree',[])
    f.onFileIndexed(childFile,idx.files[childFile])
    fs.rmSync(root,{recursive:true,force:true})
    return [f,e,baseFile,childFile]
}

cppTree = async function (name, source)
{
    var e, f, file, h, idx, root

    ked_sess()
    root = testdir(`ked-funtree-${name}`)
    file = slash.path(root,'main.cpp')
    fs.rmSync(root,{recursive:true,force:true})
    fs.mkdirSync(root,{recursive:true})
    fs.writeFileSync(file,source)
    idx = new indexer
    await idx.index(file)
    h = new harness({cols:100,rows:30})
    e = new editor(h.screen,'test_funtree_cpp_editor',[])
    e.currentFile = file
    f = new funtree(e,'test_funtree_cpp',[])
    f.onFileIndexed(file,idx.files[file])
    fs.rmSync(root,{recursive:true,force:true})
    return f
}
toExport["dircol"] = async function ()
{
    await section("roots", async function ()
    {
        d = await dircolAt('kode')
        compare(d.crumbs.path,slash.tilde(slash.path(process.cwd(),'kode')))
        compare(d.crumbs.split[0],'~')
        d = await dircolAt('./kode')
        compare(d.crumbs.path,slash.tilde(slash.path(process.cwd(),'kode')))
        compare(d.crumbs.split[0],'~')
        d = await dircolAt('~/s/ked')
        compare(d.crumbs.path,'~/s/ked')
        compare(d.crumbs.split[0],'~')
        delete global.ked_session
    })
    await section("git status", async function ()
    {
        ked_sess()
        h = new harness({cols:100,rows:30})
        d = new dirtree(h.screen,'test_dirtree',[])
        rootA = testdir('ked-dirtree-a')
        rootB = testdir('ked-dirtree-b')
        fileA = slash.path(rootA,'sub/dirty.kode')
        fileB = slash.path(rootB,'dirty.kode')
        dirA = {type:'dir',path:slash.dir(fileA),depth:0}
        itemA = {type:'file',path:fileA,depth:1}
        itemB = {type:'file',path:fileB,depth:0}
        items = [dirA,itemA,itemB]
        var list = _k_.list(items)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            d.tilde(item)
        }
        d.set(items)
        statusA = {gitDir:rootA,changed:[fileA],added:[],deleted:[],dirs:[dirA.path],files:{}}
        statusA.files[fileA] = 'changed'
        d.onGitStatus(statusA)
        compare(dirA.modified,true)
        compare(itemA.modified,true)
        statusB = {gitDir:rootB,changed:[fileB],added:[],deleted:[],dirs:[],files:{}}
        statusB.files[fileB] = 'changed'
        d.onGitStatus(statusB)
        compare(dirA.modified,true)
        compare(itemA.modified,true)
        compare(itemB.modified,true)
        compare(dirA.tilde.endsWith(' ✔'),true)
        compare(itemA.tilde.endsWith(' ✔'),true)
        compare(itemB.tilde.endsWith(' ✔'),true)
        itemA.added = true
        d.onGitStatus(statusA)
        compare(itemA.modified,true)
        compare(itemA.added,undefined)
        compare(itemA.tilde.endsWith(' ✔'),true)
        delete global.ked_session
    })
    await section("git status cache", async function ()
    {
        ked_sess()
        h = new harness({cols:100,rows:30})
        d = new dirtree(h.screen,'test_dirtree_cache',[])
        root = testdir('ked-dirtree-cache')
        dirPath = slash.path(root,'sub')
        filePath = slash.path(dirPath,'dirty.kode')
        rootDir = {type:'dir',path:dirPath}
        child = {type:'file',path:filePath}
        status = {gitDir:root,changed:[filePath],added:[],deleted:[],dirs:[dirPath],files:{}}
        status.files[filePath] = 'changed'
        git.statusCache[root] = status
        d.dirItems = async function (dir, info)
        {
            if (dir === root)
            {
                return [rootDir]
            }
            return [child]
        }
        origWatch = watcher.watch
        origStatus = git.status
        watcher.watch = function ()
        {}
        git.status = function ()
        {}
        await d.setRoot(root)
        rootDecorated = rootDir.modified && rootDir.tilde.endsWith(' ✔')
        rootLineMarked = d.state.s.lines.some(function (line)
        {
            return kseg.str(line).includes('sub ✔')
        })
        await d.openDir(rootDir)
        childLineMarked = d.state.s.lines.some(function (line)
        {
            return kseg.str(line).includes('dirty ✔')
        })
        watcher.watch = origWatch
        git.status = origStatus
        delete git.statusCache[root]
        delete global.ked_session
        compare(rootDecorated,true)
        compare(rootLineMarked,true)
        compare(child.modified,true)
        compare(child.tilde.endsWith(' ✔'),true)
        compare(childLineMarked,true)
    })
}
toExport["dircol"]._section_ = true
toExport["dircol active"] = async function ()
{
    newDircol = function ()
    {
        var e

        ked_sess()
        h = new harness({cols:100,rows:30})
        e = new editor(h.screen,'test_editor',[])
        return new dircol(h.screen,e,[])
    }
    ;[sent,orig] = capture()
    d = newDircol()
    compare(d.active,false)
    d.showIfActive()
    compare(d.hidden(),true)
    d.onShow()
    compare(d.visible(),true)
    compare(d.active,true)
    d = newDircol()
    d.showIfActive()
    d.onToggle()
    compare(d.visible(),true)
    compare(d.active,true)
    compare(ked_session.get('dircol▸active'),true)
    d.hide()
    d.showIfActive()
    compare(d.visible(),true)
    post.emit = orig
    delete global.ked_session
}
toExport["dircol active"]._section_ = true
toExport["funcol"] = async function ()
{
    await section("seeding", async function ()
    {
        ;[h,e,f] = funcolAt(['x = #ff8000;'],4)
        f.showColorpicker()
        compare(f.colorpicker.hex(),'#ff8000')
        ;[h,e,f] = funcolAt(['x = hello;'],6)
        f.showColorpicker()
        compare(f.colorReplace,null)
        ;[h,e,f] = funcolAt(['c = #abc;'],6)
        f.showColorpicker()
        f.colorpicker.submit(f.colorpicker.hex())
        compare(kseg.str(e.state.s.lines[0]),'c = #abc;')
        compare(f.colorReplace,null)
        ;[h,e,f] = funcolAt(['x = #ff8000;'],6)
        f.showColorpicker(['#123456'])
        compare(f.colorReplace,null)
        f.colorpicker.submit('#abcdef')
        compare(kseg.str(e.state.s.lines[0]),'x = #ff8000;')
        delete global.ked_session
    })
    await section("size", async function ()
    {
        ;[h,e,f] = funcolAt([''],0)
        f.showColorpicker()
        compare(f.colorpicker.visible(),true)
        compare(f.cells.cols,16)
        f.layout(64,1,16,23)
        compare(f.colorpicker.cells.cols,16)
        f.layout(0,0,16,29)
        compare(f.colorpicker.cells.rows,9)
        f.colorpicker.setHex('#ff0000')
        f.colorpicker.addCurrentColor()
        f.layout(0,0,16,29)
        compare(f.colorpicker.cells.rows,11)
        delete global.ked_session
    })
    await section("active", async function ()
    {
        ;[h,e,f] = funcolAt([''],0)
        compare(f.active,false)
        ;[sent,orig] = capture()
        f.setActive(true)
        f.setActive(true)
        f.showUniko()
        compare(f.visible(),true)
        f.onFuncolToggle()
        post.emit = orig
        compare(f.active,false)
        compare(ked_session.get('funcol▸active'),false)
        compare(sent.filter(function (s)
        {
            return s[0] === 'view.active'
        }),[['view.active','funcol',true],['view.active','funcol',false]])
        delete global.ked_session
    })
}
toExport["funcol"]._section_ = true
toExport["funtree"] = async function ()
{
    await section("base chain", async function ()
    {
        ;[f,e,baseFile,childFile] = await tree('base',`■Base□Root
    alpha: -> 1
    beta: => 2
■Root
    gamma: -> 3`,"■Child□Base\n")
        compare(f.showBases,true)
        compare(f.items.map(function (i)
        {
            return i.name
        }),[' ■ Child',' □',' ■ Base','   -> alpha','   => beta',' ■ Root','   -> gamma'])
        compare(f.items[1].divider,true)
        compare(f.items[2].inherited,true)
        compare(f.items[2].file,baseFile)
        compare(f.items[2].line,1)
        compare(f.items[3].inherited,true)
        compare(f.items[3].file,baseFile)
        compare(f.items[3].line,2)
        compare(f.items[3].class,'Base')
        f.selectItemForLineIndex(3)
        compare(f.currentIndex(),0)
        compare(f.lineIndexOfNextFunc(),undefined)
        f.emitAction('space',f.items[1])
        compare(f.showBases,false)
        compare(f.items.map(function (i)
        {
            return i.name
        }),[' ■ Child',' □ 2'])
        f.emitAction('return',f.items[1])
        compare(f.showBases,true)
        compare(f.items.map(function (i)
        {
            return i.name
        }),[' ■ Child',' □',' ■ Base','   -> alpha','   => beta',' ■ Root','   -> gamma'])
        ;[sent,orig] = capture()
        f.emitAction('right',f.items[1])
        f.emitAction('drag',f.items[1])
        post.emit = orig
        compare(sent.length,0)
        supr = {clss:true,name:' ■ Child',line:1}
        compare(f.itemsForBaseClass(supr).length,0)
    })
    await section("jump", async function ()
    {
        ;[f,e,baseFile,childFile] = await tree('jump',`■Base
    alpha: -> 1`,"■Child□Base\n")
        ;[sent,orig] = capture()
        f.emitAction('return',f.items[0])
        f.emitAction('return',f.items[3])
        post.emit = orig
        compare(sent[0],['goto.line',0,'ind','topDelta'])
        compare(sent[1],['focus','editor'])
        compare(sent[2],['file.open',baseFile,1,'ind','topDelta'])
        compare(sent[3],['focus','editor'])
    })
    await section("cpp", async function ()
    {
        f = await cppTree('cpp',`static JsonNode* route_info (const fs::path& path)
{
    struct stat st;
    if (::stat(path.c_str(), &st) != 0)
    {
        return node_null();
    }
}`)
        compare(f.items.length,1)
        compare(f.items[0].name,' -> @route_info')
    })
}
toExport["funtree"]._section_ = true
harness.endSession()
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29sbW5zLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2NvbG1ucy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFJLFNBQUE7O09BQ00sVUFBQTtJQUFXO0lBQUs7SUFBSztJQUFNO0lBQU07O09BQ3RCLGNBQVg7O09BQ1csYUFBZDs7T0FDYyxjQUFkO09BQXNCLFVBQXRCOztPQUNjLGNBQWQ7O09BQ2MsYUFBVDtPQUFnQixjQUFoQjtPQUF3QixhQUF4QjtPQUErQixjQUEvQjs7QUFFWixZQUFRLFFBQVE7QUFFaEIsV0FBVyxRQUFROztBQUVuQiwyQkFBWTs7OztJQUNSO0lBQ0EsUUFBUSxTQUFRLEtBQUssSUFBSSxLQUFLO0lBQzlCLFFBQVEsT0FBTyxFQUFFLE9BQU87SUFDeEIsUUFBUSxPQUFPLEVBQUUsT0FBTztJQUN4QixFQUFFLE9BQU8sRUFBRSxFQUFFLElBQUk7SUFDakIsRUFBRSxRQUFRO1dBRVY7OztBQUVKLHFCQUFZLE9BQU07Ozs7SUFDZDtJQUNBLFFBQVEsU0FBUSxLQUFLLElBQUksS0FBSztJQUM5QixRQUFRLE9BQU8sRUFBRSxPQUFPO0lBQ3hCLEVBQUUsTUFBTSxVQUFVO0lBQ2xCLEVBQUUsTUFBTSxjQUFjLElBQUk7SUFDMUIsUUFBUSxPQUFPLEVBQUUsT0FBTztZQUN2QixFQUFFLEVBQUU7OztBQUVUOzs7O0lBQ0k7SUFDQSxPQUFPLEtBQUs7SUFDWixLQUFLLGlCQUFRLE9BQU07O2VBQVksS0FBSyxNQUFNLE9BQU8sT0FBTzs7WUFDdkQsS0FBSzs7O0FBRVYsdUJBQVEsTUFBSyxNQUFLOzs7O0lBQ2Q7SUFDQSxPQUFPLHVCQUF1QjtJQUM5QixXQUFXLE1BQU0sS0FBSyxLQUFLO0lBQzNCLFlBQVksTUFBTSxLQUFLLEtBQUs7SUFDNUIsR0FBRyxPQUFPLE1BQUssVUFBVSxLQUFLLE1BQU07SUFDcEMsR0FBRyxVQUFVLE1BQUssVUFBVTtJQUM1QixHQUFHLGNBQWMsU0FBUztJQUMxQixHQUFHLGNBQWMsVUFBVTtJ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
//# sourceURL=../../../kode/ked/test/colmns.kode
