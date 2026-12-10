var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var again, all, b, both, bridge, bridgeCall, bridged, differ, dir, fakeKitty, file, findPid, hideAll, inst, jsFile, kitty, kittyWin, kodeFile, leave, names, one, only, onlyBg, onlyFg, patch, plain, query, rel, reply, request, result, saved, sentTo, server, serving, shown, sources, state, sx, text, textOf, title, two, was, writeLock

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
