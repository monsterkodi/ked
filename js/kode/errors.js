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
needsPair = {'(':'parens is missing closing )','[':'array is missing closing ]','{':'curly is missing closing }',',':"missing expression after ','",'.':'property access is missing property name',':':': is missing a key and a value','▴':'assert is missing what to assert','◯':'await is missing an operand','◆':'◆ is missing what it calls'}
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
                    this.firstLast(tok)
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
        if (_k_.in(target.text,['first','last']) && target.type === 'keyword')
        {
            this.firstLast(target)
        }
        return this.reservedName(target)
    }

    Errors.prototype["destructName"] = function (tok)
    {
        return this.onError("only names and renames can be destructured from an object",{tok:tok})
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
            return this.onError(`${op.text} is missing a variable to increment`,{tok:op})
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
        var _322_43_

        if ((e != null ? (_322_43_=e.operation) != null ? _322_43_.operator.text : undefined : undefined) === '-' && !e.operation.lhs)
        {
            e = e.operation.rhs
        }
        return (e != null ? e.type : undefined) === 'num' && Number(e.text) === 0
    }

    Errors.prototype["params"] = function (args)
    {
        var a, atEnd, i, _331_96_

        var list = _k_.list(args)
        for (i = 0; i < list.length; i++)
        {
            a = list[i]
            atEnd = i === args.length - 1
            if (a.spread && !atEnd || a.text === '...' && (!atEnd || i === 0 || args[i - 1].type !== 'var'))
            {
                this.onError("rest parameters are written (a b…) -> and go last",((_331_96_=(a.spread != null ? a.spread.dots : undefined)) != null ? _331_96_ : a))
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
                this.onError("… only spreads into call arguments and arrays",e.spread.dots)
            }
        }
    }

    Errors.prototype["isType"] = function (op)
    {
        if (op.operator.text === 'is' && ((op.rhs != null ? op.rhs.operation : undefined) || (op.rhs != null ? op.rhs.qmrkcolon : undefined)))
        {
            return this.onError("'is' expects a type on its right side, not an expression",{tok:op.operator})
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
        if (o === '=' && containsAssert(op.lhs))
        {
            return
        }
        if (negativeIndex(op.lhs) && !this.plainChain(op.lhs.index.idxee))
        {
            return this.onError("negative index assignment needs a plain receiver (names, members and indices)",firstLineCol(op.lhs))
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
        if (negativeIndex(val))
        {
            this.onError("negative indices can't be destructured into",firstLineCol(val))
        }
        if (!(val.prop || val.index) || containsAssert(val))
        {
            return this.onError("invalid destructuring target: only names, members, indices and arrays can be assigned",firstLineCol(val))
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
        return this.onError(`'${tok.text}' is an operator (${tok.text} [1 2 3] ▸ ${(tok.text === 'first' ? 1 : 3)}) and can't be a variable name`,{tok:tok})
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
        var a, kind, _452_45_, _452_51_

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
            if ((a != null ? (_452_45_=a.parens) != null ? (_452_51_=_452_45_.exps) != null ? _452_51_.length : undefined : undefined : undefined) === 1)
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
        var _465_26_, _465_31_

        return (e != null ? (_465_26_=e.prop) != null ? (_465_31_=_465_26_.obj) != null ? _465_31_.type : undefined : undefined : undefined) === 'this'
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
                this.onError('a default value that is a call needs ( )',{tok:op.operator})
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
                    this.onError('a default value that is a call needs ( )',{tok:tokens[0]})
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZXJyb3JzLmpzIiwic291cmNlcyI6WyIuLi8uLi9rb2RlL2tvZGUvZXJyb3JzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDTSxZQUFBO0lBQVE7SUFBYTtJQUFZO0lBQWM7SUFBZTs7QUFFcEUsYUFBYSxJQUFJLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLE1BQU0sTUFBTSxNQUFNO0FBRWhGLGFBQWEsSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksS0FBSyxNQUFNLEtBQUssS0FBSyxLQUFLLEtBQUssTUFBTSxLQUFLLEtBQUssS0FBSyxLQUFLLGFBQWEsTUFBTSxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUs7QUFFckssZUFBZSxRQUFRLE9BQU8sUUFBUSxNQUFNLFNBQVMsTUFBTSxRQUFRLE1BQU0sTUFBTTtBQUUvRSxhQUFhLFFBQVE7QUFFckIsZ0JBQWdCLE9BQU8sUUFBUSxVQUFVLFFBQVEsUUFBUSxVQUFVLE9BQU8sS0FBSyxRQUFRO0FBSXZGLFlBQVksUUFBUSxPQUFPLGFBQWEsWUFBWSxNQUFNLFVBQVUsVUFBVSxZQUFZLFNBQVMsU0FBUztBQUs1RyxjQUFjLElBQUksSUFBSSxJQUFJLE1BQU0sTUFBTTtBQUl0QyxhQUFhLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJO0FBRWpELGNBQWMsS0FBSztBQUVuQixhQUNJLElBQU0sOEJBQ04sSUFBTSw2QkFDTixJQUFNLDZCQUNOLElBQU0sK0JBQ04sSUFBTSwyQ0FDTixJQUFNLGlDQUNOLElBQU0sbUNBQ04sSUFBTSw4QkFDTixJQUFNO0FBRVYsV0FBVSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUk7QUFFOUIsYUFBZ0IsSUFBSSxJQUFJLElBQUksT0FBTyxTQUFTLFdBQVcsT0FBTztBQUM5RCxnQkFBZ0IsSUFBSSxJQUFJLElBQUksUUFBUTs7QUFFcEMsbUJBQVM7O21CQUFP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
