var toExport = {}
var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var address, again, all, args, b, bad, before, bridgeCall, bridged, claude, cleared, closed, conn, connect, current, diags, diffShown, dir, dirty, echo, editors, fake, fakeConn, fakeKitty, file, find, folders, got, kittyWin, latest, line, lines, lock, messages, missing, multi, none, onClear, one, onMessage, opened, other, pending, port, received, reply, request, result, saved, sel, sent, sentTo, server, state, taken, text, title, token, toolResult, toolText, tracking, two, uri, win, writeLock, ws

import mcp from "../mcp/mcp.js"
import ide from "../mcp/ide.js"
import mcpio from "../mcp/mcpio.js"
import kitty from "../mcp/kitty.js"

import events from "../../kxk/events.js"
import slash from "../../kxk/slash.js"
import util from "../../kxk/util.js"
import post from "../../kxk/post.js"
import kseg from "../../kxk/kseg.js"

import kxk from "../../kxk.js"
let sleep = kxk.sleep

import fs from "fs"
import url from "url"
import stream from "stream"
import readline from "readline"


fakeConn = function ()
{
    var conn

    conn = new events
    conn.sent = []
    conn.send = function (text)
    {
        return conn.sent.push(JSON.parse(text))
    }
    return conn
}
echo = {description:'echoes',inputSchema:{type:'object'},handler:function (args)
{
    return {content:[{type:'text',text:args.text}]}
}}

request = function (id, method, params)
{
    return {jsonrpc:'2.0',id:id,method:method,params:params}
}

connect = function (address, headers)
{
    return new Promise(function (resolve)
    {
        var ws

        ws = new WebSocket(address,{headers:headers})
        ws.onopen = function ()
        {
            return resolve(ws)
        }
        return ws.onerror = function ()
        {
            return resolve(null)
        }
    })
}

tracking = async function ()
{
    var claude

    await ked.load('files/text/ipsum.txt')
    claude = new ide({dir:util.testDir('ide'),folders:['/work']})
    claude.track(ked.editor.state,ked)
    return claude
}

toolResult = async function (claude, name, args)
{
    var reply

    reply = await claude.mcp.handle(request(1,'tools/call',{name:name,arguments:args}))
    return reply.result
}

toolText = async function (claude, name, args)
{
    var result

    result = await toolResult(claude,name,args)
    return JSON.parse(result.content[0].text)
}

diffShown = async function (name)
{
    var tries

    tries = 200
    while ((ked.title.titletabs.active != null ? ked.title.titletabs.active.name : undefined) !== name && tries > 0)
    {
        tries -= 1
        await sleep(10)
    }
}

received = function (ws)
{
    return new Promise(function (resolve)
    {
        return ws.onmessage = function (event)
        {
            return resolve(JSON.parse(event.data))
        }
    })
}

bridged = function (dir, cwd)
{
    var bridge, input, output, queue, replies, waiting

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
    bridge = new mcpio({dir:dir,cwd:cwd,input:input,output:output})
    return {send:function (msg)
    {
        return input.write(JSON.stringify(msg) + '\n')
    },next:function ()
    {
        return (queue.length ? Promise.resolve(queue.shift()) : new Promise(function (resolve)
        {
            return waiting.push(resolve)
        }))
    },close:function ()
    {
        input.end()
        return bridge.close()
    },bridge:bridge}
}

bridgeCall = async function (b, id, name, args)
{
    var reply

    b.send(request(id,'tools/call',{name:name,arguments:args}))
    reply = await b.next()
    return reply.result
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

writeLock = function (dir, port, lock)
{
    fs.mkdirSync(dir,{recursive:true})
    return fs.writeFileSync(slash.path(dir,`${port}.lock`),JSON.stringify(Object.assign({ideName:'ked',pid:process.pid,workspaceFolders:[],authToken:'t'},lock)))
}
toExport["mcp"] = async function ()
{
    await section("initialize", async function ()
    {
        server = new mcp({name:'ked',version:'1.0'})
        reply = await server.handle(request(1,'initialize',{protocolVersion:'2025-03-26'}))
        compare(reply,{jsonrpc:'2.0',id:1,result:{protocolVersion:'2025-03-26',capabilities:{tools:{listChanged:true}},serverInfo:{name:'ked',version:'1.0'}}})
        reply = await server.handle(request(2,'ping'))
        compare(reply,{jsonrpc:'2.0',id:2,result:{}})
    })
    await section("tools", async function ()
    {
        server = new mcp({name:'ked',tools:{echo:echo}})
        reply = await server.handle(request(1,'tools/list'))
        compare(reply.result,{tools:[{name:'echo',description:'echoes',inputSchema:{type:'object'}}]})
        reply = await server.handle(request(2,'tools/call',{name:'echo',arguments:{text:'hi'}}))
        compare(reply.result,{content:[{type:'text',text:'hi'}]})
        reply = await server.handle(request(3,'tools/call',{name:'nope'}))
        compare(reply.error.code,-32602)
    })
    await section("errors", async function ()
    {
        server = new mcp({name:'ked'})
        reply = await server.handle(request(1,'nope'))
        compare(reply.error,{code:-32601,message:'method not found: nope'})
        conn = fakeConn()
        server.attach(conn)
        await server.onMessage(conn,'{oops')
        compare(conn.sent,[{jsonrpc:'2.0',id:null,error:{code:-32700,message:'parse error'}}])
    })
    await section("notifications", async function ()
    {
        server = new mcp({name:'ked'})
        got = []
        server.on('notification',function (method, params)
        {
            return got.push([method,params])
        })
        conn = fakeConn()
        server.attach(conn)
        await server.onMessage(conn,JSON.stringify({jsonrpc:'2.0',method:'ide_connected',params:{pid:7}}))
        compare(got,[['ide_connected',{pid:7}]])
        compare(conn.sent,[])
        other = fakeConn()
        server.attach(other)
        server.notify('selection_changed',{text:'a'})
        compare(conn.sent,[{jsonrpc:'2.0',method:'selection_changed',params:{text:'a'}}])
        compare(other.sent,conn.sent)
        other.emit('close')
        server.notify('selection_changed',{text:'b'})
        compare(conn.sent.length,2)
        compare(other.sent.length,1)
    })
}
toExport["mcp"]._section_ = true
toExport["ide"] = async function ()
{
    await section("lock file", async function ()
    {
        dir = util.testDir('ide')
        claude = new ide({dir:dir,folders:['/work']})
        await claude.start()
        compare(slash.file(claude.lockFile),`${claude.port}.lock`)
        lock = JSON.parse(fs.readFileSync(claude.lockFile,'utf8'))
        compare(lock.pid,process.pid)
        compare(lock.workspaceFolders,['/work'])
        compare(lock.ideName,'ked')
        compare(lock.transport,'ws')
        compare(/^[0-9a-f]{32}$/.test(lock.authToken),true)
        await claude.setFolders(['/other','/work'])
        compare(JSON.parse(fs.readFileSync(claude.lockFile,'utf8')).workspaceFolders,['/other','/work'])
        await claude.stop()
        compare(fs.existsSync(claude.lockFile),false)
    })
    await section("restart", async function ()
    {
        dir = util.testDir('ide')
        before = new ide({dir:dir,folders:['/work']})
        await before.start()
        port = before.port
        token = before.token
        await before.stop()
        again = new ide({dir:dir,folders:['/work'],port:port,token:token})
        await again.start()
        compare(again.port,port)
        compare(again.token,token)
        compare(JSON.parse(fs.readFileSync(again.lockFile,'utf8')).authToken,token)
        taken = new ide({dir:dir,folders:['/work'],port:port,token:token})
        await taken.start()
        compare((taken.port !== port),true)
        compare(taken.token,token)
        await taken.stop()
        await again.stop()
    })
    await section("connection", async function ()
    {
        claude = new ide({dir:util.testDir('ide'),folders:['/work']})
        await claude.start()
        address = `ws://127.0.0.1:${claude.port}`
        cleared = []
        onClear = function (text)
        {
            return cleared.push(text)
        }
        post.on('message.clear',onClear)
        bad = await connect(address,{'x-claude-code-ide-authorization':'wrong'})
        compare(bad,null)
        compare(cleared,[])
        ws = await connect(address,{'x-claude-code-ide-authorization':claude.token})
        post.removeListener('message.clear',onClear)
        compare(cleared,[ide.NOT_CONNECTED])
        ws.send(JSON.stringify(request(1,'initialize',{protocolVersion:'2025-03-26'})))
        reply = await received(ws)
        compare(reply.result.serverInfo.name,'ked')
        ws.close()
        await claude.stop()
    })
    await section("selection", async function ()
    {
        claude = await tracking()
        state = ked.editor.state
        file = ked.testPath('files/text/ipsum.txt')
        state.setCursors([[2,1]])
        compare(claude.selection(),{text:'',filePath:file,fileUrl:url.pathToFileURL(file).href,selection:{start:{line:1,character:2},end:{line:1,character:2},isEmpty:true}})
        state.setSelections([[6,0,11,0]])
        state.setCursors([[11,0]])
        compare(claude.selection().text,'ipsum')
        compare(claude.selection().selection,{start:{line:0,character:6},end:{line:0,character:11},isEmpty:false})
        claude.untrack()
    })
    await section("multiple selections", async function ()
    {
        claude = await tracking()
        state = ked.editor.state
        lines = fs.readFileSync(ked.testPath('files/text/ipsum.txt'),'utf8').split('\n')
        state.setSelections([[0,0,5,0],[0,2,7,2]])
        state.setCursors([[7,2]])
        sel = claude.selection()
        compare(sel.text,'line 1:\nLorem\n\nline 3:\nnostrud')
        compare(sel.selection,{start:{line:0,character:0},end:{line:2,character:7},isEmpty:false})
        state.setSelections([[0,0,5,0],[0,1,0,3],[0,4,3,4]])
        state.setCursors([[3,4]])
        sel = claude.selection()
        compare(sel.text,`line 1:\nLorem\n\nlines 2-3:\n${lines[1]}\n${lines[2]}\n\nline 5:\n${lines[4].slice(0, 3)}`)
        compare(sel.selection.start,{line:0,character:0})
        compare(sel.selection.end,{line:4,character:3})
        claude.untrack()
    })
    await section("selection changed", async function ()
    {
        claude = await tracking()
        conn = fakeConn()
        claude.mcp.attach(conn)
        ked.editor.state.setSelections([])
        ked.editor.state.setCursors([[0,2]])
        claude.sendSelection()
        compare(conn.sent.length,1)
        compare(conn.sent[0].method,'selection_changed')
        compare(conn.sent[0].params.selection.start,{line:2,character:0})
        claude.sendSelection()
        compare(conn.sent.length,1)
        ked.editor.state.setCursors([[1,2]])
        claude.sendSelection()
        compare(conn.sent.length,2)
        claude.untrack()
    })
    await section("selection events", async function ()
    {
        claude = await tracking()
        conn = fakeConn()
        claude.mcp.attach(conn)
        ked.editor.state.setCursors([[5,0]])
        ked.editor.state.setSelections([[0,0,5,0]])
        await sleep(80)
        compare(conn.sent.slice(-1)[0].params.text,'Lorem')
        ked.editor.state.setSelections([])
        await sleep(80)
        compare(conn.sent.slice(-1)[0].params.selection.isEmpty,true)
        claude.untrack()
    })
    await section("mention", async function ()
    {
        claude = await tracking()
        compare(claude.mention(),false)
        conn = fakeConn()
        claude.mcp.attach(conn)
        state = ked.editor.state
        file = ked.testPath('files/text/ipsum.txt')
        state.setSelections([])
        state.setCursors([[3,2]])
        compare(claude.mention(),true)
        compare(conn.sent.slice(-1)[0],{jsonrpc:'2.0',method:'at_mentioned',params:{filePath:file,lineStart:2,lineEnd:2}})
        state.setSelections([[4,1,7,3]])
        state.setCursors([[7,3]])
        claude.mention()
        compare(conn.sent.slice(-1)[0].params,{filePath:file,lineStart:1,lineEnd:3})
        state.setSelections([[0,1,0,3]])
        state.setCursors([[0,3]])
        claude.mention()
        compare(conn.sent.slice(-1)[0].params,{filePath:file,lineStart:1,lineEnd:2})
        claude.untrack()
    })
    await section("open file", async function ()
    {
        claude = await tracking()
        state = ked.editor.state
        file = ked.testPath('files/text/ipsum.txt')
        multi = ked.testPath('files/text/multi.txt')
        result = await toolResult(claude,'openFile',{filePath:multi})
        compare(result,{content:[{type:'text',text:`Opened file: ${multi}`}]})
        compare(ked.currentFile,multi)
        await toolResult(claude,'openFile',{filePath:file,startText:'ipsum',endText:'sit'})
        compare(ked.currentFile,file)
        compare(state.s.selections,[[6,0,21,0]])
        compare(state.mainCursor(),[21,0])
        await toolResult(claude,'openFile',{filePath:file,startText:'nostrud',endText:'commodo'})
        compare(state.s.selections,[[0,2,kseg.str(state.s.lines[2]).indexOf('commodo') + 7,2]])
        await toolResult(claude,'openFile',{filePath:file,startText:'dolor',selectToEndOfLine:true})
        compare(state.s.selections,[[12,0,kseg.segl(kseg.str(state.s.lines[0])).length,0]])
        opened = await toolText(claude,'openFile',{filePath:file,makeFrontmost:false})
        compare(opened,{success:true,filePath:file,languageId:'txt',lineCount:state.s.lines.length})
        claude.untrack()
    })
    await section("dirty and save", async function ()
    {
        file = ked.testFile('ide/save.txt')
        fs.writeFileSync(file,'one\ntwo\n')
        await ked.load('ide/save.txt')
        claude = new ide({dir:util.testDir('ide'),folders:['/work']})
        claude.track(ked.editor.state,ked)
        dirty = await toolText(claude,'checkDocumentDirty',{filePath:file})
        compare(dirty,{success:true,filePath:file,isDirty:false,isUntitled:false})
        ked.editor.state.setText('changed\n')
        dirty = await toolText(claude,'checkDocumentDirty',{filePath:file})
        compare(dirty.isDirty,true)
        saved = await toolText(claude,'saveDocument',{filePath:file})
        compare(saved,{success:true,filePath:file,saved:true,message:'Document saved'})
        compare(fs.readFileSync(file,'utf8'),'changed\n')
        dirty = await toolText(claude,'checkDocumentDirty',{filePath:file})
        compare(dirty.isDirty,false)
        other = ked.testPath('files/text/ipsum.txt')
        missing = await toolText(claude,'checkDocumentDirty',{filePath:other})
        compare(missing,{success:false,message:`Document not open: ${other}`})
        missing = await toolText(claude,'saveDocument',{filePath:other})
        compare(missing,{success:false,message:`Document not open: ${other}`})
        claude.untrack()
    })
    await section("open diff", async function ()
    {
        claude = await tracking()
        file = ked.testPath('files/text/ipsum.txt')
        text = fs.readFileSync(file,'utf8').replace('ipsum','IPSUM')
        args = {old_file_path:file,new_file_path:file,new_file_contents:text,tab_name:'t1'}
        pending = toolResult(claude,'openDiff',args)
        await diffShown('t1')
        ked.decideDiff(true)
        result = await pending
        compare(result,{content:[{type:'text',text:'FILE_SAVED'},{type:'text',text:text}]})
        pending = toolResult(claude,'openDiff',Object.assign({},args,{tab_name:'t2'}))
        await diffShown('t2')
        closed = await toolResult(claude,'close_tab',{tab_name:'t2'})
        compare(closed,{content:[{type:'text',text:'TAB_CLOSED'}]})
        result = await pending
        compare(result,{content:[{type:'text',text:'DIFF_REJECTED'}]})
        all = await toolResult(claude,'closeAllDiffTabs',{})
        compare(all,{content:[{type:'text',text:'CLOSED_0_DIFF_TABS'}]})
        ked.title.titletabs.clear()
        claude.untrack()
    })
    await section("diagnostics", async function ()
    {
        file = ked.testFile('ide/smelly.kode')
        fs.writeFileSync(file,'f = (a b) -> a\nx = [1, 2]\n')
        uri = url.pathToFileURL(file).href
        claude = new ide({dir:util.testDir('ide'),folders:['/work'],diagnostics:true})
        compare(claude.mcp.toolList().map(function (t)
        {
            return t.name
        }).includes('getDiagnostics'),true)
        claude.track(ked.editor.state,ked)
        diags = await toolText(claude,'getDiagnostics',{uri:uri})
        compare(diags,[{uri:uri,diagnostics:[{message:'brackets around parameters',source:'fishy',code:'bracket',severity:'Information',range:{start:{line:0,character:4},end:{line:0,character:5}}},{message:'separator comma',source:'fishy',code:'comma',severity:'Information',range:{start:{line:1,character:6},end:{line:1,character:7}}}]}])
        await ked.load('ide/smelly.kode')
        diags = await toolText(claude,'getDiagnostics',{})
        compare(diags[0].uri,uri)
        compare(diags[0].diagnostics.length,2)
        ked.editor.state.setText('f = a b -> a\n')
        diags = await toolText(claude,'getDiagnostics',{uri:uri})
        compare(diags,[{uri:uri,diagnostics:[]}])
        await ked.load('files/text/ipsum.txt')
        diags = await toolText(claude,'getDiagnostics',{})
        compare(diags,[])
        diags = await toolText(claude,'getDiagnostics',{uri:url.pathToFileURL(ked.testPath('files/text/ipsum.txt')).href})
        compare(diags,[{uri:url.pathToFileURL(ked.testPath('files/text/ipsum.txt')).href,diagnostics:[]}])
        claude.untrack()
    })
    await section("selection tools", async function ()
    {
        claude = await tracking()
        compare(claude.mcp.toolList().map(function (t)
        {
            return t.name
        }),['getCurrentSelection','getLatestSelection','getOpenEditors','getWorkspaceFolders','openFile','checkDocumentDirty','saveDocument','openDiff','close_tab','closeAllDiffTabs'])
        latest = await toolText(claude,'getLatestSelection')
        compare(latest,{success:false,message:'No selection available'})
        ked.editor.state.setSelections([])
        ked.editor.state.setCursors([[3,0]])
        current = await toolText(claude,'getCurrentSelection')
        compare(current.success,true)
        compare(current.filePath,ked.testPath('files/text/ipsum.txt'))
        compare(current.selection.start,{line:0,character:3})
        claude.sendSelection()
        latest = await toolText(claude,'getLatestSelection')
        compare(latest.success,true)
        compare(latest.selection,current.selection)
        editors = await toolText(claude,'getOpenEditors')
        compare(editors.tabs.length,1)
        compare(editors.tabs[0].label,'ipsum.txt')
        compare(editors.tabs[0].isActive,true)
        compare(editors.tabs[0].isDirty,false)
        compare(editors.tabs[0].uri,url.pathToFileURL(ked.testPath('files/text/ipsum.txt')).href)
        folders = await toolText(claude,'getWorkspaceFolders')
        compare(folders,{success:true,folders:[{name:'work',uri:'file:///work',path:'/work'}],rootPath:'/work'})
        claude.untrack()
    })
}
toExport["ide"]._section_ = true
toExport["mcpio"] = async function ()
{
    await section("finds its ked", async function ()
    {
        dir = util.testDir('mcpio-locks')
        writeLock(dir,1111,{workspaceFolders:['/work']})
        writeLock(dir,2222,{workspaceFolders:['/work/deep']})
        writeLock(dir,3333,{workspaceFolders:['/work/deep/x'],pid:2147483646})
        writeLock(dir,4444,{workspaceFolders:['/work/deep/x'],ideName:'vscode'})
        fs.utimesSync(slash.path(dir,'1111.lock'),1000,1000)
        find = function (cwd)
        {
            var bridge

            bridge = new mcpio({dir:dir,cwd:cwd,input:new stream.PassThrough})
            return (bridge.findKed() != null ? bridge.findKed().port : undefined)
        }
        compare(find('/work/deep/x'),2222)
        compare(find('/work/deep'),2222)
        compare(find('/work/other'),1111)
        compare(find('/workers'),2222)
        compare(find('/elsewhere'),2222)
        compare(new mcpio({dir:slash.path(dir,'none'),input:new stream.PassThrough}).findKed(),null)
    })
    await section("lists its tools without ked", async function ()
    {
        b = bridged(util.testDir('mcpio-empty'),'/work')
        b.send(request(1,'initialize',{protocolVersion:'2025-11-25'}))
        reply = await b.next()
        compare(reply.result.serverInfo.name,'ked')
        b.send(request(2,'tools/list'))
        reply = await b.next()
        compare(reply.result.tools.map(function (t)
        {
            return t.name
        }),['revealFile','showDiff','showMessage'])
        result = await bridgeCall(b,3,'revealFile',{filePath:'/work/a.kode'})
        compare(result,{content:[{type:'text',text:'ked is not running'}],isError:true})
        b.close()
    })
    await section("reveals a file in ked", async function ()
    {
        await ked.load('files/text/multi.txt')
        dir = util.testDir('mcpio-ked')
        file = ked.testPath('files/text/ipsum.txt')
        claude = new ide({dir:dir,folders:['/work']})
        await claude.start()
        claude.track(ked.editor.state,ked)
        b = bridged(dir,'/work')
        result = await bridgeCall(b,1,'revealFile',{filePath:file,line:3,endLine:4})
        compare(result,{content:[{type:'text',text:`Revealed ${file}:3`}]})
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
        result = await bridgeCall(b,6,'showMessage',{title:'built'})
        compare(result,{content:[{type:'text',text:'message shown'}]})
        title = ked.title.titlemsg
        compare(title.text,'built')
        compare(title.symbol,'☻')
        compare(title.timer,undefined)
        title.clear()
        result = await bridgeCall(b,7,'showMessage',{title:'long',body:'one\ntwo'})
        compare(title.symbol,'')
        compare(title.body,'one\ntwo')
        post.emit('message.open',title.text,title.body)
        compare(ked.editor.state.s.lines.map(function (l)
        {
            return kseg.str(l)
        }),['long','','one','two'])
        compare(ked.title.titletabs.active.label,'long')
        compare(ked.title.titlefile.file,'long')
        title.clear()
        ked.newTab()
        compare(ked.title.titlefile.file,'untitled')
        compare(ked.title.titletabs.tabs.map(function (t)
        {
            return t.label
        })[0],'long')
        await ked.loadTab(ked.title.titletabs.tabs[0])
        compare(ked.title.titlefile.file,'long')
        compare(ked.title.titletabs.active.label,'long')
        ked.closeTab()
        ked.closeTab()
        result = await bridgeCall(b,5,'showDiff',{rev:'HEAD'})
        compare(result,{content:[{type:'text',text:'not in a git repo: /work'}],isError:true})
        await claude.stop()
        result = await bridgeCall(b,4,'revealFile',{filePath:file})
        compare(result.content[0].text,'ked is not running')
        claude.untrack()
        b.close()
    })
}
toExport["mcpio"]._section_ = true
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
        claude = new ide({dir:util.testDir('ide'),folders:['/work'],kitty:fake.kitty})
        claude.track(ked.editor.state,ked)
        await claude.mcp.handle({jsonrpc:'2.0',method:'ide_connected',params:{pid:300}})
        post.emit('coco.prompt','look at this',{startTurn:true})
        await sleep(20)
        compare(sentTo(fake.calls),[['send-text','--match','id:6','--stdin','--bracketed-paste','enable','look at this'],['send-key','--match','id:6','enter']])
        messages = []
        onMessage = function (msg)
        {
            return messages.push(msg)
        }
        post.on('message',onMessage)
        claude.claudePid = null
        post.emit('coco.prompt','nowhere')
        await sleep(20)
        post.removeListener('message',onMessage)
        compare(messages.map(function (m)
        {
            return m.error
        }),['claude window not found'])
        claude.untrack()
        post.emit('coco.prompt','untracked')
        await sleep(20)
        compare(sentTo(fake.calls).length,2)
    })
    await section("the selection as the prompt", async function ()
    {
        await ked.load('files/text/ipsum.txt')
        state = ked.editor.state
        fake = fakeKitty({'kitty-22':[kittyWin(5,200,'claude')]})
        claude = new ide({dir:util.testDir('ide'),folders:['/work'],kitty:fake.kitty})
        claude.track(state,ked)
        ked.ide = claude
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
        claude.untrack()
        delete ked.ide
    })
}
toExport["kitty"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWNwLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L21jcC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUNrQixVQUFYO09BQWUsVUFBZjtPQUFtQixZQUFuQjtPQUF5QixZQUF6Qjs7T0FDVyxhQUFSO09BQWUsWUFBZjtPQUFxQixXQUFyQjtPQUEwQixXQUExQjtPQUErQixXQUEvQjs7T0FDQSxVQUFBO0lBQVE7O09BQ2QsU0FBQTtPQUFHLFVBQUE7T0FBSSxhQUFBO09BQU8sZUFBQTs7O0FBRWxCOzs7O0lBQ0ksV0FBVztJQUNYLEtBQUs7SUFDTCxLQUFLLGlCQUFROztlQUFTLEtBQUssS0FBSyxLQUFLLEtBQUssTUFBTTs7V0FDaEQ7O0FBRUosUUFDSSxZQUFhLFNBQ2IsYUFBYSxLQUFLLFVBQ2xCLGtCQUFVOztZQUFTLFVBQVUsS0FBSyxPQUFPLEtBQUssS0FBSzs7O0FBRXZELG9CQUFVLElBQUcsUUFBTzs7WUFBVSxRQUFRLE1BQU0sR0FBRyxHQUFHLE9BQU8sT0FBTyxPQUFPOzs7QUFFdkUsb0JBQVUsU0FBUTs7ZUFDVixrQkFBUzs7OztRQUNULFNBQVMsVUFBVSxTQUFRLFFBQVE7UUFDbkMsR0FBRzs7bUJBQWEsUUFBUTs7ZUFDeEIsR0FBRzs7bUJBQWEsUUFBUTs7Ozs7QUFFaEM7Ozs7VUFDTSxJQUFJLEtBQUs7SUFDWCxhQUFhLEtBQUksSUFBSSxLQUFLLFFBQVEsT0FBTyxTQUFTO0lBQ2xELE9BQU8sTUFBTSxJQUFJLE9BQU8sTUFBTTtXQUM5Qjs7O0FBRUosNkJBQWEsUUFBTyxNQUFLOzs7O0lBQ3JCLGNBQVMsT0FBTyxJQUFJLE9BQU8sUUFBUSxFQUFFLGNBQWMsS0FBSyxLQUFLLFVBQVU7V0FDdkUsTUFBTTs7O0FBRVYsMkJBQVcsUUFBTyxNQUFLOzs7O0lBQ25CLGVBQVUsV0FBVyxPQUFPLEtBQUs7V0FDakMsS0FBSyxNQUFNLE9BQU8sUUFBUSxHQUFHOzs7QUFFakMsNEJBQVk7Ozs7SUFDUixRQUFRO1lBQ0YsSUFBSSxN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
