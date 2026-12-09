var toExport = {}
var address, again, bad, before, claude, cleared, conn, connect, current, dir, dirty, echo, editors, fakeConn, file, folders, got, latest, lines, lock, missing, multi, onClear, opened, other, port, received, reply, request, result, saved, sel, server, state, taken, token, toolResult, toolText, tracking, ws

import mcp from "../mcp/mcp.js"
import ide from "../mcp/ide.js"

import events from "../../kxk/events.js"
import slash from "../../kxk/slash.js"
import util from "../../kxk/util.js"
import post from "../../kxk/post.js"
import kseg from "../../kxk/kseg.js"

import kxk from "../../kxk.js"
let sleep = kxk.sleep

import fs from "fs"
import url from "url"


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
    await section("selection tools", async function ()
    {
        claude = await tracking()
        compare(claude.mcp.toolList().map(function (t)
        {
            return t.name
        }),['getCurrentSelection','getLatestSelection','getOpenEditors','getWorkspaceFolders','openFile','checkDocumentDirty','saveDocument'])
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
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWNwLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L21jcC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FDa0IsVUFBWDtPQUFlLFVBQWY7O09BQ1csYUFBUjtPQUFlLFlBQWY7T0FBcUIsV0FBckI7T0FBMEIsV0FBMUI7T0FBK0IsV0FBL0I7O09BQ0EsVUFBQTtJQUFROztPQUNkLFNBQUE7T0FBRyxVQUFBOzs7QUFFUDs7OztJQUNJLFdBQVc7SUFDWCxLQUFLO0lBQ0wsS0FBSyxpQkFBUTs7ZUFBUyxLQUFLLEtBQUssS0FBSyxLQUFLLE1BQU07O1dBQ2hEOztBQUVKLFFBQ0ksWUFBYSxTQUNiLGFBQWEsS0FBSyxVQUNsQixrQkFBVTs7WUFBUyxVQUFVLEtBQUssT0FBTyxLQUFLLEtBQUs7OztBQUV2RCxvQkFBVSxJQUFHLFFBQU87O1lBQVUsUUFBUSxNQUFNLEdBQUcsR0FBRyxPQUFPLE9BQU8sT0FBTzs7O0FBRXZFLG9CQUFVLFNBQVE7O2VBQ1Ysa0JBQVM7Ozs7UUFDVCxTQUFTLFVBQVUsU0FBUSxRQUFRO1FBQ25DLEdBQUc7O21CQUFhLFFBQVE7O2VBQ3hCLEdBQUc7O21CQUFhLFFBQVE7Ozs7O0FBRWhDOzs7O1VBQ00sSUFBSSxLQUFLO0lBQ1gsYUFBYSxLQUFJLElBQUksS0FBSyxRQUFRLE9BQU8sU0FBUztJQUNsRCxPQUFPLE1BQU0sSUFBSSxPQUFPLE1BQU07V0FDOUI7OztBQUVKLDZCQUFhLFFBQU8sTUFBSzs7OztJQUNyQixjQUFTLE9BQU8sSUFBSSxPQUFPLFFBQVEsRUFBRSxjQUFjLEtBQUssS0FBSyxVQUFVO1dBQ3ZFLE1BQU07OztBQUVWLDJCQUFXLFFBQU8sTUFBSzs7OztJQUNuQixlQUFVLFdBQVcsT0FBTyxLQUFLO1dBQ2pDLEtBQUssTUFBTSxPQUFPLFFBQVEsR0FBRzs7O0FBRWpDLHFCQUFXOztlQUNILGtCQUFTOztlQUNULEdBQUcsc0JBQWE7O21CQUFVLFFBQVEsS0FBSyxNQUFNLE1BQU07Ozs7Ozs7O1FBTW5ELGFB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
