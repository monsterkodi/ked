var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var b, bridge, bridgeCall, bridged, dir, fake, fakeKitty, file, findPid, kitty, kittyWin, leave, line, mentioned, messages, none, off, one, onMessage, reply, request, result, sent, sentTo, server, serving, state, textOf, title, two, txt, win, writeLock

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
    b = new bridge({dir:dir,cwd:cwd,pid:4242,input:input,output:output})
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
        b.send({jsonrpc:'2.0',method:'notifications/initialized'})
        b.send(request(2,'ping'))
        reply = await b.next()
        compare(reply,{jsonrpc:'2.0',id:2,result:{}})
        b.send(request(3,'tools/list'))
        reply = await b.next()
        compare(reply.result.tools.map(function (t)
        {
            return t.name
        }),['revealFile','showDiff','showMessage','diagnostics'])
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


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdGVzdC9jb2NvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O09BQWtCLFdBQVg7O09BQ1csWUFBUjtPQUFjLFdBQWQ7T0FBbUIsV0FBbkI7T0FBd0IsV0FBeEI7O09BQ0EsVUFBQTtJQUFROztPQUNkLFNBQUE7T0FBRyxVQUFBO09BQUksYUFBQTtPQUFPLGVBQUE7O0FBRWxCLFNBQVMsS0FBSztBQUNkLFFBQVMsS0FBSzs7QUFFZCxvQkFBVSxJQUFHLFFBQU87O1lBQVUsUUFBUSxNQUFNLEdBQUcsR0FBRyxPQUFPLE9BQU8sT0FBTzs7O0FBRXZFLG9CQUFVLEtBQUk7Ozs7SUFDVixZQUFhLE9BQU87SUFDcEIsYUFBYSxPQUFPO0lBQ3BCLFVBQVUsU0FBUyxpQkFBZ0IsTUFBTTtJQUN6QztJQUNBO0lBQ0EsUUFBUSxHQUFHLGlCQUFROzs7O1FBQ2YsTUFBTSxLQUFLLE1BQU07WUFDZCxRQUFROzttQkFBUyxRQUFRLFFBQVE7Ozs7bUJBQVUsTUFBTSxLQUFLOzs7SUFDN0QsUUFBUSxRQUFPLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxLQUFLLE1BQU0sTUFBTSxPQUFPO1lBQzNELGVBQVE7O2VBQVEsTUFBTSxLQUFLLEtBQUssVUFBVSxPQUFPO01BQ2pELGNBQVE7O2VBQVMsTUFBTSxLQUFLLE9BQU87TUFDbkM7O2dCQUFVLE1BQU0sU0FBUyxRQUFRLFFBQVEsTUFBTSxlQUFlLGtCQUFTOzttQkFBWSxRQUFRLEtBQUs7O01BQ2hHOztRQUFVLE1BQU0sS0FBSztlQUFPLEVBQUU7TUFDOUIsT0FBUTs7O0FBRVosNkJBQWEsR0FBRSxJQUFHLE1BQUs7Ozs7SUFDbkIsRUFBRSxLQUFLLFFBQVEsR0FBRyxjQUFjLEtBQUssS0FBSyxVQUFVO0lBQ3BELGNBQVMsRUFBRTtXQUNYLE1BQU07OztBQUVWLDBCQUFVLE1BQUs7Ozs7SUFDWCxhQUFhLEtBQUssT0FBTyxRQUFRLElBQUksS0FBSyxRQUFRLE1BQU0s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
