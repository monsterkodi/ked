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
    coco["LOGMAX"] = 160
    function coco (opt)
    {
        var _30_32_, _31_36_, _33_34_, _34_34_, _36_36_, _38_37_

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
        this["onToolRunDone"] = this["onToolRunDone"].bind(this)
        this["onToolRun"] = this["onToolRun"].bind(this)
        this["onStepText"] = this["onStepText"].bind(this)
        this["onPromptSubmit"] = this["onPromptSubmit"].bind(this)
        this["onSessionState"] = this["onSessionState"].bind(this)
        this["onEvent"] = this["onEvent"].bind(this)
        this["onLine"] = this["onLine"].bind(this)
        this["onConnection"] = this["onConnection"].bind(this)
        this.dir = ((_30_32_=(opt != null ? opt.dir : undefined)) != null ? _30_32_ : kedbridge.DIR)
        this.folders = ((_31_36_=(opt != null ? opt.folders : undefined)) != null ? _31_36_ : [process.cwd()])
        this.log = (opt != null ? opt.log : undefined)
        this.kitty = ((_33_34_=(opt != null ? opt.kitty : undefined)) != null ? _33_34_ : new kitty)
        this.tools = ((_34_34_=(opt != null ? opt.tools : undefined)) != null ? _34_34_ : kedmcp.schemas())
        this.projects = (opt != null ? opt.projects : undefined)
        this.claudes = ((_36_36_=(opt != null ? opt.claudes : undefined)) != null ? _36_36_ : slash.untilde('~/.claude/sessions'))
        this.resume = (opt != null ? opt.resume : undefined)
        this.children = ((_38_37_=(opt != null ? opt.children : undefined)) != null ? _38_37_ : coco.children)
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
        var data, name, result, _119_25_

        name = (args != null ? args.event : undefined)
        if (!(_k_.isStr(name)) || _k_.empty((name)))
        {
            return kedbridge.errorResult('no event')
        }
        data = ((_119_25_=args.data) != null ? _119_25_ : {})
        if (this.log)
        {
            console.log(coco.eventLine(name,data))
        }
        post.emit('coco.event',name,data)
        switch (name)
        {
            case 'prompt.submit':
            case 'session.load':
                result = this.announce(args.transcript,claude)
                if (name === 'prompt.submit' && !result.isError)
                {
                    this.onPromptSubmit(data)
                }
                return result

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
            case 'tool.run':
                this.onToolRun(data)
                break
            case 'tool.run.done':
                this.onToolRunDone(data)
                break
            case 'turn.step.text':
                this.onStepText(data)
                break
        }

        return kedbridge.textResult('ok')
    }

    coco["eventLine"] = function (name, data)
    {
        var k, parts, s, v

        parts = [`✉ ${name}`]
        for (k in data)
        {
            v = data[k]
            if ((v != null))
            {
                s = String((_k_.isObj(v) ? JSON.stringify(v) : v)).replace(/\n/g,'⏎')
                if (s.length > coco.LOGMAX)
                {
                    s = s.slice(0,coco.LOGMAX - 1) + '…'
                }
                parts.push(`${k}:${s}`)
            }
        }
        return parts.join(' ')
    }

    coco.prototype["onSessionState"] = function (data)
    {
        var state, was, _149_29_, _155_50_, _155_80_

        this.live = true
        state = data.status
        was = ((_149_29_=this.claudeState) != null ? _149_29_ : 'idle')
        if (state === was)
        {
            return
        }
        this.claudeState = state
        if (was === 'idle')
        {
            this.streams = {}
            post.emit('nutshell.update',{turn:'start'})
        }
        if (state === 'waiting')
        {
            kedmcp.say((((_155_50_=coco.WAITING[data.waitingFor]) != null ? _155_50_ : `waiting: ${((_155_80_=data.waitingFor) != null ? _155_80_ : 'input')}`)),true)
        }
        if (state === 'idle')
        {
            this.running = []
            post.emit('nutshell.update',{turn:'end'})
            return kedmcp.say('done',true)
        }
    }

    coco.prototype["onPromptSubmit"] = function (data)
    {
        var opt, text

        if (data.isMeta || data.command || !(_k_.isStr(data.text)))
        {
            return
        }
        text = sessions.unwrapped(data.text)
        if (_k_.empty((text)) || text.startsWith('<') || text.startsWith('[Request interrupted'))
        {
            return
        }
        opt = {type:((sessions.isQuestion(text) ? 'ask' : 'task'))}
        if (text.includes('\n'))
        {
            opt.body = text
        }
        opt.local = true
        return post.emit('nutshell.message',sessions.bubbleTitle(text),opt)
    }

    coco.prototype["onStepText"] = function (data)
    {
        var key, _175_17_, _176_39_

        if (data.agent || !(_k_.isStr(data.text)))
        {
            return
        }
        key = `${data.turn}:${data.index}:${data.block}`
        this.streams = ((_175_17_=this.streams) != null ? _175_17_ : {})
        this.streams[key] = (((_176_39_=this.streams[key]) != null ? _176_39_ : '')) + data.text
        if (_k_.empty(this.streams[key].trim()))
        {
            return
        }
        return post.emit('nutshell.stream',{key:key,text:this.streams[key]})
    }

    coco.prototype["onToolRun"] = function (data)
    {
        var input, _184_17_

        if (data.agent || !(_k_.isStr(data.id)) || !(_k_.isStr(data.name)) || data.name.startsWith('mcp__ked__'))
        {
            return
        }
        this.live = true
        this.running = ((_184_17_=this.running) != null ? _184_17_ : [])
        this.running.push({id:data.id,name:data.name})
        input = {file_path:data.file,description:data.description,pattern:data.pattern,command:data.command}
        post.emit('nutshell.message',sessions.toolTitle(data.name,input),{type:sessions.toolType(data.name),toolId:data.id})
        post.emit('nutshell.update',{action:sessions.toolType(data.name),tool:data.name})
        return post.emit('nutshell.update',{running:data.id,on:true,tool:data.name})
    }

    coco.prototype["onToolRunDone"] = function (data)
    {
        var index, last, _193_26_, _198_105_

        index = (((_193_26_=this.running) != null ? _193_26_ : [])).findIndex(function (r)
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
        return post.emit('nutshell.update',{action:((last ? sessions.toolType(last.name) : null)),tool:(((_198_105_=(last != null ? last.name : undefined)) != null ? _198_105_ : null))})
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
        var claude, fresh, win, _378_39_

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
            this.follow((((_378_39_=this.claudeCwd) != null ? _378_39_ : this.folders[0])),this.claudeSession)
        }
        return await this.kitty.send(win,msg,opt)
    }

    return coco
})()

export default coco;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvY29jby9jb2NvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FrQlUsVUFBQTtJQUFNO0lBQU07SUFBSzs7T0FDWCxnQkFBQTtPQUFVLFlBQUE7T0FBTSxhQUFBO09BQU8sZUFBQTtPQUFTLGFBQUE7O09BQzVDLFNBQUE7T0FBRyxVQUFBO09BQUksZUFBQTs7O0FBRVYsUUFBRDs7SUFFSSxNQUFDLFdBQVE7SUFDVCxNQUFDLFdBQVE7YUFFVCxNQUFHOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7UUFFQyxLQUFDLGlCQUFjLGNBQUEsSUFBSyxzQ0FBTSxVQUFVO1FBQ3BDLEtBQUMscUJBQWMsY0FBQSxJQUFLLDJDQUFXLFFBQVE7UUFDdkMsS0FBQyxPQUFjLGNBQUEsSUFBSztRQUNwQixLQUFDLG1CQUFjLGNBQUEsSUFBSyw0Q0FBWTtRQUNoQyxLQUFDLG1CQUFjLGNBQUEsSUFBSyx3Q0FBUSxPQUFPO1FBQ25DLEtBQUMsWUFBYyxjQUFBLElBQUs7UUFDcEIsS0FBQyxxQkFBYyxjQUFBLElBQUssMENBQVUsTUFBTSxRQUFRO1FBQzVDLEtBQUMsVUFBYyxjQUFBLElBQUs7UUFDcEIsS0FBQyxzQkFBYyxjQUFBLElBQUssMkNBQVcsS0FBSztRQUNwQyxLQUFDLGNBQWtCO1FBQ25CLEtBQUMsYUFBa0IsUUFBTyxLQUFJLGNBQUEsSUFBSyx1QkFBVSxJQUFJLEtBQUM7OztvQkFFdEQ7O2NBRU0sSUFBSSxNQUFNLEtBQUMsS0FBSSxLQUFLO1FBQ3RCLEtBQUMsYUFBYSxNQUFNLEtBQUssS0FBQyxPQUFPLFFBQVE7UUFDekMsS0FBQyxXQUFhLE1BQU0sS0FBSyxLQUFDLE9BQU8sUUFBUTtjQUN2QyxJQUFJLE9BQU8sS0FBQztRQUNkLEtBQUMsU0FBUyxJQUFJLGFBQWEsS0FBQztrQkFDdEIsbUJBQVMsU0FBUTs7WUFDbkIsS0FBQyxPQUFPLEtBQUssUUFBUTttQkFDckIsS0FBQyxPQUFPLE9BQU8sS0FBQyxXQUFXOztjQUM3QixLQUFDO1FBQ0gsS0FBSyxHQUFHLGNBQWMsS0FBQztjQUNyQixLQUFDLE9BQU87WUFDeUIsS0FBQzs7WUFBcEMsWUFBSSxnQkFBZ0IsS0FBQzs7OztvQkFFekI7O3FCQUVNLElBQUksTUFBTSxLQUFDLFNBQVMsS0FBSyxXQUFVLElBQUksUUFBUSxJQUFJLFFBQVEsS0FBQyxXQUFTLEtBQUs7OztvQkFFaEYsK0JBQVk7O29CQUVILFNBQVksS0FBQzs7OztRQUNsQixLQUFDLFVBQVU7WUFDTyxLQUFDOzt5QkFBakIsS0FBQzs7OztvQkFFUDs7OztRQUVJLEtBQUssZUFBZSxjQUFjLEtBQUM7UUFDbkMsS0FBQyxPQUFPO1FBQ1IsS0FBQzs0QkFDYSxNQUFNLEtBQUssS0FBQzs7O1lBQXRCO1lBQ0EsT0FBTzs7UUFDWCxLQUFDLFFBQVE7WUFDaUIsS0FBQzs7a0JBQXpCLElBQUksT0FBTyxLQUFDOzthQUNMLEtBQUM7Ozs7UUFDVixTQUFTLEtBQUM7UUFDVixLQUFDLFNBQVM7a0JBQ0osa0JBQVM7O21CQUFZLE9BQU8sTUFBTTs7cUJBQ3RDLElBQUksT0FBTyxLQUFDOzs7b0JBRWxCLDJCQUFjOzs7O1FBRVYsS0FBQyxRQUFRLElBQUk7UUFDYixPQUFPLEdBQUc7O1FBQ1YsT0FBTyxHQUFHOzttQkFBVyxLQUFDLFFBQVEsT0FBTzs7UUFDckMsUUFBUSxTQUFTLGlCQUFnQixNQUFNO1FBQ3ZDLE1BQU0sR0FBRzs7ZUFDVCxNQUFNLEdBQUcsa0JBQVE7O21CQUFTLEtBQUMsT0FBTyxPQUFPOzs7O29CQUU3QywyQkFBUSxRQUFPOzs7Ozs7WUFHUCxNQUFNLEtBQUssTUFBTTs7ZUFDZjs7OzthQUVILElBQUk7O1lBQ0gsT0FBTyxVQUFTLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLFFBQVEsSUFBSTtnQkFDeEIsS0FBQyxPQUFPLE9BQU87O2dCQUEzQyxLQUFDLFVBQVUsT0FBTzs7OztZQUVNLE9BQU8sVUFBVyxLQUFDLE9BQU8sT0FBTzs7WUFBN0QsS0FBQyxVQUFVLE9BQU87O1lBQ2YsSUFBSTs7aUJBQ21GLE9BQU87O2dCQUE3RixPQUFPLE1BQU0sS0FBSyxXQUFVLEdBQUcsSUFBSSxHQUFHLE1BQU0sVUFBVSxTQUFTLEtBQUMsV0FBVTs7OztZQUUzRSxJQUFJLFNBQVE7O1lBQ1gsU0FBUyxLQUFDLFFBQVEsSUFBSSxLQUFLLE9BQU87Ozs7WUFFbEMsZUFBVSxLQUFDLEtBQUssSUFBSSxLQUFLLElBQUksTUFBSyxPQUFPLGlCQUFQLE9BQU8sT0FBUTs7YUFDYyxPQUFPOzttQkFBMUUsT0FBTyxNQUFNLEtBQUssV0FBVSxHQUFHLElBQUksR0FBRyxPQUFPLFdBQVU7Ozs7SUFFM0QsTUFBQyxhQUNHLG9CQUFxQix5QkFDckIsZUFBcUI7b0JBRXpCLHNCQUFTLE1BQUs7Ozs7UUFFVixRQUFPLGVBQUEsS0FBTTtjQUNzQyxVQUFSLHFCQUFzQjs7bUJBQS9ELFVBQVUsWUFBWTs7UUFDeEIsa0JBQU8sS0FBSztZQUNxQixLQUFDOztZQUFsQyxZQUFJLEtBQUssVUFBVSxLQUFLOztRQUN4QixLQUFLLEtBQUssYUFBYSxLQUFLO2dCQUNyQjs7aUJBQ0g7aUJBQWdCO2dCQUNaLFNBQVMsS0FBQyxTQUFTLEtBQUssV0FBVztvQkFDWCxTQUFRLG9CQUF3QixPQUFPOztvQkFBL0QsS0FBQyxlQUFlOzt1QkFDZDs7OztjQUN1RCxVQUFuQixLQUFLLGdCQUFzQixNQUFNLEtBQUssS0FBSyxnQkFBZSxLQUFDOzttQkFBdkcsVUFBVSxXQUFXOztnQkFDaEI7O2lCQUNIO2dCQUFtQixLQUFDLGVBQWU7O2lCQUNuQztnQkFBbUIsS0FBQyxVQUFVOztpQkFDOUI7Z0JBQW1CLEtBQUMsY0FBYzs7aUJBQ2xDO2dCQUFtQixLQUFDLFdBQVc7Ozs7ZUFDbkMsVUFBVSxXQUFXOzs7SUFFekIsTUFBQyx3QkFBVyxNQUFLOzs7O1FBRWIsY0FBYzthQUNWLEtBQU87O1lBQUwsSUFBSztpQkFDSjs7Z0JBQ0MsSUFBSSxRQUFZLFVBQUwsS0FBVyxLQUFLLFVBQVUsS0FBSyxJQUFHLFFBQVEsTUFBTTtvQkFDckIsRUFBRSxTQUFTLEtBQUs7O29CQUF0RCxJQUFJLEVBQUUsTUFBTSxFQUFFLEtBQUssU0FBTyxLQUFLOztnQkFDL0IsTUFBTSxRQUFRLEtBQUs7OztlQUMzQixNQUFNLEtBQUs7OztvQkFFZiw2QkFBZ0I7Ozs7UUFFWixLQUFDLE9BQU87UUFDUixRQUFRLEtBQUs7UUFDYixpQkFBUSxLQUFDLGtDQUFjO1lBQ2xCLFVBQVM7Ozs7UUFDZCxLQUFDLGNBQWM7WUFDWixRQUFPOztZQUNOLEtBQUM7WUFDRCxLQUFLLEtBQUssbUJBQWtCLEtBQUs7O1lBQ3dELFVBQVM7O1lBQXRHLE9BQU8sZ0JBQUssS0FBSyxRQUFRLEtBQUsseURBQTBCLEtBQUssaUNBQWEsYUFBVzs7WUFDbEYsVUFBUzs7WUFDUixLQUFDO1lBQ0QsS0FBSyxLQUFLLG1CQUFrQixLQUFLO21CQUNqQyxPQUFPLElBQUksT0FBTzs7OztvQkFFMUIsNkJBQWdCOzs7O1lBRVAsS0FBSyxVQUFVLEtBQUssYUFBNkIsVUFBYixLQUFLOzs7O1FBQzlDLE9BQU8sU0FBUyxVQUFVLEtBQUs7dUJBQ3BCLFVBQVMsS0FBSyxXQUFXLFFBQVEsS0FBSyxXQUFXOzs7O1FBQzVELE9BQU0sT0FBTSxTQUFTLFdBQVcsUUFBUSxRQUFRO1lBQzVCLEtBQUssU0FBUzs7WUFBbEMsSUFBSSxPQUFROztRQUNaLElBQUksUUFBUTtlQUNaLEtBQUssS0FBSyxtQkFBbUIsU0FBUyxZQUFZLE1BQU07OztvQkFFNUQseUJBQVk7Ozs7WUFFSCxLQUFLLFdBQTJCLFVBQWIsS0FBSzs7OztRQUM3QixTQUFTLEtBQUssUUFBUSxLQUFLLFNBQVMsS0FBSztRQUN6QyxLQUFDLHFCQUFELEtBQUM7UUFDRCxLQUFDLFFBQVEsbUJBQVEsS0FBQyxRQUFRLDJCQUFPLE9BQU0sS0FBSztzQkFDakMsS0FBQyxRQUFRLEtBQUs7Ozs7ZUFDekIsS0FBSyxLQUFLLG1CQUFrQixJQUFJLElBQUksS0FBSyxLQUFDLFFBQVE7OztvQkFFdEQsd0JBQVc7Ozs7WUFFRixLQUFLLFdBQXlCLFVBQVgsS0FBSyxVQUFnQyxVQUFiLEtBQUssVUFBZ0IsS0FBSyxLQUFLLFdBQVc7Ozs7UUFDMUYsS0FBQyxPQUFPO1FBQ1IsS0FBQyxxQkFBRCxLQUFDO1FBQ0QsS0FBQyxRQUFRLE1BQUssR0FBRyxLQUFLLEdBQUcsS0FBSyxLQUFLO1FBQ25DLFNBQVEsVUFBVSxLQUFLLEtBQUssWUFBWSxLQUFLLFlBQVksUUFBUSxLQUFLLFFBQVEsUUFBUSxLQUFLO1FBQzNGLEtBQUssS0FBSyxtQkFBbUIsU0FBUyxVQUFVLEtBQUssS0FBSyxRQUFPLEtBQUssU0FBUyxTQUFTLEtBQUssTUFBTSxPQUFPLEtBQUs7UUFDL0csS0FBSyxLQUFLLG1CQUFrQixPQUFPLFNBQVMsU0FBUyxLQUFLLE1BQU0sS0FBSyxLQUFLO2VBQzFFLEtBQUssS0FBSyxtQkFBa0IsUUFBUSxLQUFLLEdBQUcsR0FBRyxLQUFLLEtBQUssS0FBSzs7O29CQUVsRSw0QkFBZTs7OztRQUVYLG9CQUFTLEtBQUMsbUNBQWMsb0JBQVc7O21CQUFNLEVBQUUsT0FBTSxLQUFLOztZQUNqRCxRQUFROzs7O1FBQ2IsS0FBQyxRQUFRLE9BQU8sTUFBTTtRQUN0QixLQUFLLEtBQUssbUJBQWtCLFFBQVEsS0FBSyxHQUFHLEdBQUc7UUFDL0MsT0FBTyxLQUFDO2VBQ1IsS0FBSyxLQUFLLG1CQUFrQixTQUFRLE9BQU8sU0FBUyxTQUFTLEtBQUssUUFBUSxPQUFNLG1CQUFNLGVBQUEsS0FBTSx5Q0FBTzs7O29CQUV2Ryx1QkFBVSxZQUFXOzs7O2NBRTZDLFVBQWQsZ0JBQXNCLE1BQU0sSUFBSSxnQkFBZTs7bUJBQTdGLFVBQVUsWUFBWTs7UUFDeEIsVUFBVSxNQUFNLEtBQUs7UUFDckIsTUFBVSxNQUFNLElBQUk7WUFDTSxLQUFDOztZQUEzQixZQUFJLFdBQVc7O1lBQzRCLFVBQWxCLEtBQUMsa0JBQXlCLFlBQVcsS0FBQzs7WUFBL0QsS0FBQyxTQUFnQjs7WUFDTSxZQUFXLEtBQUM7O1lBQW5DLEtBQUM7O1FBQ0QsS0FBQyxZQUFnQjtRQUNqQixLQUFDLGFBQWdCLGlCQUFBLE9BQVE7UUFDekIsS0FBQyxhQUFnQixpQkFBQSxPQUFRO1FBQ3pCLEtBQUMsZ0JBQWdCO1FBQ2pCLEtBQUMsVUFBVSxJQUFJO2VBQ2YsVUFBVSwwQkFBMEI7OztvQkFFeEMseUJBQVk7O2dCQUFPLEtBQUMsV0FBVyxNQUFNLEtBQUssS0FBQyxTQUFTLFNBQVMsT0FBTyxRQUFRLFNBQVMsV0FBVzs7O29CQUVoRyw2QkFBZ0IsS0FBSTs7Y0FFRyxVQUFQLFdBQStCLFVBQVg7O21CQUE5Qjs7OzttQkFFRSxHQUFHLFNBQVMsTUFBTSxLQUFLLEtBQUMsV0FBVyxRQUFRLGtCQUFrQjs7ZUFDM0Q7O21CQUNGOzs7O29CQUVSLHFCQUFROzs7O1lBRU0sS0FBQyxhQUFjLE9BQU8sUUFBTyxLQUFDLGFBQWMsT0FBTyxZQUFXLEtBQUM7O21CQUF2RTs7WUFDUyxLQUFDOzttQkFBVjs7UUFDRixPQUFPLEtBQUMsZUFBZSxPQUFPLElBQUksT0FBTztZQUM5QixRQUFROzttQkFBakI7O2FBQ1ksS0FBQzs7bUJBQWI7O2VBQ0YsT0FBTyxLQUFDLGVBQWUsS0FBQyxVQUFVLEtBQUM7OztvQkFFdkMsd0JBQVc7O1FBRVAsS0FBQyxZQUFZLE9BQU87UUFDcEIsS0FBQyxZQUFZLE9BQU87UUFDcEIsS0FBQyxnQkFBZ0IsT0FBTztZQUMyQixVQUFkLE9BQU87O21CQUE1QyxLQUFDLE9BQU8sT0FBTyxJQUFJLE9BQU87Ozs7b0JBRTlCOztnQkFBWSxLQUFDOzs7b0JBRWIscUJBQVEsS0FBSTs7ZUFBVyxLQUFDLFVBQVUsS0FBQyxXQUFXLEtBQUs7OztvQkFFbkQsd0JBQVcsS0FBSTs7WUFFTixRQUFPLEtBQUMsV0FBWSxZQUFXLEtBQUMsZUFBZ0IsS0FBQzs7OztRQUN0RCxLQUFDO1FBQ0QsS0FBQyxVQUFjO1FBQ2YsS0FBQyxjQUFjO1lBQzBCLEtBQUM7O1lBQTFDLFlBQUksV0FBVSxrQkFBQSxVQUFVLFdBQVU7O1FBQ2xDLEtBQUssS0FBSyxlQUFlO1FBQ3pCLEtBQUMsWUFBWSxZQUFZLEtBQUMsU0FBUztlQUNuQyxLQUFDLFVBQVU7OztvQkFFZjs7WUFFZ0MsS0FBQzs7WUFBN0IsY0FBYyxLQUFDOztZQUMyQixLQUFDOztZQUEzQyxLQUFLLEtBQUssbUJBQWtCLEtBQUs7O1FBQ2pDLEtBQUMsWUFBWTtRQUNiLEtBQUMsVUFBWTtRQUNiLEtBQUMsT0FBWTtzQkFDTixLQUFDOzs7b0JBRVo7Ozs7YUFFYSxLQUFDOzs7O1lBQzRELFVBQWhCLEtBQUM7O1lBQXZELE9BQU8sTUFBTSxLQUFLLEtBQUMsV0FBVyxLQUFDOztZQUMxQixLQUFDLGFBQWMsU0FBYSxHQUFHLFdBQVc7Ozs7YUFDUixTQUFZLEdBQUcsV0FBVzs7WUFBakUsT0FBTyxTQUFTLE9BQU8sS0FBQzs7YUFDZjs7OztRQUNULFNBQVM7WUFDTixVQUFRLEtBQUMsZUFBRCxLQUFDLEtBQU07O1lBQ2QsU0FBUyxLQUFDLFdBQVU7bUJBQ2IsS0FBQztZQUNSLEtBQUMsV0FBVyxTQUFTLFFBQU8sS0FBQyxRQUFRLFVBQVUsSUFBSSxLQUFDLFVBQVUsUUFBTztrQkFDSCxVQUFoQixLQUFDOztnQkFBbkQsS0FBSyxLQUFLLGVBQWUsTUFBTSxLQUFLOztZQUNwQyxRQUFRLFNBQVMsUUFBUTtnQkFDNEM7O2dCQUFyRSxLQUFLLEtBQUssbUJBQWtCLE1BQU0sTUFBTSxNQUFNLE9BQU8sTUFBTTs7O1FBQy9ELE9BQU8sS0FBQyxLQUFLO1lBQ3FCOztZQUFsQyxPQUFPLEtBQUssT0FBTyxLQUFLOzs0QkFDYjs7O1lBQVA7WUFDQSxLQUFLLEtBQUssbUJBQW1CLElBQUksS0FBSzs7NkJBQzVCLEtBQUMsS0FBSzs7O1lBQWhCO2dCQUNZLEtBQUMsVUFBVSxPQUFPLGlCQUFTLE9BQU8sZUFBZTs7Z0JBQTdEOztZQUNBLEtBQUssS0FBSyxrQkFBa0I7Ozs7b0JBRXBDLHdCQUFXOzs7O1FBRVAsU0FBUyxLQUFDO2VBQ0gsS0FBQzthQUNILGlCQUFBLE9BQVEsc0JBQVEsaUJBQWEsT0FBTyxTQUFPOzs7Ozs7Z0JBRTVCLE9BQU8sT0FBTyxHQUFHLFNBQVMsTUFBTTs7dUJBQTlDLE9BQU87OztlQUNQOzttQkFDRjs7OztvQkFFUix5QkFBTSxNQUFLLE1BQUs7Ozs7YUFFMkMsT0FBTyxVQUFVOzttQkFBdEUsVUFBVSw2QkFBNkI7O1lBQ3RCLEtBQUM7O1lBQXBCLGlCQUFTOzs7O1lBRUwsZUFBVSxPQUFPLFFBQU8sZUFBQSxjQUFZLGNBQUEsTUFBTSxLQUFDOztlQUN6Qzs7bUJBQ0EsVUFBVSxZQUFZLElBQUk7O2FBQ1EsaUJBQUEsT0FBUTs7bUJBQTlDLFVBQVUsWUFBWSxPQUFPOztlQUMvQixVQUFVLFdBQVc7OztvQkFFekI7Ozs7UUFFSSxXQUFXOzs7WUFFUCxRQUFRLEdBQUcsWUFBWSxLQUFDOztlQUN0Qjs7bUJBQ0E7OzRCQUNNOzs7WUFBUjtpQkFDZ0IsS0FBSyxTQUFTOztnQkFBOUI7O1lBQ0EsT0FBTyxLQUFDLFdBQVcsU0FBUztpQkFDWixRQUFRLEtBQUssUUFBTyxLQUFDOztnQkFBckM7Ozs7Z0JBRUksUUFBUSxLQUFLLEtBQUssSUFBSTtnQkFDdEIsS0FBSyxJQUFJLEtBQUs7O21CQUNaOztvQkFDdUIsSUFBSSxTQUFROztvQkFBckMsS0FBSyxJQUFJLEtBQUs7Ozs7ZUFDdEI7OztvQkFFSjs7OztjQUUrQixVQUFkLEtBQUM7Ozs7UUFDZCxPQUFPLEtBQUM7ZUFDUixTQUFTLEtBQUssS0FBQyxXQUFXLEtBQUMsWUFBWSxrQkFBUTs7bUJBQU0sRUFBRSxZQUFXLEtBQUMsa0JBQXFCLEtBQUssSUFBSSxFQUFFOzs7O29CQUV2RyxrQ0FBZTs7ZUFBWSxLQUFDLG9CQUFvQixXQUFVLFVBQVU7OztJQUVwRSxNQUFDLHVCQUFVOzs7Ozs7WUFHSCxPQUFPLEdBQUcsc0JBQXNCLFlBQVksZUFBZTttQkFDM0QsS0FBSyxPQUFPLE1BQU0sT0FBTyxpQkFBUTs7dUJBQU0sRUFBRTtlQUFRLGNBQUs7O3VCQUFNLFNBQVM7OztlQUNuRTs7Ozs7O29CQUdWLHlCQUFZOzs7Ozs7WUFHSixPQUFPLEtBQUssTUFBTSxHQUFHLGFBQWEsTUFBTSxLQUFLLEtBQUMsV0FBVyxZQUFZO2dCQUNSLFVBQVosS0FBSyxRQUFpQyxVQUFsQixLQUFLOzt3QkFBeEUsSUFBSSxJQUFJLElBQUksS0FBSyxJQUFJLFFBQVEsS0FBSzs7O2VBQ2xDOzttQkFDRjs7OztvQkFFUix1QkFBVTs7OztRQUVOLE9BQVc7UUFDWCxXQUFXO1FBQ1gsUUFBWTtRQUNaLFdBQWU7ZUFDVCxLQUFLOztZQUNQLElBQUksS0FBSztnQkFDRyxLQUFLLElBQUk7O2dCQUFyQjs7WUFDQSxLQUFLLElBQUk7WUFDVCxPQUFPLEtBQUMsV0FBVztnQkFDaEI7O2dCQUNDLE9BQU8sS0FBQyxlQUFlLEtBQUssSUFBSSxLQUFLO29CQUNsQyxPQUFPOztvQkFDTixPQUFXO29CQUNYLFdBQVc7OztZQUNuQixPQUFPLEtBQUssT0FBTyxLQUFDLFNBQVM7O2dCQUNqQyxlQUFBLE9BQU8sS0FBQyxXQUFXOzs7b0JBRXZCLDZCQUFVLEtBQUk7Ozs7UUFFVixZQUFPLEtBQUMsTUFBTSxXQUFXLEtBQUM7YUFDMEI7O21CQUFsRCxLQUFLLEtBQUssV0FBVSxNQUFNOztZQUNHLEtBQUM7O3lCQUE1QixLQUFDLE1BQU0sS0FBSyxJQUFJLElBQUk7O1lBQ00sSUFBSTs7WUFBbEMsU0FBUyxLQUFDLFNBQVMsSUFBSTs7UUFDdkIsUUFBUyxZQUFnQixLQUFDLGFBQWEsS0FBQyxlQUFlLE9BQU8sSUFBSSxPQUFPLFlBQVksS0FBQyxlQUFlLEtBQUMsVUFBVSxLQUFDO1lBQzlHOztZQUFRLEtBQUMsVUFBVTs7OztZQUNYLEtBQUMsbUJBQVEsS0FBQyxnQ0FBWSxLQUFDLFFBQVEsS0FBSSxLQUFDOztxQkFDN0MsS0FBQyxNQUFNLEtBQUssSUFBSSxJQUFJOzs7V0FwVzdCOzs7ZUFzV00ifQ==
