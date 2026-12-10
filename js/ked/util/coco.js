var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var alive, bridge, coco, DIR, errorResult, kitty, textResult, toolList

import events from "../../kxk/events.js"
import slash from "../../kxk/slash.js"
import post from "../../kxk/post.js"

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

coco = (function ()
{
    coco["NOT_RUNNING"] = 'coco is not running'
    function coco (opt)
    {
        var _38_32_, _39_36_, _41_34_, _42_34_

        this["mention"] = this["mention"].bind(this)
        this["onPrompt"] = this["onPrompt"].bind(this)
        this["call"] = this["call"].bind(this)
        this["useClaude"] = this["useClaude"].bind(this)
        this["onLine"] = this["onLine"].bind(this)
        this["onConnection"] = this["onConnection"].bind(this)
        this.dir = ((_38_32_=(opt != null ? opt.dir : undefined)) != null ? _38_32_ : DIR)
        this.folders = ((_39_36_=(opt != null ? opt.folders : undefined)) != null ? _39_36_ : [process.cwd()])
        this.log = (opt != null ? opt.log : undefined)
        this.kitty = ((_41_34_=(opt != null ? opt.kitty : undefined)) != null ? _41_34_ : new kitty)
        this.tools = ((_42_34_=(opt != null ? opt.tools : undefined)) != null ? _42_34_ : cocoTools.tools)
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

        if (!cocoTools.tools[name])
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
        var lines, _144_28_, _145_28_, _146_28_, _147_30_, _148_31_, _149_32_, _150_32_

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
        this.dir = ((_144_28_=(opt != null ? opt.dir : undefined)) != null ? _144_28_ : DIR)
        this.cwd = ((_145_28_=(opt != null ? opt.cwd : undefined)) != null ? _145_28_ : process.cwd())
        this.pid = ((_146_28_=(opt != null ? opt.pid : undefined)) != null ? _146_28_ : process.ppid)
        this.input = ((_147_30_=(opt != null ? opt.input : undefined)) != null ? _147_30_ : process.stdin)
        this.output = ((_148_31_=(opt != null ? opt.output : undefined)) != null ? _148_31_ : process.stdout)
        this.retryMs = ((_149_32_=(opt != null ? opt.retryMs : undefined)) != null ? _149_32_ : 300)
        this.retries = ((_150_32_=(opt != null ? opt.retries : undefined)) != null ? _150_32_ : 30)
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
        var msg, params, result, _172_28_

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
        params = ((_172_28_=msg.params) != null ? _172_28_ : {})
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
        var _189_69_

        switch (method)
        {
            case 'initialize':
                return {protocolVersion:(((_189_69_=params.protocolVersion) != null ? _189_69_ : '2025-03-26')),capabilities:{tools:{listChanged:true}},serverInfo:{name:'ked',version:'1.0'}}

            case 'ping':
                return {}

        }

        return null
    }

    bridge.prototype["toolList"] = function ()
    {
        var _193_27_

        return ((_193_27_=this.kedTools) != null ? _193_27_ : toolList(cocoTools.tools))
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
        var attempt, reply, schema, socket, _204_68_, _204_80_

        schema = this.toolList().find(function (tool)
        {
            return tool.name === name
        })
        if (((schema != null ? (_204_68_=schema.inputSchema) != null ? (_204_80_=_204_68_.properties) != null ? _204_80_.repo : undefined : undefined : undefined) != null) && !(args != null ? args.repo : undefined))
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
        var socket, _238_20_

        if ((this.socket != null ? this.socket.writable : undefined))
        {
            return this.socket
        }
        this.connecting = ((_238_20_=this.connecting) != null ? _238_20_ : this.open())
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
        var best, bestDepth, depth, folder, lock, _304_40_

        best = null
        bestDepth = -1
        var list = _k_.list(this.locks())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            lock = list[_a_]
            depth = 0
            var list1 = _k_.list((((_304_40_=lock.folders) != null ? _304_40_ : [])))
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
        var _322_24_, _323_24_

        this["prompt"] = this["prompt"].bind(this)
        this["findWindow"] = this["findWindow"].bind(this)
        this["sockets"] = this["sockets"].bind(this)
        this.dir = ((_322_24_=(opt != null ? opt.dir : undefined)) != null ? _322_24_ : '/tmp')
        this.run = ((_323_24_=(opt != null ? opt.run : undefined)) != null ? _323_24_ : kitty.run)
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
        var guesses, osWindow, osWindows, procs, socket, tab, text, win, _352_57_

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
                        procs = ((_352_57_=win.foreground_processes) != null ? _352_57_ : [])
                        if (pid && procs.some(function (p)
                            {
                                return p.pid === pid
                            }))
                        {
                            return {socket:socket,id:win.id}
                        }
                        if (procs.some(function (p)
                            {
                                var _354_107_

                                return slash.file(((_354_107_=(p.cmdline != null ? p.cmdline[0] : undefined)) != null ? _354_107_ : '')) === 'claude'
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9jb2NvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FhbUIsYUFBVDtPQUFnQixZQUFoQjtPQUFzQixXQUF0Qjs7T0FDUyxnQkFBQTs7T0FDZixvQkFBQTtPQUFjLFNBQUE7T0FBRyxVQUFBO09BQUksU0FBQTtPQUFHLGVBQUE7O0FBRTVCLE1BQU07O0FBRU4sdUJBQWM7O1lBQVEsVUFBVSxLQUFLLE9BQU8sS0FBSzs7O0FBQ2pELHdCQUFjOztZQUFRLFVBQVUsS0FBSyxPQUFPLEtBQUssT0FBTyxRQUFROzs7QUFFaEUsa0JBQVE7Ozs7UUFFQSxRQUFRLEtBQUssSUFBSTtlQUNqQjs7V0FDRTs7ZUFDRixJQUFJLFNBQVE7Ozs7QUFFcEIscUJBQVc7O1dBQVMsT0FBTyxLQUFLLE9BQU8sY0FBSzs7ZUFBUyxPQUFPLFFBQVEsS0FBSyxNQUFNLE1BQU07Ozs7QUFFcEYsUUFBRDs7SUFFSSxNQUFDLGdCQUFhO2FBRWQsTUFBRzs7Ozs7Ozs7OztRQUVDLEtBQUMsaUJBQWMsY0FBQSxJQUFLLHNDQUFNO1FBQzFCLEtBQUMscUJBQWMsY0FBQSxJQUFLLDJDQUFXLFFBQVE7UUFDdkMsS0FBQyxPQUFjLGNBQUEsSUFBSztRQUNwQixLQUFDLG1CQUFjLGNBQUEsSUFBSyw0Q0FBWTtRQUNoQyxLQUFDLG1CQUFjLGNBQUEsSUFBSyx3Q0FBUSxVQUFVO1FBQ3RDLEtBQUMsY0FBa0I7OztvQkFFdkI7O2NBRU0sR0FBRyxTQUFTLE1BQU0sS0FBQyxLQUFJLFVBQVUsS0FBSyxLQUFLO1FBQzdDLEtBQUMsYUFBYSxNQUFNLEtBQUssS0FBQyxPQUFPLFFBQVE7UUFDekMsS0FBQyxXQUFhLE1BQU0sS0FBSyxLQUFDLE9BQU8sUUFBUTtRQUN6QyxHQUFHLE9BQU8sS0FBQyxZQUFXLE1BQU07UUFDNUIsS0FBQyxTQUFTLElBQUksYUFBYSxLQUFDO2tCQUN0QixtQkFBUyxTQUFROztZQUNuQixLQUFDLE9BQU8sS0FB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
