var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var all, ch, choice, editor, file, files, h, headerY, i, idx, item, keep, lineIndex, lineIndices, lineItem, lineY, logLines, main, mainHandler, markerX, mid, newDir, newFile, oldDir, oldFile, oldHandler, open, order, other, otherHandler, paths, replacer, root, row, scroll, searcher, second, setup, sfil, text, third, tmp, view, w, x, y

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
        var list = ['x','x']
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            ch = list[_a_]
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2VhcmNoLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L3NlYXJjaC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFJLFNBQUE7O09BQ00sVUFBQTtJQUFNO0lBQUs7SUFBTTs7T0FDWCxjQUFUO09BQWlCLGFBQWpCOztPQUNTLFlBQVQ7O09BQ1MsYUFBVDtPQUFnQixhQUFoQjs7QUFFUCxTQUFXLElBQUk7QUFDZixRQUFXLE9BQU87QUFDbEIsV0FBVyxJQUFJO0FBQ2YsV0FBVyxJQUFJOztTQUVmLEtBQU0sT0FBTSxPQUFLOztXQUFNLFNBQVMsTUFBTSxPQUFNLEtBQUssUUFBUSxNQUFNLE1BQU0sS0FBSzs7QUFFMUUsTUFBTyxLQUFLO0FBQ1o7O1NBRUE7O0lBQ0ksU0FBUztJQUNULFNBQVM7YUFDVCxLQUFLLHlCQUFMLEtBQUs7V0FDTCxLQUFLLFVBQVU7OztlQUVuQixTQUFVLE1BQUssT0FBTTs7OztJQUNqQjtJQUNBLElBQUksaUJBQUosSUFBSSwwQkFBUTtJQUNaLE9BQU8sTUFBTSxLQUFLLElBQUk7SUFDdEIsR0FBRyxVQUFVLE1BQUssVUFBVTtJQUM1QixHQUFHLGNBQWMsTUFBTSxLQUFLLEtBQUssZ0JBQWdCO0lBQ2pEO1NBQ0ksUUFBYTs7UUFBUixPQUFRO1FBQ2IsT0FBTyxNQUFNLEtBQUssS0FBSztRQUN2QixHQUFHLGNBQWMsS0FBSztlQUNmLE9BQU8sU0FBUztRQUN2QixNQUFNLEtBQUs7O1dBQ1IsT0FBTyxTQUFTO0lBQ3ZCLE9BQU8sTUFBTTtJQUNiLGNBQWUsT0FBTztJQUN0QixZQUFlLElBQUk7SUFDbkIsSUFBSSxjQUFjO0lBQ2xCLE9BQU8sUUFDSCxTQUFTLFNBQVMsR0FBRyxXQUNyQixzQkFBdUI7SUFDM0IsS0FBSzs7UUFDRCxPQUFPLE9BQU87ZUFDZCxJQUFJLGNBQWM7O1VBQ3BCLE9BQU8sTUFBTTtJQUNmLE9BQU0sUUFBUSxFQUFFLEVBQUUsR0FBRyxJQUFJLE1BQU0sS0FBSztXQUNwQzs7Ozs7O1VBTUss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
