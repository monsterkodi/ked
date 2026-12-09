var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, last: function (o) {return o != null ? o.length ? o[o.length-1] : undefined : o}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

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
        var _21_28_, _22_32_, _26_60_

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
        this.port = (opt != null ? opt.port : undefined)
        this.token = (opt != null ? opt.token : undefined)
        this.mcp = new mcp({name:'ked',version:(((_26_60_=(opt != null ? opt.version : undefined)) != null ? _26_60_ : '1.0')),tools:{getCurrentSelection:tool('the selection of the current file',this.getCurrentSelection),getLatestSelection:tool('the latest selection sent to claude',this.getLatestSelection),getOpenEditors:tool('the files open in ked',this.getOpenEditors),getWorkspaceFolders:tool('the projects of ked',this.getWorkspaceFolders)}})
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
        var _39_15_, _43_34_

        this.token = ((_39_15_=this.token) != null ? _39_15_ : crypto.randomBytes(16).toString('hex'))
        this.wsock = new wsock({authorize:this.authorize})
        this.wsock.on('connection',this.onConnection)
        try
        {
            await this.wsock.listen(((_43_34_=this.port) != null ? _43_34_ : 0))
        }
        catch (err)
        {
            if (this.log)
            {
                console.log('ide port taken',this.port,err.code)
            }
            await this.wsock.listen(0)
        }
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
        var bare, file, lines, pos, rng, rngs, text, _124_27_

        file = (this.state != null ? this.state.currentFile() : undefined)
        if (_k_.empty(file))
        {
            return null
        }
        lines = this.state.s.lines
        rngs = this.state.s.selections
        if (rngs.length > 1)
        {
            text = rngs.map(function (rng)
            {
                return ide.labelForRange(rng) + '\n' + ide.textForRange(lines,rng)
            }).join('\n\n')
            rng = [rngs[0][0],rngs[0][1],(_k_.last(rngs))[2],(_k_.last(rngs))[3]]
        }
        else
        {
            pos = this.state.mainCursor()
            rng = ((_124_27_=rngs[0]) != null ? _124_27_ : [pos[0],pos[1],pos[0],pos[1]])
            text = belt.textForLineRanges(lines,[rng])
        }
        bare = rng[0] === rng[2] && rng[1] === rng[3]
        return {text:(bare ? '' : text),filePath:file,fileUrl:fileUrl(file),selection:{start:{line:rng[1],character:rng[0]},end:{line:rng[3],character:rng[2]},isEmpty:bare}}
    }

    ide.prototype["mention"] = function ()
    {
        var lineEnd, lineStart, sel, start, upto

        if (this.mcp.clients.size === 0)
        {
            return false
        }
        sel = this.selection()
        if (!sel)
        {
            return false
        }
        ;({start} = sel.selection)
        upto = sel.selection.end
        ;[lineStart,lineEnd] = ide.lineSpan([start.character,start.line,upto.character,upto.line])
        this.mcp.notify('at_mentioned',{filePath:sel.filePath,lineStart:lineStart,lineEnd:lineEnd})
        return true
    }

    ide["lineSpan"] = function (rng)
    {
        var lineEnd

        lineEnd = rng[3]
        if (rng[2] === 0 && rng[3] > rng[1])
        {
            lineEnd -= 1
        }
        return [rng[1],lineEnd]
    }

    ide["labelForRange"] = function (rng)
    {
        var lineEnd, lineStart

        ;[lineStart,lineEnd] = ide.lineSpan(rng)
        return (lineStart === lineEnd ? `line ${lineStart + 1}:` : `lines ${lineStart + 1}-${lineEnd + 1}:`)
    }

    ide["textForRange"] = function (lines, rng)
    {
        return belt.textForLineRanges(lines,[rng]).replace(/\n$/,'')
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaWRlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC9tY3AvaWRlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDbUIsWUFBVDtPQUFlLFlBQWY7T0FBcUIsV0FBckI7O09BQ1MsV0FBUDs7T0FDTixVQUFBOztPQUNGLGFBQUE7T0FBTyxTQUFBO09BQUcsU0FBQTtPQUFHLFVBQUE7O0FBRWpCLGVBQWU7O0FBRWYsaUJBQU87O1lBQU8sVUFBVSxLQUFLLE9BQU8sS0FBSyxLQUFLLFVBQVU7OztBQUV4RCxpQkFBTyxhQUFZOztZQUFXLFlBQVksWUFBWSxhQUFhLEtBQUssU0FBUyxlQUFlLFFBQVE7OztBQUV4RyxvQkFBVTs7V0FBUSxJQUFJLGNBQWMsTUFBTTs7O0FBRXpDLE9BQUQ7O0lBRUksS0FBQyxrQkFBZTthQUVoQixLQUFHOzs7Ozs7Ozs7Ozs7UUFFQyxLQUFDLGlCQUFVLGNBQUEsSUFBSyxzQ0FBTSxNQUFNLEtBQUssR0FBRyxVQUFVO1FBQzlDLEtBQUMscUJBQVUsY0FBQSxJQUFLLDJDQUFXLFFBQVE7UUFDbkMsS0FBQyxPQUFVLGNBQUEsSUFBSztRQUNoQixLQUFDLFFBQVUsY0FBQSxJQUFLO1FBQ2hCLEtBQUMsU0FBVSxjQUFBLElBQUs7UUFDaEIsS0FBQyxVQUFjLEtBQUksS0FBSyxNQUFNLG9CQUFTLGNBQUEsSUFBSywwQ0FBVSxRQUFPLE9BQ3pELG9CQUFxQixLQUFLLG9DQUFzQyxLQUFDLHFCQUNqRSxtQkFBcUIsS0FBSyxzQ0FBc0MsS0FBQyxvQkFDakUsZUFBcUIsS0FBSyx3QkFBc0MsS0FBQyxnQkFDakUsb0JBQXFCLEtBQUssc0JBQXNDLEtBQUM7WUFFbEUsS0FBQzs7WUFDQSxLQUFDLElBQUksR0FBRyxxQkFBZ0I7O2dCQUFTLFlBQUksUUFBUTs7WUFDN0MsS0FBQyxJQUFJLEdBQUcsaUJBQWdCOztnQkFBUyxZQUFJLFFBQVE7O1lBQzdDLEtBQUMsSUFBSSxHQUFHLHlCQUFnQixRQUFPOztnQkFBVyxZQUFJLG1CQUFtQixPQUFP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
