var toExport = {}
var accepted, bad, bytes, closed, conn, connect, echoServer, fakeSocket, frames, hello, received, reply, rest, server, socket, url, ws

import wsock from "../wsock.js"
import events from "../events.js"

hello = Buffer.from([0x81,0x85,0x37,0xfa,0x21,0x3d,0x7f,0x9f,0x4d,0x51,0x58])

bytes = function (buf)
{
    return [...buf]
}

fakeSocket = function ()
{
    var socket

    socket = new events
    socket.written = []
    socket.write = function (buf)
    {
        return socket.written.push(bytes(buf))
    }
    socket.end = function (buf)
    {
        if ((buf != null))
        {
            return socket.written.push(bytes(buf))
        }
    }
    socket.destroy = function ()
    {
        return socket.emit('close')
    }
    return socket
}

accepted = function ()
{
    var conn, socket

    socket = fakeSocket()
    conn = new wsock().accept(socket)
    conn.texts = []
    conn.on('message',function (text)
    {
        return conn.texts.push(text)
    })
    return [socket,conn]
}

echoServer = async function (opt)
{
    var server

    server = new wsock(opt)
    server.on('connection',function (conn)
    {
        return conn.on('message',function (text)
        {
            return conn.send(text.toUpperCase())
        })
    })
    await server.listen()
    return server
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
            return resolve(event.data)
        }
    })
}
toExport["wsock"] = async function ()
{
    await section("accept key", async function ()
    {
        compare(wsock.acceptKey('dGhlIHNhbXBsZSBub25jZQ=='),'s3pPLMBiTxaQ9kYGzzhZRbK+xOo=')
    })
    await section("encode", async function ()
    {
        compare(bytes(wsock.encode(1,'hi')),[0x81,2,0x68,0x69])
        compare(bytes(wsock.encode(10,'')),[0x8a,0])
        compare(bytes(wsock.encode(1,'Hel',false)),[0x01,3,0x48,0x65,0x6c])
        compare(bytes(wsock.encode(1,'x'.repeat(200)).subarray(0,4)),[0x81,126,0,200])
        compare(bytes(wsock.encode(1,'x'.repeat(70000)).subarray(0,10)),[0x81,127,0,0,0,0,0,1,0x11,0x70])
    })
    await section("decode", async function ()
    {
        ;({frames, rest} = wsock.decode(hello))
        compare(frames.length,1)
        compare(frames[0].fin,true)
        compare(frames[0].opcode,1)
        compare(frames[0].payload.toString(),'Hello')
        compare(rest.length,0)
        ;({frames, rest} = wsock.decode(hello.subarray(0,5)))
        compare(frames,[])
        compare(rest.length,5)
        ;({frames, rest} = wsock.decode(Buffer.concat([hello,wsock.encode(9,'p')])))
        compare(frames.map(function (f)
        {
            return f.opcode
        }),[1,9])
        compare(rest.length,0)
        ;({frames} = wsock.decode(wsock.encode(1,'x'.repeat(200))))
        compare(frames[0].payload.length,200)
        ;({frames} = wsock.decode(wsock.encode(1,'x'.repeat(70000))))
        compare(frames[0].payload.length,70000)
    })
    await section("connection", async function ()
    {
        ;[socket,conn] = accepted()
        socket.emit('data',hello.subarray(0,4))
        compare(conn.texts,[])
        socket.emit('data',hello.subarray(4))
        compare(conn.texts,['Hello'])
        socket.emit('data',wsock.encode(1,'Hel',false))
        compare(conn.texts,['Hello'])
        socket.emit('data',wsock.encode(0,'lo'))
        compare(conn.texts,['Hello','Hello'])
        socket.emit('data',wsock.encode(9,'p'))
        compare(socket.written.slice(-1)[0],[0x8a,1,0x70])
        conn.send('ok')
        compare(socket.written.slice(-1)[0],[0x81,2,0x6f,0x6b])
        closed = 0
        conn.on('close',function ()
        {
            return closed += 1
        })
        socket.emit('data',wsock.encode(8,''))
        compare(socket.written.slice(-1)[0],[0x88,0])
        compare(closed,1)
        conn.send('gone')
        compare(socket.written.slice(-1)[0],[0x88,0])
    })
    await section("server", async function ()
    {
        server = await echoServer()
        ws = await connect(`ws://127.0.0.1:${server.port}`)
        ws.send('hi')
        reply = await received(ws)
        compare(reply,'HI')
        ws.close()
        await server.close()
    })
    await section("authorize", async function ()
    {
        server = await echoServer({authorize:function (req)
        {
            return req.headers['x-token'] === 'abc'
        }})
        url = `ws://127.0.0.1:${server.port}`
        bad = await connect(url,{'x-token':'xyz'})
        compare(bad,null)
        ws = await connect(url,{'x-token':'abc'})
        ws.send('ok')
        reply = await received(ws)
        compare(reply,'OK')
        ws.close()
        await server.close()
    })
}
toExport["wsock"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid3NvY2suanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva3hrL3Rlc3Qvd3NvY2sua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQ1MsWUFBQTtPQUFNLGFBQUE7O0FBRWYsUUFBUSxPQUFPLE1BQU0sS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSzs7QUFFdkUsa0JBQVE7O2VBQVE7OztBQUVoQjs7OztJQUNJLGFBQWE7SUFDYixPQUFPO0lBQ1AsT0FBTyxrQkFBVzs7ZUFBUSxPQUFPLFFBQVEsS0FBSyxNQUFNOztJQUNwRCxPQUFPLGdCQUFXOzthQUEwQzs7bUJBQWxDLE9BQU8sUUFBUSxLQUFLLE1BQU07OztJQUNwRCxPQUFPOztlQUFhLE9BQU8sS0FBSzs7V0FDaEM7OztBQUVKOzs7O0lBQ0ksU0FBUztJQUNULFdBQWEsUUFBUSxPQUFPO0lBQzVCLEtBQUs7SUFDTCxLQUFLLEdBQUcsb0JBQVc7O2VBQVMsS0FBSyxNQUFNLEtBQUs7O1lBQzNDLE9BQU87OztBQUVaLDZCQUFhOzs7O0lBQ1QsYUFBYSxNQUFNO0lBQ25CLE9BQU8sR0FBRyx1QkFBYzs7ZUFBUyxLQUFLLEdBQUcsb0JBQVc7O21CQUFTLEtBQUssS0FBSyxLQUFLOzs7VUFDMUUsT0FBTztXQUNUOzs7QUFFSixvQkFBVSxLQUFJOztlQUNOLGtCQUFTOzs7O1FBQ1QsU0FBUyxVQUFVLEtBQUksUUFBUTtRQUMvQixHQUFHOzttQkFBYSxRQUFROztlQUN4QixHQUFHOzttQkFBYSxRQUFROzs7OztBQUVoQyxxQkFBVzs7ZUFDSCxrQkFBUzs7ZUFDVCxHQUFHLHNCQUFhOzttQkFBVSxRQUFRLE1BQU07Ozs7Ozs7O1FBTUksUUFBNUMsTUFBTSxVQUFVLDRCQUE4Qjs7OztRQUlsQixRQUE1QixNQUFNLE1BQU0sT0FBTyxFQUFFLFFBQVUsS0FBSyxFQUFFLEtBQUs7UUFDaEIsUUFBM0IsTUFBTSxNQUFNLE9BQU8sR0FBRyxNQUFRLEtBQUs7UUFDQSxRQUFuQyxNQUFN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
