var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var all, append, appendCount, appends, ch, choice, editor, file, files, fixture, h, headerY, highlight, i, idx, infos, item, j, keep, key, lineIndex, lineIndices, lineItem, lines, lineY, logLines, main, mainHandler, markerX, mid, newDir, newFile, oldDir, oldFile, oldHandler, open, order, other, otherHandler, paths, replacer, root, row, scroll, searcher, second, setup, sfil, skey, teardown, text, textAt, third, tmp, view, w, widths, x, y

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

key = function (combo, char = '')
{
    return replacer.onKey(combo,{type:'press',combo:combo,char:char})
}
tmp = util.testDir()
open = {}

teardown = function ()
{
    searcher.hide()
    replacer.hide()
    ;(typeof open.restore === "function" ? open.restore() : undefined)
    return open.restore = null
}

fixture = async function (name, files, opt = {})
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2VhcmNoLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L3NlYXJjaC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFJLFNBQUE7O09BQ00sVUFBQTtJQUFNO0lBQUs7SUFBTTs7T0FDWCxjQUFUO09BQWlCLGFBQWpCOztPQUNTLFlBQVQ7O09BQ1MsYUFBVDtPQUFnQixhQUFoQjs7QUFFUCxTQUFXLElBQUk7QUFDZixRQUFXLE9BQU87QUFDbEIsV0FBVyxJQUFJO0FBQ2YsV0FBVyxJQUFJOztBQUVmLGdCQUFNLE9BQU0sT0FBSzs7V0FBTSxTQUFTLE1BQU0sT0FBTSxLQUFLLFFBQVEsTUFBTSxNQUFNLEtBQUs7O0FBRTFFLE1BQU8sS0FBSztBQUNaOztBQUVBOztJQUNJLFNBQVM7SUFDVCxTQUFTO2FBQ1QsS0FBSyx5QkFBTCxLQUFLO1dBQ0wsS0FBSyxVQUFVOzs7QUFFbkIsMEJBQVUsTUFBSyxPQUFNOzs7O0lBQ2pCO0lBQ0EsSUFBSSxpQkFBSixJQUFJLDBCQUFRO0lBQ1osT0FBTyxNQUFNLEtBQUssSUFBSTtJQUN0QixHQUFHLFVBQVUsTUFBSyxVQUFVO0lBQzVCLEdBQUcsY0FBYyxNQUFNLEtBQUssS0FBSyxnQkFBZ0I7SUFDakQ7U0FDSSxRQUFhOztRQUFSLE9BQVE7UUFDYixPQUFPLE1BQU0sS0FBSyxLQUFLO1FBQ3ZCLEdBQUcsY0FBYyxLQUFLO2VBQ2YsT0FBTyxTQUFTO1FBQ3ZCLE1BQU0sS0FBSzs7V0FDUixPQUFPLFNBQVM7SUFDdkIsT0FBTyxNQUFNO0lBQ2IsY0FBZSxPQUFPO0lBQ3RCLFlBQWUsSUFBSTtJQUNuQixJQUFJLGNBQWM7SUFDbEIsT0FBTyxRQUNILFNBQVMsU0FBUyxHQUFHLFdBQ3JCLHNCQUF1QjtJQUMzQixLQUFLOztRQUNELE9BQU8sT0FBTztlQUNkLElBQUksY0FBYzs7VUFDcEIsT0FBTyxNQUFNO0lBQ2YsT0FBTSxRQUFRLEVBQUUsRUFBRSxHQUFHLElBQUksTUFBTSxLQUFLO1dBQ3BDOzs7Ozs7VUFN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
//# sourceURL=../../../kode/ked/test/search.kode
