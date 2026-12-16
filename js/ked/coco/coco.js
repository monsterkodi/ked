var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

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
        if (msg.name === 'followSession')
        {
            result = this.announce((msg.args != null ? msg.args.transcript : undefined),socket.claude)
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
        var claude, fresh, win, _286_39_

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
            this.follow((((_286_39_=this.claudeCwd) != null ? _286_39_ : this.folders[0])),this.claudeSession)
        }
        return await this.kitty.send(win,msg,opt)
    }

    return coco
})()

export default coco;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvY29jby9jb2NvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FrQlUsVUFBQTtJQUFNO0lBQU07SUFBSzs7T0FDWCxnQkFBQTtPQUFVLFlBQUE7T0FBTSxhQUFBO09BQU8sZUFBQTtPQUFTLGFBQUE7O09BQzVDLFNBQUE7T0FBRyxVQUFBO09BQUksZUFBQTs7O0FBRVYsUUFBRDs7SUFFSSxNQUFDLFdBQVE7YUFFVCxNQUFHOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7UUFFQyxLQUFDLGlCQUFjLGNBQUEsSUFBSyxzQ0FBTSxVQUFVO1FBQ3BDLEtBQUMscUJBQWMsY0FBQSxJQUFLLDJDQUFXLFFBQVE7UUFDdkMsS0FBQyxPQUFjLGNBQUEsSUFBSztRQUNwQixLQUFDLG1CQUFjLGNBQUEsSUFBSyw0Q0FBWTtRQUNoQyxLQUFDLG1CQUFjLGNBQUEsSUFBSyx3Q0FBUSxPQUFPO1FBQ25DLEtBQUMsWUFBYyxjQUFBLElBQUs7UUFDcEIsS0FBQyxxQkFBYyxjQUFBLElBQUssMENBQVUsTUFBTSxRQUFRO1FBQzVDLEtBQUMsVUFBYyxjQUFBLElBQUs7UUFDcEIsS0FBQyxzQkFBYyxjQUFBLElBQUssMkNBQVcsS0FBSztRQUNwQyxLQUFDLGNBQWtCO1FBQ25CLEtBQUMsYUFBa0IsUUFBTyxLQUFJLGNBQUEsSUFBSyx1QkFBVSxJQUFJLEtBQUM7OztvQkFFdEQ7O2NBRU0sSUFBSSxNQUFNLEtBQUMsS0FBSSxLQUFLO1FBQ3RCLEtBQUMsYUFBYSxNQUFNLEtBQUssS0FBQyxPQUFPLFFBQVE7UUFDekMsS0FBQyxXQUFhLE1BQU0sS0FBSyxLQUFDLE9BQU8sUUFBUTtjQUN2QyxJQUFJLE9BQU8sS0FBQztRQUNkLEtBQUMsU0FBUyxJQUFJLGFBQWEsS0FBQztrQkFDdEIsbUJBQVMsU0FBUTs7WUFDbkIsS0FBQyxPQUFPLEtBQUssUUFBUTttQkFDckIsS0FBQyxPQUFPLE9BQU8sS0FBQyxXQUFXOztjQUM3QixLQUFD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
