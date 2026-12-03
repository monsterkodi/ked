var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, last: function (o) {return o != null ? o.length ? o[o.length-1] : undefined : o}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}}

var jsOnly, Lexer, Patterns

import noon from "../kxk/noon.js"
import kstr from "../kxk/kstr.js"
import slash from "../kxk/slash.js"

import util from "../kxk/util.js"
let pullIf = util.pullIf

Patterns = {ws:"[ \\t]+",nl:"[ \\t]*\\r?\\n",comment:"\\#\\#\\#(?:.|\\n)*?\\#\\#\\#|\\#.*",num:"0x[a-fA-F\\d]+|0o[0-7]+|0b[0-1]+|[0-9]+n|[0-9]+\\.[0-9]+|[0-9]+e[-\\+]?[0-9]+|[1-9][0-9]*|0|\\-?Infinity",triple:"\"\"\"(?:.|\\n)*?\"\"\"",double:"\"(?:\\\\.|\\#\\{[^\\}]*}|[^\\n\\\\\"])*\"",single:"'(?:\\\\['\\\\]|[^\\n'])*'",regex:"(?<!\\d\\s*)\\/(?:\\\\[\\/]|\\([^\\n\\s]*\\)|[^\\n\\s\\)])*\\/[gimsuy]*(?!\\s*\\d)",dots:"(?<!\\.)\\.\\.\\.?(?!\\.)",spread:"…",paren:"[\\(\\)\\[\\]\\{\\}]",func:"(◯->|◯=>|->|=>)",then:"➜",this:"@",slow:"(?<!●)▸▸[\\s\\n]+",test:"(?<!●)▸[\\s\\n]+",profile:"●▸",profilend:"●▪",prof:"●",atest:"◯▸",await:"◯",assert:"▴",down:"▾",left:"◂",right:"▸",use:"▪",extends:"□",function:"■",diamond:"◆",return:"⮐",op:"(\\band\\b|\\bor\\b|\\bnot\\b|\\*\\*|\\+\\+|--|==|!=|>=|<=|\\+=|-=|\\*=|\\/=|\\|=|\\^=|\\?=|\\&=|%=|<<|>>>|>>|=|\\*|\\/|\\+|-|%|\\^|~|\\&|\\||<|>|\\beql\\b|\\bnew\\b|\\bis\\b|\\binstanceof\\b|\\bdelete\\b|\\bnoon\\b|\\bcopy\\b|\\bclone\\b)",punct:"[,:;!&~\\|\\.\\?\\\\]",bool:"(\\byes\\b|\\bno\\b|\\btrue\\b|\\bfalse\\b)",keyword:["if","then","else","for","each","break","await","return","continue","switch","while","when","is","in","of","class","super","extends","try","catch","throw","finally","function","require","import","export","from","typeof","empty","valid","dbg","log","warn","error","clamp","int","float","floor","ceil","round","first","last","lpad","rpad","trim","ltrim","rtrim","use","min","max","abs"],"var":"[▸a-zA-Z_$][a-zA-Z0-9_$]*"}
jsOnly = {'===':'==','!==':'!=','&&':'and','||':'or','<<=':'','>>=':'','>>>=':'','&&=':'','||=':'','**=':'','&^':''}

Lexer = (function ()
{
    function Lexer (kode)
    {
        this.kode = kode
    
        var key, pat, reg

        this.debug = this.kode.args.debug
        this.verbose = this.kode.args.verbose
        this.raw = this.kode.args.raw
        this.regs = []
        for (key in Patterns)
        {
            pat = Patterns[key]
            if (typeof(pat) === 'string')
            {
                this.regs.push([key,new RegExp(pat,'y')])
            }
            else if (pat instanceof Array)
            {
                pat = pat.map(function (p)
                {
                    return kstr.escapeRegexp(`${p}`)
                })
                reg = '\\b(' + pat.join('|') + ')\\b'
                this.regs.push([key,new RegExp(reg,'y')])
            }
        }
    }

    Lexer.prototype["onError"] = function (msg, info)
    {
        return this.kode.onError(msg,info)
    }

    Lexer.prototype["jsOnlyError"] = function (matched, text)
    {
        var alt, op

        for (op in jsOnly)
        {
            alt = jsOnly[op]
            if (text.startsWith(op) && matched !== op)
            {
                if (op === '&^')
                {
                    return '&^ is not a javascript operator'
                }
                if (alt)
                {
                    return `${op} is not a kode operator - ${alt} is`
                }
                return `${op} is not a kode operator`
            }
        }
        return ''
    }

    Lexer.prototype["tokenize"] = function (text)
    {
        var after, before, col, end, key, line, lines, linetokens, m, match, ni, reg, si, token, tokens, txt, value

        linetokens = []
        tokens = []
        line = 1
        col = 0
        while (text.length)
        {
            before = text.length
            var list = _k_.list(this.regs)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                key = list[_a_][0]
                reg = list[_a_][1]
                reg.lastIndex = 0
                match = text.match(reg)
                if ((match != null ? match.index : undefined) === 0)
                {
                    value = key === 'nl' ? '' : match[0]
                    if (key === 'then')
                    {
                        value = 'then'
                        key = 'keyword'
                    }
                    if (key === 'return')
                    {
                        value = 'return'
                        key = 'keyword'
                    }
                    if (key === 'function')
                    {
                        value = 'function'
                        key = 'keyword'
                    }
                    if (key === 'extends')
                    {
                        value = 'extends'
                        key = 'keyword'
                    }
                    if (key === 'op')
                    {
                        if (m = this.jsOnlyError(match[0],text))
                        {
                            this.onError(m,{tok:{type:key,text:value,line:line,col:col}})
                        }
                    }
                    if (key === 'regex' && value.startsWith('//'))
                    {
                        this.onError(`did you mean #${text.slice(2).split('\n')[0]}?`,{tok:{type:key,text:value,line:line,col:col}})
                    }
                    if (value === 'then' && (tokens.slice(-2,-1)[0] != null ? tokens.slice(-2,-1)[0].text : undefined) === 'else')
                    {
                    }
                    else
                    {
                        token = {type:key,text:value,line:line,col:col}
                        tokens.push(token)
                        linetokens.push(token)
                    }
                    if (key === 'nl')
                    {
                        col = 0
                        linetokens = []
                        line++
                    }
                    else if (_k_.in(key,['comment','triple']))
                    {
                        lines = value.split('\n')
                        line += lines.length - 1
                        if (lines.length > 1)
                        {
                            col = lines.slice(-1)[0].length
                        }
                        else
                        {
                            col += value.length
                        }
                    }
                    else if (key === 'slow')
                    {
                        if (!(tokens.slice(-2,-1)[0] != null) || tokens.slice(-2,-1)[0].type === 'nl' || tokens.slice(-2,-1)[0].type === 'ws' && (tokens.slice(-3,-2)[0] != null ? tokens.slice(-3,-2)[0].type : undefined) === 'nl')
                        {
                            end = text.indexOf('\n')
                            if (end < 0)
                            {
                                end = text.length
                            }
                            txt = _k_.trim(text.slice(2, typeof end === 'number' ? end : -1))
                            tokens.slice(-1)[0].type = 'section'
                            tokens.slice(-1)[0].text = txt
                            tokens.slice(-1)[0].slow = true
                            end >= text.length ? text = '' : text = text.slice(end)
                            break
                        }
                        else
                        {
                            this.onError('▸▸ has to start a line',{tok:tokens.slice(-1)[0]})
                        }
                    }
                    else if (key === 'test')
                    {
                        if (!(tokens.slice(-2,-1)[0] != null) || tokens.slice(-2,-1)[0].type === 'nl' || tokens.slice(-2,-1)[0].type === 'ws' && (tokens.slice(-3,-2)[0] != null ? tokens.slice(-3,-2)[0].type : undefined) === 'nl')
                        {
                            end = text.indexOf('\n')
                            if (end < 0)
                            {
                                end = text.length
                            }
                            txt = _k_.trim(text.slice(1, typeof end === 'number' ? end : -1))
                            tokens.slice(-1)[0].type = 'section'
                            tokens.slice(-1)[0].text = txt
                            end >= text.length ? text = '' : text = text.slice(end)
                            break
                        }
                        else
                        {
                            tokens.slice(-1)[0].type = 'op'
                            tokens.slice(-1)[0].text = _k_.trim(tokens.slice(-1)[0].text,' \n')
                            lines = match[0].split('\n')
                            line += lines.length - 1
                            if (lines.length > 1)
                            {
                                col = lines.slice(-1)[0].length
                            }
                            else
                            {
                                col += match[0].length
                            }
                        }
                    }
                    else if (key === 'atest')
                    {
                        if (!(tokens.slice(-2,-1)[0] != null) || tokens.slice(-2,-1)[0].type === 'nl' || tokens.slice(-2,-1)[0].type === 'ws' && (tokens.slice(-3,-2)[0] != null ? tokens.slice(-3,-2)[0].type : undefined) === 'nl')
                        {
                            end = text.indexOf('\n')
                            if (end < 0)
                            {
                                end = text.length
                            }
                            txt = _k_.trim(text.slice(2, typeof end === 'number' ? end : -1))
                            tokens.slice(-1)[0].type = 'section'
                            tokens.slice(-1)[0].text = txt
                            end >= text.length ? text = '' : text = text.slice(end)
                            break
                        }
                        else
                        {
                            tokens.slice(-1)[0].type = 'op'
                            tokens.slice(-1)[0].text = '▸'
                            tokens.slice(-1)[0].async = true
                            col += match[0].length
                        }
                    }
                    else if (key.startsWith('prof') && _k_.empty(pullIf(linetokens,function (t)
                        {
                            return t.text !== 'use'
                        })))
                    {
                        ni = text.indexOf('\n')
                        si = text.indexOf(';')
                        if (ni >= 0 && si >= 0)
                        {
                            end = _k_.min(ni,si)
                        }
                        else if (ni >= 0)
                        {
                            end = ni
                        }
                        else if (si >= 0)
                        {
                            end = si
                        }
                        else
                        {
                            end = text.length
                        }
                        txt = _k_.trim(text.slice(tokens.slice(-1)[0].text.length, typeof end === 'number' ? end : -1))
                        tokens.slice(-1)[0].id = txt
                        end >= text.length ? text = '' : text = text.slice(end)
                        break
                    }
                    else
                    {
                        col += match[0].length
                    }
                    text = text.slice(match[0].length)
                    break
                }
            }
            after = text.length
            if (before === after)
            {
                this.onError(`stray character ${text[0]} at column ${col}`,{tok:_k_.last(tokens)})
                return
            }
        }
        return tokens
    }

    Lexer.prototype["tripdent"] = function (tokens)
    {
        var i, minind, org, splt, tok

        var list = _k_.list(tokens)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            tok = list[_a_]
            if (tok.type !== 'triple')
            {
                continue
            }
            splt = tok.text.slice(3, -3).split('\n')
            if (splt.length < 2)
            {
                continue
            }
            org = [[tok.line,tok.col + 3]]
            for (i = 1; i < splt.length; i++)
            {
                org.push([tok.line + i,0])
            }
            if (splt.length === 2)
            {
                if (_k_.empty(_k_.trim(splt[1])))
                {
                    org.pop()
                    tok.text = '"""' + splt[0] + '"""'
                }
                else
                {
                    org[1][1] += kstr.lcnt(splt[1],' ')
                    tok.text = '"""' + splt[0] + '\n' + kstr.lstrip(splt[1]) + '"""'
                }
            }
            else
            {
                if (_k_.trim(splt[0]) === '' && splt.length > 2)
                {
                    splt.shift()
                    org.shift()
                }
                if (_k_.trim(splt.slice(-1)[0]) === '')
                {
                    splt.pop()
                    org.pop()
                }
                if (splt.length === 1)
                {
                    org[0][1] += kstr.lcnt(splt[0],' ')
                    tok.text = '"""' + kstr.lstrip(splt[0]) + '"""'
                }
                else
                {
                    minind = Math.min(...splt.map(function (s)
                    {
                        if (_k_.empty((_k_.trim(s))))
                        {
                            return Infinity
                        }
                        else
                        {
                            return kstr.lcnt(s,' ')
                        }
                    }))
                    if ((Infinity > minind && minind > 0))
                    {
                        splt = splt.map(function (s)
                        {
                            return s.slice(minind)
                        })
                        org = org.map(function ([l,c])
                        {
                            return [l,c + minind]
                        })
                    }
                    tok.text = '"""' + splt.join('\n') + '"""'
                }
            }
            tok.org = org
        }
        return tokens
    }

    Lexer.prototype["unslash"] = function (tokens)
    {
        var idx, newTokens, tok

        newTokens = []
        idx = 0
        while (idx < tokens.length)
        {
            tok = tokens[idx]
            if (tok.text === '\\')
            {
                idx += 1
                while (tokens[idx] && _k_.in(tokens[idx].type,['nl','ws']))
                {
                    idx += 1
                }
            }
            else
            {
                newTokens.push(tok)
                idx += 1
            }
        }
        return newTokens
    }

    Lexer.prototype["mergeop"] = function (tokens)
    {
        var idx, newTokens, tok

        newTokens = []
        idx = 0
        while (idx < tokens.length)
        {
            tok = tokens[idx]
            if (tok.type === 'op' && !(_k_.in(tok.text,['--','++','=','clone','copy','delete','new','is','instanceof','noon','last','first'])))
            {
                newTokens.push(tok)
                idx += 1
                while (_k_.in((tokens[idx] != null ? tokens[idx].type : undefined),['nl','ws']))
                {
                    idx += 1
                }
            }
            else
            {
                newTokens.push(tok)
                idx += 1
            }
        }
        return newTokens
    }

    Lexer.prototype["uncomment"] = function (tokens)
    {
        var idx, newTokens, tok

        newTokens = []
        idx = 0
        while (idx < tokens.length)
        {
            tok = tokens[idx]
            if (tok.type === 'comment')
            {
                idx += 1
                continue
            }
            newTokens.push(tok)
            idx += 1
        }
        return newTokens
    }

    Lexer.prototype["blockify"] = function (tokens)
    {
        var block, blocks, idx, nxt, outdentTo, tok

        tokens = this.tripdent(tokens)
        tokens = this.unslash(tokens)
        tokens = this.uncomment(tokens)
        tokens = this.mergeop(tokens)
        blocks = []
        block = {type:'block',tokens:[],indent:'',line:1,col:0}
        blocks.push(block)
        outdentTo = function (depth, line)
        {
            while (depth < block.indent.length)
            {
                blocks.pop()
                block = blocks.slice(-1)[0]
            }
        }
        for (idx = 0; idx < tokens.length; idx++)
        {
            tok = tokens[idx]
            if (tok.type === 'nl')
            {
                nxt = tokens[idx + 1]
                if (_k_.in((nxt != null ? nxt.type : undefined),['nl']))
                {
                    continue
                }
                if ((nxt != null ? nxt.type : undefined) === 'ws')
                {
                    if ((tokens[idx + 2] != null ? tokens[idx + 2].type : undefined) === 'nl' || idx + 1 >= tokens.length - 1)
                    {
                        continue
                    }
                    if (nxt.text.length > block.indent.length)
                    {
                        block = {type:'block',tokens:[],line:nxt.line,indent:nxt.text,col:nxt.text.length}
                        blocks.slice(-1)[0].tokens.push(block)
                        blocks.push(block)
                        continue
                    }
                    else if (nxt.text.length < block.indent.length)
                    {
                        outdentTo(nxt.text.length,nxt.line)
                    }
                }
                else if (nxt)
                {
                    if (block.indent.length)
                    {
                        outdentTo(0,nxt.line)
                    }
                }
            }
            else if (tok.type === 'ws')
            {
                continue
            }
            block.tokens.push(tok)
        }
        return blocks[0]
    }

    return Lexer
})()

Lexer.Patterns = Patterns
export default Lexer;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGV4ZXIuanMiLCJzb3VyY2VzIjpbIi4uLy4uL2tvZGUva29kZS9sZXhlci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsV0FBTjtPQUFXLFdBQVg7T0FBZ0IsWUFBaEI7O09BQ0ssV0FBQTtJQUFNOztBQUVsQixZQUNJLEdBQUksVUFDSixHQUFJLGlCQUNKLFFBQVMsc0NBQ1QsSUFBSywyR0FDTCxPQUFRLDBCQUNSLE9BQVEsNkNBQ1IsT0FBUSw2QkFDUixNQUFPLHFGQUNQLEtBQU0sNEJBQ04sT0FBUSxJQUNSLE1BQU8sdUJBQ1AsS0FBTSxrQkFDTixLQUFNLElBQ04sS0FBTSxJQUNOLEtBQU0sb0JBQ04sS0FBTSxtQkFDTixRQUFTLEtBQ1QsVUFBVyxLQUNYLEtBQU0sSUFDTixNQUFPLEtBQ1AsTUFBTyxJQUNQLE9BQVEsSUFDUixLQUFNLElBQ04sS0FBTSxJQUNOLE1BQU8sSUFDUCxJQUFLLElBQ0wsUUFBUyxJQUNULFNBQVUsSUFDVixRQUFTLElBQ1QsT0FBUSxJQUNSLEdBQUksa1BBQ0osTUFBTyx3QkFDUCxLQUFNLDhDQUNOLFNBQ0ksS0FDQSxPQUNBLE9BQ0EsTUFDQSxPQUNBLFFBQ0EsUUFDQSxTQUNBLFdBQ0EsU0FDQSxRQUNBLE9BQ0EsS0FDQSxLQUNBLEtBQ0EsUUFDQSxRQUNBLFVBQ0EsTUFDQSxRQUNBLFFBQ0EsVUFDQSxXQUNBLFVBQ0EsU0FDQSxTQUNBLE9BQ0EsU0FDQSxRQUNBLFFBQ0EsTUFDQSxNQUNBLE9BQ0EsUUFDQSxRQUNBLE1BQ0EsUUFDQSxRQUNBLE9BQ0EsUUFDQSxRQUNBLE9BQ0EsT0FDQSxPQUNBLE9BQ0EsUUFDQSxRQUNBLE1BQ0EsTUFDQSxNQUNBLE9BRUosTUFBTztBQUVYLFVBQ0ksTUFBUSxLQUNSLE1BQVEsS0FDUixLQUFRLE1BQ1IsS0FBUSxLQUNSLE1BQVEsR0FDUixNQUFRLEdBQ1IsT0FBUSxHQUNSLE1BQVEsR0FDUixNQUFRLEdBQ1IsTUFBUSxHQUNSLEtBQVE7O0FBRVgsU0FBRDs7YUFFSSxPQUFJOztRQUFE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
//# sourceURL=../../kode/kode/lexer.kode
