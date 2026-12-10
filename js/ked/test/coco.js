var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var again, all, b, both, bridge, bridgeCall, bridged, differ, dir, fakeKitty, file, findPid, hideAll, inst, kitty, kittyWin, leave, names, one, only, onlyBg, onlyFg, patch, plain, query, reply, request, result, saved, sentTo, server, serving, shown, sources, state, text, textOf, title, two, was, writeLock

import coco from "../util/coco.js"
import config from "../util/config.js"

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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9jb2NvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQWtCLFdBQVg7T0FBZ0IsYUFBaEI7O09BQ1csV0FBWDs7T0FDWSxXQUFQOztPQUNNLFlBQVI7T0FBYyxXQUFkO09BQW1CLFdBQW5CO09BQXdCLFdBQXhCOztPQUNBLFVBQUE7SUFBUTs7T0FDZCxTQUFBO09BQUcsVUFBQTtPQUFJLGFBQUE7T0FBTyxlQUFBOztBQUVsQixTQUFTLEtBQUs7QUFDZCxRQUFTLEtBQUs7O0FBRWQsb0JBQVUsSUFBRyxRQUFPOztZQUFVLFFBQVEsTUFBTSxHQUFHLEdBQUcsT0FBTyxPQUFPLE9BQU87OztBQUV2RSxvQkFBVSxLQUFJOzs7O0lBQ1YsWUFBYSxPQUFPO0lBQ3BCLGFBQWEsT0FBTztJQUNwQixVQUFVLFNBQVMsaUJBQWdCLE1BQU07SUFDekM7SUFDQTtJQUNBLFFBQVEsR0FBRyxpQkFBUTs7OztRQUNmLE1BQU0sS0FBSyxNQUFNO1lBQ2QsUUFBUTs7bUJBQVMsUUFBUSxRQUFROzs7O21CQUFVLE1BQU0sS0FBSzs7O0lBQzdELFFBQVEsUUFBTyxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksS0FBSyxNQUFNLE1BQU0sT0FBTyxPQUFPLFFBQVE7WUFDMUUsZUFBUTs7ZUFBUSxNQUFNLEtBQUssS0FBSyxVQUFVLE9BQU87TUFDakQsY0FBUTs7ZUFBUyxNQUFNLEtBQUssT0FBTztNQUNuQzs7Z0JBQVUsTUFBTSxTQUFTLFFBQVEsUUFBUSxNQUFNLGVBQWUsa0JBQVM7O21CQUFZLFFBQVEsS0FBSzs7TUFDaEc7O1FBQVUsTUFBTSxLQUFLO2VBQU8sRUFBRTtNQUM5QixPQUFROzs7QUFFWiw2QkFBYSxHQUFFLElBQUcsTUFBSzs7OztJQUNuQixFQUFFLEtBQUssUUFBUSxHQUFHLGNBQWMsS0FBSyxLQUFLLFVBQVU7SUFDcEQsY0FBUyxFQUFFO1dBQ1gsTUFBTTs7O0FBRVYsMEJBQVUsTUFBSzs7OztJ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
