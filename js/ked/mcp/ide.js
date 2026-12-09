var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var ide

import slash from "../../kxk/slash.js"
import wsock from "../../kxk/wsock.js"

import mcp from "./mcp.js"

import crypto from "crypto"
import fs from "fs"
import os from "os"


ide = (function ()
{
    function ide (opt)
    {
        var _10_28_, _11_32_, _13_60_

        this["onConnection"] = this["onConnection"].bind(this)
        this["authorize"] = this["authorize"].bind(this)
        this.dir = ((_10_28_=(opt != null ? opt.dir : undefined)) != null ? _10_28_ : slash.path(os.homedir(),'.claude/ide'))
        this.folders = ((_11_32_=(opt != null ? opt.folders : undefined)) != null ? _11_32_ : [process.cwd()])
        this.log = (opt != null ? opt.log : undefined)
        this.mcp = new mcp({name:'ked',version:(((_13_60_=(opt != null ? opt.version : undefined)) != null ? _13_60_ : '1.0'))})
        if (this.log)
        {
            this.mcp.on('received',function (text)
            {
                console.log('ide ◂',text)
            })
            this.mcp.on('sent',function (text)
            {
                console.log('ide ▸',text)
            })
            this.mcp.on('notification',function (method, params)
            {
                console.log('ide notification',method,params)
            })
        }
    }

    ide.prototype["start"] = async function ()
    {
        this.token = crypto.randomBytes(16).toString('hex')
        this.wsock = new wsock({authorize:this.authorize})
        this.wsock.on('connection',this.onConnection)
        await this.wsock.listen()
        this.port = this.wsock.port
        this.lockFile = slash.path(this.dir,`${this.port}.lock`)
        await this.writeLock()
        if (this.log)
        {
            console.log('ide listening',this.lockFile)
        }
    }

    ide.prototype["writeLock"] = async function ()
    {
        await fs.promises.mkdir(this.dir,{recursive:true})
        return await fs.promises.writeFile(this.lockFile,JSON.stringify(this.lock()),{mode:0o600})
    }

    ide.prototype["setFolders"] = async function (folders)
    {
        if (_k_.eql(folders, this.folders))
        {
            return
        }
        this.folders = folders
        if (this.lockFile)
        {
            await this.writeLock()
        }
        if (this.log)
        {
            console.log('ide folders',this.folders)
        }
    }

    ide.prototype["authorize"] = function (req)
    {
        var ok

        ok = req.headers['x-claude-code-ide-authorization'] === this.token
        if (this.log && !ok)
        {
            console.log('ide refused',req.headers)
        }
        return ok
    }

    ide.prototype["onConnection"] = function (conn, req)
    {
        if (this.log)
        {
            console.log('ide connected',req.headers)
        }
        conn.on('close',(function ()
        {
            if (this.log)
            {
                console.log('ide disconnected')
            }
        }).bind(this))
        return this.mcp.attach(conn)
    }

    ide.prototype["lock"] = function ()
    {
        return {pid:process.pid,workspaceFolders:this.folders,ideName:'ked',transport:'ws',authToken:this.token}
    }

    ide.prototype["stop"] = async function ()
    {
        if (this.lockFile)
        {
            fs.rmSync(this.lockFile,{force:true})
        }
        return await (this.wsock != null ? this.wsock.close() : undefined)
    }

    return ide
})()

export default ide;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaWRlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC9tY3AvaWRlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDZ0IsWUFBTjtPQUFZLFlBQVo7O09BQ0osVUFBQTs7T0FDRixhQUFBO09BQU8sU0FBQTtPQUFHLFNBQUE7OztBQUViLE9BQUQ7O2FBRUksS0FBRzs7Ozs7O1FBRUMsS0FBQyxpQkFBVSxjQUFBLElBQUssc0NBQU0sTUFBTSxLQUFLLEdBQUcsVUFBVTtRQUM5QyxLQUFDLHFCQUFVLGNBQUEsSUFBSywyQ0FBVyxRQUFRO1FBQ25DLEtBQUMsT0FBVSxjQUFBLElBQUs7UUFDaEIsS0FBQyxVQUFjLEtBQUksS0FBSyxNQUFNLG9CQUFTLGNBQUEsSUFBSywwQ0FBVTtZQUVuRCxLQUFDOztZQUNBLEtBQUMsSUFBSSxHQUFHLHFCQUFnQjs7Z0JBQVMsWUFBSSxRQUFROztZQUM3QyxLQUFDLElBQUksR0FBRyxpQkFBZ0I7O2dCQUFTLFlBQUksUUFBUTs7WUFDN0MsS0FBQyxJQUFJLEdBQUcseUJBQWdCLFFBQU87O2dCQUFXLFlBQUksbUJBQW1CLE9BQU87Ozs7O21CQUVoRjs7UUFFSSxLQUFDLFFBQVEsT0FBTyxZQUFZLElBQUksU0FBUztRQUN6QyxLQUFDLFlBQVksT0FBTSxVQUFVLEtBQUM7UUFDOUIsS0FBQyxNQUFNLEdBQUcsYUFBYSxLQUFDO2NBQ3RCLEtBQUMsTUFBTTtRQUNULEtBQUMsT0FBVyxLQUFDLE1BQU07UUFDbkIsS0FBQyxXQUFXLE1BQU0sS0FBSyxLQUFDLE9BQU8sS0FBQztjQUM5QixLQUFDO1lBQzhCLEtBQUM7O1lBQWxDLFlBQUksZ0JBQWdCLEtBQUM7Ozs7bUJBRXpCOztjQUVNLEdBQUcsU0FBUyxNQUFNLEtBQUMsS0FBSSxVQUFVO3FCQUNqQyxHQUFHLFNBQVMsVUFBVSxLQUFDLFNBQVMsS0FBSyxVQUFVLEtBQUMsU0FBUSxLQUFLOzs7bUJBRW5FLCtCQUFZOztvQkFFSCxTQUFZLEtBQUM7Ozs7UUFDbEIsS0FBQyxVQUFVO1lBQ08sS0FBQzs7a0JBQWpCLEtBQUM7O1lBQzJCLEtBQUM7O1lBQS9CLFlBQUksY0FBYyxLQUFDOzs7O21CQUV2Qix3QkFBVzs7OztRQUVQLEtBQUssSUFBSSxRQUFRLHVDQUFzQyxLQUFDO1lBQ3ZCLEtBQUMsUUFBWTs7WUFBOUMsWUFBSSxjQUFjLElBQUk7O2VBQ3RCOzs7bUJBRUosMkJBQWMsTUFBSzs7WUFFb0IsS0FBQzs7WUFBcEMsWUFBSSxnQkFBZ0IsSUFBSTs7UUFDeEIsS0FBSyxHQUFHOztnQkFBcUMsS0FBQzs7Z0JBQTNCLFlBQUk7OztlQUN2QixLQUFDLElBQUksT0FBTzs7O21CQUVoQjs7Z0JBQVMsSUFBSSxRQUFRLElBQUksaUJBQWlCLEtBQUMsUUFBUSxRQUFRLE1BQU0sVUFBVSxLQUFLLFVBQVUsS0FBQzs7O21CQUUzRjs7WUFFc0MsS0FBQzs7WUFBbkMsR0FBRyxPQUFPLEtBQUMsVUFBUyxNQUFNOztzQkFDeEIsS0FBQyxnQkFBRCxLQUFDLE1BQU87OztXQXREakI7OztlQXdETSJ9
