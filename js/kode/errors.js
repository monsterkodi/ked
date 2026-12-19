var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var assignOps, closers, Errors, listContexts, listFuncs, listRules, nameable, needsLeft, needsPair, numberFuncs, wantsLeft, wantsOperand, wantsRight, wantsSlice

import utils from "./utils.js"
let firstLineCol = utils.firstLineCol
let lastLineCol = utils.lastLineCol
let negativeIndex = utils.negativeIndex
let containsAssert = utils.containsAssert
let reserved = utils.reserved

assignOps = ['=','+=','-=','*=','/=','%=','&=','|=','^=','?=','**=','<<=','>>=','>>>=']
needsLeft = ['*','/','%','^','&','|','<','>','=','==','and','or','**','<<','>>','>>>','<=','>=','!=','is','instanceof','eql','+=','-=','*=','/=','%=','&=','|=','^=','?=']
numberFuncs = ['floor','ceil','round','abs','random','int','float','min','max','clamp']
listFuncs = ['first','last']
wantsOperand = ['else','catch','finally','throw','super','extends','when','in','await','typeof']
nameable = ['await','enum','implements','interface','let','package','private','protected','public','static','yield']
wantsRight = ['+','-','~','not','new','delete']
wantsLeft = ['*','/','%','^','&','|','<','>','=','==']
wantsSlice = ['..','...']
needsPair = {'(':'parens is missing closing )','[':'array is missing closing ]','{':'curly is missing closing }',',':"missing expression after ','",'.':'missing property name',':':': is missing a key and a value','▴':'assert is missing what to assert','◯':'await is missing an operand','◆':'◆ is missing what it calls'}
closers = {'(':')','[':']','{':'}'}
listRules = ['(','[','{','◯rgs','object','for vals','args','class extends']
listContexts = ['[','{','(','args(','▸args']

function isName (tok)
{
    return _k_.in((tok != null ? tok.type : undefined),['var','keyword','op']) && /^[A-Za-z_$][\w$]*$/.test(tok.text)
}

Errors = (function ()
{
    function Errors (kode)
    {
        this.kode = kode
    
        this.verbose = this.kode.args.verbose
        this.debug = this.kode.args.debug
    }

    Errors.prototype["onError"] = function (msg, info)
    {
        return this.kode.onError(msg,info)
    }

    Errors.prototype["stack"] = function ()
    {
        return this.kode.parser.stack
    }

    Errors.prototype["srcText"] = function (from, to)
    {
        var line, _65_27_, _65_58_

        if (from.line !== to.line)
        {
            return ''
        }
        line = ((_65_58_=(((_65_27_=this.kode.text) != null ? _65_27_ : '')).split('\n')[from.line - 1]) != null ? _65_58_ : '')
        return line.slice(from.col, typeof to.col === 'number' ? to.col : -1)
    }

    Errors.prototype["start"] = function (block)
    {
        this.seps = []
        this.juxta = []
        this.chains = []
        return this.collectSeps(block.tokens)
    }

    Errors.prototype["finish"] = function ()
    {
        var p, tok

        var list = _k_.list(this.juxta)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            p = list[_a_]
            this.onError(`did you mean [${this.groupText(p)}]?`,{tok:p.parens.open})
        }
        if (!_k_.empty(this.chains))
        {
            tok = this.chains[0]
            return this.onError(`unexpected ${tok.text} after the value`,{tok:tok})
        }
    }

    Errors.prototype["leftover"] = function (tokens)
    {
        var t

        t = tokens[0]
        while (t && _k_.in(t.type,['nl','block']))
        {
            tokens = t.type === 'block' ? t.tokens.concat(tokens.slice(1)) : tokens.slice(1)
            t = tokens[0]
        }
        if (t)
        {
            return this.onError(`unexpected ${t.text}`,{tok:t})
        }
    }

    Errors.prototype["collectSeps"] = function (tokens)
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

    Errors.prototype["separated"] = function (a, b)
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

    Errors.prototype["juxtaposed"] = function (exps)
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

    Errors.prototype["group"] = function (p)
    {
        if (this.juxtaposed(p.parens.exps))
        {
            return this.juxta.push(p)
        }
    }

    Errors.prototype["groupText"] = function (p)
    {
        return this.srcText({line:p.parens.open.line,col:p.parens.open.col + 1},p.parens.close)
    }

    Errors.prototype["callable"] = function (e)
    {
        return e && (_k_.in(e.type,['var','keyword']) || e.prop || e.index || e.call)
    }

    Errors.prototype["plainGroup"] = function (e)
    {
        var x

        if (e.parens.exps.length !== 1)
        {
            return false
        }
        x = e.parens.exps[0]
        return _k_.in(x.type,['var','keyword']) || x.prop || x.index
    }

    Errors.prototype["chain"] = function (tok)
    {
        return this.onError(`unexpected ${tok.text} after the object`,{tok:tok})
    }

    Errors.prototype["chained"] = function (prev, e, rule)
    {
        if (_k_.in(rule,listRules) || _k_.in(this.stack().slice(-1)[0],listContexts))
        {
            return
        }
        if (lastLineCol(prev).line !== firstLineCol(e).line || this.separated(prev,e))
        {
            return
        }
        return this.chains.push(this.firstTok(e))
    }

    Errors.prototype["firstTok"] = function (e)
    {
        var best, n, todo, v

        best = null
        todo = [e]
        while (todo.length)
        {
            n = todo.pop()
            if (!n || typeof(n) !== 'object')
            {
                continue
            }
            if ((n.col != null) && (n.text != null))
            {
                if (!best || n.line < best.line || n.line === best.line && n.col < best.col)
                {
                    best = n
                }
                continue
            }
            var list = _k_.list(Object.values(n))
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                v = list[_a_]
                todo.push(v)
            }
        }
        return best
    }

    Errors.prototype["glued"] = function (prev, e)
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

    Errors.prototype["expStart"] = function (tok, tokens)
    {
        var alone, m, nxt, parser

        parser = this.kode.parser
        if (_k_.in(tok.type,['keyword','op','punct','paren','dots','assert','await','diamond']) && !parser.prefixOperand)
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
                    tok.bare = true
                }
                if (m = needsPair[tok.text])
                {
                    this.onError(m,{tok:tok})
                }
                if (_k_.in(tok.text,['++','--']))
                {
                    this.increment(null,tok)
                }
                if (_k_.in(tok.text,wantsRight) && !(_k_.in(tok.text,['not','new','delete']) && this.stack().slice(-1)[0] === ':'))
                {
                    this.onError(`${tok.text} is missing a right operand`,{tok:tok})
                }
                if (_k_.in(tok.text,wantsLeft) || _k_.in(tok.text,wantsSlice) || _k_.in(tok.text,wantsOperand))
                {
                    if (!(tok.text === '...' && parser.inParams()))
                    {
                        this.onError(`${tok.text} is missing an operand`,{tok:tok})
                    }
                }
            }
        }
        this.leftOperand(tok,tokens[0])
        if (_k_.in(tok.text,['not','+','-','~']))
        {
            this.leftOperand(tokens[0],tokens[1])
        }
        if (tok.type === 'spread')
        {
            this.onError("… goes after what it spreads (a…)",{tok:tok})
        }
        this.name(tok,tokens)
        if (tok.type === 'assert')
        {
            this.assert(tok,tokens)
        }
        if (tok.type === 'dots' && this.stack().slice(-1)[0] !== 'idx' && !parser.inParams())
        {
            return this.onError('range is missing the start',{tok:tok})
        }
    }

    Errors.prototype["expToken"] = function (tok, tokens)
    {
        var key, nxt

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
            return this.onError(`${tok.text} is missing what it goes with`,{tok:tok})
        }
    }

    Errors.prototype["reservedName"] = function (name)
    {
        if (_k_.in(name.text,reserved))
        {
            return this.onError(`${name.text} is a javascript reserved word`,{tok:name})
        }
    }

    Errors.prototype["destructKey"] = function (key, target)
    {
        if (!isName(key))
        {
            this.destructName(key)
        }
        if (target !== key && !isName(target))
        {
            this.destructName((target != null ? target : key))
        }
        return this.reservedName(target)
    }

    Errors.prototype["destructName"] = function (tok)
    {
        return this.onError("invalid object destructuring",{tok:tok})
    }

    Errors.prototype["objectValue"] = function (tokens)
    {
        if (this.unusableKey(tokens))
        {
            return this.onError("malformed object value",{tokens:tokens})
        }
    }

    Errors.prototype["unusableKey"] = function (tokens)
    {
        var t

        if (_k_.empty(tokens))
        {
            return false
        }
        t = tokens[0]
        if (t.type !== 'paren')
        {
            return false
        }
        if (_k_.in(t.text,[')',']','}']))
        {
            return false
        }
        if (this.arrowAhead(tokens))
        {
            return false
        }
        return true
    }

    Errors.prototype["arrowAhead"] = function (tokens)
    {
        var closed, depth, t

        depth = 0
        closed = false
        var list = _k_.list(tokens)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            t = list[_a_]
            if (_k_.in(t.type,['nl','block']))
            {
                return false
            }
            if (!closed)
            {
                if (_k_.in(t.text,['(','[','{']))
                {
                    depth++
                }
                else if (_k_.in(t.text,[')',']','}']))
                {
                    depth--
                    if (depth === 0)
                    {
                        closed = true
                    }
                }
                continue
            }
            return _k_.in(t.text,['->','=>','◯->','◯=>'])
        }
        return false
    }

    Errors.prototype["postfix"] = function (e, op, nxt)
    {
        this.increment(e,op)
        return this.bothSidesGlued(op,nxt)
    }

    Errors.prototype["increment"] = function (e, op)
    {
        if ((e != null ? e.type : undefined) !== 'var' && !((e != null ? e.prop : undefined) || (e != null ? e.index : undefined)))
        {
            return this.onError(`${op.text} is missing its variable`,{tok:op})
        }
    }

    Errors.prototype["unglued"] = function (op)
    {
        return this.onError(`${op.text} must be glued to its variable`,{tok:op})
    }

    Errors.prototype["bothSidesGlued"] = function (op, nxt)
    {
        if (nxt && _k_.in(nxt.type,['var','num']) && nxt.line === op.line && nxt.col === op.col + op.text.length)
        {
            return this.onError(`${op.text} can't be glued to both sides`,{tok:op})
        }
    }

    Errors.prototype["step"] = function (step)
    {
        if (this.zero(step))
        {
            return this.onError("'by' step can't be 0",firstLineCol(step))
        }
    }

    Errors.prototype["zero"] = function (e)
    {
        var _320_43_

        if ((e != null ? (_320_43_=e.operation) != null ? _320_43_.operator.text : undefined : undefined) === '-' && !e.operation.lhs)
        {
            e = e.operation.rhs
        }
        return (e != null ? e.type : undefined) === 'num' && Number(e.text) === 0
    }

    Errors.prototype["params"] = function (args)
    {
        var a, atEnd, i, _329_76_

        var list = _k_.list(args)
        for (i = 0; i < list.length; i++)
        {
            a = list[i]
            atEnd = i === args.length - 1
            if (a.spread && !atEnd || a.text === '...' && (!atEnd || i === 0 || args[i - 1].type !== 'var'))
            {
                this.onError("rest parameters go last as a…",((_329_76_=(a.spread != null ? a.spread.dots : undefined)) != null ? _329_76_ : a))
            }
        }
    }

    Errors.prototype["parens"] = function (p)
    {
        var e

        var list = _k_.list(p.exps)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            e = list[_a_]
            if (e.spread)
            {
                this.onError("… only spreads into calls and arrays",e.spread.dots)
            }
        }
    }

    Errors.prototype["isType"] = function (op)
    {
        if (op.operator.text === 'is' && ((op.rhs != null ? op.rhs.operation : undefined) || (op.rhs != null ? op.rhs.qmrkcolon : undefined)))
        {
            return this.onError("'is' needs a type on its right",{tok:op.operator})
        }
    }

    Errors.prototype["assign"] = function (op)
    {
        var o, val

        o = op.operator.text
        if (o === '=' && (op.lhs != null ? op.lhs.array : undefined))
        {
            var list = _k_.list(op.lhs.array.items)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                val = list[_a_]
                this.destructTarget(val)
            }
            return
        }
        if (!o.endsWith('=') || _k_.in(o,['==','!=','<=','>=']))
        {
            return
        }
        this.sliceTarget(op.lhs)
        this.optionalKey(op.lhs)
        if (o === '=' && containsAssert(op.lhs))
        {
            return
        }
        if (negativeIndex(op.lhs) && !this.plainChain(op.lhs.index.idxee))
        {
            return this.onError("negative index assignment without plain receiver",firstLineCol(op.lhs))
        }
    }

    Errors.prototype["sliceTarget"] = function (e)
    {
        var _359_19_, _359_26_

        if ((e != null ? (_359_19_=e.index) != null ? (_359_26_=_359_19_.slidx) != null ? _359_26_.slice : undefined : undefined : undefined))
        {
            return this.onError("can't assign to a slice",firstLineCol(e))
        }
    }

    Errors.prototype["optionalKey"] = function (e)
    {
        var k

        if (!e)
        {
            return
        }
        if (e.index)
        {
            k = e.index.slidx
            if (k && !k.slice && !k.assert && containsAssert(k))
            {
                this.onError("optional chain in assignment target key",firstLineCol(k))
            }
            return this.optionalKey(e.index.idxee)
        }
        else if (e.prop)
        {
            return this.optionalKey(e.prop.obj)
        }
        else if (e.assert)
        {
            return this.optionalKey(e.assert.obj)
        }
    }

    Errors.prototype["destructTarget"] = function (val)
    {
        var v

        if (_k_.in(val.type,['var','keyword']))
        {
            return
        }
        if (val.array)
        {
            var list = _k_.list(val.array.items)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                v = list[_a_]
                this.destructTarget(v)
            }
            return
        }
        this.sliceTarget(val)
        this.optionalKey(val)
        if (negativeIndex(val))
        {
            this.onError("negative indices can't be destructured into",firstLineCol(val))
        }
        if (!(val.prop || val.index) || containsAssert(val))
        {
            return this.onError("invalid destructuring target",firstLineCol(val))
        }
    }

    Errors.prototype["plainChain"] = function (e)
    {
        if (!e)
        {
            return false
        }
        if (_k_.in(e.type,['var','keyword','this','num','single','double']))
        {
            return true
        }
        if (e.prop)
        {
            return this.plainChain(e.prop.obj)
        }
        if (e.index)
        {
            return this.plainChain(e.index.idxee) && this.plainChain(e.index.slidx)
        }
        return false
    }

    Errors.prototype["name"] = function (tok, tokens)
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
        if (tok.text === 'super' && tok.type === 'keyword' && !(_k_.in('class',this.stack())))
        {
            return this.onError('super is only allowed in a method',{tok:tok})
        }
    }

    Errors.prototype["firstLast"] = function (tok)
    {
        return this.onError(`'${tok.text}' is an operator, not a variable`,{tok:tok})
    }

    Errors.prototype["leftOperand"] = function (tok, nxt)
    {
        if ((tok != null ? tok.type : undefined) !== 'op' || !(_k_.in(tok.text,needsLeft)))
        {
            return
        }
        if (!nxt || nxt.type === 'nl' || nxt.line !== tok.line || _k_.in(nxt.text,[')',']','}',';',',',':']))
        {
            return
        }
        return this.onError(`${tok.text} is missing a left operand`,{tok:tok})
    }

    Errors.prototype["return"] = function (tok)
    {
        var b, i, isValue, s, stack

        isValue = function (s)
        {
            return _k_.in(s,['▸args','▸return']) || (_k_.isStr(s) && s.startsWith('op'))
        }
        stack = this.stack().slice(0).reverse()
        var list = _k_.list(stack)
        for (i = 0; i < list.length; i++)
        {
            s = list[i]
            if (s === 'func')
            {
                return
            }
            if (s === 'switch')
            {
                var list1 = _k_.list(stack.slice(i + 1))
                for (var _b_ = 0; _b_ < list1.length; _b_++)
                {
                    b = list1[_b_]
                    if (b === 'func')
                    {
                        break
                    }
                    if (isValue(b))
                    {
                        return this.onError('⮐ in an assigned switch is ambiguous',{tok:tok})
                    }
                }
            }
            if (isValue(s))
            {
                return this.onError('⮐ must start a statement',{tok:tok})
            }
        }
    }

    Errors.prototype["loop"] = function (tok, tokens)
    {
        var s, t

        var list = _k_.list(this.stack().slice(0).reverse())
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            s = list[_a_]
            if (_k_.in(s,['for','while']) || (s === 'switch' && tok.text === 'break'))
            {
                return
            }
            if (_k_.in(s,['func','class']))
            {
                break
            }
        }
        var list1 = _k_.list(tokens)
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            t = list1[_b_]
            if (_k_.in(t.type,['nl','block']))
            {
                break
            }
            if (t.type === 'keyword' && _k_.in(t.text,['for','while']))
            {
                return
            }
        }
        return this.onError(`${tok.text} outside of a loop`,{tok:tok})
    }

    Errors.prototype["assert"] = function (tok, tokens)
    {
        var nxt, top

        nxt = tokens[0]
        if ((nxt != null ? nxt.type : undefined) === 'op' && _k_.in(nxt.text,needsLeft) && nxt.line === tok.line)
        {
            return this.onError(`${nxt.text} is missing a left operand`,{tok:nxt})
        }
        top = this.stack().slice(-1)[0]
        if (this.kode.parser.stmtTok !== tok || _k_.in(top,['▸args','▸return','args(','(','[','{',':','call']) || (_k_.isStr(top) && top.startsWith('op')))
        {
            return this.onError('▴ must start a statement',{tok:tok})
        }
    }

    Errors.prototype["assertArgs"] = function (tok, args)
    {
        var isStr, values

        if ((tok != null ? tok.type : undefined) !== 'assert' || _k_.empty(args))
        {
            return
        }
        isStr = function (a)
        {
            return _k_.in((a != null ? a.type : undefined),['single','double','triple'])
        }
        if (args.length > 1 && isStr(args[0]) && isStr(args.slice(-1)[0]))
        {
            return this.onError('▴ needs a value to check, not two strings',{tok:args.slice(-1)[0]})
        }
        values = args.length
        if (isStr(args[0]) || isStr(args.slice(-1)[0]))
        {
            values--
        }
        if (values > 1)
        {
            return this.onError('▴ checks one value',{tok:tok})
        }
    }

    Errors.prototype["boolArg"] = function (tok, args)
    {
        var a, kind, _473_45_, _473_51_

        if (!(tok != null ? tok.text : undefined))
        {
            return
        }
        if (_k_.in(tok.text,numberFuncs))
        {
            kind = 'a number'
        }
        if (_k_.in(tok.text,listFuncs))
        {
            kind = 'a list'
        }
        if (!kind)
        {
            return
        }
        var list = _k_.list(args)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            a = list[_a_]
            if ((a != null ? (_473_45_=a.parens) != null ? (_473_51_=_473_45_.exps) != null ? _473_51_.length : undefined : undefined : undefined) === 1)
            {
                a = a.parens.exps[0]
            }
            if ((a != null ? a.assert : undefined))
            {
                return this.onError(`${tok.text} needs ${kind}, not a boolean`,{tok:a.assert.qmrk})
            }
        }
    }

    Errors.prototype["rangeEnd"] = function (from, dots)
    {
        var e, msg

        msg = 'range is missing the end'
        if (dots.text === '...' && from && (from.type === 'var' || from.prop || from.index || from.call))
        {
            e = lastLineCol(from)
            if (e.line === dots.line && e.col === dots.col)
            {
                msg += `. did you mean ${this.srcText(firstLineCol(from),dots)}…?`
            }
        }
        return this.onError(msg,{tok:dots})
    }

    Errors.prototype["thisProp"] = function (e)
    {
        var _486_26_, _486_31_

        return (e != null ? (_486_26_=e.prop) != null ? (_486_31_=_486_26_.obj) != null ? _486_31_.type : undefined : undefined : undefined) === 'this'
    }

    Errors.prototype["param"] = function (e)
    {
        var op

        if (_k_.in(e.type,['var','keyword','dots']) || e.spread || this.thisProp(e))
        {
            return
        }
        op = e.operation
        if ((op != null ? op.operator.text : undefined) === '=' && (_k_.in(op.lhs.type,['var','keyword']) || this.thisProp(op.lhs)))
        {
            if ((op.rhs != null ? op.rhs.call : undefined))
            {
                this.onError('call as default value needs ( )',{tok:op.operator})
            }
            return
        }
        return this.onError(`${this.srcText(firstLineCol(e),lastLineCol(e))} is not a parameter`,firstLineCol(e))
    }

    Errors.prototype["defaultCall"] = function (tok, tokens)
    {
        var call, depth, i, p, t

        if (tok.type !== 'var' || (tokens[0] != null ? tokens[0].text : undefined) !== '=' || tokens[0].type !== 'op')
        {
            return
        }
        call = false
        depth = 0
        var list = _k_.list(tokens)
        for (i = 0; i < list.length; i++)
        {
            t = list[i]
            if (_k_.in(t.type,['nl','block']))
            {
                return
            }
            if (_k_.in(t.text,['(','[','{']))
            {
                p = tokens[i - 1]
                if (t.text === '(' && !(_k_.in(p.type,['op','punct'])) && p.line === t.line && p.col + p.text.length === t.col)
                {
                    call = true
                }
                depth++
            }
            else if (_k_.in(t.text,[')',']','}']))
            {
                depth--
            }
            else if (t.type === 'func' && depth === 0)
            {
                if (call)
                {
                    this.onError('call as default value needs ( )',{tok:tokens[0]})
                }
                return
            }
        }
    }

    Errors.prototype["bracketParam"] = function (open, tokens)
    {
        var depth, i, t

        if (!(_k_.in(open.text,['[','{'])))
        {
            return
        }
        depth = 1
        var list = _k_.list(tokens)
        for (i = 0; i < list.length; i++)
        {
            t = list[i]
            if (_k_.in(t.type,['nl','block']))
            {
                return
            }
            if (_k_.in(t.text,['(','[','{']))
            {
                depth++
            }
            else if (_k_.in(t.text,[')',']','}']))
            {
                depth--
                if (depth === 0)
                {
                    if ((tokens[i + 1] != null ? tokens[i + 1].type : undefined) === 'func')
                    {
                        this.onError(`${this.srcText(open,{line:t.line,col:t.col + 1})} is not a parameter`,{tok:open})
                    }
                    return
                }
            }
        }
    }

    Errors.prototype["key"] = function (exps)
    {
        var e

        var list = _k_.list(exps)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            e = list[_a_]
            if ((e != null ? e.call : undefined))
            {
                this.onError(`${this.srcText(firstLineCol(e),lastLineCol(e))} is not a key`,firstLineCol(e))
            }
        }
    }

    return Errors
})()

export default Errors;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZXJyb3JzLmpzIiwic291cmNlcyI6WyIuLi8uLi9rb2RlL2tvZGUvZXJyb3JzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDTSxZQUFBO0lBQVE7SUFBYTtJQUFZO0lBQWM7SUFBZTs7QUFFcEUsYUFBYSxJQUFJLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLE1BQU0sTUFBTSxNQUFNO0FBRWhGLGFBQWEsSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksS0FBSyxNQUFNLEtBQUssS0FBSyxLQUFLLEtBQUssTUFBTSxLQUFLLEtBQUssS0FBSyxLQUFLLGFBQWEsTUFBTSxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUs7QUFFckssZUFBZSxRQUFRLE9BQU8sUUFBUSxNQUFNLFNBQVMsTUFBTSxRQUFRLE1BQU0sTUFBTTtBQUUvRSxhQUFhLFFBQVE7QUFFckIsZ0JBQWdCLE9BQU8sUUFBUSxVQUFVLFFBQVEsUUFBUSxVQUFVLE9BQU8sS0FBSyxRQUFRO0FBSXZGLFlBQVksUUFBUSxPQUFPLGFBQWEsWUFBWSxNQUFNLFVBQVUsVUFBVSxZQUFZLFNBQVMsU0FBUztBQUs1RyxjQUFjLElBQUksSUFBSSxJQUFJLE1BQU0sTUFBTTtBQUl0QyxhQUFhLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJO0FBRWpELGNBQWMsS0FBSztBQUVuQixhQUNJLElBQU0sOEJBQ04sSUFBTSw2QkFDTixJQUFNLDZCQUNOLElBQU0sK0JBQ04sSUFBTSx3QkFDTixJQUFNLGlDQUNOLElBQU0sbUNBQ04sSUFBTSw4QkFDTixJQUFNO0FBRVYsV0FBVSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUk7QUFFOUIsYUFBZ0IsSUFBSSxJQUFJLElBQUksT0FBTyxTQUFTLFdBQVcsT0FBTztBQUM5RCxnQkFBZ0IsSUFBSSxJQUFJLElBQUksUUFBUTs7U0FFcEMsUUFBUzs7bUJBQU8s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
