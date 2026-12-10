var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var again, b, bridge, bridgeCall, bridged, dir, fake, fakeKitty, file, findPid, kitty, kittyWin, leave, line, mentioned, messages, none, one, only, onMessage, query, reply, request, result, sent, sentTo, server, serving, state, text, textOf, title, two, win, writeLock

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
            var result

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
