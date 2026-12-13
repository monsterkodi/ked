var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var cocoTrans

import fs from "fs"

import kxk from "../../kxk.js"
let slash = kxk.slash
let kstr = kxk.kstr

import extlang from "../../kolor/extlang.js"
let exts = extlang.exts

import belt from "../edit/tool/belt.js"

import markd from "../edit/mode/markd.js"

import detector from "./detector.js"
import cocoDelta from "./cocoDelta.js"


cocoTrans = (function ()
{
    cocoTrans["mangle"] = function (cwd)
    {
        return cwd.replace(/[^a-zA-Z0-9]/g,'-')
    }

    cocoTrans["projectDir"] = function (cwd)
    {
        return slash.path(slash.untilde('~/.claude/projects'),cocoTrans.mangle(cwd))
    }

    cocoTrans["latest"] = function (dir)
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

    cocoTrans["title"] = function (text)
    {
        var _40_68_

        if (!(_k_.isStr(text)))
        {
            return ''
        }
        return ((_40_68_=text.split('\n').map(function (l)
        {
            return l.trim()
        }).find(function (l)
        {
            return l.length
        })) != null ? _40_68_ : '')
    }

    cocoTrans["toolTitle"] = function (name, input)
    {
        var detail, file

        input = (input != null ? input : {})
        file = (typeof(input.file_path) === 'string' ? input.file_path.split('/').pop() : '')
        detail = file || cocoTrans.title(input.description) || cocoTrans.title(input.pattern) || cocoTrans.title(input.command)
        return detail || name
    }

    cocoTrans["toolType"] = function (name)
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

    cocoTrans["textOf"] = function (content)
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

    cocoTrans["unwrapped"] = function (text)
    {
        return text.replace(/<\/?pasted_content[^>]*>/g,'').trim()
    }

    cocoTrans["resultText"] = function (content)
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

    cocoTrans["isQuestion"] = function (text)
    {
        var plain

        plain = text.replace(/```[\s\S]*?```/g,' ').replace(/`[^`\n]*`/g,' ')
        return /[\p{L}\p{N})\]]\?+(?=\s|$)/u.test(plain)
    }

    cocoTrans["toolName"] = function (entry, id)
    {
        var block, _77_35_, _77_45_

        var list = ((_77_45_=(entry != null ? (_77_35_=entry.message) != null ? _77_35_.content : undefined : undefined)) != null ? _77_45_ : [])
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

    cocoTrans["isInterrupt"] = function (entry)
    {
        if ((entry != null ? entry.type : undefined) !== 'user' || entry.isSidechain)
        {
            return false
        }
        return cocoTrans.textOf((entry.message != null ? entry.message.content : undefined)).startsWith('[Request interrupted')
    }

    cocoTrans["turnOf"] = function (entry, ref)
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
            text = cocoTrans.unwrapped(cocoTrans.textOf(content))
            if (_k_.empty((text)) || text.startsWith('<') || text.startsWith('[Request interrupted'))
            {
                return null
            }
            type = (cocoTrans.isQuestion(text) ? 'ask' : 'task')
            return {text:markd.visibleText(cocoTrans.title(text)),type:type,time:time,ref:Object.assign({},ref,{kind:'prompt'})}
        }
        if (entry.type === 'assistant' && Array.isArray(content))
        {
            var list = _k_.list(content)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                block = list[_a_]
                if ((block != null ? block.type : undefined) === 'text' && _k_.isStr(block.text) && !_k_.empty((block.text.trim())))
                {
                    return {text:markd.visibleText(cocoTrans.title(block.text)),type:'answer',time:time,ref:Object.assign({},ref,{kind:'answer'})}
                }
                if ((block != null ? block.type : undefined) === 'tool_use' && _k_.isStr(block.name) && !block.name.startsWith('mcp__ked__'))
                {
                    return {text:cocoTrans.toolTitle(block.name,block.input),type:cocoTrans.toolType(block.name),time:time,ref:Object.assign({},ref,{kind:'tool',id:block.id})}
                }
            }
        }
        return null
    }

    cocoTrans["slice"] = function (file, offset, length)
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

    cocoTrans["entryAt"] = function (file, offset, length)
    {
        try
        {
            return JSON.parse(cocoTrans.slice(file,offset,length))
        }
        catch (err)
        {
            return null
        }
    }

    cocoTrans["bodyOf"] = function (ref)
    {
        return cocoTrans.partsOf(ref).map(function (p)
        {
            return p.text
        }).join('\n\n')
    }

    cocoTrans["langOf"] = function (file)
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

    cocoTrans["READERS"] = ['cat','head','tail','nl','bat','less','sed','awk']
    cocoTrans["resultLang"] = function (command, text)
    {
        var lang, part, word, words

        if (_k_.isStr(command))
        {
            var list = _k_.list(command.split(/&&|\|\||;|\|/))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                part = list[_a_]
                words = part.trim().split(/\s+/)
                if (!(_k_.in(words[0],cocoTrans.READERS)))
                {
                    continue
                }
                var list1 = _k_.list(words.slice(1).reverse())
                for (var _b_ = 0; _b_ < list1.length; _b_++)
                {
                    word = list1[_b_]
                    lang = cocoTrans.langOf(word)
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

    cocoTrans["toolParts"] = function (name, input, result)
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
                lang = cocoTrans.langOf(input.file_path)
                add(input.file_path,'txt')
                add(input.old_string,lang)
                add(input.new_string,lang)
                break
            case 'Write':
                add(input.file_path,'txt')
                add(input.content,cocoTrans.langOf(input.file_path))
                break
            case 'Read':
                add(input.file_path,'txt')
                break
            default:
                add(JSON.stringify(input,null,2),'json')
        }

        if (name === 'Bash')
        {
            add(result,cocoTrans.resultLang(input.command,result))
        }
        return parts
    }

    cocoTrans["partsOf"] = function (ref)
    {
        var block, content, entry, text

        if (!ref)
        {
            return []
        }
        entry = cocoTrans.entryAt(ref.file,ref.offset,ref.length)
        if (!entry)
        {
            return []
        }
        content = (entry.message != null ? entry.message.content : undefined)
        switch (ref.kind)
        {
            case 'prompt':
            case 'answer':
                text = cocoTrans.unwrapped(cocoTrans.textOf(content))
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
                return cocoTrans.toolParts(block.name,block.input,cocoTrans.resultOf(ref))

            default:
                return []
        }

    }

    cocoTrans["resultOf"] = function (ref)
    {
        var block, blocks, entry, _202_31_

        if (!Number.isInteger(ref.resOffset))
        {
            return ''
        }
        entry = cocoTrans.entryAt(ref.file,ref.resOffset,ref.resLength)
        blocks = (entry != null ? (_202_31_=entry.message) != null ? _202_31_.content : undefined : undefined)
        if (!Array.isArray(blocks))
        {
            return ''
        }
        block = blocks.find(function (b)
        {
            return (b != null ? b.type : undefined) === 'tool_result' && b.tool_use_id === ref.id
        })
        return cocoTrans.resultText((block != null ? block.content : undefined))
    }

    function cocoTrans (file, pos)
    {
        this.file = file
    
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

    cocoTrans.prototype["size"] = function ()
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

    cocoTrans.prototype["read"] = function ()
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
        return msgs
    }

    cocoTrans.prototype["take"] = function (line, ref, msgs)
    {
        var block, blocks, entry, id, msg, path, tool, _267_31_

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
        blocks = (entry != null ? (_267_31_=entry.message) != null ? _267_31_.content : undefined : undefined)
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
        if (cocoTrans.isInterrupt(entry))
        {
            this.open = []
            this.updates.push({turn:'end'})
        }
        msg = cocoTrans.turnOf(entry,ref)
        if (!msg)
        {
            return
        }
        if (_k_.in(msg.type,['ask','task']) && !entry.isCompactSummary)
        {
            this.open = []
            this.updates.push({turn:'start'})
        }
        if (msg.ref.kind === 'tool')
        {
            tool = cocoTrans.toolName(entry,msg.ref.id)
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
            path = cocoTrans.toolPath(entry,id)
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

    cocoTrans.prototype["closeAction"] = function (id)
    {
        var index, _320_46_, _320_76_

        index = this.open.findIndex(function (o)
        {
            return o.id === id
        })
        if (index < 0)
        {
            return
        }
        this.open.splice(index,1)
        return this.updates.push({action:(((_320_46_=(this.open.slice(-1)[0] != null ? this.open.slice(-1)[0].type : undefined)) != null ? _320_46_ : null)),tool:(((_320_76_=(this.open.slice(-1)[0] != null ? this.open.slice(-1)[0].tool : undefined)) != null ? _320_76_ : null))})
    }

    cocoTrans.prototype["takeResult"] = function (id, res, ref)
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
            op = cocoTrans.editOp(res)
            if (op && res.filePath === run.path)
            {
                run.ops.push(op)
                edits = {}
                edits[run.path] = run.ops
                body = cocoDelta.turnDiff(edits,this.root)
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

    cocoTrans.prototype["takeUpdates"] = function ()
    {
        var updates

        updates = this.updates
        this.updates = []
        return updates
    }

    cocoTrans["toolPath"] = function (entry, id)
    {
        var block, blocks, path, _355_31_, _358_28_

        blocks = (entry != null ? (_355_31_=entry.message) != null ? _355_31_.content : undefined : undefined)
        if (!id || !Array.isArray(blocks))
        {
            return
        }
        block = blocks.find(function (b)
        {
            return (b != null ? b.type : undefined) === 'tool_use' && b.id === id
        })
        path = (block != null ? (_358_28_=block.input) != null ? _358_28_.file_path : undefined : undefined)
        if (_k_.isStr(path))
        {
            return path
        }
    }

    cocoTrans["editOp"] = function (res)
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

    cocoTrans.prototype["addEdit"] = function (res)
    {
        var op, _374_29_

        if (!(op = cocoTrans.editOp(res)))
        {
            return
        }
        this.edits[res.filePath] = ((_374_29_=this.edits[res.filePath]) != null ? _374_29_ : [])
        return this.edits[res.filePath].push(op)
    }

    cocoTrans.prototype["flushDelta"] = function (msgs, entry)
    {
        var body, names, paths, time

        paths = Object.keys(this.edits)
        if (_k_.empty(paths))
        {
            return
        }
        body = cocoDelta.turnDiff(this.edits,this.root)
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
            var _387_64_

            return ((_387_64_=f.newPath) != null ? _387_64_ : f.oldPath)
        })
        this.run = null
        return msgs.push({text:cocoDelta.names(names),type:'delta',time:time,body:body,root:this.root})
    }

    return cocoTrans
})()

export default cocoTrans;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jb1RyYW5zLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2NvY29UcmFucy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQUksU0FBQTs7T0FDTSxVQUFBO0lBQU07SUFBTTs7T0FDTixjQUFBO0lBQVU7O09BQ1AsV0FBUDs7T0FDTyxZQUFOOztPQUNQLGVBQUE7T0FBUyxnQkFBQTs7O0FBRWQsYUFBRDs7SUFZSSxXQUFDLHFCQUFROztlQUFPLElBQUksUUFBUSxnQkFBZ0I7OztJQUU1QyxXQUFDLHlCQUFZOztlQUFPLE1BQU0sS0FBSyxNQUFNLFFBQVEsc0JBQXNCLFVBQVUsT0FBTzs7O0lBRXBGLFdBQUMscUJBQVE7Ozs7UUFFTCxPQUFPOzs7Z0NBRVMsR0FBRyxZQUFZOzs7Z0JBQXZCO3FCQUNnQixLQUFLLFNBQVM7O29CQUE5Qjs7Z0JBQ0EsT0FBTyxNQUFNLEtBQUssSUFBSTtnQkFDdEIsT0FBTyxHQUFHLFNBQVMsTUFBTTtxQkFDVyxRQUFRLE9BQU8sS0FBSzs7b0JBQXhELFFBQVEsS0FBSyxLQUFLLEtBQUs7Ozs7ZUFDekI7O1lBQ0YsT0FBTzs7Z0JBQ1gsZUFBQSxLQUFNOzs7SUFFVixXQUFDLG9CQUFPOzs7O2NBRWdCLFVBQVI7O21CQUFWOzt5QkFDRixLQUFLLE1BQU0sTUFBTSxjQUFLOzttQkFBTSxFQUFFO1dBQVEsZUFBTTs7bUJBQU0sRUFBRTtnQ0FBVTs7O0lBRWxFLFdBQUMsd0JBQVcsTUFBSzs7OztRQUViLFNBQUEsZ0JBQUE7UUFDQSxRQUFTLE9BQU8sTUFBTSxlQUFjLFdBQVcsTUFBTSxVQUFVLE1BQU0sS0FBSyxRQUFRO1FBQ2xGLFNBQVMsUUFBUSxVQUFVLE1BQU0sTUFBTSxnQkFBZ0IsVUFBVSxNQUFNLE1BQU0sWUFBWSxVQUFVLE1BQU0sTUFBTTtlQUMvRyxVQUFVOzs7SUFFZCxXQUFDLHVCQUFVOztZQUVLLFNBQVE7O21CQUFsQjs7WUFDVyxTQUFROzttQkFBbkI7O21CQUNVLE1BQVMsT0FBTyxZQUFZOztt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
