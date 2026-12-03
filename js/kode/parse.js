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
        var block, blocked, blockExps, colon, doBreak, e, es, llc, nl, numTokens, tok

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
            e = this.exp(tokens)
            llc = lastLineCol(e)
            while ((_k_.in((tokens[0] != null ? tokens[0].text : undefined),['if','for','while']) && this.noThenAhead(tokens) && !(_k_.in(this.stack.slice(-1)[0],['▸args','▸return'])) && llc.line === tokens[0].line))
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
        var alone, block, e, key, m, numTokens, nxt, paren, tok, _439_34_, _450_45_, _517_33_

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
                            return this.return(tok,tokens)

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
        this.sheapPush('exp',((_439_34_=tok.text) != null ? _439_34_ : tok.type))
        if (tok.type !== 'paren' && !(_k_.in('◯rgs',this.stack)))
        {
            if (this.stack.slice(-1)[0] === ':' && this.stack.slice(-2,-1)[0] === 'class' || this.stack.slice(-1)[0] === 'op=' && !this.blockAssign || this.stack.slice(-1)[0] === ':' && this.stack.slice(-2,-1)[0] === '{' && !(_k_.in('▸args',this.stack)))
            {
                if (this.funcAhead(tokens))
                {
                    paren = this.argsWithoutParens(tok,tokens)
                    this.sheapPop('exp',((_450_45_=tok.text) != null ? _450_45_ : tok.type))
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
        this.sheapPop('exp',((_517_33_=tok.text) != null ? _517_33_ : tok.type))
        return e
    }

    Parse.prototype["rhs"] = function (e, tokens)
    {
        var llc, numTokens, nxt, spaced, unspaced, _575_22_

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
