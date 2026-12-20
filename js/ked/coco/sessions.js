var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}}

var sessions

import fs from "fs"

import kxk from "../../kxk.js"
let slash = kxk.slash
let kstr = kxk.kstr

import extlang from "../../kolor/extlang.js"
let exts = extlang.exts

import belt from "../edit/tool/belt.js"

import markd from "../edit/mode/markd.js"

import detector from "../util/detector.js"

import dodo from "./dodo.js"


sessions = (function ()
{
    sessions["mangle"] = function (cwd)
    {
        return cwd.replace(/[^a-zA-Z0-9]/g,'-')
    }

    sessions["projectDir"] = function (cwd)
    {
        return slash.path(slash.untilde('~/.claude/projects'),sessions.mangle(cwd))
    }

    sessions["entryTitle"] = function (entry)
    {
        var title, _28_34_

        if (!(_k_.in((entry != null ? entry.type : undefined),['ai-title','custom-title'])))
        {
            return
        }
        title = ((_28_34_=entry.customTitle) != null ? _28_34_ : entry.aiTitle)
        if (_k_.isStr(title) && !_k_.empty((title)))
        {
            return title
        }
    }

    sessions["titleOf"] = function (file)
    {
        var buf, custom, entry, fd, found, i, len, lines, size, title

        try
        {
            size = fs.statSync(file).size
            len = _k_.min(size,1048576)
            buf = Buffer.alloc(len)
            fd = fs.openSync(file,'r')
            fs.readSync(fd,buf,0,len,size - len)
            fs.closeSync(fd)
            lines = buf.toString().split('\n')
            found = undefined
            i = lines.length
            while (i > 0)
            {
                i -= 1
                if (!(lines[i].includes('"ai-title"') || lines[i].includes('"custom-title"')))
                {
                    continue
                }
                try
                {
                    entry = JSON.parse(lines[i])
                    title = sessions.entryTitle(entry)
                    if (!title)
                    {
                        continue
                    }
                    custom = entry.type === 'custom-title'
                    if (custom)
                    {
                        return {title:title,custom:true}
                    }
                    found = (found != null ? found : {title:title,custom:false})
                }
                catch (err)
                {
                    continue
                }
            }
            return found
        }
        catch (err)
        {
            return undefined
        }
    }

    sessions["firstPrompt"] = function (file)
    {
        var buf, fd, len, line, turn, _70_44_

        try
        {
            fd = fs.openSync(file,'r')
            buf = Buffer.alloc(262144)
            len = fs.readSync(fd,buf,0,buf.length,0)
            fs.closeSync(fd)
            var list = _k_.list(buf.toString('utf8',0,len).split('\n'))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                line = list[_a_]
                if (!line.includes('"user"'))
                {
                    continue
                }
                try
                {
                    turn = sessions.turnOf(JSON.parse(line))
                    if ((turn != null ? (_70_44_=turn.ref) != null ? _70_44_.kind : undefined : undefined) === 'prompt' && turn.type !== 'compact')
                    {
                        return turn.text
                    }
                }
                catch (err)
                {
                    continue
                }
            }
        }
        catch (err)
        {
            null
        }
        return null
    }

    sessions["list"] = function (dir)
    {
        var file, list, name, names, prompt, time, title, _93_42_, _93_50_

        list = []
        try
        {
            names = fs.readdirSync(dir)
        }
        catch (err)
        {
            return list
        }
        var list1 = _k_.list(names)
        for (var _a_ = 0; _a_ < list1.length; _a_++)
        {
            name = list1[_a_]
            if (!name.endsWith('.jsonl'))
            {
                continue
            }
            file = slash.path(dir,name)
            try
            {
                time = fs.statSync(file).mtimeMs
            }
            catch (err)
            {
                continue
            }
            prompt = sessions.firstPrompt(file)
            if (!prompt)
            {
                continue
            }
            title = ((_93_50_=((_93_42_=sessions.titleOf(file)) != null ? _93_42_.title : undefined)) != null ? _93_50_ : prompt)
            list.push({session:name.slice(0,-6),file:file,time:time,title:title})
        }
        return list.sort(function (a, b)
        {
            return b.time - a.time
        })
    }

    sessions["latest"] = function (dir)
    {
        var best, file, name, time

        best = undefined
        try
        {
            var list = _k_.list(fs.readdirSync(dir))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                name = list[_a_]
                if (!name.endsWith('.jsonl'))
                {
                    continue
                }
                file = slash.path(dir,name)
                time = fs.statSync(file).mtimeMs
                if (!best || time > best.time)
                {
                    best = {file:file,time:time}
                }
            }
        }
        catch (err)
        {
            best = undefined
        }
        return (best != null ? best.file : undefined)
    }

    sessions["title"] = function (text)
    {
        var _113_68_

        if (!(_k_.isStr(text)))
        {
            return ''
        }
        return ((_113_68_=text.split('\n').map(function (l)
        {
            return l.trim()
        }).find(function (l)
        {
            return l.length
        })) != null ? _113_68_ : '')
    }

    sessions["bubbleTitle"] = function (text)
    {
        return markd.visibleText(sessions.title(text))
    }

    sessions["toolTitle"] = function (name, input)
    {
        var detail, file

        input = (input != null ? input : {})
        file = (typeof(input.file_path) === 'string' ? input.file_path.split('/').pop() : '')
        detail = file || sessions.title(input.description) || sessions.title(input.pattern) || sessions.title(input.command)
        return detail || name
    }

    sessions["toolType"] = function (name)
    {
        if (name === 'Read')
        {
            return 'read'
        }
        if (name === 'Write')
        {
            return 'write'
        }
        if (_k_.in(name,['Edit','MultiEdit','NotebookEdit']))
        {
            return 'edit'
        }
        return 'tool'
    }

    sessions["textOf"] = function (content)
    {
        if (_k_.isStr(content))
        {
            return content
        }
        if (!Array.isArray(content))
        {
            return ''
        }
        return content.map(function (b)
        {
            return ((b != null ? b.type : undefined) === 'text' && _k_.isStr(b.text) ? b.text : '')
        }).filter(function (t)
        {
            return t.length
        }).join('\n')
    }

    sessions["unwrapped"] = function (text)
    {
        return text.replace(/<\/?pasted_content[^>]*>/g,'').trim()
    }

    sessions["resultText"] = function (content)
    {
        if (_k_.isStr(content))
        {
            return content
        }
        if (!Array.isArray(content))
        {
            return ''
        }
        return content.map(function (b)
        {
            return ((b != null ? b.type : undefined) === 'text' ? b.text : '')
        }).filter(function (t)
        {
            return _k_.isStr(t) && t.length
        }).join('\n')
    }

    sessions["isQuestion"] = function (text)
    {
        var plain

        plain = text.replace(/```[\s\S]*?```/g,' ').replace(/`[^`\n]*`/g,' ')
        return /[\p{L}\p{N})\]]\?+(?=\s|$)/u.test(plain)
    }

    sessions["toolName"] = function (entry, id)
    {
        var block, _152_35_, _152_45_

        var list = ((_152_45_=(entry != null ? (_152_35_=entry.message) != null ? _152_35_.content : undefined : undefined)) != null ? _152_45_ : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            block = list[_a_]
            if ((block != null ? block.type : undefined) === 'tool_use' && block.id === id)
            {
                return block.name
            }
        }
        return null
    }

    sessions["isLocalCommandEnd"] = function (entry)
    {
        if ((entry != null ? entry.type : undefined) !== 'system' || entry.subtype !== 'local_command')
        {
            return false
        }
        return _k_.isStr(entry.content) && entry.content.startsWith('<local-command-stdout>')
    }

    sessions["isInterrupt"] = function (entry)
    {
        if ((entry != null ? entry.type : undefined) !== 'user' || entry.isSidechain)
        {
            return false
        }
        return sessions.textOf((entry.message != null ? entry.message.content : undefined)).startsWith('[Request interrupted')
    }

    sessions["turnOf"] = function (entry, ref)
    {
        var block, content, msg, text, time, type

        if (!entry || entry.isSidechain || entry.isMeta)
        {
            return null
        }
        time = Date.parse(entry.timestamp)
        if (time !== time)
        {
            time = Date.now()
        }
        content = (entry.message != null ? entry.message.content : undefined)
        if (entry.type === 'user')
        {
            text = sessions.unwrapped(sessions.textOf(content))
            if (_k_.empty((text)) || text.startsWith('<') || text.startsWith('[Request interrupted'))
            {
                return null
            }
            type = (sessions.isQuestion(text) ? 'ask' : 'task')
            if (entry.isCompactSummary)
            {
                type = 'compact'
            }
            return {text:markd.visibleText(sessions.title(text)),type:type,time:time,ref:Object.assign({},ref,{kind:'prompt'})}
        }
        if (entry.type === 'assistant' && Array.isArray(content))
        {
            var list = _k_.list(content)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                block = list[_a_]
                if ((block != null ? block.type : undefined) === 'text' && _k_.isStr(block.text) && !_k_.empty((block.text.trim())))
                {
                    return {text:sessions.bubbleTitle(block.text),type:'answer',time:time,ref:Object.assign({},ref,{kind:'answer'})}
                }
                if ((block != null ? block.type : undefined) === 'tool_use' && _k_.isStr(block.name) && !block.name.startsWith('mcp__ked__'))
                {
                    msg = {text:sessions.toolTitle(block.name,block.input),type:sessions.toolType(block.name),time:time,ref:Object.assign({},ref,{kind:'tool',id:block.id})}
                    if (_k_.isStr((block.input != null ? block.input.file_path : undefined)))
                    {
                        msg.path = block.input.file_path
                    }
                    return msg
                }
            }
        }
        return null
    }

    sessions["slice"] = function (file, offset, length)
    {
        var buf, fd

        if (!(_k_.isStr(file)) || !Number.isInteger(offset) || !Number.isInteger(length) || offset < 0 || length <= 0)
        {
            return ''
        }
        try
        {
            fd = fs.openSync(file,'r')
            buf = Buffer.alloc(length)
            fs.readSync(fd,buf,0,length,offset)
            fs.closeSync(fd)
            return buf.toString()
        }
        catch (err)
        {
            return ''
        }
    }

    sessions["entryAt"] = function (file, offset, length)
    {
        try
        {
            return JSON.parse(sessions.slice(file,offset,length))
        }
        catch (err)
        {
            return null
        }
    }

    sessions["bodyOf"] = function (ref)
    {
        return sessions.partsOf(ref).map(function (p)
        {
            return p.text
        }).join('\n\n')
    }

    sessions["langOf"] = function (file)
    {
        var ext, name

        if (!(_k_.isStr(file)))
        {
            return 'txt'
        }
        name = file.split('/').pop()
        if (!name.includes('.'))
        {
            return 'txt'
        }
        ext = name.split('.').pop()
        if (_k_.in(ext,exts))
        {
            return ext
        }
        return 'txt'
    }

    sessions["READERS"] = ['cat','head','tail','nl','bat','less','sed','awk']
    sessions["resultLang"] = function (command, text)
    {
        var lang, part, word, words

        if (_k_.isStr(command))
        {
            var list = _k_.list(command.split(/&&|\|\||;|\|/))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                part = list[_a_]
                words = part.trim().split(/\s+/)
                if (!(_k_.in(words[0],sessions.READERS)))
                {
                    continue
                }
                var list1 = _k_.list(words.slice(1).reverse())
                for (var _b_ = 0; _b_ < list1.length; _b_++)
                {
                    word = list1[_b_]
                    lang = sessions.langOf(word)
                    if (lang !== 'txt')
                    {
                        return lang
                    }
                }
            }
        }
        if (_k_.isStr(text) && detector.looksLikeJSON(text))
        {
            return 'json'
        }
        return 'txt'
    }

    sessions["toolParts"] = function (name, input, result)
    {
        var add, lang, parts

        input = (input != null ? input : {})
        parts = []
        add = function (text, ext)
        {
            if (_k_.isStr(text) && !_k_.empty((text)))
            {
                return parts.push({text:text,ext:ext})
            }
        }
        switch (name)
        {
            case 'Bash':
                add(input.command,'sh')
                break
            case 'Edit':
                lang = sessions.langOf(input.file_path)
                add(input.file_path,'txt')
                add(input.old_string,lang)
                add(input.new_string,lang)
                break
            case 'Write':
                add(input.file_path,'txt')
                add(input.content,sessions.langOf(input.file_path))
                break
            case 'Read':
                add(input.file_path,'txt')
                break
            default:
                add(JSON.stringify(input,null,2),'json')
        }

        if (name === 'Bash')
        {
            add(result,sessions.resultLang(input.command,result))
        }
        return parts
    }

    sessions["partsOf"] = function (ref)
    {
        var block, content, entry, text

        if (!ref)
        {
            return []
        }
        entry = sessions.entryAt(ref.file,ref.offset,ref.length)
        if (!entry)
        {
            return []
        }
        content = (entry.message != null ? entry.message.content : undefined)
        switch (ref.kind)
        {
            case 'prompt':
            case 'answer':
                text = sessions.unwrapped(sessions.textOf(content))
                return (!_k_.empty((text)) ? [{text:text,ext:'md'}] : [])

            case 'tool':
                block = (Array.isArray(content) ? content.find(function (b)
                {
                    return (b != null ? b.type : undefined) === 'tool_use' && b.id === ref.id
                }) : null)
                if (!block)
                {
                    return []
                }
                return sessions.toolParts(block.name,block.input,sessions.resultOf(ref))

            default:
                return []
        }

    }

    sessions["resultOf"] = function (ref)
    {
        var block, blocks, entry, _285_31_

        if (!Number.isInteger(ref.resOffset))
        {
            return ''
        }
        entry = sessions.entryAt(ref.file,ref.resOffset,ref.resLength)
        blocks = (entry != null ? (_285_31_=entry.message) != null ? _285_31_.content : undefined : undefined)
        if (!Array.isArray(blocks))
        {
            return ''
        }
        block = blocks.find(function (b)
        {
            return (b != null ? b.type : undefined) === 'tool_result' && b.tool_use_id === ref.id
        })
        return sessions.resultText((block != null ? block.content : undefined))
    }

    function sessions (file, pos, history = false)
    {
        this.file = file
        this.history = history
    
        this["flushDelta"] = this["flushDelta"].bind(this)
        this["addEdit"] = this["addEdit"].bind(this)
        this["takeUpdates"] = this["takeUpdates"].bind(this)
        this["takeResult"] = this["takeResult"].bind(this)
        this["closeAction"] = this["closeAction"].bind(this)
        this["take"] = this["take"].bind(this)
        this["read"] = this["read"].bind(this)
        this["size"] = this["size"].bind(this)
        this.carry = Buffer.alloc(0)
        this.tools = {}
        this.edits = {}
        this.runs = {}
        this.run = null
        this.open = []
        this.updates = []
        this.pos = (pos != null ? pos : this.size())
    }

    sessions.prototype["size"] = function ()
    {
        try
        {
            return fs.statSync(this.file).size
        }
        catch (err)
        {
            return 0
        }
    }

    sessions.prototype["read"] = function ()
    {
        var base, buf, data, end, fd, from, line, msgs, size

        size = this.size()
        if (size < this.pos)
        {
            this.pos = 0
            this.carry = Buffer.alloc(0)
        }
        if (size === this.pos)
        {
            return []
        }
        buf = Buffer.alloc(size - this.pos)
        try
        {
            fd = fs.openSync(this.file,'r')
            fs.readSync(fd,buf,0,buf.length,this.pos)
            fs.closeSync(fd)
        }
        catch (err)
        {
            return []
        }
        data = Buffer.concat([this.carry,buf])
        base = this.pos - this.carry.length
        this.pos = size
        msgs = []
        from = 0
        while ((end = data.indexOf(10,from)) >= 0)
        {
            line = data.slice(from,end).toString()
            this.take(line,{file:this.file,offset:base + from,length:end - from},msgs)
            from = end + 1
        }
        this.carry = data.slice(from)
        this.history = false
        return msgs
    }

    sessions.prototype["take"] = function (line, ref, msgs)
    {
        var block, blocks, entry, id, msg, path, title, tool, _356_31_

        entry = null
        try
        {
            entry = JSON.parse(line)
        }
        catch (err)
        {
            return
        }
        if (_k_.isStr((entry != null ? entry.cwd : undefined)))
        {
            this.root = entry.cwd
        }
        if (_k_.in((entry != null ? entry.type : undefined),['ai-title','custom-title']))
        {
            title = sessions.entryTitle(entry)
            if (title)
            {
                this.updates.push({title:title,custom:(entry.type === 'custom-title')})
            }
            return
        }
        blocks = (entry != null ? (_356_31_=entry.message) != null ? _356_31_.content : undefined : undefined)
        if ((entry != null ? entry.type : undefined) === 'user' && Array.isArray(blocks))
        {
            var list = _k_.list(blocks)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                block = list[_a_]
                if ((block != null ? block.type : undefined) === 'tool_result')
                {
                    this.takeResult(block.tool_use_id,entry.toolUseResult,ref)
                    this.closeAction(block.tool_use_id)
                }
            }
            this.addEdit(entry.toolUseResult)
        }
        if ((entry != null ? entry.type : undefined) === 'system' && entry.subtype === 'turn_duration')
        {
            this.flushDelta(msgs,entry)
            if (this.lastAnswer)
            {
                this.updates.push({final:true,file:this.lastAnswer.file,offset:this.lastAnswer.offset})
            }
            this.lastAnswer = null
            this.open = []
            this.updates.push({turn:'end'})
            return
        }
        if (sessions.isInterrupt(entry) || sessions.isLocalCommandEnd(entry))
        {
            this.open = []
            this.updates.push({turn:'end'})
        }
        msg = sessions.turnOf(entry,ref)
        if (!msg)
        {
            return
        }
        if (_k_.in(msg.type,['ask','task']))
        {
            this.open = []
            this.updates.push({turn:'start'})
        }
        if (entry.isCompactSummary)
        {
            this.open = []
            this.updates.push({turn:'end'})
        }
        if (msg.ref.kind === 'tool')
        {
            tool = sessions.toolName(entry,msg.ref.id)
            this.open.push({id:msg.ref.id,type:msg.type,tool:tool})
            this.updates.push({action:msg.type,tool:tool})
        }
        if (_k_.in(msg.type,['ask','task']))
        {
            this.flushDelta(msgs,entry)
        }
        if (_k_.in(msg.type,['ask','task']))
        {
            this.lastAnswer = null
        }
        if (msg.type === 'answer')
        {
            this.lastAnswer = msg.ref
        }
        id = (msg.ref.kind === 'tool' ? msg.ref.id : null)
        if (_k_.in(msg.type,['edit','write']))
        {
            path = sessions.toolPath(entry,id)
        }
        if (path && (this.run != null ? this.run.path : undefined) === path)
        {
            this.runs[id] = this.run
            return
        }
        this.run = null
        if (id)
        {
            this.tools[id] = msg.ref
            if (path)
            {
                this.run = {id:id,path:path,ops:[]}
                this.runs[id] = this.run
            }
        }
        return msgs.push(msg)
    }

    sessions.prototype["closeAction"] = function (id)
    {
        var index, _412_46_, _412_76_

        index = this.open.findIndex(function (o)
        {
            return o.id === id
        })
        if (index < 0)
        {
            return
        }
        this.open.splice(index,1)
        return this.updates.push({action:(((_412_46_=(this.open.slice(-1)[0] != null ? this.open.slice(-1)[0].type : undefined)) != null ? _412_46_ : null)),tool:(((_412_76_=(this.open.slice(-1)[0] != null ? this.open.slice(-1)[0].tool : undefined)) != null ? _412_76_ : null))})
    }

    sessions.prototype["takeResult"] = function (id, res, ref)
    {
        var body, edits, op, run, tool, update

        update = null
        if (tool = this.tools[id])
        {
            tool.resOffset = ref.offset
            tool.resLength = ref.length
            delete this.tools[id]
            update = {update:id,resOffset:ref.offset,resLength:ref.length}
        }
        if (run = this.runs[id])
        {
            delete this.runs[id]
            op = sessions.editOp(res)
            if (op && res.filePath === run.path)
            {
                run.ops.push(op)
                edits = {}
                edits[run.path] = run.ops
                body = dodo.turnDiff(edits,this.root)
                if (!_k_.empty(body))
                {
                    update = (update != null ? update : {update:run.id})
                    update.body = body
                    update.root = this.root
                }
            }
        }
        if (update)
        {
            return this.updates.push(update)
        }
    }

    sessions.prototype["takeUpdates"] = function ()
    {
        var updates

        updates = this.updates
        this.updates = []
        return updates
    }

    sessions["toolPath"] = function (entry, id)
    {
        var block, blocks, path, _447_31_, _450_28_

        blocks = (entry != null ? (_447_31_=entry.message) != null ? _447_31_.content : undefined : undefined)
        if (!id || !Array.isArray(blocks))
        {
            return
        }
        block = blocks.find(function (b)
        {
            return (b != null ? b.type : undefined) === 'tool_use' && b.id === id
        })
        path = (block != null ? (_450_28_=block.input) != null ? _450_28_.file_path : undefined : undefined)
        if (_k_.isStr(path))
        {
            return path
        }
    }

    sessions["editOp"] = function (res)
    {
        var op

        if (!(_k_.isStr((res != null ? res.filePath : undefined))) || !Array.isArray(res.structuredPatch))
        {
            return null
        }
        op = {hunks:res.structuredPatch}
        if (_k_.isStr(res.content) && _k_.in(res.type,['create','update']))
        {
            op.content = res.content
        }
        if (_k_.isStr(res.originalFile))
        {
            op.original = res.originalFile
        }
        if (res.type === 'create')
        {
            op.create = true
        }
        return op
    }

    sessions.prototype["addEdit"] = function (res)
    {
        var op, _466_29_

        if (!(op = sessions.editOp(res)))
        {
            return
        }
        this.edits[res.filePath] = ((_466_29_=this.edits[res.filePath]) != null ? _466_29_ : [])
        return this.edits[res.filePath].push(op)
    }

    sessions.prototype["flushDelta"] = function (msgs, entry)
    {
        var body, names, paths, time

        paths = Object.keys(this.edits)
        if (_k_.empty(paths))
        {
            return
        }
        body = dodo.turnDiff(this.edits,this.root,!this.history)
        this.edits = {}
        if (_k_.empty(body))
        {
            return
        }
        time = Date.parse(entry.timestamp)
        if (time !== time)
        {
            time = Date.now()
        }
        names = belt.patchForGitDiff(body).map(function (f)
        {
            var _479_64_

            return ((_479_64_=f.newPath) != null ? _479_64_ : f.oldPath)
        })
        this.run = null
        return msgs.push({text:dodo.names(names),type:'delta',time:time,body:body,root:this.root})
    }

    return sessions
})()

export default sessions;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2Vzc2lvbnMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL2NvY28vc2Vzc2lvbnMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFJLFNBQUE7O09BQ00sVUFBQTtJQUFNO0lBQU07O09BQ04sY0FBQTtJQUFVOztPQUNQLFdBQVA7O09BQ08sWUFBTjs7T0FDQyxlQUFQOztPQUNPLFdBQUE7OztBQUViLFlBQUQ7O0lBWUksVUFBQyxxQkFBUTs7ZUFBTyxJQUFJLFFBQVEsZ0JBQWdCOzs7SUFFNUMsVUFBQyx5QkFBWTs7ZUFBTyxNQUFNLEtBQUssTUFBTSxRQUFRLHNCQUFzQixTQUFTLE9BQU87OztJQUVuRixVQUFDLHlCQUFZOzs7O3NCQUVFLGdCQUFBLE1BQU8sbUJBQVMsV0FBVzs7OztRQUN0QyxrQkFBUSxNQUFNLGlDQUFjLE1BQU07WUFDaEIsVUFBVCxzQkFBdUI7O21CQUFoQzs7OztJQUVKLFVBQUMsc0JBQVM7Ozs7OztZQUdGLE9BQU8sR0FBRyxTQUFTLE1BQU07WUFDekIsY0FBVyxLQUFLO1lBQ2hCLE1BQU8sT0FBTyxNQUFNO1lBQ3BCLEtBQU8sR0FBRyxTQUFTLEtBQUs7WUFDeEIsR0FBRyxTQUFTLEdBQUcsSUFBSSxFQUFFLElBQUksT0FBSztZQUM5QixHQUFHLFVBQVU7WUFDYixRQUFRLElBQUksV0FBVyxNQUFNO1lBQzdCLFFBQVE7WUFDUixJQUFJLE1BQU07bUJBQ0osSUFBSTs7Z0JBQ04sS0FBSztzQkFDWSxNQUFNLEdBQUcsU0FBUyxpQkFBaUIsTUFBTSxHQUFHLFNBQVM7O29CQUF0RTs7OztvQkFFSSxRQUFRLEtBQUssTUFBTSxNQUFNO29CQUN6QixRQUFRLFNBQVMsV0FBVzt5QkFDWjs7d0JBQWhCOztvQkFDQSxTQUFTLE1BQU0sU0FBUTt3QkFDUTs7Z0NBQTVCLE1BQU0sTUFBTSxPQUFPOztvQkFDdEIsU0FBQSxnQkFBQSxTQUFVLE1BQU0sTUFBTSxPQUFPOzt1QkFDM0I7O29CQUNGOzs7bUJBQ1I7O2VBQ0U7O21CQUNGOzs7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
