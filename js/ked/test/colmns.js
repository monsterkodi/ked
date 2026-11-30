var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var baseFile, capture, child, childFile, childLineMarked, cppTree, d, dirA, dircolAt, dirPath, e, f, fileA, fileB, filePath, funcolAt, h, item, itemA, itemB, items, ked, ked_sess, newDircol, orig, origStatus, origWatch, root, rootA, rootB, rootDecorated, rootDir, rootLineMarked, sent, status, statusA, statusB, supr, tree

import fs from "fs"

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let sleep = kxk.sleep
let watcher = kxk.watcher
let util = kxk.util
let post = kxk.post
let slash = kxk.slash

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
    root = util.testDir(`ked-funtree-${name}`)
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
    root = util.testDir(`ked-funtree-${name}`)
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
toExport["colmns"] = async function ()
{
    await section("dircol", async function ()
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
            rootA = util.testDir('ked-dirtree-a')
            rootB = util.testDir('ked-dirtree-b')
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
            root = util.testDir('ked-dirtree-cache')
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
        await section("active", async function ()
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
        })
    })
    await section("funcol", async function ()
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
    })
    await section("funtree", async function ()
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
    })
}
toExport["colmns"]._section_ = true
harness.endSession()
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29sbW5zLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2NvbG1ucy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFJLFNBQUE7O09BQ00sVUFBQTtJQUFXO0lBQUs7SUFBTTtJQUFRO0lBQUs7SUFBSzs7T0FDN0IsYUFBZDs7T0FDYyxjQUFkO09BQXNCLFVBQXRCOztPQUNjLGNBQWQ7O09BQ2MsYUFBVDtPQUFnQixjQUFoQjtPQUF3QixhQUF4QjtPQUErQixjQUEvQjs7QUFFWixZQUFRLFFBQVE7QUFFaEIsV0FBVyxRQUFROztBQUVuQiwyQkFBWTs7OztJQUNSO0lBQ0EsUUFBUSxTQUFRLEtBQUssSUFBSSxLQUFLO0lBQzlCLFFBQVEsT0FBTyxFQUFFLE9BQU87SUFDeEIsUUFBUSxPQUFPLEVBQUUsT0FBTztJQUN4QixFQUFFLE9BQU8sRUFBRSxFQUFFLElBQUk7SUFDakIsRUFBRSxRQUFRO1dBRVY7OztBQUVKLHFCQUFZLE9BQU07Ozs7SUFDZDtJQUNBLFFBQVEsU0FBUSxLQUFLLElBQUksS0FBSztJQUM5QixRQUFRLE9BQU8sRUFBRSxPQUFPO0lBQ3hCLEVBQUUsTUFBTSxVQUFVO0lBQ2xCLEVBQUUsTUFBTSxjQUFjLElBQUk7SUFDMUIsUUFBUSxPQUFPLEVBQUUsT0FBTztZQUN2QixFQUFFLEVBQUU7OztBQUVUOzs7O0lBQ0k7SUFDQSxPQUFPLEtBQUs7SUFDWixLQUFLLGlCQUFRLE9BQU07O2VBQVksS0FBSyxNQUFNLE9BQU8sT0FBTzs7WUFDdkQsS0FBSzs7O0FBRVYsdUJBQVEsTUFBSyxNQUFLOzs7O0lBQ2Q7SUFDQSxPQUFPLEtBQUssdUJBQXVCO0lBQ25DLFdBQVcsTUFBTSxLQUFLLEtBQUs7SUFDM0IsWUFBWSxNQUFNLEtBQUssS0FBSztJQUM1QixHQUFHLE9BQU8sTUFBSyxVQUFVLEtBQUssTUFBTTtJQUNwQyxHQUFHLFVBQVUsTUFBSyxVQUFVO0lBQzVCLEdBQUcsY0FBYyxTQUFTO0lBQzFCLEdBQUcsY0FBYyxVQUFVO0lBQzNCLFVBQVU7VUFDUixJQUFJLE1BQU07VUFDVixJQUFJLE1BQU07SUFDWixRQUFRLFNBQVEsS0FBSyxJQUFJLEtBQUs7SUFDOUIsUUFBUSxPQUFPLEVBQUUsT0FBTztJQUN4QixFQUFFLGNBQWM7SUFDaEIsUUFBUSxRQUFRLEVBQUU7SUFDbEIsRUFBRSxjQUFjLFVBQVUsSUFBSSxNQUFNO0lBQ3BDLEdBQUcsT0FBTyxNQUFLLFVBQVUsS0FBSyxNQUFNO1lBQ25DLEVBQUUsRUFBRSxTQUFTOzs7QUFFbEIsMEJBQVcsTUFBSzs7OztJQUNaO0lBQ0EsT0FBTyxLQUFLLHVCQUF1QjtJQUNuQyxPQUFPLE1BQU0sS0FBSyxLQUFLO0lBQ3ZCLEdBQUcsT0FBTyxNQUFLLFVBQVUsS0FBSyxNQUFNO0lBQ3BDLEdBQUcsVUFBVSxNQUFLLFVBQVU7SUFDNUIsR0FBRyxjQUFjLEtBQUs7SUFDdEIsVUFBVTtVQUNSLElBQUksTUFBTTtJQUNaLFFBQVEsU0FBUSxLQUFLLElBQUksS0FBSztJQUM5QixRQUFRLE9BQU8sRUFBRSxPQUFPO0lBQ3hCLEVBQUUsY0FBYztJQUNoQixRQUFRLFFBQVEsRUFBRTtJQUNsQixFQUFFLGNBQWMsS0FBSyxJQUFJLE1BQU07SUFDL0IsR0FBRyxPQUFPLE1BQUssVUFBVSxLQUFLLE1BQU07V0FDcEM7Ozs7Ozs7O1lBUUksVUFBTSxTQUFTO1lBRUQsUUFBZCxFQUFFLE9BQU8sS0FBTyxNQUFNLE1BQU0sTUFBTSxLQUFLLFFBQVEsTUFBTTtZQUNuQyxRQUFsQixFQUFFLE9BQU8sTUFBTSxHQUFLO1lBRXBCLFVBQU0sU0FBUztZQUVELFFBQWQsRUFBRSxPQUFPLEtBQU8sTUFBTSxNQUFNLE1BQU0sS0FBSyxRQUFRLE1BQU07WUFDbkMsUUFBbEIsRUFBRSxPQUFPLE1BQU0sR0FBSztZQUVwQixVQUFNLFNBQVM7WUFFRCxRQUFkLEVBQUUsT0FBTyxLQUFPO1lBQ0UsUUFBbEIsRUFBRSxPQUFPLE1BQU0sR0FBSzttQkFFYixPQUFPOzs7O1lBSWQ7WUFDQSxRQUFRLFNBQVEsS0FBSyxJQUFJLEtBQUs7WUFDOUIsUUFBUSxRQUFRLEVBQUUsT0FBTztZQUV6QixRQUFRLEtBQUssUUFBUTtZQUNyQixRQUFRLEtBQUssUUFBUTtZQUNyQixRQUFRLE1BQU0sS0FBSyxNQUFNO1lBQ3pCLFFBQVEsTUFBTSxLQUFLLE1BQU07WUFDekIsUUFBUSxLQUFLLE1BQU8sS0FBSyxNQUFNLElBQUksT0FBTyxNQUFNO1lBQ2hELFNBQVEsS0FBSyxPQUFPLEtBQUssTUFBTSxNQUFNO1lBQ3JDLFNBQVEsS0FBSyxPQUFPLEtBQUssTUFBTSxNQUFNO1lBQ3JDLFNBQVMsS0FBSyxNQUFNO2dDQUVLOzs7Z0JBQVI7Z0JBQWpCLEVBQUUsTUFBTTs7WUFDUixFQUFFLElBQUk7WUFFTixXQUFVLE9BQU8sTUFBTSxTQUFTLE9BQU8sU0FBUyxXQUFXLE1BQU0sS0FBSyxNQUFNO1lBQzVFLFFBQVEsTUFBTSxTQUFTO1lBQ3ZCLEVBQUUsWUFBWTtZQUVDLFFBQWYsS0FBSyxTQUFZO1lBQ0YsUUFBZixNQUFNLFNBQVc7WUFFakIsV0FBVSxPQUFPLE1BQU0sU0FBUyxPQUFPLFNBQVMsV0FBVyxRQUFRO1lBQ25FLFFBQVEsTUFBTSxTQUFTO1lBQ3ZCLEVBQUUsWUFBWTtZQUVDLFFBQWYsS0FBSyxTQUFZO1lBQ0YsUUFBZixNQUFNLFNBQVc7WUFDRixRQUFmLE1BQU0sU0FBVztZQUNVLFFBQTNCLEtBQUssTUFBTSxTQUFTLE1BQVM7WUFDRixRQUEzQixNQUFNLE1BQU0sU0FBUyxNQUFRO1lBQ0YsUUFBM0IsTUFBTSxNQUFNLFNBQVMsTUFBUTtZQUU3QixNQUFNLFFBQVE7WUFDZCxFQUFFLFlBQVk7WUFFQyxRQUFmLE1BQU0sU0FBVztZQUNGLFFBQWYsTUFBTSxNQUFXO1lBQ1UsUUFBM0IsTUFBTSxNQUFNLFNBQVMsTUFBUTttQkFFdEIsT0FBTzs7OztZQUlkO1lBQ0EsUUFBUSxTQUFRLEtBQUssSUFBSSxLQUFLO1lBQzlCLFFBQVEsUUFBUSxFQUFFLE9BQU87WUFFekIsT0FBVyxLQUFLLFFBQVE7WUFDeEIsVUFBVyxNQUFNLEtBQUssS0FBSztZQUMzQixXQUFXLE1BQU0sS0FBSyxRQUFRO1lBQzlCLFdBQVcsS0FBSyxNQUFPLEtBQUs7WUFDNUIsU0FBVyxLQUFLLE9BQU8sS0FBSztZQUM1QixVQUFXLE9BQU8sS0FBSyxTQUFTLFVBQVUsU0FBUyxXQUFXLE1BQU0sU0FBUztZQUM3RSxPQUFPLE1BQU0sWUFBWTtZQUN6QixJQUFJLFlBQVksUUFBUTtZQUV4QixFQUFFLDJCQUFZLEtBQUk7O29CQUNYLFFBQU87OzRCQUFVOzt3QkFDbkI7O1lBRUwsWUFBYSxRQUFRO1lBQ3JCLGFBQWEsSUFBSTtZQUNqQixRQUFROztZQUNSLElBQUk7O2tCQUVGLEVBQUUsUUFBUTtZQUNaLGdCQUFnQixRQUFRLFlBQWEsUUFBUSxNQUFNLFNBQVM7WUFDNUQsaUJBQWlCLEVBQUUsTUFBTSxFQUFFLE1BQU0sZUFBTTs7dUJBQVMsS0FBSyxJQUFJLE1BQU0sU0FBUzs7a0JBRXRFLEVBQUUsUUFBUTtZQUNaLGtCQUFrQixFQUFFLE1BQU0sRUFBRSxNQUFNLGVBQU07O3VCQUFTLEtBQUssSUFBSSxNQUFNLFNBQVM7O1lBRXpFLFFBQVEsUUFBUTtZQUNoQixJQUFJLFNBQVM7bUJBQ04sSUFBSSxZQUFZO21CQUNoQixPQUFPO1lBRUMsUUFBZixjQUFpQjtZQUNGLFFBQWYsZUFBaUI7WUFDRixRQUFmLE1BQU0sU0FBVztZQUNVLFFBQTNCLE1BQU0sTUFBTSxTQUFTLE1BQVE7WUFDYixRQUFoQixnQkFBa0I7Ozs7WUFJbEI7Ozs7Z0JBQ0k7Z0JBQ0EsUUFBUSxTQUFRLEtBQUssSUFBSSxLQUFLO2dCQUM5QixRQUFRLE9BQU8sRUFBRSxPQUFPOzJCQUNwQixPQUFPLEVBQUUsT0FBTzs7Y0FFdkIsS0FBSyxRQUFRO1lBRWQsSUFBSTtZQUNLLFFBQVQsRUFBRSxPQUFTO1lBQ1gsRUFBRTtZQUNTLFFBQVgsRUFBRSxTQUFXO1lBRWIsRUFBRTtZQUNVLFFBQVosRUFBRSxVQUFZO1lBQ0wsUUFBVCxFQUFFLE9BQVM7WUFFWCxJQUFJO1lBQ0osRUFBRTtZQUNGLEVBQUU7WUFDVSxRQUFaLEVBQUUsVUFBWTtZQUNMLFFBQVQsRUFBRSxPQUFTO1lBQ3NCLFFBQWpDLFlBQVksSUFBSSxpQkFBbUI7WUFFbkMsRUFBRTtZQUNGLEVBQUU7WUFDVSxRQUFaLEVBQUUsVUFBWTtZQUVkLEtBQUssT0FBTzttQkFDTCxPQUFPOzs7Ozs7O2NBTWIsRUFBRSxFQUFFLEtBQUssVUFBVSxnQkFBZ0I7WUFFcEMsRUFBRTtZQUVrQixRQUFwQixFQUFFLFlBQVksTUFBUTtjQUVyQixFQUFFLEVBQUUsS0FBSyxVQUFVLGNBQWM7WUFFbEMsRUFBRTtZQUVhLFFBQWYsRUFBRSxhQUFlO2NBRWhCLEVBQUUsRUFBRSxLQUFLLFVBQVUsYUFBYTtZQUVqQyxFQUFFO1lBQ0YsRUFBRSxZQUFZLE9BQU8sRUFBRSxZQUFZO1lBRU4sUUFBN0IsS0FBSyxJQUFJLEVBQUUsTUFBTSxFQUFFLE1BQU0sSUFBTTtZQUNoQixRQUFmLEVBQUUsYUFBZTtjQUVoQixFQUFFLEVBQUUsS0FBSyxVQUFVLGdCQUFnQjtZQUVwQyxFQUFFLGlCQUFpQjtZQUVKLFFBQWYsRUFBRSxhQUFlO1lBRWpCLEVBQUUsWUFBWSxPQUFPO1lBRVEsUUFBN0IsS0FBSyxJQUFJLEVBQUUsTUFBTSxFQUFFLE1BQU0sSUFBTTttQkFFeEIsT0FBTzs7OztjQUliLEVBQUUsRUFBRSxLQUFLLFVBQVUsSUFBSTtZQUV4QixFQUFFO1lBRXNCLFFBQXhCLEVBQUUsWUFBWSxVQUFZO1lBQ2IsUUFBYixFQUFFLE1BQU0sS0FBTztZQUVmLEVBQUUsT0FBTyxHQUFHLEVBQUUsR0FBRztZQUVRLFFBQXpCLEVBQUUsWUFBWSxNQUFNLEtBQU87WUFFM0IsRUFBRSxPQUFPLEVBQUUsRUFBRSxHQUFHO1lBRVMsUUFBekIsRUFBRSxZQUFZLE1BQU0sS0FBTztZQUUzQixFQUFFLFlBQVksT0FBTztZQUNyQixFQUFFLFlBQVk7WUFDZCxFQUFFLE9BQU8sRUFBRSxFQUFFLEdBQUc7WUFFUyxRQUF6QixFQUFFLFlBQVksTUFBTSxLQUFPO21CQUVwQixPQUFPOzs7O2NBSWIsRUFBRSxFQUFFLEtBQUssVUFBVSxJQUFJO1lBRWYsUUFBVCxFQUFFLE9BQVM7Y0FFVixLQUFLLFFBQVE7WUFFZCxFQUFFLFVBQVU7WUFDWixFQUFFLFVBQVU7WUFDWixFQUFFO1lBQ1UsUUFBWixFQUFFLFVBQVk7WUFDZCxFQUFFO1lBRUYsS0FBSyxPQUFPO1lBRUgsUUFBVCxFQUFFLE9BQVM7WUFDc0IsUUFBakMsWUFBWSxJQUFJLGlCQUFtQjtZQUNPLFFBQTFDLEtBQUssaUJBQVE7O3VCQUFNLEVBQUUsT0FBTTtpQkFBbUIsY0FBYyxTQUFTLE9BQU8sY0FBYyxTQUFTO21CQUU1RixPQUFPOzs7Ozs7O2NBTWIsRUFBRSxFQUFFLFNBQVMsbUJBQWUsS0FBSyxPQUFPOzs7O2lCQU1qQztZQUVJLFFBQVosRUFBRSxVQUFZO1lBQ2EsUUFBM0IsRUFBRSxNQUFNLGNBQUs7O3VCQUFNLEVBQUU7Z0JBQVMsV0FBVyxLQUFLLFVBQVUsY0FBYyxhQUFhLFVBQVU7WUFFMUUsUUFBbkIsRUFBRSxNQUFNLEdBQUcsUUFBVTtZQUVBLFFBQXJCLEVBQUUsTUFBTSxHQUFHLFVBQVk7WUFDUCxRQUFoQixFQUFFLE1BQU0sR0FBRyxLQUFPO1lBQ0YsUUFBaEIsRUFBRSxNQUFNLEdBQUcsS0FBTztZQUVHLFFBQXJCLEVBQUUsTUFBTSxHQUFHLFVBQVk7WUFDUCxRQUFoQixFQUFFLE1BQU0sR0FBRyxLQUFPO1lBQ0YsUUFBaEIsRUFBRSxNQUFNLEdBQUcsS0FBTztZQUNELFFBQWpCLEVBQUUsTUFBTSxHQUFHLE1BQVE7WUFFbkIsRUFBRSx1QkFBdUI7WUFFUixRQUFqQixFQUFFLGVBQWlCO1lBQ0ssUUFBeEIsRUFBRSxzQkFBd0I7WUFFMUIsRUFBRSxXQUFXLFFBQVEsRUFBRSxNQUFNO1lBRWpCLFFBQVosRUFBRSxVQUFZO1lBQ2EsUUFBM0IsRUFBRSxNQUFNLGNBQUs7O3VCQUFNLEVBQUU7Z0JBQVMsV0FBVztZQUV6QyxFQUFFLFdBQVcsU0FBUyxFQUFFLE1BQU07WUFFbEIsUUFBWixFQUFFLFVBQVk7WUFDYSxRQUEzQixFQUFFLE1BQU0sY0FBSzs7dUJBQU0sRUFBRTtnQkFBUyxXQUFXLEtBQUssVUFBVSxjQUFjLGFBQWEsVUFBVTtjQUU1RixLQUFLLFFBQVE7WUFFZCxFQUFFLFdBQVcsUUFBUSxFQUFFLE1BQU07WUFDN0IsRUFBRSxXQUFXLE9BQU8sRUFBRSxNQUFNO1lBRTVCLEtBQUssT0FBTztZQUVBLFFBQVosS0FBSyxPQUFTO1lBRWQsUUFBTyxLQUFLLEtBQUssS0FBSyxXQUFXLEtBQUs7WUFDTCxRQUFqQyxFQUFFLGtCQUFrQixNQUFNLE9BQVM7Ozs7Y0FJbEMsRUFBRSxFQUFFLFNBQVMsbUJBQWUsS0FBSyxPQUFPO2lCQUdqQztjQUVQLEtBQUssUUFBUTtZQUVkLEVBQUUsV0FBVyxTQUFTLEVBQUUsTUFBTTtZQUM5QixFQUFFLFdBQVcsU0FBUyxFQUFFLE1BQU07WUFFOUIsS0FBSyxPQUFPO1lBRUosUUFBUixLQUFLLElBQU0sWUFBWSxFQUFFLE1BQU07WUFDdkIsUUFBUixLQUFLLElBQU0sUUFBUTtZQUNYLFFBQVIsS0FBSyxJQUFNLFlBQVksU0FBUyxFQUFFLE1BQU07WUFDaEMsUUFBUixLQUFLLElBQU0sUUFBUTs7OztZQUluQixVQUFNLFFBQVEsTUFBTTs7Ozs7Ozs7WUFXTCxRQUFmLEVBQUUsTUFBTSxPQUFTO1lBQ0QsUUFBaEIsRUFBRSxNQUFNLEdBQUcsS0FBTzs7Ozs7QUFFMUIsUUFBUSJ9
//# sourceURL=../../../kode/ked/test/colmns.kode
