var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}};_k_.Y5=_k_.k.B256(_k_.k.Y(5));_k_.w1=_k_.k.F256(_k_.k.w(1))

var closers, nameable, needsPair, Parse, plusString, reserved, wantsLeft, wantsOperand, wantsRight, wantsSlice

import utils from "./utils.js"
let firstLineCol = utils.firstLineCol
let lastLineCol = utils.lastLineCol

import print from "./print.js"
import parseutils from "./parseutils.js"

wantsOperand = ['else','catch','finally','throw','super','extends','when','in','await','typeof']
reserved = ['await','break','case','catch','class','const','continue','debugger','default','delete','do','else','enum','export','extends','finally','for','function','if','implements','import','in','instanceof','interface','let','new','package','private','protected','public','return','static','super','switch','throw','try','typeof','var','void','while','with','yield']
nameable = ['await','enum','implements','interface','let','package','private','protected','public','static','yield']
wantsRight = ['+','-','~','not','new','delete']
wantsLeft = ['*','/','%','^','&','|','<','>','=','==']
wantsSlice = ['..']

plusString = function (op, next)
{
    return op.text === '+' && _k_.in((next != null ? next.type : undefined),['single','double','triple'])
}
needsPair = {'(':'parens is missing closing )','[':'array is missing closing ]','{':'curly is missing closing }',',':"missing expression after ','",'.':'property access is missing property name',':':': is missing a key and a value','▴':'assert is missing what to assert','◯':'await is missing an operand','◆':'◆ is missing what it calls'}
closers = {'(':')','[':']','{':'}'}

Parse = (function ()
{
    _k_.extend(Parse, parseutils)
    function Parse (kode)
    {
        this.kode = kode
    
        this.debug = this.kode.args.debug
        this.verbose = this.kode.args.verbose
        return Parse.__super__.constructor.apply(this, arguments)
    }

    Parse.prototype["onError"] = function (msg, info)
    {
        return this.kode.onError(msg,info)
    }

    Parse.prototype["nameIsReserved"] = function (name)
    {
        if (_k_.in(name.text,reserved))
        {
            this.onError(`${name.text} is a javascript reserved word`,{tok:name})
        }
        return true
    }

    Parse.prototype["parse"] = function (block)
    {
        var ast, p

        this.stack = []
        this.sheap = []
        this.seps = []
        this.juxta = []
        this.collectSeps(block.tokens)
        ast = {vars:[],exps:this.exps('tl',block.tokens)}
        var list = _k_.list(this.juxta)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            p = list[_a_]
            this.onError(`did you mean [${this.groupText(p)}]?`,{tok:p.parens.open})
        }
        return ast
    }

    Parse.prototype["collectSeps"] = function (tokens)
    {
        var t

        var list = _k_.list(tokens)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            t = list[_a_]
            if (t.type === 'block')
            {
                this.collectSeps(t.tokens)
            }
            else if (_k_.in(t.text,[',',';']))
            {
                this.seps.push(t)
            }
        }
    }

    Parse.prototype["separated"] = function (a, b)
    {
        var after, before, e, s, t

        e = lastLineCol(a)
        s = firstLineCol(b)
        var list = _k_.list(this.seps)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            t = list[_a_]
            after = t.line > e.line || t.line === e.line && t.col >= e.col
            before = t.line < s.line || t.line === s.line && t.col < s.col
            if (after && before)
            {
                return true
            }
        }
        return false
    }

    Parse.prototype["juxtaposed"] = function (exps)
    {
        var i

        for (i = 1; i < exps.length; i++)
        {
            if (!this.separated(exps[i - 1],exps[i]))
            {
                return true
            }
        }
        return false
    }

    Parse.prototype["srcText"] = function (from, to)
    {
        var line, _134_27_, _134_58_

        if (from.line !== to.line)
        {
            return ''
        }
        line = ((_134_58_=(((_134_27_=this.kode.text) != null ? _134_27_ : '')).split('\n')[from.line - 1]) != null ? _134_58_ : '')
        return line.slice(from.col, typeof to.col === 'number' ? to.col : -1)
    }

    Parse.prototype["groupText"] = function (p)
    {
        return this.srcText({line:p.parens.open.line,col:p.parens.open.col + 1},p.parens.close)
    }

    Parse.prototype["callable"] = function (e)
    {
        return e && (_k_.in(e.type,['var','keyword']) || e.prop || e.index || e.call)
    }

    Parse.prototype["plainGroup"] = function (e)
    {
        var x

        if (e.parens.exps.length !== 1)
        {
            return false
        }
        x = e.parens.exps[0]
        return _k_.in(x.type,['var','keyword']) || x.prop || x.index
    }

    Parse.prototype["checkGlued"] = function (prev, e)
    {
        if (!(e != null ? e.parens : undefined) || !this.callable(prev))
        {
            return
        }
        if (lastLineCol(prev).line !== e.parens.open.line || this.separated(prev,e))
        {
            return
        }
        if (!(_k_.in(e,this.juxta) || this.plainGroup(e)))
        {
            return
        }
        return this.onError(`did you mean ${this.srcText(firstLineCol(prev),lastLineCol(prev))}(${this.groupText(e)})?`,{tok:e.parens.open})
    }

    Parse.prototype["exps"] = function (rule, tokens, stop)
    {
        var block, blocked, blockExps, colon, doBreak, e, es, llc, nl, numTokens, stmtTok, tok

        if (_k_.empty(tokens))
        {
            return
        }
        this.sheapPush('exps',rule)
        es = []
        while (tokens.length)
        {
            numTokens = tokens.length
            tok = tokens[0]
            doBreak = ((function ()
            {
                switch (this.stack.slice(-1)[0])
                {
                    case '▸arg':
                        return es.length

                    case 'switch':
                    case 'if':
                    case 'then':
                    case '▸else':
                        return tok.text === 'else'

                    case '[':
                        return tok.text === ']'

                    case '{':
                        return _k_.in(tok.text,['}','->','=>','◯->','◯=>','[','{','(','▸',':',']'])

                    case '(':
                        return tok.text === ')'

                    case '◯rgs':
                        return tok.type === 'func'

                    case '▸args':
                        return _k_.in(tok.text,[']',';','else','then'])

                    case '▸return':
                        return tok.text === 'if'

                    case 'call':
                        return _k_.in(tok.text,';')

                    case rule:
                        return tok.text === stop && tok.type !== 'var'

                    default:
                        return false
                }

            }).bind(this))()
            if (doBreak)
            {
                this.verb(`exps break for ${tok.text} and stack top`,this.stack)
                break
            }
            if (stop && tok.text === stop && tok.type !== 'var')
            {
                this.verb(`exps break for ${tok.text} and stop`,stop)
                break
            }
            if (tok.type === 'block')
            {
                if (_k_.in(stop,['nl',';']))
                {
                    this.verb(`exps block start with stop ${stop} break!`)
                    break
                }
                block = tokens.shift()
                this.verb(`exps block start stop ${stop} block:`,block)
                blocked = true
                blockExps = this.exps('block',block.tokens)
                es = es.concat(blockExps)
                if (block.tokens.length)
                {
                    this.verb('exps block end remaining block tokens:',block.tokens.length)
                    if (this.debug)
                    {
                        print.tokens('before unshifting dangling block tokens',tokens)
                    }
                    while (block.tokens.length)
                    {
                        tokens.unshift(block.tokens.pop())
                    }
                    if (this.debug)
                    {
                        print.tokens('exps after unshifting dangling block tokens',tokens)
                    }
                }
                if ((tokens[0] != null ? tokens[0].text : undefined) === ',')
                {
                    this.verb("exps block end shift comma , and continue...")
                    tokens.shift()
                    continue
                }
                else if ((tokens[0] != null ? tokens[0].type : undefined) === 'nl' && (tokens[1] != null ? tokens[1].text : undefined) === ',')
                {
                    this.shiftNewline("exps block end nl comma , and continue...",tokens)
                    tokens.shift()
                    continue
                }
                this.verb('exps block end, break!')
                break
            }
            if (_k_.in(tok.text,[')',']','}']))
            {
                if (_k_.in('(',this.stack) || _k_.in('args(',this.stack))
                {
                    this.verb(`exps break on ${tok.text}`)
                    break
                }
                this.onError('unmatched closing bracket',{tok:tok})
            }
            if (_k_.in(tok.text,['in','of']) && rule === 'for vals')
            {
                this.verb('exps break on in|of')
                break
            }
            if (tok.type === 'nl')
            {
                this.verb('exps nl stop:',stop,tok,this.stack)
                if (this.stack.slice(-1)[0] === '[' && (tokens[1] != null ? tokens[1].text : undefined) === ']')
                {
                    this.shiftNewline('exps nl ] in array',tokens)
                    break
                }
                if (stop)
                {
                    this.verb('exps nl with stop',stop)
                    if (_k_.in(this.stack.slice(-1)[0],['▸args','▸body','▸return','then','▸else']) || stop !== 'nl')
                    {
                        this.verb(`exps nl with stop '${stop}' in ${this.stack.slice(-1)[0]} (break, but don't shift nl)`)
                    }
                    else
                    {
                        this.shiftNewline(`exps nl with stop '${stop}'`,tokens)
                    }
                    break
                }
                nl = this.shiftNewline("exps nl (no stop) ...",tokens)
                if ((tokens[0] != null ? tokens[0].text : undefined) === '.' && (tokens[1] != null ? tokens[1].type : undefined) === 'var')
                {
                    if (this.debug)
                    {
                        console.log('exps nl next line starts with .var!',this.stack)
                    }
                    es.push(this.prop(es.pop(),tokens))
                }
                this.verb('exps nl continue...')
                continue
            }
            if (tok.text === ',')
            {
                if (_k_.in(this.stack.slice(-1)[0],['▸args']))
                {
                    this.verb('exps comma continues args ...')
                    tokens.shift()
                    if ((tokens[0] != null ? tokens[0].type : undefined) === 'block')
                    {
                        this.verb('exps comma followed by block ...')
                        tokens = tokens.shift().tokens
                    }
                    continue
                }
            }
            if (tok.text === ';' && (tokens[1] != null ? tokens[1].text : undefined) !== ':')
            {
                this.verb("exps shift semicolon ; and continue...")
                tokens.shift()
                continue
            }
            stmtTok = this.stmtTok
            this.stmtTok = tok
            e = this.exp(tokens)
            this.stmtTok = stmtTok
            llc = lastLineCol(e)
            while ((_k_.in((tokens[0] != null ? tokens[0].text : undefined),['if','for','while']) && this.noThenAhead(tokens) && !(_k_.in(this.stack.slice(-1)[0],['▸args','▸return','{'])) && llc.line === tokens[0].line))
            {
                this.verb(`exps ${tokens[0].text}Tail`,e,this.stack)
                switch (tokens[0].text)
                {
                    case 'if':
                        e = this.ifTail(e,tokens.shift(),tokens)
                        break
                    case 'for':
                        e = this.forTail(e,tokens.shift(),tokens)
                        break
                    case 'while':
                        e = this.whileTail(e,tokens.shift(),tokens)
                        break
                }

            }
            if (es.length)
            {
                this.checkGlued(es.slice(-1)[0],e)
            }
            if ((tokens[0] != null ? tokens[0].text : undefined) === '▸')
            {
                if (_k_.in(this.stack.slice(-1)[0],['▸args','{']))
                {
                    es.push(e)
                    break
                }
                else
                {
                    e = this.compare(e,tokens)
                }
            }
            es.push(e)
            if ((_k_.in((tokens[0] != null ? tokens[0].text : undefined),['if','then','for','while']) && tokens[0].col > llc.col && es.length && !blocked && llc.line === tokens[0].line))
            {
                this.verb('exps break on if|then|for|while')
                break
            }
            if ((tokens[0] != null ? tokens[0].text : undefined) === ';')
            {
                if (!(_k_.in(this.stack.slice(-1)[0],['▸args','when','{'])))
                {
                    this.verb('exps shift colon',this.stack)
                    colon = tokens.shift()
                }
                else
                {
                    this.verb('exps break on colon',this.stack)
                    break
                }
            }
            if (numTokens === tokens.length)
            {
                this.verb('exps no token consumed',tokens)
                break
            }
        }
        this.sheapPop('exps',rule)
        return es
    }

    Parse.prototype["exp"] = function (tokens)
    {
        var alone, block, e, key, m, numTokens, nxt, paren, tok, _443_34_, _454_45_, _521_33_

        if (_k_.empty(tokens))
        {
            return
        }
        tok = tokens.shift()
        if (this.debug)
        {
            console.log(_k_.Y5(_k_.w1((tok != null ? tok.text : undefined))))
        }
        if (_k_.in(tok.type,['keyword','op','punct','paren','dots','assert','await','diamond']) && !this.prefixOperand)
        {
            nxt = tokens[0]
            alone = !nxt || nxt.type === 'nl' || _k_.in(nxt.text,[')',']','}',';',','])
            if (nxt && nxt.text === closers[tok.text])
            {
                alone = false
            }
            if (alone)
            {
                if (_k_.in(tok.text,['first','last']) && tok.type === 'keyword')
                {
                    this.firstLastError(tok)
                }
                if (m = needsPair[tok.text])
                {
                    this.onError(m,{tok:tok})
                }
                if (_k_.in(tok.text,['++','--']))
                {
                    this.onError(`${tok.text} is missing a variable to increment`,{tok:tok})
                }
                if (_k_.in(tok.text,wantsRight) && !(_k_.in(tok.text,['not','new','delete']) && this.stack.slice(-1)[0] === ':'))
                {
                    this.onError(`${tok.text} is missing a right operand`,{tok:tok})
                }
                if (_k_.in(tok.text,wantsLeft) || _k_.in(tok.text,wantsSlice) || _k_.in(tok.text,wantsOperand))
                {
                    this.onError(`${tok.text} is missing an operand`,{tok:tok})
                }
            }
        }
        this.leftOperandError(tok,tokens[0])
        if (_k_.in(tok.text,['not','+','-','~']))
        {
            this.leftOperandError(tokens[0],tokens[1])
        }
        if (tok.type === 'spread')
        {
            this.onError("… goes after what it spreads (a…)",{tok:tok})
        }
        if (tok.text === '{' && !(this.stack.slice(-1)[0] != null ? this.stack.slice(-1)[0].startsWith('op') : undefined) && this.destructAhead(tokens))
        {
            return this.destruct(tok,tokens)
        }
        switch (tok.type)
        {
            case 'block':
                return this.onError("unexpected block token in exp!",{tok:tok})

            case 'nl':
                return this.onError("unexpected nl token in exp!",{tok:tok})

            case ';':
                return this.onError("unexpected ; token in exp!",{tok:tok})

            case 'section':
                return this.section(tok,tokens)

            case 'keyword':
                if (!(_k_.in((tokens[0] != null ? tokens[0].text : undefined),':')))
                {
                    if (tok.text === 'import')
                    {
                        if ((tokens[0] != null ? tokens[0].text : undefined) === '(')
                        {
                            tok.type = 'call'
                            return this.call(tok,tokens)
                        }
                        else if (_k_.in((tokens[0] != null ? tokens[0].text : undefined),'.'))
                        {
                            break
                        }
                    }
                    switch (tok.text)
                    {
                        case 'return':
                            this.returnError(tok)
                            return this.return(tok,tokens)

                        case 'break':
                        case 'continue':
                            this.loopError(tok,tokens)
                            break
                        case 'switch':
                            return this.switch(tok,tokens)

                        case 'class':
                            return this.class(tok,tokens)

                        case 'function':
                            return this.function(tok,tokens)

                        case 'await':
                            return this.await(tok,tokens)

                        case 'import':
                            return this.import(tok,tokens)

                        case 'export':
                            return this.export(tok,tokens)

                        case 'while':
                            return this.while(tok,tokens)

                        case 'when':
                            return this.when(tok,tokens)

                        case 'use':
                            return this.use(tok,tokens)

                        case 'try':
                            return this.try(tok,tokens)

                        case 'for':
                            return this.for(tok,tokens)

                        case 'if':
                            if (!(_k_.in(this.stack.slice(-1)[0],['▸return'])))
                            {
                                if (this.stack.length)
                                {
                                    this.verb('if',this.stack)
                                }
                                return this.if(tok,tokens)
                            }
                            break
                    }

                }
                break
            default:
                switch (tok.text)
            {
                case '◯':
                    return this.await(tok,tokens)

                case '->':
                case '=>':
                case '◯->':
                case '◯=>':
                    if (!(_k_.in(this.stack.slice(-1)[0],['{'])))
                    {
                        return this.func(null,tok,tokens)
                    }
                    break
            }

        }

        if ((tok.type === 'var' || tok.text === 'in') && _k_.in(tok.text,reserved))
        {
            key = (tokens[0] != null ? tokens[0].text : undefined) === ':' && (tok.type === 'keyword' || _k_.in(tok.text,nameable))
            if (!key)
            {
                this.onError(`${tok.text} is a javascript reserved word`,{tok:tok})
            }
        }
        nxt = tokens[0]
        if (tok.text === '?' && !(nxt && (nxt.text === '.' || nxt.type === 'op')))
        {
            this.onError('? is missing a left operand',{tok:tok})
        }
        if (_k_.in(tok.text,['▪','▸']))
        {
            this.onError(`${tok.text} is missing what it goes with`,{tok:tok})
        }
        this.sheapPush('exp',((_443_34_=tok.text) != null ? _443_34_ : tok.type))
        if (tok.type !== 'paren' && !(_k_.in('◯rgs',this.stack)))
        {
            if (this.stack.slice(-1)[0] === ':' && this.stack.slice(-2,-1)[0] === 'class' || this.stack.slice(-1)[0] === 'op=' && !this.blockAssign || this.stack.slice(-1)[0] === ':' && this.stack.slice(-2,-1)[0] === '{' && !(_k_.in('▸args',this.stack)))
            {
                if (this.funcAhead(tokens))
                {
                    paren = this.argsWithoutParens(tok,tokens)
                    this.sheapPop('exp',((_454_45_=tok.text) != null ? _454_45_ : tok.type))
                    return this.lhs(paren,tokens)
                }
            }
        }
        e = tok
        while (tokens.length)
        {
            numTokens = tokens.length
            e = this.rhs(e,tokens)
            if (this.debug)
            {
                print.ast("rhs",e)
            }
            e = this.lhs(e,tokens)
            if (this.debug)
            {
                print.ast("lhs",e)
            }
            if (_k_.in((tokens[0] != null ? tokens[0].text : undefined),';'))
            {
                this.verb('exp break on ;',(tokens[0] != null ? tokens[0].text : undefined))
                break
            }
            if (numTokens === tokens.length)
            {
                if (_k_.in((tokens[0] != null ? tokens[0].text : undefined),','))
                {
                    if (_k_.in(this.stack.slice(-1)[0],['▸args']))
                    {
                        this.verb('comma in args, break without shifting')
                        break
                    }
                    if ((this.stack.slice(-1)[0] != null ? this.stack.slice(-1)[0].startsWith('op') : undefined))
                    {
                        this.verb('comma in operation, break without shifting')
                        break
                    }
                    if (_k_.empty(this.stack) && _k_.empty(tokens[1]))
                    {
                        this.onError("missing expression after ','",{tok:tok})
                    }
                    this.verb('exp shift comma')
                    tokens.shift()
                }
                if ((tokens[0] != null ? tokens[0].type : undefined) === 'block')
                {
                    if ((tokens[0].tokens[0] != null ? tokens[0].tokens[0].text : undefined) === '.')
                    {
                        this.verb('exp prop chain block! shift block and continue ...')
                        this.push('propchain' + tokens[0].tokens[0].col)
                        block = tokens.shift()
                        e = this.prop(e,block.tokens)
                        if (block.tokens.length)
                        {
                            this.verb('dangling prop chain tokens',block.tokens,this.stack.slice(-1)[0])
                            tokens = block.tokens
                            continue
                        }
                        break
                    }
                }
                if ((tokens[0] != null ? tokens[0].type : undefined) === 'nl')
                {
                    if ((tokens[1] != null ? tokens[1].text : undefined) === '.')
                    {
                        if (_k_.in(`propchain${(tokens[1] != null ? tokens[1].col : undefined)}`,this.stack.slice(0, -1)))
                        {
                            this.verb('exp higher level prop chain active! break!')
                            break
                        }
                        this.verb('exp prop chain block continues on next line! shift nl and continue ...')
                        this.shiftNewline('exp prop chain block continues',tokens)
                        continue
                    }
                }
                this.verb('exp no token consumed: break!',this.stack.slice(-1)[0])
                break
            }
        }
        if (this.debug)
        {
            print.ast(`exp ${_k_.empty((this.stack)) ? 'DONE' : ''}`,e)
        }
        if ((this.stack.slice(-1)[0] != null ? this.stack.slice(-1)[0].startsWith('propchain') : undefined))
        {
            this.verb(`exp cleanup ${this.stack.slice(-1)[0]}`)
            this.pop(this.stack.slice(-1)[0])
        }
        this.sheapPop('exp',((_521_33_=tok.text) != null ? _521_33_ : tok.type))
        return e
    }

    Parse.prototype["rhs"] = function (e, tokens)
    {
        var llc, numTokens, nxt, spaced, unspaced, _579_22_

        this.sheapPush('rhs','rhs')
        while (nxt = tokens[0])
        {
            numTokens = tokens.length
            if (!e)
            {
                this.onError('missing expression on the left',{tok:nxt})
            }
            unspaced = (llc = lastLineCol(e)).col === nxt.col && llc.line === nxt.line
            spaced = !unspaced
            if (_k_.in(nxt.text,'({') && _k_.in(e.type,this.kode.literals))
            {
                break
            }
            if (nxt.text === '▸')
            {
                this.verb('rhs break for ▸')
                break
            }
            if (this.stack.slice(-1)[0] === '▸arg' && nxt.type === 'op')
            {
                this.verb('rhs break for ▸arg')
                break
            }
            if (nxt.text === ':' && _k_.in(this.stack.slice(-1)[0],['class']))
            {
                if (this.debug)
                {
                    print.tokens('rhs is class method',tokens.slice(0, 21))
                }
                e = this.keyval(e,tokens)
                break
            }
            else if (nxt.text === ':' && (unspaced || (!(_k_.in('?',this.stack)))))
            {
                if (this.stack.slice(-1)[0] !== '{')
                {
                    this.verb('rhs is first key of implicit object',e)
                    if (this.debug)
                    {
                        print.tokens('rhs is first key of implicit object ...',tokens.slice(0, 21))
                    }
                    e = this.object(e,tokens)
                }
                else
                {
                    this.verb('rhs is key of (implicit) object',e)
                    e = this.keyval(e,tokens)
                }
            }
            else if (nxt.text === 'in' && this.stack.slice(-1)[0] !== 'for')
            {
                this.verb('incond',e,tokens)
                e = this.incond(e,tokens)
            }
            else if ((e.text != null))
            {
                if (e.text === '[')
                {
                    e = this.array(e,tokens)
                }
                else if (e.text === '(')
                {
                    e = this.parens(e,tokens)
                }
                else if (e.text === '{')
                {
                    e = this.curly(e,tokens)
                }
                else if (_k_.in(e.text,['not']) && (!(_k_.in(nxt.type,['op'])) || _k_.in(nxt.text,['++','--','+','-','~','not'])))
                {
                    e = this.operation(null,e,tokens)
                }
                else if (e.text === '~' && e.type === 'op')
                {
                    e = this.operation(null,e,tokens)
                }
                else if (_k_.in(e.text,['delete','new','empty','valid','noon','copy','clone']) && (!(_k_.in(nxt.type,['op','nl'])) && !(_k_.in(nxt.text,',.}])'))))
                {
                    e = this.operation(null,e,tokens)
                }
                else if (_k_.in(e.text,['first','last']) && e.type === 'keyword')
                {
                    if (this.firstLastOperand(e,nxt,unspaced))
                    {
                        e = this.operation(null,e,tokens)
                    }
                    else
                    {
                        this.firstLastError(e)
                    }
                }
                else if (_k_.in(e.text,['++','--']) && unspaced)
                {
                    this.verb('rhs increment')
                    e = this.operation(null,e,tokens)
                }
                else if (_k_.in(e.text,['++','--']) && e.type === 'op' && (nxt.type === 'var' || nxt.text === '@'))
                {
                    this.onError(`${e.text} must be glued to its variable`,{tok:e})
                }
                else if (_k_.in(e.text,['+','-']) && unspaced)
                {
                    if (nxt.type === 'num')
                    {
                        this.verb('rhs +- num')
                        if (e.text === '-')
                        {
                            nxt.text = '-' + nxt.text
                            nxt.col -= 1
                        }
                        e = tokens.shift()
                    }
                    else
                    {
                        this.verb('rhs +- operation')
                        e = this.operation(null,e,tokens)
                    }
                }
                else if (_k_.in(e.text,['+','-']) && e.type === 'op' && !(_k_.in(this.stack.slice(-1)[0],['op++','op--'])))
                {
                    this.verb('rhs spaced +- operation')
                    e = this.operation(null,e,tokens)
                }
                else if (_k_.in(nxt.text,['++','--']) && unspaced)
                {
                    if (!(_k_.in(e.type,['var'])))
                    {
                        this.onError(`${nxt.text} is missing a variable to increment`,{tok:nxt})
                    }
                    this.bothSidesGlued(nxt,tokens[1])
                    e = this.operation(e,tokens.shift())
                }
                else
                {
                    if (this.debug)
                    {
                        print.tokens(`rhs no nxt match? break! stack:${this.stack} nxt:`,[nxt])
                    }
                    break
                }
            }
            else
            {
                if (_k_.in(nxt.text,['++','--']) && unspaced)
                {
                    this.checkPostfix(e,nxt)
                    this.bothSidesGlued(nxt,tokens[1])
                    e = this.operation(e,tokens.shift())
                    break
                }
                else if (this.stack.slice(-1)[0] === 'call' && nxt.text === ']')
                {
                    this.verb('rhs call array end')
                    break
                }
                else if (this.stack.slice(-1)[0] === '{' && nxt.text === '}')
                {
                    this.verb('rhs curly end')
                    break
                }
                else if (this.stack.slice(-1)[0] === '[' && nxt.text === ']')
                {
                    this.verb('rhs array end')
                    break
                }
                else
                {
                    if (this.debug)
                    {
                        print.ast(`rhs no nxt match?? stack:${this.stack} e:`,e)
                    }
                    if (this.debug)
                    {
                        print.tokens("rhs no nxt match?? nxt:",nxt)
                    }
                    break
                }
            }
            if (numTokens === tokens.length)
            {
                this.verb('rhs no token consumed, break!')
                break
            }
        }
        if (_k_.in((e != null ? e.text : undefined),['first','last']) && e.type === 'keyword')
        {
            this.firstLastError(e)
        }
        this.sheapPop('rhs','rhs')
        return e
    }

    Parse.prototype["firstLastOperand"] = function (op, nxt, unspaced)
    {
        if (unspaced)
        {
            return nxt.text === '('
        }
        if (_k_.in(nxt.type,['op','nl','block']) || !nxt.text)
        {
            return false
        }
        if (_k_.in(nxt.text[0],',.}])?=:;'))
        {
            return false
        }
        return !(_k_.in(nxt.text,['in','of','if','then','else','for','while','when','➜','▸']))
    }

    Parse.prototype["firstLastError"] = function (tok)
    {
        return this.onError(`'${tok.text}' is an operator (${tok.text} [1 2 3] ▸ ${(tok.text === 'first' ? 1 : 3)}) and can't be a variable name`,{tok:tok})
    }

    Parse.prototype["lhs"] = function (e, tokens)
    {
        var b, flc, llc, numTokens, nxt, spaced, unspaced

        this.sheapPush('lhs','lhs')
        while (nxt = tokens[0])
        {
            numTokens = tokens.length
            if (!e)
            {
                this.onError('missing expression on the right',{tok:nxt})
            }
            llc = lastLineCol(e)
            flc = firstLineCol(e)
            unspaced = llc.col === nxt.col && llc.line === nxt.line
            spaced = !unspaced
            b = ((function ()
            {
                switch (this.stack.slice(-1)[0])
                {
                    case '[':
                        return nxt.text === ']'

                    case '{':
                        return nxt.text === '}'

                }

            }).bind(this))()
            if (b)
            {
                break
            }
            if (e.text === '@' && unspaced && _k_.in(tokens[0].type,['var','keyword','op']))
            {
                e = this.this(e,tokens)
                break
            }
            if (e.text === '◆' && _k_.in(nxt.text,['file','dir']))
            {
                e = this.dirFile(e,tokens)
                break
            }
            if (e.text === '◆' && nxt.text === 'main')
            {
                e = this.main(e,tokens)
                break
            }
            if (_k_.in(nxt.text,['++','--']) && spaced && e.type === 'var' && !((tokens[1] != null ? tokens[1].line : undefined) === nxt.line && tokens[1].col === nxt.col + 2))
            {
                this.onError(`${nxt.text} must be glued to its variable`,{tok:nxt})
                break
            }
            else if (nxt.text === '.')
            {
                e = this.prop(e,tokens)
            }
            else if (nxt.type === 'spread')
            {
                e = this.spread(e,tokens)
            }
            else if (nxt.type === 'dots' && !(this.stack.slice(-1)[0] != null ? this.stack.slice(-1)[0].startsWith('op') : undefined) && this.stack.slice(-1)[0] !== '(' && !(_k_.in('◯rgs',this.stack)))
            {
                e = this.slice(e,tokens)
            }
            else if (nxt.text === 'each')
            {
                e = this.each(e,tokens)
            }
            else if (nxt.text === '?')
            {
                if (unspaced)
                {
                    e = this.assert(e,tokens)
                }
                else
                {
                    e = this.qmrkop(e,tokens)
                }
            }
            else if (nxt.text === ':' && e.qmrkop)
            {
                e = this.qmrkcolon(e.qmrkop,tokens)
            }
            else if ((nxt.type === 'op' && !(_k_.in(nxt.text,['++','--','+','-','not','noon','new','empty','valid','delete','copy','clone'])) && !(_k_.in(e.text,['[','('])) && !(_k_.in('▸arg',this.stack))))
            {
                if (_k_.in(this.stack.slice(-1)[0],['in?','opempty','opvalid']))
                {
                    this.verb(`lhs stop on ${this.stack.slice(-1)[0]}`,e,nxt)
                    break
                }
                else if (nxt.text === '▸')
                {
                    this.verb("lhs break on ▸")
                    break
                }
                else
                {
                    this.verb('lhs is lhs of op',e,nxt)
                    e = this.operation(e,tokens.shift(),tokens)
                }
            }
            else if ((_k_.in(nxt.text,['+','-']) && !(_k_.in(e.text,['[','('])) && spaced && (tokens[1] != null ? tokens[1].col : undefined) > nxt.col + nxt.text.length))
            {
                this.verb('lhs is lhs of +-\s',e,nxt)
                e = this.operation(e,tokens.shift(),tokens)
            }
            else if (nxt.type === 'func' && e.parens)
            {
                this.verb('lhs is args for func',e)
                e = this.func(e,tokens.shift(),tokens)
            }
            else if (nxt.text === '(' && unspaced)
            {
                this.verb('lhs is lhs of call')
                e = this.call(e,tokens)
            }
            else if (nxt.text === '[' && unspaced && (tokens[1] != null ? tokens[1].text : undefined) !== ']')
            {
                this.verb('lhs is lhs of index',e)
                e = this.index(e,tokens)
            }
            else if (nxt.text === 'not' && (tokens[1] != null ? tokens[1].text : undefined) === 'in')
            {
                e = {operation:{operator:tokens.shift(),rhs:this.incond(e,tokens)}}
            }
            else if ((spaced && (nxt.line === llc.line || (nxt.col > flc.col && !(_k_.in(this.stack.slice(-1)[0],['if','when'])))) && !(_k_.in('◯rgs',this.stack)) && (nxt.text !== 'by' || this.stack.slice(-1)[0] !== '▸by' && !e.slice) && !(_k_.in('[',this.stack)) && !(_k_.in(this.stack.slice(-1)[0],['(','call','args('])) && !this.isOperandInArgs() && (!(_k_.in(this.stack.slice(-1)[0],['▸args',':'])) || (nxt.line > llc.line && nxt.col > flc.col)) && !(_k_.in(nxt.text,['then','when','else','break','continue','in','of','for','while'])) && (!(_k_.in(nxt.text,['if'])) || !this.noThenAhead(tokens)) && !(_k_.in(nxt.text,',.;:)}]')) && !(_k_.in(nxt.type,['nl'])) && !(nxt.type === 'block' && (nxt.tokens[0] != null ? nxt.tokens[0].text : undefined) === '.') && (nxt.type !== 'op' || _k_.in(nxt.text,['++','--','noon','new','not','delete','copy','clone']) || _k_.in(nxt.text,['+','-']) && (tokens[1] != null ? tokens[1].col : undefined) === nxt.col + 1 && !plusString(nxt,tokens[1])) && this.isSuitableForImplicitCall(e)))
            {
                this.verb('lhs is lhs of implicit call! e',e,this.stack.slice(-1)[0])
                this.verb('    is lhs of implicit call! nxt',nxt)
                this.verb('    is lhs first',flc)
                e = this.call(e,tokens)
                break
            }
            else if (_k_.in(nxt.text,['+','-']) && !(_k_.in(e.text,['[','('])))
            {
                if (spaced && (tokens[1] != null ? tokens[1].col : undefined) === nxt.col + nxt.text.length && !plusString(nxt,tokens[1]))
                {
                    this.verb('lhs op is unbalanced +- break...',e,nxt,this.stack)
                    break
                }
                this.verb('lhs is lhs of +- op',e,nxt)
                e = this.operation(e,tokens.shift(),tokens)
            }
            else
            {
                if (this.debug)
                {
                    print.tokens(`lhs no nxt match? break! stack:${this.stack} nxt:`,[nxt])
                }
                if (this.debug)
                {
                    print.ast(`lhs no nxt match? break! stack:${this.stack}`,e)
                }
                if (nxt.type === 'block')
                {
                    if (this.isSuitableForImplicitCall(e) && this.stackAllowsBlockArg() && !(_k_.in((nxt.tokens[0] != null ? nxt.tokens[0].text : undefined),['then','when','.'])) && !(_k_.in(this.stack.slice(-1)[0],['if','then','for','while','switch','when','catch','in?','▸args','class','function','op+','op-','opis','opor','opand','op==','opnot','op<','op>'])))
                    {
                        this.verb('blocked call arg',this.stack,e,nxt)
                        e = this.call(e,tokens)
                    }
                }
                break
            }
            if (numTokens === tokens.length)
            {
                break
            }
        }
        this.sheapPop('lhs','lhs')
        return e
    }

    return Parse
})()

export default Parse;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicGFyc2UuanMiLCJzb3VyY2VzIjpbIi4uLy4uL2tvZGUva29kZS9wYXJzZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BaUJNLFlBQUE7SUFBUTtJQUFhOztPQUNiLFlBQUE7T0FBTSxpQkFBQTs7QUFFcEIsZ0JBQWdCLE9BQU8sUUFBUSxVQUFVLFFBQVEsUUFBUSxVQUFVLE9BQU8sS0FBSyxRQUFRO0FBSXZGLFlBQ0ksUUFBWSxRQUFnQixPQUFZLFFBQVksUUFBYSxRQUNqRSxXQUFZLFdBQWdCLFVBQVksU0FBWSxLQUFhLE9BQ2pFLE9BQVksU0FBZ0IsVUFBWSxVQUFZLE1BQWEsV0FDakUsS0FBWSxhQUFnQixTQUFZLEtBQVksYUFBYSxZQUNqRSxNQUFZLE1BQWdCLFVBQVksVUFBWSxZQUFhLFNBQ2pFLFNBQVksU0FBZ0IsUUFBWSxTQUFZLFFBQWEsTUFDakUsU0FBWSxNQUFnQixPQUFZLFFBQVksT0FBYTtBQUtyRSxZQUFZLFFBQVEsT0FBTyxhQUFhLFlBQVksTUFBTSxVQUFVLFVBQVUsWUFBWSxTQUFTLFNBQVM7QUFLNUcsY0FBYyxJQUFJLElBQUksSUFBSSxNQUFNLE1BQU07QUFJdEMsYUFBYSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSTtBQUVqRCxjQUFjOztBQUtkLHVCQUFhLElBQUc7O1dBQVEsR0FBRyxTQUFRLGVBQVEsZUFBQSxLQUFNLG1CQUFTLFNBQVMsU0FBUzs7QUFFNUUsYUFDSSxJQUFNLDhCQUNOLElBQU0sNkJBQ04sSUFBTSw2QkFDTixJQUFNLCtCQUNOLElBQU0sMkNBQ04sSUFBTSxpQ0FDTixJQUFNLG1DQUNOLElBQU0sOEJBQ04sSUFBTTtBQUVWLFdBQVUsSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJOztBQUU3QixTQUFEOztzQkFBTzthQUVILE9BQUk7O1FBQUQ7O1FBRUMsS0FBQyxRQUFXLEtBQUMsS0FBSyxLQUFLO1FBQ3ZCLEtBQUMsVUFBVyxLQUFDLEtBQUssS0FBSzs7OztxQkFFM0Isc0JBQVMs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
//# sourceURL=../../kode/kode/parse.kode
