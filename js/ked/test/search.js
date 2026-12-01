var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var all, append, appendCount, appends, ch, choice, editor, file, files, fixture, h, headerY, highlight, i, idx, item, j, keep, key, lineIndex, lineIndices, lineItem, lines, lineY, logLines, main, mainHandler, markerX, mid, newDir, newFile, oldDir, oldFile, oldHandler, open, order, other, otherHandler, paths, replacer, root, row, scroll, searcher, second, setup, sfil, teardown, text, third, tmp, view, w, widths, x, y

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
    var _22_16_

    searcher.hide()
    replacer.hide()
    ;(typeof open.restore === "function" ? open.restore() : undefined)
    return open.restore = null
}

fixture = async function (name, files, opt = {})
{
    var file, main, path, paths, root, savedConfig, savedFile, savedSession, text, _27_13_

    teardown()
    opt.high = ((_27_13_=opt.high) != null ? _27_13_ : 22)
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
    savedSession = ked.session
    savedFile = ked.currentFile
    ked.session = {get:function (key)
    {
        return main
    },set:function (key, value)
    {
        return null
    }}
    ked.currentFile = main
    config.data = {project:{maxDepth:12,ignore:[]},sourceFileExtensions:['kode']}
    open.restore = function ()
    {
        config.data = savedConfig
        ked.session = savedSession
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
        compare(replacer.replaceInput.cells.x,x + mid + 2)
        compare(replacer.input.cells.y,y + 1)
        compare(replacer.replaceInput.cells.y,y + 1)
        compare(replacer.input.cells.cols,mid - 4)
        compare(replacer.replaceInput.cells.cols,w - mid - 4)
    })
    await section("starting with a search text focuses the replacer", async function ()
    {
        ;[main] = await fixture('ked-replacer-focus',{'main.kode':'if a\n'})
        await replacer.show('if')
        compare(replacer.replaceInput.hasFocus(),true)
        compare(replacer.input.hasFocus(),false)
    })
    await section("starting without a search text focuses the search", async function ()
    {
        teardown()
        setup({layout:[0,0,80,22],hide:'mapscr',lines:['']})
        await replacer.show('')
        compare(replacer.input.hasFocus(),true)
        compare(replacer.replaceInput.hasFocus(),false)
    })
    await section("tab switches between search and replacement", async function ()
    {
        ;[main] = await fixture('ked-replacer-tab',{'main.kode':'if a\n'})
        await replacer.show('if')
        compare(replacer.replaceInput.hasFocus(),true)
        key('tab')
        compare(replacer.input.hasFocus(),true)
        compare(replacer.replaceInput.hasFocus(),false)
        key('tab')
        compare(replacer.input.hasFocus(),false)
        compare(replacer.replaceInput.hasFocus(),true)
        key('shift+tab')
        compare(replacer.input.hasFocus(),true)
        compare(replacer.replaceInput.hasFocus(),false)
        key('shift+tab')
        compare(replacer.input.hasFocus(),false)
        compare(replacer.replaceInput.hasFocus(),true)
    })
    await section("typing goes into the focused replacement field", async function ()
    {
        ;[main] = await fixture('ked-replacer-type',{'main.kode':'if a\n'})
        await replacer.show('if')
        var list = ['x','x']
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            ch = list[_a_]
            key(ch,ch)
        }
        compare(replacer.replaceInput.current(),'xx')
        compare(replacer.input.current(),'if')
    })
    await section("file separators are laid out and drawn", async function ()
    {
        ;[main] = await fixture('ked-replacer-separators',{'main.kode':'if a\n'})
        await replacer.show('if')
        replacer.arrange()
        compare(replacer.sfils.length,1)
        var list1 = _k_.list(replacer.sfils)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            sfil = list1[_b_]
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
        var list2 = _k_.list(replacer.sfils)
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            sfil = list2[_c_]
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
        var list3 = _k_.list(mainHandler.resultItems)
        for (var _d_ = 0; _d_ < list3.length; _d_++)
        {
            item = list3[_d_]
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
        await replacer.onReplaceInputAction('submit','X')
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
        for (i = 0; i < 5; i++)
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
        var list4 = _k_.list(replacer.choices.items)
        for (idx = 0; idx < list4.length; idx++)
        {
            item = list4[idx]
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
        var list5 = _k_.list(replacer.choices.items)
        for (idx = 0; idx < list5.length; idx++)
        {
            item = list5[idx]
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
        var list6 = _k_.list(replacer.sfils[0].resultItems)
        for (var _10_ = 0; _10_ < list6.length; _10_++)
        {
            item = list6[_10_]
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2VhcmNoLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L3NlYXJjaC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFJLFNBQUE7O09BQ00sVUFBQTtJQUFNO0lBQUs7SUFBTTs7T0FDWCxjQUFUO09BQWlCLGFBQWpCOztPQUNTLFlBQVQ7O09BQ1MsYUFBVDtPQUFnQixhQUFoQjs7QUFJUCxTQUFXLElBQUk7QUFDZixRQUFXLE9BQU87QUFDbEIsV0FBVyxJQUFJO0FBQ2YsV0FBVyxJQUFJOztBQUVmLGdCQUFNLE9BQU0sT0FBSzs7V0FBTSxTQUFTLE1BQU0sT0FBTSxLQUFLLFFBQVEsTUFBTSxNQUFNLEtBQUs7O0FBRTFFLE1BQU8sS0FBSztBQUNaOztBQUVBOzs7O0lBQ0ksU0FBUztJQUNULFNBQVM7YUFDVCxLQUFLLHlCQUFMLEtBQUs7V0FDTCxLQUFLLFVBQVU7OztBQUVuQiwwQkFBVSxNQUFLLE9BQU07Ozs7SUFDakI7SUFDQSxJQUFJLGlCQUFKLElBQUksMEJBQVE7SUFDWixPQUFPLE1BQU0sS0FBSyxJQUFJO0lBQ3RCLEdBQUcsVUFBVSxNQUFLLFVBQVU7SUFDNUIsR0FBRyxjQUFjLE1BQU0sS0FBSyxLQUFLLGdCQUFnQjtJQUNqRDtTQUNJLFFBQWE7O1FBQVIsT0FBUTtRQUNiLE9BQU8sTUFBTSxLQUFLLEtBQUs7UUFDdkIsR0FBRyxjQUFjLEtBQUs7ZUFDZixPQUFPLFNBQVM7UUFDdkIsTUFBTSxLQUFLOztXQUNSLE9BQU8sU0FBUztJQUN2QixPQUFPLE1BQU07SUFDYixjQUFlLE9BQU87SUFDdEIsZUFBZSxJQUFJO0lBQ25CLFlBQWUsSUFBSTtJQUNuQixJQUFJLFdBQ0EsY0FBTTs7ZUFBUTtNQUNkLGNBQU0sS0FBSTs7ZUFBVTs7SUFDeEIsSUFBSSxjQUFjO0lBQ2xCLE9BQU8sUUFDSCxTQUFTLFNBQVMsR0FBRyxXQUNyQixzQkFBdUI7SUFDM0IsS0FBSzs7UUFDRCxPQUFPLE9BQU87UUFDZCxJQUFJLFVBQVU7ZUFDZCxJQUFJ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
//# sourceURL=../../../kode/ked/test/search.kode
