var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (a == null || b == null) { return false }; if (Array.isArray(a) !== Array.isArray(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var coco

import kxk from "../../kxk.js"
let slash = kxk.slash
let post = kxk.post
let nfs = kxk.nfs

import bridge from "./bridge.js"
import kitty from "./kitty.js"
import kedTools from "./kedTools.js"
import sessions from "./sessions.js"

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
        this.tools = ((_28_34_=(opt != null ? opt.tools : undefined)) != null ? _28_34_ : kedTools.schemas())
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
        if (_k_.isStr(claude.cwd))
        {
            return this.follow(claude.cwd)
        }
    }

    coco.prototype["feeding"] = function ()
    {
        return (this.feed != null)
    }

    coco.prototype["follow"] = function (cwd)
    {
        var dir

        dir = sessions.projectDir(cwd)
        if (dir === this.feedDir && this.feedTimer)
        {
            return
        }
        this.unfollow()
        this.feedDir = dir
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
        return this.feed = null
    }

    coco.prototype["pollFeed"] = function ()
    {
        var file, msg, update

        if (!this.feedDir)
        {
            return
        }
        file = sessions.latest(this.feedDir)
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

        if (!kedTools.schemas()[name])
        {
            return bridge.errorResult(`unknown tool: ${name}`)
        }
        if (this.log)
        {
            console.log(`⚙ ${name}`)
        }
        try
        {
            answer = await kedTools[name](((args != null ? args : {})),this.claudeCwd)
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
        var sent, _145_27_

        this.follow(((_145_27_=this.claudeCwd) != null ? _145_27_ : this.folders[0]))
        sent = await this.kitty.prompt(msg,Object.assign({pid:this.claudePid},opt))
        if (!sent)
        {
            return post.emit('message',{error:'claude window not found'})
        }
    }

    return coco
})()

export default coco;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jby5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvY29jby9jb2NvLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FlVSxVQUFBO0lBQU07SUFBTTtJQUFLOztPQUNYLGFBQUE7T0FBTyxZQUFBO09BQU0sZUFBQTtPQUFTLGVBQUE7O09BQ2xDLFVBQUE7T0FBSSxlQUFBOzs7QUFFUCxRQUFEOzthQUVJLE1BQUc7Ozs7Ozs7Ozs7Ozs7UUFFQyxLQUFDLGlCQUFjLGNBQUEsSUFBSyxzQ0FBTSxPQUFPO1FBQ2pDLEtBQUMscUJBQWMsY0FBQSxJQUFLLDJDQUFXLFFBQVE7UUFDdkMsS0FBQyxPQUFjLGNBQUEsSUFBSztRQUNwQixLQUFDLG1CQUFjLGNBQUEsSUFBSyw0Q0FBWTtRQUNoQyxLQUFDLG1CQUFjLGNBQUEsSUFBSyx3Q0FBUSxTQUFTO1FBQ3JDLEtBQUMsY0FBa0I7OztvQkFFdkI7O2NBRU0sSUFBSSxNQUFNLEtBQUMsS0FBSSxLQUFLO1FBQ3RCLEtBQUMsYUFBYSxNQUFNLEtBQUssS0FBQyxPQUFPLFFBQVE7UUFDekMsS0FBQyxXQUFhLE1BQU0sS0FBSyxLQUFDLE9BQU8sUUFBUTtjQUN2QyxJQUFJLE9BQU8sS0FBQztRQUNkLEtBQUMsU0FBUyxJQUFJLGFBQWEsS0FBQztrQkFDdEIsbUJBQVMsU0FBUTs7WUFDbkIsS0FBQyxPQUFPLEtBQUssUUFBUTttQkFDckIsS0FBQyxPQUFPLE9BQU8sS0FBQyxXQUFXOztjQUM3QixLQUFDO1FBQ0gsS0FBSyxHQUFHLGNBQWMsS0FBQztZQUNZLEtBQUM7O1lBQXBDLFlBQUksZ0JBQWdCLEtBQUM7Ozs7b0JBRXpCOztxQkFFTSxJQUFJLE1BQU0sS0FBQyxTQUFTLEtBQUssV0FBVSxJQUFJLFFBQVEsSUFBSSxRQUFRLEtBQUMsV0FBUyxLQUFLOzs7b0JBRWhGLCtCQUFZOztvQkFFSCxTQUFZLEtBQUM7Ozs7UUFDbEIsS0FBQyxVQUFVO1lBQ08sS0FBQzs7eUJBQWpCLEtBQUM7Ozs7b0JBRVA7Ozs7UUFFSSxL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
