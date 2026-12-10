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
            this.ked.on('sent',function (text)
            {})
            this.ked.on('received',function (text)
            {
                var m, _92_113_

                m = JSON.parse(text)
                if (m.method === 'tools/call')
                {
                    switch (m.params.name)
                    {
                        case 'showMessage':
                            console.log(`△ ${m.params.arguments.title} ${((_92_113_=(m.params.arguments.body != null ? m.params.arguments.body.length : undefined)) != null ? _92_113_ : '')}`)
                            break
                        default:
                            console.log(`⚙ ${m.params.name}`)
                    }

                }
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
        var _105_15_, _109_34_

        this.token = ((_105_15_=this.token) != null ? _105_15_ : crypto.randomBytes(16).toString('hex'))
        this.wsock = new wsock({authorize:this.authorize})
        this.wsock.on('connection',this.onConnection)
        try
        {
            await this.wsock.listen(((_109_34_=this.port) != null ? _109_34_ : 0))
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
        var bare, file, lines, pos, rng, rngs, text, _202_27_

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
            rng = ((_202_27_=rngs[0]) != null ? _202_27_ : [pos[0],pos[1],pos[0],pos[1]])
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
        var lines, path, upto, y, _332_41_

        path = args.filePath
        if (!fs.existsSync(path))
        {
            return {content:[{type:'text',text:`no such file: ${path}`}],isError:true}
        }
        await this.host.openFile(path)
        lines = this.state.s.lines
        y = Math.min(Math.max((((_332_41_=args.line) != null ? _332_41_ : 1)) - 1,0),lines.length - 1)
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
        var _351_114_

        if (_k_.empty(args.title))
        {
            return {content:[{type:'text',text:'no title'}],isError:true}
        }
        post.emit('message',args.title,{symbol:((!_k_.empty((args.body)) ? '' : '☻')),body:args.body,timeout:(((_351_114_=args.timeout) != null ? _351_114_ : 0))})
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
