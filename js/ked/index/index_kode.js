var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, last: function (o) {return o != null ? o.length ? o[o.length-1] : undefined : o}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var index_kode, maskStrings, stringOrComment

import kxk from "../../kxk.js"
let kstr = kxk.kstr
let slash = kxk.slash

import index_utils from "./index_utils.js"

stringOrComment = /###[\s\S]*?###|#.*|"""[\s\S]*?"""|"(?:\\.|\#\{[^\}]*}|[^\n\\"])*"|'(?:\\['\\]|[^\n'])*'/g

maskStrings = function (text)
{
    return text.replace(stringOrComment,function (m)
    {
        if (m[0] === '#')
        {
            return m
        }
        return m.replace(/[^\n]/g,' ')
    })
}

index_kode = (function ()
{
    function index_kode ()
    {
        this["base"] = this["base"].bind(this)
    }

    index_kode.prototype["parse"] = function (text)
    {
        var addFuncInfo, ahead, async, base, bound, boundIndex, className, code, codeLines, comment, currentClass, firstClass, funcInfo, funcName, funcStack, hm, inBlock, indent, li, line, lines, m, methodName, mixinRegExp, mm, pm, postRegExp, rest, result, si, site, sites, target, trimmed, unbndIndex, wasBlock, word, words, _161_27_, _74_84_

        lines = kstr.lines(text)
        codeLines = kstr.lines(maskStrings(text))
        bound = {}
        result = {classes:[],funcs:[],mixins:[],posts:[],words:new Set(),lines:lines.length}
        funcStack = []
        inBlock = false
        currentClass = null
        addFuncInfo = function (funcName, funcInfo)
        {
            if (!funcName)
            {
                return
            }
            if (funcName.length > 1 && funcName.startsWith('@'))
            {
                funcName = funcName.slice(1)
                funcInfo.static = true
            }
            funcInfo.name = funcName
            return funcInfo
        }
        var list = _k_.list(lines)
        for (li = 0; li < list.length; li++)
        {
            line = list[li]
            code = codeLines[li]
            if (_k_.empty(_k_.trim(code)))
            {
                continue
            }
            indent = line.search(/\S/)
            while (funcStack.length && indent <= _k_.last(funcStack)[0])
            {
                _k_.last(funcStack)[1].last = li - 1
                funcInfo = funcStack.pop()[1]
                result.funcs.push(funcInfo)
            }
            trimmed = _k_.trim(code)
            wasBlock = inBlock
            if (trimmed === '###')
            {
                inBlock = !inBlock
            }
            if (code.includes('post.') && !(wasBlock || inBlock))
            {
                comment = code.indexOf('#')
                if (comment < 0)
                {
                    comment = code.length
                }
                sites = []
                postRegExp = /post\.(emit|on)[ (]+(['"])([^'"]*)\2/g
                while (pm = postRegExp.exec(line))
                {
                    sites.push(pm)
                }
                var list1 = _k_.list(sites)
                for (si = 0; si < list1.length; si++)
                {
                    pm = list1[si]
                    if (pm.index >= comment)
                    {
                        continue
                    }
                    if (!code.startsWith(`post.${pm[1]}`,pm.index))
                    {
                        continue
                    }
                    site = {line:li,kind:pm[1],name:pm[3]}
                    if (pm[1] === 'on')
                    {
                        rest = line.slice(pm.index + pm[0].length,(((_74_84_=(sites[si + 1] != null ? sites[si + 1].index : undefined)) != null ? _74_84_ : line.length)))
                        if (hm = rest.match(/^\s+(@?[A-Za-z_][\w.]*)\s*$/))
                        {
                            site.handler = hm[1]
                        }
                    }
                    result.posts.push(site)
                }
            }
            if (indent === 0 && !wasBlock && !inBlock && !trimmed.startsWith('#'))
            {
                currentClass = null
            }
            if (m = code.match(/^\s*for\s+(\w+)\s+in\s+\[([\w\s]+)\]\s*$/))
            {
                ahead = codeLines.slice(li + 1,li + 4).join('\n')
                mixinRegExp = new RegExp(`for\\s+\\w+\\s*,\\s*\\w+\\s+of\\s+${m[1]}\\b[\\s\\S]*?(@|[\\w\\.]+)\\[\\w+\\]\\s*=`)
                if (mm = ahead.match(mixinRegExp))
                {
                    target = mm[1]
                    if (target === '@')
                    {
                        target = currentClass
                    }
                    if (target)
                    {
                        result.mixins.push({line:li,target:target,mods:m[2].trim().split(/\s+/)})
                    }
                }
            }
            if ((currentClass != null))
            {
                if (code.includes('->') || code.includes('=>'))
                {
                    if (methodName = index_utils.methodNameInLine(code))
                    {
                        unbndIndex = code.indexOf('->')
                        boundIndex = code.indexOf('=>')
                        bound = boundIndex > 0 && (unbndIndex < 0 || boundIndex < unbndIndex)
                        async = code.indexOf('◯') >= 0
                        funcInfo = {line:li,name:methodName,method:methodName,class:currentClass,async:async,bound:bound,args:index_utils.argsInLine(code)}
                        funcStack.push([indent,funcInfo])
                    }
                }
            }
            else
            {
                if (indent < 2)
                {
                    currentClass = null
                }
                if (funcName = index_utils.funcNameInLine(code))
                {
                    funcInfo = addFuncInfo(funcName,{line:li,async:code.indexOf('◯') >= 0,args:index_utils.argsInLine(code)})
                    funcStack.push([indent,funcInfo])
                }
                else if (code.includes('post.on'))
                {
                    if (funcName = index_utils.postNameInLine(line))
                    {
                        funcInfo = addFuncInfo(funcName,{line:li,post:true})
                        funcStack.push([indent,funcInfo])
                    }
                }
                else
                {
                    m = line.match(index_utils.testRegExp)
                    if (((m != null ? m[0] : undefined) != null))
                    {
                        funcInfo = addFuncInfo(m[0],{line:li,test:true})
                        funcStack.push([indent,funcInfo])
                    }
                }
            }
            if (className = index_utils.classNameInLine(code))
            {
                firstClass = (firstClass != null ? firstClass : className)
                currentClass = className
                result.classes.push({name:className,line:li})
                if (base = this.base(code))
                {
                    result.classes.slice(-1)[0].base = base
                }
            }
            words = code.split(index_utils.splitRegExp)
            var list2 = _k_.list(words)
            for (var _c_ = 0; _c_ < list2.length; _c_++)
            {
                word = list2[_c_]
                result.words.add(word)
            }
        }
        while (funcStack.length)
        {
            _k_.last(funcStack)[1].last = li - 1
            funcInfo = funcStack.pop()[1]
            funcInfo.class = ((_161_27_=funcInfo.class) != null ? _161_27_ : firstClass)
            result.funcs.push(funcInfo)
        }
        result.words = Array.from(result.words)
        return result
    }

    index_kode.prototype["base"] = function (code)
    {
        var s, splt

        var list = [' extends ','□']
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            s = list[_a_]
            splt = code.split(s)
            if (splt.length === 2)
            {
                return _k_.trim(splt[1])
            }
        }
    }

    return index_kode
})()

export default index_kode;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXhfa29kZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvaW5kZXgvaW5kZXhfa29kZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ1UsVUFBQTtJQUFNO0lBQUs7O09BQ0wsa0JBQUE7O0FBRWhCLGtCQUFrQjs7QUFFbEIsd0JBQWU7O1dBQ1gsS0FBSyxRQUFRLDBCQUFrQjs7WUFDcEIsRUFBRSxPQUFNOzttQkFBYjs7ZUFDRixFQUFFLFFBQVEsU0FBVTs7OztBQUUzQixjQUFEOzthQUVJOzs7OzswQkFFQSxvQkFBTzs7OztRQUVILFFBQVEsS0FBSyxNQUFNO1FBQ25CLFlBQVksS0FBSyxNQUFNLFlBQVk7UUFFbkM7UUFDQSxVQUNJLFdBQ0EsU0FDQSxVQUNBLFNBQ0EsVUFBYSxNQUNiLE1BQVMsTUFBTTtRQUVuQjtRQUNBLFVBQVU7UUFDVixlQUFlO1FBRWYsd0JBQWMsVUFBUzs7aUJBRVY7Ozs7Z0JBRU4sU0FBUyxTQUFTLEtBQU0sU0FBUyxXQUFXOztnQkFDM0MsV0FBVyxTQUFTLE1BQU07Z0JBQzFCLFNBQVMsU0FBUzs7WUFFdEIsU0FBUyxPQUFPO21CQUNoQjs7NEJBRVc7YUFBTjs7WUFBTDtZQUVBLE9BQU8sVUFBVTttQ0FDTTs7Z0JBQXZCOztZQUVBLFNBQVMsS0FBSyxPQUFPO21CQUVmLFVBQVUsVUFBVyxtQkFBZSxXQUFXOzt5QkFDNUMsV0FBVyxHQUFHLE9BQU8sS0FBSztnQkFDL0IsV0FBVyxVQUFVLE1BQU07Z0JBQzNCLE9BQU8sTUFBTSxLQUFLOztZQUV0QixtQkFBZ0I7WUFDaEIsV0FBVztnQkFDUixZQUFXOztnQkFDVixXQUFjOztnQkFFZixLQUFLLFNBQVMsY0FBa0IsWUFBWTs7Z0JBQzNDLFVBQVUsS0FBSyxRQUFRO29CQUNFLFVBQVU7O29CQUFuQyxVQUFVLEtBQUs7O2dCQUNmO2dCQUNBLGFBQWE7dUJBQ1AsS0FBSyxXQUFXLEtBQUs7O29CQUN2QixNQUFNLEtBQUs7O3FDQUNGO3FCQUFOOztvQkFBSDt3QkFDWSxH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
//# sourceURL=../../../kode/ked/index/index_kode.kode
