var _k_ = {k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}};_k_.r5=_k_.k.F256(_k_.k.r(5));_k_.r8=_k_.k.F256(_k_.k.r(8));_k_.g4=_k_.k.F256(_k_.k.g(4));_k_.b6=_k_.k.F256(_k_.k.b(6));_k_.b8=_k_.k.F256(_k_.k.b(8));_k_.w2=_k_.k.F256(_k_.k.w(2));_k_.w3=_k_.k.F256(_k_.k.w(3));_k_.w5=_k_.k.F256(_k_.k.w(5))

var coco

import kxk from "../../kxk.js"
let slash = kxk.slash
let post = kxk.post
let nfs = kxk.nfs
let pretty = kxk.pretty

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
    coco["LOGMAX"] = 80
    function coco (opt)
    {
        var _22_32_, _23_36_, _25_34_, _26_34_, _28_36_, _30_37_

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
        this.dir = ((_22_32_=(opt != null ? opt.dir : undefined)) != null ? _22_32_ : kedbridge.DIR)
        this.folders = ((_23_36_=(opt != null ? opt.folders : undefined)) != null ? _23_36_ : [process.cwd()])
        this.log = (opt != null ? opt.log : undefined)
        this.kitty = ((_25_34_=(opt != null ? opt.kitty : undefined)) != null ? _25_34_ : new kitty)
        this.tools = ((_26_34_=(opt != null ? opt.tools : undefined)) != null ? _26_34_ : kedmcp.schemas())
        this.projects = (opt != null ? opt.projects : undefined)
        this.claudes = ((_28_36_=(opt != null ? opt.claudes : undefined)) != null ? _28_36_ : slash.untilde('~/.claude/sessions'))
        this.resume = (opt != null ? opt.resume : undefined)
        this.children = ((_30_37_=(opt != null ? opt.children : undefined)) != null ? _30_37_ : coco.children)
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
            console.log(`${_k_.w3('')} ${_k_.w2('ked listening'.padEnd(16))}`)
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
        var msg, result, _90_49_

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
            socket.claude = ((_90_49_=this.claudeInfo(msg.pid)) != null ? _90_49_ : {pid:msg.pid,cwd:msg.cwd,session:msg.session})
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
        var data, line, name, result, _111_25_

        name = (args != null ? args.event : undefined)
        if (!(_k_.isStr(name)) || _k_.empty((name)))
        {
            return kedbridge.errorResult('no event')
        }
        data = ((_111_25_=args.data) != null ? _111_25_ : {})
        if (this.log)
        {
            line = coco.eventLine(name,data)
            if (line)
            {
                console.log(line)
            }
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

        if (_k_.in(name,['turn.step','turn.step.done']))
        {
            return
        }
        if (name.startsWith('tool.run') && data.name.startsWith('mcp__ked__'))
        {
            return
        }
        if (name === 'tool.run.done' && data.isError === false)
        {
            return
        }
        parts = []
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
                switch (k)
                {
                    case 'denied':
                    case 'command':
                    case 'block':
                    case 'index':
                        false
                        break
                    case 'reason':
                        if (s !== 'answer')
                        {
                            parts.push(_k_.g4(s))
                        }
                        break
                    case 'isError':
                        if (s === 'true')
                        {
                            parts.push(_k_.r5('✘'))
                        }
                        break
                    case 'turn':
                    case 'id':
                        parts.push(_k_.b6(s.slice(-4)))
                        break
                    case 'text':
                    case 'description':
                        parts.push(_k_.w5(s))
                        break
                    case 'stop':
                    case 'status':
                        parts.push(_k_.w3(s))
                        break
                    case 'file':
                        parts.push(pretty.filePath(s))
                        break
                    case 'model':
                    case 'name':
                        parts.push(_k_.r8(s))
                        break
                    default:
                        parts.push(`${k}:${s}`)
                }

            }
        }
        if (_k_.empty(parts))
        {
            return `${_k_.w3('')} ${_k_.w2(name)}`
        }
        return `${_k_.w3('')} ${_k_.w2(name.padEnd(16))} ${parts.join(' ')}`
    }

    coco.prototype["onSessionState"] = function (data)
    {
        var state, was, _165_29_, _171_50_, _171_80_

        this.live = true
        state = data.status
        was = ((_165_29_=this.claudeState) != null ? _165_29_ : 'idle')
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
            kedmcp.say((((_171_50_=coco.WAITING[data.waitingFor]) != null ? _171_50_ : `waiting: ${((_171_80_=data.waitingFor) != null ? _171_80_ : 'input')}`)),true)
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
        var key, _191_17_, _192_39_

        if (data.agent || !(_k_.isStr(data.text)))
        {
            return
        }
        key = `${data.turn}:${data.index}:${data.block}`
        this.streams = ((_191_17_=this.streams) != null ? _191_17_ : {})
        this.streams[key] = (((_192_39_=this.streams[key]) != null ? _192_39_ : '')) + data.text
        if (_k_.empty(this.streams[key].trim()))
        {
            return
        }
        return post.emit('nutshell.stream',{key:key,text:this.streams[key]})
    }

    coco.prototype["onToolRun"] = function (data)
    {
        var input, _200_17_

        if (data.agent || !(_k_.isStr(data.id)) || !(_k_.isStr(data.name)) || data.name.startsWith('mcp__ked__'))
        {
            return
        }
        this.live = true
        this.running = ((_200_17_=this.running) != null ? _200_17_ : [])
        this.running.push({id:data.id,name:data.name})
        input = {file_path:data.file,description:data.description,pattern:data.pattern,command:data.command}
        post.emit('nutshell.message',sessions.toolTitle(data.name,input),{type:sessions.toolType(data.name),toolId:data.id})
        post.emit('nutshell.update',{action:sessions.toolType(data.name),tool:data.name})
        return post.emit('nutshell.update',{running:data.id,on:true,tool:data.name})
    }

    coco.prototype["onToolRunDone"] = function (data)
    {
        var index, last, _209_26_, _214_105_

        index = (((_209_26_=this.running) != null ? _209_26_ : [])).findIndex(function (r)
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
        return post.emit('nutshell.update',{action:((last ? sessions.toolType(last.name) : null)),tool:(((_214_105_=(last != null ? last.name : undefined)) != null ? _214_105_ : null))})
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
            console.log(`${_k_.w3('')} ${_k_.w2('announce'.padEnd(16))} ${_k_.b8(session.slice(0, 8))}`)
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
            console.log(`${_k_.w3('')} ${_k_.w2('follow'.padEnd(16))} ${_k_.b8(((session ? session.slice(0, 8) : 'newest')))} ${pretty.path(slash.tilde(dir))}`)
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
        var claude, fresh, win, _394_39_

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
            this.follow((((_394_39_=this.claudeCwd) != null ? _394_39_ : this.folders[0])),this.claudeSession)
        }
        return await this.kitty.send(win,msg,opt)
    }

    return coco
})()

export default coco;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvY29jby9jb2NvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FBVSxVQUFBO0lBQU07SUFBTTtJQUFLO0lBQUk7O09BQ2YsZ0JBQUE7T0FBVSxZQUFBO09BQU0sYUFBQTtPQUFPLGVBQUE7T0FBUyxhQUFBOztPQUM1QyxTQUFBO09BQUcsVUFBQTtPQUFJLGVBQUE7OztBQUVWLFFBQUQ7O0lBWUksTUFBQyxXQUFRO0lBQ1QsTUFBQyxXQUFRO2FBRVQsTUFBRzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O1FBRUMsS0FBQyxpQkFBYyxjQUFBLElBQUssc0NBQU0sVUFBVTtRQUNwQyxLQUFDLHFCQUFjLGNBQUEsSUFBSywyQ0FBVyxRQUFRO1FBQ3ZDLEtBQUMsT0FBYyxjQUFBLElBQUs7UUFDcEIsS0FBQyxtQkFBYyxjQUFBLElBQUssNENBQVk7UUFDaEMsS0FBQyxtQkFBYyxjQUFBLElBQUssd0NBQVEsT0FBTztRQUNuQyxLQUFDLFlBQWMsY0FBQSxJQUFLO1FBQ3BCLEtBQUMscUJBQWMsY0FBQSxJQUFLLDBDQUFVLE1BQU0sUUFBUTtRQUM1QyxLQUFDLFVBQWMsY0FBQSxJQUFLO1FBQ3BCLEtBQUMsc0JBQWMsY0FBQSxJQUFLLDJDQUFXLEtBQUs7UUFDcEMsS0FBQyxjQUFrQjtRQUNuQixLQUFDLGFBQWtCLFFBQU8sS0FBSSxjQUFBLElBQUssdUJBQVUsSUFBSSxLQUFDOzs7b0JBRXREOztjQUVNLElBQUksTUFBTSxLQUFDLEtBQUksS0FBSztRQUN0QixLQUFDLGFBQWEsTUFBTSxLQUFLLEtBQUMsT0FBTyxRQUFRO1FBQ3pDLEtBQUMsV0FBYSxNQUFNLEtBQUssS0FBQyxPQUFPLFFBQVE7Y0FDdkMsSUFBSSxPQUFPLEtBQUM7UUFDZCxLQUFDLFNBQVMsSUFBSSxhQUFhLEtBQUM7a0JBQ3RCLG1CQUFTLFNBQVE7O1lBQ25CLEtBQUMsT0FBTyxLQUFLLFFBQVE7bUJBQ3JCLEtBQUMsT0FBTyxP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
