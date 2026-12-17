var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var assignOps, closers, Errors, isName, listContexts, listFuncs, listRules, nameable, needsLeft, needsPair, numberFuncs, wantsLeft, wantsOperand, wantsRight, wantsSlice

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

isName = function (tok)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZXJyb3JzLmpzIiwic291cmNlcyI6WyIuLi8uLi9rb2RlL2tvZGUvZXJyb3JzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDTSxZQUFBO0lBQVE7SUFBYTtJQUFZO0lBQWM7SUFBZTs7QUFFcEUsYUFBYSxJQUFJLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLE1BQU0sTUFBTSxNQUFNO0FBRWhGLGFBQWEsSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksS0FBSyxNQUFNLEtBQUssS0FBSyxLQUFLLEtBQUssTUFBTSxLQUFLLEtBQUssS0FBSyxLQUFLLGFBQWEsTUFBTSxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUs7QUFFckssZUFBZSxRQUFRLE9BQU8sUUFBUSxNQUFNLFNBQVMsTUFBTSxRQUFRLE1BQU0sTUFBTTtBQUUvRSxhQUFhLFFBQVE7QUFFckIsZ0JBQWdCLE9BQU8sUUFBUSxVQUFVLFFBQVEsUUFBUSxVQUFVLE9BQU8sS0FBSyxRQUFRO0FBSXZGLFlBQVksUUFBUSxPQUFPLGFBQWEsWUFBWSxNQUFNLFVBQVUsVUFBVSxZQUFZLFNBQVMsU0FBUztBQUs1RyxjQUFjLElBQUksSUFBSSxJQUFJLE1BQU0sTUFBTTtBQUl0QyxhQUFhLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJO0FBRWpELGNBQWMsS0FBSztBQUVuQixhQUNJLElBQU0sOEJBQ04sSUFBTSw2QkFDTixJQUFNLDZCQUNOLElBQU0sK0JBQ04sSUFBTSx3QkFDTixJQUFNLGlDQUNOLElBQU0sbUNBQ04sSUFBTSw4QkFDTixJQUFNO0FBRVYsV0FBVSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUk7QUFFOUIsYUFBZ0IsSUFBSSxJQUFJLElBQUksT0FBTyxTQUFTLFdBQVcsT0FBTztBQUM5RCxnQkFBZ0IsSUFBSSxJQUFJLElBQUksUUFBUTs7QUFFcEMsbUJBQVM7O21CQUFPLGNBQUEsSUFBSyxtQkFBUyxNQUFNLFVBQVUsVUFBVSxxQkFBcUIsS0FBSyxJQUFJOzs7QUFFckYsVUFBRDs7YUFNSSxRQUFJOztRQUFEOztRQUVDLEtBQUMsVUFBVSxLQUFDLEtBQUssS0FBSztRQUN0QixLQUFDLFFBQVUsS0FBQyxLQUFLLEtBQUs7OztzQkFFMUIsc0JBQVMsS0FBSTs7ZUFBUSxLQUFDLEtBQUssUUFBUSxJQUFJOzs7c0JBRXZDOztlQUFVLEtBQUMsS0FBSyxPQUFPOzs7c0JBRXZCLHNCQUFTLE1BQUs7Ozs7WUFFRixLQUFLLFNBQVEsR0FBRzs7bUJBQXRCOztRQUNGLDRCQUFRLEtBQUMsS0FBSywwQkFBTyxLQUFJLE1BQU0sTUFBTSxLQUFLLE9BQUssd0JBQUs7ZUFDcEQsV0FBSyxLQUFLLFlBQU0sR0FBRyxtQkFBSCxHQUFHOzs7c0JBT3ZCLG9CQUFPOztRQUVILEtBQUM7UUFDRCxLQUFDO1FBQ0QsS0FBQztlQUNELEtBQUMsWUFBWSxNQUFNOzs7c0JBRXZCOzs7OzRCQUVhLEtBQUM7OztZQUFOO1lBQ0EsS0FBQyx5QkFBeUIsS0FBQyxVQUFVLFFBQU0sSUFBSSxFQUFFLE9BQU87O3VCQUVuRCxLQUFDOztZQUNOLE1BQU0sS0FBQyxPQUFPO21CQUNkLEtBQUMsc0JBQXNCLElBQUksd0JBQXVCLElBQUk7Ozs7c0JBRTlELHVCQUFVOzs7O1FBRU4sSUFBSSxPQUFPO2VBQ0wsWUFBTSxFQUFFLE1BQVMsS0FBSzs7WUFDeEIsU0FBWSxFQUFFLFNBQVEsVUFBYSxFQUFFLE9BQU8sT0FBTyxhQUFPLE1BQVcsYUFBTztZQUM1RSxJQUFJLE9BQU87O1lBQzBCOzttQkFBekMsS0FBQyxzQkFBc0IsRUFBRSxRQUFPLElBQUk7Ozs7c0JBRXhDLDBCQUFhOzs7OzRCQUVBOzs7WUFBTDtnQkFDRyxFQUFFLFNBQVE7O2dCQUNULEtBQUMsWUFBWSxFQUFFOzs0QkFDWCxFQUFFLE1BQVMsSUFBSTs7Z0JBQ25CLEtBQUMsS0FBSyxLQUFLOzs7OztzQkFFdkIsd0JBQVcsR0FBRTs7OztRQUVULElBQUksWUFBWTtRQUNoQixJQUFJLGFBQWE7NEJBQ1IsS0FBQzs7O1lBQU47WUFDQSxRQUFTLEVBQUUsT0FBTyxFQUFFLFFBQVEsRUFBRSxTQUFRLEVBQUUsUUFBUyxFQUFFLE9BQU8sRUFBRTtZQUM1RCxTQUFTLEVBQUUsT0FBTyxFQUFFLFFBQVEsRUFBRSxTQUFRLEVBQUUsUUFBUyxFQUFFLE1BQU0sRUFBRTtnQkFDakQsU0FBVTs7dUJBQWxCOzs7ZUFDTjs7O3NCQUVKLHlCQUFZOzs7O2FBRUosSUFBSyxPQUFJLEtBQUs7O2lCQUNBLEtBQUMsVUFBVSxLQUFLLElBQUUsR0FBSSxLQUFLOzt1QkFBdkM7OztlQUNOOzs7c0JBRUosb0JBQU87O1lBRWMsS0FBQyxXQUFXLEVBQUUsT0FBTzs7bUJBQXRDLEtBQUMsTUFBTSxLQUFLOzs7O3NCQUVoQix3QkFBVzs7ZUFBSyxLQUFDLFNBQVMsS0FBSyxFQUFFLE9BQU8sS0FBSyxLQUFNLElBQUksRUFBRSxPQUFPLEtBQUssTUFBSSxHQUFJLEVBQUUsT0FBTzs7O3NCQUV0Rix1QkFBVTs7ZUFBSyxhQUFPLEVBQUUsTUFBUyxNQUFNLGVBQWMsRUFBRSxRQUFRLEVBQUUsU0FBUyxFQUFFOzs7c0JBRTVFLHlCQUFZOzs7O1lBRUcsRUFBRSxPQUFPLEtBQUssV0FBVTs7bUJBQWpDOztRQUNGLElBQUksRUFBRSxPQUFPLEtBQUs7c0JBQ2xCLEVBQUUsTUFBUyxNQUFNLGVBQWMsRUFBRSxRQUFRLEVBQUU7OztzQkFFL0Msb0JBQU87O2VBRUgsS0FBQyxzQkFBc0IsSUFBSSx5QkFBd0IsSUFBSTs7O3NCQUUzRCxzQkFBUyxNQUFLLEdBQUU7O21CQUVQLEtBQVEscUJBQWEsS0FBQyxxQkFBZTs7OztZQUNyQyxZQUFZLE1BQU0sU0FBUSxhQUFhLEdBQUcsUUFBUSxLQUFDLFVBQVUsS0FBTTs7OztlQUN4RSxLQUFDLE9BQU8sS0FBSyxLQUFDLFNBQVM7OztzQkFFM0IsdUJBQVU7Ozs7UUFFTixPQUFPO1FBQ1AsUUFBUTtlQUNGLEtBQUs7O1lBQ1AsSUFBSSxLQUFLO2lCQUNPLEtBQUssT0FBTyxPQUFNOztnQkFBbEM7O2lCQUNHLEVBQUUsaUJBQVMsRUFBRTs7cUJBQ0wsUUFBUSxFQUFFLE9BQU8sS0FBSyxRQUFRLEVBQUUsU0FBUSxLQUFLLFFBQVMsRUFBRSxNQUFNLEtBQUs7O29CQUN0RSxPQUFPOztnQkFDWDs7Z0NBQ0ssT0FBTyxPQUFPOzs7Z0JBQW5CO2dCQUNBLEtBQUssS0FBSzs7O2VBQ2xCOzs7c0JBRUosb0JBQU8sTUFBSzs7Y0FFQyxZQUFBLEVBQUcsd0JBQWMsS0FBQyxTQUFTOzs7O1lBQy9CLFlBQVksTUFBTSxTQUFRLEVBQUUsT0FBTyxLQUFLLFFBQVEsS0FBQyxVQUFVLEtBQU07Ozs7cUJBQzVELEVBQUssS0FBQyxVQUFTLEtBQUMsV0FBVzs7OztlQUNyQyxLQUFDLHdCQUF3QixLQUFDLFFBQVEsYUFBYSxNQUFPLFlBQVksVUFBUyxLQUFDLFVBQVUsUUFBTSxJQUFJLEVBQUUsT0FBTzs7O3NCQUk3Ryx1QkFBVSxLQUFJOzs7O1FBRVYsU0FBUyxLQUFDLEtBQUs7bUJBRVosSUFBSSxNQUFTLFVBQVUsS0FBSyxRQUFRLFFBQVEsT0FBTyxTQUFTLFFBQVEsZ0JBQW1CLE9BQU87O1lBRTdGLE1BQU0sT0FBTztZQUViLFNBQVksT0FBTyxJQUFJLFNBQVEsZUFBUSxJQUFJLE1BQVMsSUFBSSxJQUFJLElBQUksSUFBSTtnQkFFakUsT0FBUSxJQUFJLFNBQVEsUUFBUSxJQUFJOztnQkFDL0IsUUFBUTs7Z0JBRVQsZ0JBQVUsSUFBSSxNQUFTLElBQUksSUFBSSxVQUFTLGNBQUEsSUFBSyxzQkFBUTs7Z0JBQ3BELEtBQUMsUUFBUSxpQ0FBZ0MsSUFBSTs7Z0JBRTlDOzsyQkFDb0IsSUFBSSxNQUFTLFFBQVEsWUFBWSxJQUFJLFNBQVE7O29CQUFoRSxJQUFJLE9BQU87O29CQUNSLElBQUksVUFBVSxJQUFJOztvQkFDakIsS0FBQyxRQUFRLEdBQUUsSUFBSTs7MkJBQ2hCLElBQUksTUFBUyxLQUFLOztvQkFDakIsS0FBQyxVQUFVLEtBQUs7OzJCQUNqQixJQUFJLEtBQVEsd0JBQW9CLElBQUksTUFBUyxNQUFNLE1BQU0sY0FBYyxLQUFDLHlCQUFlOztvQkFDdEYsS0FBQyxXQUFXLElBQUksbUNBQWtDLElBQUk7OzJCQUN2RCxJQUFJLEtBQVEscUJBQWEsSUFBSSxLQUFRLHNCQUFjLElBQUksS0FBUTs7MEJBQ3RELElBQUksU0FBUSxTQUFVLE9BQU87O3dCQUNqQyxLQUFDLFdBQVcsSUFBSSw4QkFBNkIsSUFBSTs7Ozs7UUFFakUsS0FBQyxZQUFZLElBQUksT0FBTzttQkFDckIsSUFBSSxNQUFTLE1BQU0sSUFBSSxJQUFJOztZQUFPLEtBQUMsWUFBWSxPQUFPLEdBQUcsT0FBTzs7WUFFaEUsSUFBSSxTQUFROztZQUNYLEtBQUMsUUFBUSxxQ0FBb0MsSUFBSTs7UUFFckQsS0FBQyxLQUFLLElBQUk7WUFDWSxJQUFJLFNBQVE7O1lBQWxDLEtBQUMsT0FBTyxJQUFJOztZQUVULElBQUksU0FBUSxVQUFXLEtBQUMseUJBQWUsVUFBYyxPQUFPOzttQkFDM0QsS0FBQyxRQUFRLDhCQUE2QixJQUFJOzs7O3NCQUVsRCx1QkFBVSxLQUFJOzs7O2FBRU4sSUFBSSxTQUFRLFNBQVMsSUFBSSxTQUFRLGdCQUFVLElBQUksS0FBUTs7WUFDdkQsT0FBTSxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFRLFFBQVMsSUFBSSxTQUFRLG9CQUFhLElBQUksS0FBUTtpQkFDaEU7O2dCQUNILEtBQUMsV0FBVyxJQUFJLHNDQUFxQyxJQUFJOzs7UUFFakUsTUFBTSxPQUFPO1lBRVYsSUFBSSxTQUFRLFVBQWEsY0FBQSxJQUFLLHNCQUFRLFFBQVEsT0FBTyxhQUFQLE9BQU8sR0FBSSxzQkFBUTs7WUFDaEUsS0FBQyxRQUFRLCtCQUE4QixJQUFJOzttQkFLNUMsSUFBSSxNQUFTLElBQUk7O21CQUNoQixLQUFDLFdBQVcsSUFBSSxxQ0FBb0MsSUFBSTs7OztzQkFJaEUsMkJBQWM7O21CQUVQLEtBQUssS0FBUTs7bUJBQ1osS0FBQyxXQUFXLEtBQUssc0NBQXFDLElBQUk7Ozs7c0JBRWxFLDBCQUFhLEtBQUk7O2FBRVksT0FBTzs7WUFBaEMsS0FBQyxhQUFhOztZQUNnQixXQUFVLFFBQVksT0FBTzs7WUFBM0QsS0FBQyxjQUFhLGlCQUFBLFNBQVM7O2VBQ3ZCLEtBQUMsYUFBYTs7O3NCQUVsQiwyQkFBYzs7ZUFFVixLQUFDLFFBQVEsZ0NBQStCLElBQUk7OztzQkFJaEQsMEJBQWE7O1lBRTBDLEtBQUMsWUFBWTs7bUJBQWhFLEtBQUMsUUFBUSwwQkFBeUIsT0FBTzs7OztzQkFTN0MsMEJBQWE7Ozs7c0JBRVE7O21CQUFmOztRQUVGLElBQUksT0FBTztZQUVBLEVBQUUsU0FBUTs7bUJBQW5COzttQkFDUyxFQUFFLE1BQVMsSUFBSSxJQUFJOzttQkFBNUI7O1lBQ1MsS0FBQyxXQUFXOzttQkFBckI7O2VBRUY7OztzQkFFSix5QkFBWTs7OztRQUVSLFFBQVM7UUFDVCxTQUFTOzRCQUVBOzs7WUFBTDt1QkFFVyxFQUFFLE1BQVMsS0FBSzs7dUJBQXpCOztpQkFFSzs7MkJBQ0EsRUFBRSxNQUFTLElBQUksSUFBSTs7b0JBQ2xCOztnQ0FDSSxFQUFFLE1BQVMsSUFBSSxJQUFJOztvQkFDdkI7d0JBQ2dCLFVBQVM7O3dCQUF6QixTQUFTOzs7Z0JBQ2I7OzBCQUVGLEVBQUUsTUFBUyxLQUFLLEtBQUssTUFBTTs7ZUFFakM7OztzQkFJSixzQkFBUyxHQUFFLElBQUc7O1FBRVYsS0FBQyxVQUFVLEVBQUU7ZUFDYixLQUFDLGVBQWUsR0FBRzs7O3NCQUV2Qix3QkFBVyxHQUFFOzthQUVOLFlBQUEsRUFBRyxzQkFBUSxZQUFlLFlBQUEsRUFBRyxzQkFBUSxZQUFBLEVBQUc7O21CQUN2QyxLQUFDLFdBQVcsR0FBRyxnQ0FBK0IsSUFBSTs7OztzQkFFMUQsc0JBQVM7O2VBRUwsS0FBQyxXQUFXLEdBQUcsc0NBQXFDLElBQUk7OztzQkFFNUQsNkJBQWdCLElBQUc7O1lBRVosY0FBUSxJQUFJLE1BQVMsTUFBTSxXQUFXLElBQUksU0FBUSxHQUFHLFFBQVMsSUFBSSxRQUFPLEdBQUcsTUFBTSxHQUFHLEtBQUs7O21CQUN6RixLQUFDLFdBQVcsR0FBRyxxQ0FBb0MsSUFBSTs7OztzQkFJL0QsbUJBQU07O1lBRUMsS0FBQyxLQUFLOzttQkFDTCxLQUFDLFFBQVEsdUJBQXVCLGFBQWE7Ozs7c0JBRXJELG1CQUFNOzs7O2FBRXFCLHNCQUFBLEVBQUcsOEJBQVcsU0FBUyxrQ0FBUSxRQUFZLEVBQUUsVUFBVTs7WUFBOUUsSUFBSSxFQUFFLFVBQVU7O2dCQUNoQixZQUFBLEVBQUcsc0JBQVEsU0FBVSxPQUFPLEVBQUUsVUFBUzs7O3NCQUUzQyxxQkFBUTs7Ozs0QkFFTzthQUFMOztZQUFGO1lBQ0EsUUFBUSxNQUFLLEtBQUssU0FBTztnQkFDckIsRUFBRSxXQUFlLFNBQ2pCLEVBQUUsU0FBUSxXQUFlLFNBQVMsTUFBSyxLQUFLLEtBQUssSUFBRSxHQUFHLFNBQVE7O2dCQUMxRCxLQUFDLFFBQVEsNENBQWdDLEVBQUUsaUJBQUYsRUFBRSxPQUFRLHdDQUFPOzs7OztzQkFFMUUscUJBQVE7Ozs7NEJBRUssRUFBRTs7O1lBQVA7Z0JBQ0csRUFBRTs7Z0JBQVMsS0FBQyxRQUFRLHVDQUF1QyxFQUFFLE9BQU87Ozs7O3NCQUUvRSxxQkFBUTs7WUFFRCxHQUFHLFNBQVMsU0FBUSxVQUFVLEdBQUcsY0FBSCxHQUFHLElBQUssMkJBQWEsR0FBRyxjQUFILEdBQUcsSUFBSzs7bUJBQzFELEtBQUMsUUFBUSxrQ0FBaUMsSUFBSSxHQUFHOzs7O3NCQUV6RCxxQkFBUTs7OztRQUVKLElBQUksR0FBRyxTQUFTO1lBRWIsTUFBSyxRQUFRLEdBQUcsY0FBSCxHQUFHLElBQUs7O2dDQUNXLEdBQUcsSUFBSSxNQUFNOzs7Z0JBQXBCO2dCQUF4QixLQUFDLGVBQWU7Ozs7YUFHWCxFQUFFLFNBQVMsZUFBUSxHQUFNLEtBQUssS0FBSyxLQUFLOzs7O1FBQ2pELEtBQUMsWUFBWSxHQUFHO1FBQ2hCLEtBQUMsWUFBWSxHQUFHO1lBQ1gsTUFBSyxPQUFRLGVBQWUsR0FBRzs7OztZQUVqQyxjQUFjLEdBQUcsU0FBYSxLQUFDLFdBQVcsR0FBRyxJQUFJLE1BQU07O21CQUN0RCxLQUFDLFFBQVEsbURBQW1ELGFBQWEsR0FBRzs7OztzQkFFcEYsMEJBQWE7Ozs7YUFFTixzQkFBQSxFQUFHLG9DQUFPLDBCQUFPOzttQkFDaEIsS0FBQyxRQUFRLDBCQUEwQixhQUFhOzs7O3NCQUV4RCwwQkFBYTs7OzthQUVBOzs7O1lBQ04sRUFBRTs7WUFDRCxJQUFJLEVBQUUsTUFBTTtnQkFDVCxNQUFVLEVBQUUsVUFBYyxFQUFFLFVBQVcsZUFBZTs7Z0JBQ3JELEtBQUMsUUFBUSwwQ0FBMEMsYUFBYTs7bUJBQ3BFLEtBQUMsWUFBWSxFQUFFLE1BQU07O2lCQUNqQixFQUFFOzttQkFDTixLQUFDLFlBQVksRUFBRSxLQUFLOztpQkFDaEIsRUFBRTs7bUJBQ04sS0FBQyxZQUFZLEVBQUUsT0FBTzs7OztzQkFFOUIsNkJBQWdCOzs7O21CQUVQLElBQUksTUFBUyxNQUFNOzs7O1lBRXJCLElBQUk7O2dDQUN3QixJQUFJLE1BQU07OztnQkFBZjtnQkFBdEIsS0FBQyxlQUFlOzs7O1FBR3BCLEtBQUMsWUFBWTtRQUNiLEtBQUMsWUFBWTtZQUVWLGNBQWM7O1lBQ2IsS0FBQyxRQUFRLDhDQUE4QyxhQUFhOztjQUVoRSxJQUFJLFFBQVEsSUFBSSxVQUFVLGVBQWU7O21CQUM3QyxLQUFDLFFBQVEsK0JBQStCLGFBQWE7Ozs7c0JBRTdELHlCQUFZOzthQUVPOzttQkFBYjs7bUJBQ1MsRUFBRSxNQUFTLE1BQU0sVUFBVSxPQUFPLE1BQU0sU0FBUzs7bUJBQTFEOztZQUMwQixFQUFFOzttQkFBNUIsS0FBQyxXQUFXLEVBQUUsS0FBSzs7WUFDMEMsRUFBRTs7bUJBQS9ELEtBQUMsV0FBVyxFQUFFLE1BQU0sVUFBVyxLQUFDLFdBQVcsRUFBRSxNQUFNOztlQUNyRDs7O3NCQUVKLG1CQUFNLEtBQUk7Ozs7UUFFTixNQUFNLE9BQU87YUFDVixjQUFBLElBQUssc0JBQVEsZUFBUyxJQUFJLEtBQVEsY0FBYyxJQUFJLFNBQVEsSUFBSTs7Z0JBQ3JCLElBQUksU0FBUTs7dUJBQXBELEtBQUMsUUFBUSxxQkFBb0IsSUFBSTs7dUJBQ2lCLElBQUksTUFBUyxVQUFVLGlCQUFVLElBQUksS0FBUTs7dUJBQS9GLEtBQUMsMkJBQTJCLElBQUksUUFBTyxJQUFJOzs7WUFDOUMsSUFBSSxTQUFRLFNBQVUsSUFBSSxTQUFROztpQkFDOUIsY0FBQSxJQUFLLHNCQUFRLFFBQVEsT0FBTyxhQUFQLE9BQU8sR0FBSSxzQkFBUSxRQUFPLGNBQUEsSUFBSyxzQkFBUSxRQUFRLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVE7O2dCQUN0RixLQUFDLFFBQVEsa0NBQWlDLElBQUk7OztZQUNuRCxJQUFJLFNBQVEsV0FBWSxJQUFJLFNBQVEsc0JBQWMsUUFBZSxLQUFDOzttQkFDakUsS0FBQyxRQUFRLHFDQUFvQyxJQUFJOzs7O3NCQUV6RCx3QkFBVzs7ZUFFUCxLQUFDLFlBQVksSUFBSSx3Q0FBdUMsSUFBSTs7O3NCQUVoRSwwQkFBYSxLQUFJOzthQUVSLGNBQUEsSUFBSyxzQkFBUSxpQkFBUSxJQUFJLEtBQVk7Ozs7YUFDakMsT0FBTyxJQUFJLFNBQVEsUUFBUSxJQUFJLFNBQVEsSUFBSSxlQUFRLElBQUksTUFBUyxJQUFJLElBQUksSUFBSSxJQUFJLElBQUk7Ozs7ZUFDN0YsS0FBQyxXQUFXLElBQUksa0NBQWlDLElBQUk7OztzQkFFekQscUJBQVE7Ozs7UUFFSixvQkFBVzs7MEJBQU0sR0FBTSxRQUFRLGdCQUFvQixVQUFMLE1BQWEsRUFBRSxXQUFXOztRQUN4RSxRQUFRLEtBQUMsaUJBQVk7NEJBRVY7YUFBTDs7WUFBRjtnQkFDSyxNQUFLOzs7O2dCQUNQLE1BQUs7O3FDQUNLLFlBQU0sSUFBRTs7O29CQUFiO3dCQUNTLE1BQUs7O3dCQUFkOzt3QkFDNkQsUUFBUTs7K0JBQW5FLEtBQUMsUUFBUSx3Q0FBdUMsSUFBSTs7OztnQkFDM0QsUUFBUTs7dUJBQ0wsS0FBQyxRQUFRLDRCQUEyQixJQUFJOzs7OztzQkFFdEQsbUJBQU0sS0FBSTs7Ozs0QkFFRyxLQUFDLGlCQUFZOzs7WUFBbEI7dUJBQ0ssR0FBTSxNQUFNLGNBQWEsTUFBSyxZQUFhLElBQUksU0FBUTs7Ozt1QkFDbkQsR0FBTSxPQUFPOztnQkFBdEI7Ozs2QkFDSzs7O1lBQUw7dUJBQ1MsRUFBRSxNQUFTLEtBQUs7O2dCQUF6Qjs7Z0JBQ0ssRUFBRSxTQUFRLG9CQUFjLEVBQUUsTUFBUyxNQUFNOzs7OztlQUNsRCxLQUFDLFdBQVcsSUFBSSwwQkFBeUIsSUFBSTs7O3NCQUVqRCxxQkFBUSxLQUFJOzs7O1FBRVIsTUFBTSxPQUFPO2FBQ1YsY0FBQSxJQUFLLHNCQUFRLGVBQVMsSUFBSSxLQUFRLGNBQWMsSUFBSSxTQUFRLElBQUk7O21CQUM3RCxLQUFDLFdBQVcsSUFBSSxrQ0FBaUMsSUFBSTs7UUFDM0QsTUFBTSxLQUFDO1lBQ0osS0FBQyxLQUFLLE9BQU8sWUFBVyxjQUFPLEtBQVEsUUFBUSxVQUFVLFFBQVEsSUFBSSxJQUFJLElBQUksSUFBSSxhQUFtQixVQUFQLFFBQWUsSUFBSSxXQUFXOzttQkFDMUgsS0FBQyxRQUFRLDRCQUEyQixJQUFJOzs7O3NCQUVoRCx5QkFBWSxLQUFJOzs7O2FBRVAsY0FBQSxJQUFLLHNCQUFRLHNCQUFrQjs7OztRQUNwQyxrQkFBUzs7MkJBQU0sWUFBQSxFQUFHLG1CQUFTLFNBQVMsU0FBUzs7WUFDMUMsS0FBSyxTQUFTLEtBQU0sTUFBTSxLQUFLLE9BQVEsTUFBTTs7bUJBQzFDLEtBQUMsUUFBUSw2Q0FBNEMsSUFBSTs7UUFDL0QsU0FBUyxLQUFLO1lBQ0YsTUFBTSxLQUFLLE9BQU8sTUFBTTs7WUFBcEM7O1lBQ0csU0FBUzs7bUJBQ1IsS0FBQyxRQUFRLHNCQUFxQixJQUFJOzs7O3NCQUUxQyxzQkFBUyxLQUFJOzs7O2NBRUEsY0FBQSxJQUFLOzs7O21CQUNPLElBQUksS0FBUTs7WUFBakMsT0FBTzs7bUJBQ2MsSUFBSSxLQUFROztZQUFqQyxPQUFPOzthQUNFOzs7OzRCQUNBOzs7WUFBTDtpQkFDd0Isc0JBQUEsRUFBRyxxQ0FBUSx5QkFBTSxnREFBVTs7Z0JBQW5ELElBQUksRUFBRSxPQUFPLEtBQUs7O2lCQUNmLFlBQUEsRUFBRzs7dUJBQ0EsS0FBQyxXQUFXLElBQUksY0FBYyx1QkFBc0IsSUFBSSxFQUFFLE9BQU87Ozs7O3NCQUUvRSx1QkFBVSxNQUFLOzs7O1FBRVgsTUFBTTtZQUNILEtBQUssU0FBUSxTQUFVLFNBQVUsS0FBSyxTQUFRLFNBQVMsS0FBSyxRQUFRLEtBQUssU0FBUyxLQUFLOztZQUN0RixJQUFJLFlBQVk7Z0JBQ2IsRUFBRSxTQUFRLEtBQUssUUFBUyxFQUFFLFFBQU8sS0FBSzs7Z0JBQ3JDLHlCQUF5QixLQUFDLFFBQVEsYUFBYSxNQUFPOzs7ZUFDOUQsS0FBQyxRQUFRLEtBQUksSUFBSTs7O3NCQUVyQix1QkFBVTs7OztnQkFBSyxzQkFBQSxFQUFHLG1DQUFNLHdCQUFLLDhDQUFROzs7c0JBRXJDLG9CQUFPOzs7O21CQUVFLEVBQUUsTUFBUyxNQUFNLFVBQVUsWUFBVyxFQUFFLFVBQVUsS0FBQyxTQUFTOzs7O1FBRWpFLEtBQUssRUFBRTthQUNKLGFBQUEsR0FBSSxTQUFTLHNCQUFRLGVBQVMsR0FBRyxJQUFJLE1BQVMsTUFBTSxlQUFjLEtBQUMsU0FBUyxHQUFHOztpQkFDaEIsR0FBRyxjQUFILEdBQUcsSUFBSzs7Z0JBQXRFLEtBQUMsUUFBUSxtQ0FBa0MsSUFBSSxHQUFHOzs7O2VBR3RELEtBQUMsV0FBVyxLQUFDLFFBQVEsYUFBYSxHQUFJLFlBQVkseUJBQXdCLGFBQWE7OztzQkFFM0YsMEJBQWEsS0FBSTs7OztZQUVSLElBQUksU0FBUSxVQUFTLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVEsT0FBTyxPQUFPLEdBQUcsU0FBUTs7OztRQUV0RSxPQUFRO1FBQ1IsUUFBUTs0QkFDRzthQUFMOztZQUFGO3VCQUNLLEVBQUUsTUFBUyxLQUFLOzs7O3VCQUNsQixFQUFFLE1BQVMsSUFBSSxJQUFJOztnQkFDbEIsSUFBSSxPQUFPLElBQUU7b0JBQ0MsRUFBRSxTQUFRLGdCQUFRLEVBQUUsTUFBYSxLQUFLLGNBQWEsRUFBRSxTQUFRLEVBQUUsUUFBUyxFQUFFLE1BQU0sRUFBRSxLQUFLLFdBQVUsRUFBRTs7b0JBQWpILE9BQU87O2dCQUNQOzs0QkFDSSxFQUFFLE1BQVMsSUFBSSxJQUFJOztnQkFDdkI7O3FCQUNJLEVBQUUsU0FBUSxVQUFXLFVBQVM7O29CQUMwQjs7b0JBQTVELEtBQUMsUUFBUSxtQ0FBa0MsSUFBSSxPQUFPOzs7Ozs7O3NCQUdsRSwyQkFBYyxNQUFLOzs7O3FCQUVWLEtBQUssTUFBYSxJQUFJOzs7O1FBRTNCLFFBQVE7NEJBQ0c7YUFBTDs7WUFBRjt1QkFDSyxFQUFFLE1BQVMsS0FBSzs7Ozt1QkFDbEIsRUFBRSxNQUFTLElBQUksSUFBSTs7Z0JBQ2xCOzs0QkFDSSxFQUFFLE1BQVMsSUFBSSxJQUFJOztnQkFDdkI7b0JBQ0csVUFBUzs7eUJBQ0wsT0FBTyxJQUFFLGFBQVQsT0FBTyxJQUFFLEdBQUksc0JBQVE7O3dCQUNwQixLQUFDLFdBQVcsS0FBQyxRQUFRLE1BQU0sS0FBSyxFQUFFLEtBQUssSUFBSSxFQUFFLE1BQUksMEJBQXVCLElBQUk7Ozs7Ozs7O3NCQUdoRyxrQkFBSzs7Ozs0QkFFUTs7O1lBQUw7aUJBQ0csWUFBQSxFQUFHOztnQkFDRixLQUFDLFdBQVcsS0FBQyxRQUFRLGFBQWEsR0FBSSxZQUFZLG1CQUFrQixhQUFhOzs7OztXQTFlaEc7OztlQTRlTSJ9
