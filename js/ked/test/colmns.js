var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var baseFile, capture, child, childFile, childLineMarked, dir, dirA, dirB, dircol, dirPath, dirtree, editor, fileA, fileB, filePath, funcol, funtree, i, indexed, item, itemA, itemB, items, lined, orig, origItems, origStatus, origWatch, resetShelf, root, rootA, rootB, rootDecorated, rootDir, rootLineMarked, saved, sent, shelf, status, statusA, statusB, supr

import fs from "fs"

import kxk from "../../kxk.js"
let kseg = kxk.kseg
let watcher = kxk.watcher
let util = kxk.util
let post = kxk.post
let slash = kxk.slash

import harness from "../util/harness.js"
import git from "../util/git.js"
import config from "../util/config.js"

import indexer from "../index/indexer.js"

editor = ked.editor
dircol = ked.dircol
dirtree = ked.dircol.dirtree
shelf = ked.dircol.shelf

resetShelf = function ()
{
    shelf.entries = []
    shelf.setActive(false)
    shelf.rebuild()
    ked.session.set('shelf▸items',[])
    return ked.session.set('shelf▸active',false)
}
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
    ked.currentFile = file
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
            compare(ked.session.get('dircol▸active'),false)
            dircol.onToggle()
            compare(dircol.visible(),true)
            compare(dircol.active,true)
            compare(ked.session.get('dircol▸active'),true)
            dircol.hide()
            dircol.showIfActive()
            compare(dircol.visible(),true)
            dircol.onToggle()
            compare(dircol.hidden(),true)
            post.emit = orig
        })
    })
    await section("shelf", async function ()
    {
        await section("items", async function ()
        {
            resetShelf()
            dirA = util.testDir('shelf-a')
            dirB = util.testDir('shelf-b')
            fileA = slash.path(dirA,'a.txt')
            fs.writeFileSync(fileA,'a')
            compare(shelf.rows(),0)
            shelf.open()
            compare(shelf.rows(),1)
            compare(shelf.items.length,1)
            compare(shelf.items[0].placeholder,true)
            shelf.add(fileA,'file')
            shelf.add(dirA,'dir')
            shelf.add(dirB,'dir')
            shelf.add(dirB,'dir')
            compare(shelf.items.map(function (i)
            {
                return i.path
            }),[dirA,dirB,fileA])
            compare(shelf.rows(),3)
            compare(ked.session.get('shelf▸items').map(function (e)
            {
                return e.type
            }),['file','dir','dir'])
            compare(ked.session.get('shelf▸active'),true)
            shelf.removeAt(0)
            compare(shelf.items.map(function (i)
            {
                return i.path
            }),[dirB,fileA])
            shelf.reAdd(0)
            compare(shelf.items.map(function (i)
            {
                return i.path
            }),[dirB,fileA])
            compare(shelf.entries.map(function (e)
            {
                return e.type
            }),['file','dir'])
            shelf.collapse()
            compare(shelf.rows(),0)
            compare(ked.session.get('shelf▸active'),false)
            resetShelf()
        })
        await section("height", async function ()
        {
            resetShelf()
            dir = util.testDir('shelf-rows')
            shelf.open()
            for (i = 0; i < 14; i++)
            {
                shelf.add(slash.path(dir,`d${i}`),'dir')
            }
            compare(shelf.rows(),10)
            saved = config.data
            config.data = {shelf:{maxRows:4}}
            compare(shelf.rows(),4)
            config.data = saved
            resetShelf()
        })
        await section("layout", async function ()
        {
            resetShelf()
            dircol.layout(0,0,40,30)
            compare(dircol.crumbs.cells.y,0)
            compare(dirtree.cells.y,1)
            shelf.open()
            shelf.add(util.testDir('shelf-l'),'dir')
            shelf.add(util.testDir('shelf-m'),'dir')
            dircol.layout(0,0,40,30)
            compare(shelf.cells.y,0)
            compare(shelf.cells.rows,2)
            compare(dircol.crumbs.cells.y,2)
            compare(dirtree.cells.y,3)
            resetShelf()
            dircol.layout(0,0,40,30)
            compare(shelf.cells.rows,0)
        })
        await section("navigation", async function ()
        {
            resetShelf()
            shelf.open()
            shelf.add(util.testDir('shelf-n1'),'dir')
            shelf.add(util.testDir('shelf-n2'),'dir')
            shelf.add(util.testDir('shelf-n3'),'dir')
            shelf.state.setMainCursor(0,0)
            shelf.moveSelection('down')
            compare(shelf.currentIndex(),1)
            shelf.moveSelection('down')
            shelf.moveSelection('down')
            compare(shelf.currentIndex(),2)
            shelf.moveSelection('up')
            compare(shelf.currentIndex(),1)
            resetShelf()
        })
        await section("keys", async function ()
        {
            resetShelf()
            dir = util.testDir('shelf-keys')
            fileA = slash.path(dir,'k.txt')
            fs.writeFileSync(fileA,'k')
            ;[sent,orig] = capture()
            shelf.open()
            shelf.add(dir,'dir')
            shelf.add(fileA,'file')
            shelf.state.setMainCursor(0,0)
            shelf.state.selectLine(0)
            shelf.emitAction('return',shelf.current())
            compare(sent.filter(function (s)
            {
                return s[0] === 'dircol.root'
            })[0][1],dir)
            shelf.state.setMainCursor(0,1)
            shelf.state.selectLine(1)
            shelf.emitAction('return',shelf.current())
            compare(sent.filter(function (s)
            {
                return s[0] === 'file.open'
            })[0][1],fileA)
            shelf.emitAction('right',shelf.current())
            compare(sent.filter(function (s)
            {
                return s[0] === 'quicky'
            })[0][1],fileA)
            shelf.prevFocus = 'editor'
            shelf.emitAction('esc',shelf.current())
            compare(sent.filter(function (s)
            {
                return s[0] === 'focus' && s[1] === 'editor'
            }).length,1)
            shelf.emitAction('delete',shelf.current())
            compare(shelf.items.map(function (i)
            {
                return i.path
            }),[dir])
            post.emit = orig
            resetShelf()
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
            compare(ked.session.get('funcol▸active'),false)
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29sbW5zLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2NvbG1ucy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFJLFNBQUE7O09BQ00sVUFBQTtJQUFXO0lBQUs7SUFBUTtJQUFLO0lBQUs7O09BQ3ZCLGNBQWQ7T0FBc0IsVUFBdEI7T0FBMEIsYUFBMUI7O09BQ2MsY0FBZDs7QUFJUCxTQUFVLElBQUk7QUFDZCxTQUFVLElBQUk7QUFDZCxVQUFVLElBQUksT0FBTztBQUNyQixRQUFVLElBQUksT0FBTzs7QUFFckI7O0lBQ0ksTUFBTTtJQUNOLE1BQU0sVUFBVTtJQUNoQixNQUFNO0lBQ04sSUFBSSxRQUFRLElBQUk7V0FDaEIsSUFBSSxRQUFRLElBQUksZUFBZTs7QUFDbkMsU0FBVSxJQUFJO0FBQ2QsVUFBVSxJQUFJLE9BQU87O0FBRXJCLGtCQUFRLE9BQU07O0lBQ1YsT0FBTyxNQUFNLFVBQVU7V0FDdkIsT0FBTyxNQUFNLGNBQWMsSUFBSTs7O0FBRW5DOzs7O0lBQ0k7SUFDQSxPQUFPLEtBQUs7SUFDWixLQUFLLGlCQUFRLE9BQU07O2VBQVksS0FBSyxNQUFNLE9BQU8sT0FBTzs7WUFDdkQsS0FBSzs7O0FBRVYsMEJBQVU7Ozs7SUFDTixPQUFPLEtBQUssUUFBUTtJQUNwQixHQUFHLE9BQU8sTUFBSyxVQUFVLEtBQUssTUFBTTtJQUNwQyxHQUFHLFVBQVUsTUFBSyxVQUFVO0lBQzVCLFVBQVU7SUFDVjtTQUNJLFFBQWE7O1FBQVIsT0FBUTtRQUNiLE9BQU8sTUFBTSxLQUFLLEtBQUs7UUFDdkIsR0FBRyxjQUFjLEtBQUs7Y0FDcEIsSUFBSSxNQUFNO1FBQ1osTUFBTSxLQUFLOztJQUNmLE9BQU8sTUFBTSxNQUFNLFNBQU87SUFDMUIsSUFBSSxjQUFjO0lBQ2xCLFFBQVEsY0FBYyxLQUFLLElBQUksTUFBTTtJQUNyQyxHQUFHLE9BQU8sTUFBSyxVQUFVLEtBQUssTUFBTTtXQUNwQzs7Ozs7Ozs7WUFRSSxPQUFPLE9BQU8sRUFBRSxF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
//# sourceURL=../../../kode/ked/test/colmns.kode
