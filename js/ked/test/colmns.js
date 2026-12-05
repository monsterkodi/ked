var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var baseFile, browse, capture, child, childFile, childLineMarked, dir, dirA, dirB, dircol, dirPath, dirtree, editor, file, fileA, fileB, filePath, funcol, funtree, i, indexed, item, itemA, itemB, items, lined, orig, origItems, origStatus, origWatch, parent, resetShelf, root, rootA, rootB, rootDecorated, rootDir, rootLineMarked, row, saved, sent, shelf, spanl, status, statusA, statusB, supr, syntax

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
import diritem from "../util/diritem.js"

import icons from "../theme/icons.js"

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

spanl = function (row)
{
    return row.spans.map(function (s)
    {
        return [s.start,s.length,s.clss]
    })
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
    await section("diritem", async function ()
    {
        await section("file rows", async function ()
        {
            row = diritem.row({path:'/a/foo.kode',type:'file'})
            compare(row.text,`${icons.kode} foo`)
            compare(spanl(row),[[0,1,'file_icon_kode'],[2,3,'file_kode']])
            row = diritem.row({path:'/a/b.py',type:'file'})
            compare(row.text,`${icons.py} b.py`)
            compare(spanl(row),[[0,1,'file_icon_py'],[2,1,'file_py'],[3,3,'file_ext_py']])
            item = {path:'/a/foo.kode',type:'file'}
            row = diritem.row(item,true)
            compare(row.text,`${icons.kode} foo.kode`)
            compare(spanl(row),[[0,1,'file_icon_kode'],[2,3,'file_kode'],[5,5,'file_ext_kode']])
        })
        await section("unknown extensions use the generic classes", async function ()
        {
            row = diritem.row({path:'/a/x.ts',type:'file'})
            compare(row.text,`${icons.ts} x.ts`)
            compare(spanl(row),[[0,1,'file_icon_text'],[2,1,'file'],[3,3,'ext']])
            row = diritem.row({path:'/a/Makefile',type:'file'})
            compare(row.text,`${icons.file} Makefile`)
            compare(spanl(row),[[0,1,'file_icon_text'],[2,8,'file']])
        })
        await section("dotfiles", async function ()
        {
            row = diritem.row({path:'/a/.todo',type:'file'})
            compare(row.text,`${icons.todo} .todo`)
            compare(spanl(row),[[0,1,'file_icon_todo'],[2,5,'file_todo']])
            row = diritem.row({path:'/a/.gitignore',type:'file'})
            compare(row.text,`${icons.file} .gitignore`)
            compare(spanl(row),[[0,1,'file_icon_text'],[2,10,'file']])
        })
        await section("git markers", async function ()
        {
            row = diritem.row({path:'/a/foo.kode',type:'file',modified:true})
            compare(row.text,`${icons.kode} foo ✔`)
            compare(spanl(row),[[0,1,'file_icon_kode'],[2,3,'file_kode'],[5,2,'file_icon_kode']])
            row = diritem.row({path:'/a/b.py',type:'file',added:true})
            compare(row.text,`${icons.py} b.py ✚`)
            compare(spanl(row),[[0,1,'file_icon_py'],[2,1,'file_py'],[3,3,'file_ext_py'],[6,2,'file_icon_py']])
            row = diritem.row({path:'/a/src',type:'dir',modified:true})
            compare(row.text,`${icons.dir_close} src ✔`)
            compare(spanl(row),[[0,1,'dir'],[2,3,'dir_leaf'],[5,2,'dir']])
        })
        await section("test files", async function ()
        {
            row = diritem.row({path:'/a/test/foo.kode',type:'file'})
            compare(row.text,'▷ foo')
            compare(spanl(row),[[0,1,'test_icon'],[2,3,'test_name']])
            row = diritem.row({path:'/a/test/foo.js',type:'file',modified:true})
            compare(row.text,'▸ foo ✔')
            compare(spanl(row),[[0,1,'test_icon'],[2,3,'test_name'],[5,2,'test_icon']])
            row = diritem.row({path:'/a/test/data.json',type:'file'})
            compare(row.text,`${icons.json} data`)
            compare(spanl(row),[[0,1,'file_icon_json'],[2,4,'file_json']])
        })
        await section("folder rows", async function ()
        {
            row = diritem.row({path:'/a/src',type:'dir'})
            compare(row.text,`${icons.dir_close} src`)
            compare(spanl(row),[[0,1,'dir'],[2,3,'dir_leaf']])
            row = diritem.row({path:'/a/.git',type:'dir',open:true})
            compare(row.text,`${icons.dir_open} .git`)
            compare(spanl(row),[[0,1,'dir'],[2,4,'dir_leaf']])
            item = diritem.parentItem('/a')
            compare(item.parent,true)
            compare(item.path,'/a')
            row = diritem.row(item)
            compare(row.text,`${icons.dir} ..`)
            compare(spanl(row),[[0,1,'dir'],[2,2,'dir_leaf']])
        })
        await section("tilde", async function ()
        {
            item = {path:'/a/foo.kode',type:'file'}
            diritem.tilde(item,'  ')
            compare(item.tilde,`  ${icons.kode} foo`)
            compare(item.spans.map(function (s)
            {
                return [s.start,s.length,s.clss]
            }),[[2,1,'file_icon_kode'],[4,3,'file_kode']])
            diritem.tilde(item)
            compare(item.tilde,`${icons.kode} foo`)
            compare(item.spans[0].start,0)
        })
    })
    await section("browse", async function ()
    {
        await section("right on the parent row selects the next row", async function ()
        {
            browse = ked.browse
            parent = diritem.tilde(diritem.parentItem('/a'))
            file = diritem.tilde({path:'/a/b/x.kode',type:'file'})
            browse.choices.set([parent,file],'tilde')
            browse.choices.select(0)
            browse.onChoicesAction('right',parent)
            compare(browse.choices.currentIndex(),1)
        })
    })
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
        await section("row colors", async function ()
        {
            dirA = {type:'dir',path:'/x/src',depth:0}
            fileA = {type:'file',path:'/x/src/a.kode',depth:1}
            fileB = {type:'file',path:'/x/src/b.py',depth:1}
            items = [dirA,fileA,fileB]
            var list1 = _k_.list(items)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                item = list1[_b_]
                dirtree.tilde(item)
            }
            dirtree.set(items)
            syntax = dirtree.state.syntax
            compare(syntax.getClass(1,0),'dir')
            compare(syntax.getClass(3,0),'dir_leaf')
            compare(syntax.getClass(3,1),'file_icon_kode')
            compare(syntax.getClass(5,1),'file_kode')
            compare(syntax.getClass(5,2),'file_py')
            compare(syntax.getClass(6,2),'file_ext_py')
            dirtree.filter('b.py')
            compare(dirtree.state.s.lines.length,1)
            compare(syntax.getClass(3,0),'file_icon_py')
            compare(syntax.getClass(5,0),'file_py')
            dirtree.set(items)
        })
        await section("open and close rebuild the row", async function ()
        {
            dirA = {type:'dir',path:'/x/src',depth:0}
            dirtree.tilde(dirA)
            dirtree.set([dirA])
            compare(kseg.str(dirtree.state.s.lines[0]).includes(icons.dir_close),true)
            origWatch = watcher.watch
            origStatus = git.status
            origItems = dirtree.dirItems
            watcher.watch = function ()
            {}
            git.status = function ()
            {}
            dirtree.dirItems = function ()
            {
                return []
            }
            await dirtree.openDir(dirA)
            compare(kseg.str(dirtree.state.s.lines[0]).includes(icons.dir_open),true)
            compare(dirtree.state.syntax.getClass(1,0),'dir')
            dirtree.closeDir(dirA)
            compare(kseg.str(dirtree.state.s.lines[0]).includes(icons.dir_close),true)
            watcher.watch = origWatch
            git.status = origStatus
            dirtree.dirItems = origItems
            ked.session.del(`${dirtree.name}▸open▸${dirA.path}`)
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29sbW5zLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2NvbG1ucy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFJLFNBQUE7O09BQ00sVUFBQTtJQUFXO0lBQUs7SUFBUTtJQUFLO0lBQUs7O09BQ3ZCLGNBQWQ7T0FBc0IsVUFBdEI7T0FBMEIsYUFBMUI7T0FBaUMsY0FBakM7O09BQ2MsWUFBZDs7T0FDYyxjQUFkOztBQUlQLFNBQVUsSUFBSTtBQUNkLFNBQVUsSUFBSTtBQUNkLFVBQVUsSUFBSSxPQUFPO0FBQ3JCLFFBQVUsSUFBSSxPQUFPOztBQUVyQjs7SUFDSSxNQUFNO0lBQ04sTUFBTSxVQUFVO0lBQ2hCLE1BQU07SUFDTixJQUFJLFFBQVEsSUFBSTtXQUNoQixJQUFJLFFBQVEsSUFBSSxlQUFlOztBQUNuQyxTQUFVLElBQUk7QUFDZCxVQUFVLElBQUksT0FBTzs7QUFFckIsa0JBQVEsT0FBTTs7SUFDVixPQUFPLE1BQU0sVUFBVTtXQUN2QixPQUFPLE1BQU0sY0FBYyxJQUFJOzs7QUFFbkMsa0JBQVE7O1dBQU8sSUFBSSxNQUFNLGNBQUs7O2dCQUFPLEVBQUUsTUFBTSxFQUFFLE9BQU8sRUFBRTs7OztBQUV4RDs7OztJQUNJO0lBQ0EsT0FBTyxLQUFLO0lBQ1osS0FBSyxpQkFBUSxPQUFNOztlQUFZLEtBQUssTUFBTSxPQUFPLE9BQU87O1lBQ3ZELEtBQUs7OztBQUVWLDBCQUFVOzs7O0lBQ04sT0FBTyxLQUFLLFFBQVE7SUFDcEIsR0FBRyxPQUFPLE1BQUssVUFBVSxLQUFLLE1BQU07SUFDcEMsR0FBRyxVQUFVLE1BQUssVUFBVTtJQUM1QixVQUFVO0lBQ1Y7U0FDSSxRQUFhOztRQUFSLE9BQVE7UUFDYixPQUFPLE1BQU0sS0FBSyxLQUFLO1FBQ3ZCLEdBQUcsY0FBYyxLQUFLO2NBQ3BCLElBQUksTUFBTTtRQUNaLE1BQU0sS0FBSzs7SUFDZixPQUFPLE1BQU0sTUFBTSxTQUFPO0lBQzFCLElBQUksY0FBYztJQUNsQixRQUFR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
//# sourceURL=../../../kode/ked/test/colmns.kode
