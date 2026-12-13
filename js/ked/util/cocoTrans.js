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
        var block, blocks, entry, _196_31_

        if (!Number.isInteger(ref.resOffset))
        {
            return ''
        }
        entry = cocoTrans.entryAt(ref.file,ref.resOffset,ref.resLength)
        blocks = (entry != null ? (_196_31_=entry.message) != null ? _196_31_.content : undefined : undefined)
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
        var block, blocks, entry, id, msg, path, _261_31_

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
        blocks = (entry != null ? (_261_31_=entry.message) != null ? _261_31_.content : undefined : undefined)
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
            this.open.push({id:msg.ref.id,type:msg.type})
            this.updates.push({action:msg.type})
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
        var index, _313_46_

        index = this.open.findIndex(function (o)
        {
            return o.id === id
        })
        if (index < 0)
        {
            return
        }
        this.open.splice(index,1)
        return this.updates.push({action:(((_313_46_=(this.open.slice(-1)[0] != null ? this.open.slice(-1)[0].type : undefined)) != null ? _313_46_ : null))})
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
        var block, blocks, path, _348_31_, _351_28_

        blocks = (entry != null ? (_348_31_=entry.message) != null ? _348_31_.content : undefined : undefined)
        if (!id || !Array.isArray(blocks))
        {
            return
        }
        block = blocks.find(function (b)
        {
            return (b != null ? b.type : undefined) === 'tool_use' && b.id === id
        })
        path = (block != null ? (_351_28_=block.input) != null ? _351_28_.file_path : undefined : undefined)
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
        var op, _367_29_

        if (!(op = cocoTrans.editOp(res)))
        {
            return
        }
        this.edits[res.filePath] = ((_367_29_=this.edits[res.filePath]) != null ? _367_29_ : [])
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
            var _380_64_

            return ((_380_64_=f.newPath) != null ? _380_64_ : f.oldPath)
        })
        this.run = null
        return msgs.push({text:cocoDelta.names(names),type:'delta',time:time,body:body,root:this.root})
    }

    return cocoTrans
})()

export default cocoTrans;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jb1RyYW5zLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2NvY29UcmFucy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQUksU0FBQTs7T0FDTSxVQUFBO0lBQU07SUFBTTs7T0FDTixjQUFBO0lBQVU7O09BQ1AsV0FBUDs7T0FDTyxZQUFOOztPQUNQLGVBQUE7T0FBUyxnQkFBQTs7O0FBRWQsYUFBRDs7SUFZSSxXQUFDLHFCQUFROztlQUFPLElBQUksUUFBUSxnQkFBZ0I7OztJQUU1QyxXQUFDLHlCQUFZOztlQUFPLE1BQU0sS0FBSyxNQUFNLFFBQVEsc0JBQXNCLFVBQVUsT0FBTzs7O0lBRXBGLFdBQUMscUJBQVE7Ozs7UUFFTCxPQUFPOzs7Z0NBRVMsR0FBRyxZQUFZOzs7Z0JBQXZCO3FCQUNnQixLQUFLLFNBQVM7O29CQUE5Qjs7Z0JBQ0EsT0FBTyxNQUFNLEtBQUssSUFBSTtnQkFDdEIsT0FBTyxHQUFHLFNBQVMsTUFBTTtxQkFDVyxRQUFRLE9BQU8sS0FBSzs7b0JBQXhELFFBQVEsS0FBSyxLQUFLLEtBQUs7Ozs7ZUFDekI7O1lBQ0YsT0FBTzs7Z0JBQ1gsZUFBQSxLQUFNOzs7SUFFVixXQUFDLG9CQUFPOzs7O2NBRWdCLFVBQVI7O21CQUFWOzt5QkFDRixLQUFLLE1BQU0sTUFBTSxjQUFLOzttQkFBTSxFQUFFO1dBQVEsZUFBTTs7bUJBQU0sRUFBRTtnQ0FBVTs7O0lBRWxFLFdBQUMsd0JBQVcsTUFBSzs7OztRQUViLFNBQUEsZ0JBQUE7UUFDQSxRQUFTLE9BQU8sTUFBTSxlQUFjLFdBQVcsTUFBTSxVQUFVLE1BQU0sS0FBSyxRQUFRO1FBQ2xGLFNBQVMsUUFBUSxVQUFVLE1BQU0sTUFBTSxnQkFBZ0IsVUFBVSxNQUFNLE1BQU0sWUFBWSxVQUFVLE1BQU0sTUFBTTtlQUMvRyxVQUFVOzs7SUFFZCxXQUFDLHVCQUFVOztZQUVLLFNBQVE7O21CQUFsQjs7WUFDVyxTQUFROzttQkFBbkI7O21CQUNVLE1BQVMsT0FBTyxZQUFZOztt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
