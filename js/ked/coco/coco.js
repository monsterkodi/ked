var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}}

var coco

import kxk from "../../kxk.js"
let slash = kxk.slash
let post = kxk.post
let nfs = kxk.nfs

import kedbridge from "./kedbridge.js"
import kitty from "./kitty.js"
import kedmcp from "./kedmcp.js"
import sessions from "./sessions.js"
import status from "./status.js"

import fs from "fs"
import net from "net"
import readline from "readline"


coco = (function ()
{
    coco["REPLAY"] = 200
    function coco (opt)
    {
        var _29_32_, _30_36_, _32_34_, _33_34_, _35_36_, _37_37_

        this["onPrompt"] = this["onPrompt"].bind(this)
        this["claudeOf"] = this["claudeOf"].bind(this)
        this["claudeInfo"] = this["claudeInfo"].bind(this)
        this["resumeSession"] = this["resumeSession"].bind(this)
        this["sessionList"] = this["sessionList"].bind(this)
        this["liveSessions"] = this["liveSessions"].bind(this)
        this["call"] = this["call"].bind(this)
        this["resumePos"] = this["resumePos"].bind(this)
        this["pollFeed"] = this["pollFeed"].bind(this)
        this["unfollow"] = this["unfollow"].bind(this)
        this["followDir"] = this["followDir"].bind(this)
        this["follow"] = this["follow"].bind(this)
        this["feeding"] = this["feeding"].bind(this)
        this["useClaude"] = this["useClaude"].bind(this)
        this["adopts"] = this["adopts"].bind(this)
        this["transcriptTime"] = this["transcriptTime"].bind(this)
        this["projectDir"] = this["projectDir"].bind(this)
        this["announce"] = this["announce"].bind(this)
        this["onToolResult"] = this["onToolResult"].bind(this)
        this["onToolCall"] = this["onToolCall"].bind(this)
        this["onSessionState"] = this["onSessionState"].bind(this)
        this["onEvent"] = this["onEvent"].bind(this)
        this["onLine"] = this["onLine"].bind(this)
        this["onConnection"] = this["onConnection"].bind(this)
        this.dir = ((_29_32_=(opt != null ? opt.dir : undefined)) != null ? _29_32_ : kedbridge.DIR)
        this.folders = ((_30_36_=(opt != null ? opt.folders : undefined)) != null ? _30_36_ : [process.cwd()])
        this.log = (opt != null ? opt.log : undefined)
        this.kitty = ((_32_34_=(opt != null ? opt.kitty : undefined)) != null ? _32_34_ : new kitty)
        this.tools = ((_33_34_=(opt != null ? opt.tools : undefined)) != null ? _33_34_ : kedmcp.schemas())
        this.projects = (opt != null ? opt.projects : undefined)
        this.claudes = ((_35_36_=(opt != null ? opt.claudes : undefined)) != null ? _35_36_ : slash.untilde('~/.claude/sessions'))
        this.resume = (opt != null ? opt.resume : undefined)
        this.children = ((_37_37_=(opt != null ? opt.children : undefined)) != null ? _37_37_ : coco.children)
        this.clients = new Set
        this.status = new status({dir:(opt != null ? opt.statusDir : undefined),log:this.log})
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
        await this.status.start()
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
        this.status.stop()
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
            socket.claude = {pid:msg.pid,cwd:msg.cwd,session:msg.session}
            if (this.adopts(socket.claude))
            {
                this.useClaude(socket.claude)
            }
            return
        }
        if (socket.claude && this.adopts(socket.claude))
        {
            this.useClaude(socket.claude)
        }
        if (msg.list)
        {
            if (!socket.destroyed)
            {
                socket.write(JSON.stringify({id:msg.id,tools:kedbridge.toolList(this.tools)}) + '\n')
            }
            return
        }
        if (msg.name === 'sendEvent')
        {
            result = this.onEvent(msg.args,socket.claude)
        }
        else
        {
            result = await this.call(msg.name,msg.args,(socket.claude != null ? socket.claude.cwd : undefined))
        }
        if (!socket.destroyed)
        {
            return socket.write(JSON.stringify({id:msg.id,result:result}) + '\n')
        }
    }

    coco["WAITING"] = {'permission prompt':'waiting for permission','input needed':'waiting for an answer'}
    coco.prototype["onEvent"] = function (args, claude)
    {
        var data, name, _118_25_

        name = (args != null ? args.event : undefined)
        if (!(_k_.isStr(name)) || _k_.empty((name)))
        {
            return kedbridge.errorResult('no event')
        }
        data = ((_118_25_=args.data) != null ? _118_25_ : {})
        if (this.log)
        {
            console.log(coco.eventLine(name,data))
        }
        post.emit('coco.event',name,data)
        switch (name)
        {
            case 'prompt.submit':
            case 'session.load':
                return this.announce(args.transcript,claude)

        }

        if (!(_k_.isStr(args.transcript)) || slash.name(args.transcript) !== this.claudeSession)
        {
            return kedbridge.textResult('not followed')
        }
        switch (name)
        {
            case 'session.state':
                this.onSessionState(data)
                break
            case 'session.append.tool_use':
                this.onToolCall(data)
                break
            case 'session.append.tool_result':
                this.onToolResult(data)
                break
        }

        return kedbridge.textResult('ok')
    }

    coco["eventLine"] = function (name, data)
    {
        var k, parts, v

        parts = [`✉ ${name}`]
        for (k in data)
        {
            v = data[k]
            if ((v != null))
            {
                parts.push(`${k}:${(_k_.isObj(v) ? JSON.stringify(v) : v)}`)
            }
        }
        return parts.join(' ')
    }

    coco.prototype["onSessionState"] = function (data)
    {
        var state, was, _142_29_, _146_50_, _146_80_

        this.live = true
        state = data.status
        was = ((_142_29_=this.claudeState) != null ? _142_29_ : 'idle')
        if (state === was)
        {
            return
        }
        this.claudeState = state
        if (was === 'idle')
        {
            post.emit('nutshell.update',{turn:'start'})
        }
        if (state === 'waiting')
        {
            kedmcp.say((((_146_50_=coco.WAITING[data.waitingFor]) != null ? _146_50_ : `waiting: ${((_146_80_=data.waitingFor) != null ? _146_80_ : 'input')}`)),true)
        }
        if (state === 'idle')
        {
            this.running = []
            post.emit('nutshell.update',{turn:'end'})
            return kedmcp.say('done',true)
        }
    }

    coco.prototype["onToolCall"] = function (data)
    {
        var _156_17_

        if (data.agent || !(_k_.isStr(data.id)) || !(_k_.isStr(data.name)) || data.name.startsWith('mcp__ked__'))
        {
            return
        }
        this.live = true
        this.running = ((_156_17_=this.running) != null ? _156_17_ : [])
        this.running.push({id:data.id,name:data.name})
        post.emit('nutshell.update',{action:sessions.toolType(data.name),tool:data.name})
        return post.emit('nutshell.update',{running:data.id,on:true,tool:data.name})
    }

    coco.prototype["onToolResult"] = function (data)
    {
        var index, last, _163_26_, _168_105_

        index = (((_163_26_=this.running) != null ? _163_26_ : [])).findIndex(function (r)
        {
            return r.id === data.id
        })
        if (index < 0)
        {
            return
        }
        this.running.splice(index,1)
        post.emit('nutshell.update',{running:data.id,on:false})
        last = this.running.slice(-1)[0]
        return post.emit('nutshell.update',{action:((last ? sessions.toolType(last.name) : null)),tool:(((_168_105_=(last != null ? last.name : undefined)) != null ? _168_105_ : null))})
    }

    coco.prototype["announce"] = function (transcript, claude)
    {
        var dir, session

        if (!(_k_.isStr(transcript)) || slash.ext(transcript) !== 'jsonl')
        {
            return kedbridge.errorResult('no transcript')
        }
        session = slash.name(transcript)
        dir = slash.dir(transcript)
        if (this.log)
        {
            console.log('announce',session)
        }
        if (_k_.isStr(this.claudeSession) && session !== this.claudeSession)
        {
            this.replay = true
        }
        if (session !== this.claudeSession)
        {
            this.running = []
        }
        this.announced = true
        this.claudePid = (claude != null ? claude.pid : undefined)
        this.claudeCwd = (claude != null ? claude.cwd : undefined)
        this.claudeSession = session
        this.followDir(dir,session)
        return kedbridge.textResult(`ked follows ${session}`)
    }

    coco.prototype["projectDir"] = function (cwd)
    {
        return (this.projects ? slash.path(this.projects,sessions.mangle(cwd)) : sessions.projectDir(cwd))
    }

    coco.prototype["transcriptTime"] = function (cwd, session)
    {
        if (!(_k_.isStr(cwd)) || !(_k_.isStr(session)))
        {
            return 0
        }
        try
        {
            return fs.statSync(slash.path(this.projectDir(cwd),`${session}.jsonl`)).mtimeMs
        }
        catch (err)
        {
            return 0
        }
    }

    coco.prototype["adopts"] = function (claude)
    {
        var time

        if (this.claudePid && claude.pid === this.claudePid && claude.session === this.claudeSession)
        {
            return true
        }
        if (this.announced)
        {
            return false
        }
        time = this.transcriptTime(claude.cwd,claude.session)
        if (time <= 0)
        {
            return false
        }
        if (!this.claudePid)
        {
            return true
        }
        return time > this.transcriptTime(this.claudeCwd,this.claudeSession)
    }

    coco.prototype["useClaude"] = function (claude)
    {
        this.claudePid = claude.pid
        this.claudeCwd = claude.cwd
        this.claudeSession = claude.session
        if (_k_.isStr(claude.cwd))
        {
            return this.follow(claude.cwd,claude.session)
        }
    }

    coco.prototype["feeding"] = function ()
    {
        return (this.feed != null)
    }

    coco.prototype["follow"] = function (cwd, session)
    {
        return this.followDir(this.projectDir(cwd),session)
    }

    coco.prototype["followDir"] = function (dir, session)
    {
        if (dir === this.feedDir && session === this.feedSession && this.feedTimer)
        {
            return
        }
        this.unfollow()
        this.feedDir = dir
        this.feedSession = session
        if (this.log)
        {
            console.log('follow',((session != null ? session : 'newest')),dir)
        }
        post.emit('coco.session',session)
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
        this.feed = null
        return delete this.feedSession
    }

    coco.prototype["pollFeed"] = function ()
    {
        var file, found, msg, msgs, replay, update

        if (!this.feedDir)
        {
            return
        }
        if (_k_.isStr(this.feedSession))
        {
            file = slash.path(this.feedDir,`${this.feedSession}.jsonl`)
        }
        if (this.announced && file && !fs.existsSync(file))
        {
            return
        }
        if (!file || !fs.existsSync(file))
        {
            file = sessions.latest(this.feedDir)
        }
        if (!file)
        {
            return
        }
        replay = false
        if (file !== (this.feed != null ? this.feed.file : undefined))
        {
            replay = this.replay === true
            delete this.replay
            this.feed = new sessions(file,(((this.feed || replay) ? 0 : this.resumePos(file))),replay)
            if (!(_k_.isStr(this.feedSession)))
            {
                post.emit('coco.session',slash.name(file))
            }
            found = sessions.titleOf(file)
            if (found)
            {
                post.emit('nutshell.update',{title:found.title,custom:found.custom})
            }
        }
        msgs = this.feed.read()
        if (replay)
        {
            msgs = msgs.slice(-coco.REPLAY)
        }
        var list = _k_.list(msgs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            msg = list[_a_]
            post.emit('nutshell.message',msg.text,msg)
        }
        var list1 = _k_.list(this.feed.takeUpdates())
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            update = list1[_b_]
            if (this.live && ((update.turn != null) || update.hasOwnProperty('action')))
            {
                continue
            }
            post.emit('nutshell.update',update)
        }
    }

    coco.prototype["resumePos"] = function (file)
    {
        var resume

        resume = this.resume
        delete this.resume
        if ((resume != null ? resume.file : undefined) !== file || !(typeof(resume.pos) === 'number'))
        {
            return
        }
        try
        {
            if (resume.pos <= fs.statSync(file).size)
            {
                return resume.pos
            }
        }
        catch (err)
        {
            return undefined
        }
    }

    coco.prototype["call"] = async function (name, args, cwd)
    {
        var answer

        if (!kedmcp.schemas()[name])
        {
            return kedbridge.errorResult(`unknown tool: ${name}`)
        }
        if (this.log)
        {
            console.log(`⚙ ${name}`)
        }
        try
        {
            answer = await kedmcp[name](((args != null ? args : {})),((cwd != null ? cwd : this.claudeCwd)))
        }
        catch (err)
        {
            return kedbridge.errorResult(err.message)
        }
        if ((answer != null ? answer.error : undefined))
        {
            return kedbridge.errorResult(answer.error)
        }
        return kedbridge.textResult(answer)
    }

    coco.prototype["liveSessions"] = function ()
    {
        var info, live, name, names

        live = new Set
        try
        {
            names = fs.readdirSync(this.claudes)
        }
        catch (err)
        {
            return live
        }
        var list = _k_.list(names)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            name = list[_a_]
            if (!name.endsWith('.json'))
            {
                continue
            }
            info = this.claudeInfo(parseInt(name))
            if (!info || info.pid === this.claudePid)
            {
                continue
            }
            try
            {
                process.kill(info.pid,0)
                live.add(info.session)
            }
            catch (err)
            {
                if (err.code === 'EPERM')
                {
                    live.add(info.session)
                }
            }
        }
        return live
    }

    coco.prototype["sessionList"] = function ()
    {
        var live

        if (!(_k_.isStr(this.claudeCwd)))
        {
            return []
        }
        live = this.liveSessions()
        return sessions.list(this.projectDir(this.claudeCwd)).filter((function (s)
        {
            return s.session === this.claudeSession || !live.has(s.session)
        }).bind(this))
    }

    coco.prototype["resumeSession"] = async function (session)
    {
        return this.onPrompt(`/resume ${session}`,{startTurn:true})
    }

    coco["children"] = function (pid)
    {
        var text

        try
        {
            text = fs.readFileSync(`/proc/${pid}/task/${pid}/children`,'utf8')
            return text.trim().split(/\s+/).filter(function (s)
            {
                return s.length
            }).map(function (s)
            {
                return parseInt(s)
            })
        }
        catch (err)
        {
            return []
        }
    }

    coco.prototype["claudeInfo"] = function (pid)
    {
        var info

        try
        {
            info = JSON.parse(fs.readFileSync(slash.path(this.claudes,`${pid}.json`),'utf8'))
            if (_k_.isStr(info.cwd) && _k_.isStr(info.sessionId))
            {
                return {pid:pid,cwd:info.cwd,session:info.sessionId}
            }
        }
        catch (err)
        {
            return null
        }
    }

    coco.prototype["claudeOf"] = function (pid)
    {
        var best, bestTime, info, p, seen, time, todo

        best = null
        bestTime = 0
        todo = [pid]
        seen = new Set
        while (todo.length)
        {
            p = todo.shift()
            if (seen.has(p))
            {
                continue
            }
            seen.add(p)
            info = this.claudeInfo(p)
            if (info)
            {
                time = this.transcriptTime(info.cwd,info.session)
                if (time > bestTime)
                {
                    best = info
                    bestTime = time
                }
            }
            todo = todo.concat(this.children(p))
        }
        return (best != null ? best : this.claudeInfo(pid))
    }

    coco.prototype["onPrompt"] = async function (msg, opt)
    {
        var claude, fresh, win, _348_39_

        win = await this.kitty.findWindow(this.claudePid)
        if (!win)
        {
            return post.emit('message',{error:'coco not found'})
        }
        if (this.announced)
        {
            return await this.kitty.send(win,msg,opt)
        }
        if (win.pid)
        {
            claude = this.claudeOf(win.pid)
        }
        fresh = claude && (!this.claudePid || this.transcriptTime(claude.cwd,claude.session) >= this.transcriptTime(this.claudeCwd,this.claudeSession))
        if (fresh)
        {
            this.useClaude(claude)
        }
        else
        {
            this.follow((((_348_39_=this.claudeCwd) != null ? _348_39_ : this.folders[0])),this.claudeSession)
        }
        return await this.kitty.send(win,msg,opt)
    }

    return coco
})()

export default coco;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvY29jby9jb2NvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FrQlUsVUFBQTtJQUFNO0lBQU07SUFBSzs7T0FDWCxnQkFBQTtPQUFVLFlBQUE7T0FBTSxhQUFBO09BQU8sZUFBQTtPQUFTLGFBQUE7O09BQzVDLFNBQUE7T0FBRyxVQUFBO09BQUksZUFBQTs7O0FBRVYsUUFBRDs7SUFFSSxNQUFDLFdBQVE7YUFFVCxNQUFHOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O1FBRUMsS0FBQyxpQkFBYyxjQUFBLElBQUssc0NBQU0sVUFBVTtRQUNwQyxLQUFDLHFCQUFjLGNBQUEsSUFBSywyQ0FBVyxRQUFRO1FBQ3ZDLEtBQUMsT0FBYyxjQUFBLElBQUs7UUFDcEIsS0FBQyxtQkFBYyxjQUFBLElBQUssNENBQVk7UUFDaEMsS0FBQyxtQkFBYyxjQUFBLElBQUssd0NBQVEsT0FBTztRQUNuQyxLQUFDLFlBQWMsY0FBQSxJQUFLO1FBQ3BCLEtBQUMscUJBQWMsY0FBQSxJQUFLLDBDQUFVLE1BQU0sUUFBUTtRQUM1QyxLQUFDLFVBQWMsY0FBQSxJQUFLO1FBQ3BCLEtBQUMsc0JBQWMsY0FBQSxJQUFLLDJDQUFXLEtBQUs7UUFDcEMsS0FBQyxjQUFrQjtRQUNuQixLQUFDLGFBQWtCLFFBQU8sS0FBSSxjQUFBLElBQUssdUJBQVUsSUFBSSxLQUFDOzs7b0JBRXREOztjQUVNLElBQUksTUFBTSxLQUFDLEtBQUksS0FBSztRQUN0QixLQUFDLGFBQWEsTUFBTSxLQUFLLEtBQUMsT0FBTyxRQUFRO1FBQ3pDLEtBQUMsV0FBYSxNQUFNLEtBQUssS0FBQyxPQUFPLFFBQVE7Y0FDdkMsSUFBSSxPQUFPLEtBQUM7UUFDZCxLQUFDLFNBQVMsSUFBSSxhQUFhLEtBQUM7a0JBQ3RCLG1CQUFTLFNBQVE7O1lBQ25CLEtBQUMsT0FBTyxLQUFLLFFBQVE7bUJBQ3JCLEtBQUMsT0FBTyxPQUFPLEtBQUMsV0FBVzs7Y0FDN0Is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
