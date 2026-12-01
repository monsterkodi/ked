var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var baseFile, capture, child, childFile, childLineMarked, dirA, dircol, dirPath, dirtree, editor, fileA, fileB, filePath, funcol, funtree, indexed, item, itemA, itemB, items, ked, lined, orig, origItems, origStatus, origWatch, root, rootA, rootB, rootDecorated, rootDir, rootLineMarked, sent, status, statusA, statusB, supr

import fs from "fs"

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let watcher = kxk.watcher
let util = kxk.util
let post = kxk.post
let slash = kxk.slash

import harness from "../util/harness.js"
import git from "../util/git.js"

import indexer from "../index/indexer.js"

ked = await harness.ked()
editor = ked.editor
dircol = ked.dircol
dirtree = ked.dircol.dirtree
funcol = ked.funcol
funtree = ked.funcol.funtree

lined = function (lines, col)
{
    editor.state.loadLines(lines)
    return editor.state.setMainCursor(col,0)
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

indexed = async function (files)
{
    var file, idx, name, paths, root, text

    root = util.testDir("ked-funtree")
    fs.rmSync(root,{recursive:true,force:true})
    fs.mkdirSync(root,{recursive:true})
    idx = new indexer
    paths = []
    for (name in files)
    {
        text = files[name]
        file = slash.path(root,name)
        fs.writeFileSync(file,text)
        await idx.index(file)
        paths.push(file)
    }
    file = paths[paths.length - 1]
    editor.currentFile = file
    funtree.onFileIndexed(file,idx.files[file])
    fs.rmSync(root,{recursive:true,force:true})
    return paths
}
toExport["colmns"] = async function ()
{
    await section("dircol", async function ()
    {
        await section("roots", async function ()
        {
            dircol.layout(0,0,100,30)
            dircol.setRoot('kode')
            compare(dircol.crumbs.path,slash.tilde(slash.path(process.cwd(),'kode')))
            compare(dircol.crumbs.split[0],'~')
            dircol.setRoot('./kode')
            compare(dircol.crumbs.path,slash.tilde(slash.path(process.cwd(),'kode')))
            compare(dircol.crumbs.split[0],'~')
            dircol.setRoot('~/s/ked')
            compare(dircol.crumbs.path,'~/s/ked')
            compare(dircol.crumbs.split[0],'~')
        })
        await section("git status", async function ()
        {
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
                dirtree.tilde(item)
            }
            dirtree.set(items)
            statusA = {gitDir:rootA,changed:[fileA],added:[],deleted:[],dirs:[dirA.path],files:{}}
            statusA.files[fileA] = 'changed'
            dirtree.onGitStatus(statusA)
            compare(dirA.modified,true)
            compare(itemA.modified,true)
            statusB = {gitDir:rootB,changed:[fileB],added:[],deleted:[],dirs:[],files:{}}
            statusB.files[fileB] = 'changed'
            dirtree.onGitStatus(statusB)
            compare(dirA.modified,true)
            compare(itemA.modified,true)
            compare(itemB.modified,true)
            compare(dirA.tilde.endsWith(' ✔'),true)
            compare(itemA.tilde.endsWith(' ✔'),true)
            compare(itemB.tilde.endsWith(' ✔'),true)
            itemA.added = true
            dirtree.onGitStatus(statusA)
            compare(itemA.modified,true)
            compare(itemA.added,undefined)
            compare(itemA.tilde.endsWith(' ✔'),true)
        })
        await section("git status cache", async function ()
        {
            root = util.testDir('ked-dirtree-cache')
            dirPath = slash.path(root,'sub')
            filePath = slash.path(dirPath,'dirty.kode')
            rootDir = {type:'dir',path:dirPath}
            child = {type:'file',path:filePath}
            status = {gitDir:root,changed:[filePath],added:[],deleted:[],dirs:[dirPath],files:{}}
            status.files[filePath] = 'changed'
            git.statusCache[root] = status
            origItems = dirtree.dirItems
            origWatch = watcher.watch
            origStatus = git.status
            dirtree.dirItems = async function (dir, info)
            {
                if (dir === root)
                {
                    return [rootDir]
                }
                return [child]
            }
            watcher.watch = function ()
            {}
            git.status = function ()
            {}
            await dirtree.setRoot(root)
            rootDecorated = rootDir.modified && rootDir.tilde.endsWith(' ✔')
            rootLineMarked = dirtree.state.s.lines.some(function (line)
            {
                return kseg.str(line).includes('sub ✔')
            })
            await dirtree.openDir(rootDir)
            childLineMarked = dirtree.state.s.lines.some(function (line)
            {
                return kseg.str(line).includes('dirty ✔')
            })
            dirtree.dirItems = origItems
            watcher.watch = origWatch
            git.status = origStatus
            delete git.statusCache[root]
            compare(rootDecorated,true)
            compare(rootLineMarked,true)
            compare(child.modified,true)
            compare(child.tilde.endsWith(' ✔'),true)
            compare(childLineMarked,true)
        })
        await section("active", async function ()
        {
            ;[sent,orig] = capture()
            compare(dircol.active,false)
            dircol.showIfActive()
            compare(dircol.hidden(),true)
            dircol.onShow()
            compare(dircol.visible(),true)
            compare(dircol.active,true)
            dircol.onToggle()
            compare(dircol.hidden(),true)
            compare(dircol.active,false)
            compare(global.ked.session.get('dircol▸active'),false)
            dircol.onToggle()
            compare(dircol.visible(),true)
            compare(dircol.active,true)
            compare(global.ked.session.get('dircol▸active'),true)
            dircol.hide()
            dircol.showIfActive()
            compare(dircol.visible(),true)
            dircol.onToggle()
            compare(dircol.hidden(),true)
            post.emit = orig
        })
    })
    await section("funcol", async function ()
    {
        await section("seeding", async function ()
        {
            lined(['x = #ff8000;'],4)
            funcol.showColorpicker()
            compare(funcol.colorpicker.hex(),'#ff8000')
            lined(['x = hello;'],6)
            funcol.showColorpicker()
            compare(funcol.colorpicker.colorReplace,null)
            lined(['c = #abc;'],6)
            funcol.showColorpicker()
            funcol.colorpicker.submit(funcol.colorpicker.hex())
            compare(kseg.str(editor.state.s.lines[0]),'c = #abc;')
            lined(['x = #ff8000;'],6)
            funcol.showColorpicker(['#123456'])
            compare(funcol.colorpicker.colorReplace,null)
            funcol.colorpicker.submit('#abcdef')
            compare(kseg.str(editor.state.s.lines[0]),'x = #ff8000;')
        })
        await section("size", async function ()
        {
            lined([''],0)
            funcol.showColorpicker()
            compare(funcol.colorpicker.visible(),true)
            compare(funcol.cells.cols,16)
            funcol.layout(64,1,16,23)
            compare(funcol.colorpicker.cells.cols,16)
            funcol.layout(0,0,16,29)
            compare(funcol.colorpicker.cells.rows,9)
            funcol.colorpicker.setHex('#ff0000')
            funcol.colorpicker.addCurrentColor()
            funcol.layout(0,0,16,29)
            compare(funcol.colorpicker.cells.rows,11)
        })
        await section("active", async function ()
        {
            ;[sent,orig] = capture()
            compare(funcol.active,true)
            funcol.onFuncolToggle()
            compare(funcol.active,false)
            funcol.setActive(true)
            funcol.setActive(true)
            funcol.showUniko()
            compare(funcol.visible(),true)
            funcol.onFuncolToggle()
            post.emit = orig
            compare(funcol.active,false)
            compare(funcol.hidden(),true)
            compare(global.ked.session.get('funcol▸active'),false)
            compare(sent.filter(function (s)
            {
                return s[0] === 'view.active'
            }),[['view.active','funcol',false],['view.active','funcol',true],['view.active','funcol',false]])
        })
    })
    await section("funtree", async function ()
    {
        await section("base chain", async function ()
        {
            ;[baseFile,childFile] = await indexed({'base.kode':`■Base□Root
    alpha: -> 1
    beta: => 2
■Root
    gamma: -> 3`,'child.kode':"■Child□Base\n"})
            compare(funtree.showBases,true)
            compare(funtree.items.map(function (i)
            {
                return i.name
            }),[' ■ Child',' □',' ■ Base','   -> alpha','   => beta',' ■ Root','   -> gamma'])
            compare(funtree.items[1].divider,true)
            compare(funtree.items[2].inherited,true)
            compare(funtree.items[2].file,baseFile)
            compare(funtree.items[2].line,1)
            compare(funtree.items[3].inherited,true)
            compare(funtree.items[3].file,baseFile)
            compare(funtree.items[3].line,2)
            compare(funtree.items[3].class,'Base')
            funtree.selectItemForLineIndex(3)
            compare(funtree.currentIndex(),0)
            compare(funtree.lineIndexOfNextFunc(),undefined)
            funtree.emitAction('space',funtree.items[1])
            compare(funtree.showBases,false)
            compare(funtree.items.map(function (i)
            {
                return i.name
            }),[' ■ Child',' □ 2'])
            funtree.emitAction('return',funtree.items[1])
            compare(funtree.showBases,true)
            compare(funtree.items.map(function (i)
            {
                return i.name
            }),[' ■ Child',' □',' ■ Base','   -> alpha','   => beta',' ■ Root','   -> gamma'])
            ;[sent,orig] = capture()
            funtree.emitAction('right',funtree.items[1])
            funtree.emitAction('drag',funtree.items[1])
            post.emit = orig
            compare(sent.length,0)
            supr = {clss:true,name:' ■ Child',line:1}
            compare(funtree.itemsForBaseClass(supr).length,0)
        })
        await section("jump", async function ()
        {
            ;[baseFile,childFile] = await indexed({'base.kode':`■Base
    alpha: -> 1`,'child.kode':"■Child□Base\n"})
            ;[sent,orig] = capture()
            funtree.emitAction('return',funtree.items[0])
            funtree.emitAction('return',funtree.items[3])
            post.emit = orig
            compare(sent[0],['goto.line',0,'ind','topDelta'])
            compare(sent[1],['focus','editor'])
            compare(sent[2],['file.open',baseFile,1,'ind','topDelta'])
            compare(sent[3],['focus','editor'])
        })
        await section("cpp", async function ()
        {
            await indexed({'main.cpp':`static JsonNode* route_info (const fs::path& path)
{
    struct stat st;
    if (::stat(path.c_str(), &st) != 0)
    {
        return node_null();
    }
}`})
            compare(funtree.items.length,1)
            compare(funtree.items[0].name,' -> @route_info')
        })
    })
    ked.newFile()
}
toExport["colmns"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29sbW5zLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2NvbG1ucy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFJLFNBQUE7O09BQ00sVUFBQTtJQUFXO0lBQUs7SUFBUTtJQUFLO0lBQUs7O09BQ3ZCLGNBQWQ7T0FBc0IsVUFBdEI7O09BQ2MsY0FBZDs7QUFFUCxZQUFRLFFBQVE7QUFFaEIsU0FBVSxJQUFJO0FBQ2QsU0FBVSxJQUFJO0FBQ2QsVUFBVSxJQUFJLE9BQU87QUFDckIsU0FBVSxJQUFJO0FBQ2QsVUFBVSxJQUFJLE9BQU87O0FBRXJCLGtCQUFRLE9BQU07O0lBQ1YsT0FBTyxNQUFNLFVBQVU7V0FDdkIsT0FBTyxNQUFNLGNBQWMsSUFBSTs7O0FBRW5DOzs7O0lBQ0k7SUFDQSxPQUFPLEtBQUs7SUFDWixLQUFLLGlCQUFRLE9BQU07O2VBQVksS0FBSyxNQUFNLE9BQU8sT0FBTzs7WUFDdkQsS0FBSzs7O0FBRVYsMEJBQVU7Ozs7SUFDTixPQUFPLEtBQUssUUFBUTtJQUNwQixHQUFHLE9BQU8sTUFBSyxVQUFVLEtBQUssTUFBTTtJQUNwQyxHQUFHLFVBQVUsTUFBSyxVQUFVO0lBQzVCLFVBQVU7SUFDVjtTQUNJLFFBQWE7O1FBQVIsT0FBUTtRQUNiLE9BQU8sTUFBTSxLQUFLLEtBQUs7UUFDdkIsR0FBRyxjQUFjLEtBQUs7Y0FDcEIsSUFBSSxNQUFNO1FBQ1osTUFBTSxLQUFLOztJQUNmLE9BQU8sTUFBTSxNQUFNLFNBQU87SUFDMUIsT0FBTyxjQUFjO0lBQ3JCLFFBQVEsY0FBYyxLQUFLLElBQUksTUFBTTtJQUNyQyxHQUFHLE9BQU8sTUFBSyxVQUFVLEtBQUssTUFBTTtXQUNwQzs7Ozs7Ozs7WUFRSSxPQUFPLE9BQU8sRUFBRSxFQUFFLElBQUk7WUFDdEIsT0FBTyxRQUFRO1lBRUksUUFBbkIsT0FBTyxPQUFPLEtBQU8sTUFBTSxNQUFNLE1BQU0sS0FBSyxRQUFRLE1BQU07WUFDbkMsUUFBdkIsT0FBTyxPQUFPLE1BQU0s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
//# sourceURL=../../../kode/ked/test/colmns.kode
