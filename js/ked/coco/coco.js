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
        var _24_32_, _25_36_, _27_34_, _28_34_

        this["onPrompt"] = this["onPrompt"].bind(this)
        this["call"] = this["call"].bind(this)
        this["pollFeed"] = this["pollFeed"].bind(this)
        this["unfollow"] = this["unfollow"].bind(this)
        this["follow"] = this["follow"].bind(this)
        this["feeding"] = this["feeding"].bind(this)
        this["useClaude"] = this["useClaude"].bind(this)
        this["onLine"] = this["onLine"].bind(this)
        this["onConnection"] = this["onConnection"].bind(this)
        this.dir = ((_24_32_=(opt != null ? opt.dir : undefined)) != null ? _24_32_ : bridge.DIR)
        this.folders = ((_25_36_=(opt != null ? opt.folders : undefined)) != null ? _25_36_ : [process.cwd()])
        this.log = (opt != null ? opt.log : undefined)
        this.kitty = ((_27_34_=(opt != null ? opt.kitty : undefined)) != null ? _27_34_ : new kitty)
        this.tools = ((_28_34_=(opt != null ? opt.tools : undefined)) != null ? _28_34_ : kedmcp.schemas())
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
                socket.write(JSON.stringify({id:msg.id,tools:bridge.toolList(this.tools)}) + '\n')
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

        dir = sessions.projectDir(cwd)
        if (dir === this.feedDir && session === this.feedSession && this.feedTimer)
        {
            return
        }
        this.unfollow()
        this.feedDir = dir
        this.feedSession = session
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

    coco.prototype["call"] = async function (name, args)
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
            answer = await kedmcp[name](((args != null ? args : {})),this.claudeCwd)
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
        var sent, _149_28_

        this.follow((((_149_28_=this.claudeCwd) != null ? _149_28_ : this.folders[0])),this.claudeSession)
        sent = await this.kitty.prompt(msg,Object.assign({pid:this.claudePid},opt))
        if (!sent)
        {
            return post.emit('message',{error:'claude window not found'})
        }
    }

    return coco
})()

export default coco;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvY29jby9jb2NvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FlVSxVQUFBO0lBQU07SUFBTTtJQUFLOztPQUNYLGFBQUE7T0FBTyxZQUFBO09BQU0sYUFBQTtPQUFPLGVBQUE7O09BQ2hDLFNBQUE7T0FBRyxVQUFBO09BQUksZUFBQTs7O0FBRVYsUUFBRDs7YUFFSSxNQUFHOzs7Ozs7Ozs7Ozs7O1FBRUMsS0FBQyxpQkFBYyxjQUFBLElBQUssc0NBQU0sT0FBTztRQUNqQyxLQUFDLHFCQUFjLGNBQUEsSUFBSywyQ0FBVyxRQUFRO1FBQ3ZDLEtBQUMsT0FBYyxjQUFBLElBQUs7UUFDcEIsS0FBQyxtQkFBYyxjQUFBLElBQUssNENBQVk7UUFDaEMsS0FBQyxtQkFBYyxjQUFBLElBQUssd0NBQVEsT0FBTztRQUNuQyxLQUFDLGNBQWtCOzs7b0JBRXZCOztjQUVNLElBQUksTUFBTSxLQUFDLEtBQUksS0FBSztRQUN0QixLQUFDLGFBQWEsTUFBTSxLQUFLLEtBQUMsT0FBTyxRQUFRO1FBQ3pDLEtBQUMsV0FBYSxNQUFNLEtBQUssS0FBQyxPQUFPLFFBQVE7Y0FDdkMsSUFBSSxPQUFPLEtBQUM7UUFDZCxLQUFDLFNBQVMsSUFBSSxhQUFhLEtBQUM7a0JBQ3RCLG1CQUFTLFNBQVE7O1lBQ25CLEtBQUMsT0FBTyxLQUFLLFFBQVE7bUJBQ3JCLEtBQUMsT0FBTyxPQUFPLEtBQUMsV0FBVzs7Y0FDN0IsS0FBQztRQUNILEtBQUssR0FBRyxjQUFjLEtBQUM7WUFDWSxLQUFDOztZQUFwQyxZQUFJLGdCQUFnQixLQUFDOzs7O29CQUV6Qjs7cUJBRU0sSUFBSSxNQUFNLEtBQUMsU0FBUyxLQUFLLFdBQVUsSUFBSSxRQUFRLElBQUksUUFBUSxLQUFDLFdBQVMsS0FBSzs7O29CQUVoRiwrQkFBWTs7b0JBRUgsU0FBWSxLQUFDOzs7O1FBQ2xCLEtBQUMsVUFBVTtZQUNPLEtBQUM7O3lCQUFqQixLQUFDOzs7O29CQUVQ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
