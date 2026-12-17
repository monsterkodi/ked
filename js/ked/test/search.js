var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var all, append, appendCount, appends, ch, choice, editor, file, files, h, headerY, highlight, i, idx, infos, item, j, keep, lineIndex, lineIndices, lineItem, lines, lineY, logLines, main, mainHandler, markerX, mid, newDir, newFile, oldDir, oldFile, oldHandler, open, order, other, otherHandler, paths, replacer, root, row, scroll, searcher, second, setup, sfil, skey, text, textAt, third, tmp, view, w, widths, x, y

import fs from "fs"

import kxk from "../../kxk.js"
let post = kxk.post
let slash = kxk.slash
let util = kxk.util

import harness from "../util/harness.js"
import config from "../util/config.js"

import theme from "../theme/theme.js"

import kacher from "../index/kacher.js"
import prjcts from "../index/prjcts.js"

editor = ked.editor
setup = editor.setup
searcher = ked.searcher
replacer = ked.replacer

function key (combo, char = '')
{
    return replacer.onKey(combo,{type:'press',combo:combo,char:char})
}
tmp = util.testDir()
open = {}

function teardown ()
{
    searcher.hide()
    replacer.hide()
    ;(typeof open.restore === "function" ? open.restore() : undefined)
    return open.restore = null
}

async function fixture (name, files, opt = {})
{
    var file, main, path, paths, root, savedConfig, savedFile, text, _25_13_

    teardown()
    opt.high = ((_25_13_=opt.high) != null ? _25_13_ : 22)
    root = slash.path(tmp,name)
    fs.mkdirSync(root,{recursive:true})
    fs.writeFileSync(slash.path(root,'package.json'),'{}')
    paths = []
    for (file in files)
    {
        text = files[file]
        path = slash.path(root,file)
        fs.writeFileSync(path,text)
        delete prjcts.allFiles[path]
        paths.push(path)
    }
    delete prjcts.projects[root]
    main = paths[0]
    savedConfig = config.data
    savedFile = ked.currentFile
    ked.currentFile = main
    config.data = {project:{maxDepth:12,ignore:[]},sourceFileExtensions:['kode']}
    open.restore = function ()
    {
        config.data = savedConfig
        return ked.currentFile = savedFile
    }
    await prjcts.index(main)
    setup({layout:[0,0,80,opt.high],hide:'mapscr'})
    return paths
}
toExport["searcher"] = async function ()
{
    await section("a multi file search appends its results once", async function ()
    {
        ;[main,other] = await fixture('ked-searcher-append',{'main.kode':'if a\n','other.kode':'if b\n'})
        appendCount = 0
        append = searcher.choices.append
        searcher.choices.append = function (items, ext)
        {
            appendCount += 1
            return append.call(searcher.choices,items,ext)
        }
        await searcher.show('if')
        searcher.choices.append = append
        compare(appendCount,1)
        compare(searcher.sfils.length,2)
        compare(searcher.sfils.map(function (f)
        {
            return f.lineIndex
        }).sort(function (a, b)
        {
            return a - b
        }),[1,5])
        compare(searcher.choices.items.length,8)
    })
    await section("results append until the visible rows are filled", async function ()
    {
        files = {}
        for (i = 0; i < 5; i++)
        {
            files[`file${i}.kode`] = 'if a\n'
        }
        ;[main] = await fixture('ked-searcher-threshold',files,{high:10})
        appends = []
        append = searcher.choices.append
        searcher.choices.append = function (items, ext)
        {
            appends.push(items.length)
            return append.call(searcher.choices,items,ext)
        }
        await searcher.show('if')
        searcher.choices.append = append
        compare(appends,[12,8])
        compare(searcher.sfils.length,5)
        compare(searcher.sfils.map(function (f)
        {
            return f.lineIndex
        }).sort(function (a, b)
        {
            return a - b
        }),[1,5,9,13,17])
        compare(searcher.choices.items.length,20)
    })
    await section("the gutter width follows the displayed line numbers", async function ()
    {
        files = {}
        for (i = 0; i < 5; i++)
        {
            lines = []
            for (j = 0; j < 99; j++)
            {
                lines.push('x')
            }
            lines.push('if a')
            files[`file${i}.kode`] = lines.join('\n')
        }
        ;[main] = await fixture('ked-searcher-gutter',files,{high:10})
        widths = []
        highlight = searcher.highlightTextAndEmitRedraw
        searcher.highlightTextAndEmitRedraw = function (text)
        {
            highlight.call(searcher,text)
            searcher.arrange()
            return widths.push(searcher.choices.gutter.cells.cols)
        }
        await searcher.show('if')
        searcher.highlightTextAndEmitRedraw = highlight
        compare(widths,[5,5])
        compare(searcher.choices.gutter.cells.cols,5)
    })
    await section("next and previous file headers jump to the top", async function ()
    {
        files = {}
        for (i = 0; i < 4; i++)
        {
            files[`file${i}.kode`] = 'if a\n'
        }
        ;[main] = await fixture('ked-searcher-headers',files)
        await searcher.show('if')
        compare(searcher.choices.currentIndex(),0)
        compare(searcher.selectNextFileHeader(),true)
        compare(searcher.choices.currentIndex(),1)
        compare(searcher.choices.state.s.view[1],1)
        compare(searcher.selectNextFileHeader(),true)
        compare(searcher.choices.currentIndex(),5)
        compare(searcher.choices.state.s.view[1],5)
        compare(searcher.selectPrevFileHeader(),true)
        compare(searcher.choices.currentIndex(),1)
        compare(searcher.choices.state.s.view[1],1)
        compare(searcher.selectPrevFileHeader(),false)
        compare(searcher.choices.currentIndex(),1)
        compare(searcher.choices.state.s.view[1],1)
    })
    await section("a second input searches inside the results", async function ()
    {
        ;[main] = await fixture('ked-searcher-sub',{'main.kode':'if alpha\nif beta\nif alpha two\n','other.kode':'if gamma\n'})
        skey = function (combo, char = '')
        {
            return searcher.onKey(combo,{type:'press',combo:combo,char:char})
        }
        await searcher.show('if')
        textAt = function (i)
        {
            return searcher.choices.items[i].line
        }
        compare(searcher.input.hasFocus(),true)
        infos = function (input)
        {
            var _157_44_

            return (((_157_44_=input.infoItems) != null ? _157_44_ : [])).map(function (i)
            {
                return i.text
            })
        }
        searcher.updateInfo()
        compare(infos(searcher.input),['2 files','4'])
        compare(infos(searcher.input2),[])
        searcher.choices.select(3)
        searcher.input.grabFocus()
        searcher.updateInfo()
        compare(infos(searcher.input),['1/2 files','1/4'])
        searcher.choices.select(0)
        searcher.input.grabFocus()
        skey('tab')
        compare(searcher.input2.hasFocus(),true)
        var list = ['b','e']
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            ch = list[_a_]
            skey(ch,ch)
        }
        searcher.updateInfo()
        compare(infos(searcher.input2),['1/1'])
        compare(searcher.input2.current(),'be')
        compare(searcher.subRows().map(function (r)
        {
            return textAt(r).trim()
        }),['if beta'])
        compare(textAt(searcher.choices.currentIndex()).trim(),'if beta')
        compare(searcher.input2.hasFocus(),true)
        skey('delete')
        skey('delete')
        skey('a','a')
        skey('l','l')
        compare(searcher.subRows().map(function (r)
        {
            return textAt(r).trim()
        }),['if alpha','if alpha two'])
        compare(textAt(searcher.choices.currentIndex()).trim(),'if alpha two')
        skey('down')
        compare(textAt(searcher.choices.currentIndex()).trim(),'if alpha two')
        compare(searcher.input2.hasFocus(),true)
        skey('up')
        compare(textAt(searcher.choices.currentIndex()).trim(),'if alpha')
        skey('down')
        compare(textAt(searcher.choices.currentIndex()).trim(),'if alpha two')
        skey('tab')
        compare(searcher.choices.hasFocus(),true)
        compare(searcher.input.feats.focusCursor,true)
        compare(searcher.input2.feats.focusCursor,true)
        searcher.hide()
        await searcher.show('if')
        compare(searcher.input2.current(),'')
        skey('tab')
        skey('x','x')
        await searcher.show('if')
        compare(searcher.input2.current(),'x')
    })
}
toExport["searcher"]._section_ = true
toExport["replacer"] = async function ()
{
    await section("the input is split into search and replacement", async function ()
    {
        ;[main] = await fixture('ked-replacer-split',{'main.kode':'if a\n'})
        await replacer.show('if')
        ;[x,y,w,h] = replacer.arrangeRect()
        mid = parseInt(w / 2)
        compare(replacer.input.cells.x,x + 2)
        compare(replacer.input2.cells.x,x + mid + 1)
        compare(replacer.input.cells.y,y + 1)
        compare(replacer.input2.cells.y,y + 1)
        compare(replacer.input.cells.cols,mid - 4)
        compare(replacer.input2.cells.cols,w - mid - 3)
    })
    await section("starting with a search text focuses the replacer", async function ()
    {
        ;[main] = await fixture('ked-replacer-focus',{'main.kode':'if a\n'})
        await replacer.show('if')
        compare(replacer.input2.hasFocus(),true)
        compare(replacer.input.hasFocus(),false)
    })
    await section("starting without a search text focuses the search", async function ()
    {
        teardown()
        setup({layout:[0,0,80,22],hide:'mapscr',lines:['']})
        await replacer.show('')
        compare(replacer.input.hasFocus(),true)
        compare(replacer.input2.hasFocus(),false)
    })
    await section("tab switches between search and replacement", async function ()
    {
        ;[main] = await fixture('ked-replacer-tab',{'main.kode':'if a\n'})
        await replacer.show('if')
        compare(replacer.input2.hasFocus(),true)
        key('tab')
        compare(replacer.input.hasFocus(),true)
        compare(replacer.input2.hasFocus(),false)
        key('tab')
        compare(replacer.input.hasFocus(),false)
        compare(replacer.input2.hasFocus(),true)
        key('shift+tab')
        compare(replacer.input.hasFocus(),true)
        compare(replacer.input2.hasFocus(),false)
        key('shift+tab')
        compare(replacer.input.hasFocus(),false)
        compare(replacer.input2.hasFocus(),true)
    })
    await section("typing goes into the focused replacement field", async function ()
    {
        ;[main] = await fixture('ked-replacer-type',{'main.kode':'if a\n'})
        await replacer.show('if')
        var list1 = ['x','x']
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            ch = list1[_b_]
            key(ch,ch)
        }
        compare(replacer.input2.current(),'xx')
        compare(replacer.input.current(),'if')
    })
    await section("file separators are laid out and drawn", async function ()
    {
        ;[main] = await fixture('ked-replacer-separators',{'main.kode':'if a\n'})
        await replacer.show('if')
        replacer.arrange()
        compare(replacer.sfils.length,1)
        var list2 = _k_.list(replacer.sfils)
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            sfil = list2[_c_]
            compare(sfil.cells.cols,replacer.choices.cells.cols)
            compare(sfil.cells.rows,1)
        }
        replacer.draw()
        row = ked.screen.row(replacer.sfils[0].cells.y)
        compare(row.includes('main.kode'),true)
    })
    await section("file headers show checkmarks, space toggles them", async function ()
    {
        ;[main] = await fixture('ked-replacer-exclude',{'main.kode':'if a\nif b\n'})
        await replacer.show('if')
        compare(replacer.sfils.length,1)
        compare(replacer.sfils[0].marker,'✔')
        compare(replacer.choices.items[replacer.sfils[0].lineIndex].line,'✔')
        compare(replacer.choices.items.length,5)
        replacer.draw()
        row = ked.screen.row(replacer.sfils[0].cells.y)
        compare(row.includes('✔'),true)
        choice = replacer.choices.items[replacer.sfils[0].lineIndex]
        await replacer.onChoicesAction('space',choice)
        compare(replacer.sfils.length,1)
        compare(replacer.sfils[0].excluded,true)
        compare(replacer.sfils[0].marker,'✘')
        compare(replacer.choices.items[replacer.sfils[0].lineIndex].line,'✘')
        compare(replacer.choices.items.length,2)
        replacer.draw()
        row = ked.screen.row(replacer.sfils[0].cells.y)
        compare(row.includes('✘'),true)
        choice = replacer.choices.items[replacer.sfils[0].lineIndex]
        await replacer.onChoicesAction('space',choice)
        compare(replacer.sfils[0].excluded,false)
        compare(replacer.sfils[0].marker,'✔')
        compare(replacer.choices.items.length,5)
    })
    await section("replacing skips excluded files and lines", async function ()
    {
        ;[main,other] = await fixture('ked-replacer-submit',{'main.kode':'if if\nif b\nif c\n','other.kode':'if d\n'})
        await replacer.show('if')
        mainHandler = null
        otherHandler = null
        var list3 = _k_.list(replacer.sfils)
        for (var _d_ = 0; _d_ < list3.length; _d_++)
        {
            sfil = list3[_d_]
            if (sfil.path === main)
            {
                mainHandler = sfil
            }
            if (sfil.path === other)
            {
                otherHandler = sfil
            }
        }
        compare((mainHandler !== null),true)
        compare((otherHandler !== null),true)
        lineItem = null
        var list4 = _k_.list(mainHandler.resultItems)
        for (var _e_ = 0; _e_ < list4.length; _e_++)
        {
            item = list4[_e_]
            if (item.row === 1)
            {
                lineItem = item
                break
            }
        }
        compare((lineItem !== null),true)
        replacer.choices.select(replacer.choices.items.indexOf,lineItem)
        await replacer.onChoicesAction('space',lineItem)
        await replacer.onChoicesAction('space',otherHandler.headerItem)
        logLines = []
        keep = console.log
        console.log = function (...args)
        {
            return logLines.push(args.join(' '))
        }
        await replacer.onInput2Action('submit','X')
        console.log = keep
        compare(fs.readFileSync(main,'utf8'),'X X\nif b\nX c\n')
        compare(fs.readFileSync(other,'utf8'),'if d\n')
        compare(replacer.visible(),false)
    })
    await section("showing the replacer again resets exclusions", async function ()
    {
        ;[main] = await fixture('ked-replacer-reset',{'main.kode':'if a\nif b\n'},{high:16})
        await replacer.show('if')
        oldHandler = replacer.sfils[0]
        choice = replacer.choices.items[oldHandler.lineIndex]
        await replacer.onChoicesAction('space',choice)
        compare(replacer.sfils[0].excluded,true)
        compare(replacer.excludedPaths[main],true)
        await replacer.show('if')
        compare(replacer.sfils.length,1)
        compare((replacer.sfils[0] !== oldHandler),true)
        compare(replacer.sfils[0].excluded,false)
        compare(replacer.sfils[0].marker,'✔')
        compare(replacer.isExcluded(main),false)
        compare(replacer.choices.items.length,5)
    })
    await section("toggling a file keeps the file order and the view", async function ()
    {
        files = {}
        for (i = 0; i < 10; i++)
        {
            files[`file${i}.kode`] = `if ${i}a\nif ${i}b\n`
        }
        ;[main] = all = await fixture('ked-replacer-order',files,{high:16})
        paths = all
        await replacer.show('if')
        order = replacer.sfils.map(function (sfil)
        {
            return sfil.path
        })
        replacer.choices.state.setView([0,8])
        replacer.choices.select(replacer.sfils[2].lineIndex)
        replacer.choices.grabFocus()
        ked.draw()
        view = replacer.choices.state.s.view.slice()
        scroll = replacer.choices.state.s.scrollOffset
        await replacer.onChoicesAction('space',replacer.choices.current())
        compare(replacer.sfils.map(function (sfil)
        {
            return sfil.path
        }),order)
        compare(replacer.choices.state.s.view,view)
        compare(replacer.choices.state.s.scrollOffset,scroll)
        compare(replacer.choices.current().line,'✘')
        compare(replacer.choices.current().path,paths[2])
    })
    await section("space on a result line excludes it", async function ()
    {
        ;[main] = await fixture('ked-replacer-line-exclude',{'main.kode':'if a\nif b\nif c\n'})
        await replacer.show('if')
        lineIndex = null
        lineItem = null
        var list5 = _k_.list(replacer.choices.items)
        for (idx = 0; idx < list5.length; idx++)
        {
            item = list5[idx]
            if (_k_.isNum(item.row) && item.type !== 'file')
            {
                lineIndex = idx
                lineItem = item
                break
            }
        }
        compare((lineItem !== null),true)
        replacer.choices.select(lineIndex)
        await replacer.onChoicesAction('space',lineItem)
        compare(lineItem.excluded,true)
        compare(replacer.visible(),true)
        compare(replacer.lineno(lineIndex).includes('✘'),true)
        await replacer.onChoicesAction('space',lineItem)
        compare(lineItem.excluded,false)
        compare(replacer.lineno(lineIndex).includes('✘'),false)
    })
    await section("excluding a line moves focus to the next result line", async function ()
    {
        ;[main] = await fixture('ked-replacer-line-repeat',{'main.kode':'if a\nif b\nif c\n'})
        await replacer.show('if')
        lineIndices = []
        var list6 = _k_.list(replacer.choices.items)
        for (idx = 0; idx < list6.length; idx++)
        {
            item = list6[idx]
            if (_k_.isNum(item.row) && item.type !== 'file')
            {
                lineIndices.push(idx)
            }
        }
        compare(lineIndices.length,3)
        replacer.choices.select(lineIndices[0])
        choice = replacer.choices.current()
        await replacer.onChoicesAction('space',choice)
        compare(choice.excluded,true)
        compare(replacer.choices.currentIndex(),lineIndices[1])
        second = replacer.choices.current()
        await replacer.onChoicesAction('space',second)
        compare(second.excluded,true)
        compare(replacer.choices.currentIndex(),lineIndices[2])
        third = replacer.choices.current()
        await replacer.onChoicesAction('space',third)
        compare(third.excluded,true)
        compare(replacer.choices.currentIndex(),lineIndices[2])
    })
    await section("included and excluded markers use theme colors", async function ()
    {
        ;[main] = await fixture('ked-replacer-theme',{'main.kode':'if a\nif b\n'},{high:16})
        await replacer.show('if')
        replacer.draw()
        markerX = replacer.choices.gutter.cells.x + replacer.choices.gutter.cells.cols - 2
        headerY = replacer.sfils[0].cells.y
        compare(ked.screen.get_fg(markerX,headerY),theme.replacer.included)
        lineItem = null
        var list7 = _k_.list(replacer.sfils[0].resultItems)
        for (var _11_ = 0; _11_ < list7.length; _11_++)
        {
            item = list7[_11_]
            if (_k_.isNum(item.row))
            {
                lineItem = item
                break
            }
        }
        compare((lineItem !== null),true)
        lineIndex = replacer.choices.items.indexOf(lineItem)
        lineY = replacer.choices.cells.y - replacer.choices.state.s.view[1] + lineIndex
        replacer.choices.select(lineIndex)
        await replacer.onChoicesAction('space',lineItem)
        replacer.draw()
        markerX = replacer.choices.gutter.cells.x + replacer.choices.gutter.cells.cols - 2
        compare(ked.screen.get_fg(markerX,lineY),theme.replacer.excluded)
        await replacer.onChoicesAction('space',replacer.sfils[0].headerItem)
        replacer.draw()
        markerX = replacer.choices.gutter.cells.x + replacer.choices.gutter.cells.cols - 2
        headerY = replacer.sfils[0].cells.y
        compare(ked.screen.get_fg(markerX,headerY),theme.replacer.excluded)
    })
    await section("clicking toggles exclusion and keeps the replacer", async function ()
    {
        ;[main] = await fixture('ked-replacer-click',{'main.kode':'if a\nif b\n'},{high:16})
        await replacer.show('if')
        await replacer.onChoicesAction('click',replacer.sfils[0].headerItem)
        compare(replacer.sfils[0].excluded,true)
        compare(replacer.visible(),true)
        await replacer.onChoicesAction('click',replacer.sfils[0].headerItem)
        compare(replacer.sfils[0].excluded,false)
        compare(replacer.visible(),true)
        lineItem = null
        var list8 = _k_.list(replacer.sfils[0].resultItems)
        for (var _12_ = 0; _12_ < list8.length; _12_++)
        {
            item = list8[_12_]
            if (_k_.isNum(item.row))
            {
                lineItem = item
                break
            }
        }
        compare((lineItem !== null),true)
        await replacer.onChoicesAction('click',lineItem)
        compare(lineItem.excluded,true)
        compare(replacer.visible(),true)
    })
}
toExport["replacer"]._section_ = true
toExport["kacher"] = async function ()
{
    await section("caches the text of a file", async function ()
    {
        root = slash.path(tmp,'ked-kacher-cache')
        file = slash.path(root,'a.kode')
        fs.mkdirSync(root,{recursive:true})
        fs.writeFileSync(file,'alpha')
        text = await kacher.getText(file)
        compare(text,'alpha')
        fs.writeFileSync(file,'beta')
        text = await kacher.getText(file)
        compare(text,'alpha')
    })
    await section("invalidates cached text on file change", async function ()
    {
        root = slash.path(tmp,'ked-kacher-change')
        file = slash.path(root,'a.kode')
        fs.mkdirSync(root,{recursive:true})
        fs.writeFileSync(file,'alpha')
        text = await kacher.getText(file)
        compare(text,'alpha')
        fs.writeFileSync(file,'beta')
        post.emit('file.change',{path:file,change:'modify'})
        text = await kacher.getText(file)
        compare(text,'beta')
    })
    await section("renames invalidate the old path", async function ()
    {
        root = slash.path(tmp,'ked-kacher-rename')
        oldFile = slash.path(root,'old.kode')
        newFile = slash.path(root,'new.kode')
        fs.mkdirSync(root,{recursive:true})
        fs.writeFileSync(oldFile,'alpha')
        text = await kacher.getText(oldFile)
        compare(text,'alpha')
        fs.renameSync(oldFile,newFile)
        post.emit('file.change',{path:newFile,oldPath:oldFile,change:'rename'})
        fs.writeFileSync(oldFile,'beta')
        text = await kacher.getText(oldFile)
        compare(text,'beta')
    })
    await section("deletes invalidate the old path", async function ()
    {
        root = slash.path(tmp,'ked-kacher-delete')
        file = slash.path(root,'a.kode')
        fs.mkdirSync(root,{recursive:true})
        fs.writeFileSync(file,'alpha')
        text = await kacher.getText(file)
        compare(text,'alpha')
        fs.rmSync(file)
        post.emit('file.change',{path:file,change:'delete'})
        fs.writeFileSync(file,'beta')
        text = await kacher.getText(file)
        compare(text,'beta')
    })
    await section("folder renames invalidate cached paths below it", async function ()
    {
        root = slash.path(tmp,'ked-kacher-folder-rename')
        oldDir = slash.path(root,'old')
        newDir = slash.path(root,'new')
        oldFile = slash.path(oldDir,'a.kode')
        newFile = slash.path(newDir,'a.kode')
        fs.mkdirSync(oldDir,{recursive:true})
        fs.writeFileSync(oldFile,'alpha')
        text = await kacher.getText(oldFile)
        compare(text,'alpha')
        fs.renameSync(oldDir,newDir)
        post.emit('file.change',{path:newDir,oldPath:oldDir,change:'rename'})
        fs.mkdirSync(oldDir,{recursive:true})
        fs.writeFileSync(oldFile,'beta')
        text = await kacher.getText(oldFile)
        compare(text,'beta')
        teardown()
    })
}
toExport["kacher"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2VhcmNoLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L3NlYXJjaC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFJLFNBQUE7O09BQ00sVUFBQTtJQUFNO0lBQUs7SUFBTTs7T0FDWCxjQUFUO09BQWlCLGFBQWpCOztPQUNTLFlBQVQ7O09BQ1MsYUFBVDtPQUFnQixhQUFoQjs7QUFFUCxTQUFXLElBQUk7QUFDZixRQUFXLE9BQU87QUFDbEIsV0FBVyxJQUFJO0FBQ2YsV0FBVyxJQUFJOztTQUVmLEtBQU0sT0FBTSxPQUFLOztXQUFNLFNBQVMsTUFBTSxPQUFNLEtBQUssUUFBUSxNQUFNLE1BQU0sS0FBSzs7QUFFMUUsTUFBTyxLQUFLO0FBQ1o7O1NBRUE7O0lBQ0ksU0FBUztJQUNULFNBQVM7YUFDVCxLQUFLLHlCQUFMLEtBQUs7V0FDTCxLQUFLLFVBQVU7OztlQUVuQixTQUFVLE1BQUssT0FBTTs7OztJQUNqQjtJQUNBLElBQUksaUJBQUosSUFBSSwwQkFBUTtJQUNaLE9BQU8sTUFBTSxLQUFLLElBQUk7SUFDdEIsR0FBRyxVQUFVLE1BQUssVUFBVTtJQUM1QixHQUFHLGNBQWMsTUFBTSxLQUFLLEtBQUssZ0JBQWdCO0lBQ2pEO1NBQ0ksUUFBYTs7UUFBUixPQUFRO1FBQ2IsT0FBTyxNQUFNLEtBQUssS0FBSztRQUN2QixHQUFHLGNBQWMsS0FBSztlQUNmLE9BQU8sU0FBUztRQUN2QixNQUFNLEtBQUs7O1dBQ1IsT0FBTyxTQUFTO0lBQ3ZCLE9BQU8sTUFBTTtJQUNiLGNBQWUsT0FBTztJQUN0QixZQUFlLElBQUk7SUFDbkIsSUFBSSxjQUFjO0lBQ2xCLE9BQU8sUUFDSCxTQUFTLFNBQVMsR0FBRyxXQUNyQixzQkFBdUI7SUFDM0IsS0FBSzs7UUFDRCxPQUFPLE9BQU87ZUFDZCxJQUFJLGNBQWM7O1VBQ3BCLE9BQU8sTUFBTTtJQUNmLE9BQU0sUUFBUSxFQUFFLEVBQUUsR0FBRyxJQUFJLE1BQU0sS0FBSztXQUNwQzs7Ozs7O1VBTUssS0FBSyxlQUFXLFFBQVEsdUJBQXVCLFlBQVksU0FBUyxhQUFhO1FBRWxGLGNBQWM7UUFDZCxTQUFTLFNBQVMsUUFBUTtRQUMxQixTQUFTLFFBQVEsbUJBQVUsT0FBTTs7WUFDN0IsZUFBZTttQkFDZixPQUFPLEtBQUssU0FBUyxRQUFRLE1BQU07O2NBRXJDLFNBQVMsS0FBSztRQUVoQixTQUFTLFFBQVEsU0FBUztRQUVILFFBQXZCLFlBQXlCO1FBQ0YsUUFBdkIsU0FBUyxNQUFNLE9BQVU7UUFDaUMsUUFBMUQsU0FBUyxNQUFNLGNBQUs7O21CQUFNLEVBQUU7V0FBVyxlQUFNLEdBQUU7O21CQUFNLElBQUU7WUFBTSxFQUFFO1FBQ2pDLFFBQTlCLFNBQVMsUUFBUSxNQUFNLE9BQVM7Ozs7UUFJaEM7YUFDSSxJQUFLLE9BQUk7O1lBQUksYUFBYSxZQUFZOztVQUV6QyxjQUFVLFFBQVEseUJBQXlCLE9BQU0sS0FBSztRQUV2RDtRQUNBLFNBQVMsU0FBUyxRQUFRO1FBQzFCLFNBQVMsUUFBUSxtQkFBVSxPQUFNOztZQUM3QixRQUFRLEtBQUssTUFBTTttQkFDbkIsT0FBTyxLQUFLLFNBQVMsUUFBUSxNQUFNOztjQUVyQyxTQUFTLEtBQUs7UUFFaEIsU0FBUyxRQUFRLFNBQVM7UUFFbEIsUUFBUixTQUFXLEdBQUc7UUFDUSxRQUF0QixTQUFTLE1BQU0sT0FBUztRQUNrQyxRQUExRCxTQUFTLE1BQU0sY0FBSzs7bUJBQU0sRUFBRTtXQUFXLGVBQU0sR0FBRTs7bUJBQU0sSUFBRTtZQUFNLEVBQUUsRUFBRSxFQUFFLEdBQUc7UUFDeEMsUUFBOUIsU0FBUyxRQUFRLE1BQU0sT0FBUzs7OztRQUloQzthQUNJLElBQUssT0FBSTs7WUFDVDtpQkFDSSxJQUFLLE9BQUk7O2dCQUFLLE1BQU0sS0FBSzs7WUFDN0IsTUFBTSxLQUFLO1lBQ1gsYUFBYSxZQUFZLE1BQU0sS0FBSzs7VUFFdkMsY0FBVSxRQUFRLHNCQUFzQixPQUFNLEtBQUs7UUFFcEQ7UUFDQSxZQUFZLFNBQVM7UUFDckIsU0FBUyx1Q0FBOEI7O1lBQ25DLFVBQVUsS0FBSyxTQUFTO1lBQ3hCLFNBQVM7bUJBQ1QsT0FBTyxLQUFLLFNBQVMsUUFBUSxPQUFPLE1BQU07O2NBRTVDLFNBQVMsS0FBSztRQUVoQixTQUFTLDZCQUE2QjtRQUUvQixRQUFQLFFBQVUsRUFBRTtRQUN1QixRQUFuQyxTQUFTLFFBQVEsT0FBTyxNQUFNLEtBQU87Ozs7UUFJckM7YUFDSSxJQUFLLE9BQUk7O1lBQUksYUFBYSxZQUFZOztVQUV6QyxjQUFVLFFBQVEsdUJBQXVCO2NBRXhDLFNBQVMsS0FBSztRQUVnQixRQUFoQyxTQUFTLFFBQVEsZUFBaUI7UUFFRixRQUFoQyxTQUFTLHVCQUF5QjtRQUNGLFFBQWhDLFNBQVMsUUFBUSxlQUFpQjtRQUNELFFBQWpDLFNBQVMsUUFBUSxNQUFNLEVBQUUsS0FBSyxHQUFLO1FBRUgsUUFBaEMsU0FBUyx1QkFBeUI7UUFDRixRQUFoQyxTQUFTLFFBQVEsZUFBaUI7UUFDRCxRQUFqQyxTQUFTLFFBQVEsTUFBTSxFQUFFLEtBQUssR0FBSztRQUVILFFBQWhDLFNBQVMsdUJBQXlCO1FBQ0YsUUFBaEMsU0FBUyxRQUFRLGVBQWlCO1FBQ0QsUUFBakMsU0FBUyxRQUFRLE1BQU0sRUFBRSxLQUFLLEdBQUs7UUFFSCxRQUFoQyxTQUFTLHVCQUF5QjtRQUNGLFFBQWhDLFNBQVMsUUFBUSxlQUFpQjtRQUNELFFBQWpDLFNBQVMsUUFBUSxNQUFNLEVBQUUsS0FBSyxHQUFLOzs7O1VBSWxDLGNBQVUsUUFBUSxvQkFBb0IsWUFBWSxvQ0FBb0MsYUFBYTtRQUVwRyxpQkFBUSxPQUFNLE9BQUs7O21CQUFPLFNBQVMsTUFBTSxPQUFNLEtBQUssUUFBUSxNQUFNLE1BQU0sS0FBSzs7Y0FFM0UsU0FBUyxLQUFLO1FBRWhCLG1CQUFVOzttQkFBTSxTQUFTLFFBQVEsTUFBTSxHQUFHOztRQUVoQixRQUExQixTQUFTLE1BQU0sV0FBYTtRQUU1QixrQkFBUzs7OzsrQkFBVyxNQUFNLHFDQUFnQixjQUFLOzt1QkFBTSxFQUFFOzs7UUFFdkQsU0FBUztRQUNjLFFBQXZCLE1BQU0sU0FBUyxRQUFXLFVBQVU7UUFDYixRQUF2QixNQUFNLFNBQVM7UUFFZixTQUFTLFFBQVEsT0FBTztRQUN4QixTQUFTLE1BQU07UUFDZixTQUFTO1FBQ2EsUUFBdEIsTUFBTSxTQUFTLFFBQVUsWUFBWTtRQUVyQyxTQUFTLFFBQVEsT0FBTztRQUN4QixTQUFTLE1BQU07UUFFZixLQUFLO1FBQ3NCLFFBQTNCLFNBQVMsT0FBTyxXQUFhO29CQUVQLElBQUk7OztZQUFYO1lBQWYsS0FBSyxHQUFHOztRQUVSLFNBQVM7UUFDYyxRQUF2QixNQUFNLFNBQVMsU0FBVztRQUVBLFFBQTFCLFNBQVMsT0FBTyxVQUFZO1FBQ29CLFFBQWhELFNBQVMsVUFBVSxjQUFLOzttQkFBTSxPQUFPLEdBQUc7WUFBVztRQUNKLFFBQS9DLE9BQU8sU0FBUyxRQUFRLGdCQUFnQixPQUFTO1FBQ3RCLFFBQTNCLFNBQVMsT0FBTyxXQUFhO1FBRTdCLEtBQUs7UUFDTCxLQUFLO1FBQ0wsS0FBSyxJQUFJO1FBQ1QsS0FBSyxJQUFJO1FBRXVDLFFBQWhELFNBQVMsVUFBVSxjQUFLOzttQkFBTSxPQUFPLEdBQUc7WUFBVyxXQUFXO1FBQ2YsUUFBL0MsT0FBTyxTQUFTLFFBQVEsZ0JBQWdCLE9BQVM7UUFFakQsS0FBSztRQUMwQyxRQUEvQyxPQUFPLFNBQVMsUUFBUSxnQkFBZ0IsT0FBUztRQUN0QixRQUEzQixTQUFTLE9BQU8sV0FBYTtRQUU3QixLQUFLO1FBQzBDLFFBQS9DLE9BQU8sU0FBUyxRQUFRLGdCQUFnQixPQUFTO1FBRWpELEtBQUs7UUFDMEMsUUFBL0MsT0FBTyxTQUFTLFFBQVEsZ0JBQWdCLE9BQVM7UUFFakQsS0FBSztRQUN1QixRQUE1QixTQUFTLFFBQVEsV0FBYTtRQUVJLFFBQWxDLFNBQVMsTUFBTSxNQUFNLFlBQWU7UUFDRixRQUFsQyxTQUFTLE9BQU8sTUFBTSxZQUFjO1FBRXBDLFNBQVM7Y0FDUCxTQUFTLEtBQUs7UUFDVSxRQUExQixTQUFTLE9BQU8sVUFBWTtRQUU1QixLQUFLO1FBQ0wsS0FBSyxJQUFJO2NBQ1AsU0FBUyxLQUFLO1FBQ1UsUUFBMUIsU0FBUyxPQUFPLFVBQVk7Ozs7Ozs7O1VBTTNCLGNBQVUsUUFBUSxzQkFBc0IsWUFBWTtjQUVuRCxTQUFTLEtBQUs7VUFFZixFQUFFLEVBQUUsRUFBRSxLQUFLLFNBQVM7UUFDckIsZUFBVSxJQUFFO1FBRXFCLFFBQWpDLFNBQVMsTUFBTSxNQUFNLEVBQWMsSUFBRTtRQUNWLFFBQTNCLFNBQVMsT0FBTyxNQUFNLEVBQU8sSUFBRSxNQUFJO1FBQ0YsUUFBakMsU0FBUyxNQUFNLE1BQU0sRUFBYyxJQUFFO1FBQ1YsUUFBM0IsU0FBUyxPQUFPLE1BQU0sRUFBTyxJQUFFO1FBQ0UsUUFBakMsU0FBUyxNQUFNLE1BQU0sS0FBYyxNQUFJO1FBQ1osUUFBM0IsU0FBUyxPQUFPLE1BQU0sS0FBTyxJQUFFLE1BQUk7Ozs7VUFJbEMsY0FBVSxRQUFRLHNCQUFzQixZQUFZO2NBRW5ELFNBQVMsS0FBSztRQUVXLFFBQTNCLFNBQVMsT0FBTyxXQUFhO1FBQ0ksUUFBakMsU0FBUyxNQUFNLFdBQW9COzs7O1FBSW5DO1FBQ0EsT0FBTSxRQUFRLEVBQUUsRUFBRSxHQUFHLElBQUksS0FBSyxTQUFTLE9BQU87Y0FFNUMsU0FBUyxLQUFLO1FBRWlCLFFBQWpDLFNBQVMsTUFBTSxXQUFvQjtRQUNSLFFBQTNCLFNBQVMsT0FBTyxXQUFhOzs7O1VBSTVCLGNBQVUsUUFBUSxvQkFBb0IsWUFBWTtjQUVqRCxTQUFTLEtBQUs7UUFFVyxRQUEzQixTQUFTLE9BQU8sV0FBYTtRQUU3QixJQUFJO1FBQzZCLFFBQWpDLFNBQVMsTUFBTSxXQUFvQjtRQUNSLFFBQTNCLFNBQVMsT0FBTyxXQUFhO1FBRTdCLElBQUk7UUFDNkIsUUFBakMsU0FBUyxNQUFNLFdBQW9CO1FBQ1IsUUFBM0IsU0FBUyxPQUFPLFdBQWE7UUFFN0IsSUFBSTtRQUM2QixRQUFqQyxTQUFTLE1BQU0sV0FBb0I7UUFDUixRQUEzQixTQUFTLE9BQU8sV0FBYTtRQUU3QixJQUFJO1FBQzZCLFFBQWpDLFNBQVMsTUFBTSxXQUFvQjtRQUNSLFFBQTNCLFNBQVMsT0FBTyxXQUFhOzs7O1VBSTVCLGNBQVUsUUFBUSxxQkFBcUIsWUFBWTtjQUVsRCxTQUFTLEtBQUs7cUJBRUssSUFBSTs7O1lBQVg7WUFBZCxJQUFJLEdBQUc7O1FBRW1CLFFBQTFCLFNBQVMsT0FBTyxVQUFZO1FBQ0ksUUFBaEMsU0FBUyxNQUFNLFVBQW1COzs7O1VBSWpDLGNBQVUsUUFBUSwyQkFBMkIsWUFBWTtjQUV4RCxTQUFTLEtBQUs7UUFFaEIsU0FBUztRQUVhLFFBQXRCLFNBQVMsTUFBTSxPQUFTOzZCQUVaLFNBQVM7OztZQUFqQjtZQUNnQixRQUFoQixLQUFLLE1BQU0sS0FBTyxTQUFTLFFBQVEsTUFBTTtZQUN6QixRQUFoQixLQUFLLE1BQU0sS0FBTzs7UUFFdEIsU0FBUztRQUVULE1BQU0sSUFBSSxPQUFPLElBQUksU0FBUyxNQUFNLEdBQUcsTUFBTTtRQUNwQixRQUF6QixJQUFJLFNBQVMsYUFBYzs7OztVQUkxQixjQUFVLFFBQVEsd0JBQXdCLFlBQVk7Y0FFckQsU0FBUyxLQUFLO1FBRU0sUUFBdEIsU0FBUyxNQUFNLE9BQVM7UUFDQyxRQUF6QixTQUFTLE1BQU0sR0FBRyxPQUFTO1FBQzhCLFFBQXpELFNBQVMsUUFBUSxNQUFNLFNBQVMsTUFBTSxHQUFHLFdBQVcsS0FBTztRQUM3QixRQUE5QixTQUFTLFFBQVEsTUFBTSxPQUFTO1FBRWhDLFNBQVM7UUFFVCxNQUFNLElBQUksT0FBTyxJQUFJLFNBQVMsTUFBTSxHQUFHLE1BQU07UUFDNUIsUUFBakIsSUFBSSxTQUFTLEtBQU07UUFFbkIsU0FBUyxTQUFTLFFBQVEsTUFBTSxTQUFTLE1BQU0sR0FBRztjQUVoRCxTQUFTLGdCQUFnQixRQUFRO1FBRWIsUUFBdEIsU0FBUyxNQUFNLE9BQVM7UUFDRyxRQUEzQixTQUFTLE1BQU0sR0FBRyxTQUFXO1FBQ0osUUFBekIsU0FBUyxNQUFNLEdBQUcsT0FBUztRQUM4QixRQUF6RCxTQUFTLFFBQVEsTUFBTSxTQUFTLE1BQU0sR0FBRyxXQUFXLEtBQU87UUFDN0IsUUFBOUIsU0FBUyxRQUFRLE1BQU0sT0FBUztRQUVoQyxTQUFTO1FBRVQsTUFBTSxJQUFJLE9BQU8sSUFBSSxTQUFTLE1BQU0sR0FBRyxNQUFNO1FBQzVCLFFBQWpCLElBQUksU0FBUyxLQUFNO1FBRW5CLFNBQVMsU0FBUyxRQUFRLE1BQU0sU0FBUyxNQUFNLEdBQUc7Y0FFaEQsU0FBUyxnQkFBZ0IsUUFBUTtRQUVSLFFBQTNCLFNBQVMsTUFBTSxHQUFHLFNBQVc7UUFDSixRQUF6QixTQUFTLE1BQU0sR0FBRyxPQUFTO1FBQ0csUUFBOUIsU0FBUyxRQUFRLE1BQU0sT0FBUzs7OztVQUkvQixLQUFLLGVBQVcsUUFBUSx1QkFBdUIsWUFBWSxzQkFBc0IsYUFBYTtjQUU3RixTQUFTLEtBQUs7UUFFaEIsY0FBZTtRQUNmLGVBQWU7NkJBRUgsU0FBUzs7O1lBQWpCO2dCQUNHLEtBQUssU0FBUTs7Z0JBQU8sY0FBZTs7Z0JBQ25DLEtBQUssU0FBUTs7Z0JBQVEsZUFBZTs7O1FBRXBCLFNBQXRCLGdCQUFlLE1BQVM7UUFDRixTQUF0QixpQkFBZ0IsTUFBUTtRQUV6QixXQUFXOzZCQUVDLFlBQVk7OztZQUFwQjtnQkFDRyxLQUFLLFFBQU87O2dCQUNYLFdBQVc7Z0JBQ1g7OztRQUVXLFNBQWxCLGFBQVksTUFBUTtRQUVyQixTQUFTLFFBQVEsT0FBTyxTQUFTLFFBQVEsTUFBTSxRQUFRO2NBRXJELFNBQVMsZ0JBQWdCLFFBQVE7Y0FFakMsU0FBUyxnQkFBZ0IsUUFBUSxhQUFhO1FBRWhEO1FBQ0EsT0FBVyxRQUFRO1FBQ25CLFFBQVEsZ0JBQU87O21CQUFZLFNBQVMsS0FBSyxLQUFLLEtBQUs7O2NBRWpELFNBQVMsZUFBZSxTQUFTO1FBRW5DLFFBQVEsTUFBTTtRQUVnQixRQUE5QixHQUFHLGFBQWEsS0FBSyxRQUFXO1FBQ0YsUUFBOUIsR0FBRyxhQUFhLE1BQU0sUUFBVTtRQUNiLFFBQW5CLFNBQVMsVUFBWTs7OztVQUlwQixjQUFVLFFBQVEsc0JBQXNCLFlBQVksaUJBQWdCLEtBQUs7Y0FFeEUsU0FBUyxLQUFLO1FBRWhCLGFBQWEsU0FBUyxNQUFNO1FBQzVCLFNBQWEsU0FBUyxRQUFRLE1BQU0sV0FBVztjQUU3QyxTQUFTLGdCQUFnQixRQUFRO1FBRVIsUUFBM0IsU0FBUyxNQUFNLEdBQUcsU0FBVztRQUNBLFFBQTdCLFNBQVMsY0FBYyxNQUFRO2NBRTdCLFNBQVMsS0FBSztRQUVNLFFBQXRCLFNBQVMsTUFBTSxPQUFTO1FBQ1UsU0FBakMsU0FBUyxNQUFNLE9BQU0sWUFBYztRQUNULFFBQTNCLFNBQVMsTUFBTSxHQUFHLFNBQVc7UUFDSixRQUF6QixTQUFTLE1BQU0sR0FBRyxPQUFTO1FBQ0QsUUFBMUIsU0FBUyxXQUFXLE1BQVE7UUFDRSxRQUE5QixTQUFTLFFBQVEsTUFBTSxPQUFTOzs7O1FBSWhDO2FBQ0ksSUFBSyxPQUFJOztZQUFLLGFBQWEsa0JBQWtCLFVBQVU7O1VBRTFELFFBQVEsWUFBUSxRQUFRLHFCQUFxQixPQUFNLEtBQUs7UUFDekQsUUFBUTtjQUVOLFNBQVMsS0FBSztRQUVoQixRQUFRLFNBQVMsTUFBTSxjQUFLOzttQkFBUyxLQUFLOztRQUUxQyxTQUFTLFFBQVEsTUFBTSxTQUFTLEVBQUU7UUFDbEMsU0FBUyxRQUFRLE9BQU8sU0FBUyxNQUFNLEdBQUc7UUFDMUMsU0FBUyxRQUFRO1FBQ2pCLElBQUk7UUFFSixPQUFTLFNBQVMsUUFBUSxNQUFNLEVBQUUsS0FBSztRQUN2QyxTQUFTLFNBQVMsUUFBUSxNQUFNLEVBQUU7Y0FFaEMsU0FBUyxnQkFBZ0IsUUFBUSxTQUFTLFFBQVE7UUFFWixRQUF4QyxTQUFTLE1BQU0sY0FBSzs7bUJBQVMsS0FBSztXQUFRO1FBQ1osUUFBOUIsU0FBUyxRQUFRLE1BQU0sRUFBRSxLQUFPO1FBQ00sUUFBdEMsU0FBUyxRQUFRLE1BQU0sRUFBRSxhQUFlO1FBQ1IsUUFBaEMsU0FBUyxRQUFRLFVBQVUsS0FBTztRQUNGLFFBQWhDLFNBQVMsUUFBUSxVQUFVLEtBQU8sTUFBTTs7OztVQUl2QyxjQUFVLFFBQVEsNkJBQTZCLFlBQVk7Y0FFMUQsU0FBUyxLQUFLO1FBRWhCLFlBQVk7UUFDWixXQUFZOzZCQUVJLFNBQVMsUUFBUTthQUF4Qjs7WUFBTDtnQkFDZSxVQUFaLEtBQUssUUFBZSxLQUFLLFNBQVE7O2dCQUNoQyxZQUFZO2dCQUNaLFdBQVk7Z0JBQ1o7OztRQUVXLFNBQWxCLGFBQVksTUFBUTtRQUVyQixTQUFTLFFBQVEsT0FBTztjQUV0QixTQUFTLGdCQUFnQixRQUFRO1FBRWpCLFFBQWxCLFNBQVMsU0FBVztRQUNELFFBQW5CLFNBQVMsVUFBWTtRQUNvQixRQUF6QyxTQUFTLE9BQU8sV0FBVyxTQUFTLEtBQU87Y0FFekMsU0FBUyxnQkFBZ0IsUUFBUTtRQUVqQixRQUFsQixTQUFTLFNBQVc7UUFDcUIsUUFBekMsU0FBUyxPQUFPLFdBQVcsU0FBUyxLQUFPOzs7O1VBSTFDLGNBQVUsUUFBUSw0QkFBNEIsWUFBWTtjQUV6RCxTQUFTLEtBQUs7UUFFaEI7NkJBRWdCLFNBQVMsUUFBUTthQUF4Qjs7WUFBTDtnQkFDZSxVQUFaLEtBQUssUUFBZSxLQUFLLFNBQVE7O2dCQUNoQyxZQUFZLEtBQUs7OztRQUVOLFFBQW5CLFlBQVksT0FBUztRQUVyQixTQUFTLFFBQVEsT0FBTyxZQUFZO1FBRXBDLFNBQVMsU0FBUyxRQUFRO2NBRXhCLFNBQVMsZ0JBQWdCLFFBQVE7UUFFbkIsUUFBaEIsT0FBTyxTQUFXO1FBQ2MsUUFBaEMsU0FBUyxRQUFRLGVBQWlCLFlBQVk7UUFFOUMsU0FBUyxTQUFTLFFBQVE7Y0FFeEIsU0FBUyxnQkFBZ0IsUUFBUTtRQUVuQixRQUFoQixPQUFPLFNBQVc7UUFDYyxRQUFoQyxTQUFTLFFBQVEsZUFBaUIsWUFBWTtRQUU5QyxRQUFRLFNBQVMsUUFBUTtjQUV2QixTQUFTLGdCQUFnQixRQUFRO1FBRXBCLFFBQWYsTUFBTSxTQUFXO1FBQ2UsUUFBaEMsU0FBUyxRQUFRLGVBQWlCLFlBQVk7Ozs7VUFJN0MsY0FBVSxRQUFRLHNCQUFzQixZQUFZLGlCQUFnQixLQUFLO2NBRXhFLFNBQVMsS0FBSztRQUVoQixTQUFTO1FBRVQsVUFBVSxTQUFTLFFBQVEsT0FBTyxNQUFNLElBQUksU0FBUyxRQUFRLE9BQU8sTUFBTSxPQUFPO1FBQ2pGLFVBQVUsU0FBUyxNQUFNLEdBQUcsTUFBTTtRQUVDLFFBQW5DLElBQUksT0FBTyxPQUFPLFFBQVEsU0FBVyxNQUFNLFNBQVM7UUFFcEQsV0FBVzs2QkFFQyxTQUFTLE1BQU0sR0FBRzs7O1lBQTFCO2dCQUNlLFVBQVosS0FBSzs7Z0JBQ0osV0FBVztnQkFDWDs7O1FBRVcsU0FBbEIsYUFBWSxNQUFRO1FBRXJCLFlBQVksU0FBUyxRQUFRLE1BQU0sUUFBUTtRQUMzQyxRQUFZLFNBQVMsUUFBUSxNQUFNLElBQUksU0FBUyxRQUFRLE1BQU0sRUFBRSxLQUFLLEtBQUs7UUFFMUUsU0FBUyxRQUFRLE9BQU87Y0FFdEIsU0FBUyxnQkFBZ0IsUUFBUTtRQUVuQyxTQUFTO1FBRVQsVUFBVSxTQUFTLFFBQVEsT0FBTyxNQUFNLElBQUksU0FBUyxRQUFRLE9BQU8sTUFBTSxPQUFPO1FBRWhELFFBQWpDLElBQUksT0FBTyxPQUFPLFFBQVEsT0FBUyxNQUFNLFNBQVM7Y0FFaEQsU0FBUyxnQkFBZ0IsUUFBUSxTQUFTLE1BQU0sR0FBRztRQUVyRCxTQUFTO1FBRVQsVUFBVSxTQUFTLFFBQVEsT0FBTyxNQUFNLElBQUksU0FBUyxRQUFRLE9BQU8sTUFBTSxPQUFPO1FBQ2pGLFVBQVUsU0FBUyxNQUFNLEdBQUcsTUFBTTtRQUVDLFFBQW5DLElBQUksT0FBTyxPQUFPLFFBQVEsU0FBVyxNQUFNLFNBQVM7Ozs7VUFJbkQsY0FBVSxRQUFRLHNCQUFzQixZQUFZLGlCQUFnQixLQUFLO2NBRXhFLFNBQVMsS0FBSztjQUVkLFNBQVMsZ0JBQWdCLFFBQVEsU0FBUyxNQUFNLEdBQUc7UUFFMUIsUUFBM0IsU0FBUyxNQUFNLEdBQUcsU0FBVztRQUNWLFFBQW5CLFNBQVMsVUFBWTtjQUVuQixTQUFTLGdCQUFnQixRQUFRLFNBQVMsTUFBTSxHQUFHO1FBRTFCLFFBQTNCLFNBQVMsTUFBTSxHQUFHLFNBQVc7UUFDVixRQUFuQixTQUFTLFVBQVk7UUFFckIsV0FBVzs2QkFFQyxTQUFTLE1BQU0sR0FBRzs7O1lBQTFCO2dCQUNlLFVBQVosS0FBSzs7Z0JBQ0osV0FBVztnQkFDWDs7O1FBRVcsU0FBbEIsYUFBWSxNQUFRO2NBRW5CLFNBQVMsZ0JBQWdCLFFBQVE7UUFFakIsUUFBbEIsU0FBUyxTQUFXO1FBQ0QsUUFBbkIsU0FBUyxVQUFZOzs7Ozs7OztRQU1yQixPQUFPLE1BQU0sS0FBSyxJQUFJO1FBQ3RCLE9BQU8sTUFBTSxLQUFLLEtBQUs7UUFFdkIsR0FBRyxVQUFVLE1BQUssVUFBVTtRQUM1QixHQUFHLGNBQWMsS0FBSztRQUV0QixhQUFRLE9BQU8sUUFBUTtRQUNsQixRQUFMLEtBQU87UUFFUCxHQUFHLGNBQWMsS0FBSztRQUV0QixhQUFRLE9BQU8sUUFBUTtRQUNsQixRQUFMLEtBQU87Ozs7UUFJUCxPQUFPLE1BQU0sS0FBSyxJQUFJO1FBQ3RCLE9BQU8sTUFBTSxLQUFLLEtBQUs7UUFFdkIsR0FBRyxVQUFVLE1BQUssVUFBVTtRQUM1QixHQUFHLGNBQWMsS0FBSztRQUV0QixhQUFRLE9BQU8sUUFBUTtRQUNsQixRQUFMLEtBQU87UUFFUCxHQUFHLGNBQWMsS0FBSztRQUN0QixLQUFLLEtBQUssZUFBYyxLQUFLLEtBQUssT0FBTztRQUV6QyxhQUFRLE9BQU8sUUFBUTtRQUNsQixRQUFMLEtBQU87Ozs7UUFJUCxPQUFPLE1BQU0sS0FBSyxJQUFJO1FBQ3RCLFVBQVUsTUFBTSxLQUFLLEtBQUs7UUFDMUIsVUFBVSxNQUFNLEtBQUssS0FBSztRQUUxQixHQUFHLFVBQVUsTUFBSyxVQUFVO1FBQzVCLEdBQUcsY0FBYyxRQUFRO1FBRXpCLGFBQVEsT0FBTyxRQUFRO1FBQ2xCLFFBQUwsS0FBTztRQUVQLEdBQUcsV0FBVyxRQUFRO1FBQ3RCLEtBQUssS0FBSyxlQUFjLEtBQUssUUFBUSxRQUFRLFFBQVEsT0FBTztRQUU1RCxHQUFHLGNBQWMsUUFBUTtRQUN6QixhQUFRLE9BQU8sUUFBUTtRQUVsQixRQUFMLEtBQU87Ozs7UUFJUCxPQUFPLE1BQU0sS0FBSyxJQUFJO1FBQ3RCLE9BQU8sTUFBTSxLQUFLLEtBQUs7UUFFdkIsR0FBRyxVQUFVLE1BQUssVUFBVTtRQUM1QixHQUFHLGNBQWMsS0FBSztRQUV0QixhQUFRLE9BQU8sUUFBUTtRQUNsQixRQUFMLEtBQU87UUFFUCxHQUFHLE9BQU87UUFDVixLQUFLLEtBQUssZUFBYyxLQUFLLEtBQUssT0FBTztRQUV6QyxHQUFHLGNBQWMsS0FBSztRQUN0QixhQUFRLE9BQU8sUUFBUTtRQUVsQixRQUFMLEtBQU87Ozs7UUFJUCxPQUFPLE1BQU0sS0FBSyxJQUFJO1FBQ3RCLFNBQVMsTUFBTSxLQUFLLEtBQUs7UUFDekIsU0FBUyxNQUFNLEtBQUssS0FBSztRQUN6QixVQUFVLE1BQU0sS0FBSyxPQUFPO1FBQzVCLFVBQVUsTUFBTSxLQUFLLE9BQU87UUFFNUIsR0FBRyxVQUFVLFFBQU8sVUFBVTtRQUM5QixHQUFHLGNBQWMsUUFBUTtRQUV6QixhQUFRLE9BQU8sUUFBUTtRQUNsQixRQUFMLEtBQU87UUFFUCxHQUFHLFdBQVcsT0FBTztRQUNyQixLQUFLLEtBQUssZUFBYyxLQUFLLE9BQU8sUUFBUSxPQUFPLE9BQU87UUFFMUQsR0FBRyxVQUFVLFFBQU8sVUFBVTtRQUM5QixHQUFHLGNBQWMsUUFBUTtRQUN6QixhQUFRLE9BQU8sUUFBUTtRQUVsQixRQUFMLEtBQU87UUFFUCJ9
