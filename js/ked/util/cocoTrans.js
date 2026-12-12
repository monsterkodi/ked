var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var cocoTrans

import fs from "fs"

import kxk from "../../kxk.js"
let slash = kxk.slash
let kstr = kxk.kstr

import extlang from "../../kolor/extlang.js"
let exts = extlang.exts

import detector from "./detector.js"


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
        var _38_68_

        if (!(_k_.isStr(text)))
        {
            return ''
        }
        return ((_38_68_=text.split('\n').map(function (l)
        {
            return l.trim()
        }).find(function (l)
        {
            return l.length
        })) != null ? _38_68_ : '')
    }

    cocoTrans["toolTitle"] = function (name, input)
    {
        var detail, file

        input = (input != null ? input : {})
        file = (typeof(input.file_path) === 'string' ? input.file_path.split('/').pop() : '')
        detail = file || cocoTrans.title(input.description) || cocoTrans.title(input.pattern) || cocoTrans.title(input.command)
        return (detail ? `${name} ${detail}` : name)
    }

    cocoTrans["toolType"] = function (name)
    {
        if (name === 'Read')
        {
            return 'read'
        }
        if (_k_.in(name,['Edit','MultiEdit','Write','NotebookEdit']))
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

        add(result,((name === 'Bash' ? cocoTrans.resultLang(input.command,result) : 'txt')))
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
        var block, blocks, entry, _186_31_

        if (!Number.isInteger(ref.resOffset))
        {
            return ''
        }
        entry = cocoTrans.entryAt(ref.file,ref.resOffset,ref.resLength)
        blocks = (entry != null ? (_186_31_=entry.message) != null ? _186_31_.content : undefined : undefined)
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
    
        this["take"] = this["take"].bind(this)
        this["read"] = this["read"].bind(this)
        this["size"] = this["size"].bind(this)
        this.carry = Buffer.alloc(0)
        this.tools = {}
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
        var block, blocks, entry, msg, tool, _244_31_

        entry = null
        try
        {
            entry = JSON.parse(line)
        }
        catch (err)
        {
            return
        }
        blocks = (entry != null ? (_244_31_=entry.message) != null ? _244_31_.content : undefined : undefined)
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
        }
        msg = cocoTrans.turnOf(entry,ref)
        if (!msg)
        {
            return
        }
        if (msg.ref.kind === 'tool' && msg.ref.id)
        {
            this.tools[msg.ref.id] = msg.ref
        }
        return msgs.push(msg)
    }

    return cocoTrans
})()

export default cocoTrans;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jb1RyYW5zLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2NvY29UcmFucy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQUksU0FBQTs7T0FDTSxVQUFBO0lBQU07SUFBTTs7T0FDTixjQUFBO0lBQVU7O09BQ3BCLGVBQUE7OztBQUVMLGFBQUQ7O0lBWUksV0FBQyxxQkFBUTs7ZUFBTyxJQUFJLFFBQVEsZ0JBQWdCOzs7SUFFNUMsV0FBQyx5QkFBWTs7ZUFBTyxNQUFNLEtBQUssTUFBTSxRQUFRLHNCQUFzQixVQUFVLE9BQU87OztJQUVwRixXQUFDLHFCQUFROzs7O1FBRUwsT0FBTzs7O2dDQUVTLEdBQUcsWUFBWTs7O2dCQUF2QjtxQkFDZ0IsS0FBSyxTQUFTOztvQkFBOUI7O2dCQUNBLE9BQU8sTUFBTSxLQUFLLElBQUk7Z0JBQ3RCLE9BQU8sR0FBRyxTQUFTLE1BQU07cUJBQ1csUUFBUSxPQUFPLEtBQUs7O29CQUF4RCxRQUFRLEtBQUssS0FBSyxLQUFLOzs7O2VBQ3pCOztZQUNGLE9BQU87O2dCQUNYLGVBQUEsS0FBTTs7O0lBRVYsV0FBQyxvQkFBTzs7OztjQUVnQixVQUFSOzttQkFBVjs7eUJBQ0YsS0FBSyxNQUFNLE1BQU0sY0FBSzs7bUJBQU0sRUFBRTtXQUFRLGVBQU07O21CQUFNLEVBQUU7Z0NBQVU7OztJQUVsRSxXQUFDLHdCQUFXLE1BQUs7Ozs7UUFFYixTQUFBLGdCQUFBO1FBQ0EsUUFBUyxPQUFPLE1BQU0sZUFBYyxXQUFXLE1BQU0sVUFBVSxNQUFNLEtBQUssUUFBUTtRQUNsRixTQUFTLFFBQVEsVUFBVSxNQUFNLE1BQU0sZ0JBQWdCLFVBQVUsTUFBTSxNQUFNLFlBQVksVUFBVSxNQUFNLE1BQU07Z0JBQy9HLFlBQVksUUFBUSxXQUFXOzs7SUFFbkMsV0FBQyx1QkFBVTs7WUFFSyxTQUFROzttQkFBbEI7O21CQUNVLE1BQVMsT0FBTyxZQUFZLFFBQVE7O21CQUE5Qzs7ZUFDRjs7O0lBRUosV0FBQyxxQkFBUTs7WUFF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
