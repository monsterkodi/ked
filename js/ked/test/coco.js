var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var again, all, b, both, bridge, bridgeCall, bridged, dir, fakeKitty, file, findPid, inst, kitty, kittyWin, leave, one, only, onlyBg, onlyFg, plain, query, reply, request, result, saved, sentTo, server, serving, state, text, textOf, title, two, was, writeLock

import coco from "../util/coco.js"
import config from "../util/config.js"

import mode from "../edit/mode.js"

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
    await section("the modes of ked", async function ()
    {
        server = new coco({dir:util.testDir('coco-modes')})
        query = async function (args)
        {
            var result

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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9jb2NvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQWtCLFdBQVg7T0FBZ0IsYUFBaEI7O09BQ1csV0FBWDs7T0FDVyxZQUFSO09BQWMsV0FBZDtPQUFtQixXQUFuQjtPQUF3QixXQUF4Qjs7T0FDQSxVQUFBO0lBQVE7O09BQ2QsU0FBQTtPQUFHLFVBQUE7T0FBSSxhQUFBO09BQU8sZUFBQTs7QUFFbEIsU0FBUyxLQUFLO0FBQ2QsUUFBUyxLQUFLOztBQUVkLG9CQUFVLElBQUcsUUFBTzs7WUFBVSxRQUFRLE1BQU0sR0FBRyxHQUFHLE9BQU8sT0FBTyxPQUFPOzs7QUFFdkUsb0JBQVUsS0FBSTs7OztJQUNWLFlBQWEsT0FBTztJQUNwQixhQUFhLE9BQU87SUFDcEIsVUFBVSxTQUFTLGlCQUFnQixNQUFNO0lBQ3pDO0lBQ0E7SUFDQSxRQUFRLEdBQUcsaUJBQVE7Ozs7UUFDZixNQUFNLEtBQUssTUFBTTtZQUNkLFFBQVE7O21CQUFTLFFBQVEsUUFBUTs7OzttQkFBVSxNQUFNLEtBQUs7OztJQUM3RCxRQUFRLFFBQU8sSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLEtBQUssTUFBTSxNQUFNLE9BQU8sT0FBTyxRQUFRO1lBQzFFLGVBQVE7O2VBQVEsTUFBTSxLQUFLLEtBQUssVUFBVSxPQUFPO01BQ2pELGNBQVE7O2VBQVMsTUFBTSxLQUFLLE9BQU87TUFDbkM7O2dCQUFVLE1BQU0sU0FBUyxRQUFRLFFBQVEsTUFBTSxlQUFlLGtCQUFTOzttQkFBWSxRQUFRLEtBQUs7O01BQ2hHOztRQUFVLE1BQU0sS0FBSztlQUFPLEVBQUU7TUFDOUIsT0FBUTs7O0FBRVosNkJBQWEsR0FBRSxJQUFHLE1BQUs7Ozs7SUFDbkIsRUFBRSxLQUFLLFFBQVEsR0FBRyxjQUFjLEtBQUssS0FBSyxVQUFVO0lBQ3BELGNBQVMsRUFBRTtXQUNYLE1BQU07OztBQUVWLDBCQUFVLE1BQUs7Ozs7SUFDWCxhQUFhLEtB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
