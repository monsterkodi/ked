var _k_ = {eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, last: function (o) {return o != null ? o.length ? o[o.length-1] : undefined : o}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var diagnostic, filePathProp, fileUrl, ide, json, notOpen, openDiffProps, openFileProps, SELECTION_MS, tabNameProp, textResult, tool, uriProp

import slash from "../../kxk/slash.js"
import wsock from "../../kxk/wsock.js"
import post from "../../kxk/post.js"
import kseg from "../../kxk/kseg.js"

import belt from "../edit/tool/belt.js"

import fishy from "../util/fishy.js"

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
uriProp = {uri:{type:'string',description:'file uri, the current file when missing'}}

diagnostic = function (hit)
{
    return {message:hit.msg,source:'fishy',code:hit.rule,severity:'Information',range:{start:{line:hit.y,character:hit.x},end:{line:hit.y,character:hit.x + hit.w}}}
}
openDiffProps = {old_file_path:{type:'string',description:'the file before the change'},new_file_path:{type:'string',description:'the file after the change'},new_file_contents:{type:'string',description:'the whole new text'},tab_name:{type:'string',description:'the name of the diff tab'}}
openFileProps = {filePath:{type:'string',description:'absolute path of the file'},preview:{type:'boolean',description:'ignored by ked'},startText:{type:'string',description:'select from the first occurrence of this text'},endText:{type:'string',description:'select up to the end of this text after startText'},selectToEndOfLine:{type:'boolean',description:'extend the selection to the end of its last line'},makeFrontmost:{type:'boolean',description:'answer with the file info when false'}}

ide = (function ()
{
    ide["NOT_CONNECTED"] = 'claude is not connected'
    function ide (opt)
    {
        var _56_28_, _57_32_, _61_60_

        this["diagnosedText"] = this["diagnosedText"].bind(this)
        this["getDiagnostics"] = this["getDiagnostics"].bind(this)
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
        this.dir = ((_56_28_=(opt != null ? opt.dir : undefined)) != null ? _56_28_ : slash.path(os.homedir(),'.claude/ide'))
        this.folders = ((_57_32_=(opt != null ? opt.folders : undefined)) != null ? _57_32_ : [process.cwd()])
        this.log = (opt != null ? opt.log : undefined)
        this.port = (opt != null ? opt.port : undefined)
        this.token = (opt != null ? opt.token : undefined)
        this.mcp = new mcp({name:'ked',version:(((_61_60_=(opt != null ? opt.version : undefined)) != null ? _61_60_ : '1.0')),tools:{getCurrentSelection:tool('the selection of the current file',this.getCurrentSelection),getLatestSelection:tool('the latest selection sent to claude',this.getLatestSelection),getOpenEditors:tool('the files open in ked',this.getOpenEditors),getWorkspaceFolders:tool('the projects of ked',this.getWorkspaceFolders),openFile:tool('open a file in ked',this.openFile,openFileProps,['filePath']),checkDocumentDirty:tool('has the file unsaved changes',this.checkDocumentDirty,filePathProp,['filePath']),saveDocument:tool('save the file in ked',this.saveDocument,filePathProp,['filePath']),openDiff:tool('show a change in a diff tab, answer when decided',this.openDiff,openDiffProps,Object.keys(openDiffProps)),close_tab:tool('close a diff tab',this.closeTab,tabNameProp,['tab_name']),closeAllDiffTabs:tool('close all diff tabs',this.closeAllDiffTabs),getDiagnostics:tool('the fishy smells of a kode file',this.getDiagnostics,uriProp)}})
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
        var _81_15_, _85_34_

        this.token = ((_81_15_=this.token) != null ? _81_15_ : crypto.randomBytes(16).toString('hex'))
        this.wsock = new wsock({authorize:this.authorize})
        this.wsock.on('connection',this.onConnection)
        try
        {
            await this.wsock.listen(((_85_34_=this.port) != null ? _85_34_ : 0))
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
        var bare, file, lines, pos, rng, rngs, text, _166_27_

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
            rng = ((_166_27_=rngs[0]) != null ? _166_27_ : [pos[0],pos[1],pos[0],pos[1]])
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

    ide.prototype["getDiagnostics"] = async function (args)
    {
        var path, smelled, text, uri

        path = (args.uri ? url.fileURLToPath(args.uri) : (this.state != null ? this.state.currentFile() : undefined))
        if (_k_.empty(path))
        {
            return json([])
        }
        if (!args.uri && slash.ext(path) !== 'kode')
        {
            return json([])
        }
        uri = fileUrl(path)
        if (slash.ext(path) !== 'kode')
        {
            return json([{uri:uri,diagnostics:[]}])
        }
        text = await this.diagnosedText(path)
        if (!(text != null))
        {
            return json([{uri:uri,diagnostics:[]}])
        }
        smelled = fishy.smell(text,{file:path})
        return json([{uri:uri,diagnostics:smelled.hits.map(diagnostic)}])
    }

    ide.prototype["diagnosedText"] = async function (path)
    {
        if (this.isOpen(path) && this.state.isDirty())
        {
            return this.state.getText()
        }
        try
        {
            return await fs.promises.readFile(path,'utf8')
        }
        catch (err)
        {
            return null
        }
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaWRlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC9tY3AvaWRlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDbUIsWUFBVDtPQUFlLFlBQWY7T0FBcUIsV0FBckI7T0FBMEIsV0FBMUI7O09BQ1MsV0FBUDs7T0FDTyxZQUFaOztPQUNELFVBQUE7O09BQ0YsYUFBQTtPQUFPLFNBQUE7T0FBRyxTQUFBO09BQUcsVUFBQTs7QUFFakIsZUFBZTs7QUFFZixpQkFBTzs7WUFBTyxVQUFVLEtBQUssT0FBTyxLQUFLLEtBQUssVUFBVTs7O0FBRXhELHVCQUFhOztZQUFRLFVBQVUsS0FBSyxPQUFPLEtBQUs7OztBQUVoRCxpQkFBTyxhQUFZLFNBQVEsWUFBVzs7OztJQUNsQyxVQUFTLEtBQUssU0FBUyxhQUFZLHFCQUFBO1FBQ0w7O1FBQTlCLE9BQU8sV0FBVzs7WUFDbEIsWUFBWSxZQUFZLFlBQVksT0FBTyxRQUFROzs7QUFFdkQsb0JBQVU7O1dBQVEsSUFBSSxjQUFjLE1BQU07OztBQUUxQyxvQkFBVTs7V0FBUSxNQUFLLFFBQVEsTUFBTSw4QkFBOEI7O0FBRW5FLGdCQUFlLFVBQVUsS0FBSyxTQUFTLFlBQVk7QUFFbkQsZUFBYyxVQUFVLEtBQUssU0FBUyxZQUFZO0FBRWxELFdBQVUsS0FBSyxLQUFLLFNBQVMsWUFBWTs7QUFFekMsdUJBQWE7O1lBQ1QsUUFBVSxJQUFJLElBQ2QsT0FBVSxRQUNWLEtBQVUsSUFBSSxLQUNkLFNBQVUsY0FDVixPQUFVLE9BQU8sS0FBSyxJQUFJLEVBQUUsVUFBVSxJQUFJLEdBQUcsS0FBSyxLQUFLLElBQUksRUFBRSxVQUFVLElBQUksSUFBRSxJQUFJOztBQUVyRixpQkFDSSxlQUFtQixLQUFLLFNBQVMsWUFBWSw4QkFDN0MsZUFBbUIsS0FBSyxTQUFTLFlBQVksNkJBQzdDLG1CQUFtQixLQUFLLFNBQVMsWUFBWSxzQkFDN0MsVUFBbUIsS0FBSyxTQUFTLFlBQVk7QUFFakQsaUJBQ0ksVUFBbUIsS0FBSyxTQUFVLFlBQVksNkJBQzlDLFNBQW1CLEtBQUssVUFBVSxZQUFZLGtCQUM5QyxXQUFtQixLQUFLLFNBQVUsWUFBWSxpREFDOUMsU0FBbUIsS0FBSyxTQUFVLFlBQVkscURBQzlDLG1CQUFtQixLQUFLLFVBQVUsWUFBWSxvREFDOUMsZUFBbUIsS0FBSyxVQUFVLFlBQVk7O0FBRWpELE9BQUQ7O0lBRUksS0FBQyxrQkFBZTthQUVoQixLQUFHOzs7Ozs7Ozs7Ozs7Ozs7Ozs7OztRQUVDLEtBQUMsaUJBQVUsY0FBQSxJQUFLLHNDQUFNLE1BQU0sS0FBSyxHQUFHLFVBQVU7UUFDOUMsS0FBQyxxQkFBVSxjQUFBLElBQUssMkNBQVcsUUFBUTtRQUNuQyxLQUFDLE9BQVUsY0FBQSxJQUFLO1FBQ2hCLEtBQUMsUUFBVSxjQUFBLElBQUs7UUFDaEIsS0FBQyxTQUFVLGNBQUEsSUFBSztRQUNoQixLQUFDLFVBQWMsS0FBSSxLQUFLLE1BQU0sb0JBQVMsY0FBQSxJQUFLLDBDQUFVLFFBQU8sT0FDekQsb0JBQXFCLEtBQUssb0NBQXNDLEtBQUMscUJBQ2pFLG1CQUFxQixLQUFLLHNDQUFzQyxLQUFDLG9CQUNqRSxlQUFxQixLQUFLLHdCQUFzQyxLQUFDLGdCQUNqRSxvQkFBcUIsS0FBSyxzQkFBc0MsS0FBQyxxQkFDakUsU0FBcUIsS0FBSyxxQkFBc0MsS0FBQyxTQUFtQixlQUFlLGFBQ25HLG1CQUFxQixLQUFLLCtCQUFzQyxLQUFDLG1CQUFtQixjQUFlLGFBQ25HLGFBQXFCLEtBQUssdUJBQXNDLEtBQUMsYUFBbUIsY0FBZSxhQUNuRyxTQUFxQixLQUFLLG1EQUFtRCxLQUFDLFNBQVMsY0FBYyxPQUFPLEtBQUssZ0JBQ2pILFVBQXFCLEtBQUssbUJBQXNDLEtBQUMsU0FBbUIsYUFBZSxhQUNuRyxpQkFBcUIsS0FBSyxzQkFBc0MsS0FBQyxrQkFDakUsZUFBcUIsS0FBSyxrQ0FBc0MsS0FBQyxlQUFtQjtZQUVyRixLQUFDOztZQUNBLEtBQUMsSUFBSSxHQUFHLHFCQUFnQjs7Z0JBQVMsWUFBSSxRQUFROztZQUM3QyxLQUFDLElBQUksR0FBRyxpQkFBZ0I7O2dCQUFTLFlBQUksUUFBUTs7WUFDN0MsS0FBQyxJQUFJLEdBQUcseUJBQWdCLFFBQU87O2dCQUFXLFlBQUksbUJBQW1CLE9BQU87Ozs7O21CQUVoRjs7OztRQUVJLEtBQUMsa0JBQUQsS0FBQywyQkFBUyxPQUFPLFlBQVksSUFBSSxTQUFTO1FBQzFDLEtBQUMsWUFBYSxPQUFNLFVBQVUsS0FBQztRQUMvQixLQUFDLE1BQU0sR0FBRyxhQUFhLEtBQUM7OztrQkFFbEIsS0FBQyxNQUFNLGlCQUFPLEtBQUMsMEJBQU87O2VBQ3RCOztnQkFDcUMsS0FBQzs7Z0JBQXhDLFlBQUksaUJBQWlCLEtBQUMsS0FBSyxJQUFJOztrQkFDN0IsS0FBQyxNQUFNLE9BQU87O1FBQ3BCLEtBQUMsT0FBVyxLQUFDLE1BQU07UUFDbkIsS0FBQyxXQUFXLE1BQU0sS0FBSyxLQUFDLE9BQU8sS0FBQztjQUM5QixLQUFDO1lBQzhCLEtBQUM7O1lBQWxDLFlBQUksZ0JBQWdCLEtBQUM7Ozs7bUJBRXpCOztjQUVNLEdBQUcsU0FBUyxNQUFNLEtBQUMsS0FBSSxVQUFVO3FCQUNqQyxHQUFHLFNBQVMsVUFBVSxLQUFDLFNBQVMsS0FBSyxVQUFVLEtBQUMsU0FBUSxLQUFLOzs7bUJBRW5FLCtCQUFZOztvQkFFSCxTQUFZLEtBQUM7Ozs7UUFDbEIsS0FBQyxVQUFVO1lBQ08sS0FBQzs7a0JBQWpCLEtBQUM7O1lBQzJCLEtBQUM7O1lBQS9CLFlBQUksY0FBYyxLQUFDOzs7O21CQUV2Qix3QkFBVzs7OztRQUVQLEtBQUssSUFBSSxRQUFRLHVDQUFzQyxLQUFDO1lBQ3ZCLEtBQUMsUUFBWTs7WUFBOUMsWUFBSSxjQUFjLElBQUk7O2VBQ3RCOzs7bUJBRUosMkJBQWMsTUFBSzs7WUFFb0IsS0FBQzs7WUFBcEMsWUFBSSxnQkFBZ0IsSUFBSTs7UUFDeEIsS0FBSyxHQUFHOztnQkFBcUMsS0FBQzs7Z0JBQTNCLFlBQUk7OztRQUN2QixLQUFDLElBQUksT0FBTztlQUNaLEtBQUssS0FBSyxnQkFBZ0IsSUFBSTs7O21CQUVsQzs7Z0JBQVMsSUFBSSxRQUFRLElBQUksaUJBQWlCLEtBQUMsUUFBUSxRQUFRLE1BQU0sVUFBVSxLQUFLLFVBQVUsS0FBQzs7O21CQUUzRjs7UUFFSSxLQUFDO1lBQ2lDLEtBQUM7O1lBQW5DLEdBQUcsT0FBTyxLQUFDLFVBQVMsTUFBTTs7c0JBQ3hCLEtBQUMsZ0JBQUQsS0FBQyxNQUFPOzs7bUJBSWQsb0JBQVEsT0FBTzs7UUFBUjtRQUFPOztRQUVWLEtBQUMsTUFBTSxHQUFHLGFBQWdCLEtBQUM7UUFDM0IsS0FBQyxNQUFNLEdBQUcsZ0JBQWdCLEtBQUM7ZUFDM0IsS0FBSyxHQUFHLGNBQWtCLEtBQUM7OzttQkFFL0I7O1FBRUksYUFBYSxLQUFDO1VBQ2QsS0FBQyxnQkFBRCxLQUFDLE1BQU8sZUFBZSxhQUFnQixLQUFDO1VBQ3hDLEtBQUMsZ0JBQUQsS0FBQyxNQUFPLGVBQWUsZ0JBQWdCLEtBQUM7UUFDeEMsS0FBSyxlQUFlLGNBQWMsS0FBQztlQUNuQyxLQUFDLFFBQVE7OzttQkFFYjs7UUFFSSxhQUFhLEtBQUM7ZUFDZCxLQUFDLGlCQUFpQixXQUFXLEtBQUMsY0FBYzs7O21CQUVoRDs7OztRQUVJLE1BQU0sS0FBQzthQUNFLGVBQU8sS0FBUSxLQUFDOzs7O1FBQ3pCLEtBQUMsU0FBUztlQUNWLEtBQUMsSUFBSSxPQUFPLG9CQUFvQjs7O21CQUVwQzs7OztRQUVJLFFBQU8sS0FBQyxnQkFBRCxLQUFDLE1BQU87c0JBQ0M7O21CQUFkOztRQUNGLFFBQVEsS0FBQyxNQUFNLEVBQUU7UUFDakIsT0FBUSxLQUFDLE1BQU0sRUFBRTtZQUNkLEtBQUssU0FBUzs7WUFDYixPQUFPLEtBQUssY0FBSzs7dUJBQVEsSUFBSSxjQUFjLE9BQU8sT0FBTyxJQUFJLGFBQWEsTUFBTTtlQUFNLEtBQUs7WUFDM0YsT0FBUSxLQUFLLEdBQUcsR0FBRyxLQUFLLEdBQUcsYUFBUyxPQUFNLGFBQVMsT0FBTTs7OztZQUV6RCxNQUFPLEtBQUMsTUFBTTtZQUNkLGlCQUFPLEtBQUssMEJBQU0sSUFBSSxHQUFHLElBQUksR0FBRyxJQUFJLEdBQUcsSUFBSTtZQUMzQyxPQUFPLEtBQUssa0JBQWtCLE9BQU87O1FBQ3pDLE9BQU8sSUFBSSxPQUFNLElBQUksTUFBTyxJQUFJLE9BQU0sSUFBSTtnQkFDMUMsTUFBVyxPQUFPLEtBQUssTUFDdkIsU0FBVyxLQUNYLFFBQVcsUUFBUSxNQUNuQixXQUNJLE9BQVMsS0FBSyxJQUFJLEdBQUcsVUFBVSxJQUFJLElBQ25DLEtBQVMsS0FBSyxJQUFJLEdBQUcsVUFBVSxJQUFJLElBQ25DLFFBQVM7OzttQkFFakI7Ozs7WUFFZSxLQUFDLElBQUksUUFBUSxTQUFROzttQkFBOUI7O1FBQ0YsTUFBTSxLQUFDO2FBQ1E7O21CQUFiOztXQUNELFNBQVMsSUFBSTtRQUNkLE9BQU8sSUFBSSxVQUFVO1VBQ3BCLFVBQVUsV0FBVyxJQUFJLFVBQVUsTUFBTSxVQUFVLE1BQU0sS0FBSyxLQUFLLFVBQVUsS0FBSztRQUNuRixLQUFDLElBQUksT0FBTyxnQkFBZSxTQUFTLElBQUksU0FBUyxVQUFVLFVBQVUsUUFBUTtlQUM3RTs7O0lBRUosS0FBQyx1QkFBVTs7OztRQUVQLFVBQVUsSUFBSTtZQUNFLElBQUksT0FBTSxLQUFNLElBQUksS0FBSyxJQUFJOztZQUE3QyxXQUFXOztnQkFDVixJQUFJLEdBQUc7OztJQUVaLEtBQUMsNEJBQWU7Ozs7VUFFWCxVQUFVLFdBQVcsSUFBSSxTQUFTO2dCQUNuQyxjQUFhLGtCQUFrQixZQUFVLGdCQUFnQixZQUFVLEtBQUssVUFBUTs7O0lBRXBGLEtBQUMsMkJBQWMsT0FBTTs7ZUFBTyxLQUFLLGtCQUFrQixPQUFPLE1BQU0sUUFBUSxNQUFNOzs7bUJBSTlFOzs7O1lBRU8sTUFBTSxLQUFDOzttQkFDTixLQUFLLE9BQU8sUUFBUSxRQUFRLE1BQU07Ozs7bUJBRWxDLE1BQUssUUFBUSxNQUFNLFFBQVE7Ozs7bUJBRW5DOztZQUVPLEtBQUM7O21CQUNBLEtBQUssT0FBTyxRQUFRLFFBQVEsTUFBTSxLQUFDOzs7O21CQUVuQyxNQUFLLFFBQVEsTUFBTSxRQUFROzs7O21CQUVuQzs7OztRQUVJLFFBQU8sS0FBQyxnQkFBRCxLQUFDLE1BQU87UUFDZjt1QkFDUzs7WUFDTCxLQUFLLE1BQ0QsSUFBWSxRQUFRLE1BQ3BCLFNBQVksS0FDWixNQUFZLE1BQU0sS0FBSyxNQUN2QixXQUFZLE1BQU0sSUFBSSxNQUN0QixRQUFZLEtBQUMsTUFBTTs7ZUFDM0IsTUFBSyxLQUFLOzs7bUJBRWQ7Ozs7UUFFSSxVQUFVLEtBQUMsUUFBUSxjQUFLOztvQkFBUyxLQUFLLE1BQU0sS0FBSyxNQUFNLElBQUksUUFBUSxNQUFNLEtBQUs7O2VBQzlFLE1BQUssUUFBUSxLQUFLLFFBQVEsUUFBUSxTQUFTLEtBQUMsUUFBUTs7O21CQUV4RCw2QkFBVTs7OztRQUVOLE9BQU8sS0FBSztjQUNWLEtBQUMsS0FBSyxTQUFTO1lBQ2QsS0FBSzs7WUFDSixNQUFNLElBQUksYUFBYSxLQUFDLE1BQU0sRUFBRSxNQUFNLEtBQUssVUFBVSxLQUFLLFFBQVEsS0FBSztnQkFDcEU7O2dCQUNDLEtBQUMsTUFBTSxlQUFlO2dCQUN0QixLQUFDLE1BQU0sYUFBYSxJQUFJLEdBQUcsSUFBSTs7O1lBQ3BDLEtBQUssa0JBQWlCOzttQkFDckIsTUFBSyxRQUFRLEtBQUssU0FBUyxLQUFLLFdBQVcsTUFBTSxJQUFJLE1BQU0sVUFBVSxLQUFDLE1BQU0sRUFBRSxNQUFNOzs7O21CQUVwRiwyQkFBMkI7Ozs7bUJBRW5DLHFCQUFROzsyQkFBYyxVQUFVLFVBQVEsS0FBQyxnQkFBRCxLQUFDLE1BQU87OzttQkFFaEQsaUNBQW9COzthQUVlLEtBQUMsT0FBTyxLQUFLOzttQkFBMUMsUUFBUSxLQUFLOztlQUNmLE1BQUssUUFBUSxLQUFLLFNBQVMsS0FBSyxTQUFTLFFBQVEsS0FBQyxNQUFNLFVBQVUsV0FBVzs7O21CQUVqRixpQ0FBYzs7OzthQUVxQixLQUFDLE9BQU8sS0FBSzs7bUJBQTFDLFFBQVEsS0FBSzs7UUFDZixjQUFTLEtBQUMsS0FBSyxTQUFTLEtBQUs7ZUFDN0IsTUFBSyxRQUFRLE1BQU0sU0FBUyxLQUFLLFNBQVMsTUFBTSxNQUFNLFVBQVMsUUFBUSxtQkFBbUI7OzttQkFFOUYsNkJBQVU7Ozs7V0FFTCxpQkFBWSxLQUFDLEtBQUssYUFBWSxLQUFLLEtBQUssU0FBUyxLQUFLLEtBQUssY0FBYyxLQUFLLEtBQUs7UUFDcEYsaUJBQVk7WUFDVCxhQUFZOztvQkFDWCxVQUFVLEtBQUssT0FBTyxLQUFLLGVBQWUsS0FBSyxPQUFPLEtBQUssS0FBSzs7OzttQkFFaEUsV0FBVzs7OzttQkFFbkIsdUJBQVU7O1FBRU4sS0FBQyxLQUFLLGFBQWEsS0FBSztlQUN4QixXQUFXOzs7bUJBRWY7O2VBQXFCLHFCQUFxQixLQUFDLEtBQUs7OzttQkFFaEQsbUNBQWdCOzs7O1FBRVosUUFBTyxLQUFLLE1BQU0sSUFBSSxjQUFjLEtBQUssUUFBTyxLQUFDLGdCQUFELEtBQUMsTUFBTztzQkFDckM7O21CQUFqQjs7YUFDZSxLQUFLLE9BQVEsTUFBTSxJQUFJLFVBQVM7O21CQUEvQzs7UUFDRixNQUFNLFFBQVE7WUFDdUIsTUFBTSxJQUFJLFVBQVM7O21CQUF0RCxPQUFPLElBQUksSUFBSTs7UUFDakIsYUFBUSxLQUFDLGNBQWM7Y0FDa0I7O21CQUF2QyxPQUFPLElBQUksSUFBSTs7UUFDakIsVUFBVSxNQUFNLE1BQU0sTUFBSyxLQUFLO2VBQ2hDLE9BQU8sSUFBSSxJQUFJLFlBQVksUUFBUSxLQUFLLElBQUk7OzttQkFFaEQsa0NBQWU7O1lBRVcsS0FBQyxPQUFPLFNBQVUsS0FBQyxNQUFNOzttQkFBN0MsS0FBQyxNQUFNOzs7O3lCQUVILEdBQUcsU0FBUyxTQUFTLEtBQUs7O2VBQzFCOzttQkFDRjs7OztJQUVSLEtBQUMsMkJBQWMsT0FBTSxXQUFVLFNBQVE7Ozs7UUFFbkMsUUFBUSxNQUFNLGNBQUs7O21CQUFTLEtBQUssSUFBSTs7NEJBQ3ZCO2FBQUw7O1lBQUw7WUFDQSxNQUFNLEtBQUssUUFBUTtnQkFDUCxNQUFNOztnQkFBbEI7O1lBQ0EsS0FBSyxLQUFLLEtBQUssV0FBSyxVQUFJLG1CQUFBLFdBQU07WUFDOUIsT0FBTyxNQUFNLFVBQVU7WUFDdkIsS0FBSztZQUNMLE9BQU87Z0JBQ0o7O2dCQUNDLEtBQUs7cUJBQ0QsSUFBSyxPQUFJLE1BQU07O29CQUNmLEtBQUssTUFBTSxHQUFHLFFBQVEsVUFBUyxNQUFLLElBQUksT0FBTzt3QkFDNUMsTUFBTTs7d0JBQ0wsS0FBTzt3QkFDUCxPQUFPLEtBQUssUUFBUTt3QkFDcEI7OztvQkFDRSxLQUFLOzsyQkFBYjs7O1lBQ04sTUFBSyxRQUFRLEtBQUssS0FBSyxNQUFNLEtBQUssU0FBUyxLQUFLLEtBQUssTUFBTSxVQUFJLFVBQUksb0JBQUEsWUFBTztvQkFDdkUsR0FBRyxFQUFFLEdBQUc7O2VBQ2Y7OztXQTdRUDs7O2VBK1FNIn0=
