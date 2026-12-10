var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, last: function (o) {return o != null ? o.length ? o[o.length-1] : undefined : o}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var alive, bridge, coco, DIR, errorResult, kitty, lineSpan, textResult, tools

import events from "../../kxk/events.js"
import slash from "../../kxk/slash.js"
import post from "../../kxk/post.js"
import kseg from "../../kxk/kseg.js"

import belt from "../edit/tool/belt.js"

import fishy from "./fishy.js"

import child_process from "child_process"
import fs from "fs"
import net from "net"
import os from "os"
import readline from "readline"

DIR = '/tmp/coco'
tools = {revealFile:{description:'open a file in ked, the editor the user looks at, and show a line. use it to point the user at code',inputSchema:{type:'object',properties:{filePath:{type:'string',description:'absolute path of the file'},line:{type:'integer',description:'1-based line, the cursor goes there'},endLine:{type:'integer',description:'1-based last line, the lines from line to endLine are selected'}},required:['filePath']}},showDiff:{description:'show a git diff side by side in a new ked tab. answers with the files it shows. use it when the user wants to see changes, a commit or several commits',inputSchema:{type:'object',properties:{rev:{type:'string',description:'a commit (HEAD, a hash) or a range base..head, HEAD~3..HEAD is the last 3 commits as one diff. without rev the uncommitted changes of the working tree, new files included'},paths:{type:'array',items:{type:'string'},description:'git pathspecs that limit the diff: files, directories, patterns like *.kode. without paths the generated *.js files are left out'},repo:{type:'string',description:'a path in the git repo, claude\'s working directory when missing'},tab:{type:'string',description:'the name of the tab. a named tab stays until the user closes it, showing a diff with the same tab name updates that tab in place. without tab the name is derived from the diff'}}}},showMessage:{description:'show a message in the title of ked. it stays until the user clicks it, with a body the click opens the body in a new tab. use it to tell the user something without interrupting',inputSchema:{type:'object',properties:{title:{type:'string',description:'the message, one line'},body:{type:'string',description:'optional longer text, shown in a new tab when the user clicks the message'},timeout:{type:'integer',description:'optional milliseconds after which the message clears itself. without it the message stays until the user clicks it'}},required:['title']}},diagnostics:{description:'the fishy smells of a kode file: the style problems ked marks in the code, one per line as line:column rule message. reads the unsaved text when the file is open in ked. use it after editing kode files',inputSchema:{type:'object',properties:{filePath:{type:'string',description:'absolute path of a .kode file, the file open in ked when missing'}}}}}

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

lineSpan = function (rng)
{
    var lineEnd

    lineEnd = rng[3]
    if (rng[2] === 0 && rng[3] > rng[1])
    {
        lineEnd -= 1
    }
    return [rng[1],lineEnd]
}

coco = (function ()
{
    coco["NOT_RUNNING"] = 'coco is not running'
    function coco (opt)
    {
        var _82_32_, _83_36_, _86_34_

        this["diagnosedText"] = this["diagnosedText"].bind(this)
        this["diagnose"] = this["diagnose"].bind(this)
        this["showMessage"] = this["showMessage"].bind(this)
        this["showDiff"] = this["showDiff"].bind(this)
        this["revealFile"] = this["revealFile"].bind(this)
        this["onPrompt"] = this["onPrompt"].bind(this)
        this["call"] = this["call"].bind(this)
        this["useClaude"] = this["useClaude"].bind(this)
        this["onLine"] = this["onLine"].bind(this)
        this["onConnection"] = this["onConnection"].bind(this)
        this.dir = ((_82_32_=(opt != null ? opt.dir : undefined)) != null ? _82_32_ : DIR)
        this.folders = ((_83_36_=(opt != null ? opt.folders : undefined)) != null ? _83_36_ : [process.cwd()])
        this.log = (opt != null ? opt.log : undefined)
        this.diagnostics = (opt != null ? opt.diagnostics : undefined)
        this.kitty = ((_86_34_=(opt != null ? opt.kitty : undefined)) != null ? _86_34_ : new kitty)
        this.clients = new Set
        this.handlers = {revealFile:this.revealFile,showDiff:this.showDiff,showMessage:this.showMessage,diagnostics:this.diagnose}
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
        var handler

        handler = this.handlers[name]
        if (!handler)
        {
            return errorResult(`unknown tool: ${name}`)
        }
        if (this.log)
        {
            console.log(`⚙ ${name}`,((name === 'showMessage' ? (args != null ? args.title : undefined) : '')))
        }
        try
        {
            return await handler(((args != null ? args : {})))
        }
        catch (err)
        {
            return errorResult(err.message)
        }
    }

    coco.prototype["track"] = function (state, host)
    {
        this.state = state
        this.host = host
    
        return post.on('coco.prompt',this.onPrompt)
    }

    coco.prototype["untrack"] = function ()
    {
        post.removeListener('coco.prompt',this.onPrompt)
        return this.state = null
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
        var file, lineEnd, lines, lineStart, path, pos, rng, rngs

        file = (this.state != null ? this.state.currentFile() : undefined)
        if (_k_.empty(file))
        {
            return null
        }
        rngs = this.state.s.selections
        if (!_k_.empty(rngs))
        {
            rng = [rngs[0][0],rngs[0][1],(_k_.last(rngs))[2],(_k_.last(rngs))[3]]
        }
        else
        {
            pos = this.state.mainCursor()
            rng = [pos[0],pos[1],pos[0],pos[1]]
        }
        ;[lineStart,lineEnd] = lineSpan(rng)
        lines = (lineStart === lineEnd ? `${lineStart + 1}` : `${lineStart + 1}-${lineEnd + 1}`)
        path = file
        if (this.claudeCwd && file.startsWith(this.claudeCwd + '/'))
        {
            path = file.slice(this.claudeCwd.length + 1)
        }
        return `@${path}#L${lines} `
    }

    coco.prototype["revealFile"] = async function (args)
    {
        var lines, path, upto, y, _204_41_

        path = args.filePath
        if (!fs.existsSync(path))
        {
            return errorResult(`no such file: ${path}`)
        }
        await this.host.openFile(path)
        lines = this.state.s.lines
        y = Math.min(Math.max((((_204_41_=args.line) != null ? _204_41_ : 1)) - 1,0),lines.length - 1)
        this.state.setCursors([[0,y]],{adjust:'jump'})
        if ((args.endLine != null))
        {
            upto = Math.min(Math.max(args.endLine - 1,y),lines.length - 1)
            this.state.setSelections([[0,y,belt.lineLength(lines[upto]),upto]])
        }
        else
        {
            this.state.setSelections([])
        }
        return textResult(`Revealed ${path}:${y + 1}`)
    }

    coco.prototype["showDiff"] = async function (args)
    {
        var shown

        shown = await this.host.showDiffTab({rev:args.rev,paths:args.paths,repo:args.repo,tab:args.tab})
        if (shown.error)
        {
            return errorResult(shown.error)
        }
        if (_k_.empty(shown.files))
        {
            return textResult('no changes')
        }
        return textResult(`ked shows ${shown.files.length} files:\n` + shown.files.map(function (f)
        {
            return `${f.status} ${f.path}`
        }).join('\n'))
    }

    coco.prototype["showMessage"] = function (args)
    {
        var _223_113_

        if (_k_.empty(args.title))
        {
            return errorResult('no title')
        }
        post.emit('message',args.title,{symbol:((!_k_.empty((args.body)) ? '' : '☻')),body:args.body,timeout:(((_223_113_=args.timeout) != null ? _223_113_ : 0))})
        return textResult('message shown')
    }

    coco.prototype["diagnose"] = async function (args)
    {
        var hits, path, text, _229_29_

        if (!this.diagnostics)
        {
            return errorResult('fishy.ipc is off')
        }
        path = ((_229_29_=args.filePath) != null ? _229_29_ : (this.state != null ? this.state.currentFile() : undefined))
        if (_k_.empty(path))
        {
            return errorResult('no file')
        }
        if (slash.ext(path) !== 'kode')
        {
            return errorResult(`not a kode file: ${path}`)
        }
        text = await this.diagnosedText(path)
        if (!(text != null))
        {
            return errorResult(`no such file: ${path}`)
        }
        hits = fishy.smell(text,{file:path}).hits
        if (_k_.empty(hits))
        {
            return textResult(`no smells in ${path}`)
        }
        return textResult(hits.map(function (hit)
        {
            return `${hit.y + 1}:${hit.x + 1} ${hit.rule} ${hit.msg}`
        }).join('\n'))
    }

    coco.prototype["diagnosedText"] = async function (path)
    {
        if (path === (this.state != null ? this.state.currentFile() : undefined) && this.state.isDirty())
        {
            return this.state.getText()
        }
        try
        {
            return await fs.promises.readFile(path,'utf8')
        }
        catch (err)
        {
            return null
        }
    }

    return coco
})()


bridge = (function ()
{
    function bridge (opt)
    {
        var lines, _250_28_, _251_28_, _252_28_, _253_30_, _254_31_

        this["close"] = this["close"].bind(this)
        this["findKed"] = this["findKed"].bind(this)
        this["locks"] = this["locks"].bind(this)
        this["connect"] = this["connect"].bind(this)
        this["failPending"] = this["failPending"].bind(this)
        this["onReply"] = this["onReply"].bind(this)
        this["call"] = this["call"].bind(this)
        this["onRequest"] = this["onRequest"].bind(this)
        this["write"] = this["write"].bind(this)
        this.dir = ((_250_28_=(opt != null ? opt.dir : undefined)) != null ? _250_28_ : DIR)
        this.cwd = ((_251_28_=(opt != null ? opt.cwd : undefined)) != null ? _251_28_ : process.cwd())
        this.pid = ((_252_28_=(opt != null ? opt.pid : undefined)) != null ? _252_28_ : process.ppid)
        this.input = ((_253_30_=(opt != null ? opt.input : undefined)) != null ? _253_30_ : process.stdin)
        this.output = ((_254_31_=(opt != null ? opt.output : undefined)) != null ? _254_31_ : process.stdout)
        this.socket = null
        this.pending = new Map
        this.nextId = 1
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
        var msg, params, result, _273_28_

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
        params = ((_273_28_=msg.params) != null ? _273_28_ : {})
        if (msg.method === 'tools/call')
        {
            result = await this.call(params.name,params.arguments)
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
        var _286_69_

        switch (method)
        {
            case 'initialize':
                return {protocolVersion:(((_286_69_=params.protocolVersion) != null ? _286_69_ : '2025-03-26')),capabilities:{tools:{}},serverInfo:{name:'ked',version:'1.0'}}

            case 'ping':
                return {}

            case 'tools/list':
                return {tools:Object.keys(tools).map(function (name)
                {
                    return Object.assign({name:name},tools[name])
                })}

        }

        return null
    }

    bridge.prototype["call"] = async function (name, args)
    {
        var attempt, reply, socket

        if (!tools[name])
        {
            return errorResult(`unknown tool: ${name}`)
        }
        if ((tools[name].inputSchema.properties.repo != null) && !(args != null ? args.repo : undefined))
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
            reply = await this.request(socket,name,args)
            if (reply)
            {
                return reply
            }
        }
        return errorResult('ked closed the connection')
    }

    bridge.prototype["request"] = function (socket, name, args)
    {
        var id

        id = this.nextId++
        return new Promise((function (resolve)
        {
            this.pending.set(id,resolve)
            return socket.write(JSON.stringify({id:id,name:name,args:((args != null ? args : {}))}) + '\n')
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
            return resolve(msg.result)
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
        var lock

        if ((this.socket != null ? this.socket.writable : undefined))
        {
            return this.socket
        }
        lock = this.findKed()
        if (!lock)
        {
            return null
        }
        return await new Promise((function (resolve)
        {
            var replies, socket

            socket = net.createConnection(lock.socket)
            socket.on('connect',(function ()
            {
                this.socket = socket
                socket.write(JSON.stringify({pid:this.pid,cwd:this.cwd}) + '\n')
                return resolve(socket)
            }).bind(this))
            socket.on('error',function ()
            {
                return resolve(null)
            })
            socket.on('close',(function ()
            {
                if (this.socket === socket)
                {
                    this.socket = null
                }
                return this.failPending()
            }).bind(this))
            replies = readline.createInterface({input:socket})
            replies.on('error',function ()
            {})
            return replies.on('line',this.onReply)
        }).bind(this))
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
        var best, bestDepth, depth, folder, lock, _367_40_

        best = null
        bestDepth = -1
        var list = _k_.list(this.locks())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            lock = list[_a_]
            depth = 0
            var list1 = _k_.list((((_367_40_=lock.folders) != null ? _367_40_ : [])))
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
        ;(this.socket != null ? this.socket.destroy() : undefined)
        return this.socket = null
    }

    return bridge
})()


kitty = (function ()
{
    function kitty (opt)
    {
        var _383_24_, _384_24_

        this["prompt"] = this["prompt"].bind(this)
        this["findWindow"] = this["findWindow"].bind(this)
        this["sockets"] = this["sockets"].bind(this)
        this.dir = ((_383_24_=(opt != null ? opt.dir : undefined)) != null ? _383_24_ : '/tmp')
        this.run = ((_384_24_=(opt != null ? opt.run : undefined)) != null ? _384_24_ : kitty.run)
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
        var guesses, osWindow, osWindows, procs, socket, tab, text, win, _413_57_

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
                        procs = ((_413_57_=win.foreground_processes) != null ? _413_57_ : [])
                        if (pid && procs.some(function (p)
                            {
                                return p.pid === pid
                            }))
                        {
                            return {socket:socket,id:win.id}
                        }
                        if (procs.some(function (p)
                            {
                                var _415_107_

                                return slash.file(((_415_107_=(p.cmdline != null ? p.cmdline[0] : undefined)) != null ? _415_107_ : '')) === 'claude'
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
coco.tools = tools
if (((globalThis.process != null ? globalThis.process.argv : undefined) != null) && import.meta.filename === process.argv[1])
{
    new bridge()
}
export default coco;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9jb2NvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FhbUIsYUFBVDtPQUFnQixZQUFoQjtPQUFzQixXQUF0QjtPQUEyQixXQUEzQjs7T0FDUyxXQUFQOztPQUNPLFlBQUE7O09BQ2Ysb0JBQUE7T0FBYyxTQUFBO09BQUcsVUFBQTtPQUFJLFNBQUE7T0FBRyxlQUFBOztBQUU1QixNQUFNO0FBRU4sU0FFSSxZQUNJLFlBQWEsc0dBQ2IsYUFDSSxLQUFNLFNBQ04sWUFDSSxVQUFVLEtBQUssU0FBVSxZQUFZLDZCQUNyQyxNQUFVLEtBQUssVUFBVSxZQUFZLHVDQUNyQyxTQUFVLEtBQUssVUFBVSxZQUFZLG1FQUN6QyxVQUFXLGNBRW5CLFVBQ0ksWUFBYSx5SkFDYixhQUNJLEtBQU0sU0FDTixZQUNJLEtBQU8sS0FBSyxTQUFTLFlBQVksOEtBQ2pDLE9BQU8sS0FBSyxRQUFRLE9BQU8sS0FBSyxVQUFVLFlBQVksb0lBQ3RELE1BQU8sS0FBSyxTQUFTLFlBQVksb0VBQ2pDLEtBQU8sS0FBSyxTQUFTLFlBQVksc0xBRTdDLGFBQ0ksWUFBYSxtTEFDYixhQUNJLEtBQU0sU0FDTixZQUNJLE9BQU8sS0FBSyxTQUFTLFlBQVkseUJBQ2pDLE1BQU8sS0FBSyxTQUFTLFlBQVksNkVBQ2pDLFNBQVMsS0FBSyxVQUFVLFlBQVksdUhBQ3hDLFVBQVcsV0FFbkIsYUFDSSxZQUFhLDRNQUNiLGFBQ0ksS0FBTSxTQUNOLFlBQ0ksVUFBVSxLQUFLLFNBQVMsWUFBWTs7QUFFcEQsdUJBQWM7O1lBQVEsVUFBVSxLQUFLLE9BQU8sS0FBSzs7O0FBQ2pELHdCQUFjOztZQUFRLFVBQVUsS0FBSyxPQUFPLEtBQUssT0FBTyxRQUFROzs7QUFFaEUsa0JBQVE7Ozs7UUFFQSxRQUFRLEtBQUssSUFBSTtlQUNqQjs7V0FDRTs7ZUFDRixJQUFJLFNBQVE7Ozs7QUFFcEIscUJBQVc7Ozs7SUFFUCxVQUFVLElBQUk7UUFDRSxJQUFJLE9BQU0sS0FBTSxJQUFJLEtBQUssSUFBSTs7UUFBN0MsV0FBVzs7WUFDVixJQUFJLEdBQUc7OztBQUVYLFFBQUQ7O0lBRUksTUFBQyxnQkFBYTthQUVkLE1BQUc7Ozs7Ozs7Ozs7Ozs7O1FBRUMsS0FBQyxpQkFBYyxjQUFBLElBQUssc0NBQU07UUFDMUIsS0FBQyxxQkFBYyxjQUFBLElBQUssMkNBQVcsUUFBUTtRQUN2QyxLQUFDLE9BQWMsY0FBQSxJQUFLO1FBQ3BCLEtBQUMsZUFBYyxjQUFBLElBQUs7UUFDcEIsS0FBQyxtQkFBYyxjQUFBLElBQUssNENBQVk7UUFDaEMsS0FBQyxjQUFrQjtRQUNuQixLQUFDLFlBQWMsV0FBVyxLQUFDLFdBQVcsU0FBUyxLQUFDLFNBQVMsWUFBWSxLQUFDLFlBQVksWUFBWSxLQUFDOzs7b0JBRW5HOztjQUVNLEdBQUcsU0FBUyxNQUFNLEtBQUMsS0FBSSxVQUFVLEtBQUssS0FBSztRQUM3QyxLQUFDLGFBQWEsTUFBTSxLQUFLLEtBQUMsT0FBTyxRQUFRO1FBQ3pDLEtBQUMsV0FBYSxNQUFNLEtBQUssS0FBQyxPQUFPLFFBQVE7UUFDekMsR0FBRyxPQUFPLEtBQUMsWUFBVyxNQUFNO1FBQzVCLEtBQUMsU0FBUyxJQUFJLGFBQWEsS0FBQztrQkFDdEIsbUJBQVMsU0FBUTs7WUFDbkIsS0FBQyxPQUFPLEtBQUssUUFBUTttQkFDckIsS0FBQyxPQUFPLE9BQU8sS0FBQyxXQUFXOztjQUM3QixLQUFDO1lBQ2lDLEtBQUM7O1lBQXJDLFlBQUksaUJBQWlCLEtBQUM7Ozs7b0JBRTFCOztxQkFFTSxHQUFHLFNBQVMsVUFBVSxLQUFDLFNBQVMsS0FBSyxXQUFVLElBQUksUUFBUSxJQUFJLFFBQVEsS0FBQyxXQUFTLEtBQUs7OztvQkFFNUYsK0JBQVk7O29CQUVILFNBQVksS0FBQzs7OztRQUNsQixLQUFDLFVBQVU7WUFDTyxLQUFDOzt5QkFBakIsS0FBQzs7OztvQkFFUDs7OztRQUVJLEtBQUM7NEJBQ2EsTUFBTSxLQUFLLEtBQUM7OztZQUF0QjtZQUNBLE9BQU87O1FBQ1gsS0FBQyxRQUFRO1lBQ3lCLEtBQUM7O1lBQW5DLEdBQUcsT0FBTyxLQUFDLFVBQVMsTUFBTTs7YUFDakIsS0FBQzs7OztRQUNWLFNBQVMsS0FBQztRQUNWLEtBQUMsU0FBUztrQkFDSixrQkFBUzs7bUJBQVksT0FBTyxNQUFNOztlQUN4QyxHQUFHLE9BQU8sS0FBQyxZQUFXLE1BQU07OztvQkFFaEMsMkJBQWM7Ozs7UUFFVixLQUFDLFFBQVEsSUFBSTtRQUNiLE9BQU8sR0FBRzs7UUFDVixPQUFPLEdBQUc7O21CQUFXLEtBQUMsUUFBUSxPQUFPOztRQUNyQyxRQUFRLFNBQVMsaUJBQWdCLE1BQU07UUFDdkMsTUFBTSxHQUFHOztlQUNULE1BQU0sR0FBRyxrQkFBUTs7bUJBQVMsS0FBQyxPQUFPLE9BQU87Ozs7b0JBRTdDLDJCQUFRLFFBQU87Ozs7OztZQUdQLE1BQU0sS0FBSyxNQUFNOztlQUNmOzs7O2FBRUgsSUFBSTs7WUFDSCxPQUFPLFVBQVMsSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJO1lBQ3BDLEtBQUMsVUFBVSxPQUFPOzs7WUFFTSxPQUFPOztZQUFuQyxLQUFDLFVBQVUsT0FBTzs7UUFDbEIsZUFBVSxLQUFDLEtBQUssSUFBSSxLQUFLLElBQUk7YUFDc0MsT0FBTzs7bUJBQTFFLE9BQU8sTUFBTSxLQUFLLFdBQVUsR0FBRyxJQUFJLEdBQUcsT0FBTyxXQUFVOzs7O29CQUUzRCx3QkFBVzs7UUFFUCxLQUFDLFlBQVksT0FBTztlQUNwQixLQUFDLFlBQVksT0FBTzs7O29CQUV4Qix5QkFBTSxNQUFLOzs7O1FBRVAsVUFBVSxLQUFDLFNBQVM7YUFDeUI7O21CQUEzQyw2QkFBNkI7O1lBQytCLEtBQUM7O1lBQS9ELGlCQUFTLFNBQVEsU0FBUSxpQkFBZ0IsZUFBQSxLQUFNLHFCQUFROzs7O3lCQUVqRCxVQUFTLGVBQUE7O2VBQ1Q7O21CQUNGLFlBQVksSUFBSTs7OztvQkFJeEIsb0JBQVEsT0FBTzs7UUFBUjtRQUFPOztlQUVWLEtBQUssR0FBRyxjQUFjLEtBQUM7OztvQkFFM0I7O1FBRUksS0FBSyxlQUFlLGNBQWMsS0FBQztlQUNuQyxLQUFDLFFBQVE7OztvQkFFYiw2QkFBVSxLQUFJOzs7O1FBRVYsYUFBUSxLQUFDLE1BQU0sT0FBTyxJQUFJLE9BQU8sUUFBUSxJQUFJLEtBQUMsV0FBVzthQUNFOzttQkFBM0QsS0FBSyxLQUFLLFdBQVUsTUFBTTs7OztvQkFFOUI7Ozs7UUFFSSxRQUFPLEtBQUMsZ0JBQUQsS0FBQyxNQUFPO3NCQUNDOzttQkFBZDs7UUFDRixPQUFPLEtBQUMsTUFBTSxFQUFFO3VCQUNQOztZQUNMLE9BQU8sS0FBSyxHQUFHLEdBQUcsS0FBSyxHQUFHLGFBQVMsT0FBTSxhQUFTLE9BQU07Ozs7WUFFeEQsTUFBTSxLQUFDLE1BQU07WUFDYixPQUFPLElBQUksR0FBRyxJQUFJLEdBQUcsSUFBSSxHQUFHLElBQUk7O1VBQ25DLFVBQVUsV0FBVyxTQUFTO1FBQy9CLFNBQVEsY0FBYSxhQUFhLFlBQVUsU0FBUyxZQUFVLEtBQUssVUFBUTtRQUM1RSxPQUFPO1lBQ3FDLEtBQUMsYUFBYyxLQUFLLFdBQVcsS0FBQyxZQUFZOztZQUF4RixPQUFPLEtBQUssTUFBTSxLQUFDLFVBQVUsU0FBUzs7bUJBQ2xDLFNBQVM7OztvQkFJakIsK0JBQVk7Ozs7UUFFUixPQUFPLEtBQUs7YUFDaUMsR0FBRyxXQUFXOzttQkFBekQsNkJBQTZCOztjQUM3QixLQUFDLEtBQUssU0FBUztRQUNqQixRQUFRLEtBQUMsTUFBTSxFQUFFO1FBQ2pCLElBQUksS0FBSyxJQUFJLEtBQUssZ0JBQUssS0FBSywyQkFBTyxNQUFLLEVBQUUsR0FBRyxNQUFNLFNBQVM7UUFDNUQsS0FBQyxNQUFNLGFBQWEsRUFBRSxLQUFJLE9BQU87YUFDOUIsS0FBSzs7WUFDSixPQUFPLEtBQUssSUFBSSxLQUFLLElBQUksS0FBSyxVQUFVLEVBQUUsR0FBRyxNQUFNLFNBQVM7WUFDNUQsS0FBQyxNQUFNLGdCQUFnQixFQUFFLEVBQUUsS0FBSyxXQUFXLE1BQU0sT0FBTzs7OztZQUV4RCxLQUFDLE1BQU07O2VBQ1gsdUJBQXVCLFFBQVEsSUFBSTs7O29CQUV2Qyw2QkFBVTs7OztRQUVOLGNBQVMsS0FBQyxLQUFLLGFBQVksSUFBSSxLQUFLLElBQUksTUFBTSxLQUFLLE1BQU0sS0FBSyxLQUFLLEtBQUssSUFBSSxLQUFLO1lBQ3BELE1BQU07O21CQUFqQyxZQUFZLE1BQU07O3NCQUNlLE1BQU07O21CQUF2QyxXQUFXOztlQUNiLHdCQUF3QixNQUFNLE1BQU0sb0JBQW9CLE1BQU0sTUFBTSxjQUFLOztzQkFBUyxFQUFFLFVBQVUsRUFBRTtXQUFRLEtBQUs7OztvQkFFakgsMEJBQWE7Ozs7c0JBRXlCLEtBQUs7O21CQUFyQyxZQUFZOztRQUNkLEtBQUssS0FBSyxVQUFVLEtBQUssT0FBTSxxQkFBYyxLQUFLLFNBQVEsS0FBSyxNQUFLLEtBQUssS0FBSyxLQUFLLHFCQUFTLEtBQUssK0JBQVU7ZUFDM0csV0FBVzs7O29CQUVmLDZCQUFVOzs7O2FBRWtDLEtBQUM7O21CQUF2QyxZQUFZOztRQUNkLGtCQUFPLEtBQUssZ0NBQVcsS0FBQyxnQkFBRCxLQUFDLE1BQU87c0JBQ0U7O21CQUEvQixZQUFZOztZQUM4QixNQUFNLElBQUksVUFBUzs7bUJBQTdELGdDQUFnQzs7UUFDbEMsYUFBUSxLQUFDLGNBQWM7Y0FDc0I7O21CQUEzQyw2QkFBNkI7O1FBQy9CLE9BQU8sTUFBTSxNQUFNLE1BQUssS0FBSyxPQUFNO3NCQUNVOzttQkFBM0MsMkJBQTJCOztlQUM3QixXQUFXLEtBQUssY0FBSzs7c0JBQVcsSUFBSSxJQUFFLEtBQUssSUFBSSxJQUFFLEtBQUssSUFBSSxRQUFRLElBQUk7V0FBTyxLQUFLOzs7b0JBRXRGLGtDQUFlOztZQUVXLFVBQVEsS0FBQyxnQkFBRCxLQUFDLE1BQU8sOEJBQWtCLEtBQUMsTUFBTTs7bUJBQTdELEtBQUMsTUFBTTs7Ozt5QkFFSCxHQUFHLFNBQVMsU0FBUyxLQUFLOztlQUMxQjs7bUJBQ0Y7Ozs7V0F4S1g7Ozs7QUEwS0EsVUFBRDs7YUFFSSxRQUFHOzs7Ozs7Ozs7Ozs7O1FBRUMsS0FBQyxrQkFBVSxjQUFBLElBQUssdUNBQU07UUFDdEIsS0FBQyxrQkFBVSxjQUFBLElBQUssdUNBQU0sUUFBUTtRQUM5QixLQUFDLGtCQUFVLGNBQUEsSUFBSyx1Q0FBTSxRQUFRO1FBQzlCLEtBQUMsb0JBQVUsY0FBQSxJQUFLLHlDQUFRLFFBQVE7UUFDaEMsS0FBQyxxQkFBVSxjQUFBLElBQUssMENBQVMsUUFBUTtRQUNqQyxLQUFDLFNBQVU7UUFDWCxLQUFDLGNBQWM7UUFDZixLQUFDLFNBQVU7UUFFWCxRQUFRLFNBQVMsaUJBQWdCLE1BQU0sS0FBQztRQUN4QyxNQUFNLEdBQUcsa0JBQVM7O2dCQUE0QixLQUFLOzt1QkFBeEIsS0FBQyxVQUFVOzs7UUFDdEMsTUFBTSxHQUFHOzttQkFBVyxLQUFDOzs7O3NCQUV6QixvQkFBTzs7ZUFBTyxLQUFDLE9BQU8sTUFBTSxLQUFLLFVBQVUsT0FBTzs7O3NCQUVsRCw4QkFBVzs7Ozs7O1lBR0gsTUFBTSxLQUFLLE1BQU07O2VBQ2Y7O1lBQ0YsS0FBQyxPQUFNLFFBQVEsTUFBTSxHQUFHLEtBQUssT0FBTyxLQUFLLE9BQU8sUUFBUTs7O2NBRW5ELElBQUk7Ozs7UUFDYixvQkFBUyxJQUFJO1lBQ1YsSUFBSSxXQUFVOztZQUNiLGVBQVUsS0FBQyxLQUFLLE9BQU8sS0FBSyxPQUFPOzs7O1lBRW5DLFNBQVMsS0FBQyxPQUFPLElBQUksT0FBTzs7YUFDN0I7O21CQUNDLEtBQUMsT0FBTSxRQUFRLE1BQU0sR0FBRyxJQUFJLEdBQUcsT0FBTzs7OzttQkFFdEMsS0FBQyxPQUFNLFFBQVEsTUFBTSxHQUFHLElBQUksR0FBRyxPQUFPLEtBQUssT0FBTyw2QkFBNkIsSUFBSTs7OztzQkFFM0YscUJBQVEsUUFBTzs7OztnQkFFSjs7aUJBQ0g7d0JBQWlCLDRCQUFpQixPQUFPLHNDQUFrQixlQUFjLGNBQWMsVUFBVSxZQUFZLEtBQUssTUFBTSxRQUFROztpQkFDaEk7OztpQkFDQTt3QkFBaUIsTUFBTSxPQUFPLEtBQUssT0FBTyxjQUFLOzsyQkFBUyxPQUFPLFFBQVEsS0FBSyxNQUFNLE1BQU07Ozs7O2VBQzVGOzs7c0JBRUoseUJBQU0sTUFBSzs7OzthQUVzQyxNQUFNOzttQkFBakQsNkJBQTZCOzthQUNVLE1BQU0sTUFBTSxZQUFZLFdBQVcsbUJBQWMsZUFBQSxLQUFNOztZQUFoRyxPQUFPLE9BQU8sUUFBUSxLQUFLLEtBQUMsS0FBSzs7YUFDN0IsVUFBVyxhQUFJOztZQUNmLGVBQVUsS0FBQztpQkFDK0I7O3VCQUF4QyxZQUFZOztZQUNkLGNBQVMsS0FBQyxRQUFRLE9BQU8sS0FBSztnQkFDbkI7O3VCQUFUOzs7ZUFDTixZQUFZOzs7c0JBRWhCLHNCQUFTLFFBQU8sTUFBSzs7OztRQUVqQixLQUFLLEtBQUM7bUJBQ0YsbUJBQVM7O1lBQ1QsS0FBQyxRQUFRLElBQUksR0FBRzttQkFDaEIsT0FBTyxNQUFNLEtBQUssV0FBVSxHQUFHLEdBQUcsS0FBSyxLQUFLLE9BQU0sZUFBQSxnQkFBYzs7OztzQkFFeEUsc0JBQVM7Ozs7OztZQUdELE1BQU0sS0FBSyxNQUFNOztlQUNmOzs7O1lBRUgsVUFBVSxLQUFDLFFBQVEsSUFBSSxJQUFJOztZQUMxQixLQUFDLFFBQVEsT0FBTyxJQUFJO21CQUNwQixRQUFRLElBQUk7Ozs7c0JBRXBCOzs7OzRCQUVtQixNQUFNLEtBQUssS0FBQyxRQUFROzs7WUFBL0I7WUFDQSxRQUFROztlQUNaLEtBQUMsUUFBUTs7O3NCQUViOzs7O2FBRWlCLEtBQUMsaUJBQUQsS0FBQyxPQUFROzttQkFBcEIsS0FBQzs7UUFDSCxPQUFPLEtBQUM7YUFDTTs7bUJBQVo7O3lCQUNJLG1CQUFTOzs7O1lBQ1gsU0FBUyxJQUFJLGlCQUFpQixLQUFLO1lBQ25DLE9BQU8sR0FBRzs7Z0JBQ04sS0FBQyxTQUFTO2dCQUNWLE9BQU8sTUFBTSxLQUFLLFdBQVUsSUFBSSxLQUFDLElBQUksSUFBSSxLQUFDLFFBQU87dUJBQ2pELFFBQVE7O1lBQ1osT0FBTyxHQUFHOzt1QkFBVyxRQUFROztZQUM3QixPQUFPLEdBQUc7O29CQUNZLEtBQUMsV0FBVTs7b0JBQTdCLEtBQUMsU0FBUzs7dUJBQ1YsS0FBQzs7WUFDTCxVQUFVLFNBQVMsaUJBQWdCLE1BQU07WUFDekMsUUFBUSxHQUFHOzttQkFDWCxRQUFRLEdBQUcsT0FBTyxLQUFDOzs7O3NCQUUzQjs7OzthQUVnQixHQUFHLFdBQVcsS0FBQzs7OztRQUMzQjs0QkFDWSxHQUFHLFlBQVksS0FBQzs7O1lBQXhCO2lCQUNnQixLQUFLLFNBQVM7O2dCQUE5Qjs7WUFDQSxPQUFPLE1BQU0sS0FBSyxLQUFDLElBQUk7OztnQkFFbkIsT0FBTyxLQUFLLE1BQU0sR0FBRyxhQUFhLEtBQUs7O21CQUNyQzs7Z0JBQ0Y7O2lCQUNZLEtBQUssUUFBVyxNQUFNLEtBQUs7O2dCQUEzQzs7WUFDQSxLQUFLLFNBQVMsTUFBTSxLQUFLLEtBQUMsT0FBTyxLQUFLO1lBQ3RDLEtBQUssUUFBUyxHQUFHLFNBQVMsTUFBTTtZQUNoQyxNQUFNLEtBQUs7O2VBQ2Y7OztzQkFFSjs7OztRQUVJLE9BQU87UUFDUCxZQUFZOzRCQUNBLEtBQUM7OztZQUFUO1lBQ0EsUUFBUTs2Q0FDTyxLQUFLOzs7Z0JBQWhCO29CQUN5QyxLQUFDLFFBQU8sVUFBVSxLQUFDLElBQUksV0FBVyxTQUFTOztvQkFBcEYsUUFBUSxLQUFLLElBQUksTUFBTSxPQUFPOzs7Z0JBQy9CLFFBQVEsY0FBYyxVQUFTLGFBQWMsS0FBSyxRQUFRLEtBQUs7O2dCQUM5RCxPQUFPO2dCQUNQLFlBQVk7OztlQUNwQjs7O3NCQUVKOztVQUVJLEtBQUMsaUJBQUQsS0FBQyxPQUFRO2VBQ1QsS0FBQyxTQUFTOzs7V0FuSWpCOzs7O0FBcUlBLFNBQUQ7O2FBRUksT0FBRzs7Ozs7OztRQUVDLEtBQUMsa0JBQU0sY0FBQSxJQUFLLHVDQUFNO1FBQ2xCLEtBQUMsa0JBQU0sY0FBQSxJQUFLLHVDQUFNLE1BQU07OztJQUU1QixPQUFDLGtCQUFLLE1BQUs7O21CQUVILGtCQUFTOzs7O1lBQ1QsUUFBUSxjQUFjLFNBQVMsU0FBUyxLQUFLLE9BQU8sT0FBTyxRQUFRLGdCQUFPLEtBQUk7O3VCQUFXLFVBQVMsTUFBTSxPQUFPOzttQkFDL0csTUFBTSxNQUFNLEtBQUksZ0JBQUEsUUFBUTs7OztxQkFFaEM7Ozs7OztZQUdRLFFBQVEsR0FBRyxZQUFZLEtBQUMsS0FBSyxpQkFBUTs7dUJBQVMsY0FBYyxLQUFLO2VBQU07bUJBQ3ZFLE1BQU0sZUFBSzs7K0JBQWlCLE1BQU0sS0FBSyxLQUFDLElBQUk7OztlQUMxQzs7Ozs7O3FCQUdWLCtCQUFZOzs7O1FBRVI7NEJBQ2MsS0FBQzs7O1lBQVg7WUFDQSxhQUFRLEtBQUMsS0FBSyxPQUFPLE9BQU87aUJBQ1o7O2dCQUFoQjs7OztnQkFFSSxZQUFZLEtBQUssTUFBTTs7bUJBQ3JCOztnQkFDRjs7aUNBQ1k7OztnQkFBWjtxQ0FDVyxTQUFTOzs7b0JBQWhCO3lDQUNXLElBQUk7Ozt3QkFBWDt3QkFDQSxtQkFBUSxJQUFJOzRCQUNpQixPQUFRLE1BQU0sZUFBTTs7dUNBQU0sRUFBRSxRQUFPOzs7b0NBQTlELE9BQU8sT0FBTyxHQUFHLElBQUk7OzRCQUNpQixNQUFNLGVBQU07Ozs7dUNBQU0sTUFBTSxrQkFBSyxFQUFFLGtCQUFGLEVBQUUsUUFBUyx1Q0FBSyxTQUFPOzs7NEJBQTVGLFFBQVEsTUFBSyxPQUFPLE9BQU8sR0FBRyxJQUFJOzs7Ozs7Z0JBQ2xELFFBQVEsV0FBVSxJQUFJLFFBQVEsS0FBSzs7O3FCQUV2QywyQkFBUSxLQUFJOzs7O1FBRVIsWUFBTyxLQUFDLFlBQVcsY0FBQSxJQUFLO2FBQ1Q7O21CQUFiOztRQUNGLGNBQWMsSUFBSTtjQUNoQixLQUFDLEtBQUssT0FBTyxJQUFJLE9BQU8sWUFBWSxVQUFVLE1BQU0sVUFBVSxvQkFBb0IsVUFBVTthQUM3QixjQUFBLElBQUs7O2tCQUFwRSxLQUFDLEtBQUssT0FBTyxJQUFJLE9BQU8sV0FBVyxVQUFVLE1BQU07O2VBQ3JEOzs7V0E5Q1A7OztBQWdERCxLQUFLLFNBQVM7QUFDZCxLQUFLLFFBQVM7QUFDZCxLQUFLLFFBQVM7QUFFYjs7UUFDTzs7ZUFFRCJ9
