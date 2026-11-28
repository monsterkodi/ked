var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var all, append, appendCount, appends, choice, e, file, files, fixture, h, headerY, highlight, i, idx, item, j, keep, lineIndex, lineIndices, lineItem, lines, lineX, lineY, logLines, main, mainHandler, markerX, mid, newDir, newFile, oldDir, oldFile, oldHandler, open, order, other, otherHandler, paths, r, root, row, s, scroll, second, sfil, teardown, text, third, tmp, view, w, widths, x, y

import fs from "fs"

import kxk from "../../kxk.js"
let post = kxk.post
let slash = kxk.slash

import testdir from "../../kxk/testdir.js"

import editor from "../edit/editor.js"

import harness from "../util/harness.js"
import config from "../util/config.js"

import theme from "../theme/theme.js"

import kacher from "../index/kacher.js"
import prjcts from "../index/prjcts.js"

import replacer from "../view/menu/replacer.js"
import searcher from "../view/menu/searcher.js"

tmp = testdir()
open = {}

teardown = function ()
{
    var _14_16_

    ;(typeof open.restore === "function" ? open.restore() : undefined)
    return open.restore = null
}

fixture = async function (name, files, opt = {})
{
    var e, file, h, main, path, paths, root, savedConfig, text, _19_13_, _20_13_, _21_13_

    teardown()
    opt.left = ((_19_13_=opt.left) != null ? _19_13_ : 0)
    opt.high = ((_20_13_=opt.high) != null ? _20_13_ : 30)
    opt.rows = ((_21_13_=opt.rows) != null ? _21_13_ : 30)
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
    global.ked_session = {get:function (key)
    {
        return main
    },set:function (key, value)
    {
        return null
    }}
    config.data = {project:{maxDepth:12,ignore:[]},sourceFileExtensions:['kode']}
    open.restore = function ()
    {
        config.data = savedConfig
        return delete global.ked_session
    }
    await prjcts.index(main)
    h = new harness({cols:80,rows:opt.rows})
    e = new editor(h.screen,'test_editor',['gutter'])
    e.cells.layout(opt.left,0,80 - opt.left,opt.high)
    return [h,e].concat(paths)
}
toExport["searcher"] = async function ()
{
    await section("a multi file search appends its results once", async function ()
    {
        ;[h,e,main,other] = await fixture('ked-searcher-append',{'main.kode':'if a\n','other.kode':'if b\n'})
        s = new searcher(h.screen,e)
        appendCount = 0
        append = s.choices.append.bind(s.choices)
        s.choices.append = function (items, ext)
        {
            appendCount += 1
            return append(items,ext)
        }
        await s.show('if')
        compare(appendCount,1)
        compare(s.sfils.length,2)
        compare(s.sfils.map(function (f)
        {
            return f.lineIndex
        }).sort(function (a, b)
        {
            return a - b
        }),[1,5])
        compare(s.choices.items.length,8)
    })
    await section("results append until the visible rows are filled", async function ()
    {
        files = {}
        for (i = 0; i < 5; i++)
        {
            files[`file${i}.kode`] = 'if a\n'
        }
        ;[h,e,main] = await fixture('ked-searcher-threshold',files,{high:10})
        s = new searcher(h.screen,e)
        appends = []
        append = s.choices.append.bind(s.choices)
        s.choices.append = function (items, ext)
        {
            appends.push(items.length)
            return append(items,ext)
        }
        await s.show('if')
        compare(appends,[12,8])
        compare(s.sfils.length,5)
        compare(s.sfils.map(function (f)
        {
            return f.lineIndex
        }).sort(function (a, b)
        {
            return a - b
        }),[1,5,9,13,17])
        compare(s.choices.items.length,20)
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
        ;[h,e,main] = await fixture('ked-searcher-gutter',files,{high:10})
        s = new searcher(h.screen,e)
        widths = []
        highlight = s.highlightTextAndEmitRedraw.bind(s)
        s.highlightTextAndEmitRedraw = function (text)
        {
            highlight(text)
            s.arrange()
            return widths.push(s.choices.gutter.cells.cols)
        }
        await s.show('if')
        compare(widths,[5,5])
        compare(s.choices.gutter.cells.cols,5)
    })
    await section("next and previous file headers jump to the top", async function ()
    {
        files = {}
        for (i = 0; i < 4; i++)
        {
            files[`file${i}.kode`] = 'if a\n'
        }
        ;[h,e,main] = await fixture('ked-searcher-headers',files)
        s = new searcher(h.screen,e)
        await s.show('if')
        compare(s.choices.currentIndex(),0)
        compare(s.selectNextFileHeader(),true)
        compare(s.choices.currentIndex(),1)
        compare(s.choices.state.s.view[1],1)
        compare(s.selectNextFileHeader(),true)
        compare(s.choices.currentIndex(),5)
        compare(s.choices.state.s.view[1],5)
        compare(s.selectPrevFileHeader(),true)
        compare(s.choices.currentIndex(),1)
        compare(s.choices.state.s.view[1],1)
        compare(s.selectPrevFileHeader(),false)
        compare(s.choices.currentIndex(),1)
        compare(s.choices.state.s.view[1],1)
    })
    await section("the selected file separator is blue", async function ()
    {
        ;[h,e,main] = await fixture('ked-searcher-selected',{'main.kode':'if a\n'},{left:1})
        s = new searcher(h.screen,e)
        await s.show('if')
        s.choices.select(0)
        s.draw()
        sfil = s.sfils[0]
        lineX = sfil.cells.x + 2
        lineY = sfil.cells.y
        compare(h.screen.get_fg(lineX,lineY),theme.finder.frame)
        s.choices.select(sfil.lineIndex)
        s.draw()
        compare(h.screen.get_fg(lineX,lineY),theme.selection.span)
    })
}
toExport["searcher"]._section_ = true
toExport["replacer"] = async function ()
{
    await section("the input is split into search and replacement", async function ()
    {
        ;[h,e,main] = await fixture('ked-replacer-split',{'main.kode':'if a\n'})
        r = new replacer(h.screen,e)
        await r.show('if')
        ;[x,y,w,h] = r.arrangeRect()
        mid = parseInt(w / 2)
        compare(r.input.cells.x,x + 2)
        compare(r.replaceInput.cells.x,x + mid + 2)
        compare(r.input.cells.y,y + 1)
        compare(r.replaceInput.cells.y,y + 1)
        compare(r.input.cells.cols,mid - 4)
        compare(r.replaceInput.cells.cols,w - mid - 4)
    })
    await section("starting with a search text focuses the replacer", async function ()
    {
        ;[h,e,main] = await fixture('ked-replacer-focus',{'main.kode':'if a\n'})
        r = new replacer(h.screen,e)
        await r.show('if')
        compare(r.replaceInput.hasFocus(),true)
        compare(r.input.hasFocus(),false)
    })
    await section("starting without a search text focuses the search", async function ()
    {
        h = new harness({cols:80,rows:30})
        e = new editor(h.screen,'test_editor',['gutter'])
        e.cells.layout(0,0,80,30)
        r = new replacer(h.screen,e)
        await r.show('')
        compare(r.input.hasFocus(),true)
        compare(r.replaceInput.hasFocus(),false)
    })
    await section("tab switches between search and replacement", async function ()
    {
        ;[h,e,main] = await fixture('ked-replacer-tab',{'main.kode':'if a\n'})
        r = new replacer(h.screen,e)
        await r.show('if')
        compare(r.replaceInput.hasFocus(),true)
        h.key(r,'tab')
        compare(r.input.hasFocus(),true)
        compare(r.replaceInput.hasFocus(),false)
        h.key(r,'tab')
        compare(r.input.hasFocus(),false)
        compare(r.replaceInput.hasFocus(),true)
        h.key(r,'shift+tab')
        compare(r.input.hasFocus(),true)
        compare(r.replaceInput.hasFocus(),false)
        h.key(r,'shift+tab')
        compare(r.input.hasFocus(),false)
        compare(r.replaceInput.hasFocus(),true)
    })
    await section("typing goes into the focused replacement field", async function ()
    {
        ;[h,e,main] = await fixture('ked-replacer-type',{'main.kode':'if a\n'})
        r = new replacer(h.screen,e)
        await r.show('if')
        h.type(r,'xx')
        compare(r.replaceInput.current(),'xx')
        compare(r.input.current(),'if')
    })
    await section("file separators are laid out and drawn", async function ()
    {
        ;[h,e,main] = await fixture('ked-replacer-separators',{'main.kode':'if a\n'},{left:1})
        r = new replacer(h.screen,e)
        await r.show('if')
        r.arrange()
        compare(r.sfils.length,1)
        var list = _k_.list(r.sfils)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            sfil = list[_a_]
            compare(sfil.cells.cols,r.choices.cells.cols)
            compare(sfil.cells.rows,1)
        }
        r.draw()
        row = h.row(r.sfils[0].cells.y)
        compare(row.includes('main.kode'),true)
    })
    await section("file headers show checkmarks, space toggles them", async function ()
    {
        ;[h,e,main] = await fixture('ked-replacer-exclude',{'main.kode':'if a\nif b\n'},{left:1})
        r = new replacer(h.screen,e)
        await r.show('if')
        compare(r.sfils.length,1)
        compare(r.sfils[0].marker,'✔')
        compare(r.choices.items[r.sfils[0].lineIndex].line,'✔')
        compare(r.choices.items.length,5)
        r.draw()
        row = h.row(r.sfils[0].cells.y)
        compare(row.includes('✔'),true)
        choice = r.choices.items[r.sfils[0].lineIndex]
        await r.onChoicesAction('space',choice)
        compare(r.sfils.length,1)
        compare(r.sfils[0].excluded,true)
        compare(r.sfils[0].marker,'✘')
        compare(r.choices.items[r.sfils[0].lineIndex].line,'✘')
        compare(r.choices.items.length,2)
        r.draw()
        row = h.row(r.sfils[0].cells.y)
        compare(row.includes('✘'),true)
        choice = r.choices.items[r.sfils[0].lineIndex]
        await r.onChoicesAction('space',choice)
        compare(r.sfils[0].excluded,false)
        compare(r.sfils[0].marker,'✔')
        compare(r.choices.items.length,5)
    })
    await section("replacing skips excluded files and lines", async function ()
    {
        ;[h,e,main,other] = await fixture('ked-replacer-submit',{'main.kode':'if if\nif b\nif c\n','other.kode':'if d\n'},{left:1})
        r = new replacer(h.screen,e)
        await r.show('if')
        mainHandler = null
        otherHandler = null
        var list1 = _k_.list(r.sfils)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            sfil = list1[_b_]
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
        var list2 = _k_.list(mainHandler.resultItems)
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            item = list2[_c_]
            if (item.row === 1)
            {
                lineItem = item
                break
            }
        }
        compare((lineItem !== null),true)
        r.choices.select(r.choices.items.indexOf,lineItem)
        await r.onChoicesAction('space',lineItem)
        await r.onChoicesAction('space',otherHandler.headerItem)
        logLines = []
        keep = console.log
        console.log = function (...args)
        {
            return logLines.push(args.join(' '))
        }
        await r.onReplaceInputAction('submit','X')
        console.log = keep
        compare(fs.readFileSync(main,'utf8'),'X X\nif b\nX c\n')
        compare(fs.readFileSync(other,'utf8'),'if d\n')
        compare(r.visible(),false)
    })
    await section("showing the replacer again resets exclusions", async function ()
    {
        ;[h,e,main] = await fixture('ked-replacer-reset',{'main.kode':'if a\nif b\n'},{left:1,high:16,rows:16})
        r = new replacer(h.screen,e)
        await r.show('if')
        oldHandler = r.sfils[0]
        choice = r.choices.items[oldHandler.lineIndex]
        await r.onChoicesAction('space',choice)
        compare(r.sfils[0].excluded,true)
        compare(r.excludedPaths[main],true)
        await r.show('if')
        compare(r.sfils.length,1)
        compare((r.sfils[0] !== oldHandler),true)
        compare(r.sfils[0].excluded,false)
        compare(r.sfils[0].marker,'✔')
        compare(r.isExcluded(main),false)
        compare(r.choices.items.length,5)
    })
    await section("toggling a file keeps the file order and the view", async function ()
    {
        files = {}
        for (i = 0; i < 5; i++)
        {
            files[`file${i}.kode`] = `if ${i}a\nif ${i}b\n`
        }
        ;[h,e,main] = all = await fixture('ked-replacer-order',files,{left:1,high:16,rows:16})
        paths = all.slice(2)
        r = new replacer(h.screen,e)
        await r.show('if')
        order = r.sfils.map(function (sfil)
        {
            return sfil.path
        })
        r.choices.state.setView([0,8])
        r.choices.select(r.sfils[2].lineIndex)
        r.choices.grabFocus()
        view = r.choices.state.s.view.slice()
        scroll = r.choices.state.s.scrollOffset
        await r.onChoicesAction('space',r.choices.current())
        compare(r.sfils.map(function (sfil)
        {
            return sfil.path
        }),order)
        compare(r.choices.state.s.view,view)
        compare(r.choices.state.s.scrollOffset,scroll)
        compare(r.choices.current().line,'✘')
        compare(r.choices.current().path,paths[2])
    })
    await section("space on a result line excludes it", async function ()
    {
        ;[h,e,main] = await fixture('ked-replacer-line-exclude',{'main.kode':'if a\nif b\nif c\n'},{left:1})
        r = new replacer(h.screen,e)
        await r.show('if')
        lineIndex = null
        lineItem = null
        var list3 = _k_.list(r.choices.items)
        for (idx = 0; idx < list3.length; idx++)
        {
            item = list3[idx]
            if (_k_.isNum(item.row) && item.type !== 'file')
            {
                lineIndex = idx
                lineItem = item
                break
            }
        }
        compare((lineItem !== null),true)
        r.choices.select(lineIndex)
        await r.onChoicesAction('space',lineItem)
        compare(lineItem.excluded,true)
        compare(r.visible(),true)
        compare(r.lineno(lineIndex).includes('✘'),true)
        await r.onChoicesAction('space',lineItem)
        compare(lineItem.excluded,false)
        compare(r.lineno(lineIndex).includes('✘'),false)
    })
    await section("excluding a line moves focus to the next result line", async function ()
    {
        ;[h,e,main] = await fixture('ked-replacer-line-repeat',{'main.kode':'if a\nif b\nif c\n'},{left:1})
        r = new replacer(h.screen,e)
        await r.show('if')
        lineIndices = []
        var list4 = _k_.list(r.choices.items)
        for (idx = 0; idx < list4.length; idx++)
        {
            item = list4[idx]
            if (_k_.isNum(item.row) && item.type !== 'file')
            {
                lineIndices.push(idx)
            }
        }
        compare(lineIndices.length,3)
        r.choices.select(lineIndices[0])
        choice = r.choices.current()
        await r.onChoicesAction('space',choice)
        compare(choice.excluded,true)
        compare(r.choices.currentIndex(),lineIndices[1])
        second = r.choices.current()
        await r.onChoicesAction('space',second)
        compare(second.excluded,true)
        compare(r.choices.currentIndex(),lineIndices[2])
        third = r.choices.current()
        await r.onChoicesAction('space',third)
        compare(third.excluded,true)
        compare(r.choices.currentIndex(),lineIndices[2])
    })
    await section("included and excluded markers use theme colors", async function ()
    {
        ;[h,e,main] = await fixture('ked-replacer-theme',{'main.kode':'if a\nif b\n'},{left:1,high:16,rows:16})
        r = new replacer(h.screen,e)
        await r.show('if')
        r.draw()
        markerX = r.choices.gutter.cells.x + r.choices.gutter.cells.cols - 2
        headerY = r.sfils[0].cells.y
        compare(h.screen.get_fg(markerX,headerY),theme.replacer.included)
        lineItem = null
        var list5 = _k_.list(r.sfils[0].resultItems)
        for (var _f_ = 0; _f_ < list5.length; _f_++)
        {
            item = list5[_f_]
            if (_k_.isNum(item.row))
            {
                lineItem = item
                break
            }
        }
        compare((lineItem !== null),true)
        lineIndex = r.choices.items.indexOf(lineItem)
        lineY = r.choices.cells.y - r.choices.state.s.view[1] + lineIndex
        r.choices.select(lineIndex)
        await r.onChoicesAction('space',lineItem)
        r.draw()
        markerX = r.choices.gutter.cells.x + r.choices.gutter.cells.cols - 2
        compare(h.screen.get_fg(markerX,lineY),theme.replacer.excluded)
        await r.onChoicesAction('space',r.sfils[0].headerItem)
        r.draw()
        markerX = r.choices.gutter.cells.x + r.choices.gutter.cells.cols - 2
        headerY = r.sfils[0].cells.y
        compare(h.screen.get_fg(markerX,headerY),theme.replacer.excluded)
    })
    await section("clicking toggles exclusion and keeps the replacer", async function ()
    {
        ;[h,e,main] = await fixture('ked-replacer-click',{'main.kode':'if a\nif b\n'},{left:1,high:16,rows:16})
        r = new replacer(h.screen,e)
        await r.show('if')
        await r.onChoicesAction('click',r.sfils[0].headerItem)
        compare(r.sfils[0].excluded,true)
        compare(r.visible(),true)
        await r.onChoicesAction('click',r.sfils[0].headerItem)
        compare(r.sfils[0].excluded,false)
        compare(r.visible(),true)
        lineItem = null
        var list6 = _k_.list(r.sfils[0].resultItems)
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
        await r.onChoicesAction('click',lineItem)
        compare(lineItem.excluded,true)
        compare(r.visible(),true)
    })
    await section("the selected file separator is blue", async function ()
    {
        ;[h,e,main] = await fixture('ked-replacer-selected',{'main.kode':'if a\n'},{left:1})
        r = new replacer(h.screen,e)
        await r.show('if')
        r.choices.select(0)
        r.draw()
        sfil = r.sfils[0]
        lineX = sfil.cells.x + 2
        lineY = sfil.cells.y
        compare(h.screen.get_fg(lineX,lineY),theme.finder.frame)
        r.choices.select(sfil.lineIndex)
        r.draw()
        compare(h.screen.get_fg(lineX,lineY),theme.selection.span)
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
    })
}
toExport["kacher"]._section_ = true
teardown()
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2VhcmNoLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L3NlYXJjaC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFJLFNBQUE7O09BQ00sVUFBQTtJQUFTO0lBQUs7O09BQ0wsY0FBVDs7T0FDUyxhQUFaOztPQUNZLGNBQVo7T0FBb0IsYUFBcEI7O09BQ1ksWUFBWjs7T0FDWSxhQUFaO09BQW1CLGFBQW5COztPQUNZLGVBQU47T0FBZSxlQUFmOztBQUViLE1BQU87QUFDUDs7QUFFQTs7OzthQUNJLEtBQUsseUJBQUwsS0FBSztXQUNMLEtBQUssVUFBVTs7O0FBRW5CLDBCQUFVLE1BQUssT0FBTTs7OztJQUNqQjtJQUNBLElBQUksaUJBQUosSUFBSSwwQkFBUTtJQUNaLElBQUksaUJBQUosSUFBSSwwQkFBUTtJQUNaLElBQUksaUJBQUosSUFBSSwwQkFBUTtJQUNaLE9BQU8sTUFBTSxLQUFLLElBQUk7SUFDdEIsR0FBRyxVQUFVLE1BQUssVUFBVTtJQUM1QixHQUFHLGNBQWMsTUFBTSxLQUFLLEtBQUssZ0JBQWdCO0lBQ2pEO1NBQ0ksUUFBYTs7UUFBUixPQUFRO1FBQ2IsT0FBTyxNQUFNLEtBQUssS0FBSztRQUN2QixHQUFHLGNBQWMsS0FBSztlQUNmLE9BQU8sU0FBUztRQUN2QixNQUFNLEtBQUs7O1dBQ1IsT0FBTyxTQUFTO0lBQ3ZCLE9BQU8sTUFBTTtJQUNiLGNBQWMsT0FBTztJQUNyQixPQUFPLGVBQ0gsY0FBTTs7ZUFBUTtNQUNkLGNBQU0sS0FBSTs7ZUFBVTs7SUFDeEIsT0FBTyxRQUNILFNBQVMsU0FBUyxHQUFHLFdBQ3JCLHNCQUF1QjtJQUMzQixLQUFLOztRQUNELE9BQU8sT0FBTztzQkFDUCxPQUFPOztVQUNoQixPQUFPLE1BQU07SUFDZixRQUFRLFNBQVEsS0FBSyxHQUFHLEtBQUssSUFBSTtJQUNqQyxRQUFRLE9BQU8sRUFBRSxPQUFPLGVBQWU7SUFDdkMsRUFBRSxNQUFNLE9BQU8sSUFBSSxLQUFLLEVBQUUsS0FBRyxJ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
//# sourceURL=../../../kode/ked/test/search.kode
