var toExport = {}
var bad, claude, conn, connect, dir, echo, fakeConn, got, lock, other, received, reply, request, server, url, ws

import mcp from "../mcp/mcp.js"
import ide from "../mcp/ide.js"

import events from "../../kxk/events.js"
import slash from "../../kxk/slash.js"
import util from "../../kxk/util.js"

import fs from "fs"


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

connect = function (url, headers)
{
    return new Promise(function (resolve)
    {
        var ws

        ws = new WebSocket(url,{headers:headers})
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
    await section("connection", async function ()
    {
        claude = new ide({dir:util.testDir('ide'),folders:['/work']})
        await claude.start()
        url = `ws://127.0.0.1:${claude.port}`
        bad = await connect(url,{'x-claude-code-ide-authorization':'wrong'})
        compare(bad,null)
        ws = await connect(url,{'x-claude-code-ide-authorization':claude.token})
        ws.send(JSON.stringify(request(1,'initialize',{protocolVersion:'2025-03-26'})))
        reply = await received(ws)
        compare(reply.result.serverInfo.name,'ked')
        ws.close()
        await claude.stop()
    })
}
toExport["ide"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWNwLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC90ZXN0L21jcC5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7T0FDa0IsVUFBWDtPQUFlLFVBQWY7O09BQ1csYUFBUjtPQUFlLFlBQWY7T0FBcUIsV0FBckI7O09BQ04sU0FBQTs7O0FBRUo7Ozs7SUFDSSxXQUFXO0lBQ1gsS0FBSztJQUNMLEtBQUssaUJBQVE7O2VBQVMsS0FBSyxLQUFLLEtBQUssS0FBSyxNQUFNOztXQUNoRDs7QUFFSixRQUNJLFlBQWEsU0FDYixhQUFhLEtBQUssVUFDbEIsa0JBQVU7O1lBQVMsVUFBVSxLQUFLLE9BQU8sS0FBSyxLQUFLOzs7QUFFdkQsb0JBQVUsSUFBRyxRQUFPOztZQUFVLFFBQVEsTUFBTSxHQUFHLEdBQUcsT0FBTyxPQUFPLE9BQU87OztBQUV2RSxvQkFBVSxLQUFJOztlQUNOLGtCQUFTOzs7O1FBQ1QsU0FBUyxVQUFVLEtBQUksUUFBUTtRQUMvQixHQUFHOzttQkFBYSxRQUFROztlQUN4QixHQUFHOzttQkFBYSxRQUFROzs7OztBQUVoQyxxQkFBVzs7ZUFDSCxrQkFBUzs7ZUFDVCxHQUFHLHNCQUFhOzttQkFBVSxRQUFRLEtBQUssTUFBTSxNQUFNOzs7Ozs7OztRQU1uRCxhQUFhLEtBQUksS0FBSyxNQUFNLFFBQVE7UUFDcEMsY0FBUyxPQUFPLE9BQU8sUUFBUSxFQUFFLGNBQWMsZ0JBQWdCO1FBQ3pELFFBQU4sT0FBUSxRQUFRLE1BQU0sR0FBRyxFQUFFLFFBQVEsZ0JBQWdCLGFBQWEsY0FBYyxPQUFPLFlBQVksT0FBTyxZQUFZLEtBQUssTUFBTSxRQUFRO1FBRXZJLGNBQVMsT0FBTyxPQUFPLFFBQVEsRUFBRTtRQUMzQixRQUFOLE9BQVEsUUFBUSxNQUFNLEdBQUcsRUFBRTs7OztRQUkzQixhQUFhLEtBQUksS0FBSyxNQUFNLE9BQU8sS0FBSztRQUN4QyxjQUFTLE9BQU8sT0FBTyxRQUFRLEVBQUU7UUFDcEIsUUFBYixNQUFNLFFBQVMsUUFBUSxLQUFLLE9BQU8sWUFBWSxTQUFTLGFBQWEsS0FBSztRQUUxRSxjQUFTLE9BQU8sT0FBTyxRQUFRLEVBQUUsY0FBYyxLQUFLLE9BQU8sV0FBVyxLQUFLO1FBQzlELFFBQWIsTUFBTSxRQUFTLFVBQVUsS0FBSyxPQUFPLEtBQUs7UUFFMUMsY0FBUyxPQUFPLE9BQU8sUUFBUSxFQUFFLGNBQWMsS0FBSztRQUNuQyxRQUFqQixNQUFNLE1BQU0sS0FBTzs7OztRQUluQixhQUFhLEtBQUksS0FBSztRQUN0QixjQUFTLE9BQU8sT0FBTyxRQUFRLEVBQUU7UUFDckIsUUFBWixNQUFNLE9BQVEsS0FBSyxPQUFPLFFBQVE7UUFFbEMsT0FBTztRQUNQLE9BQU8sT0FBTztjQUNaLE9BQU8sVUFBVSxLQUFLO1FBQ2QsUUFBVixLQUFLLE9BQVMsUUFBUSxNQUFNLEdBQUcsS0FBSyxPQUFPLEtBQUssT0FBTyxRQUFROzs7O1FBSS9ELGFBQWEsS0FBSSxLQUFLO1FBQ3RCO1FBQ0EsT0FBTyxHQUFHLHlCQUFnQixRQUFPOzttQkFBVyxJQUFJLE1BQU0sT0FBTzs7UUFDN0QsT0FBTztRQUNQLE9BQU8sT0FBTztjQUNaLE9BQU8sVUFBVSxLQUFLLEtBQUssV0FBVSxRQUFRLE1BQU0sT0FBTyxnQkFBZ0IsUUFBUSxJQUFJO1FBQ3BGLFFBQUosTUFBUSxpQkFBaUIsSUFBSTtRQUNuQixRQUFWLEtBQUs7UUFFTCxRQUFRO1FBQ1IsT0FBTyxPQUFPO1FBQ2QsT0FBTyxPQUFPLHFCQUFxQixLQUFLO1FBQzlCLFFBQVYsS0FBSyxPQUFTLFFBQVEsTUFBTSxPQUFPLG9CQUFvQixRQUFRLEtBQUs7UUFDekQsUUFBWCxNQUFNLEtBQU8sS0FBSztRQUVsQixNQUFNLEtBQUs7UUFDWCxPQUFPLE9BQU8scUJBQXFCLEtBQUs7UUFDdkIsUUFBakIsS0FBSyxLQUFLLE9BQVM7UUFDRCxRQUFsQixNQUFNLEtBQUssT0FBUzs7Ozs7Ozs7UUFNcEIsTUFBTSxLQUFLLFFBQVE7UUFDbkIsYUFBYSxLQUFJLElBQUksSUFBSSxTQUFTO2NBQ2hDLE9BQU87UUFDbUIsUUFBNUIsTUFBTSxLQUFLLE9BQU8sYUFBZSxPQUFPO1FBQ3hDLE9BQU8sS0FBSyxNQUFNLEdBQUcsYUFBYSxPQUFPLFNBQVM7UUFDekMsUUFBVCxLQUFLLElBQU0sUUFBUTtRQUNHLFFBQXRCLEtBQUssa0JBQW9CO1FBQ1osUUFBYixLQUFLLFFBQVU7UUFDQSxRQUFmLEtBQUssVUFBWTtRQUNxQixRQUF0QyxpQkFBaUIsS0FBSyxLQUFLLFdBQWE7Y0FFdEMsT0FBTyxZQUFZLFNBQVM7UUFDdUMsUUFBckUsS0FBSyxNQUFNLEdBQUcsYUFBYSxPQUFPLFNBQVMsU0FBUyxrQkFBb0IsU0FBUztjQUMvRSxPQUFPO1FBQ3NCLFFBQS9CLEdBQUcsV0FBVyxPQUFPLFVBQVk7Ozs7UUFJakMsYUFBYSxLQUFJLElBQUksS0FBSyxRQUFRLE9BQU8sU0FBUztjQUNoRCxPQUFPO1FBQ1Qsd0JBQXdCLE9BQU87UUFDL0IsWUFBTyxRQUFRLEtBQUssa0NBQWtDO1FBQ2xELFFBQUosSUFBTTtRQUNOLFdBQU0sUUFBUSxLQUFLLGtDQUFrQyxPQUFPO1FBQzVELEdBQUcsS0FBSyxLQUFLLFVBQVUsUUFBUSxFQUFFLGNBQWMsZ0JBQWdCO1FBQy9ELGNBQVMsU0FBUztRQUNXLFFBQTdCLE1BQU0sT0FBTyxXQUFXLEtBQU87UUFDL0IsR0FBRztjQUNELE9BQU8ifQ==
