var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var bridge

import kxk from "../../kxk.js"
let slash = kxk.slash
let nfs = kxk.nfs

import kedTools from "./kedTools.js"

import net from "net"
import readline from "readline"


bridge = (function ()
{
    bridge["DIR"] = '/tmp/coco'
    bridge["textResult"] = function (text)
    {
        return {content:[{type:'text',text:text}]}
    }

    bridge["errorResult"] = function (text)
    {
        return {content:[{type:'text',text:text}],isError:true}
    }

    bridge["toolList"] = function (table)
    {
        return Object.keys(table).map(function (name)
        {
            return Object.assign({name:name},table[name])
        })
    }

    bridge["alive"] = function (pid)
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

    function bridge (opt)
    {
        var lines, _35_28_, _36_28_, _37_28_, _38_30_, _39_31_, _40_32_, _41_32_, _42_31_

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
        this.dir = ((_35_28_=(opt != null ? opt.dir : undefined)) != null ? _35_28_ : bridge.DIR)
        this.cwd = ((_36_28_=(opt != null ? opt.cwd : undefined)) != null ? _36_28_ : process.cwd())
        this.pid = ((_37_28_=(opt != null ? opt.pid : undefined)) != null ? _37_28_ : process.ppid)
        this.input = ((_38_30_=(opt != null ? opt.input : undefined)) != null ? _38_30_ : process.stdin)
        this.output = ((_39_31_=(opt != null ? opt.output : undefined)) != null ? _39_31_ : process.stdout)
        this.retryMs = ((_40_32_=(opt != null ? opt.retryMs : undefined)) != null ? _40_32_ : 300)
        this.retries = ((_41_32_=(opt != null ? opt.retries : undefined)) != null ? _41_32_ : 30)
        this.slowMs = ((_42_31_=(opt != null ? opt.slowMs : undefined)) != null ? _42_31_ : 3000)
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

    bridge.prototype["write"] = function (msg)
    {
        return this.output.write(JSON.stringify(msg) + '\n')
    }

    bridge.prototype["onRequest"] = async function (line)
    {
        var msg, params, result, _64_28_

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
        params = ((_64_28_=msg.params) != null ? _64_28_ : {})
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

    bridge.prototype["answer"] = function (method, params)
    {
        var _81_69_

        switch (method)
        {
            case 'initialize':
                return {protocolVersion:(((_81_69_=params.protocolVersion) != null ? _81_69_ : '2025-03-26')),capabilities:{tools:{listChanged:true}},serverInfo:{name:'ked',version:'1.0'}}

            case 'ping':
                return {}

        }

        return null
    }

    bridge.prototype["toolList"] = function ()
    {
        var _85_25_

        return ((_85_25_=this.served) != null ? _85_25_ : bridge.toolList(kedTools.schemas()))
    }

    bridge.prototype["setTools"] = function (list)
    {
        var changed

        changed = JSON.stringify(list) !== JSON.stringify(this.toolList())
        this.served = list
        if (changed && this.listed)
        {
            return this.write({jsonrpc:'2.0',method:'notifications/tools/list_changed'})
        }
    }

    bridge.prototype["call"] = async function (name, args)
    {
        var attempt, reply, schema, socket, _96_68_, _96_80_

        schema = this.toolList().find(function (tool)
        {
            return tool.name === name
        })
        if (((schema != null ? (_96_68_=schema.inputSchema) != null ? (_96_80_=_96_68_.properties) != null ? _96_80_.repo : undefined : undefined : undefined) != null) && !(args != null ? args.repo : undefined))
        {
            args = Object.assign({repo:this.cwd},args)
        }
        for (attempt = 0; attempt < 2; attempt++)
        {
            socket = await this.connect()
            if (!socket)
            {
                return bridge.errorResult('ked is not running')
            }
            reply = await this.request(socket,{name:name,args:((args != null ? args : {}))})
            if (reply)
            {
                return reply.result
            }
        }
        return bridge.errorResult('ked closed the connection')
    }

    bridge.prototype["request"] = function (socket, msg)
    {
        var id

        id = this.nextId++
        return new Promise((function (resolve)
        {
            this.pending.set(id,resolve)
            return socket.write(JSON.stringify(Object.assign({id:id},msg)) + '\n')
        }).bind(this))
    }

    bridge.prototype["onReply"] = function (line)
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

    bridge.prototype["failPending"] = function ()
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

    bridge.prototype["connect"] = async function ()
    {
        var socket, _130_20_

        if ((this.socket != null ? this.socket.writable : undefined))
        {
            return this.socket
        }
        this.connecting = ((_130_20_=this.connecting) != null ? _130_20_ : this.open())
        socket = await this.connecting
        this.connecting = null
        return socket
    }

    bridge.prototype["open"] = async function ()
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
        socket.write(JSON.stringify({pid:this.pid,cwd:this.cwd}) + '\n')
        reply = await this.request(socket,{list:true})
        if ((reply != null ? reply.tools : undefined))
        {
            this.setTools(reply.tools)
        }
        return socket
    }

    bridge.prototype["onClose"] = function (socket)
    {
        if (this.socket !== socket)
        {
            return
        }
        this.socket = null
        this.failPending()
        return this.retry(this.retries)
    }

    bridge.prototype["retry"] = function (left)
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

    bridge.prototype["reconnect"] = async function (left)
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

    bridge.prototype["locks"] = async function ()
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
            if (!lock.pid || !bridge.alive(lock.pid))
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

    bridge.prototype["findKed"] = async function ()
    {
        var best, bestDepth, depth, folder, lock, locks, _201_40_

        best = null
        bestDepth = -1
        locks = await this.locks()
        var list = _k_.list(locks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            lock = list[_a_]
            depth = 0
            var list1 = _k_.list((((_201_40_=lock.folders) != null ? _201_40_ : [])))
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

    bridge.prototype["close"] = function ()
    {
        this.closed = true
        clearTimeout(this.retryTimer)
        ;(this.socket != null ? this.socket.destroy() : undefined)
        return this.socket = null
    }

    return bridge
})()

if (((globalThis.process != null ? globalThis.process.argv : undefined) != null) && import.meta.filename === process.argv[1])
{
    new bridge()
}
export default bridge;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYnJpZGdlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC9jb2NvL2JyaWRnZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BWVUsVUFBQTtJQUFNO0lBQU07O09BQ04sZUFBQTs7T0FDWixVQUFBO09BQUksZUFBQTs7O0FBRVAsVUFBRDs7SUFFSSxRQUFDLFFBQUs7SUFFTixRQUFDLHlCQUFhOztnQkFBUSxVQUFVLEtBQUssT0FBTyxLQUFLOzs7SUFDakQsUUFBQywwQkFBYTs7Z0JBQVEsVUFBVSxLQUFLLE9BQU8sS0FBSyxPQUFPLFFBQVE7OztJQUVoRSxRQUFDLHVCQUFVOztlQUFTLE9BQU8sS0FBSyxPQUFPLGNBQUs7O21CQUFTLE9BQU8sUUFBUSxLQUFLLE1BQU0sTUFBTTs7OztJQUVyRixRQUFDLG9CQUFPOzs7O1lBRUEsUUFBUSxLQUFLLElBQUk7bUJBQ2pCOztlQUNFOzttQkFDRixJQUFJLFNBQVE7Ozs7YUFFcEIsUUFBRzs7Ozs7Ozs7Ozs7Ozs7Ozs7OztRQUVDLEtBQUMsaUJBQVUsY0FBQSxJQUFLLHNDQUFNLE9BQU87UUFDN0IsS0FBQyxpQkFBVSxjQUFBLElBQUssc0NBQU0sUUFBUTtRQUM5QixLQUFDLGlCQUFVLGNBQUEsSUFBSyxzQ0FBTSxRQUFRO1FBQzlCLEtBQUMsbUJBQVUsY0FBQSxJQUFLLHdDQUFRLFFBQVE7UUFDaEMsS0FBQyxvQkFBVSxjQUFBLElBQUsseUNBQVMsUUFBUTtRQUNqQyxLQUFDLHFCQUFVLGNBQUEsSUFBSywwQ0FBVTtRQUMxQixLQUFDLHFCQUFVLGNBQUEsSUFBSywwQ0FBVTtRQUMxQixLQUFDLG9CQUFVLGNBQUEsSUFBSyx5Q0FBUztRQUN6QixLQUFDLFNBQVU7UUFDWCxLQUFDLGNBQWM7UUFDZixLQUFDLFNBQVU7UUFDWCxLQUFDLFNBQVU7UUFDWCxLQUFDLFNBQVU7UUFDWCxLQUFDLFNBQVU7UUFFWCxRQUFRLFNBQVMsaUJBQWdCLE1BQU0sS0FBQztRQUN4QyxNQUFNLEdBQUcsa0JBQVM7O2dCQUE0QixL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
