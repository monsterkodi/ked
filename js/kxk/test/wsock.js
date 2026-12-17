var toExport = {}
var closed, conn, frames, hello, rest, socket

import wsock from "../wsock.js"
import events from "../events.js"

hello = Buffer.from([0x81,0x85,0x37,0xfa,0x21,0x3d,0x7f,0x9f,0x4d,0x51,0x58])

function bytes (buf)
{
    return [...buf]
}

function fakeSocket ()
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

function accepted ()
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

async function echoServer (opt)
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

function connect (url, headers)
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

function received (ws)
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
}
toExport["wsock"]._section_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid3NvY2suanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva3hrL3Rlc3Qvd3NvY2sua29kZSJdLCJtYXBwaW5ncyI6Ijs7O09BQ1MsWUFBQTtPQUFNLGFBQUE7O0FBRWYsUUFBUSxPQUFPLE1BQU0sS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSzs7U0FFdkUsT0FBUTs7ZUFBUTs7O1NBRWhCOzs7O0lBQ0ksYUFBYTtJQUNiLE9BQU87SUFDUCxPQUFPLGtCQUFXOztlQUFRLE9BQU8sUUFBUSxLQUFLLE1BQU07O0lBQ3BELE9BQU8sZ0JBQVc7O2FBQTBDOzttQkFBbEMsT0FBTyxRQUFRLEtBQUssTUFBTTs7O0lBQ3BELE9BQU87O2VBQWEsT0FBTyxLQUFLOztXQUNoQzs7O1NBRUo7Ozs7SUFDSSxTQUFTO0lBQ1QsV0FBYSxRQUFRLE9BQU87SUFDNUIsS0FBSztJQUNMLEtBQUssR0FBRyxvQkFBVzs7ZUFBUyxLQUFLLE1BQU0sS0FBSzs7WUFDM0MsT0FBTzs7O2VBRVosWUFBYTs7OztJQUNULGFBQWEsTUFBTTtJQUNuQixPQUFPLEdBQUcsdUJBQWM7O2VBQVMsS0FBSyxHQUFHLG9CQUFXOzttQkFBUyxLQUFLLEtBQUssS0FBSzs7O1VBQzFFLE9BQU87V0FDVDs7O1NBRUosU0FBVSxLQUFJOztlQUNOLGtCQUFTOzs7O1FBQ1QsU0FBUyxVQUFVLEtBQUksUUFBUTtRQUMvQixHQUFHOzttQkFBYSxRQUFROztlQUN4QixHQUFHOzttQkFBYSxRQUFROzs7OztTQUVoQyxVQUFXOztlQUNILGtCQUFTOztlQUNULEdBQUcsc0JBQWE7O21CQUFVLFFBQVEsTUFBTTs7Ozs7Ozs7UUFNSSxRQUE1QyxNQUFNLFVBQVUsNEJBQThCOzs7O1FBSWxCLFFBQTVCLE1BQU0sTUFBTSxPQUFPLEVBQUUsUUFBVSxLQUFLLEVBQUUsS0FBSztRQUNoQixRQUEzQixNQUFNLE1BQU0sT0FBTyxHQUFHLE1BQVEsS0FBSztRQUNBLFFBQW5DLE1BQU0sTUFBTSxPQUFPLEVBQUUsTUFBTSxTQUFXLEtBQUssRUFBRSxLQUFLLEtBQUs7UUFDRixRQUFyRCxNQUFNLE1BQU0sT0FBTyxFQUFFLElBQUksT0FBTyxNQUFNLFNBQVMsRUFBRSxLQUFPLEtBQUssSUFBSSxFQUFFO1FBQ1gsUUFBeEQsTUFBTSxNQUFNLE9BQU8sRUFBRSxJQUFJLE9BQU8sUUFBUSxTQUFTLEVBQUUsTUFBUSxLQUFLLElBQUksRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsS0FBSzs7OztXQUlwRixRQUFPLFFBQVEsTUFBTSxPQUFPO1FBQ2YsUUFBZCxPQUFPLE9BQVM7UUFDRixRQUFkLE9BQU8sR0FBRyxJQUFNO1FBQ0MsUUFBakIsT0FBTyxHQUFHLE9BQVM7UUFDVSxRQUE3QixPQUFPLEdBQUcsUUFBUSxXQUFhO1FBQ25CLFFBQVosS0FBSyxPQUFTO1dBRWIsUUFBTyxRQUFRLE1BQU0sT0FBTyxNQUFNLFNBQVMsRUFBRTtRQUN2QyxRQUFQO1FBQ1ksUUFBWixLQUFLLE9BQVM7V0FFYixRQUFPLFFBQVEsTUFBTSxPQUFPLE9BQU8sUUFBUSxNQUFNLE1BQU0sT0FBTyxFQUFFO1FBQ3JDLFFBQTVCLE9BQU8sY0FBSzs7bUJBQU0sRUFBRTtZQUFXLEVBQUU7UUFDckIsUUFBWixLQUFLLE9BQVM7V0FFYixVQUFVLE1BQU0sT0FBTyxNQUFNLE9BQU8sRUFBRSxJQUFJLE9BQU87UUFDekIsUUFBekIsT0FBTyxHQUFHLFFBQVEsT0FBUztXQUUxQixVQUFVLE1BQU0sT0FBTyxNQUFNLE9BQU8sRUFBRSxJQUFJLE9BQU87UUFDekIsUUFBekIsT0FBTyxHQUFHLFFBQVEsT0FBUzs7OztVQUkxQixPQUFPLFFBQVE7UUFDaEIsT0FBTyxLQUFLLE9BQU8sTUFBTSxTQUFTLEVBQUU7UUFDekIsUUFBWCxLQUFLO1FBQ0wsT0FBTyxLQUFLLE9BQU8sTUFBTSxTQUFTO1FBQ3ZCLFFBQVgsS0FBSyxPQUFTO1FBRWQsT0FBTyxLQUFLLE9BQU8sTUFBTSxPQUFPLEVBQUUsTUFBTTtRQUM3QixRQUFYLEtBQUssT0FBUztRQUNkLE9BQU8sS0FBSyxPQUFPLE1BQU0sT0FBTyxFQUFFO1FBQ3ZCLFFBQVgsS0FBSyxPQUFTLFFBQVE7UUFFdEIsT0FBTyxLQUFLLE9BQU8sTUFBTSxPQUFPLEVBQUU7UUFDZixRQUFuQixPQUFPLHNCQUFlLEtBQUssRUFBRTtRQUU3QixLQUFLLEtBQUs7UUFDUyxRQUFuQixPQUFPLHNCQUFlLEtBQUssRUFBRSxLQUFLO1FBRWxDLFNBQVM7UUFDVCxLQUFLLEdBQUc7O21CQUFXLFVBQVU7O1FBQzdCLE9BQU8sS0FBSyxPQUFPLE1BQU0sT0FBTyxFQUFFO1FBQ2YsUUFBbkIsT0FBTyxzQkFBZSxLQUFLO1FBQ3BCLFFBQVAsT0FBUztRQUNULEtBQUssS0FBSztRQUNTLFFBQW5CLE9BQU8sc0JBQWUsS0FBSyJ9
