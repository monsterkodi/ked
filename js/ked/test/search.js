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
    var e, file, h, main, path, paths, root, savedConfig, text, _18_13_, _19_13_, _20_13_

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
    })
}
toExport["kacher"]._section_ = true
teardown()
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2VhcmNoLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L3NlYXJjaC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUFJLFNBQUE7O09BQ00sVUFBQTtJQUFTO0lBQUs7SUFBTTs7T0FDWCxhQUFaOztPQUNZLGNBQVo7T0FBb0IsYUFBcEI7O09BQ1ksWUFBWjs7T0FDWSxhQUFaO09BQW1CLGFBQW5COztPQUNZLGVBQU47T0FBZSxlQUFmOztBQUViLE1BQU8sS0FBSztBQUNaOztBQUVBOzs7O2FBQ0ksS0FBSyx5QkFBTCxLQUFLO1dBQ0wsS0FBSyxVQUFVOzs7QUFFbkIsMEJBQVUsTUFBSyxPQUFNOzs7O0lBQ2pCO0lBQ0EsSUFBSSxpQkFBSixJQUFJLDBCQUFRO0lBQ1osSUFBSSxpQkFBSixJQUFJLDBCQUFRO0lBQ1osSUFBSSxpQkFBSixJQUFJLDBCQUFRO0lBQ1osT0FBTyxNQUFNLEtBQUssSUFBSTtJQUN0QixHQUFHLFVBQVUsTUFBSyxVQUFVO0lBQzVCLEdBQUcsY0FBYyxNQUFNLEtBQUssS0FBSyxnQkFBZ0I7SUFDakQ7U0FDSSxRQUFhOztRQUFSLE9BQVE7UUFDYixPQUFPLE1BQU0sS0FBSyxLQUFLO1FBQ3ZCLEdBQUcsY0FBYyxLQUFLO2VBQ2YsT0FBTyxTQUFTO1FBQ3ZCLE1BQU0sS0FBSzs7V0FDUixPQUFPLFNBQVM7SUFDdkIsT0FBTyxNQUFNO0lBQ2IsY0FBYyxPQUFPO0lBQ3JCLE9BQU8sZUFDSCxjQUFNOztlQUFRO01BQ2QsY0FBTSxLQUFJOztlQUFVOztJQUN4QixPQUFPLFFBQ0gsU0FBUyxTQUFTLEdBQUcsV0FDckIsc0JBQXVCO0lBQzNCLEtBQUs7O1FBQ0QsT0FBTyxPQUFPO3NCQUNQLE9BQU87O1VBQ2hCLE9BQU8sTUFBTTtJQUNmLFFBQVEsU0FBUSxLQUFLLEdBQUcsS0FBSyxJQUFJO0lBQ2pDLFFBQVEsT0FBTyxFQUFFLE9BQU8sZUFBZTtJQUN2QyxFQUFFLE1BQU0sT0FBTyxJQUFJLEtBQUssRUFBRSxLQUFHLElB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
//# sourceURL=../../../kode/ked/test/search.kode
