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
    function coco (opt)
    {
        var _27_32_, _28_36_, _30_34_, _31_34_, _33_36_, _35_37_

        this["onPrompt"] = this["onPrompt"].bind(this)
        this["claudeOf"] = this["claudeOf"].bind(this)
        this["claudeInfo"] = this["claudeInfo"].bind(this)
        this["call"] = this["call"].bind(this)
        this["resumePos"] = this["resumePos"].bind(this)
        this["pollFeed"] = this["pollFeed"].bind(this)
        this["unfollow"] = this["unfollow"].bind(this)
        this["follow"] = this["follow"].bind(this)
        this["feeding"] = this["feeding"].bind(this)
        this["useClaude"] = this["useClaude"].bind(this)
        this["adopts"] = this["adopts"].bind(this)
        this["transcriptTime"] = this["transcriptTime"].bind(this)
        this["projectDir"] = this["projectDir"].bind(this)
        this["onLine"] = this["onLine"].bind(this)
        this["onConnection"] = this["onConnection"].bind(this)
        this.dir = ((_27_32_=(opt != null ? opt.dir : undefined)) != null ? _27_32_ : kedbridge.DIR)
        this.folders = ((_28_36_=(opt != null ? opt.folders : undefined)) != null ? _28_36_ : [process.cwd()])
        this.log = (opt != null ? opt.log : undefined)
        this.kitty = ((_30_34_=(opt != null ? opt.kitty : undefined)) != null ? _30_34_ : new kitty)
        this.tools = ((_31_34_=(opt != null ? opt.tools : undefined)) != null ? _31_34_ : kedmcp.schemas())
        this.projects = (opt != null ? opt.projects : undefined)
        this.claudes = ((_33_36_=(opt != null ? opt.claudes : undefined)) != null ? _33_36_ : slash.untilde('~/.claude/sessions'))
        this.resume = (opt != null ? opt.resume : undefined)
        this.children = ((_35_37_=(opt != null ? opt.children : undefined)) != null ? _35_37_ : coco.children)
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
        result = await this.call(msg.name,msg.args,(socket.claude != null ? socket.claude.cwd : undefined))
        if (!socket.destroyed)
        {
            return socket.write(JSON.stringify({id:msg.id,result:result}) + '\n')
        }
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
        var dir

        dir = this.projectDir(cwd)
        if (dir === this.feedDir && session === this.feedSession && this.feedTimer)
        {
            return
        }
        this.unfollow()
        this.feedDir = dir
        this.feedSession = session
        if (this.log)
        {
            console.log('follow',((session != null ? session : 'newest')),cwd)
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
        var file, found, msg, update

        if (!this.feedDir)
        {
            return
        }
        if (_k_.isStr(this.feedSession))
        {
            file = slash.path(this.feedDir,`${this.feedSession}.jsonl`)
        }
        if (!file || !fs.existsSync(file))
        {
            file = sessions.latest(this.feedDir)
        }
        if (!file)
        {
            return
        }
        if (file !== (this.feed != null ? this.feed.file : undefined))
        {
            this.feed = new sessions(file,((this.feed ? 0 : this.resumePos(file))))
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
        var claude, fresh, win, _232_39_

        win = await this.kitty.findWindow(this.claudePid)
        if (!win)
        {
            return post.emit('message',{error:'coco not found'})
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
            this.follow((((_232_39_=this.claudeCwd) != null ? _232_39_ : this.folders[0])),this.claudeSession)
        }
        return await this.kitty.send(win,msg,opt)
    }

    return coco
})()

export default coco;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvY29jby9jb2NvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FrQlUsVUFBQTtJQUFNO0lBQU07SUFBSzs7T0FDWCxnQkFBQTtPQUFVLFlBQUE7T0FBTSxhQUFBO09BQU8sZUFBQTtPQUFTLGFBQUE7O09BQzVDLFNBQUE7T0FBRyxVQUFBO09BQUksZUFBQTs7O0FBRVYsUUFBRDs7YUFFSSxNQUFHOzs7Ozs7Ozs7Ozs7Ozs7Ozs7O1FBRUMsS0FBQyxpQkFBYyxjQUFBLElBQUssc0NBQU0sVUFBVTtRQUNwQyxLQUFDLHFCQUFjLGNBQUEsSUFBSywyQ0FBVyxRQUFRO1FBQ3ZDLEtBQUMsT0FBYyxjQUFBLElBQUs7UUFDcEIsS0FBQyxtQkFBYyxjQUFBLElBQUssNENBQVk7UUFDaEMsS0FBQyxtQkFBYyxjQUFBLElBQUssd0NBQVEsT0FBTztRQUNuQyxLQUFDLFlBQWMsY0FBQSxJQUFLO1FBQ3BCLEtBQUMscUJBQWMsY0FBQSxJQUFLLDBDQUFVLE1BQU0sUUFBUTtRQUM1QyxLQUFDLFVBQWMsY0FBQSxJQUFLO1FBQ3BCLEtBQUMsc0JBQWMsY0FBQSxJQUFLLDJDQUFXLEtBQUs7UUFDcEMsS0FBQyxjQUFrQjtRQUNuQixLQUFDLGFBQWtCLFFBQU8sS0FBSSxjQUFBLElBQUssdUJBQVUsSUFBSSxLQUFDOzs7b0JBRXREOztjQUVNLElBQUksTUFBTSxLQUFDLEtBQUksS0FBSztRQUN0QixLQUFDLGFBQWEsTUFBTSxLQUFLLEtBQUMsT0FBTyxRQUFRO1FBQ3pDLEtBQUMsV0FBYSxNQUFNLEtBQUssS0FBQyxPQUFPLFFBQVE7Y0FDdkMsSUFBSSxPQUFPLEtBQUM7UUFDZCxLQUFDLFNBQVMsSUFBSSxhQUFhLEtBQUM7a0JBQ3RCLG1CQUFTLFNBQVE7O1lBQ25CLEtBQUMsT0FBTyxLQUFLLFFBQVE7bUJBQ3JCLEtBQUMsT0FBTyxPQUFPLEtBQUMsV0FBVzs7Y0FDN0IsS0FBQztRQUNILEtBQUssR0FBRyxjQUFjLEtBQUM7Y0FDckIsS0FBQyxPQUFPO1lBQ3lCLEtBQUM7O1lBQXBDLFlBQUksZ0JBQWdCLEtBQUM7Ozs7b0JBRXpCOztxQkFFTSxJQUFJLE1BQU0sS0FBQyxTQUFTLEtBQUssV0FBVSxJQUFJLFFBQVEsSUFBSSxRQUFRLEtBQUMsV0FBUyxLQUFLOzs7b0JBRWhGLCtCQUFZOztvQkFFSCxTQUFZLEtBQUM7Ozs7UUFDbEIsS0FBQyxVQUFVO1lBQ08sS0FBQzs7eUJBQWpCLEtBQUM7Ozs7b0JBRVA7Ozs7UUFFSSxLQUFLLGVBQWUsY0FBYyxLQUFDO1FBQ25DLEtBQUMsT0FBTztRQUNSLEtBQUM7NEJBQ2EsTUFBTSxLQUFLLEtBQUM7OztZQUF0QjtZQUNBLE9BQU87O1FBQ1gsS0FBQyxRQUFRO1lBQ2lCLEtBQUM7O2tCQUF6QixJQUFJLE9BQU8sS0FBQzs7YUFDTCxLQUFDOzs7O1FBQ1YsU0FBUyxLQUFDO1FBQ1YsS0FBQyxTQUFTO2tCQUNKLGtCQUFTOzttQkFBWSxPQUFPLE1BQU07O3FCQUN0QyxJQUFJLE9BQU8sS0FBQzs7O29CQUVsQiwyQkFBYzs7OztRQUVWLEtBQUMsUUFBUSxJQUFJO1FBQ2IsT0FBTyxHQUFHOztRQUNWLE9BQU8sR0FBRzs7bUJBQVcsS0FBQyxRQUFRLE9BQU87O1FBQ3JDLFFBQVEsU0FBUyxpQkFBZ0IsTUFBTTtRQUN2QyxNQUFNLEdBQUc7O2VBQ1QsTUFBTSxHQUFHLGtCQUFROzttQkFBUyxLQUFDLE9BQU8sT0FBTzs7OztvQkFFN0MsMkJBQVEsUUFBTzs7Ozs7O1lBR1AsTUFBTSxLQUFLLE1BQU07O2VBQ2Y7Ozs7YUFFSCxJQUFJOztZQUNILE9BQU8sVUFBUyxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxRQUFRLElBQUk7Z0JBQ3hCLEtBQUMsT0FBTyxPQUFPOztnQkFBM0MsS0FBQyxVQUFVLE9BQU87Ozs7WUFFTSxPQUFPLFVBQVcsS0FBQyxPQUFPLE9BQU87O1lBQTdELEtBQUMsVUFBVSxPQUFPOztZQUNmLElBQUk7O2lCQUNtRixPQUFPOztnQkFBN0YsT0FBTyxNQUFNLEtBQUssV0FBVSxHQUFHLElBQUksR0FBRyxNQUFNLFVBQVUsU0FBUyxLQUFDLFdBQVU7Ozs7UUFFOUUsZUFBVSxLQUFDLEtBQUssSUFBSSxLQUFLLElBQUksTUFBSyxPQUFPLGlCQUFQLE9BQU8sT0FBUTthQUNrQixPQUFPOzttQkFBMUUsT0FBTyxNQUFNLEtBQUssV0FBVSxHQUFHLElBQUksR0FBRyxPQUFPLFdBQVU7Ozs7b0JBRTNELHlCQUFZOztnQkFBTyxLQUFDLFdBQVcsTUFBTSxLQUFLLEtBQUMsU0FBUyxTQUFTLE9BQU8sUUFBUSxTQUFTLFdBQVc7OztvQkFFaEcsNkJBQWdCLEtBQUk7O2NBRUcsVUFBUCxXQUErQixVQUFYOzttQkFBOUI7Ozs7bUJBRUUsR0FBRyxTQUFTLE1BQU0sS0FBSyxLQUFDLFdBQVcsUUFBUSxrQkFBa0I7O2VBQzNEOzttQkFDRjs7OztvQkFFUixxQkFBUTs7OztZQUVNLEtBQUMsYUFBYyxPQUFPLFFBQU8sS0FBQyxhQUFjLE9BQU8sWUFBVyxLQUFDOzttQkFBdkU7O1FBQ0YsT0FBTyxLQUFDLGVBQWUsT0FBTyxJQUFJLE9BQU87WUFDOUIsUUFBUTs7bUJBQWpCOzthQUNZLEtBQUM7O21CQUFiOztlQUNGLE9BQU8sS0FBQyxlQUFlLEtBQUMsVUFBVSxLQUFDOzs7b0JBRXZDLHdCQUFXOztRQUVQLEtBQUMsWUFBWSxPQUFPO1FBQ3BCLEtBQUMsWUFBWSxPQUFPO1FBQ3BCLEtBQUMsZ0JBQWdCLE9BQU87WUFDMkIsVUFBZCxPQUFPOzttQkFBNUMsS0FBQyxPQUFPLE9BQU8sSUFBSSxPQUFPOzs7O29CQUU5Qjs7Z0JBQVksS0FBQzs7O29CQUViLHFCQUFRLEtBQUk7Ozs7UUFFUixNQUFNLEtBQUMsV0FBVztZQUNiLFFBQU8sS0FBQyxXQUFZLFlBQVcsS0FBQyxlQUFnQixLQUFDOzs7O1FBQ3RELEtBQUM7UUFDRCxLQUFDLFVBQWM7UUFDZixLQUFDLGNBQWM7WUFDMEIsS0FBQzs7WUFBMUMsWUFBSSxXQUFVLGtCQUFBLFVBQVUsV0FBVTs7UUFDbEMsS0FBSyxLQUFLLGVBQWU7UUFDekIsS0FBQyxZQUFZLFlBQVksS0FBQyxTQUFTO2VBQ25DLEtBQUMsVUFBVTs7O29CQUVmOztZQUVnQyxLQUFDOztZQUE3QixjQUFjLEtBQUM7O1lBQzJCLEtBQUM7O1lBQTNDLEtBQUssS0FBSyxtQkFBa0IsS0FBSzs7UUFDakMsS0FBQyxZQUFZO1FBQ2IsS0FBQyxVQUFZO1FBQ2IsS0FBQyxPQUFZO3NCQUNOLEtBQUM7OztvQkFFWjs7OzthQUVhLEtBQUM7Ozs7WUFDNEQsVUFBaEIsS0FBQzs7WUFBdkQsT0FBTyxNQUFNLEtBQUssS0FBQyxXQUFXLEtBQUM7O2FBQ1EsU0FBWSxHQUFHLFdBQVc7O1lBQWpFLE9BQU8sU0FBUyxPQUFPLEtBQUM7O2FBQ2Y7Ozs7WUFDTixVQUFRLEtBQUMsZUFBRCxLQUFDLEtBQU07O1lBQ2QsS0FBQyxXQUFXLFNBQVMsT0FBTSxLQUFDLE9BQU8sSUFBSSxLQUFDLFVBQVU7a0JBQ2dCLFVBQWhCLEtBQUM7O2dCQUFuRCxLQUFLLEtBQUssZUFBZSxNQUFNLEtBQUs7O1lBQ3BDLFFBQVEsU0FBUyxRQUFRO2dCQUM0Qzs7Z0JBQXJFLEtBQUssS0FBSyxtQkFBa0IsTUFBTSxNQUFNLE1BQU0sT0FBTyxNQUFNOzs7NEJBQ3BELEtBQUMsS0FBSzs7O1lBQWI7WUFDQSxLQUFLLEtBQUssbUJBQW1CLElBQUksS0FBSzs7NkJBQzVCLEtBQUMsS0FBSzs7O1lBQWhCO1lBQ0EsS0FBSyxLQUFLLGtCQUFrQjs7OztvQkFFcEMsd0JBQVc7Ozs7UUFFUCxTQUFTLEtBQUM7ZUFDSCxLQUFDO2FBQ0gsaUJBQUEsT0FBUSxzQkFBUSxpQkFBYSxPQUFPLFNBQU87Ozs7OztnQkFFNUIsT0FBTyxPQUFPLEdBQUcsU0FBUyxNQUFNOzt1QkFBOUMsT0FBTzs7O2VBQ1A7O21CQUNGOzs7O29CQUVSLHlCQUFNLE1BQUssTUFBSzs7OzthQUUyQyxPQUFPLFVBQVU7O21CQUF0RSxVQUFVLDZCQUE2Qjs7WUFDdEIsS0FBQzs7WUFBcEIsaUJBQVM7Ozs7WUFFTCxlQUFVLE9BQU8sUUFBTyxlQUFBLGNBQVksY0FBQSxNQUFNLEtBQUM7O2VBQ3pDOzttQkFDQSxVQUFVLFlBQVksSUFBSTs7YUFDUSxpQkFBQSxPQUFROzttQkFBOUMsVUFBVSxZQUFZLE9BQU87O2VBQy9CLFVBQVUsV0FBVzs7O0lBRXpCLE1BQUMsdUJBQVU7Ozs7OztZQUdILE9BQU8sR0FBRyxzQkFBc0IsWUFBWSxlQUFlO21CQUMzRCxLQUFLLE9BQU8sTUFBTSxPQUFPLGlCQUFROzt1QkFBTSxFQUFFO2VBQVEsY0FBSzs7dUJBQU0sU0FBUzs7O2VBQ25FOzs7Ozs7b0JBR1YseUJBQVk7Ozs7OztZQUdKLE9BQU8sS0FBSyxNQUFNLEdBQUcsYUFBYSxNQUFNLEtBQUssS0FBQyxXQUFXLFlBQVk7Z0JBQ1IsVUFBWixLQUFLLFFBQWlDLFVBQWxCLEtBQUs7O3dCQUF4RSxJQUFJLElBQUksSUFBSSxLQUFLLElBQUksUUFBUSxLQUFLOzs7ZUFDbEM7O21CQUNGOzs7O29CQUVSLHVCQUFVOzs7O1FBRU4sT0FBVztRQUNYLFdBQVc7UUFDWCxRQUFZO1FBQ1osV0FBZTtlQUNULEtBQUs7O1lBQ1AsSUFBSSxLQUFLO2dCQUNHLEtBQUssSUFBSTs7Z0JBQXJCOztZQUNBLEtBQUssSUFBSTtZQUNULE9BQU8sS0FBQyxXQUFXO2dCQUNoQjs7Z0JBQ0MsT0FBTyxLQUFDLGVBQWUsS0FBSyxJQUFJLEtBQUs7b0JBQ2xDLE9BQU87O29CQUNOLE9BQVc7b0JBQ1gsV0FBVzs7O1lBQ25CLE9BQU8sS0FBSyxPQUFPLEtBQUMsU0FBUzs7Z0JBQ2pDLGVBQUEsT0FBTyxLQUFDLFdBQVc7OztvQkFFdkIsNkJBQVUsS0FBSTs7OztRQUVWLFlBQU8sS0FBQyxNQUFNLFdBQVcsS0FBQzthQUMwQjs7bUJBQWxELEtBQUssS0FBSyxXQUFVLE1BQU07O1lBQ0UsSUFBSTs7WUFBbEMsU0FBUyxLQUFDLFNBQVMsSUFBSTs7UUFDdkIsUUFBUyxZQUFnQixLQUFDLGFBQWEsS0FBQyxlQUFlLE9BQU8sSUFBSSxPQUFPLFlBQVksS0FBQyxlQUFlLEtBQUMsVUFBVSxLQUFDO1lBQzlHOztZQUFRLEtBQUMsVUFBVTs7OztZQUNYLEtBQUMsbUJBQVEsS0FBQyxnQ0FBWSxLQUFDLFFBQVEsS0FBSSxLQUFDOztxQkFDN0MsS0FBQyxNQUFNLEtBQUssSUFBSSxJQUFJOzs7V0FsTjdCOzs7ZUFvTk0ifQ==
