var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, min: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y < x ? y : x) + 0}; var m = Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.min.apply(_k_.min,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n < m ? n : m}}}; return m }, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}}

var jsOnly, Lexer, Patterns

import noon from "../kxk/noon.js"
import kstr from "../kxk/kstr.js"
import slash from "../kxk/slash.js"

import util from "../kxk/util.js"
let pullIf = util.pullIf

Patterns = {ws:"[ \\t]+",nl:"[ \\t]*\\r?\\n",comment:"\\#\\#\\#(?:.|\\n)*?\\#\\#\\#|\\#.*",num:"0x[a-fA-F\\d]+|0o[0-7]+|0b[0-1]+|[0-9]+n|[0-9]+\\.[0-9]+|[0-9]+e[-\\+]?[0-9]+|[1-9][0-9]*|0|\\-?Infinity",triple:"\"\"\"(?:.|\\n)*?\"\"\"",double:"\"(?:\\\\.|\\#\\{[^\\}]*}|[^\\n\\\\\"])*\"",single:"'(?:\\\\['\\\\]|[^\\n'])*'",regex:"(?<!\\d\\s*)\\/(?:\\\\.|\\[(?:\\\\.|[^\\]\\n\\\\])*\\]|\\((?:\\\\.|\\[(?:\\\\.|[^\\]\\n\\\\])*\\]|[^\\n\\s])*\\)|[^\\n\\s\\)\\[\\\\])*\\/[gimsuy]*(?!\\s*\\d)",regexsp:"\\/(?:\\\\.|\\[(?:\\\\.|[^\\]\\n\\\\])*\\]|[^\\n\\\\\\/\\[])+\\/[gimsuy]*",dots:"(?<!\\.)\\.\\.\\.?(?!\\.)",spread:"…",paren:"[\\(\\)\\[\\]\\{\\}]",func:"(◯->|◯=>|->|=>)",then:"➜",this:"@",slow:"(?<!●)▸▸[\\s\\n]+",test:"(?<!●)▸[\\s\\n]+",profile:"●▸",profilend:"●▪",prof:"●",atest:"◯▸",await:"◯",assert:"▴",down:"▾",left:"◂",right:"▸",use:"▪",extends:"□",function:"■",diamond:"◆",return:"⮐",op:"(\\band\\b|\\bor\\b|\\bnot\\b|\\*\\*|\\+\\+|--|==|!=|>=|<=|\\+=|-=|\\*=|\\/=|\\|=|\\^=|\\?=|\\&=|%=|<<|>>>|>>|=|\\*|\\/|\\+|-|%|\\^|~|\\&|\\||<|>|\\beql\\b|\\bnew\\b|\\bis\\b|\\binstanceof\\b|\\bdelete\\b|\\bnoon\\b|\\bcopy\\b|\\bclone\\b)",punct:"[,:;!&~\\|\\.\\?\\\\]",bool:"(\\byes\\b|\\bno\\b|\\btrue\\b|\\bfalse\\b)",keyword:["if","then","else","for","each","break","await","yield","return","continue","switch","while","when","is","in","of","class","super","extends","try","catch","throw","finally","function","require","import","export","from","typeof","empty","valid","dbg","log","warn","error","clamp","int","float","floor","ceil","round","first","last","lpad","rpad","trim","ltrim","rtrim","use","min","max","abs"],"var":"[▸a-zA-Z_$][a-zA-Z0-9_$]*"}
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

    Lexer.prototype["operandExpected"] = function (tokens, text)
    {
        var i, t

        i = tokens.length - 1
        while (i >= 0 && tokens[i].type === 'ws')
        {
            i--
        }
        if (i < 0)
        {
            return true
        }
        t = tokens[i]
        if (t.type === 'nl')
        {
            return true
        }
        else if (t.type === 'await')
        {
            return true
        }
        else if (t.type === 'regex')
        {
            return i < tokens.length - 1 && !/\s/.test(text[1])
        }
        else if (t.type === 'op')
        {
            return !(_k_.in(t.text,['++','--']))
        }
        else if (t.type === 'paren')
        {
            return _k_.in(t.text,['(','[','{'])
        }
        else if (t.type === 'keyword')
        {
            return _k_.in(t.text,['if','then','else','while','when','return','for','in','of','switch','throw','typeof','yield'])
        }
        else if (t.type === 'punct')
        {
            if (_k_.in(t.text,[',',':',';']))
            {
                return true
            }
            if (t.text === '?')
            {
                return _k_.in((tokens[i - 1] != null ? tokens[i - 1].type : undefined),['ws','nl'])
            }
        }
        return false
    }

    Lexer.prototype["ambiguousRegex"] = function (tokens, text, matched)
    {
        var next

        if ((tokens.slice(-1)[0] != null ? tokens.slice(-1)[0].type : undefined) !== 'ws')
        {
            return false
        }
        if ((tokens.slice(-2,-1)[0] != null ? tokens.slice(-2,-1)[0].type : undefined) !== 'var')
        {
            return false
        }
        if (/\s/.test(text[1]))
        {
            return false
        }
        if (!/\s/.test(matched))
        {
            return false
        }
        next = text[matched.length]
        return !(next && /[\w$]/.test(next))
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
        var after, before, col, end, glued, key, line, lines, linetokens, m, match, ni, prev, reg, si, token, tokens, txt, value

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
                    if (key === 'regexsp')
                    {
                        if (!this.operandExpected(tokens,text))
                        {
                            if (this.ambiguousRegex(tokens,text,match[0]))
                            {
                                this.onError('regex with spaces needs parentheses',{tok:{type:'regex',text:match[0],line:line,col:col}})
                            }
                            continue
                        }
                        key = 'regex'
                    }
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
                    if (key === 'punct' && value === '!')
                    {
                        this.onError('! is not a kode operator - not is',{tok:{type:key,text:value,line:line,col:col}})
                    }
                    if (key === 'punct' && value === '.' && (m = text.match(/^\.\d+/)))
                    {
                        prev = tokens.slice(-1)[0]
                        glued = prev && prev.line === line && prev.col + prev.text.length === col
                        if (!glued || _k_.in(prev.type,['op','ws']) || _k_.in(prev.text,['(','[','{',',',':']))
                        {
                            this.onError(`did you mean 0${m[0]}?`,{tok:{type:key,text:value,line:line,col:col}})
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
                this.onError(`stray character ${text[0]} at column ${col}`,{tok:{type:'stray',text:text[0],line:line,col:col}})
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
        var idx, newTokens, prev, tok

        newTokens = []
        idx = 0
        while (idx < tokens.length)
        {
            tok = tokens[idx]
            if (tok.type === 'comment')
            {
                prev = newTokens.findLast(function (t)
                {
                    return !(_k_.in(t.type,['nl','ws']))
                })
                if ((prev != null ? prev.text : undefined) === 'else')
                {
                    prev.commented = true
                }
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGV4ZXIuanMiLCJzb3VyY2VzIjpbIi4uLy4uL2tvZGUva29kZS9sZXhlci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ2EsV0FBTjtPQUFXLFdBQVg7T0FBZ0IsWUFBaEI7O09BQ0ssV0FBQTtJQUFNOztBQUVsQixZQUNJLEdBQUksVUFDSixHQUFJLGlCQUNKLFFBQVMsc0NBQ1QsSUFBSywyR0FDTCxPQUFRLDBCQUNSLE9BQVEsNkNBQ1IsT0FBUSw2QkFDUixNQUFPLGdLQUNQLFFBQVMsNEVBQ1QsS0FBTSw0QkFDTixPQUFRLElBQ1IsTUFBTyx1QkFDUCxLQUFNLGtCQUNOLEtBQU0sSUFDTixLQUFNLElBQ04sS0FBTSxvQkFDTixLQUFNLG1CQUNOLFFBQVMsS0FDVCxVQUFXLEtBQ1gsS0FBTSxJQUNOLE1BQU8sS0FDUCxNQUFPLElBQ1AsT0FBUSxJQUNSLEtBQU0sSUFDTixLQUFNLElBQ04sTUFBTyxJQUNQLElBQUssSUFDTCxRQUFTLElBQ1QsU0FBVSxJQUNWLFFBQVMsSUFDVCxPQUFRLElBQ1IsR0FBSSxrUEFDSixNQUFPLHdCQUNQLEtBQU0sOENBQ04sU0FDSSxLQUNBLE9BQ0EsT0FDQSxNQUNBLE9BQ0EsUUFDQSxRQUNBLFFBQ0EsU0FDQSxXQUNBLFNBQ0EsUUFDQSxPQUNBLEtBQ0EsS0FDQSxLQUNBLFFBQ0EsUUFDQSxVQUNBLE1BQ0EsUUFDQSxRQUNBLFVBQ0EsV0FDQSxVQUNBLFNBQ0EsU0FDQSxPQUNBLFNBQ0EsUUFDQSxRQUNBLE1BQ0EsTUFDQSxPQUNBLFFBQ0EsUUFDQSxNQUNBLFFBQ0EsUUFDQSxPQUNBLFFBQ0EsUUFDQSxPQUNBLE9BQ0EsT0FDQSxPQUNBLFFBQ0EsUUFDQSxNQUNBLE1BQ0EsTUFDQSxPQUVKLE1BQU87QUFFWCxVQUNJLE1BQVEsS0FDUixNQUFRLEtBQ1IsS0FBUSxNQUNSLEtBQVEsS0FDUixNQUFRLEdBQ1IsTUFBUSxHQUNSLE9BQVEsR0FDUixNQUFRLEdBQ1IsTUFBUSxHQUNSLE1BQVEsR0FDUixLQUFROztBQUVYLFNBQUQ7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
