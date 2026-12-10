var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, last: function (o) {return o != null ? o.length ? o[o.length-1] : undefined : o}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var alive, bridge, coco, DIR, errorResult, kitty, lineLabel, lineSpan, textResult, tools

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
tools = {revealFile:{description:'open a file in ked, the editor the user looks at, and show a line. use it to point the user at code',inputSchema:{type:'object',properties:{filePath:{type:'string',description:'absolute path of the file'},line:{type:'integer',description:'1-based line, the cursor goes there'},endLine:{type:'integer',description:'1-based last line, the lines from line to endLine are selected'}},required:['filePath']}},showDiff:{description:'show a git diff side by side in a new ked tab. answers with the files it shows. use it when the user wants to see changes, a commit or several commits',inputSchema:{type:'object',properties:{rev:{type:'string',description:'a commit (HEAD, a hash) or a range base..head, HEAD~3..HEAD is the last 3 commits as one diff. without rev the uncommitted changes of the working tree, new files included'},paths:{type:'array',items:{type:'string'},description:'git pathspecs that limit the diff: files, directories, patterns like *.kode. without paths the generated *.js files are left out'},repo:{type:'string',description:'a path in the git repo, claude\'s working directory when missing'},tab:{type:'string',description:'the name of the tab. a named tab stays until the user closes it, showing a diff with the same tab name updates that tab in place. without tab the name is derived from the diff'}}}},showMessage:{description:'show a message in the title of ked. it stays until the user clicks it, with a body the click opens the body in a new tab. use it to tell the user something without interrupting',inputSchema:{type:'object',properties:{title:{type:'string',description:'the message, one line'},body:{type:'string',description:'optional longer text, shown in a new tab when the user clicks the message'},timeout:{type:'integer',description:'optional milliseconds after which the message clears itself. without it the message stays until the user clicks it'}},required:['title']}},diagnostics:{description:'the fishy smells of a kode file: the style problems ked marks in the code, one per line as line:column rule message. reads the unsaved text when the file is open in ked. use it after editing kode files',inputSchema:{type:'object',properties:{filePath:{type:'string',description:'absolute path of a .kode file, the file open in ked when missing'}}}},queryFilesOpenedInKed:{description:'what the user has open in ked: the current file with the cursor line, the selected lines and their text, and whether it has unsaved changes. use it to see what the user looks at or refers to, like "this function" or "the selection"',inputSchema:{type:'object',properties:{includeUnsavedChanges:{type:'boolean',description:'include a unified diff of each buffer with unsaved changes against its file on disk'},includeTabs:{type:'boolean',description:'include the tabs: parked files, diff tabs and message tabs'}}}}}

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

lineLabel = function (rng)
{
    var lineEnd, lineStart

    ;[lineStart,lineEnd] = lineSpan(rng)
    return (lineStart === lineEnd ? `${lineStart + 1}` : `${lineStart + 1}-${lineEnd + 1}`)
}

coco = (function ()
{
    coco["NOT_RUNNING"] = 'coco is not running'
    function coco (opt)
    {
        var _95_32_, _96_36_, _99_34_

        this["diagnosedText"] = this["diagnosedText"].bind(this)
        this["unsavedDiff"] = this["unsavedDiff"].bind(this)
        this["tabLine"] = this["tabLine"].bind(this)
        this["currentLine"] = this["currentLine"].bind(this)
        this["queryFiles"] = this["queryFiles"].bind(this)
        this["diagnose"] = this["diagnose"].bind(this)
        this["showMessage"] = this["showMessage"].bind(this)
        this["showDiff"] = this["showDiff"].bind(this)
        this["revealFile"] = this["revealFile"].bind(this)
        this["relPath"] = this["relPath"].bind(this)
        this["onPrompt"] = this["onPrompt"].bind(this)
        this["call"] = this["call"].bind(this)
        this["useClaude"] = this["useClaude"].bind(this)
        this["onLine"] = this["onLine"].bind(this)
        this["onConnection"] = this["onConnection"].bind(this)
        this.dir = ((_95_32_=(opt != null ? opt.dir : undefined)) != null ? _95_32_ : DIR)
        this.folders = ((_96_36_=(opt != null ? opt.folders : undefined)) != null ? _96_36_ : [process.cwd()])
        this.log = (opt != null ? opt.log : undefined)
        this.diagnostics = (opt != null ? opt.diagnostics : undefined)
        this.kitty = ((_99_34_=(opt != null ? opt.kitty : undefined)) != null ? _99_34_ : new kitty)
        this.clients = new Set
        this.handlers = {revealFile:this.revealFile,showDiff:this.showDiff,showMessage:this.showMessage,diagnostics:this.diagnose,queryFilesOpenedInKed:this.queryFiles}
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
        var file, pos, rng, rngs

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
        return `@${this.relPath(file)}#L${lineLabel(rng)} `
    }

    coco.prototype["relPath"] = function (file)
    {
        if (this.claudeCwd && file.startsWith(this.claudeCwd + '/'))
        {
            return file.slice(this.claudeCwd.length + 1)
        }
        return file
    }

    coco.prototype["revealFile"] = async function (args)
    {
        var lines, path, upto, y, _218_41_

        path = args.filePath
        if (!fs.existsSync(path))
        {
            return errorResult(`no such file: ${path}`)
        }
        await this.host.openFile(path)
        lines = this.state.s.lines
        y = Math.min(Math.max((((_218_41_=args.line) != null ? _218_41_ : 1)) - 1,0),lines.length - 1)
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
        var _237_113_

        if (_k_.empty(args.title))
        {
            return errorResult('no title')
        }
        post.emit('message',args.title,{symbol:((!_k_.empty((args.body)) ? '' : '☻')),body:args.body,timeout:(((_237_113_=args.timeout) != null ? _237_113_ : 0))})
        return textResult('message shown')
    }

    coco.prototype["diagnose"] = async function (args)
    {
        var hits, path, text, _243_29_

        if (!this.diagnostics)
        {
            return errorResult('fishy.ipc is off')
        }
        path = ((_243_29_=args.filePath) != null ? _243_29_ : (this.state != null ? this.state.currentFile() : undefined))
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

    coco.prototype["queryFiles"] = async function (args)
    {
        var blocks, diff, file, head, tab, tabs

        tabs = this.host.title.titletabs
        head = [this.currentLine(tabs.active)]
        if (args.includeTabs)
        {
            var list = _k_.list(tabs.tabs)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                tab = list[_a_]
                head.push(`tab      ${this.tabLine(tab,tabs.isDirty(tab))}`)
            }
        }
        blocks = [head.join('\n')]
        if (!tabs.active && !_k_.empty(this.state.s.selections))
        {
            blocks.push(`selected text:\n${this.state.textOfSelection()}`)
        }
        if (args.includeUnsavedChanges)
        {
            file = this.state.currentFile()
            if (!tabs.active && !_k_.empty((file)) && this.state.isDirty())
            {
                diff = await this.unsavedDiff(file,this.state.getText())
                blocks.push(diff)
            }
            var list1 = _k_.list(tabs.tabs)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                tab = list1[_b_]
                if (!tab.file || !tabs.isDirty(tab))
                {
                    continue
                }
                diff = await this.unsavedDiff(tab.file,kseg.str(tab.state.s.lines))
                blocks.push(diff)
            }
        }
        return textResult(blocks.filter(function (block)
        {
            return !_k_.empty(block)
        }).join('\n\n'))
    }

    coco.prototype["currentLine"] = function (active)
    {
        var file, parts, spans

        if (active)
        {
            return `current  ${this.tabLine(active,false)}`
        }
        file = this.state.currentFile()
        parts = [`current  ${(!_k_.empty((file)) ? this.relPath(file) : 'untitled')}`]
        if (!_k_.empty(file))
        {
            parts.push(`line ${this.state.mainCursor()[1] + 1}`)
        }
        spans = this.state.s.selections.map(lineLabel)
        if (!_k_.empty(spans))
        {
            parts.push(`selected ${spans.join(' ')}`)
        }
        if (this.state.isDirty())
        {
            parts.push('unsaved')
        }
        return parts.join('  ')
    }

    coco.prototype["tabLine"] = function (tab, dirty)
    {
        var line

        if (tab.kind === 'diff')
        {
            line = `diff ${tab.label}  ${slash.tilde(tab.dir)}`
        }
        else if (tab.file)
        {
            line = this.relPath(tab.file)
        }
        else if (tab.label)
        {
            line = `message ${tab.label}`
        }
        else
        {
            line = 'untitled'
        }
        return (dirty ? `${line}  unsaved` : line)
    }

    coco.prototype["unsavedDiff"] = async function (file, text)
    {
        var old, rel

        rel = this.relPath(file)
        old = (fs.existsSync(file) ? file : '/dev/null')
        return await new Promise(function (resolve)
        {
            var child

            child = child_process.execFile('diff',['-u','--label',rel,'--label',`${rel} (unsaved)`,old,'-'],function (err, stdout)
            {
                return resolve(((stdout != null ? stdout : '')).replace(/\n$/,''))
            })
            return child.stdin.end(text)
        })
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
        var lines, _316_28_, _317_28_, _318_28_, _319_30_, _320_31_

        this["close"] = this["close"].bind(this)
        this["findKed"] = this["findKed"].bind(this)
        this["locks"] = this["locks"].bind(this)
        this["connect"] = this["connect"].bind(this)
        this["failPending"] = this["failPending"].bind(this)
        this["onReply"] = this["onReply"].bind(this)
        this["call"] = this["call"].bind(this)
        this["onRequest"] = this["onRequest"].bind(this)
        this["write"] = this["write"].bind(this)
        this.dir = ((_316_28_=(opt != null ? opt.dir : undefined)) != null ? _316_28_ : DIR)
        this.cwd = ((_317_28_=(opt != null ? opt.cwd : undefined)) != null ? _317_28_ : process.cwd())
        this.pid = ((_318_28_=(opt != null ? opt.pid : undefined)) != null ? _318_28_ : process.ppid)
        this.input = ((_319_30_=(opt != null ? opt.input : undefined)) != null ? _319_30_ : process.stdin)
        this.output = ((_320_31_=(opt != null ? opt.output : undefined)) != null ? _320_31_ : process.stdout)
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
        var msg, params, result, _339_28_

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
        params = ((_339_28_=msg.params) != null ? _339_28_ : {})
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
        var _352_69_

        switch (method)
        {
            case 'initialize':
                return {protocolVersion:(((_352_69_=params.protocolVersion) != null ? _352_69_ : '2025-03-26')),capabilities:{tools:{}},serverInfo:{name:'ked',version:'1.0'}}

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
        var best, bestDepth, depth, folder, lock, _433_40_

        best = null
        bestDepth = -1
        var list = _k_.list(this.locks())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            lock = list[_a_]
            depth = 0
            var list1 = _k_.list((((_433_40_=lock.folders) != null ? _433_40_ : [])))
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
        var _449_24_, _450_24_

        this["prompt"] = this["prompt"].bind(this)
        this["findWindow"] = this["findWindow"].bind(this)
        this["sockets"] = this["sockets"].bind(this)
        this.dir = ((_449_24_=(opt != null ? opt.dir : undefined)) != null ? _449_24_ : '/tmp')
        this.run = ((_450_24_=(opt != null ? opt.run : undefined)) != null ? _450_24_ : kitty.run)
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
        var guesses, osWindow, osWindows, procs, socket, tab, text, win, _479_57_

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
                        procs = ((_479_57_=win.foreground_processes) != null ? _479_57_ : [])
                        if (pid && procs.some(function (p)
                            {
                                return p.pid === pid
                            }))
                        {
                            return {socket:socket,id:win.id}
                        }
                        if (procs.some(function (p)
                            {
                                var _481_107_

                                return slash.file(((_481_107_=(p.cmdline != null ? p.cmdline[0] : undefined)) != null ? _481_107_ : '')) === 'claude'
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9jb2NvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FhbUIsYUFBVDtPQUFnQixZQUFoQjtPQUFzQixXQUF0QjtPQUEyQixXQUEzQjs7T0FDUyxXQUFQOztPQUNPLFlBQUE7O09BQ2Ysb0JBQUE7T0FBYyxTQUFBO09BQUcsVUFBQTtPQUFJLFNBQUE7T0FBRyxlQUFBOztBQUU1QixNQUFNO0FBRU4sU0FFSSxZQUNJLFlBQWEsc0dBQ2IsYUFDSSxLQUFNLFNBQ04sWUFDSSxVQUFVLEtBQUssU0FBVSxZQUFZLDZCQUNyQyxNQUFVLEtBQUssVUFBVSxZQUFZLHVDQUNyQyxTQUFVLEtBQUssVUFBVSxZQUFZLG1FQUN6QyxVQUFXLGNBRW5CLFVBQ0ksWUFBYSx5SkFDYixhQUNJLEtBQU0sU0FDTixZQUNJLEtBQU8sS0FBSyxTQUFTLFlBQVksOEtBQ2pDLE9BQU8sS0FBSyxRQUFRLE9BQU8sS0FBSyxVQUFVLFlBQVksb0lBQ3RELE1BQU8sS0FBSyxTQUFTLFlBQVksb0VBQ2pDLEtBQU8sS0FBSyxTQUFTLFlBQVksc0xBRTdDLGFBQ0ksWUFBYSxtTEFDYixhQUNJLEtBQU0sU0FDTixZQUNJLE9BQU8sS0FBSyxTQUFTLFlBQVkseUJBQ2pDLE1BQU8sS0FBSyxTQUFTLFlBQVksNkVBQ2pDLFNBQVMsS0FBSyxVQUFVLFlBQVksdUhBQ3hDLFVBQVcsV0FFbkIsYUFDSSxZQUFhLDRNQUNiLGFBQ0ksS0FBTSxTQUNOLFlBQ0ksVUFBVSxLQUFLLFNBQVMsWUFBWSx1RUFFaEQsdUJBQ0ksWUFBYSwwT0FDYixhQUNJLEtBQU0sU0FDTixZQUNJLHVCQUF1QixLQUFLLFVBQVUsWUFBWSx1RkFDbEQsYUFBdUIsS0FBSyxVQUFVLFlBQVk7O0FBRWxFLHVCQUFjOztZQUFRLFVBQVUsS0FBSyxPQUFPLEtBQUs7OztBQUNqRCx3QkFBYzs7WUFBUSxVQUFVLEtBQUssT0FBTyxLQUFLLE9BQU8sUUFBUTs7O0FBRWhFLGtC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
