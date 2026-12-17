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
        this["onToolRunDone"] = this["onToolRunDone"].bind(this)
        this["onToolRun"] = this["onToolRun"].bind(this)
        this["onStepText"] = this["onStepText"].bind(this)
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
        var state, was, _143_29_, _149_50_, _149_80_

        this.live = true
        state = data.status
        was = ((_143_29_=this.claudeState) != null ? _143_29_ : 'idle')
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
            kedmcp.say((((_149_50_=coco.WAITING[data.waitingFor]) != null ? _149_50_ : `waiting: ${((_149_80_=data.waitingFor) != null ? _149_80_ : 'input')}`)),true)
        }
        if (state === 'idle')
        {
            this.running = []
            post.emit('nutshell.update',{turn:'end'})
            return kedmcp.say('done',true)
        }
    }

    coco.prototype["onStepText"] = function (data)
    {
        var key, _159_17_, _160_39_

        if (data.agent || !(_k_.isStr(data.text)))
        {
            return
        }
        key = `${data.turn}:${data.index}:${data.block}`
        this.streams = ((_159_17_=this.streams) != null ? _159_17_ : {})
        this.streams[key] = (((_160_39_=this.streams[key]) != null ? _160_39_ : '')) + data.text
        if (_k_.empty(this.streams[key].trim()))
        {
            return
        }
        return post.emit('nutshell.stream',{key:key,text:this.streams[key]})
    }

    coco.prototype["onToolRun"] = function (data)
    {
        var _168_17_

        if (data.agent || !(_k_.isStr(data.id)) || !(_k_.isStr(data.name)) || data.name.startsWith('mcp__ked__'))
        {
            return
        }
        this.live = true
        this.running = ((_168_17_=this.running) != null ? _168_17_ : [])
        this.running.push({id:data.id,name:data.name})
        post.emit('nutshell.update',{action:sessions.toolType(data.name),tool:data.name})
        return post.emit('nutshell.update',{running:data.id,on:true,tool:data.name})
    }

    coco.prototype["onToolRunDone"] = function (data)
    {
        var index, last, _175_26_, _180_105_

        index = (((_175_26_=this.running) != null ? _175_26_ : [])).findIndex(function (r)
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
        return post.emit('nutshell.update',{action:((last ? sessions.toolType(last.name) : null)),tool:(((_180_105_=(last != null ? last.name : undefined)) != null ? _180_105_ : null))})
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
        var claude, fresh, win, _360_39_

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
            this.follow((((_360_39_=this.claudeCwd) != null ? _360_39_ : this.folders[0])),this.claudeSession)
        }
        return await this.kitty.send(win,msg,opt)
    }

    return coco
})()

export default coco;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvY29jby9jb2NvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FrQlUsVUFBQTtJQUFNO0lBQU07SUFBSzs7T0FDWCxnQkFBQTtPQUFVLFlBQUE7T0FBTSxhQUFBO09BQU8sZUFBQTtPQUFTLGFBQUE7O09BQzVDLFNBQUE7T0FBRyxVQUFBO09BQUksZUFBQTs7O0FBRVYsUUFBRDs7SUFFSSxNQUFDLFdBQVE7YUFFVCxNQUFHOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztRQUVDLEtBQUMsaUJBQWMsY0FBQSxJQUFLLHNDQUFNLFVBQVU7UUFDcEMsS0FBQyxxQkFBYyxjQUFBLElBQUssMkNBQVcsUUFBUTtRQUN2QyxLQUFDLE9BQWMsY0FBQSxJQUFLO1FBQ3BCLEtBQUMsbUJBQWMsY0FBQSxJQUFLLDRDQUFZO1FBQ2hDLEtBQUMsbUJBQWMsY0FBQSxJQUFLLHdDQUFRLE9BQU87UUFDbkMsS0FBQyxZQUFjLGNBQUEsSUFBSztRQUNwQixLQUFDLHFCQUFjLGNBQUEsSUFBSywwQ0FBVSxNQUFNLFFBQVE7UUFDNUMsS0FBQyxVQUFjLGNBQUEsSUFBSztRQUNwQixLQUFDLHNCQUFjLGNBQUEsSUFBSywyQ0FBVyxLQUFLO1FBQ3BDLEtBQUMsY0FBa0I7UUFDbkIsS0FBQyxhQUFrQixRQUFPLEtBQUksY0FBQSxJQUFLLHVCQUFVLElBQUksS0FBQzs7O29CQUV0RDs7Y0FFTSxJQUFJLE1BQU0sS0FBQyxLQUFJLEtBQUs7UUFDdEIsS0FBQyxhQUFhLE1BQU0sS0FBSyxLQUFDLE9BQU8sUUFBUTtRQUN6QyxLQUFDLFdBQWEsTUFBTSxLQUFLLEtBQUMsT0FBTyxRQUFRO2NBQ3ZDLElBQUksT0FBTyxLQUFDO1FBQ2QsS0FBQyxTQUFTLElBQUksYUFBYSxLQUFDO2tCQUN0QixtQkFBUyxTQUFROztZQUNuQixLQUFDLE9BQU8sS0FBSyxRQUFRO21CQUNyQixLQUFDLE9BQU8sT0FBTyxLQUFDLFdBQVc7O2NBQzdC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
