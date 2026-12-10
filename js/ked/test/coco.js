var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var again, all, b, began, both, bridge, bridgeCall, bridged, combo, differ, dir, fakeKitty, fast, file, findPid, hideAll, inst, jsFile, kitty, kittyWin, kodeFile, leave, lines, mark, names, one, only, onlyBg, onlyFg, patch, plain, query, rel, reply, request, result, saved, send, sentTo, server, serving, shown, slow, sources, state, sx, text, textOf, title, two, was, writeLock

import coco from "../util/coco.js"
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

bridged = function (dir, cwd)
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
    b = new bridge({dir:dir,cwd:cwd,pid:4242,input:input,output:output,retryMs:10})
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

findPid = function (dir, cwd)
{
    var b, lock

    b = new bridge({dir:dir,cwd:cwd,input:new stream.PassThrough})
    lock = b.findKed()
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
        ked.openMessage('hello','body')
        text = await query({tabs:true})
        compare(text,'current  message hello\ntab      coco/one.txt  unsaved\ntab      coco/two.txt  unsaved')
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

            var list = _k_.list(names)
            for (var _b_ = 0; _b_ < list.length; _b_++)
            {
                name = list[_b_]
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
        var list = ['cmd+q','alt+q','ctrl+q','cmd+s','ctrl+s','shift+cmd+s','shift+ctrl+s']
        for (var _c_ = 0; _c_ < list.length; _c_++)
        {
            combo = list[_c_]
            result = await server.call('sendKeys',{keys:['type:a',combo]})
            compare(result.isError,true)
            compare(textOf(result),`not allowed: ${combo}`)
        }
        compare(state.getText(),'Hi\nyouzebra\nquagga')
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
        onlyFg = await query({fg:true})
        compare(onlyFg.includes('\x1b[38;2;'),true)
        compare(onlyFg.includes('\x1b[48;2;'),false)
        onlyBg = await query({bg:true})
        compare(onlyBg.includes('\x1b[48;2;'),true)
        compare(onlyBg.includes('\x1b[38;2;'),false)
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
        compare(findPid(dir,'/work/deep/x'),process.ppid)
        compare(findPid(dir,'/work/deep'),process.ppid)
        compare(findPid(dir,'/work/other'),process.pid)
        compare(findPid(dir,'/workers'),process.ppid)
        compare(findPid(dir,'/elsewhere'),process.ppid)
        compare(findPid(slash.path(dir,'none'),'/work'),undefined)
        b = new bridge({dir:dir,cwd:'/work/deep',input:new stream.PassThrough})
        compare(b.findKed().socket,slash.path(dir,`${process.ppid}.sock`))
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
        result = await bridgeCall(b,4,'nope',{})
        compare(result,{content:[{type:'text',text:'unknown tool: nope'}],isError:true})
        result = await bridgeCall(b,5,'showMessage',{title:'built'})
        compare(result,{content:[{type:'text',text:'message shown'}]})
        title = ked.title.titlemsg
        compare(title.text,'built')
        compare(title.symbol,'☻')
        compare(title.timer,undefined)
        title.clear()
        result = await bridgeCall(b,6,'showMessage',{title:'long',body:'one\ntwo'})
        compare(title.symbol,'')
        compare(title.body,'one\ntwo')
        title.clear()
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9jb2NvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQWtCLFdBQVg7T0FBZ0IsYUFBaEI7O09BQ1csYUFBWDs7T0FDVyxXQUFYOztPQUNZLFdBQVA7O09BQ00sWUFBUjtPQUFjLFdBQWQ7T0FBbUIsV0FBbkI7T0FBd0IsV0FBeEI7O09BQ0EsVUFBQTtJQUFROztPQUNkLFNBQUE7T0FBRyxVQUFBO09BQUksYUFBQTtPQUFPLGVBQUE7O0FBRWxCLFNBQVMsS0FBSztBQUNkLFFBQVMsS0FBSzs7QUFFZCxvQkFBVSxJQUFHLFFBQU87O1lBQVUsUUFBUSxNQUFNLEdBQUcsR0FBRyxPQUFPLE9BQU8sT0FBTzs7O0FBRXZFLG9CQUFVLEtBQUk7Ozs7SUFDVixZQUFhLE9BQU87SUFDcEIsYUFBYSxPQUFPO0lBQ3BCLFVBQVUsU0FBUyxpQkFBZ0IsTUFBTTtJQUN6QztJQUNBO0lBQ0EsUUFBUSxHQUFHLGlCQUFROzs7O1FBQ2YsTUFBTSxLQUFLLE1BQU07WUFDZCxRQUFROzttQkFBUyxRQUFRLFFBQVE7Ozs7bUJBQVUsTUFBTSxLQUFLOzs7SUFDN0QsUUFBUSxRQUFPLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxLQUFLLE1BQU0sTUFBTSxPQUFPLE9BQU8sUUFBUTtZQUMxRSxlQUFROztlQUFRLE1BQU0sS0FBSyxLQUFLLFVBQVUsT0FBTztNQUNqRCxjQUFROztlQUFTLE1BQU0sS0FBSyxPQUFPO01BQ25DOztnQkFBVSxNQUFNLFNBQVMsUUFBUSxRQUFRLE1BQU0sZUFBZSxrQkFBUzs7bUJBQVksUUFBUSxLQUFLOztNQUNoRzs7UUFBVSxNQUFNLEtBQUs7ZUFBTyxFQUFFO01BQzlCLE9BQVE7OztBQUVaLDZCQUFhLEdBQUUsSUFBRyxNQUFLOzs7O0lBQ25CLEVBQUUsS0FBSyxRQUFRLEdBQUcsY0FBYyxLQUFLLEtBQUssVUFBVTtJQUNwRCxjQUFTLEVBQUU7V0FDWCxNQUFNOzs7QUFFViwwQkFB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
