var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var kedbridge

import kxk from "../../kxk.js"
let slash = kxk.slash
let nfs = kxk.nfs

import kedmcp from "./kedmcp.js"

import net from "net"
import readline from "readline"


kedbridge = (function ()
{
    kedbridge["DIR"] = '/tmp/coco'
    kedbridge["textResult"] = function (text)
    {
        return {content:[{type:'text',text:text}]}
    }

    kedbridge["errorResult"] = function (text)
    {
        return {content:[{type:'text',text:text}],isError:true}
    }

    kedbridge["toolList"] = function (table)
    {
        return Object.keys(table).map(function (name)
        {
            return Object.assign({name:name},table[name])
        })
    }

    kedbridge["alive"] = function (pid)
    {
        try
        {
            process.kill(pid,0)
            return true
        }
        catch (err)
        {
            return err.code === 'EPERM'
        }
    }

    function kedbridge (opt)
    {
        var lines, _35_28_, _36_28_, _37_28_, _38_32_, _39_30_, _40_31_, _41_32_, _42_32_, _43_31_

        this["close"] = this["close"].bind(this)
        this["findKed"] = this["findKed"].bind(this)
        this["locks"] = this["locks"].bind(this)
        this["reconnect"] = this["reconnect"].bind(this)
        this["retry"] = this["retry"].bind(this)
        this["onClose"] = this["onClose"].bind(this)
        this["open"] = this["open"].bind(this)
        this["connect"] = this["connect"].bind(this)
        this["failPending"] = this["failPending"].bind(this)
        this["onReply"] = this["onReply"].bind(this)
        this["call"] = this["call"].bind(this)
        this["setTools"] = this["setTools"].bind(this)
        this["toolList"] = this["toolList"].bind(this)
        this["onRequest"] = this["onRequest"].bind(this)
        this["write"] = this["write"].bind(this)
        this.dir = ((_35_28_=(opt != null ? opt.dir : undefined)) != null ? _35_28_ : kedbridge.DIR)
        this.cwd = ((_36_28_=(opt != null ? opt.cwd : undefined)) != null ? _36_28_ : process.cwd())
        this.pid = ((_37_28_=(opt != null ? opt.pid : undefined)) != null ? _37_28_ : process.ppid)
        this.session = ((_38_32_=(opt != null ? opt.session : undefined)) != null ? _38_32_ : process.env.CLAUDE_CODE_SESSION_ID)
        this.input = ((_39_30_=(opt != null ? opt.input : undefined)) != null ? _39_30_ : process.stdin)
        this.output = ((_40_31_=(opt != null ? opt.output : undefined)) != null ? _40_31_ : process.stdout)
        this.retryMs = ((_41_32_=(opt != null ? opt.retryMs : undefined)) != null ? _41_32_ : 300)
        this.retries = ((_42_32_=(opt != null ? opt.retries : undefined)) != null ? _42_32_ : 30)
        this.slowMs = ((_43_31_=(opt != null ? opt.slowMs : undefined)) != null ? _43_31_ : 3000)
        this.socket = null
        this.pending = new Map
        this.nextId = 1
        this.served = null
        this.listed = false
        this.closed = false
        lines = readline.createInterface({input:this.input})
        lines.on('line',(function (line)
        {
            if (line.trim())
            {
                return this.onRequest(line)
            }
        }).bind(this))
        lines.on('close',(function ()
        {
            return this.close()
        }).bind(this))
    }

    kedbridge.prototype["write"] = function (msg)
    {
        return this.output.write(JSON.stringify(msg) + '\n')
    }

    kedbridge.prototype["onRequest"] = async function (line)
    {
        var msg, params, result, _65_28_

        try
        {
            msg = JSON.parse(line)
        }
        catch (err)
        {
            this.write({jsonrpc:'2.0',id:null,error:{code:-32700,message:'parse error'}})
            return
        }
        if (!(msg.id != null))
        {
            return
        }
        params = ((_65_28_=msg.params) != null ? _65_28_ : {})
        if (msg.method === 'tools/call')
        {
            result = await this.call(params.name,params.arguments)
        }
        else if (msg.method === 'tools/list')
        {
            await this.connect()
            this.listed = true
            result = {tools:this.toolList()}
        }
        else
        {
            result = this.answer(msg.method,params)
        }
        if ((result != null))
        {
            return this.write({jsonrpc:'2.0',id:msg.id,result:result})
        }
        else
        {
            return this.write({jsonrpc:'2.0',id:msg.id,error:{code:-32601,message:`method not found: ${msg.method}`}})
        }
    }

    kedbridge.prototype["answer"] = function (method, params)
    {
        var _82_69_

        switch (method)
        {
            case 'initialize':
                return {protocolVersion:(((_82_69_=params.protocolVersion) != null ? _82_69_ : '2025-03-26')),capabilities:{tools:{listChanged:true}},serverInfo:{name:'ked',version:'1.0'}}

            case 'ping':
                return {}

        }

        return null
    }

    kedbridge.prototype["toolList"] = function ()
    {
        var _86_25_

        return ((_86_25_=this.served) != null ? _86_25_ : kedbridge.toolList(kedmcp.schemas()))
    }

    kedbridge.prototype["setTools"] = function (list)
    {
        var changed

        changed = JSON.stringify(list) !== JSON.stringify(this.toolList())
        this.served = list
        if (changed && this.listed)
        {
            return this.write({jsonrpc:'2.0',method:'notifications/tools/list_changed'})
        }
    }

    kedbridge.prototype["call"] = async function (name, args)
    {
        var attempt, reply, schema, socket, _97_68_, _97_80_

        schema = this.toolList().find(function (tool)
        {
            return tool.name === name
        })
        if (((schema != null ? (_97_68_=schema.inputSchema) != null ? (_97_80_=_97_68_.properties) != null ? _97_80_.repo : undefined : undefined : undefined) != null) && !(args != null ? args.repo : undefined))
        {
            args = Object.assign({repo:this.cwd},args)
        }
        for (attempt = 0; attempt < 2; attempt++)
        {
            socket = await this.connect()
            if (!socket)
            {
                return kedbridge.errorResult('ked is not running')
            }
            reply = await this.request(socket,{name:name,args:((args != null ? args : {}))})
            if (reply)
            {
                return reply.result
            }
        }
        return kedbridge.errorResult('ked closed the connection')
    }

    kedbridge.prototype["request"] = function (socket, msg)
    {
        var id

        id = this.nextId++
        return new Promise((function (resolve)
        {
            this.pending.set(id,resolve)
            return socket.write(JSON.stringify(Object.assign({id:id},msg)) + '\n')
        }).bind(this))
    }

    kedbridge.prototype["onReply"] = function (line)
    {
        var msg, resolve

        try
        {
            msg = JSON.parse(line)
        }
        catch (err)
        {
            return
        }
        if (resolve = this.pending.get(msg.id))
        {
            this.pending.delete(msg.id)
            return resolve(msg)
        }
    }

    kedbridge.prototype["failPending"] = function ()
    {
        var resolve

        var list = _k_.list(Array.from(this.pending.values()))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            resolve = list[_a_]
            resolve(null)
        }
        return this.pending.clear()
    }

    kedbridge.prototype["connect"] = async function ()
    {
        var socket, _131_20_

        if ((this.socket != null ? this.socket.writable : undefined))
        {
            return this.socket
        }
        this.connecting = ((_131_20_=this.connecting) != null ? _131_20_ : this.open())
        socket = await this.connecting
        this.connecting = null
        return socket
    }

    kedbridge.prototype["open"] = async function ()
    {
        var lock, reply, socket

        lock = await this.findKed()
        if (!lock)
        {
            return null
        }
        socket = await new Promise((function (resolve)
        {
            var conn, replies

            conn = net.createConnection(lock.socket)
            conn.on('connect',function ()
            {
                return resolve(conn)
            })
            conn.on('error',function ()
            {
                return resolve(null)
            })
            conn.on('close',(function ()
            {
                return this.onClose(conn)
            }).bind(this))
            replies = readline.createInterface({input:conn})
            replies.on('error',function ()
            {})
            return replies.on('line',this.onReply)
        }).bind(this))
        if (!socket)
        {
            return null
        }
        this.socket = socket
        socket.write(JSON.stringify({pid:this.pid,cwd:this.cwd,session:this.session}) + '\n')
        reply = await this.request(socket,{list:true})
        if ((reply != null ? reply.tools : undefined))
        {
            this.setTools(reply.tools)
        }
        return socket
    }

    kedbridge.prototype["onClose"] = function (socket)
    {
        if (this.socket !== socket)
        {
            return
        }
        this.socket = null
        this.failPending()
        return this.retry(this.retries)
    }

    kedbridge.prototype["retry"] = function (left)
    {
        clearTimeout(this.retryTimer)
        if (this.closed)
        {
            return
        }
        return this.retryTimer = setTimeout(((function ()
        {
            return this.reconnect(left)
        }).bind(this)),((left > 0 ? this.retryMs : this.slowMs)))
    }

    kedbridge.prototype["reconnect"] = async function (left)
    {
        var socket

        if (this.closed || (this.socket != null ? this.socket.writable : undefined))
        {
            return
        }
        socket = await this.connect()
        if (!socket)
        {
            return this.retry(_k_.max(0,left - 1))
        }
    }

    kedbridge.prototype["locks"] = async function ()
    {
        var found, info, isDir, item, items, lock, text

        isDir = await nfs.dirExists(this.dir)
        if (!isDir)
        {
            return []
        }
        found = []
        items = await nfs.listdir(this.dir,{recursive:false})
        var list = _k_.list(items)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            item = list[_a_]
            if (!item.file.endsWith('.json'))
            {
                continue
            }
            text = await nfs.read(item.path)
            try
            {
                lock = JSON.parse(text)
            }
            catch (err)
            {
                continue
            }
            if (!lock.pid || !kedbridge.alive(lock.pid))
            {
                continue
            }
            info = await nfs.info(item.path)
            if (!((info != null ? info.mtimeMs : undefined) != null))
            {
                continue
            }
            lock.socket = slash.path(this.dir,`${lock.pid}.sock`)
            lock.mtime = info.mtimeMs
            found.push(lock)
        }
        return found
    }

    kedbridge.prototype["findKed"] = async function ()
    {
        var best, bestDepth, depth, folder, lock, locks, _202_40_

        best = null
        bestDepth = -1
        locks = await this.locks()
        var list = _k_.list(locks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            lock = list[_a_]
            depth = 0
            var list1 = _k_.list((((_202_40_=lock.folders) != null ? _202_40_ : [])))
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                folder = list1[_b_]
                if (this.cwd === folder || this.cwd.startsWith(folder + '/'))
                {
                    depth = Math.max(depth,folder.length)
                }
            }
            if (depth > bestDepth || (depth === bestDepth && lock.mtime > best.mtime))
            {
                best = lock
                bestDepth = depth
            }
        }
        return best
    }

    kedbridge.prototype["close"] = function ()
    {
        this.closed = true
        clearTimeout(this.retryTimer)
        ;(this.socket != null ? this.socket.destroy() : undefined)
        return this.socket = null
    }

    return kedbridge
})()

if (((globalThis.process != null ? globalThis.process.argv : undefined) != null) && import.meta.filename === process.argv[1])
{
    new kedbridge()
}
export default kedbridge;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia2VkYnJpZGdlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC9jb2NvL2tlZGJyaWRnZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BWVUsVUFBQTtJQUFNO0lBQU07O09BQ04sYUFBQTs7T0FDWixVQUFBO09BQUksZUFBQTs7O0FBRVAsYUFBRDs7SUFFSSxXQUFDLFFBQUs7SUFFTixXQUFDLHlCQUFhOztnQkFBUSxVQUFVLEtBQUssT0FBTyxLQUFLOzs7SUFDakQsV0FBQywwQkFBYTs7Z0JBQVEsVUFBVSxLQUFLLE9BQU8sS0FBSyxPQUFPLFFBQVE7OztJQUVoRSxXQUFDLHVCQUFVOztlQUFTLE9BQU8sS0FBSyxPQUFPLGNBQUs7O21CQUFTLE9BQU8sUUFBUSxLQUFLLE1BQU0sTUFBTTs7OztJQUVyRixXQUFDLG9CQUFPOzs7O1lBRUEsUUFBUSxLQUFLLElBQUk7bUJBQ2pCOztlQUNFOzttQkFDRixJQUFJLFNBQVE7Ozs7YUFFcEIsV0FBRzs7Ozs7Ozs7Ozs7Ozs7Ozs7OztRQUVDLEtBQUMsaUJBQVUsY0FBQSxJQUFLLHNDQUFNLFVBQVU7UUFDaEMsS0FBQyxpQkFBVSxjQUFBLElBQUssc0NBQU0sUUFBUTtRQUM5QixLQUFDLGlCQUFVLGNBQUEsSUFBSyxzQ0FBTSxRQUFRO1FBQzlCLEtBQUMscUJBQVUsY0FBQSxJQUFLLDBDQUFVLFFBQVEsSUFBSTtRQUN0QyxLQUFDLG1CQUFVLGNBQUEsSUFBSyx3Q0FBUSxRQUFRO1FBQ2hDLEtBQUMsb0JBQVUsY0FBQSxJQUFLLHlDQUFTLFFBQVE7UUFDakMsS0FBQyxxQkFBVSxjQUFBLElBQUssMENBQVU7UUFDMUIsS0FBQyxxQkFBVSxjQUFBLElBQUssMENBQVU7UUFDMUIsS0FBQyxvQkFBVSxjQUFBLElBQUsseUNBQVM7UUFDekIsS0FBQyxTQUFVO1FBQ1gsS0FBQyxjQUFjO1FBQ2YsS0FBQyxTQUFVO1FBQ1gsS0FBQyxTQUFVO1FBQ1gsS0FBQyxTQUFVO1FBQ1gsS0FBQyxTQUFVO1FBRVgsUUFBUSxTQUFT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
