var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var alive, bridge, coco, DIR, errorResult, kitty, textResult, toolList, TOOLS, toolSchemas, TYPES

import events from "../../kxk/events.js"
import slash from "../../kxk/slash.js"
import post from "../../kxk/post.js"

import kxk from "../../kxk.js"
let noon = kxk.noon

import cocoTools from "./cocoTools.js"

import child_process from "child_process"
import fs from "fs"
import net from "net"
import os from "os"
import readline from "readline"

DIR = '/tmp/coco'

textResult = function (text)
{
    return {content:[{type:'text',text:text}]}
}

errorResult = function (text)
{
    return {content:[{type:'text',text:text}],isError:true}
}

alive = function (pid)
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

toolList = function (table)
{
    return Object.keys(table).map(function (name)
    {
        return Object.assign({name:name},table[name])
    })
}
TYPES = {string:{type:'string'},int:{type:'integer'},bool:{type:'boolean'},strings:{type:'array',items:{type:'string'}}}

toolSchemas = function (text)
{
    var at, desc, entries, key, lines, name, properties, required, schema, schemas, type, value

    schemas = {}
    for (name in noon.parse(text))
    {
        entries = noon.parse(text)[name]
        lines = []
        properties = {}
        required = []
        for (key in entries)
        {
            value = entries[key]
            if (!(value != null))
            {
                lines.push(key)
                continue
            }
            at = value.indexOf(': ')
            type = value.slice(0,at)
            desc = value.slice(at + 2)
            if (desc.endsWith('(required)'))
            {
                required.push(key)
                desc = desc.slice(0,desc.length - '(required)'.length).trim()
            }
            properties[key] = Object.assign({},TYPES[type],{description:desc})
        }
        schema = {type:'object',properties:properties}
        if (!_k_.empty(required))
        {
            schema.required = required
        }
        schemas[name] = {description:lines.join(' '),inputSchema:schema}
    }
    return schemas
}
TOOLS = toolSchemas(cocoTools.tools)

coco = (function ()
{
    coco["NOT_RUNNING"] = 'coco is not running'
    function coco (opt)
    {
        var _70_32_, _71_36_, _73_34_, _74_34_

        this["mention"] = this["mention"].bind(this)
        this["onPrompt"] = this["onPrompt"].bind(this)
        this["call"] = this["call"].bind(this)
        this["useClaude"] = this["useClaude"].bind(this)
        this["onLine"] = this["onLine"].bind(this)
        this["onConnection"] = this["onConnection"].bind(this)
        this.dir = ((_70_32_=(opt != null ? opt.dir : undefined)) != null ? _70_32_ : DIR)
        this.folders = ((_71_36_=(opt != null ? opt.folders : undefined)) != null ? _71_36_ : [process.cwd()])
        this.log = (opt != null ? opt.log : undefined)
        this.kitty = ((_73_34_=(opt != null ? opt.kitty : undefined)) != null ? _73_34_ : new kitty)
        this.tools = ((_74_34_=(opt != null ? opt.tools : undefined)) != null ? _74_34_ : TOOLS)
        this.clients = new Set
    }

    coco.prototype["start"] = async function ()
    {
        await fs.promises.mkdir(this.dir,{recursive:true,mode:0o700})
        this.socketFile = slash.path(this.dir,`${process.pid}.sock`)
        this.lockFile = slash.path(this.dir,`${process.pid}.json`)
        fs.rmSync(this.socketFile,{force:true})
        this.server = net.createServer(this.onConnection)
        await new Promise((function (resolve, reject)
        {
            this.server.once('error',reject)
            return this.server.listen(this.socketFile,resolve)
        }).bind(this))
        await this.writeLock()
        if (this.log)
        {
            console.log('coco listening',this.socketFile)
        }
    }

    coco.prototype["writeLock"] = async function ()
    {
        return await fs.promises.writeFile(this.lockFile,JSON.stringify({pid:process.pid,folders:this.folders}),{mode:0o600})
    }

    coco.prototype["setFolders"] = async function (folders)
    {
        if (_k_.eql(folders, this.folders))
        {
            return
        }
        this.folders = folders
        if (this.lockFile)
        {
            return await this.writeLock()
        }
    }

    coco.prototype["stop"] = async function ()
    {
        var server, socket

        this.untrack()
        var list = _k_.list(Array.from(this.clients))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            socket = list[_a_]
            socket.destroy()
        }
        this.clients.clear()
        if (this.lockFile)
        {
            fs.rmSync(this.lockFile,{force:true})
        }
        if (!this.server)
        {
            return
        }
        server = this.server
        this.server = null
        await new Promise(function (resolve)
        {
            return server.close(resolve)
        })
        return fs.rmSync(this.socketFile,{force:true})
    }

    coco.prototype["onConnection"] = function (socket)
    {
        var lines

        this.clients.add(socket)
        socket.on('error',function ()
        {})
        socket.on('close',(function ()
        {
            return this.clients.delete(socket)
        }).bind(this))
        lines = readline.createInterface({input:socket})
        lines.on('error',function ()
        {})
        return lines.on('line',(function (line)
        {
            return this.onLine(socket,line)
        }).bind(this))
    }

    coco.prototype["onLine"] = async function (socket, line)
    {
        var msg, result

        try
        {
            msg = JSON.parse(line)
        }
        catch (err)
        {
            return
        }
        if ((msg.pid != null))
        {
            socket.claude = {pid:msg.pid,cwd:msg.cwd}
            this.useClaude(socket.claude)
            return
        }
        if (socket.claude)
        {
            this.useClaude(socket.claude)
        }
        if (msg.list)
        {
            if (!socket.destroyed)
            {
                socket.write(JSON.stringify({id:msg.id,tools:toolList(this.tools)}) + '\n')
            }
            return
        }
        result = await this.call(msg.name,msg.args)
        if (!socket.destroyed)
        {
            return socket.write(JSON.stringify({id:msg.id,result:result}) + '\n')
        }
    }

    coco.prototype["useClaude"] = function (claude)
    {
        this.claudePid = claude.pid
        return this.claudeCwd = claude.cwd
    }

    coco.prototype["call"] = async function (name, args)
    {
        var answer

        if (!TOOLS[name])
        {
            return errorResult(`unknown tool: ${name}`)
        }
        if (this.log)
        {
            console.log(`⚙ ${name}`,((name === 'showMessage' ? (args != null ? args.title : undefined) : '')))
        }
        try
        {
            answer = await cocoTools[name](((args != null ? args : {})),this.claudeCwd)
        }
        catch (err)
        {
            return errorResult(err.message)
        }
        if ((answer != null ? answer.error : undefined))
        {
            return errorResult(answer.error)
        }
        return textResult(answer)
    }

    coco.prototype["track"] = function ()
    {
        return post.on('coco.prompt',this.onPrompt)
    }

    coco.prototype["untrack"] = function ()
    {
        return post.removeListener('coco.prompt',this.onPrompt)
    }

    coco.prototype["onPrompt"] = async function (msg, opt)
    {
        var sent

        sent = await this.kitty.prompt(msg,Object.assign({pid:this.claudePid},opt))
        if (!sent)
        {
            return post.emit('message',{error:'claude window not found'})
        }
    }

    coco.prototype["mention"] = function ()
    {
        return cocoTools.mention(this.claudeCwd)
    }

    return coco
})()


bridge = (function ()
{
    function bridge (opt)
    {
        var lines, _176_28_, _177_28_, _178_28_, _179_30_, _180_31_, _181_32_, _182_32_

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
        this.dir = ((_176_28_=(opt != null ? opt.dir : undefined)) != null ? _176_28_ : DIR)
        this.cwd = ((_177_28_=(opt != null ? opt.cwd : undefined)) != null ? _177_28_ : process.cwd())
        this.pid = ((_178_28_=(opt != null ? opt.pid : undefined)) != null ? _178_28_ : process.ppid)
        this.input = ((_179_30_=(opt != null ? opt.input : undefined)) != null ? _179_30_ : process.stdin)
        this.output = ((_180_31_=(opt != null ? opt.output : undefined)) != null ? _180_31_ : process.stdout)
        this.retryMs = ((_181_32_=(opt != null ? opt.retryMs : undefined)) != null ? _181_32_ : 300)
        this.retries = ((_182_32_=(opt != null ? opt.retries : undefined)) != null ? _182_32_ : 30)
        this.socket = null
        this.pending = new Map
        this.nextId = 1
        this.kedTools = null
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
        var msg, params, result, _204_28_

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
        params = ((_204_28_=msg.params) != null ? _204_28_ : {})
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
        var _221_69_

        switch (method)
        {
            case 'initialize':
                return {protocolVersion:(((_221_69_=params.protocolVersion) != null ? _221_69_ : '2025-03-26')),capabilities:{tools:{listChanged:true}},serverInfo:{name:'ked',version:'1.0'}}

            case 'ping':
                return {}

        }

        return null
    }

    bridge.prototype["toolList"] = function ()
    {
        var _225_27_

        return ((_225_27_=this.kedTools) != null ? _225_27_ : toolList(TOOLS))
    }

    bridge.prototype["setTools"] = function (list)
    {
        var changed

        changed = JSON.stringify(list) !== JSON.stringify(this.toolList())
        this.kedTools = list
        if (changed && this.listed)
        {
            return this.write({jsonrpc:'2.0',method:'notifications/tools/list_changed'})
        }
    }

    bridge.prototype["call"] = async function (name, args)
    {
        var attempt, reply, schema, socket, _236_68_, _236_80_

        schema = this.toolList().find(function (tool)
        {
            return tool.name === name
        })
        if (((schema != null ? (_236_68_=schema.inputSchema) != null ? (_236_80_=_236_68_.properties) != null ? _236_80_.repo : undefined : undefined : undefined) != null) && !(args != null ? args.repo : undefined))
        {
            args = Object.assign({repo:this.cwd},args)
        }
        for (attempt = 0; attempt < 2; attempt++)
        {
            socket = await this.connect()
            if (!socket)
            {
                return errorResult('ked is not running')
            }
            reply = await this.request(socket,{name:name,args:((args != null ? args : {}))})
            if (reply)
            {
                return reply.result
            }
        }
        return errorResult('ked closed the connection')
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
        var socket, _270_20_

        if ((this.socket != null ? this.socket.writable : undefined))
        {
            return this.socket
        }
        this.connecting = ((_270_20_=this.connecting) != null ? _270_20_ : this.open())
        socket = await this.connecting
        this.connecting = null
        return socket
    }

    bridge.prototype["open"] = async function ()
    {
        var lock, reply, socket

        lock = this.findKed()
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
        if (this.closed || left <= 0)
        {
            return
        }
        return this.retryTimer = setTimeout(((function ()
        {
            return this.reconnect(left)
        }).bind(this)),this.retryMs)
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
            return this.retry(left - 1)
        }
    }

    bridge.prototype["locks"] = function ()
    {
        var file, found, lock, path

        if (!fs.existsSync(this.dir))
        {
            return []
        }
        found = []
        var list = _k_.list(fs.readdirSync(this.dir))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            file = list[_a_]
            if (!file.endsWith('.json'))
            {
                continue
            }
            path = slash.path(this.dir,file)
            try
            {
                lock = JSON.parse(fs.readFileSync(path,'utf8'))
            }
            catch (err)
            {
                continue
            }
            if (!lock.pid || !alive(lock.pid))
            {
                continue
            }
            lock.socket = slash.path(this.dir,`${lock.pid}.sock`)
            lock.mtime = fs.statSync(path).mtimeMs
            found.push(lock)
        }
        return found
    }

    bridge.prototype["findKed"] = function ()
    {
        var best, bestDepth, depth, folder, lock, _336_40_

        best = null
        bestDepth = -1
        var list = _k_.list(this.locks())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            lock = list[_a_]
            depth = 0
            var list1 = _k_.list((((_336_40_=lock.folders) != null ? _336_40_ : [])))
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


kitty = (function ()
{
    function kitty (opt)
    {
        var _354_24_, _355_24_

        this["prompt"] = this["prompt"].bind(this)
        this["findWindow"] = this["findWindow"].bind(this)
        this["sockets"] = this["sockets"].bind(this)
        this.dir = ((_354_24_=(opt != null ? opt.dir : undefined)) != null ? _354_24_ : '/tmp')
        this.run = ((_355_24_=(opt != null ? opt.run : undefined)) != null ? _355_24_ : kitty.run)
    }

    kitty["run"] = function (args, input)
    {
        return new Promise(function (resolve)
        {
            var child

            child = child_process.execFile('kitty',['@'].concat(args),{timeout:3000},function (err, stdout)
            {
                return resolve(((err ? null : stdout)))
            })
            return child.stdin.end((input != null ? input : ''))
        })
    }

    kitty.prototype["sockets"] = function ()
    {
        var names

        try
        {
            names = fs.readdirSync(this.dir).filter(function (name)
            {
                return /^kitty-\d+$/.test(name)
            }).sort()
            return names.map((function (name)
            {
                return `unix:${slash.path(this.dir,name)}`
            }).bind(this))
        }
        catch (err)
        {
            return []
        }
    }

    kitty.prototype["findWindow"] = async function (pid)
    {
        var guesses, osWindow, osWindows, procs, socket, tab, text, win, _384_57_

        guesses = []
        var list = _k_.list(this.sockets())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            socket = list[_a_]
            text = await this.run(['--to',socket,'ls'])
            if (!text)
            {
                continue
            }
            try
            {
                osWindows = JSON.parse(text)
            }
            catch (err)
            {
                continue
            }
            var list1 = _k_.list(osWindows)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                osWindow = list1[_b_]
                var list2 = _k_.list(osWindow.tabs)
                for (var _c_ = 0; _c_ < list2.length; _c_++)
                {
                    tab = list2[_c_]
                    var list3 = _k_.list(tab.windows)
                    for (var _d_ = 0; _d_ < list3.length; _d_++)
                    {
                        win = list3[_d_]
                        procs = ((_384_57_=win.foreground_processes) != null ? _384_57_ : [])
                        if (pid && procs.some(function (p)
                            {
                                return p.pid === pid
                            }))
                        {
                            return {socket:socket,id:win.id}
                        }
                        if (procs.some(function (p)
                            {
                                var _386_107_

                                return slash.file(((_386_107_=(p.cmdline != null ? p.cmdline[0] : undefined)) != null ? _386_107_ : '')) === 'claude'
                            }))
                        {
                            guesses.push({socket:socket,id:win.id})
                        }
                    }
                }
            }
        }
        return (guesses.length === 1 ? guesses[0] : null)
    }

    kitty.prototype["prompt"] = async function (msg, opt)
    {
        var match, win

        win = await this.findWindow((opt != null ? opt.pid : undefined))
        if (!win)
        {
            return false
        }
        match = `id:${win.id}`
        await this.run(['--to',win.socket,'send-text','--match',match,'--stdin','--bracketed-paste','enable'],msg)
        if ((opt != null ? opt.startTurn : undefined))
        {
            await this.run(['--to',win.socket,'send-key','--match',match,'enter'])
        }
        return true
    }

    return kitty
})()

coco.bridge = bridge
coco.kitty = kitty
if (((globalThis.process != null ? globalThis.process.argv : undefined) != null) && import.meta.filename === process.argv[1])
{
    new bridge()
}
export default coco;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9jb2NvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FhbUIsYUFBVDtPQUFnQixZQUFoQjtPQUFzQixXQUF0Qjs7T0FDQSxVQUFBO0lBQVM7O09BQ0EsZ0JBQUE7O09BQ2Ysb0JBQUE7T0FBYyxTQUFBO09BQUcsVUFBQTtPQUFJLFNBQUE7T0FBRyxlQUFBOztBQUU1QixNQUFNOztBQUVOLHVCQUFjOztZQUFRLFVBQVUsS0FBSyxPQUFPLEtBQUs7OztBQUNqRCx3QkFBYzs7WUFBUSxVQUFVLEtBQUssT0FBTyxLQUFLLE9BQU8sUUFBUTs7O0FBRWhFLGtCQUFROzs7O1FBRUEsUUFBUSxLQUFLLElBQUk7ZUFDakI7O1dBQ0U7O2VBQ0YsSUFBSSxTQUFROzs7O0FBRXBCLHFCQUFXOztXQUFTLE9BQU8sS0FBSyxPQUFPLGNBQUs7O2VBQVMsT0FBTyxRQUFRLEtBQUssTUFBTSxNQUFNOzs7QUFFckYsU0FDSSxRQUFTLEtBQUssVUFDZCxLQUFTLEtBQUssV0FDZCxNQUFTLEtBQUssV0FDZCxTQUFTLEtBQUssUUFBUSxPQUFPLEtBQUs7O0FBRXRDLHdCQUFjOzs7O0lBRVY7U0FDSSxRQUFnQixLQUFLLE1BQU07O1FBQXRCLFVBQVcsS0FBSyxNQUFNO1FBQzNCO1FBQ0E7UUFDQTthQUNJLE9BQWE7O1lBQVQsUUFBUztrQkFDTjs7Z0JBQ0gsTUFBTSxLQUFLO2dCQUNYOztZQUNKLEtBQU8sTUFBTSxRQUFRO1lBQ3JCLE9BQU8sTUFBTSxNQUFNLEVBQUU7WUFDckIsT0FBTyxNQUFNLE1BQU0sS0FBSztnQkFDckIsS0FBSyxTQUFTOztnQkFDYixTQUFTLEtBQUs7Z0JBQ2QsT0FBTyxLQUFLLE1BQU0sRUFBRSxLQUFLLFNBQVMsYUFBYSxRQUFROztZQUMzRCxXQUFXLE9BQU8sT0FBTyxVQUFVLE1BQU0sT0FBTyxZQUFZOztRQUNoRSxVQUFTLEtBQUssU0FBUyxXQUFXO3VCQUNFOztZQUFwQyxPQUFPLFdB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
