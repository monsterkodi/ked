var _k_ = {isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, noon: function (obj) { 
    var pad = function (s, l) { while (s.length < l) { s += ' ' }; return s }; 
    var esc = function (k, arry) { var es, sp; if (0 <= k.indexOf('\n')) { sp = k.split('\n'); es = sp.map(function (s) { return esc(s,arry) }); es.unshift('...'); es.push('...'); return es.join('\n') } if (k === '' || k === '...' || _k_.in(k[0],[' ','#','|']) || _k_.in(k[k.length - 1],[' ','#','|'])) { k = '|' + k + '|' } else if (arry && /  /.test(k)) { k = '|' + k + '|' }; return k }; 
    var pretty = function (o, ind, seen) { var k, kl, l, v, mk = 4; if (Object.keys(o).length > 1) { for (k in o) { if (Object.hasOwn(o,k)) { kl = parseInt(Math.ceil((k.length + 2) / 4) * 4); mk = Math.max(mk,kl); if (mk > 32) { mk = 32; break } } } }; l = []; var keyValue = function (k, v) { var i, ks, s, vs; s = ind; k = esc(k,true); if (k.indexOf('  ') > 0 && k[0] !== '|') { k = '|'+k+'|' } else if (k[0] !== '|' && k[k.length - 1] === '|') { k = '|' + k } else if (k[0] === '|' && k[k.length - 1] !== '|') { k += '|' }; ks = pad(k,Math.max(mk,k.length + 2)); i = pad(ind + '    ',mk); s += ks; vs = toStr(v,i,false,seen); if (vs[0] === '\n') { while (s[s.length - 1] === ' ') { s = s.substr(0,s.length - 1) } }; s += vs; while (s[s.length - 1] === ' ') { s = s.substr(0,s.length - 1) }; return s }; for (k in o) { if (Object.hasOwn(o,k)) { l.push(keyValue(k,o[k])) } }; return l.join('\n') }; 
    var toStr = function (o, ind = '', arry = false, seen = []) { var s, t, v; if (!(o != null)) { if (o === null) { return 'null' }; if (o === undefined) { return 'undefined' }; return '<?>' }; switch (t = typeof(o)) { case 'string': {return esc(o,arry)}; case 'object': { if (_k_.in(o,seen)) { return '<v>' }; seen.push(o); if ((o.constructor != null ? o.constructor.name : undefined) === 'Array') { s = ind !== '' && arry && '.' || ''; if (o.length && ind !== '') { s += '\n' }; s += (function () { var result = []; var list = _k_.list(o); for (var li = 0; li < list.length; li++)  { v = list[li];result.push(ind + toStr(v,ind + '    ',true,seen))  } return result }).bind(this)().join('\n') } else if ((o.constructor != null ? o.constructor.name : undefined) === 'RegExp') { return o.source } else { s = (arry && '.\n') || ((ind !== '') && '\n' || ''); s += pretty(o,ind,seen) }; return s } default: return String(o) }; return '<???>' }; 
    return toStr(obj);
}, eql: function (a,b,s) { var i, k, v; s = (s != null ? s : []); if (Object.is(a,b)) { return true }; if (typeof(a) !== typeof(b)) { return false }; if (!(Array.isArray(a)) && !(typeof(a) === 'object')) { return false }; if (Array.isArray(a)) { if (a.length !== b.length) { return false }; var list = _k_.list(a); for (i = 0; i < list.length; i++) { v = list[i]; s.push(i); if (!_k_.eql(v,b[i],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } } else if (_k_.isStr(a)) { return a === b } else { if (!_k_.eql(Object.keys(a),Object.keys(b))) { return false }; for (k in a) { v = a[k]; s.push(k); if (!_k_.eql(v,b[k],s)) { s.splice(0,s.length); return false }; if (_k_.empty(s)) { return false }; s.pop() } }; return true }, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, last: function (o) {return o != null ? o.length ? o[o.length-1] : undefined : o}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var diagnostic, filePathProp, fileUrl, ide, json, notOpen, openDiffProps, openFileProps, SELECTION_MS, tabNameProp, textResult, tool, uriProp

import slash from "../../kxk/slash.js"
import wsock from "../../kxk/wsock.js"
import post from "../../kxk/post.js"
import kseg from "../../kxk/kseg.js"

import belt from "../edit/tool/belt.js"

import fishy from "../util/fishy.js"

import mcp from "./mcp.js"
import tools from "./tools.js"
import kitty from "./kitty.js"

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
    ide["NOT_CONNECTED"] = '/ide not connected'
    function ide (opt)
    {
        var _56_28_, _57_32_, _61_60_, _74_56_, _79_28_

        this["diagnosedText"] = this["diagnosedText"].bind(this)
        this["showMessage"] = this["showMessage"].bind(this)
        this["showDiff"] = this["showDiff"].bind(this)
        this["revealFile"] = this["revealFile"].bind(this)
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
        this["onPrompt"] = this["onPrompt"].bind(this)
        this["onNotification"] = this["onNotification"].bind(this)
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
        this.ked = new mcp({name:'ked',version:(((_74_56_=(opt != null ? opt.version : undefined)) != null ? _74_56_ : '1.0')),tools:{revealFile:Object.assign({handler:this.revealFile},tools.revealFile),showDiff:Object.assign({handler:this.showDiff},tools.showDiff),showMessage:Object.assign({handler:this.showMessage},tools.showMessage)}})
        this.kitty = ((_79_28_=(opt != null ? opt.kitty : undefined)) != null ? _79_28_ : new kitty)
        this.mcp.on('notification',this.onNotification)
        if (this.log)
        {
            this.mcp.on('received',function (text)
            {
                console.log('◂ ' + text)
            })
            this.mcp.on('notification',function (method, params)
            {
                console.log('ide: ' + method,params)
            })
            this.ked.on('received',function (text)
            {
                console.log('ked ◂ ' + text)
            })
            this.ked.on('sent',function (text)
            {
                console.log('ked ▸ ' + text)
            })
            this.mcp.on('sent',function (text)
            {
                var m

                m = JSON.parse(text)
                if (m.method === 'selection_changed')
                {
                }
                else if (_k_.isObj(m.result))
                {
                    if (m.result.tools)
                    {
                        console.log('▸\n' + m.result.tools.map(function (t)
                        {
                            return t.name
                        }).join('\n'))
                    }
                }
                else
                {
                    console.log('▸ ' + _k_.noon((m)))
                }
            })
        }
    }

    ide.prototype["start"] = async function ()
    {
        var _101_34_, _97_15_

        this.token = ((_97_15_=this.token) != null ? _97_15_ : crypto.randomBytes(16).toString('hex'))
        this.wsock = new wsock({authorize:this.authorize})
        this.wsock.on('connection',this.onConnection)
        try
        {
            await this.wsock.listen(((_101_34_=this.port) != null ? _101_34_ : 0))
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
        if (req.url === '/ked')
        {
            this.ked.attach(conn)
            return
        }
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
        post.on('file.loaded',this.onSelectionChange)
        return post.on('coco.prompt',this.onPrompt)
    }

    ide.prototype["untrack"] = function ()
    {
        clearTimeout(this.selectionTimer)
        ;(this.state != null ? this.state.removeListener('cursorsSet',this.onSelectionChange) : undefined)
        ;(this.state != null ? this.state.removeListener('selectionsSet',this.onSelectionChange) : undefined)
        post.removeListener('file.loaded',this.onSelectionChange)
        post.removeListener('coco.prompt',this.onPrompt)
        return this.state = null
    }

    ide.prototype["onNotification"] = function (method, params)
    {
        if (method === 'ide_connected')
        {
            return this.claudePid = (params != null ? params.pid : undefined)
        }
    }

    ide.prototype["onPrompt"] = async function (msg, opt)
    {
        var sent

        sent = await this.kitty.prompt(msg,Object.assign({pid:this.claudePid},opt))
        if (!sent)
        {
            return post.emit('message',{error:'claude window not found'})
        }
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
        var bare, file, lines, pos, rng, rngs, text, _194_27_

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
            rng = ((_194_27_=rngs[0]) != null ? _194_27_ : [pos[0],pos[1],pos[0],pos[1]])
            text = belt.textForLineRanges(lines,[rng])
        }
        bare = rng[0] === rng[2] && rng[1] === rng[3]
        return {text:((bare ? '' : text)),filePath:file,fileUrl:fileUrl(file),selection:{start:{line:rng[1],character:rng[0]},end:{line:rng[3],character:rng[2]},isEmpty:bare}}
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

    ide.prototype["revealFile"] = async function (args)
    {
        var lines, path, upto, y, _324_41_

        path = args.filePath
        if (!fs.existsSync(path))
        {
            return {content:[{type:'text',text:`no such file: ${path}`}],isError:true}
        }
        await this.host.openFile(path)
        lines = this.state.s.lines
        y = Math.min(Math.max((((_324_41_=args.line) != null ? _324_41_ : 1)) - 1,0),lines.length - 1)
        this.state.setCursors([[0,y]],{adjust:'jump'})
        if ((args.endLine != null))
        {
            upto = Math.min(Math.max(args.endLine - 1,y),lines.length - 1)
            this.state.setSelections([[0,y,belt.lineLength(lines[upto]),upto]])
        }
        else
        {
            this.state.setSelections([])
        }
        return textResult(`Revealed ${path}:${y + 1}`)
    }

    ide.prototype["showDiff"] = async function (args)
    {
        var shown

        shown = await this.host.showDiffTab({rev:args.rev,paths:args.paths,repo:args.repo,tab:args.tab})
        if (shown.error)
        {
            return {content:[{type:'text',text:shown.error}],isError:true}
        }
        if (_k_.empty(shown.files))
        {
            return textResult('no changes')
        }
        return textResult(`ked shows ${shown.files.length} files:\n` + shown.files.map(function (f)
        {
            return `${f.status} ${f.path}`
        }).join('\n'))
    }

    ide.prototype["showMessage"] = function (args)
    {
        var _343_114_

        if (_k_.empty(args.title))
        {
            return {content:[{type:'text',text:'no title'}],isError:true}
        }
        post.emit('message',args.title,{symbol:((!_k_.empty((args.body)) ? '' : '☻')),body:args.body,timeout:(((_343_114_=args.timeout) != null ? _343_114_ : 0))})
        return textResult('message shown')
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaWRlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC9tY3AvaWRlLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7T0FDbUIsWUFBVDtPQUFlLFlBQWY7T0FBcUIsV0FBckI7T0FBMEIsV0FBMUI7O09BQ1MsV0FBUDs7T0FDTyxZQUFaOztPQUNELFVBQUE7T0FBSSxZQUFBO09BQU0sWUFBQTs7T0FDWixhQUFBO09BQU8sU0FBQTtPQUFHLFNBQUE7T0FBRyxVQUFBOztBQUVqQixlQUFlOztBQUVmLGlCQUFPOztZQUFPLFVBQVUsS0FBSyxPQUFPLEtBQUssS0FBSyxVQUFVOzs7QUFFeEQsdUJBQWE7O1lBQVEsVUFBVSxLQUFLLE9BQU8sS0FBSzs7O0FBRWhELGlCQUFPLGFBQVksU0FBUSxZQUFXOzs7O0lBQ2xDLFVBQVMsS0FBSyxTQUFTLGFBQVkscUJBQUE7UUFDTDs7UUFBOUIsT0FBTyxXQUFXOztZQUNsQixZQUFZLFlBQVksWUFBWSxPQUFPLFFBQVE7OztBQUV2RCxvQkFBVTs7V0FBUSxJQUFJLGNBQWMsTUFBTTs7O0FBRTFDLG9CQUFVOztXQUFRLE1BQUssUUFBUSxNQUFNLDhCQUE4Qjs7QUFFbkUsZ0JBQWUsVUFBVSxLQUFLLFNBQVMsWUFBWTtBQUVuRCxlQUFjLFVBQVUsS0FBSyxTQUFTLFlBQVk7QUFFbEQsV0FBVSxLQUFLLEtBQUssU0FBUyxZQUFZOztBQUV6Qyx1QkFBYTs7WUFDVCxRQUFVLElBQUksSUFDZCxPQUFVLFFBQ1YsS0FBVSxJQUFJLEtBQ2QsU0FBVSxjQUNWLE9BQVUsT0FBTyxLQUFLLElBQUksRUFBRSxVQUFVLElBQUksR0FBRyxLQUFLLEtBQUssSUFBSSxFQUFFLFVBQVUsSUFBSSxJQUFFLElBQUk7O0FBRXJGLGlCQUNJLGVBQW1CLEtBQUssU0FBUyxZQUFZLDhCQUM3QyxlQUFtQixLQUFLLFNBQVMsWUFBWSw2QkFDN0MsbUJBQW1CLEtBQUssU0FBUyxZQUFZLHNCQUM3QyxVQUFtQixLQUFLLFNBQVMsWUFBWTtBQUVqRCxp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
