var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, last: function (o) {return o != null ? o.length ? o[o.length-1] : undefined : o}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var alive, bridge, coco, DIR, errorResult, kitty, lineLabel, lineSpan, textResult, toolList, tools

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
tools = {revealFile:{description:'open a file in ked, the editor the user looks at, and show a line. use it to point the user at code',inputSchema:{type:'object',properties:{filePath:{type:'string',description:'absolute path of the file'},line:{type:'integer',description:'1-based line, the cursor goes there'},endLine:{type:'integer',description:'1-based last line, the lines from line to endLine are selected'}},required:['filePath']}},showDiff:{description:'show a git diff side by side in a new ked tab. answers with the files it shows. use it when the user wants to see changes, a commit or several commits',inputSchema:{type:'object',properties:{rev:{type:'string',description:'a commit (HEAD, a hash) or a range base..head, HEAD~3..HEAD is the last 3 commits as one diff. without rev the uncommitted changes of the working tree, new files included'},paths:{type:'array',items:{type:'string'},description:'git pathspecs that limit the diff: files, directories, patterns like *.kode. without paths the generated *.js files are left out'},repo:{type:'string',description:'a path in the git repo, claude\'s working directory when missing'},tab:{type:'string',description:'the name of the tab. a named tab stays until the user closes it, showing a diff with the same tab name updates that tab in place. without tab the name is derived from the diff'}}}},showMessage:{description:'show a message in the title of ked. it stays until the user clicks it, with a body the click opens the body in a new tab. use it to tell the user something without interrupting',inputSchema:{type:'object',properties:{title:{type:'string',description:'the message, one line'},body:{type:'string',description:'optional longer text, shown in a new tab when the user clicks the message'},timeout:{type:'integer',description:'optional milliseconds after which the message clears itself. without it the message stays until the user clicks it'}},required:['title']}},diagnostics:{description:'the fishy smells of a kode file: the style problems ked marks in the code, one per line as line:column rule message. reads the unsaved text when the file is open in ked. use it after editing kode files',inputSchema:{type:'object',properties:{filePath:{type:'string',description:'absolute path of a .kode file, the file open in ked when missing'}}}},queryFilesOpenedInKed:{description:'what the user has open in ked: the current file with the cursor line, the selected lines and their text, and whether it has unsaved changes. use it to see what the user looks at or refers to, like "this function" or "the selection"',inputSchema:{type:'object',properties:{includeUnsavedChanges:{type:'boolean',description:'include a unified diff of each buffer with unsaved changes against its file on disk'},includeTabs:{type:'boolean',description:'include the tabs: parked files, diff tabs and message tabs'}}}},noop:{description:'doesnt much',inputSchema:{type:'object',properties:{snooze:{type:'string',description:'dont wake me'}}}}}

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

toolList = function (table)
{
    return Object.keys(table).map(function (name)
    {
        return Object.assign({name:name},table[name])
    })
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
        var _105_32_, _106_36_, _109_34_, _110_34_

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
        this.dir = ((_105_32_=(opt != null ? opt.dir : undefined)) != null ? _105_32_ : DIR)
        this.folders = ((_106_36_=(opt != null ? opt.folders : undefined)) != null ? _106_36_ : [process.cwd()])
        this.log = (opt != null ? opt.log : undefined)
        this.diagnostics = (opt != null ? opt.diagnostics : undefined)
        this.kitty = ((_109_34_=(opt != null ? opt.kitty : undefined)) != null ? _109_34_ : new kitty)
        this.tools = ((_110_34_=(opt != null ? opt.tools : undefined)) != null ? _110_34_ : tools)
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
        var lines, path, upto, y, _232_41_

        path = args.filePath
        if (!fs.existsSync(path))
        {
            return errorResult(`no such file: ${path}`)
        }
        await this.host.openFile(path)
        lines = this.state.s.lines
        y = Math.min(Math.max((((_232_41_=args.line) != null ? _232_41_ : 1)) - 1,0),lines.length - 1)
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
        var _251_113_

        if (_k_.empty(args.title))
        {
            return errorResult('no title')
        }
        post.emit('message',args.title,{symbol:((!_k_.empty((args.body)) ? '' : '☻')),body:args.body,timeout:(((_251_113_=args.timeout) != null ? _251_113_ : 0))})
        return textResult('message shown')
    }

    coco.prototype["diagnose"] = async function (args)
    {
        var hits, path, text, _257_29_

        if (!this.diagnostics)
        {
            return errorResult('fishy.ipc is off')
        }
        path = ((_257_29_=args.filePath) != null ? _257_29_ : (this.state != null ? this.state.currentFile() : undefined))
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
        var lines, _330_28_, _331_28_, _332_28_, _333_30_, _334_31_, _335_32_, _336_32_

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
        this.dir = ((_330_28_=(opt != null ? opt.dir : undefined)) != null ? _330_28_ : DIR)
        this.cwd = ((_331_28_=(opt != null ? opt.cwd : undefined)) != null ? _331_28_ : process.cwd())
        this.pid = ((_332_28_=(opt != null ? opt.pid : undefined)) != null ? _332_28_ : process.ppid)
        this.input = ((_333_30_=(opt != null ? opt.input : undefined)) != null ? _333_30_ : process.stdin)
        this.output = ((_334_31_=(opt != null ? opt.output : undefined)) != null ? _334_31_ : process.stdout)
        this.retryMs = ((_335_32_=(opt != null ? opt.retryMs : undefined)) != null ? _335_32_ : 300)
        this.retries = ((_336_32_=(opt != null ? opt.retries : undefined)) != null ? _336_32_ : 30)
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
        var msg, params, result, _358_28_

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
        params = ((_358_28_=msg.params) != null ? _358_28_ : {})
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
        var _375_69_

        switch (method)
        {
            case 'initialize':
                return {protocolVersion:(((_375_69_=params.protocolVersion) != null ? _375_69_ : '2025-03-26')),capabilities:{tools:{listChanged:true}},serverInfo:{name:'ked',version:'1.0'}}

            case 'ping':
                return {}

        }

        return null
    }

    bridge.prototype["toolList"] = function ()
    {
        var _379_27_

        return ((_379_27_=this.kedTools) != null ? _379_27_ : toolList(tools))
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
        var attempt, reply, schema, socket, _390_68_, _390_80_

        schema = this.toolList().find(function (tool)
        {
            return tool.name === name
        })
        if (((schema != null ? (_390_68_=schema.inputSchema) != null ? (_390_80_=_390_68_.properties) != null ? _390_80_.repo : undefined : undefined : undefined) != null) && !(args != null ? args.repo : undefined))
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
        var socket, _424_20_

        if ((this.socket != null ? this.socket.writable : undefined))
        {
            return this.socket
        }
        this.connecting = ((_424_20_=this.connecting) != null ? _424_20_ : this.open())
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
        var best, bestDepth, depth, folder, lock, _490_40_

        best = null
        bestDepth = -1
        var list = _k_.list(this.locks())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            lock = list[_a_]
            depth = 0
            var list1 = _k_.list((((_490_40_=lock.folders) != null ? _490_40_ : [])))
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
        var _508_24_, _509_24_

        this["prompt"] = this["prompt"].bind(this)
        this["findWindow"] = this["findWindow"].bind(this)
        this["sockets"] = this["sockets"].bind(this)
        this.dir = ((_508_24_=(opt != null ? opt.dir : undefined)) != null ? _508_24_ : '/tmp')
        this.run = ((_509_24_=(opt != null ? opt.run : undefined)) != null ? _509_24_ : kitty.run)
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
        var guesses, osWindow, osWindows, procs, socket, tab, text, win, _538_57_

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
                        procs = ((_538_57_=win.foreground_processes) != null ? _538_57_ : [])
                        if (pid && procs.some(function (p)
                            {
                                return p.pid === pid
                            }))
                        {
                            return {socket:socket,id:win.id}
                        }
                        if (procs.some(function (p)
                            {
                                var _540_107_

                                return slash.file(((_540_107_=(p.cmdline != null ? p.cmdline[0] : undefined)) != null ? _540_107_ : '')) === 'claude'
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9jb2NvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FhbUIsYUFBVDtPQUFnQixZQUFoQjtPQUFzQixXQUF0QjtPQUEyQixXQUEzQjs7T0FDUyxXQUFQOztPQUNPLFlBQUE7O09BQ2Ysb0JBQUE7T0FBYyxTQUFBO09BQUcsVUFBQTtPQUFJLFNBQUE7T0FBRyxlQUFBOztBQUU1QixNQUFNO0FBRU4sU0FFSSxZQUNJLFlBQWEsc0dBQ2IsYUFDSSxLQUFNLFNBQ04sWUFDSSxVQUFVLEtBQUssU0FBVSxZQUFZLDZCQUNyQyxNQUFVLEtBQUssVUFBVSxZQUFZLHVDQUNyQyxTQUFVLEtBQUssVUFBVSxZQUFZLG1FQUN6QyxVQUFXLGNBRW5CLFVBQ0ksWUFBYSx5SkFDYixhQUNJLEtBQU0sU0FDTixZQUNJLEtBQU8sS0FBSyxTQUFTLFlBQVksOEtBQ2pDLE9BQU8sS0FBSyxRQUFRLE9BQU8sS0FBSyxVQUFVLFlBQVksb0lBQ3RELE1BQU8sS0FBSyxTQUFTLFlBQVksb0VBQ2pDLEtBQU8sS0FBSyxTQUFTLFlBQVksc0xBRTdDLGFBQ0ksWUFBYSxtTEFDYixhQUNJLEtBQU0sU0FDTixZQUNJLE9BQU8sS0FBSyxTQUFTLFlBQVkseUJBQ2pDLE1BQU8sS0FBSyxTQUFTLFlBQVksNkVBQ2pDLFNBQVMsS0FBSyxVQUFVLFlBQVksdUhBQ3hDLFVBQVcsV0FFbkIsYUFDSSxZQUFhLDRNQUNiLGFBQ0ksS0FBTSxTQUNOLFlBQ0ksVUFBVSxLQUFLLFNBQVMsWUFBWSx1RUFFaEQsdUJBQ0ksWUFBYSwwT0FDYixhQUNJLEtBQU0sU0FDTixZQUNJLHVCQUF1QixLQUFLLFVBQVUsWUFBWSx1RkFDbEQsYUFBdUIsS0FBSyxVQUFVLFlBQVksaUVBRTlELE1BQ0ksWUFBYSxjQUNiLGFBQ0ksS0FBTSxTQUNOLFlBQ0ksUUFBUSxLQUFLLFNBQVMsWUFBWTs7QUFHbEQsdUJBQWM7O1lBQVEsVUFBVSxLQUFLLE9BQU8sS0FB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
