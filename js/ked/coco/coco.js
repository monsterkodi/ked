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

import fs from "fs"
import net from "net"
import readline from "readline"


coco = (function ()
{
    function coco (opt)
    {
        var _26_32_, _27_36_, _29_34_, _30_34_

        this["onPrompt"] = this["onPrompt"].bind(this)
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
        this.dir = ((_26_32_=(opt != null ? opt.dir : undefined)) != null ? _26_32_ : bridge.DIR)
        this.folders = ((_27_36_=(opt != null ? opt.folders : undefined)) != null ? _27_36_ : [process.cwd()])
        this.log = (opt != null ? opt.log : undefined)
        this.kitty = ((_29_34_=(opt != null ? opt.kitty : undefined)) != null ? _29_34_ : new kitty)
        this.tools = ((_30_34_=(opt != null ? opt.tools : undefined)) != null ? _30_34_ : kedmcp.schemas())
        this.projects = (opt != null ? opt.projects : undefined)
        this.clients = new Set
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
        var file, msg, update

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

    coco.prototype["onPrompt"] = async function (msg, opt)
    {
        var sent, _171_28_

        this.follow((((_171_28_=this.claudeCwd) != null ? _171_28_ : this.folders[0])),this.claudeSession)
        sent = await this.kitty.prompt(msg,Object.assign({pid:this.claudePid},opt))
        if (!sent)
        {
            return post.emit('message',{error:'claude window not found'})
        }
    }

    return coco
})()

export default coco;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvY29jby9jb2NvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FpQlUsVUFBQTtJQUFNO0lBQU07SUFBSzs7T0FDWCxhQUFBO09BQU8sWUFBQTtPQUFNLGFBQUE7T0FBTyxlQUFBOztPQUNoQyxTQUFBO09BQUcsVUFBQTtPQUFJLGVBQUE7OztBQUVWLFFBQUQ7O2FBRUksTUFBRzs7Ozs7Ozs7Ozs7Ozs7OztRQUVDLEtBQUMsaUJBQWMsY0FBQSxJQUFLLHNDQUFNLE9BQU87UUFDakMsS0FBQyxxQkFBYyxjQUFBLElBQUssMkNBQVcsUUFBUTtRQUN2QyxLQUFDLE9BQWMsY0FBQSxJQUFLO1FBQ3BCLEtBQUMsbUJBQWMsY0FBQSxJQUFLLDRDQUFZO1FBQ2hDLEtBQUMsbUJBQWMsY0FBQSxJQUFLLHdDQUFRLE9BQU87UUFDbkMsS0FBQyxZQUFjLGNBQUEsSUFBSztRQUNwQixLQUFDLGNBQWtCOzs7b0JBRXZCOztjQUVNLElBQUksTUFBTSxLQUFDLEtBQUksS0FBSztRQUN0QixLQUFDLGFBQWEsTUFBTSxLQUFLLEtBQUMsT0FBTyxRQUFRO1FBQ3pDLEtBQUMsV0FBYSxNQUFNLEtBQUssS0FBQyxPQUFPLFFBQVE7Y0FDdkMsSUFBSSxPQUFPLEtBQUM7UUFDZCxLQUFDLFNBQVMsSUFBSSxhQUFhLEtBQUM7a0JBQ3RCLG1CQUFTLFNBQVE7O1lBQ25CLEtBQUMsT0FBTyxLQUFLLFFBQVE7bUJBQ3JCLEtBQUMsT0FBTyxPQUFPLEtBQUMsV0FBVzs7Y0FDN0IsS0FBQztRQUNILEtBQUssR0FBRyxjQUFjLEtBQUM7WUFDWSxLQUFDOztZQUFwQyxZQUFJLGdCQUFnQixLQUFDOzs7O29CQUV6Qjs7cUJBRU0sSUFBSSxNQUFNLEtBQUMsU0FBUyxLQUFLLFdBQVUsSUFBSSxRQUFRLElBQUksUUFBUSxLQUFDLFdBQVMsS0FBSzs7O29CQUVoRiwrQkFBWTs7b0JBRUgsU0FBWSxLQUFDOzs7O1FBQ2xCLEtBQUMsVUFBVTtZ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
