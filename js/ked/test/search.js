var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}}

var all, append, appendCount, appends, choice, e, file, files, fixture, h, headerY, highlight, i, idx, item, j, keep, lineIndex, lineIndices, lineItem, lines, lineY, logLines, main, mainHandler, markerX, mid, newDir, newFile, oldDir, oldFile, oldHandler, open, order, other, otherHandler, paths, r, root, row, s, scroll, second, sfil, teardown, text, third, tmp, view, w, widths, x, y

import fs from "fs"

import kxk from "../../kxk.js"
let post = kxk.post
let slash = kxk.slash
let util = kxk.util

import editor from "../edit/editor.js"

import harness from "../util/harness.js"
import config from "../util/config.js"

import theme from "../theme/theme.js"

import kacher from "../index/kacher.js"
import prjcts from "../index/prjcts.js"

import replacer from "../view/menu/replacer.js"
import searcher from "../view/menu/searcher.js"

tmp = util.testDir()
open = {}

teardown = function ()
{
    var _13_16_

    ;(typeof open.restore === "function" ? open.restore() : undefined)
    return open.restore = null
}

fixture = async function (name, files, opt = {})
{
    var e, file, h, main, path, paths, root, savedConfig, savedSession, text, _18_13_, _19_13_, _20_13_

    teardown()
    opt.left = ((_18_13_=opt.left) != null ? _18_13_ : 0)
    opt.high = ((_19_13_=opt.high) != null ? _19_13_ : 30)
    opt.rows = ((_20_13_=opt.rows) != null ? _20_13_ : 30)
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
    savedSession = global.ked_session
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
        return global.ked_session = savedSession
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2VhcmNoLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L3NlYXJjaC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFJLFNBQUE7O09BQ00sVUFBQTtJQUFTO0lBQUs7SUFBTTs7T0FDWCxhQUFaOztPQUNZLGNBQVo7T0FBb0IsYUFBcEI7O09BQ1ksWUFBWjs7T0FDWSxhQUFaO09BQW1CLGFBQW5COztPQUNZLGVBQU47T0FBZSxlQUFmOztBQUViLE1BQU8sS0FBSztBQUNaOztBQUVBOzs7O2FBQ0ksS0FBSyx5QkFBTCxLQUFLO1dBQ0wsS0FBSyxVQUFVOzs7QUFFbkIsMEJBQVUsTUFBSyxPQUFNOzs7O0lBQ2pCO0lBQ0EsSUFBSSxpQkFBSixJQUFJLDBCQUFRO0lBQ1osSUFBSSxpQkFBSixJQUFJLDBCQUFRO0lBQ1osSUFBSSxpQkFBSixJQUFJLDBCQUFRO0lBQ1osT0FBTyxNQUFNLEtBQUssSUFBSTtJQUN0QixHQUFHLFVBQVUsTUFBSyxVQUFVO0lBQzVCLEdBQUcsY0FBYyxNQUFNLEtBQUssS0FBSyxnQkFBZ0I7SUFDakQ7U0FDSSxRQUFhOztRQUFSLE9BQVE7UUFDYixPQUFPLE1BQU0sS0FBSyxLQUFLO1FBQ3ZCLEdBQUcsY0FBYyxLQUFLO2VBQ2YsT0FBTyxTQUFTO1FBQ3ZCLE1BQU0sS0FBSzs7V0FDUixPQUFPLFNBQVM7SUFDdkIsT0FBTyxNQUFNO0lBQ2IsY0FBZSxPQUFPO0lBQ3RCLGVBQWUsT0FBTztJQUN0QixPQUFPLGVBQ0gsY0FBTTs7ZUFBUTtNQUNkLGNBQU0sS0FBSTs7ZUFBVTs7SUFDeEIsT0FBTyxRQUNILFNBQVMsU0FBUyxHQUFHLFdBQ3JCLHNCQUF1QjtJQUMzQixLQUFLOztRQUNELE9BQU8sT0FBTztlQUNkLE9BQU8sY0FBYzs7VUFDdkIsT0FBTyxNQUFNO0lBQ2YsUUFBUSxTQUFRLEtBQUssR0FBRyxLQUFLLElBQUk7SUFDakMsUUFBUSxPQUFPLEVBQUUsT0FBTyxlQUFlO0lBQ3ZDLEVBQUUsTUFBTSxPQUFPLElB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
//# sourceURL=../../../kode/ked/test/search.kode
