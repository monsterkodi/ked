var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, last: function (o) {return o != null ? o.length ? o[o.length-1] : undefined : o}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var filePathProp, fileUrl, ide, json, notOpen, openDiffProps, openFileProps, SELECTION_MS, tabNameProp, textResult, tool

import slash from "../../kxk/slash.js"
import wsock from "../../kxk/wsock.js"
import post from "../../kxk/post.js"
import kseg from "../../kxk/kseg.js"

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

textResult = function (text)
{
    return {content:[{type:'text',text:text}]}
}

tool = function (description, handler, properties, required)
{
    var schema

    schema = {type:'object',properties:((properties != null ? properties : {}))}
    if (required)
    {
        schema.required = required
    }
    return {description:description,inputSchema:schema,handler:handler}
}

fileUrl = function (path)
{
    return url.pathToFileURL(path).href
}

notOpen = function (path)
{
    return json({success:false,message:`Document not open: ${path}`})
}
filePathProp = {filePath:{type:'string',description:'absolute path of the file'}}
tabNameProp = {tab_name:{type:'string',description:'the name of the diff tab'}}
openDiffProps = {old_file_path:{type:'string',description:'the file before the change'},new_file_path:{type:'string',description:'the file after the change'},new_file_contents:{type:'string',description:'the whole new text'},tab_name:{type:'string',description:'the name of the diff tab'}}
openFileProps = {filePath:{type:'string',description:'absolute path of the file'},preview:{type:'boolean',description:'ignored by ked'},startText:{type:'string',description:'select from the first occurrence of this text'},endText:{type:'string',description:'select up to the end of this text after startText'},selectToEndOfLine:{type:'boolean',description:'extend the selection to the end of its last line'},makeFrontmost:{type:'boolean',description:'answer with the file info when false'}}

ide = (function ()
{
    ide["NOT_CONNECTED"] = 'claude is not connected'
    function ide (opt)
    {
        var _46_28_, _47_32_, _51_60_

        this["closeAllDiffTabs"] = this["closeAllDiffTabs"].bind(this)
        this["closeTab"] = this["closeTab"].bind(this)
        this["openDiff"] = this["openDiff"].bind(this)
        this["saveDocument"] = this["saveDocument"].bind(this)
        this["checkDocumentDirty"] = this["checkDocumentDirty"].bind(this)
        this["openFile"] = this["openFile"].bind(this)
        this["getWorkspaceFolders"] = this["getWorkspaceFolders"].bind(this)
        this["getOpenEditors"] = this["getOpenEditors"].bind(this)
        this["getLatestSelection"] = this["getLatestSelection"].bind(this)
        this["getCurrentSelection"] = this["getCurrentSelection"].bind(this)
        this["sendSelection"] = this["sendSelection"].bind(this)
        this["onSelectionChange"] = this["onSelectionChange"].bind(this)
        this["onConnection"] = this["onConnection"].bind(this)
        this["authorize"] = this["authorize"].bind(this)
        this.dir = ((_46_28_=(opt != null ? opt.dir : undefined)) != null ? _46_28_ : slash.path(os.homedir(),'.claude/ide'))
        this.folders = ((_47_32_=(opt != null ? opt.folders : undefined)) != null ? _47_32_ : [process.cwd()])
        this.log = (opt != null ? opt.log : undefined)
        this.port = (opt != null ? opt.port : undefined)
        this.token = (opt != null ? opt.token : undefined)
        this.mcp = new mcp({name:'ked',version:(((_51_60_=(opt != null ? opt.version : undefined)) != null ? _51_60_ : '1.0')),tools:{getCurrentSelection:tool('the selection of the current file',this.getCurrentSelection),getLatestSelection:tool('the latest selection sent to claude',this.getLatestSelection),getOpenEditors:tool('the files open in ked',this.getOpenEditors),getWorkspaceFolders:tool('the projects of ked',this.getWorkspaceFolders),openFile:tool('open a file in ked',this.openFile,openFileProps,['filePath']),checkDocumentDirty:tool('has the file unsaved changes',this.checkDocumentDirty,filePathProp,['filePath']),saveDocument:tool('save the file in ked',this.saveDocument,filePathProp,['filePath']),openDiff:tool('show a change in a diff tab, answer when decided',this.openDiff,openDiffProps,Object.keys(openDiffProps)),close_tab:tool('close a diff tab',this.closeTab,tabNameProp,['tab_name']),closeAllDiffTabs:tool('close all diff tabs',this.closeAllDiffTabs)}})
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
        var _70_15_, _74_34_

        this.token = ((_70_15_=this.token) != null ? _70_15_ : crypto.randomBytes(16).toString('hex'))
        this.wsock = new wsock({authorize:this.authorize})
        this.wsock.on('connection',this.onConnection)
        try
        {
            await this.wsock.listen(((_74_34_=this.port) != null ? _74_34_ : 0))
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

    ide.prototype["track"] = function (state, host)
    {
        this.state = state
        this.host = host
    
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
        var bare, file, lines, pos, rng, rngs, text, _155_27_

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
            rng = ((_155_27_=rngs[0]) != null ? _155_27_ : [pos[0],pos[1],pos[0],pos[1]])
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

    ide.prototype["openFile"] = async function (args)
    {
        var path, rng

        path = args.filePath
        await this.host.openFile(path)
        if (args.startText)
        {
            rng = ide.rangeForText(this.state.s.lines,args.startText,args.endText,args.selectToEndOfLine)
            if (rng)
            {
                this.state.setSelections([rng])
                this.state.setCursors([[rng[2],rng[3]]])
            }
        }
        if (args.makeFrontmost === false)
        {
            return json({success:true,filePath:path,languageId:slash.ext(path),lineCount:this.state.s.lines.length})
        }
        else
        {
            return textResult(`Opened file: ${path}`)
        }
    }

    ide.prototype["isOpen"] = function (path)
    {
        return !_k_.empty((path)) && path === (this.state != null ? this.state.currentFile() : undefined)
    }

    ide.prototype["checkDocumentDirty"] = function (args)
    {
        if (!this.isOpen(args.filePath))
        {
            return notOpen(args.filePath)
        }
        return json({success:true,filePath:args.filePath,isDirty:this.state.isDirty(),isUntitled:false})
    }

    ide.prototype["saveDocument"] = async function (args)
    {
        var saved

        if (!this.isOpen(args.filePath))
        {
            return notOpen(args.filePath)
        }
        saved = await this.host.saveFile(args.filePath)
        return json({success:saved,filePath:args.filePath,saved:saved,message:((saved ? 'Document saved' : 'Document not saved'))})
    }

    ide.prototype["openDiff"] = async function (args)
    {
        var decided, decision

        ;({decided} = await this.host.openDiffTab({name:args.tab_name,file:args.new_file_path,text:args.new_file_contents}))
        decision = await decided
        if (decision === 'accept')
        {
            return {content:[{type:'text',text:'FILE_SAVED'},{type:'text',text:args.new_file_contents}]}
        }
        else
        {
            return textResult('DIFF_REJECTED')
        }
    }

    ide.prototype["closeTab"] = function (args)
    {
        this.host.closeDiffTab(args.tab_name)
        return textResult('TAB_CLOSED')
    }

    ide.prototype["closeAllDiffTabs"] = function ()
    {
        return textResult(`CLOSED_${this.host.closeDiffTabs()}_DIFF_TABS`)
    }

    ide["rangeForText"] = function (lines, startText, endText, toEol)
    {
        var at, from, i, idx, text, texts, upto, x1, x2, y, y2

        texts = lines.map(function (line)
        {
            return kseg.str(line)
        })
        var list = _k_.list(texts)
        for (y = 0; y < list.length; y++)
        {
            text = list[y]
            idx = text.indexOf(startText)
            if (idx < 0)
            {
                continue
            }
            x1 = kseg.segl(text.slice(0, typeof idx === 'number' ? idx : -1)).length
            from = idx + startText.length
            y2 = y
            upto = from
            if (endText)
            {
                y2 = -1
                for (i = y; i < texts.length; i++)
                {
                    at = texts[i].indexOf(endText,((i === y ? from : 0)))
                    if (at >= 0)
                    {
                        y2 = i
                        upto = at + endText.length
                        break
                    }
                }
                if (y2 < 0)
                {
                    return null
                }
            }
            x2 = (toEol ? kseg.segl(texts[y2]).length : kseg.segl(texts[y2].slice(0, typeof upto === 'number' ? upto : -1)).length)
            return [x1,y,x2,y2]
        }
        return null
    }

    return ide
})()

export default ide;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaWRlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC9tY3AvaWRlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDbUIsWUFBVDtPQUFlLFlBQWY7T0FBcUIsV0FBckI7T0FBMEIsV0FBMUI7O09BQ1MsV0FBUDs7T0FDTixVQUFBOztPQUNGLGFBQUE7T0FBTyxTQUFBO09BQUcsU0FBQTtPQUFHLFVBQUE7O0FBRWpCLGVBQWU7O0FBRWYsaUJBQU87O1lBQU8sVUFBVSxLQUFLLE9BQU8sS0FBSyxLQUFLLFVBQVU7OztBQUV4RCx1QkFBYTs7WUFBUSxVQUFVLEtBQUssT0FBTyxLQUFLOzs7QUFFaEQsaUJBQU8sYUFBWSxTQUFRLFlBQVc7Ozs7SUFDbEMsVUFBUyxLQUFLLFNBQVMsYUFBWSxxQkFBQTtRQUNMOztRQUE5QixPQUFPLFdBQVc7O1lBQ2xCLFlBQVksWUFBWSxZQUFZLE9BQU8sUUFBUTs7O0FBRXZELG9CQUFVOztXQUFRLElBQUksY0FBYyxNQUFNOzs7QUFFMUMsb0JBQVU7O1dBQVEsTUFBSyxRQUFRLE1BQU0sOEJBQThCOztBQUVuRSxnQkFBZSxVQUFVLEtBQUssU0FBUyxZQUFZO0FBRW5ELGVBQWMsVUFBVSxLQUFLLFNBQVMsWUFBWTtBQUVsRCxpQkFDSSxlQUFtQixLQUFLLFNBQVMsWUFBWSw4QkFDN0MsZUFBbUIsS0FBSyxTQUFTLFlBQVksNkJBQzdDLG1CQUFtQixLQUFLLFNBQVMsWUFBWSxzQkFDN0MsVUFBbUIsS0FBSyxTQUFTLFlBQVk7QUFFakQsaUJBQ0ksVUFBbUIsS0FBSyxTQUFVLFlBQVksNkJBQzlDLFNBQW1CLEtBQUssVUFBVSxZQUFZLGtCQUM5QyxXQUFtQixLQUFLLFNBQVUsWUFBWSxpREFDOUMsU0FBbUIsS0FBSyxTQUFVLFlBQVkscURBQzlDLG1CQUFtQixLQUFLLFVBQVUsWUFBWSxvREFDOUMsZUFBbUIsS0FBSyxVQUFVLFlBQVk7O0FBRWpELE9BQUQ7O0lBRUksS0FBQyxrQkFBZTthQUVoQixLQUFHOzs7Ozs7Ozs7Ozs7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
