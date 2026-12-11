var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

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
        var detail, file, prefix

        input = (input != null ? input : {})
        file = (typeof(input.file_path) === 'string' ? input.file_path.split('/').pop() : '')
        detail = file || cocoTrans.title(input.description) || cocoTrans.title(input.pattern) || cocoTrans.title(input.command)
        prefix = (name === 'Bash' ? '' : 'tool: ')
        return (detail ? `${prefix}${name} ${detail}` : `${prefix}${name}`)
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

    cocoTrans["turnOf"] = function (entry, ref)
    {
        var block, content, text, time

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
            return {text:cocoTrans.title(text),symbol:'❯',level:'info',kind:'prompt',time:time,ref:Object.assign({},ref,{kind:'prompt'})}
        }
        if (entry.type === 'assistant' && Array.isArray(content))
        {
            var list = _k_.list(content)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                block = list[_a_]
                if ((block != null ? block.type : undefined) === 'text' && _k_.isStr(block.text) && !_k_.empty((block.text.trim())))
                {
                    return {text:cocoTrans.title(block.text),symbol:'❮',level:'info',kind:'answer',time:time,ref:Object.assign({},ref,{kind:'answer'})}
                }
                if ((block != null ? block.type : undefined) === 'tool_use' && _k_.isStr(block.name) && !block.name.startsWith('mcp__ked__'))
                {
                    return {text:cocoTrans.toolTitle(block.name,block.input),symbol:'⚙',level:'info',kind:'tool',time:time,ref:Object.assign({},ref,{kind:'tool',id:block.id})}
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
        var block, blocks, entry, _175_31_

        if (!Number.isInteger(ref.resOffset))
        {
            return ''
        }
        entry = cocoTrans.entryAt(ref.file,ref.resOffset,ref.resLength)
        blocks = (entry != null ? (_175_31_=entry.message) != null ? _175_31_.content : undefined : undefined)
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
        var block, blocks, entry, msg, tool, _233_31_

        entry = null
        try
        {
            entry = JSON.parse(line)
        }
        catch (err)
        {
            return
        }
        blocks = (entry != null ? (_233_31_=entry.message) != null ? _233_31_.content : undefined : undefined)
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
        if (msg.kind === 'tool' && msg.ref.id)
        {
            this.tools[msg.ref.id] = msg.ref
        }
        return msgs.push(msg)
    }

    return cocoTrans
})()

export default cocoTrans;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jb1RyYW5zLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2NvY29UcmFucy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQUksU0FBQTs7T0FDTSxVQUFBO0lBQU07SUFBTTs7T0FDTixjQUFBO0lBQVU7O09BQ3BCLGVBQUE7OztBQUVMLGFBQUQ7O0lBWUksV0FBQyxxQkFBUTs7ZUFBTyxJQUFJLFFBQVEsZ0JBQWdCOzs7SUFFNUMsV0FBQyx5QkFBWTs7ZUFBTyxNQUFNLEtBQUssTUFBTSxRQUFRLHNCQUFzQixVQUFVLE9BQU87OztJQUVwRixXQUFDLHFCQUFROzs7O1FBRUwsT0FBTzs7O2dDQUVTLEdBQUcsWUFBWTs7O2dCQUF2QjtxQkFDZ0IsS0FBSyxTQUFTOztvQkFBOUI7O2dCQUNBLE9BQU8sTUFBTSxLQUFLLElBQUk7Z0JBQ3RCLE9BQU8sR0FBRyxTQUFTLE1BQU07cUJBQ1csUUFBUSxPQUFPLEtBQUs7O29CQUF4RCxRQUFRLEtBQUssS0FBSyxLQUFLOzs7O2VBQ3pCOztZQUNGLE9BQU87O2dCQUNYLGVBQUEsS0FBTTs7O0lBRVYsV0FBQyxvQkFBTzs7OztjQUVnQixVQUFSOzttQkFBVjs7eUJBQ0YsS0FBSyxNQUFNLE1BQU0sY0FBSzs7bUJBQU0sRUFBRTtXQUFRLGVBQU07O21CQUFNLEVBQUU7Z0NBQVU7OztJQUVsRSxXQUFDLHdCQUFXLE1BQUs7Ozs7UUFFYixTQUFBLGdCQUFBO1FBQ0EsUUFBUyxPQUFPLE1BQU0sZUFBYyxXQUFXLE1BQU0sVUFBVSxNQUFNLEtBQUssUUFBUTtRQUNsRixTQUFTLFFBQVEsVUFBVSxNQUFNLE1BQU0sZ0JBQWdCLFVBQVUsTUFBTSxNQUFNLFlBQVksVUFBVSxNQUFNLE1BQU07UUFDL0csVUFBUyxTQUFRLFNBQVMsS0FBSztnQkFDL0IsWUFBWSxTQUFTLFFBQVEsY0FBYyxTQUFTOzs7SUFFeEQsV0FBQyxxQkFBUTs7WUFFbUIsVUFBWDs7bUJBQVg7O2FBQ1UsTUFBTSxRQUFROzttQkFBeEI7O2VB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
