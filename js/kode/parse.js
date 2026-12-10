var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}};_k_.Y5=_k_.k.B256(_k_.k.Y(5));_k_.w1=_k_.k.F256(_k_.k.w(1))

var Parse, plusString

import utils from "./utils.js"
let firstLineCol = utils.firstLineCol
let lastLineCol = utils.lastLineCol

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
        this.kode.errors.leftover(block.tokens)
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
                        return _k_.in(tok.text,['}','->','=>','◯->','◯=>','[','{','(','▸',':',']']) || this.stack.length === this.implicitDepth && this.loneLiteral(tokens)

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
        var block, e, numTokens, paren, tok, _311_34_, _327_45_, _397_33_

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
        this.sheapPush('exp',((_311_34_=tok.text) != null ? _311_34_ : tok.type))
        if (!(_k_.in('◯rgs',this.stack)))
        {
            if (this.stack.slice(-1)[0] === ':' && this.stack.slice(-2,-1)[0] === 'class' || this.stack.slice(-1)[0] === 'op=' && !this.blockAssign || this.stack.slice(-1)[0] === ':' && this.stack.slice(-2,-1)[0] === '{' && (tok.type === 'var' || !(_k_.in('▸args',this.stack))))
            {
                if (tok.type === 'paren')
                {
                    this.kode.errors.bracketParam(tok,tokens)
                }
                else
                {
                    this.kode.errors.defaultCall(tok,tokens)
                }
                if (!(_k_.in(tok.type,['paren','op'])) && this.funcAhead(tokens))
                {
                    paren = this.argsWithoutParens(tok,tokens)
                    this.sheapPop('exp',((_327_45_=tok.text) != null ? _327_45_ : tok.type))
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
        this.sheapPop('exp',((_397_33_=tok.text) != null ? _397_33_ : tok.type))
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
                    this.kode.errors.unglued(e)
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
                    this.kode.errors.postfix(e,nxt,tokens[1])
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
                    this.kode.errors.postfix(e,nxt,tokens[1])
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
            if (this.stack.slice(-1)[0] === 'opnew' && e.call)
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
                this.kode.errors.unglued(nxt)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicGFyc2UuanMiLCJzb3VyY2VzIjpbIi4uLy4uL2tvZGUva29kZS9wYXJzZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BaUJNLFlBQUE7SUFBUTtJQUFhOztPQUNiLFlBQUE7T0FBTSxpQkFBQTs7O0FBS3BCLHVCQUFhLElBQUc7O1dBQVEsR0FBRyxTQUFRLGVBQVEsZUFBQSxLQUFNLG1CQUFTLFNBQVMsU0FBUzs7O0FBRTNFLFNBQUQ7O3NCQUFPO2FBRUgsT0FBSTs7UUFBRDs7UUFFQyxLQUFDLFFBQVcsS0FBQyxLQUFLLEtBQUs7UUFDdkIsS0FBQyxVQUFXLEtBQUMsS0FBSyxLQUFLOzs7O3FCQUUzQixzQkFBUyxLQUFJOztlQUFRLEtBQUMsS0FBSyxRQUFRLElBQUk7OztxQkFFdkM7O2VBQWEsS0FBQyx1QkFBYSxjQUFPLE9BQVUsS0FBQzs7O3FCQUU3QyxvQkFBTzs7OztRQUVILEtBQUM7UUFDRCxLQUFDO1FBRUQsS0FBQyxLQUFLLE9BQU8sTUFBTTtRQUVuQixPQUNJLFFBQ0EsS0FBTSxLQUFDLEtBQUssS0FBSyxNQUFNO1FBRTNCLEtBQUMsS0FBSyxPQUFPLFNBQVMsTUFBTTtRQUM1QixLQUFDLEtBQUssT0FBTztlQUViOzs7cUJBZUosbUJBQU0sTUFBSyxRQUFPOzs7O3NCQUVIOzs7O1FBRVgsS0FBQyxVQUFVLE9BQU87UUFFbEI7ZUFFTSxPQUFPOztZQUVULFlBQVksT0FBTztZQUVuQixNQUFNLE9BQU87WUFFYjs7d0JBQWlCLEtBQUM7O3lCQUVkOytCQUFjLEdBQUc7O3lCQUNqQjt5QkFDQTt5QkFBSzt5QkFDTDsrQkFBYyxJQUFJLFNBQVE7O3lCQUMxQjsrQkFBYyxJQUFJLFNBQVE7O3lCQUMxQjtzQ0FBYyxJQUFJLE1BQVMsSUFBSSxLQUFLLEtBQUssTUFBTSxNQUFNLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxTQUMzRCxLQUFDLE1BQU0sV0FBVSxLQUFDLGlCQUFrQixLQUFDLFlBQVk7O3lCQUMvRDsrQkFBYyxJQUFJLFNBQVE7O3lCQUMxQjsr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
