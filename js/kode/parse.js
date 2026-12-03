var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}};_k_.Y5=_k_.k.B256(_k_.k.Y(5));_k_.w1=_k_.k.F256(_k_.k.w(1))

var assignOps, closers, nameable, needsPair, Parse, plusString, reserved, wantsLeft, wantsOperand, wantsRight, wantsSlice

import utils from "./utils.js"
let firstLineCol = utils.firstLineCol
let lastLineCol = utils.lastLineCol

import print from "./print.js"
import parseutils from "./parseutils.js"

wantsOperand = ['else','catch','finally','throw','super','extends','when','in','await','typeof']
reserved = ['await','break','case','catch','class','const','continue','debugger','default','delete','do','else','enum','export','extends','finally','for','function','if','implements','import','in','instanceof','interface','let','new','package','private','protected','public','return','static','super','switch','throw','try','typeof','var','void','while','with','yield']
assignOps = ['=','+=','-=','*=','/=','%=','&=','|=','^=','?=','**=','<<=','>>=','>>>=']
nameable = ['await','enum','implements','interface','let','package','private','protected','public','static','yield']
wantsRight = ['+','-','~','not','new','delete']
wantsLeft = ['*','/','%','^','&','|','<','>','=','==']
wantsSlice = ['..','...']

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

    Parse.prototype["inParams"] = function ()
    {
        return this.stack.slice(-1)[0] === '(' || _k_.in('◯rgs',this.stack)
    }

    Parse.prototype["nameError"] = function (tok, tokens)
    {
        var nxt

        nxt = tokens[0]
        if ((nxt != null ? nxt.type : undefined) === 'op' && _k_.in(nxt.text,assignOps) && nxt.line === tok.line)
        {
            if (tok.type === 'this')
            {
                return this.onError("can't assign to @",{tok:tok})
            }
            if (_k_.in(tok.type,['keyword','op']) && _k_.in(tok.text,reserved))
            {
                return this.onError(`can't assign to ${tok.text}`,{tok:tok})
            }
        }
        if (tok.text === 'new' && tok.type === 'op')
        {
            if ((nxt != null ? nxt.text : undefined) === '(' && (tokens[1] != null ? tokens[1].text : undefined) === ')' || (nxt != null ? nxt.text : undefined) === '.' && (tokens[1] != null ? tokens[1].text : undefined) !== 'target')
            {
                this.onError('new is missing a right operand',{tok:tok})
            }
        }
        if (tok.text === 'super' && tok.type === 'keyword' && !(_k_.in('class',this.stack)))
        {
            return this.onError('super is only allowed in a method',{tok:tok})
        }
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
        var line, _150_27_, _150_58_

        if (from.line !== to.line)
        {
            return ''
        }
        line = ((_150_58_=(((_150_27_=this.kode.text) != null ? _150_27_ : '')).split('\n')[from.line - 1]) != null ? _150_58_ : '')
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
        var alone, block, e, key, m, numTokens, nxt, paren, tok, _472_34_, _483_45_, _550_33_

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
            if (alone && _k_.in(tok.text,['(','[','{']) && (nxt != null ? nxt.text : undefined) === ',')
            {
                this.onError("missing expression before ','",{tok:nxt})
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
                    if (!(tok.text === '...' && this.inParams()))
                    {
                        this.onError(`${tok.text} is missing an operand`,{tok:tok})
                    }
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
        this.nameError(tok,tokens)
        if (tok.type === 'assert')
        {
            this.assertError(tok,tokens)
        }
        if (tok.type === 'dots' && this.stack.slice(-1)[0] !== 'idx' && !this.inParams())
        {
            this.onError('range is missing the start',{tok:tok})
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
        if (tok.text === '?' && !((nxt != null ? nxt.text : undefined) === '.' && (tokens[1] != null ? tokens[1].type : undefined) !== 'var'))
        {
            this.onError('? is missing a left operand',{tok:tok})
        }
        if (_k_.in(tok.text,['▪','▸']))
        {
            this.onError(`${tok.text} is missing what it goes with`,{tok:tok})
        }
        this.sheapPush('exp',((_472_34_=tok.text) != null ? _472_34_ : tok.type))
        if (tok.type !== 'paren' && !(_k_.in('◯rgs',this.stack)))
        {
            if (this.stack.slice(-1)[0] === ':' && this.stack.slice(-2,-1)[0] === 'class' || this.stack.slice(-1)[0] === 'op=' && !this.blockAssign || this.stack.slice(-1)[0] === ':' && this.stack.slice(-2,-1)[0] === '{' && !(_k_.in('▸args',this.stack)))
            {
                if (this.funcAhead(tokens))
                {
                    paren = this.argsWithoutParens(tok,tokens)
                    this.sheapPop('exp',((_483_45_=tok.text) != null ? _483_45_ : tok.type))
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
        this.sheapPop('exp',((_550_33_=tok.text) != null ? _550_33_ : tok.type))
        return e
    }

    Parse.prototype["rhs"] = function (e, tokens)
    {
        var llc, numTokens, nxt, spaced, unspaced, _608_22_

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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicGFyc2UuanMiLCJzb3VyY2VzIjpbIi4uLy4uL2tvZGUva29kZS9wYXJzZS5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BaUJNLFlBQUE7SUFBUTtJQUFhOztPQUNiLFlBQUE7T0FBTSxpQkFBQTs7QUFFcEIsZ0JBQWdCLE9BQU8sUUFBUSxVQUFVLFFBQVEsUUFBUSxVQUFVLE9BQU8sS0FBSyxRQUFRO0FBSXZGLFlBQ0ksUUFBWSxRQUFnQixPQUFZLFFBQVksUUFBYSxRQUNqRSxXQUFZLFdBQWdCLFVBQVksU0FBWSxLQUFhLE9BQ2pFLE9BQVksU0FBZ0IsVUFBWSxVQUFZLE1BQWEsV0FDakUsS0FBWSxhQUFnQixTQUFZLEtBQVksYUFBYSxZQUNqRSxNQUFZLE1BQWdCLFVBQVksVUFBWSxZQUFhLFNBQ2pFLFNBQVksU0FBZ0IsUUFBWSxTQUFZLFFBQWEsTUFDakUsU0FBWSxNQUFnQixPQUFZLFFBQVksT0FBYTtBQUtyRSxhQUFhLElBQUksS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssTUFBTSxNQUFNLE1BQU07QUFFaEYsWUFBWSxRQUFRLE9BQU8sYUFBYSxZQUFZLE1BQU0sVUFBVSxVQUFVLFlBQVksU0FBUyxTQUFTO0FBSzVHLGNBQWMsSUFBSSxJQUFJLElBQUksTUFBTSxNQUFNO0FBSXRDLGFBQWEsSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUk7QUFFakQsY0FBYyxLQUFLOztBQUtuQix1QkFBYSxJQUFHOztXQUFRLEdBQUcsU0FBUSxlQUFRLGVBQUEsS0FBTSxtQkFBUyxTQUFTLFNBQVM7O0FBRTVFLGFBQ0ksSUFBTSw4QkFDTixJQUFNLDZCQUNOLElBQU0sNkJBQ04sSUFBTSwrQkFDTixJQUFNLDJDQUNOLElBQU0saUNBQ04sSUFBTSxtQ0FDTixJQUFNLDhCQUNOLElBQU07QUFFVixXQUFVLElBQUksSUFBSSxJQUFJLElBQUksSUFBSTs7QUFFN0IsU0FBRDs7c0JBQU87YUFFSCxPQUFJOztRQUFEOztRQUVDLEtBQUMsUUFBVyxLQUFDLEtBQUssS0FBSztRQUN2QixLQUFDLFVBQVcsS0FBQyxLQUFLLEtBQUs7Ozs7cUJBRTNCLHNCQUFTLEtBQUk7O2VBQVEsS0FBQyxLQUFLLFFBQVEsSUFBSTs7O3FCQUV2Qyw2QkFBZ0I7O21CQUVULEtBQUssS0FBUTs7WUFDWixLQUFDLFdBQVcsS0FBSyxzQ0FBcUMsSUFBSTs7ZUFFOUQ7OztxQkFFSjs7ZUFBYSxLQUFDLHVCQUFhLGNBQU8sT0FBVSxLQUFDOzs7cUJBRTdDLHdCQUFXLEtBQUk7Ozs7UUFFWCxNQUFNLE9BQU87YUFDVixjQUFBLElBQUssc0JBQVEsZUFBUyxJQUFJLEtBQVEsY0FBYyxJQUFJLFNBQVEsSUFBSTs7Z0JBQ3JCLElBQUksU0FBUTs7dUJBQXBELEtBQUMsUUFBUSxxQkFBb0IsSUFBSTs7dUJBQ2lCLElBQUksTUFBUyxVQUFVLGlCQUFVLElBQUksS0FBUTs7dUJBQS9GLEtBQUMsMkJBQTJCLElBQUksUUFBTyxJQUFJOzs7WUFDOUMsSUFBSSxTQUFRLFNBQVUsSUFBSSxTQUFROztpQkFDOUIsY0FBQSxJQUFLLHNCQUFRLFFBQVEsT0FBTyxhQUFQLE9BQU8sR0FBSSxzQkFBUSxRQUFPLGNBQUEsSUFBSyxzQkFBUSxRQUFRLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVE7O2dCQUN0RixLQUFDLFFBQVEsa0NBQWlDLElBQUk7OztZQUNuRCxJQUFJLFNBQVEsV0FBWSxJQUFJLFNBQVEsc0JBQWMsUUFBZSxLQUFDOzttQkFDakUsS0FBQyxRQUFRLHFDQUFvQyxJQUFJOzs7O3FCQUV6RCxvQkFBTzs7OztRQUVILEtBQUM7UUFDRCxLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUM7UUFFRCxLQUFDLFlBQVksTUFBTTtRQUVuQixPQUNJLFFBQ0EsS0FBTSxLQUFDLEtBQUssS0FBSyxNQUFNOzRCQUVsQixLQUFDOzs7WUFBTjtZQUNBLEtBQUMseUJBQXlCLEtBQUMsVUFBVSxRQUFNLElBQUksRUFBRSxPQUFPOztlQUU1RDs7O3FCQU9KLDBCQUFhOzs7OzRCQUVBOzs7WUFBTDtnQkFDRyxFQUFFLFNBQVE7O2dCQUNULEtBQUMsWUFBWSxFQUFFOzs0QkFDWCxFQUFFLE1BQVMsSUFBSTs7Z0JBQ25CLEtBQUMsS0FBSyxLQUFLOzs7OztxQkFFdkIsd0JBQVcsR0FBRTs7OztRQUVULElBQUksWUFBWTtRQUNoQixJQUFJLGFBQWE7NEJBQ1IsS0FBQzs7O1lBQU47WUFDQSxRQUFTLEVBQUUsT0FBTyxFQUFFLFFBQVEsRUFBRSxTQUFRLEVBQUUsUUFBUyxFQUFFLE9BQU8sRUFBRTtZQUM1RCxTQUFTLEVBQUUsT0FBTyxFQUFFLFFBQVEsRUFBRSxTQUFRLEVBQUUsUUFBUyxFQUFFLE1BQU0sRUFBRTtnQkFDakQsU0FBVTs7dUJBQWxCOzs7ZUFDTjs7O3FCQUVKLHlCQUFZOzs7O2FBRUosSUFBSyxPQUFJLEtBQUs7O2lCQUNBLEtBQUMsVUFBVSxLQUFLLElBQUUsR0FBSSxLQUFLOzt1QkFBdkM7OztlQUNOOzs7cUJBRUosc0JBQVMsTUFBSzs7OztZQUVGLEtBQUssU0FBUSxHQUFHOzttQkFBdEI7O1FBQ0YsOEJBQVEsS0FBQyxLQUFLLDJCQUFPLEtBQUksTUFBTSxNQUFNLEtBQUssT0FBSyx5QkFBSztlQUNwRCxXQUFLLEtBQUssWUFBTSxHQUFHLG1CQUFILEdBQUc7OztxQkFFdkIsd0JBQVc7O2VBQUssS0FBQyxTQUFTLEtBQUssRUFBRSxPQUFPLEtBQUssS0FBTSxJQUFJLEVBQUUsT0FBTyxLQUFLLE1BQUksR0FBSSxFQUFFLE9BQU87OztxQkFFdEYsdUJBQVU7O2VBQUssYUFBTyxFQUFFLE1BQVMsTUFBTSxlQUFjLEVBQUUsUUFBUSxFQUFFLFNBQVMsRUFBRTs7O3FCQUU1RSx5QkFBWTs7OztZQUVHLEVBQUUsT0FBTyxLQUFLLFdBQVU7O21CQUFqQzs7UUFDRixJQUFJLEVBQUUsT0FBTyxLQUFLO3NCQUNsQixFQUFFLE1BQVMsTUFBTSxlQUFjLEVBQUUsUUFBUSxFQUFFOzs7cUJBRS9DLHlCQUFZLE1BQUs7O2NBRUosWUFBQSxFQUFHLHdCQUFjLEtBQUMsU0FBUzs7OztZQUMvQixZQUFZLE1BQU0sU0FBUSxFQUFFLE9BQU8sS0FBSyxRQUFRLEtBQUMsVUFBVSxLQUFNOzs7O3FCQUM1RCxFQUFLLEtBQUMsVUFBUyxLQUFDLFdBQVc7Ozs7ZUFDckMsS0FBQyx3QkFBd0IsS0FBQyxRQUFRLGFBQWEsTUFBTyxZQUFZLFVBQVMsS0FBQyxVQUFVLFFBQU0sSUFBSSxFQUFFLE9BQU87OztxQkFlN0csbUJBQU0sTUFBSyxRQUFPOzs7O3NCQUVIOzs7O1FBRVgsS0FBQyxVQUFVLE9BQU87UUFFbEI7ZUFFTSxPQUFPOztZQUVULFlBQVksT0FBTztZQUVuQixNQUFNLE9BQU87WUFFYjs7d0JBQWlCLEtBQUM7O3lCQUVkOytCQUFjLEdBQUc7O3lCQUNqQjt5QkFDQTt5QkFBSzt5QkFDTDsrQkFBYyxJQUFJLFNBQVE7O3lCQUMxQjsrQkFBYyxJQUFJLFNBQVE7O3lCQUMxQjtzQ0FBYyxJQUFJLE1BQVMsSUFBSSxLQUFLLEtBQUssTUFBTSxNQUFNLElBQUksSUFBSSxJQUFJLElBQUksSUFBSTs7eUJBQ3pFOytCQUFjLElBQUksU0FBUTs7eUJBQzFCOytCQUFjLElBQUksU0FBUTs7eUJBQzFCO3NDQUFjLElBQUksTUFBUyxJQUFJLElBQUksT0FBTzs7eUJBQzFDOytCQUFjLElBQUksU0FBUTs7eUJBQzFCO3NDQUFjLElBQUksS0FBUTs7eUJBQzFCOytCQUFjLElBQUksU0FBUSxRQUFTLElBQUksU0FBUTs7OytCQUNqQzs7OztnQkFFZjs7Z0JBQ0MsS0FBQyx1QkFBdUIsSUFBSSxxQkFBcUIsS0FBQztnQkFDbEQ7O2dCQUVELFFBQVMsSUFBSSxTQUFRLFFBQVMsSUFBSSxTQUFROztnQkFDekMsS0FBQyx1QkFBdUIsSUFBSSxnQkFBZ0I7Z0JBQzVDOztnQkFFRCxJQUFJLFNBQVE7OzJCQUVSLE1BQVMsS0FBSTs7b0JBQ1osS0FBQyxtQ0FBbUM7b0JBQ3BDOztnQkFFSixRQUFRLE9BQU87Z0JBRWYsS0FBQyw4QkFBOEIsY0FBYztnQkFFN0MsVUFBVTtnQkFDVixZQUFZLEtBQUMsS0FBSyxRQUFRLE1BQU07Z0JBRWhDLEtBQUssR0FBRyxPQUFPO29CQUVaLE1BQU0sT0FBTzs7b0JBQ1osS0FBQyxLQUFLLHlDQUF5QyxNQUFNLE9BQU87d0JBQ0ssS0FBQzs7d0JBQWxFLE1BQU0sT0FBTywwQ0FBMEM7OzJCQUNqRCxNQUFNLE9BQU87O3dCQUNmLE9BQU8sUUFBUSxNQUFNLE9BQU87O3dCQUNxQyxLQUFDOzt3QkFBdEUsTUFBTSxPQUFPLDhDQUE4Qzs7O3FCQUU1RCxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROztvQkFDbEIsS0FBQyxLQUFLO29CQUNOLE9BQU87b0JBQ1A7OzBCQUVJLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVEsU0FBUyxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROztvQkFDbkQsS0FBQyxhQUFhLDRDQUE0QztvQkFDMUQsT0FBTztvQkFDUDs7Z0JBRUosS0FBQyxLQUFLO2dCQUNOOzt1QkFFRCxJQUFJLE1BQVMsSUFBSSxJQUFJOzsyQkFDakIsSUFBTyxLQUFDLGlCQUFTLFFBQVcsS0FBQzs7b0JBQzVCLEtBQUMsc0JBQXNCLElBQUk7b0JBQzNCOztnQkFDSixLQUFDLFFBQVEsNkJBQTRCLElBQUk7O3VCQUMxQyxJQUFJLE1BQVMsS0FBSSxVQUFVLFNBQVE7O2dCQUFhLEtBQUMsS0FBSztnQkFBd0I7O2dCQUM5RSxJQUFJLFNBQVE7O2dCQUVYLEtBQUMsS0FBSyxnQkFBZ0IsS0FBSyxJQUFJLEtBQUM7b0JBRTdCLEtBQUMsdUJBQWEsUUFBUSxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROztvQkFDeEMsS0FBQyxhQUFhLHFCQUFxQjtvQkFDbkM7O29CQUVEOztvQkFDQyxLQUFDLEtBQUssb0JBQW9COytCQUN2QixLQUFDLG9CQUFjLFFBQVEsUUFBUSxVQUFVLE9BQU8sYUFBWSxTQUFROzt3QkFDbkUsS0FBQywyQkFBMkIsWUFBWSxLQUFDOzs7O3dCQUV6QyxLQUFDLG1DQUFtQyxRQUFROztvQkFDaEQ7O2dCQUVKLEtBQUssS0FBQyxhQUFhLHdCQUF3QjtxQkFFeEMsT0FBTyxhQUFQLE9BQU8sR0FBSSxzQkFBUSxRQUFRLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVE7O3dCQUNPLEtBQUM7O3dCQUFyRCxZQUFJLHNDQUFzQyxLQUFDOztvQkFDM0MsR0FBRyxLQUFLLEtBQUMsS0FBSyxHQUFHLE1BQU07O2dCQUUzQixLQUFDLEtBQUs7Z0JBQ047O2dCQUVELElBQUksU0FBUTs7MkJBQ1IsS0FBQyxvQkFBYzs7b0JBQ2QsS0FBQyxLQUFLO29CQUNOLE9BQU87eUJBQ0osT0FBTyxhQUFQLE9BQU8sR0FBSSxzQkFBUTs7d0JBQ2xCLEtBQUMsS0FBSzt3QkFDTixTQUFTLE9BQU8sUUFBUTs7b0JBQzVCOzs7Z0JBRUwsSUFBSSxTQUFRLFFBQVksR0FBRyxVQUFXLE9BQU8sTUFBTyxPQUFPLEdBQUcsU0FBUSxRQUFTLE9BQU8sR0FBRyxTQUFROztnQkFDaEcsS0FBQyxRQUFRLGlDQUFnQyxJQUFJOztnQkFFOUMsSUFBSSxTQUFRLFFBQVEsT0FBTyxhQUFQLE9BQU8sR0FBSSxzQkFBUTs7Z0JBQ3RDLEtBQUMsS0FBSztnQkFDTixPQUFPO2dCQUNQOztZQUVKLFVBQVUsS0FBQztZQUNYLEtBQUMsVUFBVTtZQUNYLElBQUksS0FBQyxJQUFJO1lBQ1QsS0FBQyxVQUFVO1lBRVgsTUFBTSxZQUFZOzRCQUVWLE9BQU8sYUFBUCxPQUFPLEdBQUksbUJBQVMsS0FBSyxNQUFNLGFBQy9CLEtBQUMsWUFBWSxvQkFDYixLQUFDLG9CQUFrQixRQUFRLFVBQVUsVUFDckMsSUFBSSxTQUFRLE9BQU8sR0FBRzs7Z0JBRTFCLEtBQUMsYUFBYSxPQUFPLEdBQUcsV0FBWSxFQUFFLEtBQUM7d0JBQ2hDLE9BQU8sR0FBRzs7eUJBQ2I7d0JBQVUsSUFBSSxLQUFDLE9BQVUsRUFBRSxPQUFPLFFBQVE7O3lCQUMxQzt3QkFBVSxJQUFJLEtBQUMsUUFBVSxFQUFFLE9BQU8sUUFBUTs7eUJBQzFDO3dCQUFVLElBQUksS0FBQyxVQUFVLEVBQUUsT0FBTyxRQUFROzs7OztnQkFFekIsR0FBRzs7Z0JBQTVCLEtBQUMsV0FBVyxnQkFBUTs7aUJBRWpCLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVE7OzJCQUNmLEtBQUMsb0JBQWMsUUFBUTs7b0JBQ3RCLEdBQUcsS0FBSztvQkFDUjs7OztvQkFFQSxJQUFJLEtBQUMsUUFBUSxFQUFFOzs7WUFFdkIsR0FBRyxLQUFLO3lCQUVBLE9BQU8sYUFBUCxPQUFPLEdBQUksbUJBQVMsS0FBSSxPQUFNLE1BQUssYUFDbkMsT0FBTyxHQUFHLE1BQU0sSUFBSSxPQUNwQixHQUFHLFdBQ0MsV0FDSixJQUFJLFNBQVEsT0FBTyxHQUFHOztnQkFFMUIsS0FBQyxLQUFLO2dCQUNOOztpQkFFRCxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROzs2QkFDZixLQUFDLG9CQUFrQixRQUFRLE9BQU87O29CQUNqQyxLQUFDLEtBQUssbUJBQW1CLEtBQUM7b0JBQzFCLFFBQVEsT0FBTzs7OztvQkFFZixLQUFDLEtBQUssc0JBQXNCLEtBQUM7b0JBQzdCOzs7Z0JBRUwsY0FBYSxPQUFPOztnQkFDbkIsS0FBQyxLQUFLLHlCQUF5QjtnQkFDL0I7OztRQUVSLEtBQUMsU0FBUyxPQUFPO2VBRWpCOzs7cUJBWUosa0JBQUs7Ozs7c0JBRVU7Ozs7UUFFWCxNQUFNLE9BQU87WUFFWSxLQUFDOztZQUExQixZQUFJLE9BQUcsUUFBRyxjQUFBLElBQUs7O21CQUVaLElBQUksTUFBUyxVQUFVLEtBQUssUUFBUSxRQUFRLE9BQU8sU0FBUyxRQUFRLGdCQUFtQixLQUFDOztZQUV2RixNQUFNLE9BQU87WUFFYixTQUFZLE9BQU8sSUFBSSxTQUFRLGVBQVEsSUFBSSxNQUFTLElBQUksSUFBSSxJQUFJLElBQUk7Z0JBRWpFLE9BQVEsSUFBSSxTQUFRLFFBQVEsSUFBSTs7Z0JBQy9CLFFBQVE7O2dCQUVULGdCQUFVLElBQUksTUFBUyxJQUFJLElBQUksVUFBUyxjQUFBLElBQUssc0JBQVE7O2dCQUNwRCxLQUFDLFFBQVEsaUNBQWdDLElBQUk7O2dCQUU5Qzs7MkJBQ0ksSUFBSSxNQUFTLFFBQVEsWUFBWSxJQUFJLFNBQVE7O29CQUM1QyxLQUFDLGVBQWU7O29CQUNqQixJQUFJLFVBQVUsSUFBSTs7b0JBQ2pCLEtBQUMsUUFBUSxHQUFFLElBQUk7OzJCQUNoQixJQUFJLE1BQVMsS0FBSzs7b0JBQ2pCLEtBQUMsV0FBVyxJQUFJLDJDQUEwQyxJQUFJOzsyQkFDL0QsSUFBSSxLQUFRLHdCQUFvQixJQUFJLE1BQVMsTUFBTSxNQUFNLGNBQWMsS0FBQyx1QkFBYTs7b0JBQ3BGLEtBQUMsV0FBVyxJQUFJLG1DQUFrQyxJQUFJOzsyQkFDdkQsSUFBSSxLQUFRLHFCQUFhLElBQUksS0FBUSxzQkFBYyxJQUFJLEtBQVE7OzBCQUN0RCxJQUFJLFNBQVEsU0FBVSxLQUFDOzt3QkFDM0IsS0FBQyxXQUFXLElBQUksOEJBQTZCLElBQUk7Ozs7O1FBRWpFLEtBQUMsaUJBQWlCLElBQUksT0FBTzttQkFDMUIsSUFBSSxNQUFTLE1BQU0sSUFBSSxJQUFJOztZQUFPLEtBQUMsaUJBQWlCLE9BQU8sR0FBRyxPQUFPOztZQUVyRSxJQUFJLFNBQVE7O1lBQ1gsS0FBQyxRQUFRLHFDQUFvQyxJQUFJOztRQUVyRCxLQUFDLFVBQVUsSUFBSTtZQUNZLElBQUksU0FBUTs7WUFBdkMsS0FBQyxZQUFZLElBQUk7O1lBRWQsSUFBSSxTQUFRLFVBQVcsS0FBQyx1QkFBYSxVQUFjLEtBQUM7O1lBQ25ELEtBQUMsUUFBUSw4QkFBNkIsSUFBSTs7WUFFM0MsSUFBSSxTQUFRLFNBQVksS0FBQyw2QkFBRCxLQUFDLG1CQUFXLFdBQVcsc0JBQVUsS0FBQyxjQUFjOzttQkFDckUsS0FBQyxTQUFTLElBQUk7O2dCQUViLElBQUk7O2lCQUVQO3VCQUFnQixLQUFDLFFBQVEsa0NBQWlDLElBQUk7O2lCQUM5RDt1QkFBZ0IsS0FBQyxRQUFRLCtCQUE4QixJQUFJOztpQkFDM0Q7dUJBQWdCLEtBQUMsUUFBUSw4QkFBNkIsSUFBSTs7aUJBQzFEO3VCQUFnQixLQUFDLFFBQVEsSUFBSzs7aUJBQzlCOzhCQUNtQixPQUFPLGFBQVAsT0FBTyxHQUFJLGtCQUFZOzt3QkFFbkIsSUFBSSxTQUFROzs2QkFDUixPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROzs0QkFDbEIsSUFBSSxPQUFPO21DQUNULEtBQUMsS0FBSyxJQUFLOzt5Q0FDVCxPQUFPLGFBQVAsT0FBTyxHQUFJLGtCQUFROzs0QkFDdkI7Ozs0QkFFRCxJQUFJOzs2QkFDUDs0QkFBYSxLQUFDLFlBQVk7bUNBQU8sS0FBQyxPQUFPLElBQUk7OzZCQUM3Qzs2QkFBUTs0QkFBYSxLQUFDLFVBQVUsSUFBSTs7NkJBQ3BDO21DQUFlLEtBQUMsT0FBUyxJQUFJOzs2QkFDN0I7bUNBQWUsS0FBQyxNQUFTLElBQUk7OzZCQUM3QjttQ0FBZSxLQUFDLFNBQVMsSUFBSTs7NkJBQzdCO21DQUFlLEtBQUMsTUFBUyxJQUFJOzs2QkFDN0I7bUNBQWUsS0FBQyxPQUFTLElBQUk7OzZCQUM3QjttQ0FBZSxLQUFDLE9BQVMsSUFBSTs7NkJBQzdCO21DQUFlLEtBQUMsTUFBUyxJQUFJOzs2QkFDN0I7bUNBQWUsS0FBQyxLQUFTLElBQUk7OzZCQUM3QjttQ0FBZSxLQUFDLElBQVMsSUFBSTs7NkJBQzdCO21DQUFlLEtBQUMsSUFBUyxJQUFJOzs2QkFDN0I7bUNBQWUsS0FBQyxJQUFTLElBQUk7OzZCQUM3Qjt5Q0FDTyxLQUFDLG9CQUFrQjs7b0NBQ0csS0FBQyxNQUFNOztvQ0FBNUIsS0FBQyxLQUFLLEtBQUssS0FBQzs7dUNBQ1YsS0FBQyxHQUFHLElBQUk7Ozs7Ozs7O3dCQUNyQixJQUFJOztxQkFDTDsyQkFBUSxLQUFDLE1BQU0sSUFBSTs7cUJBQ25CO3FCQUFLO3FCQUFLO3FCQUFNO2lDQUNULEtBQUMsb0JBQWtCOzsrQkFDaEIsS0FBQyxLQUFLLEtBQUssSUFBSTs7Ozs7OzthQUU3QyxJQUFJLFNBQVEsU0FBUyxJQUFJLFNBQVEsZ0JBQVUsSUFBSSxLQUFROztZQUN2RCxPQUFNLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVEsUUFBUyxJQUFJLFNBQVEsb0JBQWEsSUFBSSxLQUFRO2lCQUNoRTs7Z0JBQ0gsS0FBQyxXQUFXLElBQUksc0NBQXFDLElBQUk7OztRQUVqRSxNQUFNLE9BQU87WUFFVixJQUFJLFNBQVEsVUFBYSxjQUFBLElBQUssc0JBQVEsUUFBUSxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROztZQUNoRSxLQUFDLFFBQVEsK0JBQThCLElBQUk7O21CQUs1QyxJQUFJLE1BQVMsSUFBSTs7WUFDaEIsS0FBQyxXQUFXLElBQUkscUNBQW9DLElBQUk7O1FBRTVELEtBQUMsVUFBVSxpQkFBTSxJQUFJLDJCQUFPLElBQUk7WUFFN0IsSUFBSSxTQUFRLG9CQUFZLE9BQWMsS0FBQzs7Z0JBRW5DLEtBQUMsdUJBQWEsT0FBUSxLQUFDLDBCQUFhLFdBQ3BDLEtBQUMsdUJBQWEsVUFBYyxLQUFDLGVBQzdCLEtBQUMsdUJBQWEsT0FBUSxLQUFDLDBCQUFhLGdCQUFZLFFBQVcsS0FBQzs7b0JBRXhELEtBQUMsVUFBVTs7b0JBRVYsUUFBUSxLQUFDLGtCQUFrQixJQUFLO29CQUNoQyxLQUFDLFNBQVMsaUJBQU0sSUFBSSwyQkFBTyxJQUFJOzJCQUM3QixLQUFDLElBQUksTUFBTzs7OztRQUUxQixJQUFJO2VBQ0UsT0FBTzs7WUFFVCxZQUFZLE9BQU87WUFFbkIsSUFBSSxLQUFDLElBQUksRUFBRTtnQkFFVSxLQUFDOztnQkFBdEIsTUFBTSxJQUFJLE1BQU07O1lBRWhCLElBQUksS0FBQyxJQUFJLEVBQUU7Z0JBRVUsS0FBQzs7Z0JBQXRCLE1BQU0sSUFBSSxNQUFNOzt3QkFFYixPQUFPLGFBQVAsT0FBTyxHQUFJLGtCQUFROztnQkFDbEIsS0FBQyxLQUFLLGtCQUFpQixPQUFPLGFBQVAsT0FBTyxHQUFJO2dCQUNsQzs7Z0JBRUQsY0FBYSxPQUFPOzs0QkFFaEIsT0FBTyxhQUFQLE9BQU8sR0FBSSxrQkFBUTs7K0JBQ2YsS0FBQyxvQkFBYzs7d0JBQ2QsS0FBQyxLQUFLO3dCQUNOOzt5QkFFRCxLQUFDLDZCQUFELEtBQUMsbUJBQVcsV0FBVzs7d0JBQ3RCLEtBQUMsS0FBSzt3QkFDTjs7a0NBRUssS0FBQyxvQkFBZ0IsT0FBTzs7d0JBQzdCLEtBQUMsUUFBUSxnQ0FBK0IsSUFBSTs7b0JBRWhELEtBQUMsS0FBSztvQkFDTixPQUFPOztxQkFFUixPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROzt5QkFDZixPQUFPLEdBQUcsT0FBTyxhQUFqQixPQUFPLEdBQUcsT0FBTyxHQUFJLHNCQUFROzt3QkFDNUIsS0FBQyxLQUFLO3dCQUNOLEtBQUMsS0FBSyxjQUFjLE9BQU8sR0FBRyxPQUFPLEdBQUc7d0JBQ3hDLFFBQVEsT0FBTzt3QkFDZixJQUFJLEtBQUMsS0FBSyxFQUFFLE1BQU07NEJBQ2YsTUFBTSxPQUFPOzs0QkFDWixLQUFDLEtBQUssNkJBQTZCLE1BQU0sT0FBTyxLQUFDOzRCQUNqRCxTQUFTLE1BQU07NEJBQ2Y7O3dCQUNKOzs7cUJBRUwsT0FBTyxhQUFQLE9BQU8sR0FBSSxzQkFBUTs7eUJBQ2YsT0FBTyxhQUFQLE9BQU8sR0FBSSxzQkFBUTs7Z0RBQ0gsT0FBTyxhQUFQLE9BQU8sR0FBSSxtQkFBUyxLQUFDOzs0QkFDaEMsS0FBQyxLQUFLOzRCQUNOOzt3QkFDSixLQUFDLEtBQUs7d0JBQ04sS0FBQyxhQUFhLGlDQUFpQzt3QkFDL0M7OztnQkFFUixLQUFDLEtBQUssZ0NBQWdDLEtBQUM7Z0JBQ3ZDOzs7WUFFcUQsS0FBQzs7WUFBOUQsTUFBTSxzQkFBb0IsS0FBQyxVQUFZLFNBQVksS0FBSzs7YUFFckQsS0FBQyw2QkFBRCxLQUFDLG1CQUFXLFdBQVc7O1lBQ3RCLEtBQUMsb0JBQW9CLEtBQUM7WUFDdEIsS0FBQyxJQUFJLEtBQUM7O1FBRVYsS0FBQyxTQUFTLGlCQUFNLElBQUksMkJBQU8sSUFBSTtlQUMvQjs7O3FCQWNKLGtCQUFLLEdBQUU7Ozs7UUFFSCxLQUFDLFVBQVUsTUFBTTtlQUVYLE1BQU0sT0FBTzs7WUFFZixZQUFZLE9BQU87aUJBRVo7O2dCQUNILEtBQUMsUUFBUSxrQ0FBaUMsSUFBSTs7WUFFbEQsWUFBWSxNQUFNLFlBQVksSUFBSSxRQUFPLElBQUksT0FBUSxJQUFJLFNBQVEsSUFBSTtZQUNyRSxVQUFhO3VCQUVWLElBQUksS0FBUSxnQkFBUyxFQUFFLEtBQVEsS0FBQyxLQUFLOztnQkFDcEM7O2dCQUVELElBQUksU0FBUTs7Z0JBQVMsS0FBQyxLQUFLO2dCQUFtQjs7Z0JBRTlDLEtBQUMsdUJBQWEsVUFBVyxJQUFJLFNBQVE7O2dCQUFVLEtBQUMsS0FBSztnQkFBc0I7O2dCQUcxRSxJQUFJLFNBQVEsY0FBUSxLQUFDLG9CQUFjOztvQkFFb0IsS0FBQzs7b0JBQXBELE1BQU0sT0FBTyxzQkFBc0I7O2dCQUNuQyxJQUFJLEtBQUMsT0FBTyxFQUFFO2dCQUNkOztxQkFFSixJQUFJLFNBQVEsUUFBUyxzQkFBYSxJQUFXLEtBQUM7O29CQUV2QyxLQUFDLHVCQUFhOztvQkFDYixLQUFDLEtBQUssc0NBQXNDO3dCQUMyQixLQUFDOzt3QkFBeEUsTUFBTSxPQUFPLDBDQUEwQzs7b0JBQ3ZELElBQUksS0FBQyxPQUFPLEVBQUU7Ozs7b0JBRWQsS0FBQyxLQUFLLGtDQUFrQztvQkFDeEMsSUFBSSxLQUFDLE9BQU8sRUFBRTs7O3FCQUV0QixJQUFJLFNBQVEsUUFBUyxLQUFDLHVCQUFhOztnQkFFL0IsS0FBQyxLQUFLLFNBQVMsRUFBRTtnQkFDakIsSUFBSSxLQUFDLE9BQU8sRUFBRTs7c0JBRWxCLEVBQUU7O29CQUdNLEVBQUUsU0FBUTs7b0JBQVEsSUFBSSxLQUFDLE1BQU8sRUFBRTs7eUJBQ2hDLEVBQUUsU0FBUTs7b0JBQVEsSUFBSSxLQUFDLE9BQU8sRUFBRTs7eUJBQ2hDLEVBQUUsU0FBUTs7b0JBQVEsSUFBSSxLQUFDLE1BQU8sRUFBRTs7Z0NBQ2hDLEVBQUUsTUFBUyxxQkFBWSxJQUFJLE1BQWEsa0JBQVMsSUFBSSxNQUFTLEtBQUssS0FBSyxJQUFJLElBQUksSUFBSTs7b0JBQVUsSUFBSSxLQUFDLFVBQVUsS0FBTSxFQUFHOzt5QkFDdEgsRUFBRSxTQUFRLE9BQVEsRUFBRSxTQUFROztvQkFBTyxJQUFJLEtBQUMsVUFBVSxLQUFNLEVBQUc7O2dDQUMzRCxFQUFFLE1BQVMsU0FBUSxNQUFLLFFBQU8sUUFBTyxPQUFNLE9BQU0sdUJBQWMsSUFBSSxNQUFhLEtBQUksb0JBQVUsSUFBSSxLQUFZOztvQkFBVyxJQUFJLEtBQUMsVUFBVSxLQUFNLEVBQUc7O2dDQUNsSixFQUFFLE1BQVMsUUFBTyxZQUFZLEVBQUUsU0FBUTs7d0JBQ2pDLEtBQUMsaUJBQWlCLEVBQUUsSUFBSzs7d0JBQ3hCLElBQUksS0FBQyxVQUFVLEtBQU0sRUFBRzs7Ozt3QkFFeEIsS0FBQyxlQUFlOzs7Z0NBQ3hCLEVBQUUsTUFBUyxLQUFJLFVBQVU7O29CQUNyQixLQUFDLEtBQUs7b0JBQ04sSUFBSSxLQUFDLFVBQVUsS0FBSyxFQUFFOztnQ0FDMUIsRUFBRSxNQUFTLEtBQUksVUFBVSxFQUFFLFNBQVEsU0FBVSxJQUFJLFNBQVEsU0FBUyxJQUFJLFNBQVE7O29CQUMxRSxLQUFDLFdBQVcsRUFBRSxzQ0FBcUMsSUFBSTs7Z0NBQzNELEVBQUUsTUFBUyxJQUFHLFNBQVM7O3dCQUNoQixJQUFJLFNBQVE7O3dCQUNYLEtBQUMsS0FBSzs0QkFDSCxFQUFFLFNBQVE7OzRCQUNULElBQUksT0FBTyxNQUFNLElBQUk7NEJBQ3JCLElBQUksT0FBTzs7d0JBQ2YsSUFBSSxPQUFPOzs7O3dCQUVYLEtBQUMsS0FBSzt3QkFDTixJQUFJLEtBQUMsVUFBVSxLQUFLLEVBQUU7OztnQ0FDOUIsRUFBRSxNQUFTLElBQUcsU0FBUyxFQUFFLFNBQVEsaUJBQVMsS0FBQyxvQkFBa0IsT0FBTzs7b0JBQ2hFLEtBQUMsS0FBSztvQkFDTixJQUFJLEtBQUMsVUFBVSxLQUFLLEVBQUU7O2dDQUMxQixJQUFJLE1BQVMsS0FBSSxVQUFVOztpQ0FDcEIsRUFBRSxNQUFhOzt3QkFDZCxLQUFDLFdBQVcsSUFBSSwyQ0FBMEMsSUFBSTs7b0JBQ2xFLEtBQUMsZUFBZSxJQUFJLE9BQU87b0JBQzNCLElBQUksS0FBQyxVQUFVLEVBQUUsT0FBTzs7Ozt3QkFFOEMsS0FBQzs7d0JBQXZFLE1BQU0seUNBQXlDLEtBQUMsY0FBYzs7b0JBQzlEOzs7OzsyQkFLSixJQUFJLE1BQVMsS0FBSSxVQUFXOztvQkFBa0IsS0FBQyxhQUFhLEVBQUU7b0JBQUssS0FBQyxlQUFlLElBQUksT0FBTztvQkFBSSxJQUFJLEtBQUMsVUFBVSxFQUFFLE9BQU87b0JBQVU7O3lCQUNwSSxLQUFDLHVCQUFhLFVBQWMsSUFBSSxTQUFROztvQkFBTSxLQUFDLEtBQUs7b0JBQTRCOzt5QkFDaEYsS0FBQyx1QkFBYSxPQUFjLElBQUksU0FBUTs7b0JBQU0sS0FBQyxLQUFLO29CQUE0Qjs7eUJBQ2hGLEtBQUMsdUJBQWEsT0FBYyxJQUFJLFNBQVE7O29CQUFNLEtBQUMsS0FBSztvQkFBNEI7Ozs7d0JBRXJCLEtBQUM7O3dCQUF4RCxNQUFNLGdDQUFnQyxLQUFDLFdBQVc7O3dCQUNKLEtBQUM7O3dCQUEvQyxNQUFNLE9BQU8sMEJBQTBCOztvQkFDdkM7OztnQkFFYixjQUFhLE9BQU87O2dCQUNuQixLQUFDLEtBQUs7Z0JBQ047OztvQkFFYSxZQUFBLEVBQUcsbUJBQVMsUUFBTyxZQUFZLEVBQUUsU0FBUTs7WUFBOUQsS0FBQyxlQUFlOztRQUVoQixLQUFDLFNBQVMsTUFBTTtlQUNoQjs7O3FCQUlKLCtCQUFrQixJQUFHLEtBQUk7O1lBRUE7O21CQUFuQixJQUFJLFNBQVE7O21CQUNILElBQUksTUFBUyxLQUFLLEtBQUssY0FBZ0IsSUFBSTs7bUJBQXBEOzttQkFDUyxJQUFJLEtBQUssR0FBTTs7bUJBQXhCOzt3QkFDRixJQUFJLE1BQWEsS0FBSyxLQUFLLEtBQUssT0FBTyxPQUFPLE1BQU0sUUFBUSxPQUFPLElBQUk7OztxQkFFM0UsNkJBQWdCOztlQUVaLEtBQUMsWUFBWSxJQUFJLHlCQUF5QixJQUFJLG1CQUFrQixJQUFJLFNBQVEsVUFBVSxJQUFJLG9DQUFrQyxJQUFJOzs7cUJBV3BJLGtCQUFLLEdBQUU7Ozs7UUFFSCxLQUFDLFVBQVUsTUFBTTtlQUVYLE1BQU0sT0FBTzs7WUFFZixZQUFZLE9BQU87aUJBRVo7O2dCQUNILEtBQUMsUUFBUSxtQ0FBa0MsSUFBSTs7WUFFbkQsTUFBTSxZQUFhO1lBQ25CLE1BQU0sYUFBYTtZQUNuQixXQUFXLElBQUksUUFBTyxJQUFJLE9BQVEsSUFBSSxTQUFRLElBQUk7WUFDbEQsVUFBYTtZQUViOzt3QkFBVyxLQUFDOzt5QkFDUjsrQkFBTSxJQUFJLFNBQVE7O3lCQUNsQjsrQkFBTSxJQUFJLFNBQVE7Ozs7O2dCQUViOztnQkFBVDs7Z0JBRUcsRUFBRSxTQUFRLE9BQVEsbUJBQWEsT0FBTyxHQUFHLE1BQVMsTUFBSyxVQUFTOztnQkFDL0QsSUFBSSxLQUFDLEtBQUssRUFBRTtnQkFDWjs7Z0JBRUQsRUFBRSxTQUFRLGNBQVEsSUFBSSxNQUFTLE9BQU87O2dCQUNyQyxJQUFJLEtBQUMsUUFBUSxFQUFFO2dCQUNmOztnQkFFRCxFQUFFLFNBQVEsT0FBUSxJQUFJLFNBQVE7O2dCQUM3QixJQUFJLEtBQUMsS0FBSyxFQUFFO2dCQUNaOzt1QkFHQSxJQUFJLE1BQVMsS0FBSyxVQUFVLFVBQVcsRUFBRSxTQUFRLFlBQWUsT0FBTyxhQUFQLE9BQU8sR0FBSSxzQkFBUSxJQUFJLFFBQVMsT0FBTyxHQUFHLFFBQU8sSUFBSSxNQUFNOztnQkFDdkgsS0FBQyxXQUFXLElBQUksc0NBQXFDLElBQUk7Z0JBQ3pEOztxQkFDSixJQUFJLFNBQVE7O2dCQUFTLElBQUksS0FBQyxLQUFLLEVBQUU7O3FCQUNqQyxJQUFJLFNBQVE7O2dCQUFXLElBQUksS0FBQyxPQUFPLEVBQUU7O3FCQUNyQyxJQUFJLFNBQVEsWUFBZSxLQUFDLDZCQUFELEtBQUMsbUJBQVcsV0FBVyxzQkFBVSxLQUFDLHVCQUFhLGdCQUFRLE9BQWMsS0FBQzs7Z0JBQVEsSUFBSSxLQUFDLE1BQU0sRUFBRTs7cUJBQ3RILElBQUksU0FBUTs7Z0JBQVMsSUFBSSxLQUFDLEtBQUssRUFBRTs7cUJBQ2pDLElBQUksU0FBUTs7b0JBRUw7O29CQUVDLElBQUksS0FBQyxPQUFPLEVBQUU7Ozs7b0JBSWQsSUFBSSxLQUFDLE9BQU8sRUFBRTs7O3FCQUV0QixJQUFJLFNBQVEsT0FBUSxFQUFFOztnQkFFbEIsSUFBSSxLQUFDLFVBQVUsRUFBRSxPQUFPOztzQkFFeEIsSUFBSSxTQUFRLGlCQUNaLElBQUksTUFBYSxLQUFLLEtBQUssSUFBSSxJQUFJLE1BQU0sT0FBTyxNQUFNLFFBQVEsUUFBUSxTQUFTLE9BQU8sdUJBQ3RGLEVBQUUsTUFBYSxJQUFJLG1CQUNuQixPQUFjLEtBQUM7OzJCQUdYLEtBQUMsb0JBQWMsTUFBTSxVQUFVOztvQkFDM0IsS0FBQyxvQkFBb0IsS0FBQyxxQkFBWSxFQUFFO29CQUNwQzs7eUJBQ0osSUFBSSxTQUFROztvQkFDUixLQUFDLEtBQUs7b0JBQ047Ozs7b0JBRUEsS0FBQyxLQUFLLG1CQUFtQixFQUFFO29CQUMzQixJQUFJLEtBQUMsVUFBVSxFQUFFLE9BQU8sUUFBUTs7OzZCQUV4QyxJQUFJLE1BQVMsSUFBSSxrQkFDakIsRUFBRSxNQUFhLElBQUksVUFDbkIsV0FBVyxPQUFPLGFBQVAsT0FBTyxHQUFJLG1CQUFNLElBQUksTUFBSSxJQUFJLEtBQUs7O2dCQUU3QyxLQUFDLEtBQUsscUJBQXFCLEVBQUc7Z0JBQzlCLElBQUksS0FBQyxVQUFVLEVBQUUsT0FBTyxRQUFROztxQkFFcEMsSUFBSSxTQUFRLFVBQVcsRUFBRTs7Z0JBQ3JCLEtBQUMsS0FBSyx1QkFBdUI7Z0JBQzdCLElBQUksS0FBQyxLQUFLLEVBQUUsT0FBTyxRQUFROztxQkFFL0IsSUFBSSxTQUFRLE9BQVE7O2dCQUNoQixLQUFDLEtBQUs7Z0JBQ04sSUFBSSxLQUFDLEtBQUssRUFBRTs7cUJBRWhCLElBQUksU0FBUSxPQUFRLGFBQWEsT0FBTyxhQUFQLE9BQU8sR0FBSSxzQkFBUTs7Z0JBQ2hELEtBQUMsS0FBSyxzQkFBc0I7Z0JBQzVCLElBQUksS0FBQyxNQUFNLEVBQUU7O3FCQUVqQixJQUFJLFNBQVEsVUFBVSxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROztnQkFFckMsS0FBSSxXQUNBLFNBQVMsT0FBTyxRQUNoQixJQUFJLEtBQUMsT0FBTyxFQUFFOztzQkFRbEIsV0FDQyxJQUFJLFNBQVEsSUFBSSxTQUFTLElBQUksTUFBTSxJQUFJLGdCQUFRLEtBQUMsb0JBQWtCLEtBQUksd0JBQ3ZFLE9BQWMsS0FBQyxZQUNkLElBQUksU0FBUSxRQUFRLEtBQUMsdUJBQWEsVUFBYyxFQUFFLG1CQUNuRCxJQUFXLEtBQUMsb0JBQ1osS0FBQyxvQkFBa0IsSUFBSSxPQUFPLGVBQzFCLEtBQUMsK0JBQ0osS0FBQyxvQkFBa0IsUUFBUSxXQUFTLElBQUksT0FBTyxJQUFJLFFBQVMsSUFBSSxNQUFNLElBQUksa0JBQzNFLElBQUksTUFBYSxPQUFPLE9BQU8sT0FBTyxRQUFRLFdBQVcsS0FBSyxLQUFLLE1BQU0sd0JBQ3hFLElBQUksTUFBYSxZQUFhLEtBQUMsWUFBWSxxQkFDNUMsSUFBSSxLQUFZLHdCQUNoQixJQUFJLE1BQWEsYUFDWixJQUFJLFNBQVEsWUFBWSxJQUFJLE9BQU8sYUFBWCxJQUFJLE9BQU8sR0FBSSxzQkFBUSxTQUNuRCxJQUFJLFNBQVEsZUFBUSxJQUFJLE1BQVMsS0FBSSxLQUFJLE9BQU0sTUFBSyxNQUFLLFNBQVEsT0FBTSxvQkFBWSxJQUFJLE1BQVMsSUFBRyxVQUFTLE9BQU8sYUFBUCxPQUFPLEdBQUkscUJBQU8sSUFBSSxNQUFJLE1BQVUsV0FBVyxJQUFJLE9BQU8sUUFDdkssS0FBQywwQkFBMEI7O2dCQUUzQixLQUFDLEtBQUssaUNBQWlDLEVBQUcsS0FBQztnQkFDM0MsS0FBQyxLQUFLLG1DQUFtQztnQkFDekMsS0FBQyxLQUFLLG1CQUFtQjtnQkFDekIsSUFBSSxLQUFDLEtBQUssRUFBRTtnQkFDWjs7NEJBRUosSUFBSSxNQUFTLElBQUksa0JBQVMsRUFBRSxNQUFhLElBQUk7O29CQUN0QyxXQUFXLE9BQU8sYUFBUCxPQUFPLEdBQUkscUJBQU8sSUFBSSxNQUFJLElBQUksS0FBSyxXQUFlLFdBQVcsSUFBSSxPQUFPOztvQkFDbEYsS0FBQyxLQUFLLG1DQUFtQyxFQUFFLElBQUksS0FBQztvQkFDaEQ7O2dCQUNKLEtBQUMsS0FBSyxzQkFBc0IsRUFBRTtnQkFDOUIsSUFBSSxLQUFDLFVBQVUsRUFBRSxPQUFPLFFBQVE7Ozs7b0JBR3NDLEtBQUM7O29CQUF2RSxNQUFNLHlDQUF5QyxLQUFDLGNBQWM7O29CQUNKLEtBQUM7O29CQUEzRCxNQUFNLHNDQUFzQyxLQUFDLFFBQVE7O29CQUNsRCxJQUFJLFNBQVE7O3dCQUNQLEtBQUMsMEJBQTBCLE1BQzNCLEtBQUMsbUNBQ0QsSUFBSSxPQUFPLGFBQVgsSUFBSSxPQUFPLEdBQUksbUJBQWEsT0FBTyxPQUFPLG1CQUMxQyxLQUFDLG9CQUFrQixLQUFLLE9BQU8sTUFBTSxRQUFRLFNBQVMsT0FBTyxRQUFRLE1BQU0sUUFBUSxRQUFRLFdBQVcsTUFBTSxNQUFNLE9BQU8sT0FBTyxRQUFRLE9BQU8sUUFBUSxNQUFNOzt3QkFDekosS0FBQyxLQUFLLG1CQUFtQixLQUFDLE1BQU0sRUFBRTt3QkFDbEMsSUFBSSxLQUFDLEtBQUssRUFBRTs7O2dCQUt4Qjs7Z0JBRUwsY0FBYSxPQUFPOztnQkFFbkI7OztRQUVSLEtBQUMsU0FBUyxNQUFNO2VBQ2hCOzs7V0F2d0JQOzs7ZUF5d0JNIn0=
//# sourceURL=../../kode/kode/parse.kode
