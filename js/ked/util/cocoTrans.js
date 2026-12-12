var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var cocoTrans

import fs from "fs"

import kxk from "../../kxk.js"
let slash = kxk.slash
let kstr = kxk.kstr

import extlang from "../../kolor/extlang.js"
let exts = extlang.exts

import belt from "../edit/tool/belt.js"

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
        var _39_68_

        if (!(_k_.isStr(text)))
        {
            return ''
        }
        return ((_39_68_=text.split('\n').map(function (l)
        {
            return l.trim()
        }).find(function (l)
        {
            return l.length
        })) != null ? _39_68_ : '')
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
            return {text:cocoTrans.title(text),type:type,time:time,ref:Object.assign({},ref,{kind:'prompt'})}
        }
        if (entry.type === 'assistant' && Array.isArray(content))
        {
            var list = _k_.list(content)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                block = list[_a_]
                if ((block != null ? block.type : undefined) === 'text' && _k_.isStr(block.text) && !_k_.empty((block.text.trim())))
                {
                    return {text:cocoTrans.title(block.text),type:'answer',time:time,ref:Object.assign({},ref,{kind:'answer'})}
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
        var block, blocks, entry, _190_31_

        if (!Number.isInteger(ref.resOffset))
        {
            return ''
        }
        entry = cocoTrans.entryAt(ref.file,ref.resOffset,ref.resLength)
        blocks = (entry != null ? (_190_31_=entry.message) != null ? _190_31_.content : undefined : undefined)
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
        this["take"] = this["take"].bind(this)
        this["read"] = this["read"].bind(this)
        this["size"] = this["size"].bind(this)
        this.carry = Buffer.alloc(0)
        this.tools = {}
        this.edits = {}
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
        var block, blocks, entry, msg, tool, _251_31_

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
        blocks = (entry != null ? (_251_31_=entry.message) != null ? _251_31_.content : undefined : undefined)
        if ((entry != null ? entry.type : undefined) === 'user' && Array.isArray(blocks))
        {
            var list = _k_.list(blocks)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                block = list[_a_]
                if ((block != null ? block.type : undefined) === 'tool_result' && this.tools[block.tool_use_id])
                {
                    tool = this.tools[block.tool_use_id]
                    tool.resOffset = ref.offset
                    tool.resLength = ref.length
                    delete this.tools[block.tool_use_id]
                }
            }
            this.addEdit(entry.toolUseResult)
        }
        if ((entry != null ? entry.type : undefined) === 'system' && entry.subtype === 'turn_duration')
        {
            this.flushDelta(msgs,entry)
            return
        }
        msg = cocoTrans.turnOf(entry,ref)
        if (!msg)
        {
            return
        }
        if (_k_.in(msg.type,['ask','task']))
        {
            this.flushDelta(msgs,entry)
        }
        if (msg.ref.kind === 'tool' && msg.ref.id)
        {
            this.tools[msg.ref.id] = msg.ref
        }
        return msgs.push(msg)
    }

    cocoTrans.prototype["addEdit"] = function (res)
    {
        var op, _279_29_

        if (!(_k_.isStr((res != null ? res.filePath : undefined))) || !Array.isArray(res.structuredPatch))
        {
            return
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
        this.edits[res.filePath] = ((_279_29_=this.edits[res.filePath]) != null ? _279_29_ : [])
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
            var _292_64_

            return ((_292_64_=f.newPath) != null ? _292_64_ : f.oldPath)
        })
        return msgs.push({text:cocoDelta.names(names),type:'delta',time:time,body:body,root:this.root})
    }

    return cocoTrans
})()

export default cocoTrans;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jb1RyYW5zLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2NvY29UcmFucy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQUksU0FBQTs7T0FDTSxVQUFBO0lBQU07SUFBTTs7T0FDTixjQUFBO0lBQVU7O09BQ1AsV0FBUDs7T0FDTixlQUFBO09BQVMsZ0JBQUE7OztBQUVkLGFBQUQ7O0lBWUksV0FBQyxxQkFBUTs7ZUFBTyxJQUFJLFFBQVEsZ0JBQWdCOzs7SUFFNUMsV0FBQyx5QkFBWTs7ZUFBTyxNQUFNLEtBQUssTUFBTSxRQUFRLHNCQUFzQixVQUFVLE9BQU87OztJQUVwRixXQUFDLHFCQUFROzs7O1FBRUwsT0FBTzs7O2dDQUVTLEdBQUcsWUFBWTs7O2dCQUF2QjtxQkFDZ0IsS0FBSyxTQUFTOztvQkFBOUI7O2dCQUNBLE9BQU8sTUFBTSxLQUFLLElBQUk7Z0JBQ3RCLE9BQU8sR0FBRyxTQUFTLE1BQU07cUJBQ1csUUFBUSxPQUFPLEtBQUs7O29CQUF4RCxRQUFRLEtBQUssS0FBSyxLQUFLOzs7O2VBQ3pCOztZQUNGLE9BQU87O2dCQUNYLGVBQUEsS0FBTTs7O0lBRVYsV0FBQyxvQkFBTzs7OztjQUVnQixVQUFSOzttQkFBVjs7eUJBQ0YsS0FBSyxNQUFNLE1BQU0sY0FBSzs7bUJBQU0sRUFBRTtXQUFRLGVBQU07O21CQUFNLEVBQUU7Z0NBQVU7OztJQUVsRSxXQUFDLHdCQUFXLE1BQUs7Ozs7UUFFYixTQUFBLGdCQUFBO1FBQ0EsUUFBUyxPQUFPLE1BQU0sZUFBYyxXQUFXLE1BQU0sVUFBVSxNQUFNLEtBQUssUUFBUTtRQUNsRixTQUFTLFFBQVEsVUFBVSxNQUFNLE1BQU0sZ0JBQWdCLFVBQVUsTUFBTSxNQUFNLFlBQVksVUFBVSxNQUFNLE1BQU07ZUFDL0csVUFBVTs7O0lBRWQsV0FBQyx1QkFBVTs7WUFFSyxTQUFROzttQkFBbEI7O1lBQ1csU0FBUTs7bUJBQW5COzttQkFDVSxNQUFTLE9BQU8sWUFBWTs7bUJBQXRDOztlQUNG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
