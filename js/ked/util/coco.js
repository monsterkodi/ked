var _k_ = {empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }}

var alive, bridge, coco, DIR, errorResult, kitty, textResult, toolList, TOOLS, toolSchemas, TYPES

import events from "../../kxk/events.js"
import slash from "../../kxk/slash.js"
import post from "../../kxk/post.js"

import kxk from "../../kxk.js"
let noon = kxk.noon
let nfs = kxk.nfs

import cocoTools from "./cocoTools.js"
import cocoTrans from "./cocoTrans.js"

import child_process from "child_process"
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
        await nfs.mkdir(this.dir,{mode:0o700})
        this.socketFile = slash.path(this.dir,`${process.pid}.sock`)
        this.lockFile = slash.path(this.dir,`${process.pid}.json`)
        await nfs.remove(this.socketFile)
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
        return await nfs.write(this.lockFile,JSON.stringify({pid:process.pid,folders:this.folders}),{mode:0o600})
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
            await nfs.remove(this.lockFile)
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
        return await nfs.remove(this.socketFile)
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
        if (this.feed)
        {
            post.emit('nutshell.update',{turn:'end'})
        }
        this.feedTimer = null
        this.feedDir = null
        return this.feed = null
    }

    coco.prototype["pollFeed"] = function ()
    {
        var file, msg, update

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
        var list1 = _k_.list(this.feed.takeUpdates())
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            update = list1[_b_]
            post.emit('nutshell.update',update)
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
        var sent, _196_27_

        this.follow(((_196_27_=this.claudeCwd) != null ? _196_27_ : this.folders[0]))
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
        var lines, _204_28_, _205_28_, _206_28_, _207_30_, _208_31_, _209_32_, _210_32_, _211_31_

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
        this.dir = ((_204_28_=(opt != null ? opt.dir : undefined)) != null ? _204_28_ : DIR)
        this.cwd = ((_205_28_=(opt != null ? opt.cwd : undefined)) != null ? _205_28_ : process.cwd())
        this.pid = ((_206_28_=(opt != null ? opt.pid : undefined)) != null ? _206_28_ : process.ppid)
        this.input = ((_207_30_=(opt != null ? opt.input : undefined)) != null ? _207_30_ : process.stdin)
        this.output = ((_208_31_=(opt != null ? opt.output : undefined)) != null ? _208_31_ : process.stdout)
        this.retryMs = ((_209_32_=(opt != null ? opt.retryMs : undefined)) != null ? _209_32_ : 300)
        this.retries = ((_210_32_=(opt != null ? opt.retries : undefined)) != null ? _210_32_ : 30)
        this.slowMs = ((_211_31_=(opt != null ? opt.slowMs : undefined)) != null ? _211_31_ : 3000)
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
        var msg, params, result, _233_28_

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
        params = ((_233_28_=msg.params) != null ? _233_28_ : {})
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
        var _250_69_

        switch (method)
        {
            case 'initialize':
                return {protocolVersion:(((_250_69_=params.protocolVersion) != null ? _250_69_ : '2025-03-26')),capabilities:{tools:{listChanged:true}},serverInfo:{name:'ked',version:'1.0'}}

            case 'ping':
                return {}

        }

        return null
    }

    bridge.prototype["toolList"] = function ()
    {
        var _254_27_

        return ((_254_27_=this.kedTools) != null ? _254_27_ : toolList(TOOLS))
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
        var attempt, reply, schema, socket, _265_68_, _265_80_

        schema = this.toolList().find(function (tool)
        {
            return tool.name === name
        })
        if (((schema != null ? (_265_68_=schema.inputSchema) != null ? (_265_80_=_265_68_.properties) != null ? _265_80_.repo : undefined : undefined : undefined) != null) && !(args != null ? args.repo : undefined))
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
        var socket, _299_20_

        if ((this.socket != null ? this.socket.writable : undefined))
        {
            return this.socket
        }
        this.connecting = ((_299_20_=this.connecting) != null ? _299_20_ : this.open())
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
            if (!lock.pid || !alive(lock.pid))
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
        var best, bestDepth, depth, folder, lock, locks, _370_40_

        best = null
        bestDepth = -1
        locks = await this.locks()
        var list = _k_.list(locks)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            lock = list[_a_]
            depth = 0
            var list1 = _k_.list((((_370_40_=lock.folders) != null ? _370_40_ : [])))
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
        var _388_24_, _389_24_

        this["prompt"] = this["prompt"].bind(this)
        this["findWindow"] = this["findWindow"].bind(this)
        this["sockets"] = this["sockets"].bind(this)
        this.dir = ((_388_24_=(opt != null ? opt.dir : undefined)) != null ? _388_24_ : '/tmp')
        this.run = ((_389_24_=(opt != null ? opt.run : undefined)) != null ? _389_24_ : kitty.run)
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

    kitty.prototype["sockets"] = async function ()
    {
        var items

        items = await nfs.listdir(this.dir,{recursive:false})
        return items.filter(function (item)
        {
            return /^kitty-\d+$/.test(item.file)
        }).map(function (item)
        {
            return `unix:${item.path}`
        })
    }

    kitty.prototype["findWindow"] = async function (pid)
    {
        var guesses, osWindow, osWindows, procs, socket, sockets, tab, text, win, _416_57_

        guesses = []
        sockets = await this.sockets()
        var list = _k_.list(sockets)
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
                        procs = ((_416_57_=win.foreground_processes) != null ? _416_57_ : [])
                        if (pid && procs.some(function (p)
                            {
                                return p.pid === pid
                            }))
                        {
                            return {socket:socket,id:win.id}
                        }
                        if (procs.some(function (p)
                            {
                                var _418_107_

                                return slash.file(((_418_107_=(p.cmdline != null ? p.cmdline[0] : undefined)) != null ? _418_107_ : '')) === 'claude'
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9jb2NvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FlbUIsYUFBVDtPQUFnQixZQUFoQjtPQUFzQixXQUF0Qjs7T0FDQSxVQUFBO0lBQVM7SUFBSzs7T0FDTCxnQkFBQTtPQUFVLGdCQUFBOztPQUN6QixvQkFBQTtPQUFjLFVBQUE7T0FBSSxTQUFBO09BQUcsZUFBQTs7QUFFekIsTUFBTTs7QUFFTix1QkFBYzs7WUFBUSxVQUFVLEtBQUssT0FBTyxLQUFLOzs7QUFDakQsd0JBQWM7O1lBQVEsVUFBVSxLQUFLLE9BQU8sS0FBSyxPQUFPLFFBQVE7OztBQUVoRSxrQkFBUTs7OztRQUVBLFFBQVEsS0FBSyxJQUFJO2VBQ2pCOztXQUNFOztlQUNGLElBQUksU0FBUTs7OztBQUVwQixxQkFBVzs7V0FBUyxPQUFPLEtBQUssT0FBTyxjQUFLOztlQUFTLE9BQU8sUUFBUSxLQUFLLE1BQU0sTUFBTTs7O0FBRXJGLFNBQ0ksUUFBUyxLQUFLLFVBQ2QsS0FBUyxLQUFLLFdBQ2QsTUFBUyxLQUFLLFdBQ2QsU0FBUyxLQUFLLFFBQVEsT0FBTyxLQUFLLFdBQ2xDLE9BQVMsS0FBSyxRQUFRLE9BQU8sS0FBSyxTQUFTLFlBQVksVUFBVSxLQUFLLFVBQVUsTUFBTSxLQUFLLFdBQVcsU0FBUyxLQUFLLFlBQVksVUFBVTs7QUFFOUksd0JBQWM7Ozs7SUFFVjtTQUNJLFFBQWdCLEtBQUssTUFBTTs7UUFBdEIsVUFBVyxLQUFLLE1BQU07UUFDM0I7UUFDQTtRQUNBO1lBQ0csbUJBQVc7O1lBQ1YsUUFBUSxRQUFRO1lBQ2hCOzthQUNBLE9BQWE7O1lBQVQsUUFBUztrQkFDTjs7Z0JBQ0gsTUFBTSxLQUFLO2dCQUNYOztZQUNKLEtBQU8sTUFBTSxRQUFRO1lBQ3JCLE9BQU8sTUFBTSxNQUFNLEVBQUU7WUFDckIsT0FBTyxNQUFNLE1BQU0sS0FBSztnQkFDckIsS0FBSyxTQUFTOztnQkFDYixTQUFTLEtBQUs7Z0JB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
