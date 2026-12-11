var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var cocoTrans

import fs from "fs"

import kxk from "../../kxk.js"
let slash = kxk.slash
let kstr = kxk.kstr


cocoTrans = (function ()
{
    cocoTrans["TITLE_MAX"] = 60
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
        var line, _38_75_

        if (!(_k_.isStr(text)))
        {
            return ''
        }
        line = ((_38_75_=text.split('\n').map(function (l)
        {
            return l.trim()
        }).find(function (l)
        {
            return l.length
        })) != null ? _38_75_ : '')
        return (line.length > cocoTrans.TITLE_MAX ? line.slice(0,cocoTrans.TITLE_MAX - 1) + '…' : line)
    }

    cocoTrans["toolTitle"] = function (name, input)
    {
        var detail, file

        input = (input != null ? input : {})
        file = (typeof(input.file_path) === 'string' ? input.file_path.split('/').pop() : '')
        detail = file || cocoTrans.title(input.description) || cocoTrans.title(input.pattern) || cocoTrans.title(input.command)
        return (detail ? `tool: ${name} ${detail}` : `tool: ${name}`)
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
            text = cocoTrans.textOf(content).trim()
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
        var block, body, content, entry, input, result

        if (!ref)
        {
            return ''
        }
        entry = cocoTrans.entryAt(ref.file,ref.offset,ref.length)
        if (!entry)
        {
            return ''
        }
        content = (entry.message != null ? entry.message.content : undefined)
        switch (ref.kind)
        {
            case 'prompt':
                return cocoTrans.textOf(content)

            case 'answer':
                return cocoTrans.textOf(content)

            case 'tool':
                block = (Array.isArray(content) ? content.find(function (b)
                {
                    return (b != null ? b.type : undefined) === 'tool_use' && b.id === ref.id
                }) : null)
                input = ((block != null ? block.input : undefined) ? block.input : {})
                body = ((block != null ? block.name : undefined) === 'Bash' && _k_.isStr(input.command) ? input.command : JSON.stringify(input,null,2))
                result = cocoTrans.resultOf(ref)
                return (!_k_.empty((result)) ? `${body}\n\n${result}` : body)

            default:
                return ''
        }

    }

    cocoTrans["resultOf"] = function (ref)
    {
        var block, blocks, entry, _126_31_

        if (!Number.isInteger(ref.resOffset))
        {
            return ''
        }
        entry = cocoTrans.entryAt(ref.file,ref.resOffset,ref.resLength)
        blocks = (entry != null ? (_126_31_=entry.message) != null ? _126_31_.content : undefined : undefined)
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
        var block, blocks, entry, msg, tool, _184_31_

        entry = null
        try
        {
            entry = JSON.parse(line)
        }
        catch (err)
        {
            return
        }
        blocks = (entry != null ? (_184_31_=entry.message) != null ? _184_31_.content : undefined : undefined)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29jb1RyYW5zLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9rb2RlL2tlZC91dGlsL2NvY29UcmFucy5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQUksU0FBQTs7T0FDTSxVQUFBO0lBQU07SUFBTTs7O0FBRXJCLGFBQUQ7O0lBWUksV0FBQyxjQUFXO0lBRVosV0FBQyxxQkFBUTs7ZUFBTyxJQUFJLFFBQVEsZ0JBQWdCOzs7SUFFNUMsV0FBQyx5QkFBWTs7ZUFBTyxNQUFNLEtBQUssTUFBTSxRQUFRLHNCQUFzQixVQUFVLE9BQU87OztJQUVwRixXQUFDLHFCQUFROzs7O1FBRUwsT0FBTzs7O2dDQUVTLEdBQUcsWUFBWTs7O2dCQUF2QjtxQkFDZ0IsS0FBSyxTQUFTOztvQkFBOUI7O2dCQUNBLE9BQU8sTUFBTSxLQUFLLElBQUk7Z0JBQ3RCLE9BQU8sR0FBRyxTQUFTLE1BQU07cUJBQ1csUUFBUSxPQUFPLEtBQUs7O29CQUF4RCxRQUFRLEtBQUssS0FBSyxLQUFLOzs7O2VBQ3pCOztZQUNGLE9BQU87O2dCQUNYLGVBQUEsS0FBTTs7O0lBRVYsV0FBQyxvQkFBTzs7OztjQUVnQixVQUFSOzttQkFBVjs7UUFDRixpQkFBTyxLQUFLLE1BQU0sTUFBTSxjQUFLOzttQkFBTSxFQUFFO1dBQVEsZUFBTTs7bUJBQU0sRUFBRTtnQ0FBVTtnQkFDckUsS0FBSyxTQUFTLFVBQVUsWUFBWSxLQUFLLE1BQU0sRUFBRSxVQUFVLFlBQVUsS0FBSyxNQUFNOzs7SUFFcEYsV0FBQyx3QkFBVyxNQUFLOzs7O1FBRWIsU0FBQSxnQkFBQTtRQUNBLFFBQVMsT0FBTyxNQUFNLGVBQWMsV0FBVyxNQUFNLFVBQVUsTUFBTSxLQUFLLFFBQVE7UUFDbEYsU0FBUyxRQUFRLFVBQVUsTUFBTSxNQUFNLGdCQUFnQixVQUFVLE1BQU0sTUFBTSxZQUFZLFVBQVUsTUFBTSxNQUFNO2dCQUMvRyxrQkFBa0IsUUFBUSxvQkFBb0I7OztJQUVsRCxXQUFDLHFCQUFROztZQUVtQixVQUFYOzttQkFBWDs7YUFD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
