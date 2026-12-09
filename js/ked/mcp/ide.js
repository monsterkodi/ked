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
        this.mcp = new mcp({name:'ked',version:(((_61_60_=(opt != null ? opt.version : undefined)) != null ? _61_60_ : '1.0')),tools:{getCurrentSelection:tool('the selection of the current file',this.getCurrentSelection),getLatestSelection:tool('the latest selection sent to claude',this.getLatestSelection),getOpenEditors:tool('the files open in ked',this.getOpenEditors),getWorkspaceFolders:tool('the projects of ked',this.getWorkspaceFolders),openFile:tool('open a file in ked',this.openFile,openFileProps,['filePath']),checkDocumentDirty:tool('has the file unsaved changes',this.checkDocumentDirty,filePathProp,['filePath']),saveDocument:tool('save the file in ked',this.saveDocument,filePathProp,['filePath']),openDiff:tool('show a change in a diff tab, answer when decided',this.openDiff,openDiffProps,Object.keys(openDiffProps)),close_tab:tool('close a diff tab',this.closeTab,tabNameProp,['tab_name']),closeAllDiffTabs:tool('close all diff tabs',this.closeAllDiffTabs)}})
        if ((opt != null ? opt.diagnostics : undefined))
        {
            this.mcp.tools.getDiagnostics = tool('the fishy smells of a kode file',this.getDiagnostics,uriProp)
        }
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaWRlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC9tY3AvaWRlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDbUIsWUFBVDtPQUFlLFlBQWY7T0FBcUIsV0FBckI7T0FBMEIsV0FBMUI7O09BQ1MsV0FBUDs7T0FDTyxZQUFaOztPQUNELFVBQUE7O09BQ0YsYUFBQTtPQUFPLFNBQUE7T0FBRyxTQUFBO09BQUcsVUFBQTs7QUFFakIsZUFBZTs7QUFFZixpQkFBTzs7WUFBTyxVQUFVLEtBQUssT0FBTyxLQUFLLEtBQUssVUFBVTs7O0FBRXhELHVCQUFhOztZQUFRLFVBQVUsS0FBSyxPQUFPLEtBQUs7OztBQUVoRCxpQkFBTyxhQUFZLFNBQVEsWUFBVzs7OztJQUNsQyxVQUFTLEtBQUssU0FBUyxhQUFZLHFCQUFBO1FBQ0w7O1FBQTlCLE9BQU8sV0FBVzs7WUFDbEIsWUFBWSxZQUFZLFlBQVksT0FBTyxRQUFROzs7QUFFdkQsb0JBQVU7O1dBQVEsSUFBSSxjQUFjLE1BQU07OztBQUUxQyxvQkFBVTs7V0FBUSxNQUFLLFFBQVEsTUFBTSw4QkFBOEI7O0FBRW5FLGdCQUFlLFVBQVUsS0FBSyxTQUFTLFlBQVk7QUFFbkQsZUFBYyxVQUFVLEtBQUssU0FBUyxZQUFZO0FBRWxELFdBQVUsS0FBSyxLQUFLLFNBQVMsWUFBWTs7QUFFekMsdUJBQWE7O1lBQ1QsUUFBVSxJQUFJLElBQ2QsT0FBVSxRQUNWLEtBQVUsSUFBSSxLQUNkLFNBQVUsY0FDVixPQUFVLE9BQU8sS0FBSyxJQUFJLEVBQUUsVUFBVSxJQUFJLEdBQUcsS0FBSyxLQUFLLElBQUksRUFBRSxVQUFVLElBQUksSUFBRSxJQUFJOztBQUVyRixpQkFDSSxlQUFtQixLQUFLLFNBQVMsWUFBWSw4QkFDN0MsZUFBbUIsS0FBSyxTQUFTLFlBQVksNkJBQzdDLG1CQUFtQixLQUFLLFNBQVMsWUFBWSxzQkFDN0MsVUFBbUIsS0FBSyxTQUFTLFlBQVk7QUFFakQsaUJBQ0ksVUFBbUIsS0FBSyxTQUFVLFlBQVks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
