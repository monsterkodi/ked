var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var GUID, wsconn, wsock

import crypto from "crypto"
import http from "http"

import events from "./events.js"

GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11'

wsconn = (function ()
{
    _k_.extend(wsconn, events)
    function wsconn (socket)
    {
        this.socket = socket
    
        this["onSocketClose"] = this["onSocketClose"].bind(this)
        this["onData"] = this["onData"].bind(this)
        wsconn.__super__.constructor.call(this)
        this.buffer = Buffer.alloc(0)
        this.parts = null
        this.socket.on('data',this.onData)
        this.socket.on('close',this.onSocketClose)
        this.socket.on('error',(function ()
        {
            return this.socket.destroy()
        }).bind(this))
    }

    wsconn.prototype["onData"] = function (data)
    {
        var frame, frames, rest

        ;({frames, rest} = wsock.decode(Buffer.concat([this.buffer,data])))
        this.buffer = rest
        var list = _k_.list(frames)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            frame = list[_a_]
            this.onFrame(frame)
            if (this.closed)
            {
                return
            }
        }
    }

    wsconn.prototype["onFrame"] = function (frame)
    {
        switch (frame.opcode)
        {
            case 0:
                if (!this.parts)
                {
                    return
                }
                this.parts.push(frame.payload)
                if (frame.fin)
                {
                    return this.onMessage(Buffer.concat(this.parts))
                }
                break
            case 1:
            case 2:
                this.parts = [frame.payload]
                if (frame.fin)
                {
                    return this.onMessage(frame.payload)
                }
                break
            case 8:
                return this.close()

            case 9:
                return this.socket.write(wsock.encode(10,frame.payload))

        }

    }

    wsconn.prototype["onMessage"] = function (payload)
    {
        this.parts = null
        return this.emit('message',payload.toString('utf8'))
    }

    wsconn.prototype["send"] = function (text)
    {
        if (this.closed)
        {
            return
        }
        return this.socket.write(wsock.encode(1,text))
    }

    wsconn.prototype["close"] = function ()
    {
        if (this.closed)
        {
            return
        }
        this.closed = true
        this.socket.end(wsock.encode(8,''))
        return this.emit('close')
    }

    wsconn.prototype["onSocketClose"] = function ()
    {
        if (this.closed)
        {
            return
        }
        this.closed = true
        return this.emit('close')
    }

    return wsconn
})()


wsock = (function ()
{
    _k_.extend(wsock, events)
    function wsock (opt)
    {
        this["onUpgrade"] = this["onUpgrade"].bind(this)
        wsock.__super__.constructor.call(this)
        this.authorize = (opt != null ? opt.authorize : undefined)
        this.conns = new Set
    }

    wsock["acceptKey"] = function (key)
    {
        return crypto.createHash('sha1').update(key + GUID).digest('base64')
    }

    wsock["encode"] = function (opcode, payload, fin = true)
    {
        var head, len

        if (_k_.isStr(payload))
        {
            payload = Buffer.from(payload)
        }
        len = payload.length
        if (len < 126)
        {
            head = Buffer.from([((fin ? 0x80 : 0)) | opcode,len])
        }
        else if (len < 65536)
        {
            head = Buffer.alloc(4)
            head[1] = 126
            head.writeUInt16BE(len,2)
        }
        else
        {
            head = Buffer.alloc(10)
            head[1] = 127
            head.writeBigUInt64BE(BigInt(len),2)
        }
        head[0] = ((fin ? 0x80 : 0)) | opcode
        return Buffer.concat([head,payload])
    }

    wsock["decode"] = function (buf)
    {
        var b0, b1, frames, hdr, i, len, mask, off, payload

        frames = []
        off = 0
        while (buf.length - off >= 2)
        {
            b0 = buf[off]
            b1 = buf[off + 1]
            len = b1 & 0x7f
            hdr = 2
            if (len === 126)
            {
                if (buf.length - off < 4)
                {
                    break
                }
                len = buf.readUInt16BE(off + 2)
                hdr = 4
            }
            else if (len === 127)
            {
                if (buf.length - off < 10)
                {
                    break
                }
                len = Number(buf.readBigUInt64BE(off + 2))
                hdr = 10
            }
            mask = null
            if (b1 & 0x80)
            {
                if (buf.length - off < hdr + 4)
                {
                    break
                }
                mask = buf.subarray(off + hdr,off + hdr + 4)
                hdr += 4
            }
            if (buf.length - off < hdr + len)
            {
                break
            }
            payload = Buffer.from(buf.subarray(off + hdr,off + hdr + len))
            if (mask)
            {
                for (i = 0; i < len; i++)
                {
                    payload[i] ^= mask[i % 4]
                }
            }
            frames.push({fin:((b0 & 0x80) !== 0),opcode:(b0 & 0x0f),payload:payload})
            off += hdr + len
        }
        return {frames:frames,rest:buf.subarray(off)}
    }

    wsock.prototype["listen"] = async function (port = 0, host = '127.0.0.1')
    {
        this.server = http.createServer(function (req, res)
        {
            res.writeHead(426)
            return res.end()
        })
        this.server.on('upgrade',this.onUpgrade)
        await new Promise((function (resolve, reject)
        {
            this.server.once('error',reject)
            return this.server.listen(port,host,resolve)
        }).bind(this))
        this.server.unref()
        return this.port = this.server.address().port
    }

    wsock.prototype["onUpgrade"] = function (req, socket, head)
    {
        var conn, key, lines, protocol

        key = req.headers['sec-websocket-key']
        if (!key || (req.headers.upgrade != null ? req.headers.upgrade.toLowerCase() : undefined) !== 'websocket')
        {
            socket.end('HTTP/1.1 400 Bad Request\r\n\r\n')
            return
        }
        if (this.authorize && !this.authorize(req))
        {
            socket.end('HTTP/1.1 401 Unauthorized\r\n\r\n')
            return
        }
        lines = ['HTTP/1.1 101 Switching Protocols','Upgrade: websocket','Connection: Upgrade',`Sec-WebSocket-Accept: ${wsock.acceptKey(key)}`]
        if (protocol = req.headers['sec-websocket-protocol'])
        {
            lines.push(`Sec-WebSocket-Protocol: ${protocol.split(',')[0].trim()}`)
        }
        socket.write(lines.join('\r\n') + '\r\n\r\n')
        socket.setNoDelay(true)
        socket.unref()
        conn = this.accept(socket)
        if ((head != null ? head.length : undefined))
        {
            conn.onData(head)
        }
        return this.emit('connection',conn,req)
    }

    wsock.prototype["accept"] = function (socket)
    {
        var conn

        conn = new wsconn(socket)
        this.conns.add(conn)
        conn.on('close',(function ()
        {
            return this.conns.delete(conn)
        }).bind(this))
        return conn
    }

    wsock.prototype["close"] = async function ()
    {
        var conn, server

        var list = _k_.list(Array.from(this.conns))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            conn = list[_a_]
            conn.close()
        }
        if (!this.server)
        {
            return
        }
        server = this.server
        this.server = null
        return await new Promise(function (resolve)
        {
            return server.close(resolve)
        })
    }

    return wsock
})()

export default wsock;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid3NvY2suanMiLCJzb3VyY2VzIjpbIi4uLy4uL2tvZGUva3hrL3dzb2NrLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDSSxhQUFBO09BQU8sV0FBQTs7T0FDTCxhQUFBOztBQUVOLE9BQU87O0FBRU4sVUFBRDs7dUJBQVE7YUFFSixRQUFJOztRQUFEOzs7OztRQUlDLEtBQUMsU0FBUyxPQUFPLE1BQU07UUFDdkIsS0FBQyxRQUFTO1FBQ1YsS0FBQyxPQUFPLEdBQUcsT0FBUSxLQUFDO1FBQ3BCLEtBQUMsT0FBTyxHQUFHLFFBQVEsS0FBQztRQUNwQixLQUFDLE9BQU8sR0FBRzs7bUJBQVcsS0FBQyxPQUFPOzs7O3NCQUVsQyxxQkFBUTs7OztXQUVILFFBQU8sUUFBUSxNQUFNLE9BQU8sT0FBTyxRQUFRLEtBQUMsT0FBTztRQUNwRCxLQUFDLFNBQVM7NEJBQ0c7OztZQUFUO1lBQ0EsS0FBQyxRQUFRO2dCQUNKLEtBQUM7Ozs7Ozs7c0JBRWQsc0JBQVM7O2dCQUVFLE1BQU07O2lCQUNUO3FCQUNhLEtBQUM7Ozs7Z0JBQ1YsS0FBQyxNQUFNLEtBQUssTUFBTTtvQkFDa0IsTUFBTTs7MkJBQTFDLEtBQUMsVUFBVSxPQUFPLE9BQU8sS0FBQzs7O2lCQUM5QjtpQkFBRTtnQkFDRSxLQUFDLFNBQVMsTUFBTTtvQkFDWSxNQUFNOzsyQkFBbEMsS0FBQyxVQUFVLE1BQU07OztpQkFDckI7dUJBQUksS0FBQzs7aUJBQ0w7dUJBQUksS0FBQyxPQUFPLE1BQU0sTUFBTSxPQUFPLEdBQUcsTUFBTTs7Ozs7O3NCQUVoRCx3QkFBVzs7UUFFUCxLQUFDLFFBQVE7ZUFDVCxLQUFDLEtBQUssVUFBVSxRQUFRLFNBQVM7OztzQkFFckMsbUJBQU07O1lBRUcsS0FBQzs7OztlQUNOLEtBQUMsT0FBTyxNQUFNLE1BQU0sT0FBTyxFQUFFOzs7c0JBRWpDOztZQUVTLEtBQUM7Ozs7UUFDTixLQUFDLFNBQVM7UUFDVixLQUFDLE9BQU8sSUFBSSxNQUFNLE9BQU8sRUFBRTtlQUMzQixLQUFDLEtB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
