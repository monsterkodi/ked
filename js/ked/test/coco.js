var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var again, b, both, bridge, bridgeCall, bridged, dir, fakeKitty, file, findPid, kitty, kittyWin, leave, one, only, onlyBg, onlyFg, plain, query, reply, request, result, saved, sentTo, server, serving, state, text, textOf, title, two, writeLock

import coco from "../util/coco.js"
import config from "../util/config.js"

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
    await section("the config of ked", async function ()
    {
        server = new coco({dir:util.testDir('coco-config')})
        query = async function (args)
        {
            var result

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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9jb2NvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQWtCLFdBQVg7T0FBZ0IsYUFBaEI7O09BQ1csWUFBUjtPQUFjLFdBQWQ7T0FBbUIsV0FBbkI7T0FBd0IsV0FBeEI7O09BQ0EsVUFBQTtJQUFROztPQUNkLFNBQUE7T0FBRyxVQUFBO09BQUksYUFBQTtPQUFPLGVBQUE7O0FBRWxCLFNBQVMsS0FBSztBQUNkLFFBQVMsS0FBSzs7QUFFZCxvQkFBVSxJQUFHLFFBQU87O1lBQVUsUUFBUSxNQUFNLEdBQUcsR0FBRyxPQUFPLE9BQU8sT0FBTzs7O0FBRXZFLG9CQUFVLEtBQUk7Ozs7SUFDVixZQUFhLE9BQU87SUFDcEIsYUFBYSxPQUFPO0lBQ3BCLFVBQVUsU0FBUyxpQkFBZ0IsTUFBTTtJQUN6QztJQUNBO0lBQ0EsUUFBUSxHQUFHLGlCQUFROzs7O1FBQ2YsTUFBTSxLQUFLLE1BQU07WUFDZCxRQUFROzttQkFBUyxRQUFRLFFBQVE7Ozs7bUJBQVUsTUFBTSxLQUFLOzs7SUFDN0QsUUFBUSxRQUFPLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxLQUFLLE1BQU0sTUFBTSxPQUFPLE9BQU8sUUFBUTtZQUMxRSxlQUFROztlQUFRLE1BQU0sS0FBSyxLQUFLLFVBQVUsT0FBTztNQUNqRCxjQUFROztlQUFTLE1BQU0sS0FBSyxPQUFPO01BQ25DOztnQkFBVSxNQUFNLFNBQVMsUUFBUSxRQUFRLE1BQU0sZUFBZSxrQkFBUzs7bUJBQVksUUFBUSxLQUFLOztNQUNoRzs7UUFBVSxNQUFNLEtBQUs7ZUFBTyxFQUFFO01BQzlCLE9BQVE7OztBQUVaLDZCQUFhLEdBQUUsSUFBRyxNQUFLOzs7O0lBQ25CLEVBQUUsS0FBSyxRQUFRLEdBQUcsY0FBYyxLQUFLLEtBQUssVUFBVTtJQUNwRCxjQUFTLEVBQUU7V0FDWCxNQUFNOzs7QUFFViwwQkFBVSxNQUFLOzs7O0lBQ1gsYUFBYSxLQUFLLE9BQU8sUUFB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
