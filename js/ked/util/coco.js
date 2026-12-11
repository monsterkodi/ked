var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var alive, bridge, coco, DIR, errorResult, kitty, textResult, toolList, TOOLS, toolSchemas, TYPES

import events from "../../kxk/events.js"
import slash from "../../kxk/slash.js"
import post from "../../kxk/post.js"

import kxk from "../../kxk.js"
let noon = kxk.noon

import cocoTools from "./cocoTools.js"
import cocoTrans from "./cocoTrans.js"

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
TYPES = {string:{type:'string'},int:{type:'integer'},bool:{type:'boolean'},strings:{type:'array',items:{type:'string'}},files:{type:'array',items:{type:'object',properties:{filePath:{type:'string'},line:{type:'integer'},endLine:{type:'integer'}},required:['filePath']}}}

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
        if (entries instanceof Array)
        {
            lines = entries.slice()
            entries = {}
        }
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
    function coco (opt)
    {
        var _75_32_, _76_36_, _78_34_, _79_34_

        this["onPrompt"] = this["onPrompt"].bind(this)
        this["call"] = this["call"].bind(this)
        this["pollFeed"] = this["pollFeed"].bind(this)
        this["unfollow"] = this["unfollow"].bind(this)
        this["follow"] = this["follow"].bind(this)
        this["feeding"] = this["feeding"].bind(this)
        this["useClaude"] = this["useClaude"].bind(this)
        this["onLine"] = this["onLine"].bind(this)
        this["onConnection"] = this["onConnection"].bind(this)
        this.dir = ((_75_32_=(opt != null ? opt.dir : undefined)) != null ? _75_32_ : DIR)
        this.folders = ((_76_36_=(opt != null ? opt.folders : undefined)) != null ? _76_36_ : [process.cwd()])
        this.log = (opt != null ? opt.log : undefined)
        this.kitty = ((_78_34_=(opt != null ? opt.kitty : undefined)) != null ? _78_34_ : new kitty)
        this.tools = ((_79_34_=(opt != null ? opt.tools : undefined)) != null ? _79_34_ : TOOLS)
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
        post.on('coco.prompt',this.onPrompt)
        if (this.log)
        {
            console.log('ked listening',this.socketFile)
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

        post.removeListener('coco.prompt',this.onPrompt)
        this.unfollow()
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
        this.claudeCwd = claude.cwd
        if (_k_.isStr(claude.cwd))
        {
            return this.follow(claude.cwd)
        }
    }

    coco.prototype["feeding"] = function ()
    {
        return (this.feed != null)
    }

    coco.prototype["follow"] = function (cwd)
    {
        var dir

        dir = cocoTrans.projectDir(cwd)
        if (dir === this.feedDir && this.feedTimer)
        {
            return
        }
        this.unfollow()
        this.feedDir = dir
        this.feedTimer = setInterval(this.pollFeed,500)
        return this.feedTimer.unref()
    }

    coco.prototype["unfollow"] = function ()
    {
        if (this.feedTimer)
        {
            clearInterval(this.feedTimer)
        }
        this.feedTimer = null
        this.feedDir = null
        return this.feed = null
    }

    coco.prototype["pollFeed"] = function ()
    {
        var file, msg

        if (!this.feedDir)
        {
            return
        }
        file = cocoTrans.latest(this.feedDir)
        if (!file)
        {
            return
        }
        if (file !== (this.feed != null ? this.feed.file : undefined))
        {
            this.feed = new cocoTrans(file,((this.feed ? 0 : undefined)))
        }
        var list = _k_.list(this.feed.read())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            msg = list[_a_]
            post.emit('nutshell.message',msg.text,msg)
        }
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
            console.log(`⚙ ${name}`)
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

    coco.prototype["onPrompt"] = async function (msg, opt)
    {
        var sent

        sent = await this.kitty.prompt(msg,Object.assign({pid:this.claudePid},opt))
        if (!sent)
        {
            return post.emit('message',{error:'claude window not found'})
        }
    }

    return coco
})()


bridge = (function ()
{
    function bridge (opt)
    {
        var lines, _200_28_, _201_28_, _202_28_, _203_30_, _204_31_, _205_32_, _206_32_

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
        this.dir = ((_200_28_=(opt != null ? opt.dir : undefined)) != null ? _200_28_ : DIR)
        this.cwd = ((_201_28_=(opt != null ? opt.cwd : undefined)) != null ? _201_28_ : process.cwd())
        this.pid = ((_202_28_=(opt != null ? opt.pid : undefined)) != null ? _202_28_ : process.ppid)
        this.input = ((_203_30_=(opt != null ? opt.input : undefined)) != null ? _203_30_ : process.stdin)
        this.output = ((_204_31_=(opt != null ? opt.output : undefined)) != null ? _204_31_ : process.stdout)
        this.retryMs = ((_205_32_=(opt != null ? opt.retryMs : undefined)) != null ? _205_32_ : 300)
        this.retries = ((_206_32_=(opt != null ? opt.retries : undefined)) != null ? _206_32_ : 30)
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
        var msg, params, result, _228_28_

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
        params = ((_228_28_=msg.params) != null ? _228_28_ : {})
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
        var _245_69_

        switch (method)
        {
            case 'initialize':
                return {protocolVersion:(((_245_69_=params.protocolVersion) != null ? _245_69_ : '2025-03-26')),capabilities:{tools:{listChanged:true}},serverInfo:{name:'ked',version:'1.0'}}

            case 'ping':
                return {}

        }

        return null
    }

    bridge.prototype["toolList"] = function ()
    {
        var _249_27_

        return ((_249_27_=this.kedTools) != null ? _249_27_ : toolList(TOOLS))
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
        var attempt, reply, schema, socket, _260_68_, _260_80_

        schema = this.toolList().find(function (tool)
        {
            return tool.name === name
        })
        if (((schema != null ? (_260_68_=schema.inputSchema) != null ? (_260_80_=_260_68_.properties) != null ? _260_80_.repo : undefined : undefined : undefined) != null) && !(args != null ? args.repo : undefined))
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
        var socket, _294_20_

        if ((this.socket != null ? this.socket.writable : undefined))
        {
            return this.socket
        }
        this.connecting = ((_294_20_=this.connecting) != null ? _294_20_ : this.open())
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
        var best, bestDepth, depth, folder, lock, _360_40_

        best = null
        bestDepth = -1
        var list = _k_.list(this.locks())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            lock = list[_a_]
            depth = 0
            var list1 = _k_.list((((_360_40_=lock.folders) != null ? _360_40_ : [])))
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
        var _378_24_, _379_24_

        this["prompt"] = this["prompt"].bind(this)
        this["findWindow"] = this["findWindow"].bind(this)
        this["sockets"] = this["sockets"].bind(this)
        this.dir = ((_378_24_=(opt != null ? opt.dir : undefined)) != null ? _378_24_ : '/tmp')
        this.run = ((_379_24_=(opt != null ? opt.run : undefined)) != null ? _379_24_ : kitty.run)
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
        var guesses, osWindow, osWindows, procs, socket, tab, text, win, _408_57_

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
                        procs = ((_408_57_=win.foreground_processes) != null ? _408_57_ : [])
                        if (pid && procs.some(function (p)
                            {
                                return p.pid === pid
                            }))
                        {
                            return {socket:socket,id:win.id}
                        }
                        if (procs.some(function (p)
                            {
                                var _410_107_

                                return slash.file(((_410_107_=(p.cmdline != null ? p.cmdline[0] : undefined)) != null ? _410_107_ : '')) === 'claude'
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9jb2NvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FlbUIsYUFBVDtPQUFnQixZQUFoQjtPQUFzQixXQUF0Qjs7T0FDQSxVQUFBO0lBQVM7O09BQ0EsZ0JBQUE7T0FBVSxnQkFBQTs7T0FDekIsb0JBQUE7T0FBYyxTQUFBO09BQUcsVUFBQTtPQUFJLFNBQUE7T0FBRyxlQUFBOztBQUU1QixNQUFNOztBQUVOLHVCQUFjOztZQUFRLFVBQVUsS0FBSyxPQUFPLEtBQUs7OztBQUNqRCx3QkFBYzs7WUFBUSxVQUFVLEtBQUssT0FBTyxLQUFLLE9BQU8sUUFBUTs7O0FBRWhFLGtCQUFROzs7O1FBRUEsUUFBUSxLQUFLLElBQUk7ZUFDakI7O1dBQ0U7O2VBQ0YsSUFBSSxTQUFROzs7O0FBRXBCLHFCQUFXOztXQUFTLE9BQU8sS0FBSyxPQUFPLGNBQUs7O2VBQVMsT0FBTyxRQUFRLEtBQUssTUFBTSxNQUFNOzs7QUFFckYsU0FDSSxRQUFTLEtBQUssVUFDZCxLQUFTLEtBQUssV0FDZCxNQUFTLEtBQUssV0FDZCxTQUFTLEtBQUssUUFBUSxPQUFPLEtBQUssV0FDbEMsT0FBUyxLQUFLLFFBQVEsT0FBTyxLQUFLLFNBQVMsWUFBWSxVQUFVLEtBQUssVUFBVSxNQUFNLEtBQUssV0FBVyxTQUFTLEtBQUssWUFBWSxVQUFVOztBQUU5SSx3QkFBYzs7OztJQUVWO1NBQ0ksUUFBZ0IsS0FBSyxNQUFNOztRQUF0QixVQUFXLEtBQUssTUFBTTtRQUMzQjtRQUNBO1FBQ0E7WUFDRyxtQkFBVzs7WUFDVixRQUFRLFFBQVE7WUFDaEI7O2FBQ0EsT0FBYTs7WUFBVCxRQUFTO2tCQUNOOztnQkFDSCxNQUFNLEtBQUs7Z0JBQ1g7O1lBQ0osS0FBTyxNQUFNLFFBQVE7WUFDckIsT0FBTyxNQUFNLE1BQU0sRUFBRTtZQUNyQixPQUFPLE1BQU0sTUFBTSxLQUFLO2dCQUNyQixLQUFLLFNBQVM7O2dCQUNiLFNBQVMsS0FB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
