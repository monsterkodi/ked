var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var fileUrl, ide, json, SELECTION_MS, tool

import slash from "../../kxk/slash.js"
import wsock from "../../kxk/wsock.js"
import post from "../../kxk/post.js"

import belt from "../edit/tool/belt.js"

import mcp from "./mcp.js"

import crypto from "crypto"
import fs from "fs"
import os from "os"
import url from "url"

SELECTION_MS = 50

json = function (obj)
{
    return {content:[{type:'text',text:JSON.stringify(obj)}]}
}

tool = function (description, handler)
{
    return {description:description,inputSchema:{type:'object',properties:{}},handler:handler}
}

fileUrl = function (path)
{
    return url.pathToFileURL(path).href
}

ide = (function ()
{
    ide["NOT_CONNECTED"] = 'claude is not connected'
    function ide (opt)
    {
        var _21_28_, _22_32_, _24_60_

        this["getWorkspaceFolders"] = this["getWorkspaceFolders"].bind(this)
        this["getOpenEditors"] = this["getOpenEditors"].bind(this)
        this["getLatestSelection"] = this["getLatestSelection"].bind(this)
        this["getCurrentSelection"] = this["getCurrentSelection"].bind(this)
        this["sendSelection"] = this["sendSelection"].bind(this)
        this["onSelectionChange"] = this["onSelectionChange"].bind(this)
        this["onConnection"] = this["onConnection"].bind(this)
        this["authorize"] = this["authorize"].bind(this)
        this.dir = ((_21_28_=(opt != null ? opt.dir : undefined)) != null ? _21_28_ : slash.path(os.homedir(),'.claude/ide'))
        this.folders = ((_22_32_=(opt != null ? opt.folders : undefined)) != null ? _22_32_ : [process.cwd()])
        this.log = (opt != null ? opt.log : undefined)
        this.mcp = new mcp({name:'ked',version:(((_24_60_=(opt != null ? opt.version : undefined)) != null ? _24_60_ : '1.0')),tools:{getCurrentSelection:tool('the selection of the current file',this.getCurrentSelection),getLatestSelection:tool('the latest selection sent to claude',this.getLatestSelection),getOpenEditors:tool('the files open in ked',this.getOpenEditors),getWorkspaceFolders:tool('the projects of ked',this.getWorkspaceFolders)}})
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
        this.mcp.attach(conn)
        return post.emit('message.clear',ide.NOT_CONNECTED)
    }

    ide.prototype["lock"] = function ()
    {
        return {pid:process.pid,workspaceFolders:this.folders,ideName:'ked',transport:'ws',authToken:this.token}
    }

    ide.prototype["stop"] = async function ()
    {
        this.untrack()
        if (this.lockFile)
        {
            fs.rmSync(this.lockFile,{force:true})
        }
        return await (this.wsock != null ? this.wsock.close() : undefined)
    }

    ide.prototype["track"] = function (state)
    {
        this.state = state
    
        this.state.on('cursorsSet',this.onSelectionChange)
        this.state.on('selectionsSet',this.onSelectionChange)
        return post.on('file.loaded',this.onSelectionChange)
    }

    ide.prototype["untrack"] = function ()
    {
        clearTimeout(this.selectionTimer)
        ;(this.state != null ? this.state.removeListener('cursorsSet',this.onSelectionChange) : undefined)
        ;(this.state != null ? this.state.removeListener('selectionsSet',this.onSelectionChange) : undefined)
        post.removeListener('file.loaded',this.onSelectionChange)
        return this.state = null
    }

    ide.prototype["onSelectionChange"] = function ()
    {
        clearTimeout(this.selectionTimer)
        return this.selectionTimer = setTimeout(this.sendSelection,SELECTION_MS)
    }

    ide.prototype["sendSelection"] = function ()
    {
        var sel

        sel = this.selection()
        if (!sel || _k_.eql(sel, this.latest))
        {
            return
        }
        this.latest = sel
        return this.mcp.notify('selection_changed',sel)
    }

    ide.prototype["selection"] = function ()
    {
        var bare, file, pos, rng, _112_57_

        file = (this.state != null ? this.state.currentFile() : undefined)
        if (_k_.empty(file))
        {
            return null
        }
        pos = this.state.mainCursor()
        rng = ((_112_57_=ide.rangeAtCursor(this.state.s.selections,pos)) != null ? _112_57_ : [pos[0],pos[1],pos[0],pos[1]])
        bare = rng[0] === rng[2] && rng[1] === rng[3]
        return {text:(bare ? '' : belt.textForLineRanges(this.state.s.lines,[rng])),filePath:file,fileUrl:fileUrl(file),selection:{start:{line:rng[1],character:rng[0]},end:{line:rng[3],character:rng[2]},isEmpty:bare}}
    }

    ide.prototype["mention"] = function ()
    {
        var from, lineEnd, sel, upto

        if (this.mcp.clients.size === 0)
        {
            return false
        }
        sel = this.selection()
        if (!sel)
        {
            return false
        }
        from = sel.selection.start
        upto = sel.selection.end
        lineEnd = upto.line
        if (upto.character === 0 && upto.line > from.line)
        {
            lineEnd -= 1
        }
        this.mcp.notify('at_mentioned',{filePath:sel.filePath,lineStart:from.line,lineEnd:lineEnd})
        return true
    }

    ide["rangeAtCursor"] = function (rngs, pos)
    {
        var rng, x, y

        ;[x,y] = pos
        var list = _k_.list(rngs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            rng = list[_a_]
            if ((rng[0] === x && rng[1] === y) || (rng[2] === x && rng[3] === y))
            {
                return rng
            }
        }
        var list1 = _k_.list(rngs)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            rng = list1[_b_]
            if ((rng[1] <= y && y <= rng[3]))
            {
                return rng
            }
        }
        return rngs[0]
    }

    ide.prototype["getCurrentSelection"] = function ()
    {
        var sel

        if (sel = this.selection())
        {
            return json(Object.assign({success:true},sel))
        }
        else
        {
            return json({success:false,message:'No active editor found'})
        }
    }

    ide.prototype["getLatestSelection"] = function ()
    {
        if (this.latest)
        {
            return json(Object.assign({success:true},this.latest))
        }
        else
        {
            return json({success:false,message:'No selection available'})
        }
    }

    ide.prototype["getOpenEditors"] = function ()
    {
        var file, tabs

        file = (this.state != null ? this.state.currentFile() : undefined)
        tabs = []
        if (!_k_.empty(file))
        {
            tabs.push({uri:fileUrl(file),isActive:true,label:slash.file(file),languageId:slash.ext(file),isDirty:this.state.isDirty()})
        }
        return json({tabs:tabs})
    }

    ide.prototype["getWorkspaceFolders"] = function ()
    {
        var folders

        folders = this.folders.map(function (path)
        {
            return {name:slash.file(path),uri:fileUrl(path),path:path}
        })
        return json({success:true,folders:folders,rootPath:this.folders[0]})
    }

    return ide
})()

export default ide;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaWRlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC9tY3AvaWRlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDbUIsWUFBVDtPQUFlLFlBQWY7T0FBcUIsV0FBckI7O09BQ1MsV0FBUDs7T0FDTixVQUFBOztPQUNGLGFBQUE7T0FBTyxTQUFBO09BQUcsU0FBQTtPQUFHLFVBQUE7O0FBRWpCLGVBQWU7O0FBRWYsaUJBQU87O1lBQU8sVUFBVSxLQUFLLE9BQU8sS0FBSyxLQUFLLFVBQVU7OztBQUV4RCxpQkFBTyxhQUFZOztZQUFXLFlBQVksWUFBWSxhQUFhLEtBQUssU0FBUyxlQUFlLFFBQVE7OztBQUV4RyxvQkFBVTs7V0FBUSxJQUFJLGNBQWMsTUFBTTs7O0FBRXpDLE9BQUQ7O0lBRUksS0FBQyxrQkFBZTthQUVoQixLQUFHOzs7Ozs7Ozs7Ozs7UUFFQyxLQUFDLGlCQUFVLGNBQUEsSUFBSyxzQ0FBTSxNQUFNLEtBQUssR0FBRyxVQUFVO1FBQzlDLEtBQUMscUJBQVUsY0FBQSxJQUFLLDJDQUFXLFFBQVE7UUFDbkMsS0FBQyxPQUFVLGNBQUEsSUFBSztRQUNoQixLQUFDLFVBQWMsS0FBSSxLQUFLLE1BQU0sb0JBQVMsY0FBQSxJQUFLLDBDQUFVLFFBQU8sT0FDekQsb0JBQXFCLEtBQUssb0NBQXNDLEtBQUMscUJBQ2pFLG1CQUFxQixLQUFLLHNDQUFzQyxLQUFDLG9CQUNqRSxlQUFxQixLQUFLLHdCQUFzQyxLQUFDLGdCQUNqRSxvQkFBcUIsS0FBSyxzQkFBc0MsS0FBQztZQUVsRSxLQUFDOztZQUNBLEtBQUMsSUFBSSxHQUFHLHFCQUFnQjs7Z0JBQVMsWUFBSSxRQUFROztZQUM3QyxLQUFDLElBQUksR0FBRyxpQkFBZ0I7O2dCQUFTLFlBQUksUUFBUTs7WUFDN0MsS0FBQyxJQUFJLEdBQUcseUJBQWdCLFFBQU87O2dCQUFXLFlBQUksbUJBQW1CLE9BQU87Ozs7O21CQUVoRjs7UUFFSSxLQUFDLFFBQVEsT0FBTyxZQUFZLElBQUksU0FBUztRQUN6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
