var toExport = {}
var address, again, all, args, b, bad, before, bridgeCall, bridged, claude, cleared, closed, conn, connect, current, diags, diffShown, dir, dirty, echo, editors, fakeConn, file, find, folders, got, latest, lines, lock, missing, multi, onClear, opened, other, pending, port, received, reply, request, result, saved, sel, server, state, taken, text, title, token, toolResult, toolText, tracking, uri, writeLock, ws

import mcp from "../mcp/mcp.js"
import ide from "../mcp/ide.js"
import mcpio from "../mcp/mcpio.js"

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
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWNwLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L21jcC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FDa0IsVUFBWDtPQUFlLFVBQWY7T0FBbUIsWUFBbkI7O09BQ1csYUFBUjtPQUFlLFlBQWY7T0FBcUIsV0FBckI7T0FBMEIsV0FBMUI7T0FBK0IsV0FBL0I7O09BQ0EsVUFBQTtJQUFROztPQUNkLFNBQUE7T0FBRyxVQUFBO09BQUksYUFBQTtPQUFPLGVBQUE7OztBQUVsQjs7OztJQUNJLFdBQVc7SUFDWCxLQUFLO0lBQ0wsS0FBSyxpQkFBUTs7ZUFBUyxLQUFLLEtBQUssS0FBSyxLQUFLLE1BQU07O1dBQ2hEOztBQUVKLFFBQ0ksWUFBYSxTQUNiLGFBQWEsS0FBSyxVQUNsQixrQkFBVTs7WUFBUyxVQUFVLEtBQUssT0FBTyxLQUFLLEtBQUs7OztBQUV2RCxvQkFBVSxJQUFHLFFBQU87O1lBQVUsUUFBUSxNQUFNLEdBQUcsR0FBRyxPQUFPLE9BQU8sT0FBTzs7O0FBRXZFLG9CQUFVLFNBQVE7O2VBQ1Ysa0JBQVM7Ozs7UUFDVCxTQUFTLFVBQVUsU0FBUSxRQUFRO1FBQ25DLEdBQUc7O21CQUFhLFFBQVE7O2VBQ3hCLEdBQUc7O21CQUFhLFFBQVE7Ozs7O0FBRWhDOzs7O1VBQ00sSUFBSSxLQUFLO0lBQ1gsYUFBYSxLQUFJLElBQUksS0FBSyxRQUFRLE9BQU8sU0FBUztJQUNsRCxPQUFPLE1BQU0sSUFBSSxPQUFPLE1BQU07V0FDOUI7OztBQUVKLDZCQUFhLFFBQU8sTUFBSzs7OztJQUNyQixjQUFTLE9BQU8sSUFBSSxPQUFPLFFBQVEsRUFBRSxjQUFjLEtBQUssS0FBSyxVQUFVO1dBQ3ZFLE1BQU07OztBQUVWLDJCQUFXLFFBQU8sTUFBSzs7OztJQUNuQixlQUFVLFdBQVcsT0FBTyxLQUFLO1dBQ2pDLEtBQUssTUFBTSxPQUFPLFFBQVEsR0FBRzs7O0FBRWpDLDRCQUFZOzs7O0lBQ1IsUUFBUTtZQUNGLElBQUksTUFBTSxVQUFVLGlCQUFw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
