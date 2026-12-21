var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, last: function (o) {return o != null ? o.length ? o[o.length-1] : undefined : o}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var index_kode, postTail, stringOrComment

import kxk from "../../kxk.js"
let kstr = kxk.kstr
let slash = kxk.slash

import index_utils from "./index_utils.js"

stringOrComment = /###[\s\S]*?###|#.*|"""[\s\S]*?"""|"(?:\\.|\#\{[^\}]*}|[^\n\\"])*"|'(?:\\['\\]|[^\n'])*'/g

function maskStrings (text, fill = ' ')
{
    return text.replace(stringOrComment,function (m)
    {
        if (m[0] === '#')
        {
            return m
        }
        return m.replace(/[^\n]/g,fill)
    })
}
postTail = /^\s(if|unless|and|or)\s/

function postArgs (line, solid, from)
{
    var arg, args, c, depth, i, k, start

    args = []
    depth = 0
    start = -1
    i = from
    while (i < solid.length)
    {
        c = solid[i]
        if (depth === 0 && c === ';')
        {
            break
        }
        if (depth === 0 && c === ' ' && postTail.test(solid.slice(i,i + 8)))
        {
            break
        }
        if ('([{'.includes(c))
        {
            depth += 1
        }
        else if (')]}'.includes(c))
        {
            depth -= 1
            if (depth < 0)
            {
                break
            }
        }
        if (c === ' ' && depth === 0)
        {
            if (start >= 0)
            {
                args.push(line.slice(start,i))
                start = -1
            }
        }
        else if (start < 0)
        {
            start = i
        }
        i++
    }
    if (start >= 0)
    {
        args.push(line.slice(start,i))
    }
    var list = _k_.list(args)
    for (k = 0; k < list.length; k++)
    {
        arg = list[k]
        if (/^\w+:/.test(arg))
        {
            return args.slice(0,k).concat([args.slice(k).join(' ')])
        }
    }
    return args
}

index_kode = (function ()
{
    function index_kode ()
    {
        this["base"] = this["base"].bind(this)
    }

    index_kode.prototype["parse"] = function (text)
    {
        var addFuncInfo, after, ahead, async, base, bound, boundIndex, className, code, codeLines, comment, currentClass, firstClass, funcInfo, funcName, funcStack, hm, inBlock, indent, li, line, lines, m, methodName, mixinRegExp, mm, pm, postRegExp, rest, result, si, site, sites, solid, solidLines, target, trimmed, unbndIndex, wasBlock, word, words, _109_68_, _113_75_, _200_27_

        lines = kstr.lines(text)
        codeLines = kstr.lines(maskStrings(text))
        solidLines = kstr.lines(maskStrings(text,'x'))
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
                    after = pm.index + pm[0].length
                    if (pm[1] === 'on')
                    {
                        rest = line.slice(after,(((_109_68_=(sites[si + 1] != null ? sites[si + 1].index : undefined)) != null ? _109_68_ : line.length)))
                        if (hm = rest.match(/^\s+(@?[A-Za-z_][\w.]*)\s*$/))
                        {
                            site.handler = hm[1]
                        }
                    }
                    else
                    {
                        solid = solidLines[li].slice(0,(((_113_75_=(sites[si + 1] != null ? sites[si + 1].index : undefined)) != null ? _113_75_ : line.length)))
                        site.args = postArgs(line,solid,after)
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
                        if (m[1].startsWith('▸▸'))
                        {
                            funcInfo.slow = true
                        }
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
            funcInfo.class = ((_200_27_=funcInfo.class) != null ? _200_27_ : firstClass)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXhfa29kZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvaW5kZXgvaW5kZXhfa29kZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ1UsVUFBQTtJQUFNO0lBQUs7O09BQ0wsa0JBQUE7O0FBRWhCLGtCQUFrQjs7U0FFbEIsYUFBZSxNQUFLLE9BQUs7O1dBQ3JCLEtBQUssUUFBUSwwQkFBa0I7O1lBQ3BCLEVBQUUsT0FBTTs7bUJBQWI7O2VBQ0YsRUFBRSxRQUFRLFNBQVU7OztBQUU1QixXQUFXOztTQUVYLFVBQVksTUFBSyxPQUFNOzs7O0lBRW5CO0lBQ0EsUUFBUTtJQUNSLFFBQVE7SUFDUixJQUFRO1dBRUYsSUFBSSxNQUFNOztRQUNaLElBQUksTUFBTTtZQUNELFVBQVMsS0FBTSxNQUFLOztZQUE3Qjs7WUFDUyxVQUFTLEtBQU0sTUFBSyxPQUFRLFNBQVMsS0FBSyxNQUFNLE1BQU0sRUFBRSxJQUFFOztZQUFuRTs7WUFDRyxNQUFNLFNBQVM7O1lBQ2QsU0FBUzs7aUJBQ0wsTUFBTSxTQUFTOztZQUNuQixTQUFTO2dCQUNBLFFBQVE7O2dCQUFqQjs7O1lBQ0QsTUFBSyxPQUFRLFVBQVM7O2dCQUNsQixTQUFTOztnQkFDUixLQUFLLEtBQUssS0FBSyxNQUFNLE1BQU07Z0JBQzNCLFFBQVE7OztpQkFDUixRQUFROztZQUNaLFFBQVE7O1FBQ1o7O1FBRTZCLFNBQVM7O1FBQTFDLEtBQUssS0FBSyxLQUFLLE1BQU0sTUFBTTs7d0JBRWQ7U0FBTDs7UUFBSjtZQUNHLFFBQVEsS0FBSzs7bUJBQ1YsS0FBSyxNQUFNLEVBQUUsR0FBRyxRQUFRLEtBQUssTUFBTSxHQUFHLEtBQUs7OztXQUNyRDs7O0FBRUgsY0FBRDs7YUFFSTs7Ozs7MEJBRUEsb0JBQU87Ozs7UUFFSCxRQUFRLEtBQUssTUFBTTtRQUNuQixZQUFZLEtBQUssTUFBTSxZQUFZO1FBQ25DLGFBQWEsS0FBSyxNQUFNLFlBQVksS0FBSztRQUV6QztRQUNBLFVBQ0ksV0FDQSxTQUNBLFVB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
