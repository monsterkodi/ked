var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var baseFile, capture, child, childFile, childLineMarked, cppTree, d, dirA, dircolAt, dirPath, e, f, fileA, fileB, filePath, funcolAt, h, item, itemA, itemB, items, ked_sess, newDircol, orig, origStatus, origWatch, root, rootA, rootB, rootDecorated, rootDir, rootLineMarked, sent, status, statusA, statusB, supr, tree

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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29sbW5zLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2NvbG1ucy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFJLFNBQUE7O09BQ00sVUFBQTtJQUFXO0lBQUs7SUFBSztJQUFNO0lBQU07O09BQ3RCLGNBQVg7O09BQ1csYUFBZDs7T0FDYyxjQUFkO09BQXNCLFVBQXRCOztPQUNjLGNBQWQ7O09BQ2MsYUFBVDtPQUFnQixjQUFoQjtPQUF3QixhQUF4QjtPQUErQixjQUEvQjs7QUFFWixXQUFXLFFBQVE7O0FBRW5CLDJCQUFZOzs7O0lBQ1I7SUFDQSxRQUFRLFNBQVEsS0FBSyxJQUFJLEtBQUs7SUFDOUIsUUFBUSxPQUFPLEVBQUUsT0FBTztJQUN4QixRQUFRLE9BQU8sRUFBRSxPQUFPO0lBQ3hCLEVBQUUsT0FBTyxFQUFFLEVBQUUsSUFBSTtJQUNqQixFQUFFLFFBQVE7V0FFVjs7O0FBRUoscUJBQVksT0FBTTs7OztJQUNkO0lBQ0EsUUFBUSxTQUFRLEtBQUssSUFBSSxLQUFLO0lBQzlCLFFBQVEsT0FBTyxFQUFFLE9BQU87SUFDeEIsRUFBRSxNQUFNLFVBQVU7SUFDbEIsRUFBRSxNQUFNLGNBQWMsSUFBSTtJQUMxQixRQUFRLE9BQU8sRUFBRSxPQUFPO1lBQ3ZCLEVBQUUsRUFBRTs7O0FBRVQ7Ozs7SUFDSTtJQUNBLE9BQU8sS0FBSztJQUNaLEtBQUssaUJBQVEsT0FBTTs7ZUFBWSxLQUFLLE1BQU0sT0FBTyxPQUFPOztZQUN2RCxLQUFLOzs7QUFFVix1QkFBUSxNQUFLLE1BQUs7Ozs7SUFDZDtJQUNBLE9BQU8sdUJBQXVCO0lBQzlCLFdBQVcsTUFBTSxLQUFLLEtBQUs7SUFDM0IsWUFBWSxNQUFNLEtBQUssS0FBSztJQUM1QixHQUFHLE9BQU8sTUFBSyxVQUFVLEtBQUssTUFBTTtJQUNwQyxHQUFHLFVBQVUsTUFBSyxVQUFVO0lBQzVCLEdBQUcsY0FBYyxTQUFTO0lBQzFCLEdBQUcsY0FBYyxVQUFVO0lBQzNCLFVBQVU7VUFDUixJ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
//# sourceURL=../../../kode/ked/test/colmns.kode
