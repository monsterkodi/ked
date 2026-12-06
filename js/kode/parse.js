var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}};_k_.Y5=_k_.k.B256(_k_.k.Y(5));_k_.w1=_k_.k.F256(_k_.k.w(1))

var Parse, plusString

import utils from "./utils.js"
let firstLineCol = utils.firstLineCol
let lastLineCol = utils.lastLineCol
let reserved = utils.reserved

import print from "./print.js"
import parseutils from "./parseutils.js"


plusString = function (op, next)
{
    return op.text === '+' && _k_.in((next != null ? next.type : undefined),['single','double','triple'])
}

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

    Parse.prototype["inParams"] = function ()
    {
        return this.stack.slice(-1)[0] === '(' || _k_.in('◯rgs',this.stack)
    }

    Parse.prototype["parse"] = function (block)
    {
        var ast

        this.stack = []
        this.sheap = []
        this.kode.errors.start(block)
        ast = {vars:[],exps:this.exps('tl',block.tokens)}
        this.kode.errors.finish()
        return ast
    }

    Parse.prototype["exps"] = function (rule, tokens, stop)
    {
        var block, blocked, blockExps, colon, doBreak, e, es, llc, nl, numTokens, openers, stmtTok, tok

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
                openers = {')':['(','args('],']':['(','args(','['],'}':['(','args(','{']}[tok.text]
                if (openers.some((function (o)
                    {
                        return _k_.in(o,this.stack)
                    }).bind(this)))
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
            if (tok.text === ',' && stop === 'nl' && this.stack.slice(-1)[0] === '▸body' && ['{','[','(','args('].some((function (o)
                {
                    return _k_.in(o,this.stack)
                }).bind(this)))
            {
                break
            }
            if (tok.text === ',' && !es.length && tokens[1] && tokens[1].type !== 'nl' && tokens[1].text !== ':')
            {
                this.onError("missing expression before ','",{tok:tok})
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
                this.kode.errors.glued(es.slice(-1)[0],e)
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
        var block, e, numTokens, paren, tok, _316_34_, _332_45_, _402_33_

        if (_k_.empty(tokens))
        {
            return
        }
        tok = tokens.shift()
        if (this.debug)
        {
            console.log(_k_.Y5(_k_.w1((tok != null ? tok.text : undefined))))
        }
        this.kode.errors.expStart(tok,tokens)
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
                            this.kode.errors.return(tok)
                            return this.return(tok,tokens)

                        case 'break':
                        case 'continue':
                            this.kode.errors.loop(tok,tokens)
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

        this.kode.errors.expToken(tok,tokens)
        this.sheapPush('exp',((_316_34_=tok.text) != null ? _316_34_ : tok.type))
        if (!(_k_.in('◯rgs',this.stack)))
        {
            if (this.stack.slice(-1)[0] === ':' && this.stack.slice(-2,-1)[0] === 'class' || this.stack.slice(-1)[0] === 'op=' && !this.blockAssign || this.stack.slice(-1)[0] === ':' && this.stack.slice(-2,-1)[0] === '{' && !(_k_.in('▸args',this.stack)))
            {
                if (tok.type === 'paren')
                {
                    this.kode.errors.bracketParam(tok,tokens)
                }
                else
                {
                    this.kode.errors.defaultCall(tok,tokens)
                }
                if (tok.type !== 'paren' && this.funcAhead(tokens))
                {
                    paren = this.argsWithoutParens(tok,tokens)
                    this.sheapPop('exp',((_332_45_=tok.text) != null ? _332_45_ : tok.type))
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
                    if (this.stack.slice(-1)[0] === '▸body' && ['{','[','(','args('].some((function (o)
                        {
                            return _k_.in(o,this.stack)
                        }).bind(this)))
                    {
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
        this.sheapPop('exp',((_402_33_=tok.text) != null ? _402_33_ : tok.type))
        return e
    }

    Parse.prototype["rhs"] = function (e, tokens)
    {
        var llc, numTokens, nxt, spaced, unspaced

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
                        this.kode.errors.firstLast(e)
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
            this.kode.errors.firstLast(e)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicGFyc2UuanMiLCJzb3VyY2VzIjpbIi4uLy4uL2tvZGUva29kZS9wYXJzZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BaUJNLFlBQUE7SUFBUTtJQUFhO0lBQVk7O09BQ3pCLFlBQUE7T0FBTSxpQkFBQTs7O0FBS3BCLHVCQUFhLElBQUc7O1dBQVEsR0FBRyxTQUFRLGVBQVEsZUFBQSxLQUFNLG1CQUFTLFNBQVMsU0FBUzs7O0FBRTNFLFNBQUQ7O3NCQUFPO2FBRUgsT0FBSTs7UUFBRDs7UUFFQyxLQUFDLFFBQVcsS0FBQyxLQUFLLEtBQUs7UUFDdkIsS0FBQyxVQUFXLEtBQUMsS0FBSyxLQUFLOzs7O3FCQUUzQixzQkFBUyxLQUFJOztlQUFRLEtBQUMsS0FBSyxRQUFRLElBQUk7OztxQkFFdkMsNkJBQWdCOzttQkFFVCxLQUFLLEtBQVE7O1lBQ1osS0FBQyxXQUFXLEtBQUssc0NBQXFDLElBQUk7O2VBRTlEOzs7cUJBRUo7O2VBQWEsS0FBQyx1QkFBYSxjQUFPLE9BQVUsS0FBQzs7O3FCQUU3QyxvQkFBTzs7OztRQUVILEtBQUM7UUFDRCxLQUFDO1FBRUQsS0FBQyxLQUFLLE9BQU8sTUFBTTtRQUVuQixPQUNJLFFBQ0EsS0FBTSxLQUFDLEtBQUssS0FBSyxNQUFNO1FBRTNCLEtBQUMsS0FBSyxPQUFPO2VBRWI7OztxQkFlSixtQkFBTSxNQUFLLFFBQU87Ozs7c0JBRUg7Ozs7UUFFWCxLQUFDLFVBQVUsT0FBTztRQUVsQjtlQUVNLE9BQU87O1lBRVQsWUFBWSxPQUFPO1lBRW5CLE1BQU0sT0FBTztZQUViOzt3QkFBaUIsS0FBQzs7eUJBRWQ7K0JBQWMsR0FBRzs7eUJBQ2pCO3lCQUNBO3lCQUFLO3lCQUNMOytCQUFjLElBQUksU0FBUTs7eUJBQzFCOytCQUFjLElBQUksU0FBUTs7eUJBQzFCO3NDQUFjLElBQUksTUFBUyxJQUFJLEtBQUssS0FBSyxNQUFNLE1BQU0sSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJOzt5QkFDekU7K0JBQWMsSUFBSSxTQUFROzt5QkFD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
