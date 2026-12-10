var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var again, b, bridge, bridgeCall, bridged, dir, fake, fakeKitty, file, findPid, kitty, kittyWin, leave, line, mentioned, messages, none, off, one, only, onMessage, query, reply, request, result, sent, sentTo, server, serving, state, text, textOf, title, two, txt, win, writeLock

import coco from "../util/coco.js"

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
    server.track(ked.editor.state,ked)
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
    await section("diagnostics", async function ()
    {
        file = ked.testFile('coco/smelly.kode')
        fs.writeFileSync(file,'f = (a b) -> a\nx = [1, 2]\n')
        off = new coco({dir:util.testDir('coco-diag')})
        off.track(ked.editor.state,ked)
        result = await off.call('diagnostics',{filePath:file})
        compare(result,{content:[{type:'text',text:'fishy.ipc is off'}],isError:true})
        off.untrack()
        server = new coco({dir:util.testDir('coco-diag'),diagnostics:true})
        server.track(ked.editor.state,ked)
        result = await server.call('diagnostics',{filePath:file})
        compare(textOf(result),'1:5 bracket brackets around parameters\n2:7 comma separator comma')
        await ked.load('coco/smelly.kode')
        result = await server.call('diagnostics',{})
        compare(textOf(result).split('\n').length,2)
        ked.editor.state.setText('f = a b -> a\n')
        result = await server.call('diagnostics',{filePath:file})
        compare(result,{content:[{type:'text',text:`no smells in ${file}`}]})
        txt = ked.testPath('files/text/ipsum.txt')
        result = await server.call('diagnostics',{filePath:txt})
        compare(result,{content:[{type:'text',text:`not a kode file: ${txt}`}],isError:true})
        server.untrack()
        leave()
    })
    await section("the files opened in ked", async function ()
    {
        one = ked.testFile('coco/one.txt')
        two = ked.testFile('coco/two.txt')
        fs.writeFileSync(one,'one\nalpha\nbeta\n')
        fs.writeFileSync(two,'two\ngamma\ndelta\n')
        server = new coco({dir:util.testDir('coco-query')})
        server.track(ked.editor.state,ked)
        server.claudeCwd = ked.testDir()
        state = ked.editor.state
        query = async function (args)
        {
            result = await server.call('queryFilesOpenedInKed',args)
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
        text = await query({includeTabs:true})
        compare(text,'current  coco/one.txt  line 3  selected 2-3\ntab      coco/two.txt  unsaved\n\nselected text:\nlpha\nbe')
        state.setSelections([])
        text = await query({includeUnsavedChanges:true})
        compare(text,['current  coco/one.txt  line 3','','--- coco/two.txt','+++ coco/two.txt (unsaved)','@@ -1,3 +1,3 @@','-two','+xtwo',' gamma',' delta'].join('\n'))
        state.insert('y')
        text = await query({includeUnsavedChanges:true})
        compare(text.split('\n')[0],'current  coco/one.txt  line 3  unsaved')
        compare(text.includes('+bey'),true)
        compare(text.includes('+xtwo'),true)
        ked.openMessage('hello','body')
        text = await query({includeTabs:true})
        compare(text,'current  message hello\ntab      coco/one.txt  unsaved\ntab      coco/two.txt  unsaved')
        server.untrack()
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
    })
}
toExport["bridge"]._section_ = true
toExport["kitty"] = async function ()
{
    await section("finds claude's window", async function ()
    {
        two = fakeKitty({'kitty-11':[kittyWin(1,100,'zsh')],'kitty-22':[kittyWin(5,200,'claude'),kittyWin(6,300,'claude')]})
        compare(two.kitty.sockets(),[`unix:${two.dir}/kitty-11`,`unix:${two.dir}/kitty-22`])
        win = await two.kitty.findWindow(300)
        compare(win,{socket:`unix:${two.dir}/kitty-22`,id:6})
        win = await two.kitty.findWindow(null)
        compare(win,null)
        one = fakeKitty({'kitty-11':[kittyWin(1,100,'zsh')],'kitty-33':[kittyWin(7,400,'claude')]})
        win = await one.kitty.findWindow(999)
        compare(win,{socket:`unix:${one.dir}/kitty-33`,id:7})
        none = fakeKitty({'kitty-11':[kittyWin(1,100,'zsh')]})
        win = await none.kitty.findWindow(100)
        compare(win,{socket:`unix:${none.dir}/kitty-11`,id:1})
        win = await none.kitty.findWindow(999)
        compare(win,null)
    })
    await section("fills the prompt", async function ()
    {
        fake = fakeKitty({'kitty-22':[kittyWin(5,200,'claude')]})
        sent = await fake.kitty.prompt('hello\nworld',{pid:200})
        compare(sent,true)
        compare(sentTo(fake.calls),[['send-text','--match','id:5','--stdin','--bracketed-paste','enable','hello\nworld']])
        fake = fakeKitty({'kitty-22':[kittyWin(5,200,'claude')]})
        sent = await fake.kitty.prompt('go',{pid:200,startTurn:true})
        compare(sentTo(fake.calls),[['send-text','--match','id:5','--stdin','--bracketed-paste','enable','go'],['send-key','--match','id:5','enter']])
        fake = fakeKitty({'kitty-11':[kittyWin(1,100,'zsh')]})
        sent = await fake.kitty.prompt('lost',{pid:999})
        compare(sent,false)
        compare(sentTo(fake.calls),[])
    })
    await section("coco.prompt", async function ()
    {
        fake = fakeKitty({'kitty-22':[kittyWin(5,200,'claude'),kittyWin(6,300,'claude')]})
        server = new coco({dir:util.testDir('coco'),kitty:fake.kitty})
        server.track(ked.editor.state,ked)
        server.claudePid = 300
        post.emit('coco.prompt','look at this',{startTurn:true})
        await sleep(20)
        compare(sentTo(fake.calls),[['send-text','--match','id:6','--stdin','--bracketed-paste','enable','look at this'],['send-key','--match','id:6','enter']])
        messages = []
        onMessage = function (msg)
        {
            return messages.push(msg)
        }
        post.on('message',onMessage)
        server.claudePid = null
        post.emit('coco.prompt','nowhere')
        await sleep(20)
        post.removeListener('message',onMessage)
        compare(messages.map(function (m)
        {
            return m.error
        }),['claude window not found'])
        ked.title.titlemsg.clear()
        server.untrack()
        post.emit('coco.prompt','untracked')
        await sleep(20)
        compare(sentTo(fake.calls).length,2)
    })
    await section("the selection as the prompt", async function ()
    {
        await ked.load('files/text/ipsum.txt')
        state = ked.editor.state
        fake = fakeKitty({'kitty-22':[kittyWin(5,200,'claude')]})
        server = new coco({dir:util.testDir('coco'),kitty:fake.kitty})
        server.track(state,ked)
        ked.coco = server
        line = kseg.str(state.s.lines[1])
        state.setSelections([[0,1,5,1]])
        ked.promptToClaude()
        await sleep(20)
        compare(sentTo(fake.calls),[['send-text','--match','id:5','--stdin','--bracketed-paste','enable',line.slice(0, 5)],['send-key','--match','id:5','enter']])
        fake.calls.length = 0
        state.setSelections([])
        state.setCursors([[2,1]])
        ked.promptToClaude()
        await sleep(20)
        compare(sentTo(fake.calls)[0][6],line)
        fake.calls.length = 0
        state.setCursors([[0,state.s.lines.length - 1]])
        ked.promptToClaude()
        await sleep(20)
        compare(kseg.str(state.s.lines.slice(-1)[0]),'')
        compare(sentTo(fake.calls),[])
        server.untrack()
        delete ked.coco
        leave()
    })
    await section("the mention of the selected lines", async function ()
    {
        await ked.load('files/text/ipsum.txt')
        state = ked.editor.state
        file = ked.testPath('files/text/ipsum.txt')
        fake = fakeKitty({'kitty-22':[kittyWin(5,200,'claude')]})
        server = new coco({dir:util.testDir('coco'),kitty:fake.kitty})
        server.track(state,ked)
        ked.coco = server
        mentioned = function ()
        {
            return sentTo(fake.calls).map(function (c)
            {
                return c[6]
            })
        }
        state.setSelections([])
        state.setCursors([[3,2]])
        ked.mentionToClaude()
        await sleep(20)
        compare(mentioned(),[`@${file}#L3 `])
        fake.calls.length = 0
        server.claudeCwd = slash.dir(slash.dir(file))
        state.setSelections([[4,1,7,3]])
        state.setCursors([[7,3]])
        ked.mentionToClaude()
        await sleep(20)
        compare(mentioned(),['@text/ipsum.txt#L2-4 '])
        fake.calls.length = 0
        state.setSelections([[0,1,0,3]])
        state.setCursors([[0,3]])
        ked.mentionToClaude()
        await sleep(20)
        compare(mentioned(),['@text/ipsum.txt#L2-3 '])
        compare(sentTo(fake.calls).length,1)
        server.untrack()
        delete ked.coco
        leave()
    })
}
toExport["kitty"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9jb2NvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQWtCLFdBQVg7O09BQ1csWUFBUjtPQUFjLFdBQWQ7T0FBbUIsV0FBbkI7T0FBd0IsV0FBeEI7O09BQ0EsVUFBQTtJQUFROztPQUNkLFNBQUE7T0FBRyxVQUFBO09BQUksYUFBQTtPQUFPLGVBQUE7O0FBRWxCLFNBQVMsS0FBSztBQUNkLFFBQVMsS0FBSzs7QUFFZCxvQkFBVSxJQUFHLFFBQU87O1lBQVUsUUFBUSxNQUFNLEdBQUcsR0FBRyxPQUFPLE9BQU8sT0FBTzs7O0FBRXZFLG9CQUFVLEtBQUk7Ozs7SUFDVixZQUFhLE9BQU87SUFDcEIsYUFBYSxPQUFPO0lBQ3BCLFVBQVUsU0FBUyxpQkFBZ0IsTUFBTTtJQUN6QztJQUNBO0lBQ0EsUUFBUSxHQUFHLGlCQUFROzs7O1FBQ2YsTUFBTSxLQUFLLE1BQU07WUFDZCxRQUFROzttQkFBUyxRQUFRLFFBQVE7Ozs7bUJBQVUsTUFBTSxLQUFLOzs7SUFDN0QsUUFBUSxRQUFPLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxLQUFLLE1BQU0sTUFBTSxPQUFPLE9BQU8sUUFBUTtZQUMxRSxlQUFROztlQUFRLE1BQU0sS0FBSyxLQUFLLFVBQVUsT0FBTztNQUNqRCxjQUFROztlQUFTLE1BQU0sS0FBSyxPQUFPO01BQ25DOztnQkFBVSxNQUFNLFNBQVMsUUFBUSxRQUFRLE1BQU0sZUFBZSxrQkFBUzs7bUJBQVksUUFBUSxLQUFLOztNQUNoRzs7UUFBVSxNQUFNLEtBQUs7ZUFBTyxFQUFFO01BQzlCLE9BQVE7OztBQUVaLDZCQUFhLEdBQUUsSUFBRyxNQUFLOzs7O0lBQ25CLEVBQUUsS0FBSyxRQUFRLEdBQUcsY0FBYyxLQUFLLEtBQUssVUFBVTtJQUNwRCxjQUFTLEVBQUU7V0FDWCxNQUFNOzs7QUFFViwwQkFBVSxNQUFLOzs7O0lBQ1gsYUFBYSxLQUFLLE9BQU8sUUFBUSxJQUFJLEtBQUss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
