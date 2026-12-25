var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var base, baseFile, browse, cc, child, childFile, childLineMarked, clr, dir, dirA, dirB, dircol, dirPath, dirtree, editor, f, fg, file, fileA, fileB, filePath, followed, funcol, funtree, got, hl, i, item, itemA, itemB, items, orig, origItems, origStatus, origWatch, pa, parent, parts, path, pb, root, rootA, rootB, rootDecorated, rootDir, rootLineMarked, row, rows, saved, savedFocus, savedGit, savedHome, savedRoot, savedWatch, sent, shelf, si, status, statusA, statusB, supr, syntax, target, y, _283_25_, _287_25_, _336_54_, _341_35_, _418_46_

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
import theme from "../theme/theme.js"

import indexer from "../index/indexer.js"

editor = ked.editor
dircol = ked.dircol
dirtree = ked.dircol.dirtree
shelf = ked.dircol.shelf

function resetShelf ()
{
    shelf.entries = []
    shelf.setActive(false)
    shelf.rebuild()
    ked.session.set('shelf▸items',[])
    return ked.session.set('shelf▸active',false)
}
funcol = ked.funcol
funtree = ked.funcol.funtree

function lined (lines, col)
{
    editor.state.loadLines(lines)
    return editor.state.setMainCursor(col,0)
}

function spanl (row)
{
    return row.spans.map(function (s)
    {
        return [s.start,s.length,s.clss]
    })
}

function capture ()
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

async function indexed (files)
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
        await section("sheets", async function ()
        {
            compare(icons.sheet,'❉')
            row = diritem.row({path:'/a/plan.sheet',type:'file'})
            compare(row.text,'❉ plan')
            compare(spanl(row),[[0,1,'file_icon_sheet'],[2,4,'file_sheet']])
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
        await section("the dir crumps open the clicked dir", async function ()
        {
            browse = ked.browse
            compare(browse.crumps.visible(),false)
            got = null
            orig = browse.applyChoice
            browse.applyChoice = function (choice)
            {
                return got = choice
            }
            browse.onCrumpsAction('dir','~/x/y')
            browse.applyChoice = orig
            compare(got.tilde,'~/x/y')
            compare(got.path,slash.untilde('~/x/y'))
            browse.showCrumps('~/s/ked')
            compare(browse.crumps.visible(),true)
            compare(browse.crumps.value,'~/s/ked')
            compare(browse.crumps.padLast,true)
            browse.crumps.hide()
        })
        await section("the choices take mouse hover and clicks", async function ()
        {
            browse = ked.browse
            browse.showFiles(['/a/x.kode','/a/y.kode','/a/z.kode'])
            ked.draw()
            cc = browse.choices.cells
            ked.move(cc.x + 3,cc.y + 2)
            compare(browse.choices.hoverIndex,2)
            got = null
            orig = browse.applyChoice
            browse.applyChoice = function (choice)
            {
                return got = choice
            }
            ked.click(cc.x + 3,cc.y + 1)
            browse.applyChoice = orig
            compare(got.path,'/a/y.kode')
            browse.hide()
        })
        await section("the highlight covers the icons of the dir rows", async function ()
        {
            browse = ked.browse
            await browse.gotoDir(ked.testPath('files'))
            ked.draw()
            cc = browse.choices.cells
            y = browse.choices.currentIndex() - browse.choices.state.s.view[1]
            hl = browse.choices.color.hover.bg
            compare(cc.get_char(0,y),'\ue0b6')
            compare(cc.get_bg(1,y),hl)
            browse.hide()
        })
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
            compare(dircol.crumps.value,slash.tilde(slash.path(process.cwd(),'kode')))
            compare(dircol.crumps.dirs[0],'~')
            dircol.setRoot('./kode')
            compare(dircol.crumps.value,slash.tilde(slash.path(process.cwd(),'kode')))
            compare(dircol.crumps.dirs[0],'~')
            dircol.setRoot('~/s/ked')
            compare(dircol.crumps.value,'~/s/ked')
            compare(dircol.crumps.dirs[0],'~')
        })
        await section("clicking a dir crumb sets the root", async function ()
        {
            dircol.layout(0,0,100,30)
            dircol.setRoot('~/s/ked')
            dircol.onCrumpsAction('dir','~/s')
            compare(dircol.crumps.value,'~/s')
            dircol.onCrumpsAction('enter','~/s/ked')
            compare(dircol.crumps.value,'~/s')
            dircol.setRoot('~/s/ked')
        })
        await section("follow", async function ()
        {
            base = util.testDir('follow')
            fs.rmSync(base,{recursive:true,force:true})
            fs.mkdirSync(`${base}/home/prj/a/b/c`,{recursive:true})
            fs.writeFileSync(`${base}/home/prj/package.json`,'{}')
            fs.mkdirSync(`${base}/home/loose/x`,{recursive:true})
            fs.mkdirSync(`${base}/other/y`,{recursive:true})
            var list = ['home/prj/a/b/c/f.txt','home/loose/x/g.txt','other/y/h.txt']
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                f = list[_a_]
                fs.writeFileSync(`${base}/${f}`,'x')
            }
            savedHome = globalThis.homeDir
            globalThis.homeDir = `${base}/home`
            compare(await dircol.followRoot(`${base}/home/prj/a/b/c/f.txt`,Infinity),`${base}/home/prj`)
            compare(await dircol.followRoot(`${base}/home/prj/a/b/c/f.txt`,0),`${base}/home/prj/a/b/c`)
            compare(await dircol.followRoot(`${base}/home/prj/a/b/c/f.txt`,1),`${base}/home/prj/a/b`)
            compare(await dircol.followRoot(`${base}/home/prj/a/b/c/f.txt`,2),`${base}/home/prj/a`)
            compare(await dircol.followRoot(`${base}/home/prj/a/b/c/f.txt`,9),`${base}/home/prj`)
            compare(await dircol.followRoot(`${base}/home/loose/x/g.txt`,Infinity),`${base}/home`)
            compare(await dircol.followRoot(`${base}/other/y/h.txt`,Infinity),'/')
            compare(await dircol.followRoot(`${base}/other/y/h.txt`,1),`${base}/other`)
            saved = config.data
            savedRoot = dirtree.currentRoot
            savedGit = git.status
            savedWatch = watcher.watch
            git.status = function ()
            {}
            watcher.watch = function ()
            {}
            config.data = {dirtree:{follow:true}}
            await dircol.follow(`${base}/home/prj/a/b/c/f.txt`)
            compare(dirtree.currentRoot,`${base}/home/prj`)
            compare(((_283_25_=dirtree.current()) != null ? _283_25_.path : undefined),`${base}/home/prj/a/b/c/f.txt`)
            await dircol.follow(`${base}/other/y/h.txt`)
            compare(dirtree.currentRoot,'/')
            compare(((_287_25_=dirtree.current()) != null ? _287_25_.path : undefined),`${base}/other/y/h.txt`)
            config.data = {dirtree:{follow:true,maxFollowDepth:0,followKeepRoot:false}}
            await dircol.follow(`${base}/home/prj/a/b/c/f.txt`)
            compare(dirtree.currentRoot,`${base}/home/prj/a/b/c`)
            await dircol.setRoot(savedRoot)
            globalThis.homeDir = savedHome
            config.data = saved
            git.status = savedGit
            watcher.watch = savedWatch
            fs.rmSync(base,{recursive:true,force:true})
        }, true)
        await section("follow options", async function ()
        {
            base = util.testDir('follow2')
            fs.rmSync(base,{recursive:true,force:true})
            fs.mkdirSync(`${base}/prj/a/b/c`,{recursive:true})
            fs.mkdirSync(`${base}/prj/d1/e1`,{recursive:true})
            fs.writeFileSync(`${base}/prj/package.json`,'{}')
            fs.writeFileSync(`${base}/prj/d1/e1/k.txt`,'x')
            for (i = 0; i < 60; i++)
            {
                fs.writeFileSync(`${base}/prj/a/b/c/f${String(i).padStart(2,'0')}.txt`,'x')
            }
            target = `${base}/prj/a/b/c/f30.txt`
            saved = config.data
            savedRoot = dirtree.currentRoot
            savedGit = git.status
            savedWatch = watcher.watch
            git.status = function ()
            {}
            watcher.watch = function ()
            {}
            dircol.layout(0,0,100,30)
            config.data = {dirtree:{follow:true,followTargetScroll:'default'}}
            await dircol.setRoot(`${base}`)
            await dircol.follow(target)
            compare(dirtree.currentRoot,`${base}/prj`)
            await dircol.setRoot(`${base}/prj/a`)
            await dircol.follow(target)
            compare(dirtree.currentRoot,`${base}/prj/a`)
            config.data = {dirtree:{follow:true,followKeepRoot:false,followTargetScroll:'default'}}
            await dircol.follow(target)
            compare(dirtree.currentRoot,`${base}/prj`)
            await dircol.setRoot(`${base}/prj`)
            await dirtree.openDir(dirtree.itemForPath(`${base}/prj/d1`))
            await dirtree.openDir(dirtree.itemForPath(`${base}/prj/d1/e1`))
            compare(((_336_54_=dirtree.itemForPath(`${base}/prj/d1/e1/k.txt`)) != null ? _336_54_.path : undefined),`${base}/prj/d1/e1/k.txt`)
            config.data = {dirtree:{follow:true,followCollapses:false,followTargetScroll:'default'}}
            await dircol.follow(target)
            compare(dirtree.itemForPath(`${base}/prj/d1`).open,true)
            compare(((_341_35_=dirtree.itemForPath(target)) != null ? _341_35_.path : undefined),target)
            config.data = {dirtree:{follow:true,followTargetScroll:'default'}}
            await dircol.follow(target)
            compare(dirtree.itemForPath(`${base}/prj/d1`).open,false)
            compare(dirtree.itemForPath(`${base}/prj/d1/e1/k.txt`),undefined)
            compare(ked.session.get(`${dirtree.name}▸open▸${base}/prj/d1/e1`,null),null)
            compare(dirtree.itemForPath(`${base}/prj/a`).open,true)
            rows = dirtree.cells.rows
            row = function ()
            {
                return dirtree.rowForChoice(dirtree.itemForPath(target))
            }
            config.data = {dirtree:{follow:true,followTargetScroll:'center'}}
            await dircol.follow(target)
            compare(dirtree.state.s.view[1],row() - parseInt(rows / 2))
            config.data = {dirtree:{follow:true,followTargetScroll:'top'}}
            await dircol.follow(target)
            compare(dirtree.state.s.view[1],row())
            config.data = {dirtree:{follow:true}}
            await dircol.follow(target)
            compare(dirtree.state.s.view[1],row() - parseInt(rows / 2))
            await dircol.setRoot(savedRoot)
            config.data = saved
            git.status = savedGit
            watcher.watch = savedWatch
            fs.rmSync(base,{recursive:true,force:true})
        }, true)
        await section("file.loaded follows only when enabled and the editor has focus", async function ()
        {
            followed = []
            orig = dircol.follow
            dircol.follow = function (file)
            {
                return followed.push(file)
            }
            saved = config.data
            savedFocus = ked.focusName
            ked.focusName = 'editor'
            config.data = {}
            post.emit('file.loaded','/x/a.txt')
            compare(followed,[])
            config.data = {dirtree:{follow:true}}
            post.emit('file.loaded','/x/a.txt')
            compare(followed,['/x/a.txt'])
            ked.focusName = 'dircol_dirtree'
            post.emit('file.loaded','/x/b.txt')
            post.emit('file.loaded',null)
            compare(followed,['/x/a.txt'])
            dircol.follow = orig
            config.data = saved
            ked.focusName = savedFocus
        })
        await section("racing roots keep the parent item first", async function ()
        {
            base = util.testDir('roots')
            fs.rmSync(base,{recursive:true,force:true})
            fs.mkdirSync(`${base}/a/x/y`,{recursive:true})
            fs.mkdirSync(`${base}/b/z`,{recursive:true})
            fs.writeFileSync(`${base}/a/x/y/f.txt`,'x')
            fs.writeFileSync(`${base}/b/z/g.txt`,'x')
            savedRoot = dirtree.currentRoot
            savedGit = git.status
            savedWatch = watcher.watch
            git.status = function ()
            {}
            watcher.watch = function ()
            {}
            ked.session.set(`${dirtree.name}▸open▸${base}/a/x`,'✔')
            ked.session.set(`${dirtree.name}▸open▸${base}/a/x/y`,'✔')
            pa = dircol.setRoot(`${base}/a`)
            pb = dircol.setRoot(`${base}/b`)
            await pa
            await pb
            await ((_418_46_=dirtree.items.find(function (i)
            {
                return i.opening
            })) != null ? _418_46_.opening : undefined)
            compare(dirtree.currentRoot,`${base}/b`)
            compare(dirtree.items[0].parent,true)
            compare(dirtree.items.map(function (i)
            {
                return i.path
            }).filter(function (p)
            {
                return p.startsWith(`${base}/a/`)
            }),[])
            ked.session.del(`${dirtree.name}▸open▸${base}/a/x`)
            ked.session.del(`${dirtree.name}▸open▸${base}/a/x/y`)
            await dircol.setRoot(savedRoot)
            git.status = savedGit
            watcher.watch = savedWatch
            fs.rmSync(base,{recursive:true,force:true})
        })
        await section("restored files keep the restored tree", async function ()
        {
            base = util.testDir('restored')
            fs.rmSync(base,{recursive:true,force:true})
            fs.mkdirSync(`${base}/prj/a/b`,{recursive:true})
            fs.mkdirSync(`${base}/prj/d`,{recursive:true})
            fs.writeFileSync(`${base}/prj/package.json`,'{}')
            fs.writeFileSync(`${base}/prj/a/b/f.txt`,'x')
            fs.writeFileSync(`${base}/prj/d/k.txt`,'x')
            saved = config.data
            savedRoot = dirtree.currentRoot
            savedGit = git.status
            savedWatch = watcher.watch
            git.status = function ()
            {}
            watcher.watch = function ()
            {}
            config.data = {dirtree:{follow:true,maxFollowDepth:0,followKeepRoot:true}}
            await dircol.setRoot(`${base}/prj`)
            await dirtree.openDir(dirtree.itemForPath(`${base}/prj/d`))
            ked.restoring = true
            await dircol.follow(`${base}/prj/a/b/f.txt`)
            compare(dirtree.currentRoot,`${base}/prj`)
            compare(dirtree.itemForPath(`${base}/prj/d`).open,true)
            ked.restoring = false
            await dircol.follow(`${base}/prj/a/b/f.txt`)
            compare(dirtree.itemForPath(`${base}/prj/d`).open,false)
            ked.session.del(`${dirtree.name}▸open▸${base}/prj/d`)
            await dircol.setRoot(savedRoot)
            config.data = saved
            git.status = savedGit
            watcher.watch = savedWatch
            fs.rmSync(base,{recursive:true,force:true})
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
            var list1 = _k_.list(items)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                item = list1[_b_]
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
            var list2 = _k_.list(items)
            for (var _c_ = 0; _c_ < list2.length; _c_++)
            {
                item = list2[_c_]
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
            compare(shelf.items.length,0)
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
            compare(dircol.crumps.cells.y,0)
            compare(dirtree.cells.y,1)
            shelf.open()
            shelf.add(util.testDir('shelf-l'),'dir')
            shelf.add(util.testDir('shelf-m'),'dir')
            dircol.layout(0,0,40,30)
            compare(shelf.cells.y,0)
            compare(shelf.cells.rows,2)
            compare(dircol.crumps.cells.y,2)
            compare(dirtree.cells.y,3)
            resetShelf()
            dircol.layout(0,0,40,30)
            compare(shelf.cells.rows,0)
        })
        await section("dir rows are crumps", async function ()
        {
            resetShelf()
            dir = util.testDir('shelf-c')
            shelf.open()
            shelf.add(dir,'dir')
            dircol.layout(0,0,200,30)
            shelf.draw()
            compare(shelf.crumps.dirOnly,true)
            compare(shelf.crumps.crumbs.color.fg,theme.crumbs.fg)
            compare(shelf.crumps.crumbs.color.hover,theme.dirtree.crumbs.hover)
            parts = slash.split(dir)
            item = shelf.fuzzied[0]
            compare(shelf.splitAtCol(item,0)[0],0)
            compare(shelf.splitAtCol(item,0)[1],'/' + parts[0])
            ;[si,path] = shelf.splitAtCol(item,400)
            compare(si,parts.length - 1)
            compare(path,dir)
            resetShelf()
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
            funcol.uniko.hide()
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
        await section("slow test sections", async function ()
        {
            await indexed({'slow.kode':"▸ fast\n▸▸ slow\n    ▸ fast\n    ▸▸ deep\n▸ last\n"})
            compare(funtree.items.map(function (i)
            {
                return i.name
            }),[' ▸ fast',' ▸▸ slow','   ▸ fast','   ▸▸ deep',' ▸ last'])
            ked.key('alt+cmd+]')
            ked.draw()
            fg = function (x, y)
            {
                return funtree.cells.get_fg(x,y)
            }
            clr = function (c)
            {
                return theme.syntax[c]
            }
            compare(fg(4,1),clr('section top slow'))
            compare(fg(5,2),theme.funtree.test1)
            compare(fg(6,3),clr('section slow'))
            compare([fg(1,1),fg(2,1)],[clr('punct section top slow'),clr('punct section top slow')])
            compare(fg(3,2),clr('punct section'))
            compare([fg(3,3),fg(4,3)],[clr('punct section slow'),clr('punct section slow')])
            compare(fg(1,4),clr('punct section top'))
            ked.funcol.close()
            ked.draw()
        })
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
            compare(sent[0],['goto.line',0,'ind','force'])
            compare(sent[1],['focus','editor'])
            compare(sent[2],['file.open',baseFile,1,'ind','force'])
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29sbW5zLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L2NvbG1ucy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFJLFNBQUE7O09BQ00sVUFBQTtJQUFXO0lBQUs7SUFBUTtJQUFLO0lBQUs7O09BQ3ZCLGNBQWQ7T0FBc0IsVUFBdEI7T0FBMEIsYUFBMUI7T0FBaUMsY0FBakM7O09BQ2MsWUFBZDtPQUFvQixZQUFwQjs7T0FDYyxjQUFkOztBQUlQLFNBQVUsSUFBSTtBQUNkLFNBQVUsSUFBSTtBQUNkLFVBQVUsSUFBSSxPQUFPO0FBQ3JCLFFBQVUsSUFBSSxPQUFPOztTQUVyQjs7SUFDSSxNQUFNO0lBQ04sTUFBTSxVQUFVO0lBQ2hCLE1BQU07SUFDTixJQUFJLFFBQVEsSUFBSTtXQUNoQixJQUFJLFFBQVEsSUFBSSxlQUFlOztBQUNuQyxTQUFVLElBQUk7QUFDZCxVQUFVLElBQUksT0FBTzs7U0FFckIsT0FBUSxPQUFNOztJQUNWLE9BQU8sTUFBTSxVQUFVO1dBQ3ZCLE9BQU8sTUFBTSxjQUFjLElBQUk7OztTQUVuQyxPQUFROztXQUFPLElBQUksTUFBTSxjQUFLOztnQkFBTyxFQUFFLE1BQU0sRUFBRSxPQUFPLEVBQUU7Ozs7U0FFeEQ7Ozs7SUFDSTtJQUNBLE9BQU8sS0FBSztJQUNaLEtBQUssaUJBQVEsT0FBTTs7ZUFBWSxLQUFLLE1BQU0sT0FBTyxPQUFPOztZQUN2RCxLQUFLOzs7ZUFFVixTQUFVOzs7O0lBQ04sT0FBTyxLQUFLLFFBQVE7SUFDcEIsR0FBRyxPQUFPLE1BQUssVUFBVSxLQUFLLE1BQU07SUFDcEMsR0FBRyxVQUFVLE1BQUssVUFBVTtJQUM1QixVQUFVO0lBQ1Y7U0FDSSxRQUFhOztRQUFSLE9BQVE7UUFDYixPQUFPLE1BQU0sS0FBSyxLQUFLO1FBQ3ZCLEdBQUcsY0FBYyxLQUFLO2NBQ3BCLElBQUksTUFBTTtRQUNaLE1BQU0sS0FBSzs7SUFDZixPQUFPLE1BQU0sTUFBTSxTQUFPO0lBQzFCLElBQUksY0FBYztJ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
