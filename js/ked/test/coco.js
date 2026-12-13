var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var again, all, b, began, big, both, bridge, bridgeCall, bridged, call, choices, coloredRows, combo, diffed, differ, dir, fakeKitty, fast, file, findPid, found, gamma, gmodes, head, hideAll, input, inst, inverted, jsFile, kitty, kittyWin, kodeFile, leave, lines, main, mark, max, mid, modes, n, names, one, only, onlyBg, onlyFg, over, patch, plain, query, queryEd, rel, reply, request, result, s, same, saved, send, sentTo, server, serving, shown, single, slow, small, sources, state, sx, tail, text, textOf, title, turns, two, was, writeLock, zero

import coco from "../util/coco.js"
import cocoTools from "../util/cocoTools.js"
import config from "../util/config.js"

import prjcts from "../index/prjcts.js"

import mode from "../edit/mode.js"

import belt from "../edit/tool/belt.js"

import slash from "../../kxk/slash.js"
import util from "../../kxk/util.js"
import post from "../../kxk/post.js"
import kseg from "../../kxk/kseg.js"

import kxk from "../../kxk.js"
let sleep = kxk.sleep

import fs from "fs"
import net from "net"
import stream from "stream"
import readline from "readline"

bridge = coco.bridge
kitty = coco.kitty

request = function (id, method, params)
{
    return {jsonrpc:'2.0',id:id,method:method,params:params}
}

bridged = function (dir, cwd, opt)
{
    var b, input, output, queue, replies, waiting

    input = new stream.PassThrough
    output = new stream.PassThrough
    replies = readline.createInterface({input:output})
    queue = []
    waiting = []
    replies.on('line',function (line)
    {
        var msg

        msg = JSON.parse(line)
        if (waiting.length)
        {
            return waiting.shift()(msg)
        }
        else
        {
            return queue.push(msg)
        }
    })
    b = new bridge(Object.assign({dir:dir,cwd:cwd,pid:4242,input:input,output:output,retryMs:10},opt))
    return {send:function (msg)
    {
        return input.push(JSON.stringify(msg) + '\n')
    },raw:function (text)
    {
        return input.push(text + '\n')
    },next:function ()
    {
        return (queue.length ? Promise.resolve(queue.shift()) : new Promise(function (resolve)
        {
            return waiting.push(resolve)
        }))
    },close:function ()
    {
        input.push(null)
        return b.close()
    },bridge:b}
}

bridgeCall = async function (b, id, name, args)
{
    var reply

    b.send(request(id,'tools/call',{name:name,arguments:args}))
    reply = await b.next()
    return reply.result
}

serving = async function (name, opt)
{
    var server

    server = new coco(Object.assign({dir:util.testDir(name),folders:['/work']},opt))
    await server.start()
    return server
}

writeLock = function (dir, pid, folders)
{
    fs.mkdirSync(dir,{recursive:true})
    return fs.writeFileSync(slash.path(dir,`${pid}.json`),JSON.stringify({pid:pid,folders:folders}))
}

findPid = async function (dir, cwd)
{
    var b, lock

    b = new bridge({dir:dir,cwd:cwd,input:new stream.PassThrough})
    lock = await b.findKed()
    return (lock != null ? lock.pid : undefined)
}

textOf = function (result)
{
    return result.content[0].text
}

leave = function ()
{
    ked.title.titletabs.clear()
    return ked.newFile()
}

kittyWin = function (id, pid, cmd)
{
    return {id:id,pid:pid,foreground_processes:[{pid:pid,cmdline:[cmd]}]}
}

fakeKitty = function (windows)
{
    var calls, dir, fake, name, run

    dir = util.testDir('kitty')
    var list = _k_.list(Object.keys(windows).concat(['other.txt']))
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        name = list[_a_]
        fs.writeFileSync(slash.path(dir,name),'')
    }
    calls = []
    run = function (args, input)
    {
        var wins

        calls.push({args:args,input:input})
        if (args[2] === 'ls')
        {
            wins = windows[slash.file(args[1])]
            return Promise.resolve(JSON.stringify([{tabs:[{windows:wins}]}]))
        }
        return Promise.resolve('')
    }
    fake = new kitty({dir:dir,run:run})
    return {kitty:fake,calls:calls,dir:dir}
}

sentTo = function (calls)
{
    return calls.filter(function (c)
    {
        return c.args[2] !== 'ls'
    }).map(function (c)
    {
        return c.args.slice(2).concat((c.input ? [c.input] : []))
    })
}
toExport["coco"] = async function ()
{
    await section("socket and lock", async function ()
    {
        dir = util.testDir('coco-lock')
        fs.writeFileSync(slash.path(dir,`${process.pid}.sock`),'stale')
        server = await serving('coco-lock')
        compare(server.socketFile,slash.path(dir,`${process.pid}.sock`))
        compare(JSON.parse(fs.readFileSync(server.lockFile,'utf8')),{pid:process.pid,folders:['/work']})
        await server.setFolders(['/other','/work'])
        compare(JSON.parse(fs.readFileSync(server.lockFile,'utf8')).folders,['/other','/work'])
        await server.stop()
        compare(fs.existsSync(server.socketFile),false)
        compare(fs.existsSync(server.lockFile),false)
    })
    await section("the prompt text of ked", async function ()
    {
        file = ked.testFile('coco/prompt.txt')
        fs.writeFileSync(file,'one\nalpha\nbeta\n')
        await ked.load('coco/prompt.txt')
        state = ked.editor.state
        state.setCursors([[1,1]])
        compare(cocoTools.promptText(),'alpha')
        state.setSelections([[0,0,2,2]])
        compare(cocoTools.promptText(),'one\nalpha\nbe')
        ked.newFile()
        state.insert('first\nsecond\nthird')
        state.setCursors([[1,1]])
        compare(cocoTools.promptText(),'first\nsecond\nthird')
        state.setSelections([[0,0,3,0]])
        compare(cocoTools.promptText(),'first\nsecond\nthird')
        ked.addMessageTab('note','body one\nbody two\n')
        await ked.loadTab(ked.title.titletabs.tabs[0],'drop')
        state.setCursors([[1,0]])
        compare(cocoTools.promptText(),'body one\nbody two')
        compare(cocoTools.cleanPrompt('\n\n  lead  \n\n\n\npara   \n \n\t\nlast  \n\n\n'),'  lead\n\npara\n\nlast')
        compare(cocoTools.cleanPrompt('a\n\nb'),'a\n\nb')
        compare(cocoTools.cleanPrompt('a\n\n\n\nb'),'a\n\nb')
        compare(cocoTools.cleanPrompt('a  \nb'),'a\nb')
        compare(cocoTools.cleanPrompt('\n \n\t\n'),'')
        compare(cocoTools.cleanPrompt(''),'')
        compare(cocoTools.cleanPrompt('x\r\n\r\n\r\ny'),'x\n\ny')
    })
    await section("hexPrivate", async function ()
    {
        compare(cocoTools.hexPrivate('a\u{F075} b'),'aU+F075 b')
        compare(cocoTools.hexPrivate('\u{E000}\u{F8FF}'),'U+E000U+F8FF')
        compare(cocoTools.hexPrivate('\u{F0361}'),'U+0F0361')
        compare(cocoTools.hexPrivate('\u{10FFFD}'),'U+10FFFD')
        compare(cocoTools.hexPrivate('plain ✔ 🗩 text'),'plain ✔ 🗩 text')
    })
    await section("unhexPrivate", async function ()
    {
        compare(cocoTools.unhexPrivate('aU+F075 b'),'a\u{F075} b')
        compare(cocoTools.unhexPrivate('U+E000U+F8FF'),'\u{E000}\u{F8FF}')
        compare(cocoTools.unhexPrivate('U+0F0361'),'\u{F0361}')
        compare(cocoTools.unhexPrivate('U+F0361'),'\u{F0361}')
        compare(cocoTools.unhexPrivate('U+10FFFD'),'\u{10FFFD}')
        compare(cocoTools.unhexPrivate('U+1F5E9 U+41 U+D800 U+F075'),'U+1F5E9 U+41 U+D800 \u{F075}')
        var list = ['a\u{F075}b','\u{F0361}','\u{10FFFD}\u{E000}','x']
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            s = list[_b_]
            compare(cocoTools.unhexPrivate(cocoTools.hexPrivate(s)),s)
        }
        ked.addMessageTab('messy','\n\n  lead  \n\n\n\npara   \n \n\t\nlast  \n\n\n')
        await ked.loadTab(ked.title.titletabs.tabs[0],'drop')
        compare(cocoTools.promptText(),'  lead\n\npara\n\nlast')
        leave()
    })
    await section("the files opened in ked", async function ()
    {
        one = ked.testFile('coco/one.txt')
        two = ked.testFile('coco/two.txt')
        fs.writeFileSync(one,'one\nalpha\nbeta\n')
        fs.writeFileSync(two,'two\ngamma\ndelta\n')
        server = new coco({dir:util.testDir('coco-query')})
        server.claudeCwd = ked.testDir()
        state = ked.editor.state
        query = async function (args)
        {
            var result

            result = await server.call('queryKedFiles',args)
            return textOf(result)
        }
        await ked.load('coco/two.txt')
        state.setCursors([[0,0]])
        state.insert('x')
        ked.newTab()
        await ked.load('coco/one.txt')
        state.setSelections([])
        state.setCursors([[2,1]])
        text = await query({})
        compare(text,'current  coco/one.txt  line 2')
        state.setSelections([[1,1,2,2]])
        state.setCursors([[2,2]])
        text = await query({})
        compare(text,'current  coco/one.txt  line 3  selected 2-3\n\nselected text:\nlpha\nbe')
        text = await query({tabs:true})
        compare(text,'current  coco/one.txt  line 3  selected 2-3\ntab      coco/two.txt  unsaved\n\nselected text:\nlpha\nbe')
        state.setSelections([])
        text = await query({unsavedChanges:true})
        compare(text,['current  coco/one.txt  line 3','','--- coco/two.txt','+++ coco/two.txt (unsaved)','@@ -1,3 +1,3 @@','-two','+xtwo',' gamma',' delta'].join('\n'))
        state.insert('y')
        text = await query({unsavedChanges:true})
        compare(text.split('\n')[0],'current  coco/one.txt  line 3  unsaved')
        compare(text.includes('+bey'),true)
        compare(text.includes('+xtwo'),true)
        ked.addMessageTab('hello','body')
        text = await query({tabs:true})
        compare(text.split('\n').slice(-1),['tab      message hello'])
        ked.title.titletabs.tabs.pop()
        leave()
    })
    await section("the overlays of ked", async function ()
    {
        server = new coco({dir:util.testDir('coco-overlays')})
        query = async function (args)
        {
            var result

            result = await server.call('queryKedOverlays',args)
            return JSON.parse(textOf(result))
        }
        names = ['menu','quicky','browse','saveas','droop','macro','clippo','context','finder','searcher','replacer','differ']
        hideAll = function ()
        {
            var name

            var list1 = _k_.list(names)
            for (var _c_ = 0; _c_ < list1.length; _c_++)
            {
                name = list1[_c_]
                ked[name].hide()
            }
        }
        file = ked.testFile('coco/overlay.txt')
        fs.writeFileSync(file,'zebra\nquagga\nzebra\nzebra again\n')
        await ked.load('coco/overlay.txt')
        hideAll()
        shown = await query({})
        compare(shown,[])
        ked.quicky.show()
        shown = await query({})
        compare(shown,['quicky'])
        ked.quicky.hide()
        ked.finder.show('zebra')
        shown = await query({})
        compare(shown,['finder'])
        one = await query({overlays:['finder','quicky']})
        compare(Object.keys(one),['finder','quicky'])
        compare(one.quicky,{visible:false})
        compare(one.finder.visible,true)
        compare(one.finder.input,'zebra')
        compare(one.finder.total,3)
        compare(one.finder.filtered,3)
        compare(one.finder.current.row,0)
        compare(one.finder.current.text,' zebra')
        compare(one.finder.rows,[' zebra',' zebra',' zebra again'])
        one = await query({overlays:['finder'],rows:2})
        compare(one.finder.rows,[' zebra',' zebra'])
        compare(one.finder.total,3)
        one = await query({overlays:['finder'],rows:0})
        compare((one.finder.rows != null),false)
        result = await server.call('queryKedOverlays',{overlays:['finder','nope','nada']})
        compare(result.isError,true)
        compare(textOf(result),'no such overlay: nope, nada')
        hideAll()
        leave()
    })
    await section("the posts of ked", async function ()
    {
        server = new coco({dir:util.testDir('coco-posts')})
        query = async function (args)
        {
            result = await server.call('queryKedPosts',args)
            return textOf(result)
        }
        post.emit('test.qp.a','one',{n:2})
        post.emit('test.qp.b')
        post.emit('test.qp.c',3)
        text = await query({match:'test.qp'})
        lines = text.split('\n')
        compare(lines.length,3)
        compare(/^#\d+ \d\d:\d\d:\d\d\.\d{3} test\.qp\.a one \{n:2\}$/.test(lines[0]),true)
        compare(/^#\d+ \d\d:\d\d:\d\d\.\d{3} test\.qp\.b$/.test(lines[1]),true)
        compare(/^#\d+ \d\d:\d\d:\d\d\.\d{3} test\.qp\.c 3$/.test(lines[2]),true)
        text = await query({match:'test.qp',amount:1})
        compare(text.split('\n').length,1)
        compare(text.includes('test.qp.c'),true)
        mark = parseInt(lines[0].split(' ')[0].slice(1))
        text = await query({match:'test.qp',since:mark})
        compare(text.split('\n').map(function (l)
        {
            return l.split(' ')[2]
        }),['test.qp.b','test.qp.c'])
        text = await query({match:'test.qp',since:mark + 99999})
        compare(text,`no posts after #${mark + 99999}`)
        text = await query({match:'test.nothing.here'})
        compare(text,'no posts')
        text = await query({amount:3})
        compare(text.split('\n').length,3)
    })
    await section("the keys sent to ked", async function ()
    {
        file = ked.testFile('coco/keys.txt')
        fs.writeFileSync(file,'zebra\nquagga')
        server = new coco({dir:util.testDir('coco-keys')})
        send = async function (args)
        {
            result = await server.call('sendKeys',args)
            return textOf(result)
        }
        state = ked.editor.state
        await ked.load('coco/keys.txt')
        state.setCursors([[0,0]])
        text = await send({keys:['cmd+f','type:zebra']})
        compare(text,'sent 2 keys')
        compare(ked.finder.visible(),true)
        compare(ked.finder.input.current(),'zebra')
        text = await send({keys:['type: x'],screen:true})
        compare(text.includes('zebra x'),true)
        compare(ked.finder.input.current(),'zebra x')
        text = await send({keys:['esc']})
        compare(ked.finder.visible(),false)
        began = Date.now()
        text = await send({keys:['cmd+f','type:ab'],delay:60})
        slow = Date.now() - began
        compare((slow >= 3 * 60),true)
        compare(ked.finder.input.current(),'ab')
        began = Date.now()
        text = await send({keys:['esc','cmd+f','type:abc','esc'],delay:-5})
        fast = Date.now() - began
        compare((fast < 500),true)
        compare(ked.finder.visible(),false)
        text = await send({keys:['esc'],delay:'x'})
        compare(text,'sent 1 keys')
        text = await send({keys:['type:Hi','return','type:you']})
        compare(text,'sent 3 keys')
        compare(state.getText(),'Hi\nyouzebra\nquagga')
        result = await server.call('sendKeys',{keys:['type:no']})
        compare(result.isError,true)
        compare(textOf(result),'unsaved changes')
        var list1 = ['cmd+q','alt+q','ctrl+q','cmd+s','ctrl+s','shift+cmd+s','shift+ctrl+s']
        for (var _d_ = 0; _d_ < list1.length; _d_++)
        {
            combo = list1[_d_]
            result = await server.call('sendKeys',{keys:['type:a',combo]})
            compare(result.isError,true)
            compare(textOf(result),`not allowed: ${combo}`)
        }
        compare(state.getText(),'Hi\nyouzebra\nquagga')
        leave()
    }, true)
    await section("the editors of ked", async function ()
    {
        file = ked.testFile('coco/editors.txt')
        fs.writeFileSync(file,'zebra\nquagga\nzebra again')
        server = new coco({dir:util.testDir('coco-editors')})
        server.claudeCwd = ked.testDir()
        call = async function (name, args)
        {
            result = await server.call(name,args)
            return textOf(result)
        }
        queryEd = async function (args)
        {
            return JSON.parse(await call('queryKedEditor',args))
        }
        differ = ked.differ
        patch = belt.patchForGitDiff(['diff --git a/f.txt b/f.txt','--- a/f.txt','+++ b/f.txt','@@ -1,3 +1,3 @@',' one','-two','+TWO',' three'].join('\n'))
        sources = [{old:'one\ntwo\nthree\n',new:'one\nTWO\nthree\n'}]
        await ked.load('coco/editors.txt')
        ked.finder.show('zebra')
        main = await queryEd({})
        compare(main.name,'editor')
        compare(main.visible,true)
        same = await queryEd({editor:'editor'})
        compare(same.name,'editor')
        input = await queryEd({editor:'finder_input',from:1,to:1})
        compare(input.name,'finder_input')
        compare(input.file,null)
        compare(input.visible,true)
        compare(input.text,{from:1,to:1,lines:['zebra']})
        choices = await queryEd({editor:'finder_choices',lines:true})
        compare(choices.name,'finder_choices')
        compare(choices.text.lines.includes(' zebra'),true)
        text = await call('queryKedEditor',{editor:'nope'})
        compare(/^no such editor: nope, known: .*\beditor\b/.test(text),true)
        compare(text.includes('finder_input'),true)
        ked.finder.hide()
        differ.show()
        differ.showDiff(patch,'/work',sources,false)
        diffed = await queryEd({editor:'differ_diffed',from:1,to:5})
        compare(diffed.name,'differ_diffed')
        compare(diffed.text.lines.slice(2),['one','TWO','three'])
        gamma = await queryEd({editor:'differ_diffed_gamma',from:1,to:5})
        compare(gamma.name,'differ_diffed_gamma')
        compare(gamma.text.lines.slice(2),['one','two','three'])
        modes = JSON.parse(await call('queryKedModes',{editor:'differ_diffed',modes:['delta','gamma']}))
        compare(modes.delta.active,true)
        compare(modes.delta.solo,false)
        compare(modes.gamma,{active:false})
        gmodes = JSON.parse(await call('queryKedModes',{editor:'differ_diffed_gamma'}))
        compare(gmodes.gamma,true)
        compare(gmodes.delta,false)
        text = await call('queryKedModes',{editor:'nope'})
        compare(text.startsWith('no such editor: nope, known: '),true)
        one = JSON.parse(await call('queryKedOverlays',{overlays:['differ','finder']}))
        compare(one.differ.editors,['differ_input','differ_input2','differ_choices','differ_diffed','differ_diffed_gamma'])
        compare(one.finder.visible,false)
        ked.finder.show('zebra')
        one = JSON.parse(await call('queryKedOverlays',{overlays:['finder']}))
        compare(one.finder.editors,['finder_input','finder_input2','finder_choices'])
        ked.finder.hide()
        differ.showDiffed(false)
        differ.hide()
        mode.stop(differ.diffed.state,'delta')
        leave()
    })
    await section("the editor of ked", async function ()
    {
        file = ked.testFile('coco/editor.kode')
        fs.writeFileSync(file,'■box\n    go: a ->\n        a + 1')
        server = new coco({dir:util.testDir('coco-editor')})
        server.claudeCwd = ked.testDir()
        query = async function (args)
        {
            result = await server.call('queryKedEditor',args)
            return JSON.parse(textOf(result))
        }
        await ked.load('coco/editor.kode')
        state = ked.editor.state
        state.setSelections([])
        state.setHighlights([])
        state.setCursors([[3,1]])
        one = await query({})
        compare(one.file,'coco/editor.kode')
        compare(one.name,ked.editor.name)
        compare(one.dirty,false)
        compare(one.readOnly,false)
        compare(one.lines,3)
        compare(one.view,{x:0,line:1})
        compare(one.cursor,{line:2,col:4})
        compare(one.cursors,1)
        compare(one.selections,0)
        compare(one.highlights,0)
        compare(one.undo,state.h.length - 1)
        compare(one.redo,0)
        compare(one.wrap,{wrappable:state.wrappable,word:state.wrap.word,ranges:0})
        compare(one.scaling,state.scaling)
        compare(one.features,Object.keys(ked.editor.feats).filter(function (f)
        {
            return ked.editor.feats[f]
        }))
        compare(one.rows,ked.editor.cells.rows)
        compare(one.cols,ked.editor.cells.cols)
        compare(one.totalRows,state.totalRows())
        compare((one.text != null),false)
        compare((one.syntax != null),false)
        state.setCursors([[3,1],[0,2]])
        state.setSelections([[0,0,3,0],[4,2,7,2]])
        state.setHighlights([[1,1,3]])
        one = await query({cursors:true,selections:true,highlights:true})
        compare(one.cursors,[[2,4],[3,1]])
        compare(one.selections,[[1,1,1,4],[3,5,3,8]])
        compare(one.highlights,[[2,2,4]])
        one = await query({})
        compare(one.cursors,2)
        compare(one.selections,2)
        compare(one.highlights,1)
        one = await query({lines:true})
        compare(one.text,{from:1,to:3,lines:['■box','    go: a ->','        a + 1']})
        one = await query({from:2,to:2})
        compare(one.text,{from:2,to:2,lines:['    go: a ->']})
        one = await query({from:2})
        compare(one.text,{from:2,to:3,lines:['    go: a ->','        a + 1']})
        one = await query({from:0,to:99})
        compare(one.text,{from:1,to:3,lines:['■box','    go: a ->','        a + 1']})
        one = await query({from:5})
        compare(one.text,{from:5,to:3,lines:[]})
        state.setCursors([[0,0]])
        sx = ked.editor.syntaxAtPos([0,0])
        one = await query({syntax:true})
        compare(one.syntax,{line:1,col:1,class:sx.class,color:sx.color})
        state.setCursors([[2,1]])
        sx = ked.editor.syntaxAtPos([2,1])
        one = await query({syntax:true})
        compare(one.syntax,{line:2,col:3,class:sx.class,color:sx.color})
        state.setCursors([[4,0]])
        sx = ked.editor.syntaxAtPos([3,0])
        one = await query({syntax:true})
        compare(one.syntax,{line:1,col:4,class:sx.class,color:sx.color})
        state.setCursors([[20,0]])
        one = await query({syntax:true})
        compare(one.syntax,null)
        state.setSelections([])
        state.setHighlights([])
        state.setCursors([[0,0]])
        leave()
    })
    await section("the index of ked", async function ()
    {
        server = new coco({dir:util.testDir('coco-index')})
        server.claudeCwd = ked.testDir()
        query = async function (args)
        {
            result = await server.call('queryKedIndex',args)
            return textOf(result)
        }
        dir = util.testDir('coco-idx')
        kodeFile = slash.path(dir,'a.kode')
        jsFile = slash.path(dir,'a.js')
        fs.writeFileSync(kodeFile,`■zalpha□base
    zgo: a ->
        post.emit 'idx.one' a b
    zlater: ◯->
    @zmake: ->

ztop = x -> x

post.on 'idx.two' zalpha.zgo
post.on 'other.three' zalpha.zgo`)
        fs.writeFileSync(jsFile,"class zalpha\n{\n    zgo() {}\n}\n")
        await ked.indexer.index(kodeFile)
        await ked.indexer.index(jsFile)
        rel = slash.relative(dir,ked.testDir())
        saved = config.data
        config.data = {searcher:{exclude:['js']}}
        text = await query({classes:['zalpha']})
        compare(text,`class zalpha ${rel}/a.kode:1 □base\n  2 zgo\n  4 ◯zlater\n  5 @zmake`)
        text = await query({classes:['zalpha','nope'],all:true})
        compare(text.includes(`class zalpha ${rel}/a.js:1`),true)
        compare(text.includes(`class zalpha ${rel}/a.kode:1`),true)
        compare(text.endsWith('no class: nope'),true)
        text = await query({funcs:['zgo','ztop','nope']})
        compare(text,`zgo ${rel}/a.kode:2 zalpha\nztop ${rel}/a.kode:7\nno func: nope`)
        text = await query({funcs:['zlater','zmake']})
        compare(text,`zlater ${rel}/a.kode:4 zalpha ◯\nzmake ${rel}/a.kode:5 zalpha @`)
        text = await query({posts:['idx.']})
        compare(text,`emit idx.one ${rel}/a.kode:3 a b\non idx.two ${rel}/a.kode:9 zalpha.zgo`)
        text = await query({posts:['idx.two','zzz']})
        compare(text,`on idx.two ${rel}/a.kode:9 zalpha.zgo\nno post: zzz`)
        text = await query({})
        compare(text.includes(`${rel}/a.kode: zalpha`),true)
        compare(text.includes(`${rel}/a.js`),false)
        text = await query({all:true})
        compare(text.includes(`${rel}/a.js: zalpha`),true)
        prjcts.projects[dir] = {dir:dir,files:[kodeFile,jsFile,slash.path(dir,'b.md')]}
        prjcts.allFiles[kodeFile] = dir
        prjcts.allFiles[jsFile] = dir
        text = await query({files:kodeFile})
        compare(text,'a.kode\nb.md')
        text = await query({files:kodeFile,all:true})
        compare(text,'a.kode\na.js\nb.md')
        text = await query({files:kodeFile,match:'.js'})
        compare(text,'')
        text = await query({files:kodeFile,match:'.js',all:true})
        compare(text,'a.js')
        text = await query({dir:kodeFile})
        compare(text,dir)
        text = await query({files:kodeFile,dir:kodeFile})
        compare(text,`a.kode\nb.md\n${dir}`)
        result = await server.call('queryKedIndex',{dir:'/nowhere/at/all'})
        compare(result.isError,true)
        compare(textOf(result),'no project for /nowhere/at/all')
        delete prjcts.projects[dir]
        delete prjcts.allFiles[kodeFile]
        delete prjcts.allFiles[jsFile]
        ked.indexer.removeFile(kodeFile)
        ked.indexer.removeFile(jsFile)
        config.data = saved
    })
    await section("the diff in the differ overlay", async function ()
    {
        server = new coco({dir:util.testDir('coco-differ')})
        query = async function (args)
        {
            result = await server.call('queryKedOverlays',args)
            return JSON.parse(textOf(result))
        }
        differ = ked.differ
        patch = belt.patchForGitDiff(['diff --git a/f.txt b/f.txt','--- a/f.txt','+++ b/f.txt','@@ -1,3 +1,3 @@',' one','-two','+TWO',' three'].join('\n'))
        sources = [{old:'one\ntwo\nthree\n',new:'one\nTWO\nthree\n'}]
        differ.hide()
        differ.show()
        one = await query({overlays:['differ']})
        compare(one.differ.view,'list')
        compare((one.differ.diff != null),false)
        differ.showDiff(patch,'/work',sources,false)
        one = await query({overlays:['differ']})
        compare(one.differ.view,'diff')
        compare(one.differ.diff.variant,'commit')
        compare(one.differ.diff.solo,false)
        compare(one.differ.diff.side,'new')
        compare(one.differ.diff.files,['f.txt'])
        compare(one.differ.diff.cursor,0)
        compare(one.differ.diff.top,0)
        compare(one.differ.diff.new,[' f.txt ','','one','TWO','three'])
        compare(one.differ.diff.old,[' f.txt ','','one','two','three'])
        one = await query({overlays:['differ'],rows:3})
        compare(one.differ.diff.new,[' f.txt ','','one'])
        compare(one.differ.diff.old,[' f.txt ','','one'])
        one = await query({overlays:['differ'],rows:0})
        compare((one.differ.diff.new != null),false)
        compare((one.differ.diff.old != null),false)
        differ.showDiff(patch,'/work',sources,true)
        one = await query({overlays:['differ']})
        compare(one.differ.diff.solo,true)
        compare((one.differ.diff.old != null),false)
        differ.diffOnly = true
        one = await query({overlays:['differ']})
        compare(one.differ.diff.variant,'file')
        differ.diffOnly = false
        differ.showDiffed(false)
        differ.hide()
        mode.stop(differ.diffed.state,'delta')
        one = await query({overlays:['differ']})
        compare(one.differ,{visible:false})
    })
    await section("the modes of ked", async function ()
    {
        server = new coco({dir:util.testDir('coco-modes')})
        query = async function (args)
        {
            result = await server.call('queryKedModes',args)
            return JSON.parse(textOf(result))
        }
        state = ked.editor.state
        was = mode.isActive(state,'novim')
        if (was)
        {
            mode.stop(state,'novim')
        }
        all = await query({})
        compare(Object.keys(all),mode.names())
        compare(all.novim,false)
        mode.start(state,'novim')
        all = await query({})
        compare(all.novim,true)
        one = await query({modes:['novim']})
        compare(Object.keys(one),['novim'])
        compare(one.novim.active,true)
        compare(one.novim.searchText,'')
        compare(one.novim.name,'novim')
        compare((one.novim.state != null),false)
        compare((one.novim.exHistory != null),false)
        mode.get(state,'novim').searchText = 'x'.repeat(500)
        one = await query({modes:['novim']})
        compare(one.novim.searchText,'…502 chars')
        inst = mode.get(state,'novim')
        inst.searchText = ''
        inst.nested = {a:[1,'b'],c:{d:true}}
        inst.mixed = [1,{e:new Map}]
        inst.deep = {a:{b:{c:1}}}
        inst.holes = {a:null}
        one = await query({modes:['novim']})
        compare(one.novim.nested,{a:[1,'b'],c:{d:true}})
        compare((one.novim.mixed != null),false)
        compare((one.novim.deep != null),false)
        compare((one.novim.holes != null),false)
        mode.stop(state,'novim')
        one = await query({modes:['novim']})
        compare(one.novim.active,false)
        compare(one.novim.name,'novim')
        result = await server.call('queryKedModes',{modes:['novim','nope','nada']})
        compare(result.isError,true)
        compare(textOf(result),'no such mode: nope, nada')
        if (was)
        {
            mode.start(state,'novim')
        }
    })
    await section("the config of ked", async function ()
    {
        server = new coco({dir:util.testDir('coco-config')})
        query = async function (args)
        {
            result = await server.call('queryKedConfig',args)
            return textOf(result)
        }
        saved = config.data
        config.data = {zen:{enable:true},fishy:{ipc:false},name:'ked',list:['a','b'],sourceFileExtensions:['kode','js']}
        text = await query({})
        compare(text,'{"zen":{"enable":true},"fishy":{"ipc":false},"name":"ked","list":["a","b"]}')
        text = await query({value:'sourceFileExtensions'})
        compare(text,'["kode","js"]')
        text = await query({values:['name','sourceFileExtensions']})
        compare(text,'{"name":"ked","sourceFileExtensions":["kode","js"]}')
        text = await query({value:'zen.enable'})
        compare(text,'true')
        text = await query({value:'name'})
        compare(text,'"ked"')
        text = await query({value:'zen'})
        compare(text,'{"enable":true}')
        text = await query({values:['name','fishy.ipc']})
        compare(text,'{"name":"ked","fishy.ipc":false}')
        text = await query({value:'list',values:['name']})
        compare(text,'{"list":["a","b"],"name":"ked"}')
        result = await server.call('queryKedConfig',{value:'nope'})
        compare(result.isError,true)
        compare(textOf(result),'no such key: nope')
        result = await server.call('queryKedConfig',{values:['name','a.b','zen.x']})
        compare(result.isError,true)
        compare(textOf(result),'no such key: a.b, zen.x')
        config.data = saved
    })
    await section("the screen of ked", async function ()
    {
        file = ked.testFile('coco/screen.txt')
        fs.writeFileSync(file,'zebra\nquagga\n')
        server = new coco({dir:util.testDir('coco-screen')})
        query = async function (args)
        {
            result = await server.call('queryKedScreen',args)
            return textOf(result)
        }
        await ked.load('coco/screen.txt')
        ked.draw()
        plain = await query({})
        compare(plain.includes('zebra'),true)
        compare(plain.includes('quagga'),true)
        compare(plain.includes('\x1b'),false)
        compare(plain.split('\n').length,ked.t.rows())
        both = await query({fg:true,bg:true})
        compare(both.includes('\x1b[48;2;'),true)
        compare(both.includes('\x1b[38;2;'),true)
        all = plain.split('\n')
        head = await query({from:1,to:2})
        compare(head.split('\n'),all.slice(0,2))
        tail = await query({from:all.length - 1})
        compare(tail.split('\n'),all.slice(all.length - 2))
        mid = await query({from:2,to:2})
        compare(mid,all[1])
        over = await query({from:all.length - 1,to:9999})
        compare(over.split('\n'),all.slice(all.length - 2))
        inverted = await query({from:5,to:2})
        compare(inverted,'')
        coloredRows = await query({fg:true,from:1,to:1})
        compare(coloredRows.split('\n').length,1)
        compare(coloredRows.includes('\x1b[38;2;'),true)
        zero = await query({from:0,to:1})
        compare(zero,all[0])
        max = cocoTools.SCREEN_MAX
        cocoTools.SCREEN_MAX = coloredRows.length + 1
        big = await query({fg:true})
        compare(big.startsWith('screen too large'),true)
        compare(big.includes('from and to'),true)
        small = await query({fg:true,from:1,to:1})
        compare(small.startsWith('screen too large'),false)
        cocoTools.SCREEN_MAX = max
        onlyFg = await query({fg:true})
        compare(onlyFg.includes('\x1b[38;2;'),true)
        compare(onlyFg.includes('\x1b[48;2;'),false)
        onlyBg = await query({bg:true})
        compare(onlyBg.includes('\x1b[48;2;'),true)
        compare(onlyBg.includes('\x1b[38;2;'),false)
        compare(plain.includes('\nimages\n'),false)
        ked.t.write('\x1b_Gq=2,a=d,d=A\x1b\\')
        text = await query({img:true})
        compare(text.endsWith('\n\nimages\nnone'),true)
        ked.t.setCursor(4,2)
        ked.t.write('\x1b_Gq=1,a=p,i=9,p=1,X=1,Y=2,w=40,h=20,z=5,C=1\x1b\\')
        ked.t.setCursor(0,0)
        ked.t.write('\x1b_Gq=1,a=p,i=10,p=3,X=0,Y=0,w=8,h=16,z=1,C=1\x1b\\')
        ked.t.imgNames[9] = 'testimg'
        text = await query({img:true})
        compare(text.endsWith('\n\nimages\nimage id 10 pl 3 row 1 col 1 8x16px +0,0 z1\ntestimg id 9 pl 1 row 3 col 5 40x20px +1,2 z5'),true)
        text = await query({img:true,fg:true})
        compare(text.includes('\x1b[38;2;'),true)
        compare(text.endsWith('z1\ntestimg id 9 pl 1 row 3 col 5 40x20px +1,2 z5'),true)
        ked.t.imgNames[20] = 'strip'
        for (n = 0; n < 5; n++)
        {
            ked.t.setCursor(7,4 + n)
            ked.t.write(`\x1b_Gq=1,a=p,i=20,p=${n + 1},X=0,Y=${n},z=0,C=1\x1b\\`)
        }
        ked.t.setCursor(8,4)
        ked.t.write('\x1b_Gq=1,a=p,i=20,p=9,X=0,Y=0,z=0,C=1\x1b\\')
        text = await query({img:true})
        compare(text.endsWith('z1\ntestimg id 9 pl 1 row 3 col 5 40x20px +1,2 z5\nstrip ×6 rows 5-9 cols 8-9'),true)
        text = await query({imgs:['strip']})
        compare(text.endsWith('z5\nstrip id 20 pl 1 row 5 col 8 0x0px +0,0 z0\nstrip id 20 pl 9 row 5 col 9 0x0px +0,0 z0\nstrip id 20 pl 2 row 6 col 8 0x0px +0,1 z0\nstrip id 20 pl 3 row 7 col 8 0x0px +0,2 z0\nstrip id 20 pl 4 row 8 col 8 0x0px +0,3 z0\nstrip id 20 pl 5 row 9 col 8 0x0px +0,4 z0'),true)
        compare(text.includes('strip ×'),false)
        ked.t.write('\x1b_Gq=2,a=d,d=A\x1b\\')
        delete ked.t.imgNames[9]
        delete ked.t.imgNames[20]
        leave()
    })
}
toExport["coco"]._section_ = true
toExport["bridge"] = async function ()
{
    await section("finds its ked", async function ()
    {
        dir = util.testDir('coco-locks')
        writeLock(dir,process.pid,['/work'])
        writeLock(dir,process.ppid,['/work/deep'])
        writeLock(dir,2147483646,['/work/deep/x'])
        fs.writeFileSync(slash.path(dir,'junk.json'),'{oops')
        fs.writeFileSync(slash.path(dir,'other.txt'),'')
        fs.utimesSync(slash.path(dir,`${process.pid}.json`),1000,1000)
        compare((await findPid(dir,'/work/deep/x')),process.ppid)
        compare((await findPid(dir,'/work/deep')),process.ppid)
        compare((await findPid(dir,'/work/other')),process.pid)
        compare((await findPid(dir,'/workers')),process.ppid)
        compare((await findPid(dir,'/elsewhere')),process.ppid)
        compare((await findPid(slash.path(dir,'none'),'/work')),undefined)
        b = new bridge({dir:dir,cwd:'/work/deep',input:new stream.PassThrough})
        found = await b.findKed()
        compare(found.socket,slash.path(dir,`${process.ppid}.sock`))
    })
    await section("lists its tools without ked", async function ()
    {
        b = bridged(util.testDir('coco-empty'),'/work')
        b.send(request(1,'initialize',{protocolVersion:'2025-11-25'}))
        reply = await b.next()
        compare(reply.result.serverInfo.name,'ked')
        compare(reply.result.protocolVersion,'2025-11-25')
        compare(reply.result.capabilities,{tools:{listChanged:true}})
        b.send({jsonrpc:'2.0',method:'notifications/initialized'})
        b.send(request(2,'ping'))
        reply = await b.next()
        compare(reply,{jsonrpc:'2.0',id:2,result:{}})
        b.send(request(3,'tools/list'))
        reply = await b.next()
        b.send(request(4,'nope'))
        reply = await b.next()
        compare(reply.error,{code:-32601,message:'method not found: nope'})
        b.raw('{oops')
        reply = await b.next()
        compare(reply,{jsonrpc:'2.0',id:null,error:{code:-32700,message:'parse error'}})
        result = await bridgeCall(b,5,'revealFile',{filePath:'/work/a.kode'})
        compare(result,{content:[{type:'text',text:'ked is not running'}],isError:true})
        b.close()
    })
    await section("follows the tools of a restarted ked", async function ()
    {
        server = await serving('coco-restart')
        b = bridged(server.dir,'/work')
        b.send(request(1,'tools/list'))
        reply = await b.next()
        await server.stop()
        only = {only:{description:'the only tool',inputSchema:{type:'object'}}}
        again = await serving('coco-restart',{tools:only})
        reply = await b.next()
        compare(reply,{jsonrpc:'2.0',method:'notifications/tools/list_changed'})
        b.send(request(2,'tools/list'))
        reply = await b.next()
        compare(reply.result.tools,[{name:'only',description:'the only tool',inputSchema:{type:'object'}}])
        await again.stop()
        b.close()
    })
    await section("reconnects to a ked that comes back late", async function ()
    {
        server = await serving('coco-late')
        b = bridged(server.dir,'/work',{retries:2,slowMs:20})
        b.send(request(1,'tools/list'))
        reply = await b.next()
        await server.stop()
        await sleep(100)
        again = await serving('coco-late',{tools:{only:{description:'the only tool',inputSchema:{type:'object'}}}})
        reply = await b.next()
        compare(reply,{jsonrpc:'2.0',method:'notifications/tools/list_changed'})
        compare(again.claudeCwd,'/work')
        await again.stop()
        b.close()
    })
    await section("calls the tools of ked", async function ()
    {
        await ked.load('files/text/multi.txt')
        file = ked.testPath('files/text/ipsum.txt')
        server = await serving('coco-ked')
        b = bridged(server.dir,'/work')
        result = await bridgeCall(b,1,'revealFile',{filePath:file,line:3,endLine:4})
        compare(result,{content:[{type:'text',text:`Revealed ${file}:3`}]})
        compare(server.claudePid,4242)
        compare(server.claudeCwd,'/work')
        compare(ked.currentFile,file)
        state = ked.editor.state
        compare(state.mainCursor(),[0,2])
        compare(state.s.selections,[[0,2,kseg.str(state.s.lines[3]).length,3]])
        result = await bridgeCall(b,2,'revealFile',{filePath:file,line:99})
        compare(state.mainCursor(),[0,state.s.lines.length - 1])
        compare(state.s.selections,[])
        result = await bridgeCall(b,3,'revealFile',{filePath:ked.testPath('files/text/nope.txt')})
        compare(result,{content:[{type:'text',text:`no such file: ${ked.testPath('files/text/nope.txt')}`}],isError:true})
        compare(ked.currentFile,file)
        single = ked.testPath('files/text/single.txt')
        result = await bridgeCall(b,9,'revealFiles',{files:[{filePath:ked.testPath('files/text/multi.txt'),line:2},{filePath:ked.testPath('files/text/nope.txt')},{filePath:single}]})
        compare(textOf(result).split('\n'),[`Revealed ${ked.testPath('files/text/multi.txt')}:2`,`no such file: ${ked.testPath('files/text/nope.txt')}`,`Revealed ${single}:1`])
        compare(ked.currentFile,single)
        compare(ked.title.titletabs.paths().map(function (f)
        {
            return slash.file(f)
        }).sort(),['ipsum.txt','multi.txt'])
        ked.title.titletabs.clear()
        result = await bridgeCall(b,10,'revealFiles',{files:[]})
        compare(result,{content:[{type:'text',text:'no files'}],isError:true})
        result = await bridgeCall(b,4,'nope',{})
        compare(result,{content:[{type:'text',text:'unknown tool: nope'}],isError:true})
        result = await bridgeCall(b,5,'showMessage',{title:'built'})
        compare(result,{content:[{type:'text',text:'message shown'}]})
        title = ked.title.msg
        compare(title.text,'built')
        compare(title.symbol,'')
        compare(ked.title.msgTimer,undefined)
        ked.title.clearMessage()
        turns = ked.nutshell.turns
        compare(turns.msgs.slice(-1)[0].text,'built')
        compare(turns.msgs.slice(-1)[0].symbol,title.symbol)
        turns.clear()
        result = await bridgeCall(b,6,'showMessage',{title:'long',body:'one\ntwo'})
        compare(title.text,undefined)
        compare(turns.msgs.length,1)
        compare(turns.msgs[0].text,'long')
        compare(turns.msgs[0].body,'one\ntwo')
        turns.clear()
        compare(ked.title.titletabs.tabs.map(function (t)
        {
            return t.label
        }),['long'])
        ked.title.titletabs.clear()
        result = await bridgeCall(b,7,'showDiff',{rev:'HEAD'})
        compare(result,{content:[{type:'text',text:'not in a git repo: /work'}],isError:true})
        await server.stop()
        result = await bridgeCall(b,8,'revealFile',{filePath:file})
        compare(textOf(result),'ked is not running')
        b.close()
        leave()
    }, true)
}
toExport["bridge"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9jb2NvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQWtCLFdBQVg7T0FBZ0IsZ0JBQWhCO09BQTBCLGFBQTFCOztPQUNXLGFBQVg7O09BQ1csV0FBWDs7T0FDWSxXQUFQOztPQUNNLFlBQVI7T0FBYyxXQUFkO09BQW1CLFdBQW5CO09BQXdCLFdBQXhCOztPQUNBLFVBQUE7SUFBUTs7T0FDZCxTQUFBO09BQUcsVUFBQTtPQUFJLGFBQUE7T0FBTyxlQUFBOztBQUVsQixTQUFTLEtBQUs7QUFDZCxRQUFTLEtBQUs7O0FBRWQsb0JBQVUsSUFBRyxRQUFPOztZQUFVLFFBQVEsTUFBTSxHQUFHLEdBQUcsT0FBTyxPQUFPLE9BQU87OztBQUV2RSxvQkFBVSxLQUFJLEtBQUk7Ozs7SUFDZCxZQUFhLE9BQU87SUFDcEIsYUFBYSxPQUFPO0lBQ3BCLFVBQVUsU0FBUyxpQkFBZ0IsTUFBTTtJQUN6QztJQUNBO0lBQ0EsUUFBUSxHQUFHLGlCQUFROzs7O1FBQ2YsTUFBTSxLQUFLLE1BQU07WUFDZCxRQUFROzttQkFBUyxRQUFRLFFBQVE7Ozs7bUJBQVUsTUFBTSxLQUFLOzs7SUFDN0QsUUFBUSxPQUFPLE9BQU8sUUFBUSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksS0FBSyxNQUFNLE1BQU0sT0FBTyxPQUFPLFFBQVEsSUFBSTtZQUM3RixlQUFROztlQUFRLE1BQU0sS0FBSyxLQUFLLFVBQVUsT0FBTztNQUNqRCxjQUFROztlQUFTLE1BQU0sS0FBSyxPQUFPO01BQ25DOztnQkFBVSxNQUFNLFNBQVMsUUFBUSxRQUFRLE1BQU0sZUFBZSxrQkFBUzs7bUJBQVksUUFBUSxLQUFLOztNQUNoRzs7UUFBVSxNQUFNLEtBQUs7ZUFBTyxFQUFFO01BQzlCLE9BQVE7OztBQUVaLDZCQUFhLEdBQUUsSUFBRyxNQUFLOzs7O0lBQ25CLEVBQUUsS0FBSyxRQUFRLEdBQUcsY0FBYyxLQUFLLEtBQUssVUFBVTtJQUNwRCxjQUFTLEVBQUU7V0FDWCxNQUFNOzs7QUFFViwwQkFBVSxNQUFLOzs7O0lBQ1gsYUFBYSxLQUFLLE9BQU8sUUFBUSxJQUFJLEtBQUssUUFBUSxNQUFNLFNBQVMsVUFBVTtVQUN6RSxPQUFPO1dBQ1Q7OztBQUVKLHNCQUFZLEtBQUksS0FBSTs7SUFDaEIsR0FBRyxVQUFVLEtBQUksVUFBVTtXQUMzQixHQUFHLGNBQWMsTUFBTSxLQUFLLE9BQU8sWUFBWSxLQUFLLFdBQVUsSUFBSSxJQUFJLFFBQVE7OztBQUVsRiwwQkFBVSxLQUFJOzs7O0lBQ1YsUUFBUSxRQUFPLElBQUksSUFBSSxJQUFJLElBQUksVUFBVSxPQUFPO0lBQ2hELGFBQVEsRUFBRTtZQUNWLGVBQUEsS0FBTTs7O0FBRVYsbUJBQVM7O1dBQVUsT0FBTyxRQUFRLEdBQUc7OztBQUVyQzs7SUFDSSxJQUFJLE1BQU0sVUFBVTtXQUNwQixJQUFJOzs7QUFFUixxQkFBVyxJQUFHLEtBQUk7O1lBQU8sR0FBRyxHQUFHLElBQUksSUFBSSx1QkFBdUIsSUFBSSxJQUFJLFNBQVM7OztBQUUvRSxzQkFBWTs7OztJQUNSLE1BQU0sS0FBSyxRQUFRO3dCQUNQLE9BQU8sS0FBSyxTQUFTLFFBQVE7OztRQUFyQztRQUNBLEdBQUcsY0FBYyxNQUFNLEtBQUssSUFBSSxNQUFNOztJQUMxQztJQUNBLGdCQUFNLE1BQUs7Ozs7UUFDUCxNQUFNLE1BQUssS0FBSyxLQUFLLE1BQU07WUFDeEIsS0FBSyxPQUFNOztZQUNWLE9BQU8sUUFBUSxNQUFNLEtBQUssS0FBSzttQkFDN0IsUUFBUSxRQUFRLEtBQUssWUFBWSxPQUFPLFFBQVE7O2VBQ3RELFFBQVEsUUFBUTs7SUFDcEIsV0FBVyxPQUFNLElBQUksSUFBSSxJQUFJO1lBQzdCLE1BQU0sS0FBSyxNQUFNLE1BQU0sSUFBSTs7O0FBRS9CLG1CQUFTOztXQUFTLE1BQU0saUJBQVE7O2VBQU0sRUFBRSxLQUFLLE9BQU07T0FBTSxjQUFLOztlQUFNLEVBQUUsS0FBSyxNQUFNLEdBQUcsUUFBTyxFQUFFLFNBQVMsRUFBRTs7Ozs7OztRQU1oRyxNQUFNLEtBQUssUUFBUTtRQUNuQixHQUFHLGNBQWMsTUFBTSxLQUFLLE9BQU8sUUFBUSxZQUFZO1FBQ3ZELGVBQVUsUUFBUTtRQUNBLFFBQWxCLE9BQU8sV0FBYSxNQUFNLEtBQUssT0FBTyxRQUFRO1FBQ00sUUFBcEQsS0FBSyxNQUFNLEdBQUcsYUFBYSxPQUFPLFNBQVMsVUFBVyxJQUFJLFFBQVEsSUFBSSxTQUFTO2NBRTdFLE9BQU8sWUFBWSxTQUFTO1FBQzhCLFFBQTVELEtBQUssTUFBTSxHQUFHLGFBQWEsT0FBTyxTQUFTLFNBQVMsU0FBVyxTQUFTO2NBRXRFLE9BQU87UUFDd0IsUUFBakMsR0FBRyxXQUFXLE9BQU8sWUFBYztRQUNKLFFBQS9CLEdBQUcsV0FBVyxPQUFPLFVBQVk7Ozs7UUFJakMsT0FBUSxJQUFJLFNBQVM7UUFDckIsR0FBRyxjQUFjLEtBQUs7Y0FDcEIsSUFBSSxLQUFLO1FBQ1gsUUFBUSxJQUFJLE9BQU87UUFDbkIsTUFBTSxhQUFhLEVBQUU7UUFDRSxRQUF2QixVQUFVLGFBQWU7UUFFekIsTUFBTSxnQkFBZ0IsRUFBRSxFQUFFLEVBQUU7UUFDTCxRQUF2QixVQUFVLGFBQWU7UUFFekIsSUFBSTtRQUNKLE1BQU0sT0FBTztRQUNiLE1BQU0sYUFBYSxFQUFFO1FBQ0UsUUFBdkIsVUFBVSxhQUFlO1FBRXpCLE1BQU0sZ0JBQWdCLEVBQUUsRUFBRSxFQUFFO1FBQ0wsUUFBdkIsVUFBVSxhQUFlO1FBRXpCLElBQUksY0FBYyxPQUFPO2NBQ3ZCLElBQUksUUFBUSxJQUFJLE1BQU0sVUFBVSxLQUFLLEdBQUc7UUFDMUMsTUFBTSxhQUFhLEVBQUU7UUFDRSxRQUF2QixVQUFVLGFBQWU7UUFFaUQsUUFBMUUsVUFBVSxZQUFZLG9EQUFzRDtRQUN0QyxRQUF0QyxVQUFVLFlBQVksVUFBa0I7UUFDRixRQUF0QyxVQUFVLFlBQVksY0FBa0I7UUFDRixRQUF0QyxVQUFVLFlBQVksVUFBa0I7UUFDRixRQUF0QyxVQUFVLFlBQVksYUFBa0I7UUFDRixRQUF0QyxVQUFVLFlBQVksSUFBa0I7UUFDQSxRQUF4QyxVQUFVLFlBQVksa0JBQW9COzs7O1FBSUEsUUFBMUMsVUFBVSxXQUFXLGVBQXVCO1FBQ0YsUUFBMUMsVUFBVSxXQUFXLG9CQUF1QjtRQUNGLFFBQTFDLFVBQVUsV0FBVyxhQUF1QjtRQUNGLFFBQTFDLFVBQVUsV0FBVyxjQUF1QjtRQUNGLFFBQTFDLFVBQVUsV0FBVyxtQkFBdUI7Ozs7UUFJRixRQUExQyxVQUFVLGFBQWEsYUFBcUI7UUFDRixRQUExQyxVQUFVLGFBQWEsZ0JBQXFCO1FBQ0YsUUFBMUMsVUFBVSxhQUFhLFlBQXFCO1FBQ0YsUUFBMUMsVUFBVSxhQUFhLFdBQXFCO1FBQ0YsUUFBMUMsVUFBVSxhQUFhLFlBQXFCO1FBQ1MsUUFBckQsVUFBVSxhQUFhLDhCQUFnQztvQkFDN0MsYUFBYSxZQUFZLHFCQUFxQjs7O1lBQXBEO1lBQ2dELFFBQWhELFVBQVUsYUFBYSxVQUFVLFdBQVcsSUFBTTs7UUFFdEQsSUFBSSxjQUFjLFFBQVE7Y0FDeEIsSUFBSSxRQUFRLElBQUksTUFBTSxVQUFVLEtBQUssR0FBRztRQUNuQixRQUF2QixVQUFVLGFBQWU7UUFFekI7Ozs7UUFJQSxNQUFNLElBQUksU0FBUztRQUNuQixNQUFNLElBQUksU0FBUztRQUNuQixHQUFHLGNBQWMsSUFBSTtRQUNyQixHQUFHLGNBQWMsSUFBSTtRQUNyQixhQUFhLE1BQUssSUFBSSxLQUFLLFFBQVE7UUFFbkMsT0FBTyxZQUFZLElBQUk7UUFDdkIsUUFBUSxJQUFJLE9BQU87UUFDbkIsd0JBQVE7Ozs7WUFDSixlQUFVLE9BQU8sS0FBSyxnQkFBZ0I7bUJBQ3RDLE9BQU87O2NBRVQsSUFBSSxLQUFLO1FBQ1gsTUFBTSxhQUFhLEVBQUU7UUFDckIsTUFBTSxPQUFPO1FBQ2IsSUFBSTtjQUNGLElBQUksS0FBSztRQUNYLE1BQU07UUFDTixNQUFNLGFBQWEsRUFBRTtRQUNyQixhQUFRO1FBQ0gsUUFBTCxLQUFPO1FBRVAsTUFBTSxnQkFBZ0IsRUFBRSxFQUFFLEVBQUU7UUFDNUIsTUFBTSxhQUFhLEVBQUU7UUFDckIsYUFBUTtRQUNILFFBQUwsS0FBTztRQUVQLGFBQVEsT0FBTSxLQUFLO1FBQ2QsUUFBTCxLQUFPO1FBRVAsTUFBTTtRQUNOLGFBQVEsT0FBTSxlQUFlO1FBQ3hCLFFBQUwsTUFBUSxnQ0FBZ0MsR0FBRyxtQkFBbUIsNkJBQTZCLGtCQUFrQixPQUFPLFFBQVEsU0FBUyxVQUFVLEtBQUs7UUFFcEosTUFBTSxPQUFPO1FBQ2IsYUFBUSxPQUFNLGVBQWU7UUFDVCxRQUFwQixLQUFLLE1BQU0sTUFBTSxHQUFLO1FBQ0EsUUFBdEIsS0FBSyxTQUFTLFFBQVU7UUFDRCxRQUF2QixLQUFLLFNBQVMsU0FBVztRQUV6QixJQUFJLGNBQWMsUUFBUTtRQUMxQixhQUFRLE9BQU0sS0FBSztRQUNRLFFBQTNCLEtBQUssTUFBTSxNQUFNLE1BQU0sS0FBTztRQUM5QixJQUFJLE1BQU0sVUFBVSxLQUFLO1FBRXpCOzs7O1FBSUEsYUFBYSxNQUFLLElBQUksS0FBSyxRQUFRO1FBQ25DLHdCQUFROzs7O1lBQ0osZUFBVSxPQUFPLEtBQUssbUJBQW1CO21CQUN6QyxLQUFLLE1BQU0sT0FBTzs7UUFDdEIsU0FBUyxPQUFPLFNBQVMsU0FBUyxTQUFTLFFBQVEsUUFBUSxTQUFTLFVBQVUsU0FBUyxXQUFXLFdBQVc7UUFDN0c7Ozs7aUNBQTBDOzs7Z0JBQVI7Z0JBQXJCLElBQUksTUFBTTs7O1FBRXZCLE9BQU8sSUFBSSxTQUFTO1FBQ3BCLEdBQUcsY0FBYyxLQUFLO2NBQ3BCLElBQUksS0FBSztRQUNYO1FBRUEsY0FBUztRQUNILFFBQU47UUFFQSxJQUFJLE9BQU87UUFDWCxjQUFTO1FBQ0gsUUFBTixPQUFTO1FBQ1QsSUFBSSxPQUFPO1FBRVgsSUFBSSxPQUFPLEtBQUs7UUFDaEIsY0FBUztRQUNILFFBQU4sT0FBUztRQUVULFlBQU8sT0FBTSxVQUFVLFNBQVM7UUFDTixRQUExQixPQUFPLEtBQUssTUFBaUIsU0FBUztRQUNaLFFBQTFCLElBQUksUUFBd0IsUUFBUTtRQUNWLFFBQTFCLElBQUksT0FBTyxRQUFpQjtRQUNGLFFBQTFCLElBQUksT0FBTyxNQUFpQjtRQUNGLFFBQTFCLElBQUksT0FBTyxNQUFpQjtRQUNGLFFBQTFCLElBQUksT0FBTyxTQUFpQjtRQUNGLFFBQTFCLElBQUksT0FBTyxRQUFRLElBQVM7UUFDRixRQUExQixJQUFJLE9BQU8sUUFBUSxLQUFTO1FBQ0YsUUFBMUIsSUFBSSxPQUFPLE1BQWtCLFNBQVMsU0FBUztRQUUvQyxZQUFPLE9BQU0sVUFBVSxVQUFVLEtBQUs7UUFDWixRQUExQixJQUFJLE9BQU8sTUFBa0IsU0FBUztRQUNaLFFBQTFCLElBQUksT0FBTyxNQUFpQjtRQUU1QixZQUFPLE9BQU0sVUFBVSxVQUFVLEtBQUs7UUFDWixTQUExQixJQUFJLE9BQU8sY0FBaUI7UUFFNUIsZUFBVSxPQUFPLEtBQUssb0JBQW1CLFVBQVUsU0FBUyxPQUFPO1FBQ3BELFFBQWYsT0FBTyxRQUFVO1FBQ0YsUUFBZixPQUFPLFFBQVU7UUFFakI7UUFDQTs7OztRQUlBLGFBQWEsTUFBSyxJQUFJLEtBQUssUUFBUTtRQUNuQyx3QkFBUTs7WUFDSixlQUFVLE9BQU8sS0FBSyxnQkFBZ0I7bUJBQ3RDLE9BQU87O1FBRVgsS0FBSyxLQUFLLFlBQVksT0FBTSxFQUFFO1FBQzlCLEtBQUssS0FBSztRQUNWLEtBQUssS0FBSyxZQUFZO1FBRXRCLGFBQVMsT0FBTSxNQUFNO1FBQ3JCLFFBQVEsS0FBSyxNQUFNO1FBQ04sUUFBYixNQUFNLE9BQVM7UUFDdUQsUUFBdEUsdURBQXVELEtBQUssTUFBTSxJQUFNO1FBQ0YsUUFBdEUsMkNBQTJDLEtBQUssTUFBTSxJQUFrQjtRQUNGLFFBQXRFLDZDQUE2QyxLQUFLLE1BQU0sSUFBZ0I7UUFFeEUsYUFBUSxPQUFNLE1BQU0sVUFBVSxPQUFPO1FBQ2IsUUFBeEIsS0FBSyxNQUFNLE1BQU0sT0FBUztRQUNDLFFBQTNCLEtBQUssU0FBUyxhQUFlO1FBRTdCLGdCQUFXLE1BQU0sR0FBRyxNQUFNLEtBQUssR0FBRyxNQUFNO1FBQ3hDLGFBQVEsT0FBTSxNQUFNLFVBQVUsTUFBTTtRQUNTLFFBQTdDLEtBQUssTUFBTSxNQUFNLGNBQUs7O21CQUFNLEVBQUUsTUFBTSxLQUFLO1lBQU8sWUFBWTtRQUU1RCxhQUFRLE9BQU0sTUFBTSxVQUFVLE1BQU0sT0FBSztRQUNwQyxRQUFMLHdCQUEwQixPQUFLO1FBRS9CLGFBQVEsT0FBTSxNQUFNO1FBQ2YsUUFBTCxLQUFPO1FBRVAsYUFBUSxPQUFNLE9BQU87UUFDRyxRQUF4QixLQUFLLE1BQU0sTUFBTSxPQUFTOzs7O1FBSTFCLE9BQU8sSUFBSSxTQUFTO1FBQ3BCLEdBQUcsY0FBYyxLQUFLO1FBQ3RCLGFBQWEsTUFBSyxJQUFJLEtBQUssUUFBUTtRQUNuQyx1QkFBTzs7WUFDSCxlQUFVLE9BQU8sS0FBSyxXQUFXO21CQUNqQyxPQUFPOztRQUNYLFFBQVEsSUFBSSxPQUFPO2NBRWpCLElBQUksS0FBSztRQUNYLE1BQU0sYUFBYSxFQUFFO1FBRXJCLGFBQVEsTUFBSyxNQUFNLFFBQVE7UUFDdEIsUUFBTCxLQUFPO1FBQ3VCLFFBQTlCLElBQUksT0FBTyxVQUFxQjtRQUNGLFFBQTlCLElBQUksT0FBTyxNQUFNLFVBQWU7UUFFaEMsYUFBUSxNQUFLLE1BQU0sV0FBVyxPQUFPO1FBQ1AsUUFBOUIsS0FBSyxTQUFTLFdBQWtCO1FBQ0YsUUFBOUIsSUFBSSxPQUFPLE1BQU0sVUFBZTtRQUVoQyxhQUFRLE1BQUssTUFBTTtRQUNXLFFBQTlCLElBQUksT0FBTyxVQUFxQjtRQUVoQyxRQUFTLEtBQUs7UUFDZCxhQUFTLE1BQUssTUFBTSxRQUFRLFdBQVcsTUFBTTtRQUM3QyxPQUFTLEtBQUssUUFBUTtRQUNRLFNBQTdCLFFBQVEsSUFBRSxJQUFxQjtRQUNGLFFBQTlCLElBQUksT0FBTyxNQUFNLFVBQWU7UUFFaEMsUUFBUyxLQUFLO1FBQ2QsYUFBUyxNQUFLLE1BQU0sTUFBTSxRQUFRLFdBQVcsT0FBTyxNQUFNO1FBQzFELE9BQVMsS0FBSyxRQUFRO1FBQ1EsU0FBN0IsT0FBTyxLQUF3QjtRQUNGLFFBQTlCLElBQUksT0FBTyxVQUFxQjtRQUVoQyxhQUFRLE1BQUssTUFBTSxPQUFPLE1BQU07UUFDM0IsUUFBTCxLQUFPO1FBRVAsYUFBUSxNQUFLLE1BQU0sVUFBVSxTQUFTO1FBQ2pDLFFBQUwsS0FBTztRQUN1QixRQUE5QixNQUFNLFVBQTBCO1FBRWhDLGVBQVUsT0FBTyxLQUFLLFlBQVcsTUFBTTtRQUNULFFBQTlCLE9BQU8sUUFBeUI7UUFDRixRQUE5QixPQUFPLFFBQXlCO3FCQUVsQixRQUFRLFFBQVEsU0FBUyxRQUFRLFNBQVMsY0FBYzs7O1lBQWxFO1lBQ0EsZUFBVSxPQUFPLEtBQUssWUFBVyxNQUFNLFNBQVM7WUFDdEIsUUFBMUIsT0FBTyxRQUFxQjtZQUNGLFFBQTFCLE9BQU8sd0JBQXFDOztRQUNsQixRQUE5QixNQUFNLFVBQTBCO1FBRWhDOzs7O1FBSUEsT0FBTyxJQUFJLFNBQVM7UUFDcEIsR0FBRyxjQUFjLEtBQUs7UUFDdEIsYUFBYSxNQUFLLElBQUksS0FBSyxRQUFRO1FBQ25DLE9BQU8sWUFBWSxJQUFJO1FBQ3ZCLHVCQUFPLE1BQUs7O1lBQ1IsZUFBVSxPQUFPLEtBQUssS0FBSzttQkFDM0IsT0FBTzs7UUFDWCwwQkFBVTs7bUJBQVMsS0FBSyxZQUFRLEtBQUssaUJBQWlCOztRQUN0RCxTQUFVLElBQUk7UUFDZCxRQUFVLEtBQUssaUJBQWlCLDZCQUE2QixjQUFjLGNBQWMsa0JBQWtCLE9BQU8sT0FBTyxPQUFPLFVBQVUsS0FBSztRQUMvSSxZQUFZLElBQUksb0JBQW9CLElBQUk7Y0FFdEMsSUFBSSxLQUFLO1FBQ1gsSUFBSSxPQUFPLEtBQUs7UUFFaEIsYUFBUTtRQUNLLFFBQWIsS0FBSyxLQUFVO1FBQ0YsUUFBYixLQUFLLFFBQVU7UUFFZixhQUFRLFNBQVEsT0FBTztRQUNWLFFBQWIsS0FBSyxLQUFVO1FBRWYsY0FBUyxTQUFRLE9BQU8sZUFBZSxLQUFLLEVBQUUsR0FBRztRQUNwQyxRQUFiLE1BQU0sS0FBUztRQUNGLFFBQWIsTUFBTSxLQUFTO1FBQ0QsUUFBZCxNQUFNLFFBQVU7UUFDSCxRQUFiLE1BQU0sTUFBUyxLQUFLLEVBQUUsR0FBRyxFQUFFLE9BQU87UUFFbEMsZ0JBQVcsU0FBUSxPQUFPLGlCQUFpQixNQUFNO1FBQ3BDLFFBQWIsUUFBUSxLQUFPO1FBQ3VCLFFBQXRDLFFBQVEsS0FBSyxNQUFNLFNBQVMsVUFBWTtRQUV4QyxhQUFRLEtBQUssa0JBQWlCLE9BQU87UUFDbUIsUUFBeEQsNkNBQTZDLEtBQUssTUFBUTtRQUM1QixRQUE5QixLQUFLLFNBQVMsZ0JBQWtCO1FBRWhDLElBQUksT0FBTztRQUVYLE9BQU87UUFDUCxPQUFPLFNBQVMsTUFBTSxRQUFRLFFBQVE7UUFFdEMsZUFBVSxTQUFRLE9BQU8sZ0JBQWdCLEtBQUssRUFBRSxHQUFHO1FBQ3ZDLFFBQVosT0FBTyxLQUFPO1FBQ2EsUUFBM0IsT0FBTyxLQUFLLE1BQU0sTUFBTSxJQUFNLE1BQU0sTUFBTTtRQUUxQyxjQUFTLFNBQVEsT0FBTyxzQkFBc0IsS0FBSyxFQUFFLEdBQUc7UUFDNUMsUUFBWixNQUFNLEtBQVE7UUFDWSxRQUExQixNQUFNLEtBQUssTUFBTSxNQUFNLElBQU0sTUFBTSxNQUFNO1FBRXpDLFFBQVEsS0FBSyxZQUFRLEtBQUssaUJBQWdCLE9BQU8sZ0JBQWdCLE9BQU8sUUFBUTtRQUM3RCxRQUFuQixNQUFNLE1BQU0sT0FBUztRQUNGLFFBQW5CLE1BQU0sTUFBTSxLQUFTO1FBQ1QsUUFBWixNQUFNLE9BQVEsT0FBTztRQUVyQixTQUFTLEtBQUssWUFBUSxLQUFLLGlCQUFnQixPQUFPO1FBQ3JDLFFBQWIsT0FBTyxNQUFRO1FBQ0YsUUFBYixPQUFPLE1BQVE7UUFFZixhQUFRLEtBQUssaUJBQWdCLE9BQU87UUFDYSxRQUFqRCxLQUFLLFdBQVcsaUNBQW1DO1FBRW5ELE1BQU0sS0FBSyxZQUFRLEtBQUssb0JBQW1CLFVBQVUsU0FBUztRQUMzQyxRQUFuQixJQUFJLE9BQU8sU0FBVyxlQUFlLGdCQUFnQixpQkFBaUIsZ0JBQWdCO1FBQ25FLFFBQW5CLElBQUksT0FBTyxRQUFVO1FBRXJCLElBQUksT0FBTyxLQUFLO1FBQ2hCLE1BQU0sS0FBSyxZQUFRLEtBQUssb0JBQW1CLFVBQVU7UUFDbEMsUUFBbkIsSUFBSSxPQUFPLFNBQVcsZUFBZSxnQkFBZ0I7UUFDckQsSUFBSSxPQUFPO1FBRVgsT0FBTyxXQUFXO1FBQ2xCLE9BQU87UUFDUCxLQUFLLEtBQUssT0FBTyxPQUFPLE1BQU07UUFDOUI7Ozs7UUFJQSxPQUFPLElBQUksU0FBUztRQUNwQixHQUFHLGNBQWMsS0FBSztRQUN0QixhQUFhLE1BQUssSUFBSSxLQUFLLFFBQVE7UUFDbkMsT0FBTyxZQUFZLElBQUk7UUFDdkIsd0JBQVE7O1lBQ0osZUFBVSxPQUFPLEtBQUssaUJBQWlCO21CQUN2QyxLQUFLLE1BQU0sT0FBTzs7Y0FFcEIsSUFBSSxLQUFLO1FBQ1gsUUFBUSxJQUFJLE9BQU87UUFDbkIsTUFBTTtRQUNOLE1BQU07UUFDTixNQUFNLGFBQWEsRUFBRTtRQUVyQixZQUFPO1FBQ1UsUUFBakIsSUFBSSxLQUFlO1FBQ0YsUUFBakIsSUFBSSxLQUFlLElBQUksT0FBTztRQUNiLFFBQWpCLElBQUksTUFBZTtRQUNGLFFBQWpCLElBQUksU0FBZTtRQUNGLFFBQWpCLElBQUksTUFBZTtRQUNGLFFBQWpCLElBQUksTUFBZSxFQUFFLEVBQUUsS0FBSztRQUNYLFFBQWpCLElBQUksUUFBZSxLQUFLLEVBQUUsSUFBSTtRQUNiLFFBQWpCLElBQUksUUFBZTtRQUNGLFFBQWpCLElBQUksV0FBZTtRQUNGLFFBQWpCLElBQUksV0FBZTtRQUNGLFFBQWpCLElBQUksS0FBZSxNQUFNLEVBQUUsU0FBTztRQUNqQixRQUFqQixJQUFJLEtBQWU7UUFDRixRQUFqQixJQUFJLE1BQWUsVUFBVSxNQUFNLFVBQVUsS0FBSyxNQUFNLEtBQUssS0FBSyxPQUFPO1FBQ3hELFFBQWpCLElBQUksUUFBZSxNQUFNO1FBQ1IsUUFBakIsSUFBSSxTQUFlLE9BQU8sS0FBSyxJQUFJLE9BQU8sT0FBTyxpQkFBUTs7bUJBQU0sSUFBSSxPQUFPLE1BQU07O1FBQy9ELFFBQWpCLElBQUksS0FBZSxJQUFJLE9BQU8sTUFBTTtRQUNuQixRQUFqQixJQUFJLEtBQWUsSUFBSSxPQUFPLE1BQU07UUFDbkIsUUFBakIsSUFBSSxVQUFlLE1BQU07UUFDUixTQUFqQixJQUFJLGNBQWU7UUFDRixTQUFqQixJQUFJLGdCQUFlO1FBRW5CLE1BQU0sYUFBYSxFQUFFLElBQUksRUFBRTtRQUMzQixNQUFNLGdCQUFnQixFQUFFLEVBQUUsRUFBRSxJQUFJLEVBQUUsRUFBRSxFQUFFO1FBQ3RDLE1BQU0sZ0JBQWdCLEVBQUUsRUFBRTtRQUMxQixZQUFPLE9BQU0sUUFBUSxLQUFLLFdBQVcsS0FBSyxXQUFXO1FBQ3BDLFFBQWpCLElBQUksVUFBaUIsRUFBRSxJQUFJLEVBQUU7UUFDWixRQUFqQixJQUFJLGFBQWlCLEVBQUUsRUFBRSxFQUFFLElBQUksRUFBRSxFQUFFLEVBQUU7UUFDcEIsUUFBakIsSUFBSSxhQUFpQixFQUFFLEVBQUU7UUFFekIsWUFBTztRQUNVLFFBQWpCLElBQUksUUFBZTtRQUNGLFFBQWpCLElBQUksV0FBZTtRQUNGLFFBQWpCLElBQUksV0FBZTtRQUVuQixZQUFPLE9BQU0sTUFBTTtRQUNGLFFBQWpCLElBQUksTUFBZSxLQUFLLEVBQUUsR0FBRyxFQUFFLE9BQU8sT0FBTyxlQUFlO1FBRTVELFlBQU8sT0FBTSxLQUFLLEVBQUUsR0FBRztRQUNOLFFBQWpCLElBQUksTUFBZSxLQUFLLEVBQUUsR0FBRyxFQUFFLE9BQU87UUFFdEMsWUFBTyxPQUFNLEtBQUs7UUFDRCxRQUFqQixJQUFJLE1BQWUsS0FBSyxFQUFFLEdBQUcsRUFBRSxPQUFPLGVBQWU7UUFFckQsWUFBTyxPQUFNLEtBQUssRUFBRSxHQUFHO1FBQ04sUUFBakIsSUFBSSxNQUFlLEtBQUssRUFBRSxHQUFHLEVBQUUsT0FBTyxPQUFPLGVBQWU7UUFFNUQsWUFBTyxPQUFNLEtBQUs7UUFDRCxRQUFqQixJQUFJLE1BQWUsS0FBSyxFQUFFLEdBQUcsRUFBRTtRQUUvQixNQUFNLGFBQWEsRUFBRTtRQUNyQixLQUFLLElBQUksT0FBTyxhQUFhLEVBQUU7UUFDL0IsWUFBTyxPQUFNLE9BQU87UUFDSCxRQUFqQixJQUFJLFFBQWUsS0FBSyxFQUFFLElBQUksRUFBRSxNQUFNLEdBQUcsTUFBTSxNQUFNLEdBQUc7UUFFeEQsTUFBTSxhQUFhLEVBQUU7UUFDckIsS0FBSyxJQUFJLE9BQU8sYUFBYSxFQUFFO1FBQy9CLFlBQU8sT0FBTSxPQUFPO1FBQ0gsUUFBakIsSUFBSSxRQUFlLEtBQUssRUFBRSxJQUFJLEVBQUUsTUFBTSxHQUFHLE1BQU0sTUFBTSxHQUFHO1FBRXhELE1BQU0sYUFBYSxFQUFFO1FBQ3JCLEtBQUssSUFBSSxPQUFPLGFBQWEsRUFBRTtRQUMvQixZQUFPLE9BQU0sT0FBTztRQUNILFFBQWpCLElBQUksUUFBZSxLQUFLLEVBQUUsSUFBSSxFQUFFLE1BQU0sR0FBRyxNQUFNLE1BQU0sR0FBRztRQUV4RCxNQUFNLGFBQWEsR0FBRztRQUN0QixZQUFPLE9BQU0sT0FBTztRQUNILFFBQWpCLElBQUksT0FBZTtRQUVuQixNQUFNO1FBQ04sTUFBTTtRQUNOLE1BQU0sYUFBYSxFQUFFO1FBQ3JCOzs7O1FBSUEsYUFBYSxNQUFLLElBQUksS0FBSyxRQUFRO1FBQ25DLE9BQU8sWUFBWSxJQUFJO1FBQ3ZCLHdCQUFROztZQUNKLGVBQVUsT0FBTyxLQUFLLGdCQUFnQjttQkFDdEMsT0FBTzs7UUFFWCxNQUFNLEtBQUssUUFBUTtRQUNuQixXQUFXLE1BQU0sS0FBSyxJQUFJO1FBQzFCLFNBQVcsTUFBTSxLQUFLLElBQUk7UUFDMUIsR0FBRyxjQUFjLFNBQVM7Ozs7Ozs7Ozs7UUFZMUIsR0FBRyxjQUFjLE9BQU87Y0FDdEIsSUFBSSxRQUFRLE1BQU07Y0FDbEIsSUFBSSxRQUFRLE1BQU07UUFDcEIsTUFBTSxNQUFNLFNBQVMsSUFBSSxJQUFJO1FBQzdCLFFBQVEsT0FBTztRQUNmLE9BQU8sUUFBTyxVQUFVLFNBQVM7UUFFakMsYUFBUSxPQUFNLFNBQVM7UUFDbEIsUUFBTCxxQkFBdUI7UUFFdkIsYUFBUSxPQUFNLFNBQVMsU0FBUyxRQUFRLElBQUk7UUFDQSxRQUE1QyxLQUFLLHlCQUF5QixjQUFnQjtRQUNBLFFBQTlDLEtBQUsseUJBQXlCLGdCQUFrQjtRQUNoQixRQUFoQyxLQUFLLFNBQVMsa0JBQW9CO1FBRWxDLGFBQVEsT0FBTSxPQUFPLE1BQU0sT0FBTztRQUM3QixRQUFMLFlBQWMsNkJBQTZCO1FBRTNDLGFBQVEsT0FBTSxPQUFPLFNBQVM7UUFDekIsUUFBTCxlQUFpQixnQ0FBZ0M7UUFFakQsYUFBUSxPQUFNLE9BQU87UUFDaEIsUUFBTCxxQkFBdUIsZ0NBQWdDO1FBRXZELGFBQVEsT0FBTSxPQUFPLFVBQVU7UUFDMUIsUUFBTCxtQkFBcUI7UUFFckIsYUFBUTtRQUMrQixRQUF2QyxLQUFLLFlBQVksc0JBQXdCO1FBQ1osUUFBN0IsS0FBSyxZQUFZLFlBQWM7UUFFL0IsYUFBUSxPQUFNLElBQUk7UUFDbUIsUUFBckMsS0FBSyxZQUFZLG9CQUFzQjtRQUV2QyxPQUFPLFNBQVMsUUFBTyxJQUFJLElBQUksT0FBTyxTQUFTLE9BQU8sTUFBTSxLQUFLLElBQUk7UUFDckUsT0FBTyxTQUFTLFlBQVk7UUFDNUIsT0FBTyxTQUFTLFVBQVk7UUFFNUIsYUFBUSxPQUFNLE1BQU07UUFDZixRQUFMLEtBQU87UUFFUCxhQUFRLE9BQU0sTUFBTSxTQUFTLElBQUk7UUFDNUIsUUFBTCxLQUFPO1FBRVAsYUFBUSxPQUFNLE1BQU0sU0FBUyxNQUFNO1FBQzlCLFFBQUwsS0FBTztRQUVQLGFBQVEsT0FBTSxNQUFNLFNBQVMsTUFBTSxNQUFNLElBQUk7UUFDeEMsUUFBTCxLQUFPO1FBRVAsYUFBUSxPQUFNLElBQUk7UUFDYixRQUFMLEtBQU87UUFFUCxhQUFRLE9BQU0sTUFBTSxTQUFTLElBQUk7UUFDNUIsUUFBTCxzQkFBd0I7UUFFeEIsZUFBVSxPQUFPLEtBQUssaUJBQWdCLElBQUk7UUFDM0IsUUFBZixPQUFPLFFBQVU7UUFDRixRQUFmLE9BQU8sUUFBVTtlQUVWLE9BQU8sU0FBUztlQUNoQixPQUFPLFNBQVM7ZUFDaEIsT0FBTyxTQUFTO1FBQ3ZCLElBQUksUUFBUSxXQUFXO1FBQ3ZCLElBQUksUUFBUSxXQUFXO1FBQ3ZCLE9BQU8sT0FBTzs7OztRQUlkLGFBQWEsTUFBSyxJQUFJLEtBQUssUUFBUTtRQUNuQyx3QkFBUTs7WUFDSixlQUFVLE9BQU8sS0FBSyxtQkFBbUI7bUJBQ3pDLEtBQUssTUFBTSxPQUFPOztRQUN0QixTQUFTLElBQUk7UUFDYixRQUFTLEtBQUssaUJBQWlCLDZCQUE2QixjQUFjLGNBQWMsa0JBQWtCLE9BQU8sT0FBTyxPQUFPLFVBQVUsS0FBSztRQUM5SSxZQUFZLElBQUksb0JBQW9CLElBQUk7UUFFeEMsT0FBTztRQUNQLE9BQU87UUFDUCxZQUFPLE9BQU0sVUFBVTtRQUNQLFFBQWhCLElBQUksT0FBTyxLQUFPO1FBQ0QsU0FBakIsSUFBSSxPQUFPLGNBQVE7UUFFbkIsT0FBTyxTQUFTLE1BQU0sUUFBUSxRQUFRO1FBQ3RDLFlBQU8sT0FBTSxVQUFVO1FBQ0MsUUFBeEIsSUFBSSxPQUFPLEtBQWU7UUFDRixRQUF4QixJQUFJLE9BQU8sS0FBSyxRQUFVO1FBQ0YsUUFBeEIsSUFBSSxPQUFPLEtBQUssS0FBVTtRQUNGLFFBQXhCLElBQUksT0FBTyxLQUFLLEtBQVU7UUFDRixRQUF4QixJQUFJLE9BQU8sS0FBSyxPQUFXO1FBQ0gsUUFBeEIsSUFBSSxPQUFPLEtBQUssT0FBVTtRQUNGLFFBQXhCLElBQUksT0FBTyxLQUFLLElBQVU7UUFDRixRQUF4QixJQUFJLE9BQU8sS0FBSyxLQUFXLFVBQVUsR0FBRyxNQUFNLE1BQU07UUFDNUIsUUFBeEIsSUFBSSxPQUFPLEtBQUssS0FBVyxVQUFVLEdBQUcsTUFBTSxNQUFNO1FBRXBELFlBQU8sT0FBTSxVQUFVLFVBQVUsS0FBSztRQUNkLFFBQXhCLElBQUksT0FBTyxLQUFLLEtBQVcsVUFBVSxHQUFHO1FBQ2hCLFFBQXhCLElBQUksT0FBTyxLQUFLLEtBQVcsVUFBVSxHQUFHO1FBRXhDLFlBQU8sT0FBTSxVQUFVLFVBQVUsS0FBSztRQUNkLFNBQXhCLElBQUksT0FBTyxLQUFLLGFBQVU7UUFDRixTQUF4QixJQUFJLE9BQU8sS0FBSyxhQUFVO1FBRTFCLE9BQU8sU0FBUyxNQUFNLFFBQVEsUUFBUTtRQUN0QyxZQUFPLE9BQU0sVUFBVTtRQUNGLFFBQXJCLElBQUksT0FBTyxLQUFLLEtBQU87UUFDRixTQUFyQixJQUFJLE9BQU8sS0FBSyxhQUFPO1FBRXZCLE9BQU8sV0FBVztRQUNsQixZQUFPLE9BQU0sVUFBVTtRQUNDLFFBQXhCLElBQUksT0FBTyxLQUFLLFFBQVU7UUFFMUIsT0FBTyxXQUFXO1FBQ2xCLE9BQU8sV0FBVztRQUNsQixPQUFPO1FBQ1AsS0FBSyxLQUFLLE9BQU8sT0FBTyxNQUFNO1FBQzlCLFlBQU8sT0FBTSxVQUFVO1FBQ1osUUFBWCxJQUFJLFFBQVMsUUFBUTs7OztRQUlyQixhQUFhLE1BQUssSUFBSSxLQUFLLFFBQVE7UUFDbkMsd0JBQVE7O1lBQ0osZUFBVSxPQUFPLEtBQUssZ0JBQWdCO21CQUN0QyxLQUFLLE1BQU0sT0FBTzs7UUFFdEIsUUFBUSxJQUFJLE9BQU87UUFDbkIsTUFBUSxLQUFLLFNBQVMsTUFBTTtZQUNEOztZQUEzQixLQUFLLEtBQUssTUFBTTs7UUFFaEIsWUFBTztRQUNVLFFBQWpCLE9BQU8sS0FBSyxLQUFPLEtBQUs7UUFDZCxRQUFWLElBQUksTUFBUTtRQUVaLEtBQUssTUFBTSxNQUFNO1FBQ2pCLFlBQU87UUFDRyxRQUFWLElBQUksTUFBUTtRQUVaLFlBQU8sT0FBTSxPQUFPO1FBQ0csUUFBdkIsT0FBTyxLQUFLLE1BQWM7UUFDSCxRQUF2QixJQUFJLE1BQU0sT0FBZTtRQUNGLFFBQXZCLElBQUksTUFBTSxXQUFlO1FBQ0YsUUFBdkIsSUFBSSxNQUFNLEtBQWU7UUFDRixTQUF2QixJQUFJLE1BQU0sZUFBZTtRQUNGLFNBQXZCLElBQUksTUFBTSxtQkFBZTtRQUV6QixLQUFLLElBQUksTUFBTSxTQUFTLGFBQWEsSUFBSSxPQUFPO1FBQ2hELFlBQU8sT0FBTSxPQUFPO1FBQ0MsUUFBckIsSUFBSSxNQUFNLFdBQWE7UUFFdkIsT0FBTyxLQUFLLElBQUksTUFBTTtRQUN0QixLQUFLLGFBQWE7UUFDbEIsS0FBSyxVQUFjLEdBQUcsRUFBRSxLQUFLLEdBQUcsRUFBRTtRQUNsQyxLQUFLLFNBQWMsR0FBRyxNQUFNO1FBQzVCLEtBQUssUUFBYyxHQUFHLEdBQUcsRUFBRTtRQUMzQixLQUFLLFNBQWMsRUFBRTtRQUNyQixZQUFPLE9BQU0sT0FBTztRQUNILFFBQWpCLElBQUksTUFBTSxRQUFVLEdBQUcsRUFBRSxLQUFLLEdBQUcsRUFBRTtRQUNsQixTQUFqQixJQUFJLE1BQU0sZUFBUztRQUNGLFNBQWpCLElBQUksTUFBTSxjQUFTO1FBQ0YsU0FBakIsSUFBSSxNQUFNLGVBQVM7UUFFbkIsS0FBSyxLQUFLLE1BQU07UUFDaEIsWUFBTyxPQUFNLE9BQU87UUFDQyxRQUFyQixJQUFJLE1BQU0sT0FBYTtRQUNGLFFBQXJCLElBQUksTUFBTSxLQUFhO1FBRXZCLGVBQVUsT0FBTyxLQUFLLGlCQUFnQixPQUFPLFFBQVEsT0FBTztRQUM3QyxRQUFmLE9BQU8sUUFBVTtRQUNGLFFBQWYsT0FBTyxRQUFVO1lBRVc7O1lBQTVCLEtBQUssTUFBTSxNQUFNOzs7OztRQUlqQixhQUFhLE1BQUssSUFBSSxLQUFLLFFBQVE7UUFDbkMsd0JBQVE7O1lBQ0osZUFBVSxPQUFPLEtBQUssaUJBQWlCO21CQUN2QyxPQUFPOztRQUVYLFFBQVEsT0FBTztRQUNmLE9BQU8sUUFBTyxLQUFLLE9BQU8sTUFBTSxPQUFPLElBQUksT0FBTyxLQUFLLE1BQU0sTUFBTSxJQUFJLEtBQUssc0JBQXNCLE9BQU87UUFFekcsYUFBUTtRQUNILFFBQUwsS0FBTztRQUVQLGFBQVEsT0FBTSxNQUFNO1FBQ2YsUUFBTCxLQUFPO1FBRVAsYUFBUSxPQUFNLFFBQVEsT0FBTztRQUN4QixRQUFMLEtBQU87UUFFUCxhQUFRLE9BQU0sTUFBTTtRQUNmLFFBQUwsS0FBTztRQUVQLGFBQVEsT0FBTSxNQUFNO1FBQ2YsUUFBTCxLQUFPO1FBRVAsYUFBUSxPQUFNLE1BQU07UUFDZixRQUFMLEtBQU87UUFFUCxhQUFRLE9BQU0sUUFBUSxPQUFPO1FBQ3hCLFFBQUwsS0FBTztRQUVQLGFBQVEsT0FBTSxNQUFNLE9BQU8sUUFBUTtRQUM5QixRQUFMLEtBQU87UUFFUCxlQUFVLE9BQU8sS0FBSyxrQkFBaUIsTUFBTTtRQUM5QixRQUFmLE9BQU8sUUFBVTtRQUNGLFFBQWYsT0FBTyxRQUFVO1FBRWpCLGVBQVUsT0FBTyxLQUFLLGtCQUFpQixRQUFRLE9BQU8sTUFBTTtRQUM3QyxRQUFmLE9BQU8sUUFBVTtRQUNGLFFBQWYsT0FBTyxRQUFVO1FBRWpCLE9BQU8sT0FBTzs7OztRQUlkLE9BQU8sSUFBSSxTQUFTO1FBQ3BCLEdBQUcsY0FBYyxLQUFLO1FBQ3RCLGFBQWEsTUFBSyxJQUFJLEtBQUssUUFBUTtRQUNuQyx3QkFBUTs7WUFDSixlQUFVLE9BQU8sS0FBSyxpQkFBaUI7bUJBQ3ZDLE9BQU87O2NBRVQsSUFBSSxLQUFLO1FBQ1gsSUFBSTtRQUVKLGNBQVM7UUFDZ0IsUUFBekIsTUFBTSxTQUFTLFNBQVk7UUFDRixRQUF6QixNQUFNLFNBQVMsVUFBWTtRQUNGLFFBQXpCLE1BQU0sU0FBUyxRQUFZO1FBQ0YsUUFBekIsTUFBTSxNQUFNLE1BQU0sT0FBUyxJQUFJLEVBQUU7UUFFakMsYUFBUSxPQUFNLEdBQUcsS0FBSyxHQUFHO1FBQ0ksUUFBN0IsS0FBSyxTQUFTLGNBQWlCO1FBQ0YsUUFBN0IsS0FBSyxTQUFTLGNBQWlCO1FBRS9CLE1BQU0sTUFBTSxNQUFNO1FBQ2xCLGFBQVEsT0FBTSxLQUFLLEVBQUUsR0FBRztRQUNLLFFBQTdCLEtBQUssTUFBTSxNQUFvQixJQUFJLE1BQU0sRUFBRTtRQUMzQyxhQUFRLE9BQU0sS0FBSyxJQUFJLFNBQU87UUFDRCxRQUE3QixLQUFLLE1BQU0sTUFBb0IsSUFBSSxNQUFNLElBQUksU0FBTztRQUNwRCxZQUFPLE9BQU0sS0FBSyxFQUFFLEdBQUc7UUFDTSxRQUE3QixJQUErQixJQUFJO1FBQ25DLGFBQVEsT0FBTSxLQUFLLElBQUksU0FBTyxFQUFFLEdBQUc7UUFDTixRQUE3QixLQUFLLE1BQU0sTUFBb0IsSUFBSSxNQUFNLElBQUksU0FBTztRQUNwRCxpQkFBWSxPQUFNLEtBQUssRUFBRSxHQUFHO1FBQ0MsUUFBN0IsU0FBK0I7UUFDL0Isb0JBQWUsT0FBTSxHQUFHLEtBQUssS0FBSyxFQUFFLEdBQUc7UUFDUixRQUEvQixZQUFZLE1BQU0sTUFBTSxPQUFTO1FBQ0UsUUFBbkMsWUFBWSxTQUFTLGNBQWdCO1FBQ3JDLGFBQVEsT0FBTSxLQUFLLEVBQUUsR0FBRztRQUNLLFFBQTdCLEtBQStCLElBQUk7UUFFbkMsTUFBTSxVQUFVO1FBQ2hCLFVBQVUsYUFBYSxZQUFZLFNBQVM7UUFDNUMsWUFBTyxPQUFNLEdBQUc7UUFDbUIsUUFBbkMsSUFBSSxXQUFXLG9CQUFzQjtRQUNGLFFBQW5DLElBQUksU0FBUyxlQUF3QjtRQUNyQyxjQUFTLE9BQU0sR0FBRyxLQUFLLEtBQUssRUFBRSxHQUFHO1FBQ0ksUUFBckMsTUFBTSxXQUFXLG9CQUFzQjtRQUN2QyxVQUFVLGFBQWE7UUFFdkIsZUFBVSxPQUFNLEdBQUc7UUFDVyxRQUE5QixPQUFPLFNBQVMsY0FBZ0I7UUFDRixRQUE5QixPQUFPLFNBQVMsY0FBZ0I7UUFFaEMsZUFBVSxPQUFNLEdBQUc7UUFDVyxRQUE5QixPQUFPLFNBQVMsY0FBZ0I7UUFDRixRQUE5QixPQUFPLFNBQVMsY0FBZ0I7UUFFSCxRQUE3QixNQUFNLFNBQVMsY0FBZ0I7UUFFL0IsSUFBSSxFQUFFLE1BQU07UUFDWixhQUFRLE9BQU0sSUFBSTtRQUNnQixRQUFsQyxLQUFLLFNBQVMsb0JBQXNCO1FBRXBDLElBQUksRUFBRSxVQUFVLEVBQUU7UUFDbEIsSUFBSSxFQUFFLE1BQU07UUFDWixJQUFJLEVBQUUsVUFBVSxFQUFFO1FBQ2xCLElBQUksRUFBRSxNQUFNO1FBQ1osSUFBSSxFQUFFLFNBQVMsS0FBSztRQUNwQixhQUFRLE9BQU0sSUFBSTtRQUNzRyxRQUF4SCxLQUFLLFNBQVMsMEdBQTRHO1FBRTFILGFBQVEsT0FBTSxJQUFJLEtBQUssR0FBRztRQUNLLFFBQS9CLEtBQUssU0FBUyxjQUFtQjtRQUNrQyxRQUFuRSxLQUFLLFNBQVMscURBQXVEO1FBRXJFLElBQUksRUFBRSxTQUFTLE1BQU07YUFDakIsSUFBSyxPQUFJOztZQUNULElBQUksRUFBRSxVQUFVLEVBQUUsSUFBRTtZQUNwQixJQUFJLEVBQUUsOEJBQThCLElBQUUsV0FBVzs7UUFDckQsSUFBSSxFQUFFLFVBQVUsRUFBRTtRQUNsQixJQUFJLEVBQUUsTUFBTTtRQUVaLGFBQVEsT0FBTSxJQUFJO1FBQzZFLFFBQS9GLEtBQUssU0FBUyxpRkFBbUY7UUFFakcsYUFBUSxPQUFNLE1BQU07UUFDd1EsUUFBNVIsS0FBSyxTQUFTLDhRQUFnUjtRQUNyUSxRQUF6QixLQUFLLFNBQVMsV0FBYTtRQUUzQixJQUFJLEVBQUUsTUFBTTtlQUNMLElBQUksRUFBRSxTQUFTO2VBQ2YsSUFBSSxFQUFFLFNBQVM7UUFFdEI7Ozs7Ozs7O1FBTUEsTUFBTSxLQUFLLFFBQVE7UUFDbkIsVUFBVSxJQUFJLFFBQVEsS0FBTTtRQUM1QixVQUFVLElBQUksUUFBUSxNQUFNO1FBQzVCLFVBQVUsSUFBSSxZQUFjO1FBQzVCLEdBQUcsY0FBYyxNQUFNLEtBQUssSUFBSSxhQUFhO1FBQzdDLEdBQUcsY0FBYyxNQUFNLEtBQUssSUFBSSxhQUFhO1FBQzdDLEdBQUcsV0FBVyxNQUFNLEtBQUssT0FBTyxRQUFRLFlBQVksS0FBSztRQUV6QixlQUE3QixRQUFRLElBQUksaUJBQW1CLFFBQVE7UUFDVixlQUE3QixRQUFRLElBQUksZUFBbUIsUUFBUTtRQUNWLGVBQTdCLFFBQVEsSUFBSSxnQkFBbUIsUUFBUTtRQUNWLGVBQTdCLFFBQVEsSUFBSSxhQUFtQixRQUFRO1FBQ1YsZUFBN0IsUUFBUSxJQUFJLGVBQW1CLFFBQVE7UUFDRSxlQUF6QyxRQUFRLE1BQU0sS0FBSyxJQUFJLFFBQVEsVUFBWTtRQUU5QyxRQUFRLFFBQU8sSUFBSSxJQUFJLElBQUksYUFBYSxVQUFVLE9BQU87UUFDekQsY0FBUyxFQUFFO1FBQ0UsUUFBYixNQUFNLE9BQVMsTUFBTSxLQUFLLE9BQU8sUUFBUTs7OztRQUt6QyxJQUFJLFFBQVEsS0FBSyxRQUFRLGNBQWM7UUFDdkMsRUFBRSxLQUFLLFFBQVEsRUFBRSxjQUFjLGdCQUFnQjtRQUMvQyxjQUFTLEVBQUU7UUFDa0IsUUFBN0IsTUFBTSxPQUFPLFdBQVcsS0FBTztRQUNGLFFBQTdCLE1BQU0sT0FBTyxnQkFBa0I7UUFDTCxRQUExQixNQUFNLE9BQU8sY0FBZSxPQUFPLFlBQVk7UUFFL0MsRUFBRSxNQUFLLFFBQVEsTUFBTSxPQUFPO1FBQzVCLEVBQUUsS0FBSyxRQUFRLEVBQUU7UUFDakIsY0FBUyxFQUFFO1FBQ0wsUUFBTixPQUFRLFFBQVEsTUFBTSxHQUFHLEVBQUU7UUFFM0IsRUFBRSxLQUFLLFFBQVEsRUFBRTtRQUNqQixjQUFTLEVBQUU7UUFFWCxFQUFFLEtBQUssUUFBUSxFQUFFO1FBQ2pCLGNBQVMsRUFBRTtRQUNDLFFBQVosTUFBTSxPQUFRLEtBQUssT0FBTyxRQUFRO1FBRWxDLEVBQUUsSUFBSTtRQUNOLGNBQVMsRUFBRTtRQUNMLFFBQU4sT0FBUSxRQUFRLE1BQU0sR0FBRyxLQUFLLE9BQU8sS0FBSyxPQUFPLFFBQVE7UUFFekQsZUFBVSxXQUFXLEVBQUUsRUFBRSxjQUFjLFNBQVM7UUFDekMsUUFBUCxRQUFTLFVBQVUsS0FBSyxPQUFPLEtBQUssdUJBQXVCLFFBQVE7UUFDbkUsRUFBRTs7OztRQUlGLGVBQVUsUUFBUTtRQUNsQixJQUFJLFFBQVEsT0FBTyxJQUFJO1FBQ3ZCLEVBQUUsS0FBSyxRQUFRLEVBQUU7UUFDakIsY0FBUyxFQUFFO2NBRVQsT0FBTztRQUNULFFBQU8sTUFBTSxZQUFZLGdCQUFnQixhQUFhLEtBQUs7UUFDM0QsY0FBUyxRQUFRLGdCQUFlLE1BQU07UUFDdEMsY0FBUyxFQUFFO1FBQ0wsUUFBTixPQUFRLFFBQVEsTUFBTSxPQUFPO1FBRTdCLEVBQUUsS0FBSyxRQUFRLEVBQUU7UUFDakIsY0FBUyxFQUFFO1FBQ1EsUUFBbkIsTUFBTSxPQUFPLFFBQVUsS0FBSyxPQUFPLFlBQVksZ0JBQWdCLGFBQWEsS0FBSztjQUMvRSxNQUFNO1FBQ1IsRUFBRTs7OztRQUlGLGVBQVUsUUFBUTtRQUNsQixJQUFJLFFBQVEsT0FBTyxJQUFJLFNBQVEsUUFBUSxFQUFFLE9BQU87UUFDaEQsRUFBRSxLQUFLLFFBQVEsRUFBRTtRQUNqQixjQUFTLEVBQUU7Y0FFVCxPQUFPO2NBQ1AsTUFBTTtRQUNSLGNBQVMsUUFBUSxhQUFZLE9BQU8sTUFBTSxZQUFZLGdCQUFnQixhQUFhLEtBQUs7UUFDeEYsY0FBUyxFQUFFO1FBQ0wsUUFBTixPQUFRLFFBQVEsTUFBTSxPQUFPO1FBQ2IsUUFBaEIsTUFBTSxVQUFZO2NBQ2hCLE1BQU07UUFDUixFQUFFOzs7O2NBSUEsSUFBSSxLQUFLO1FBQ1gsT0FBUyxJQUFJLFNBQVM7UUFDdEIsZUFBVSxRQUFRO1FBQ2xCLElBQUksUUFBUSxPQUFPLElBQUk7UUFFdkIsZUFBVSxXQUFXLEVBQUUsRUFBRSxjQUFjLFNBQVMsS0FBSyxLQUFLLEVBQUUsUUFBUTtRQUM3RCxRQUFQLFFBQVMsVUFBVSxLQUFLLE9BQU8saUJBQWlCO1FBQy9CLFFBQWpCLE9BQU8sVUFBWTtRQUNGLFFBQWpCLE9BQU8sVUFBWTtRQUNILFFBQWhCLElBQUksWUFBYztRQUNsQixRQUFRLElBQUksT0FBTztRQUNBLFFBQW5CLE1BQU0sY0FBZ0IsRUFBRTtRQUNMLFFBQW5CLE1BQU0sRUFBRSxhQUFlLEVBQUUsRUFBRSxLQUFLLElBQUksTUFBTSxFQUFFLE1BQU0sSUFBSSxPQUFPO1FBRTdELGVBQVUsV0FBVyxFQUFFLEVBQUUsY0FBYyxTQUFTLEtBQUssS0FBSztRQUN2QyxRQUFuQixNQUFNLGNBQWdCLEVBQUUsTUFBTSxFQUFFLE1BQU0sU0FBTztRQUMxQixRQUFuQixNQUFNLEVBQUU7UUFFUixlQUFVLFdBQVcsRUFBRSxFQUFFLGNBQWMsU0FBUyxJQUFJLFNBQVM7UUFDdEQsUUFBUCxRQUFTLFVBQVUsS0FBSyxPQUFPLHNCQUFzQixJQUFJLFNBQVMsMkJBQTJCLFFBQVE7UUFDckYsUUFBaEIsSUFBSSxZQUFjO1FBRWxCLFNBQVMsSUFBSSxTQUFTO1FBQ3RCLGVBQVUsV0FBVyxFQUFFLEVBQUUsZUFBZSxRQUFRLFNBQVMsSUFBSSxTQUFTLHdCQUF3QixLQUFLLElBQUksU0FBUyxJQUFJLFNBQVMseUJBQXlCLFNBQVM7UUFDcEksUUFBM0IsT0FBTyxRQUFRLE1BQU0sbUJBQXFCLElBQUksU0FBUyw2Q0FBNkMsSUFBSSxTQUFTLHFDQUFxQztRQUN0SSxRQUFoQixJQUFJLFlBQWM7UUFDMEMsUUFBNUQsSUFBSSxNQUFNLFVBQVUsUUFBUSxjQUFLOzttQkFBTSxNQUFNLEtBQUs7V0FBRyxRQUFVLFlBQVk7UUFDM0UsSUFBSSxNQUFNLFVBQVU7UUFFcEIsZUFBVSxXQUFXLEVBQUUsR0FBRyxlQUFlO1FBQ2xDLFFBQVAsUUFBUyxVQUFVLEtBQUssT0FBTyxLQUFLLGFBQWEsUUFBUTtRQUV6RCxlQUFVLFdBQVcsRUFBRSxFQUFFO1FBQ2xCLFFBQVAsUUFBUyxVQUFVLEtBQUssT0FBTyxLQUFLLHVCQUF1QixRQUFRO1FBRW5FLGVBQVUsV0FBVyxFQUFFLEVBQUUsZUFBZSxNQUFNO1FBQ3ZDLFFBQVAsUUFBUyxVQUFVLEtBQUssT0FBTyxLQUFLO1FBQ3BDLFFBQVEsSUFBSSxNQUFNO1FBQ1AsUUFBWCxNQUFNLEtBQU87UUFDQSxRQUFiLE1BQU0sT0FBUztRQUNJLFFBQW5CLElBQUksTUFBTSxTQUFXO1FBQ3JCLElBQUksTUFBTTtRQUNWLFFBQVEsSUFBSSxTQUFTO1FBQ0MsUUFBdEIsTUFBTSxrQkFBUyxLQUFTO1FBQ0YsUUFBdEIsTUFBTSxrQkFBUyxPQUFTLE1BQU07UUFDOUIsTUFBTTtRQUVOLGVBQVUsV0FBVyxFQUFFLEVBQUUsZUFBZSxNQUFNLE9BQU8sS0FBSztRQUMvQyxRQUFYLE1BQU0sS0FBTztRQUNNLFFBQW5CLE1BQU0sS0FBSyxPQUFVO1FBQ0YsUUFBbkIsTUFBTSxLQUFLLEdBQUcsS0FBTztRQUNGLFFBQW5CLE1BQU0sS0FBSyxHQUFHLEtBQU87UUFDckIsTUFBTTtRQUN1QyxRQUE3QyxJQUFJLE1BQU0sVUFBVSxLQUFLLGNBQUs7O21CQUFNLEVBQUU7WUFBVTtRQUNoRCxJQUFJLE1BQU0sVUFBVTtRQUVwQixlQUFVLFdBQVcsRUFBRSxFQUFFLFlBQVksSUFBSTtRQUNsQyxRQUFQLFFBQVMsVUFBVSxLQUFLLE9BQU8sS0FBSyw2QkFBNkIsUUFBUTtjQUV2RSxPQUFPO1FBQ1QsZUFBVSxXQUFXLEVBQUUsRUFBRSxjQUFjLFNBQVM7UUFDakMsUUFBZixPQUFPLFFBQVU7UUFDakIsRUFBRTtRQUNGIn0=
