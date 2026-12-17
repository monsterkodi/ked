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
        var block, content, text, time, type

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
                    return {text:sessions.toolTitle(block.name,block.input),type:sessions.toolType(block.name),time:time,ref:Object.assign({},ref,{kind:'tool',id:block.id})}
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
        var block, blocks, entry, _283_31_

        if (!Number.isInteger(ref.resOffset))
        {
            return ''
        }
        entry = sessions.entryAt(ref.file,ref.resOffset,ref.resLength)
        blocks = (entry != null ? (_283_31_=entry.message) != null ? _283_31_.content : undefined : undefined)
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
        var block, blocks, entry, id, msg, path, title, tool, _354_31_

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
        blocks = (entry != null ? (_354_31_=entry.message) != null ? _354_31_.content : undefined : undefined)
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
        var index, _410_46_, _410_76_

        index = this.open.findIndex(function (o)
        {
            return o.id === id
        })
        if (index < 0)
        {
            return
        }
        this.open.splice(index,1)
        return this.updates.push({action:(((_410_46_=(this.open.slice(-1)[0] != null ? this.open.slice(-1)[0].type : undefined)) != null ? _410_46_ : null)),tool:(((_410_76_=(this.open.slice(-1)[0] != null ? this.open.slice(-1)[0].tool : undefined)) != null ? _410_76_ : null))})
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
        var block, blocks, path, _445_31_, _448_28_

        blocks = (entry != null ? (_445_31_=entry.message) != null ? _445_31_.content : undefined : undefined)
        if (!id || !Array.isArray(blocks))
        {
            return
        }
        block = blocks.find(function (b)
        {
            return (b != null ? b.type : undefined) === 'tool_use' && b.id === id
        })
        path = (block != null ? (_448_28_=block.input) != null ? _448_28_.file_path : undefined : undefined)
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
        var op, _464_29_

        if (!(op = sessions.editOp(res)))
        {
            return
        }
        this.edits[res.filePath] = ((_464_29_=this.edits[res.filePath]) != null ? _464_29_ : [])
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
            var _477_64_

            return ((_477_64_=f.newPath) != null ? _477_64_ : f.oldPath)
        })
        this.run = null
        return msgs.push({text:dodo.names(names),type:'delta',time:time,body:body,root:this.root})
    }

    return sessions
})()

export default sessions;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2Vzc2lvbnMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL2NvY28vc2Vzc2lvbnMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFJLFNBQUE7O09BQ00sVUFBQTtJQUFNO0lBQU07O09BQ04sY0FBQTtJQUFVOztPQUNQLFdBQVA7O09BQ08sWUFBTjs7T0FDQyxlQUFQOztPQUNPLFdBQUE7OztBQUViLFlBQUQ7O0lBWUksVUFBQyxxQkFBUTs7ZUFBTyxJQUFJLFFBQVEsZ0JBQWdCOzs7SUFFNUMsVUFBQyx5QkFBWTs7ZUFBTyxNQUFNLEtBQUssTUFBTSxRQUFRLHNCQUFzQixTQUFTLE9BQU87OztJQUVuRixVQUFDLHlCQUFZOzs7O3NCQUVDLGdCQUFBLE1BQU8sbUJBQVMsV0FBVzs7OztRQUNyQyxrQkFBUSxNQUFNLGlDQUFjLE1BQU07WUFDaEIsVUFBVCxzQkFBdUI7O21CQUFoQzs7OztJQUVKLFVBQUMsc0JBQVM7Ozs7OztZQUdGLE9BQU8sR0FBRyxTQUFTLE1BQU07WUFDekIsY0FBVyxLQUFLO1lBQ2hCLE1BQU8sT0FBTyxNQUFNO1lBQ3BCLEtBQU8sR0FBRyxTQUFTLEtBQUs7WUFDeEIsR0FBRyxTQUFTLEdBQUcsSUFBSSxFQUFFLElBQUksT0FBSztZQUM5QixHQUFHLFVBQVU7WUFDYixRQUFRLElBQUksV0FBVyxNQUFNO1lBQzdCLFFBQVE7WUFDUixJQUFJLE1BQU07bUJBQ0osSUFBSTs7Z0JBQ04sS0FBSztzQkFDWSxNQUFNLEdBQUcsU0FBUyxpQkFBaUIsTUFBTSxHQUFHLFNBQVM7O29CQUF0RTs7OztvQkFFSSxRQUFRLEtBQUssTUFBTSxNQUFNO29CQUN6QixRQUFRLFNBQVMsV0FBVzt5QkFDWjs7d0JBQWhCOztvQkFDQSxTQUFTLE1BQU0sU0FBUTt3QkFDUTs7Z0NBQTVCLE1BQU0sTUFBTSxPQUFPOztvQkFDdEIsU0FBQSxnQkFBQSxTQUFVLE1BQU0sTUFBTSxPQUFPOzt1QkFDM0I7O29CQUNGOzs7bUJBQ1I7O2VBQ0U7O21CQUNGOzs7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
