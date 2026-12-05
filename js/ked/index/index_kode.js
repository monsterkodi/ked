var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, last: function (o) {return o != null ? o.length ? o[o.length-1] : undefined : o}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var index_kode, maskStrings, postArgs, postTail, stringOrComment

import kxk from "../../kxk.js"
let kstr = kxk.kstr
let slash = kxk.slash

import index_utils from "./index_utils.js"

stringOrComment = /###[\s\S]*?###|#.*|"""[\s\S]*?"""|"(?:\\.|\#\{[^\}]*}|[^\n\\"])*"|'(?:\\['\\]|[^\n'])*'/g

maskStrings = function (text, fill = ' ')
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

postArgs = function (line, solid, from)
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
        var addFuncInfo, after, ahead, async, base, bound, boundIndex, className, code, codeLines, comment, currentClass, firstClass, funcInfo, funcName, funcStack, hm, inBlock, indent, li, line, lines, m, methodName, mixinRegExp, mm, pm, postRegExp, rest, result, si, site, sites, solid, solidLines, target, trimmed, unbndIndex, wasBlock, word, words, _109_68_, _113_75_, _199_27_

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
            funcInfo.class = ((_199_27_=funcInfo.class) != null ? _199_27_ : firstClass)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXhfa29kZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvaW5kZXgvaW5kZXhfa29kZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ1UsVUFBQTtJQUFNO0lBQUs7O09BQ0wsa0JBQUE7O0FBRWhCLGtCQUFrQjs7QUFFbEIsd0JBQWUsTUFBSyxPQUFLOztXQUNyQixLQUFLLFFBQVEsMEJBQWtCOztZQUNwQixFQUFFLE9BQU07O21CQUFiOztlQUNGLEVBQUUsUUFBUSxTQUFVOzs7QUFFNUIsV0FBVzs7QUFFWCxxQkFBWSxNQUFLLE9BQU07Ozs7SUFFbkI7SUFDQSxRQUFRO0lBQ1IsUUFBUTtJQUNSLElBQVE7V0FFRixJQUFJLE1BQU07O1FBQ1osSUFBSSxNQUFNO1lBQ0QsVUFBUyxLQUFNLE1BQUs7O1lBQTdCOztZQUNTLFVBQVMsS0FBTSxNQUFLLE9BQVEsU0FBUyxLQUFLLE1BQU0sTUFBTSxFQUFFLElBQUU7O1lBQW5FOztZQUNHLE1BQU0sU0FBUzs7WUFDZCxTQUFTOztpQkFDTCxNQUFNLFNBQVM7O1lBQ25CLFNBQVM7Z0JBQ0EsUUFBUTs7Z0JBQWpCOzs7WUFDRCxNQUFLLE9BQVEsVUFBUzs7Z0JBQ2xCLFNBQVM7O2dCQUNSLEtBQUssS0FBSyxLQUFLLE1BQU0sTUFBTTtnQkFDM0IsUUFBUTs7O2lCQUNSLFFBQVE7O1lBQ1osUUFBUTs7UUFDWjs7UUFFNkIsU0FBUzs7UUFBMUMsS0FBSyxLQUFLLEtBQUssTUFBTSxNQUFNOzt3QkFFZDtTQUFMOztRQUFKO1lBQ0csUUFBUSxLQUFLOzttQkFDVixLQUFLLE1BQU0sRUFBRSxHQUFHLFFBQVEsS0FBSyxNQUFNLEdBQUcsS0FBSzs7O1dBQ3JEOzs7QUFFSCxjQUFEOzthQUVJOzs7OzswQkFFQSxvQkFBTzs7OztRQUVILFFBQVEsS0FBSyxNQUFNO1FBQ25CLFlBQVksS0FBSyxNQUFNLFlBQVk7UUFDbkMsYUFBYSxLQUFLLE1BQU0sWUFBWSxLQUFLO1FBRXpDO1FBQ0EsVUFDSSxXQUNBLFNBQ0Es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
//# sourceURL=../../../kode/ked/index/index_kode.kode
