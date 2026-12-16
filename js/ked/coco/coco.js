var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var coco

import kxk from "../../kxk.js"
let slash = kxk.slash
let post = kxk.post
let nfs = kxk.nfs

import bridge from "./bridge.js"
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
        var _27_32_, _28_36_, _30_34_, _31_34_, _33_36_

        this["onPrompt"] = this["onPrompt"].bind(this)
        this["claudeOf"] = this["claudeOf"].bind(this)
        this["call"] = this["call"].bind(this)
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
        this.dir = ((_27_32_=(opt != null ? opt.dir : undefined)) != null ? _27_32_ : bridge.DIR)
        this.folders = ((_28_36_=(opt != null ? opt.folders : undefined)) != null ? _28_36_ : [process.cwd()])
        this.log = (opt != null ? opt.log : undefined)
        this.kitty = ((_30_34_=(opt != null ? opt.kitty : undefined)) != null ? _30_34_ : new kitty)
        this.tools = ((_31_34_=(opt != null ? opt.tools : undefined)) != null ? _31_34_ : kedmcp.schemas())
        this.projects = (opt != null ? opt.projects : undefined)
        this.claudes = ((_33_36_=(opt != null ? opt.claudes : undefined)) != null ? _33_36_ : slash.untilde('~/.claude/sessions'))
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
                socket.write(JSON.stringify({id:msg.id,tools:bridge.toolList(this.tools)}) + '\n')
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

        if (!this.claudePid)
        {
            return true
        }
        if (claude.pid === this.claudePid && claude.session === this.claudeSession)
        {
            return true
        }
        time = this.transcriptTime(claude.cwd,claude.session)
        return time > 0 && time > this.transcriptTime(this.claudeCwd,this.claudeSession)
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
            this.feed = new sessions(file,((this.feed ? 0 : undefined)))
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

    coco.prototype["call"] = async function (name, args, cwd)
    {
        var answer

        if (!kedmcp.schemas()[name])
        {
            return bridge.errorResult(`unknown tool: ${name}`)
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
            return bridge.errorResult(err.message)
        }
        if ((answer != null ? answer.error : undefined))
        {
            return bridge.errorResult(answer.error)
        }
        return bridge.textResult(answer)
    }

    coco.prototype["claudeOf"] = function (pid)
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

    coco.prototype["onPrompt"] = async function (msg, opt)
    {
        var claude, win, _191_40_

        win = await this.kitty.findWindow(this.claudePid)
        if (!win)
        {
            return post.emit('message',{error:'coco not found'})
        }
        if (win.pid)
        {
            claude = this.claudeOf(win.pid)
        }
        if (claude)
        {
            this.useClaude(claude)
        }
        else
        {
            this.follow((((_191_40_=this.claudeCwd) != null ? _191_40_ : this.folders[0])),this.claudeSession)
        }
        return await this.kitty.send(win,msg,opt)
    }

    return coco
})()

export default coco;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvY29jby9jb2NvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FrQlUsVUFBQTtJQUFNO0lBQU07SUFBSzs7T0FDWCxhQUFBO09BQU8sWUFBQTtPQUFNLGFBQUE7T0FBTyxlQUFBO09BQVMsYUFBQTs7T0FDekMsU0FBQTtPQUFHLFVBQUE7T0FBSSxlQUFBOzs7QUFFVixRQUFEOzthQUVJLE1BQUc7Ozs7Ozs7Ozs7Ozs7Ozs7O1FBRUMsS0FBQyxpQkFBYyxjQUFBLElBQUssc0NBQU0sT0FBTztRQUNqQyxLQUFDLHFCQUFjLGNBQUEsSUFBSywyQ0FBVyxRQUFRO1FBQ3ZDLEtBQUMsT0FBYyxjQUFBLElBQUs7UUFDcEIsS0FBQyxtQkFBYyxjQUFBLElBQUssNENBQVk7UUFDaEMsS0FBQyxtQkFBYyxjQUFBLElBQUssd0NBQVEsT0FBTztRQUNuQyxLQUFDLFlBQWMsY0FBQSxJQUFLO1FBQ3BCLEtBQUMscUJBQWMsY0FBQSxJQUFLLDBDQUFVLE1BQU0sUUFBUTtRQUM1QyxLQUFDLGNBQWtCO1FBQ25CLEtBQUMsYUFBa0IsUUFBTyxLQUFJLGNBQUEsSUFBSyx1QkFBVSxJQUFJLEtBQUM7OztvQkFFdEQ7O2NBRU0sSUFBSSxNQUFNLEtBQUMsS0FBSSxLQUFLO1FBQ3RCLEtBQUMsYUFBYSxNQUFNLEtBQUssS0FBQyxPQUFPLFFBQVE7UUFDekMsS0FBQyxXQUFhLE1BQU0sS0FBSyxLQUFDLE9BQU8sUUFBUTtjQUN2QyxJQUFJLE9BQU8sS0FBQztRQUNkLEtBQUMsU0FBUyxJQUFJLGFBQWEsS0FBQztrQkFDdEIsbUJBQVMsU0FBUTs7WUFDbkIsS0FBQyxPQUFPLEtBQUssUUFBUTttQkFDckIsS0FBQyxPQUFPLE9BQU8sS0FBQyxXQUFXOztjQUM3QixLQUFDO1FBQ0gsS0FBSyxHQUFHLGNBQWMsS0FBQztjQUNyQixLQUFDLE9BQU87WUFDeUIsS0FBQzs7WUFBcEMsWUFBSSxnQkFBZ0IsS0FBQzs7OztvQkFFekI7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
