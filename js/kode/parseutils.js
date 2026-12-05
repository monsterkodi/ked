var _k_ = {k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}};_k_.M3=_k_.k.B256(_k_.k.M(3));_k_.y5=_k_.k.F256(_k_.k.y(5));_k_.w1=_k_.k.F256(_k_.k.w(1));_k_.W1=_k_.k.B256(_k_.k.W(1))

var argOps, listFuncs, needsLeft, numberFuncs, ParseUtils

import print from "./print.js"

argOps = ['op|','op&','op^','op+','op-','op*','op/','op%','op**','op<<','op>>','op>>>','op<','op>','op<=','op>=','op==','op!=']
needsLeft = ['*','/','%','^','&','|','<','>','=','==','and','or','**','<<','>>','>>>','<=','>=','!=','is','instanceof','eql','+=','-=','*=','/=','%=','&=','|=','^=','?=']
numberFuncs = ['floor','ceil','round','abs','random','int','float','min','max','clamp']
listFuncs = ['first','last']

ParseUtils = (function ()
{
    function ParseUtils ()
    {}

    ParseUtils.prototype["prepareCallAssign"] = function (rhs)
    {
        if ((rhs != null ? rhs.switch : undefined))
        {
            rhs = {call:{callee:{parens:{exps:[{func:{arrow:{text:'=>'},body:{vars:[],exps:[rhs]}}}]}}}}
        }
        if ((rhs != null ? rhs.if : undefined))
        {
            if (this.ifSuitableForInline(rhs))
            {
                rhs.if.inline = true
            }
            else
            {
                rhs = {call:{callee:{parens:{exps:[{func:{arrow:{text:'=>'},body:{vars:[],exps:[rhs]}}}]}}}}
            }
        }
        return rhs
    }

    ParseUtils.prototype["shiftClose"] = function (rule, text, tokens, open)
    {
        if ((tokens[0] != null ? tokens[0].text : undefined) === text)
        {
            return tokens.shift()
        }
        if ((tokens[0] != null ? tokens[0].type : undefined) === 'nl' && (tokens[1] != null ? tokens[1].text : undefined) === text)
        {
            this.shiftNewline(rule,tokens)
            return tokens.shift()
        }
        if (open)
        {
            this.onError(`${rule} is missing closing ${text}`,{tok:open})
        }
        else
        {
            this.onError(`${rule} is missing closing ${text}`,{tokens:tokens})
        }
        return null
    }

    ParseUtils.prototype["shiftNewline"] = function (rule, tokens)
    {
        if (this.debug)
        {
            console.log(_k_.M3(_k_.y5(` ◂ ${_k_.w1(rule)}`)))
        }
        return tokens.shift()
    }

    ParseUtils.prototype["shiftNewlineTok"] = function (rule, tokens, tok, cond)
    {
        if ((tokens[0] != null ? tokens[0].type : undefined) === 'nl' && cond)
        {
            if ((tokens[1] != null ? tokens[1].col : undefined) === (tok != null ? tok.col : undefined))
            {
                return this.shiftNewline(rule,tokens)
            }
        }
    }

    ParseUtils.prototype["shiftNewlineElse"] = function (rule, tokens, tok)
    {
        var st

        if ((tokens[0] != null ? tokens[0].type : undefined) !== 'nl' || (tokens[1] != null ? tokens[1].text : undefined) !== 'else')
        {
            return
        }
        st = this.stmtTok
        if (tokens[1].col === tok.col || (st && st !== tok && st.line === tok.line && tokens[1].col === st.col))
        {
            return this.shiftNewline(rule,tokens)
        }
    }

    ParseUtils.prototype["nameMethods"] = function (mthds)
    {
        var m, name, _99_34_, _99_39_

        if ((mthds != null ? mthds.length : undefined))
        {
            var list = _k_.list(mthds)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                m = list[_a_]
                if (name = ((_99_34_=m.keyval) != null ? (_99_39_=_99_34_.key) != null ? _99_39_.text : undefined : undefined))
                {
                    if (((m.keyval.val != null ? m.keyval.val.func : undefined) != null))
                    {
                        m.keyval.val.func.name = {type:'name',text:name,line:m.keyval.key.line,col:m.keyval.key.col}
                    }
                }
            }
        }
        return mthds
    }

    ParseUtils.prototype["then"] = function (id, tokens)
    {
        var block, thn

        if ((tokens[0] != null ? tokens[0].text : undefined) === 'then')
        {
            tokens.shift()
            if (_k_.in((tokens[0] != null ? tokens[0].type : undefined),['block','nl']))
            {
                this.verb('empty then!')
                thn = []
            }
            else
            {
                this.push('then')
                thn = this.exps(id,tokens,'nl')
                this.pop('then')
            }
        }
        else if ((tokens[0] != null ? tokens[0].type : undefined) === 'block')
        {
            block = tokens.shift()
            this.push('then')
            thn = this.exps(id,block.tokens)
            this.pop('then')
            if (block.tokens.length)
            {
                if (this.debug)
                {
                    print.tokens('then: dangling block tokens',tokens)
                }
                while (block.tokens.length)
                {
                    this.verb('unshift',block.tokens.slice(-1)[0])
                    tokens.unshift(block.tokens.pop())
                }
                if (this.debug)
                {
                    print.tokens('then after unshifting dangling block tokens',tokens)
                }
            }
        }
        else
        {
            this.verb(`no then and no block after ${id}!`)
        }
        return thn
    }

    ParseUtils.prototype["block"] = function (id, tokens)
    {
        var block, exps, nl, origTokens

        if ((tokens[0] != null ? tokens[0].type : undefined) === 'block')
        {
            origTokens = tokens
            block = tokens.shift()
            tokens = block.tokens
            nl = null
        }
        else
        {
            nl = 'nl'
        }
        this.push('▸' + id)
        exps = this.exps(id,tokens,nl)
        this.pop('▸' + id)
        if (block && block.tokens.length)
        {
            if (this.debug)
            {
                print.tokens('dangling block tokens',tokens)
            }
            while (block.tokens.length)
            {
                this.verb('unshift',block.tokens.slice(-1)[0])
                origTokens.unshift(block.tokens.pop())
            }
            if (this.debug)
            {
                print.tokens('block after unshifting dangling block tokens',origTokens)
            }
        }
        return exps
    }

    ParseUtils.prototype["elseBlock"] = function (tokens)
    {
        var blocked, exps, tok

        tok = tokens.shift()
        blocked = (tokens[0] != null ? tokens[0].type : undefined) === 'block'
        exps = this.block('else',tokens)
        if (_k_.empty((exps)) && !blocked && !tok.commented)
        {
            this.onError('else is empty',{tok:tok})
        }
        return exps
    }

    ParseUtils.prototype["subBlocks"] = function (tokens)
    {
        var elseTokens, subbs, t

        subbs = [[]]
        if (tokens.slice(-1)[0].type === 'block' && tokens.slice(-1)[0].tokens[0].text === 'then')
        {
            elseTokens = tokens.pop().tokens
            elseTokens[0].text = 'else'
        }
        if ((tokens[0] != null ? tokens[0].text : undefined) === 'then')
        {
            tokens[0].text = 'else'
            return [tokens]
        }
        while (!_k_.empty(tokens))
        {
            t = tokens.shift()
            if (t.type === 'nl')
            {
                if (_k_.in((tokens[0] != null ? tokens[0].text : undefined),')}]'))
                {
                    subbs.slice(-1)[0].push(t)
                }
                else
                {
                    subbs.push([])
                    if ((tokens[0] != null ? tokens[0].text : undefined) === 'then')
                    {
                        tokens[0].text = 'else'
                    }
                }
            }
            else
            {
                subbs.slice(-1)[0].push(t)
            }
        }
        if (elseTokens)
        {
            subbs.push(elseTokens)
        }
        return subbs
    }

    ParseUtils.prototype["isSuitableForImplicitCall"] = function (e)
    {
        return (!(_k_.in(e.type,this.kode.literals))) && (!(_k_.in(e.type,['punct','comment','op','section','test','func']))) && (!(_k_.in(e.text,['null','undefined','Infinity','NaN','if','then','else','for','while']))) && !e.array && !e.object && !e.keyval && !e.operation && !e.incond && !e.spread && !e.qmrkop
    }

    ParseUtils.prototype["ifSuitableForInline"] = function (e)
    {
        var ei

        if (e.if)
        {
            if ((e.if.then != null ? e.if.then.length : undefined) > 1)
            {
                return false
            }
            if ((e.if.then != null ? e.if.then[0].if : undefined))
            {
                if (!this.ifSuitableForInline(e.if.then[0]))
                {
                    return false
                }
            }
            if ((e.if.else != null ? e.if.else.length : undefined) > 1)
            {
                return false
            }
            if ((e.if.else != null ? e.if.else[0].if : undefined))
            {
                if (!this.ifSuitableForInline(e.if.else[0]))
                {
                    return false
                }
            }
            var list = _k_.list(e.if.elifs)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                ei = list[_a_]
                if (!this.ifSuitableForInline(ei))
                {
                    return false
                }
            }
            return true
        }
        if (e.elif)
        {
            if ((e.elif.then != null ? e.elif.then.length : undefined) > 1)
            {
                return false
            }
            if ((e.elif.then != null ? e.elif.then[0].if : undefined))
            {
                if (!this.ifSuitableForInline(e.elif.then[0]))
                {
                    return false
                }
            }
            return true
        }
        return false
    }

    ParseUtils.prototype["stackAllowsBlockArg"] = function ()
    {
        var s

        s = this.stack.filter(function (s)
        {
            return _k_.in(s,['if','for','while','then','class','function','{',':','switch','when','▸body','try','catch'])
        })
        if (_k_.empty(s))
        {
            return true
        }
        if (_k_.in(s.slice(-1)[0],['then','▸body']))
        {
            return true
        }
        return false
    }

    ParseUtils.prototype["isOperandInArgs"] = function ()
    {
        var i

        i = this.stack.length
        while (i > 0 && _k_.in(this.stack[i - 1],argOps))
        {
            i--
        }
        return i < this.stack.length && _k_.in(this.stack[i - 1],['▸args','args(','(','call',':','{'])
    }

    ParseUtils.prototype["leftOperandError"] = function (tok, nxt)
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

    ParseUtils.prototype["returnError"] = function (tok)
    {
        var b, i, isValue, s, stack

        isValue = function (s)
        {
            return _k_.in(s,['▸args','▸return']) || (_k_.isStr(s) && s.startsWith('op'))
        }
        stack = this.stack.slice(0).reverse()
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

    ParseUtils.prototype["loopError"] = function (tok, tokens)
    {
        var s, t

        var list = _k_.list(this.stack.slice(0).reverse())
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

    ParseUtils.prototype["noThenAhead"] = function (tokens)
    {
        var ti

        if ((tokens[1] != null ? tokens[1].type : undefined) === 'block')
        {
            return false
        }
        ti = 0
        while (++ti < tokens.length)
        {
            if (tokens[ti].text === 'then')
            {
                if (tokens[ti].col > tokens[ti - 1].col + tokens[ti - 1].text.length)
                {
                    return false
                }
            }
            if (_k_.in(tokens[ti].type,['nl','block']))
            {
                return true
            }
        }
        return true
    }

    ParseUtils.prototype["funcAhead"] = function (tokens)
    {
        var depth, t, ti

        depth = 0
        ti = -1
        while (++ti < tokens.length)
        {
            t = tokens[ti]
            if (t.type === 'func')
            {
                return true
            }
            if (_k_.in(t.text,['(',')']))
            {
                return false
            }
            if (t.text === '{')
            {
                depth++
            }
            if (t.text === '}')
            {
                depth--
            }
            if (t.text === ':' && t.type === 'punct' && depth === 0 && (tokens[ti - 2] != null ? tokens[ti - 2].text : undefined) !== '=')
            {
                return false
            }
            if (_k_.in(tokens[ti].type,['nl','block']))
            {
                return false
            }
            if (tokens[ti].text === '.')
            {
                if (!_k_.empty(tokens.slice(0, typeof ti === 'number' ? ti : -1).filter(function (t)
                    {
                        return t.text === '='
                    })))
                {
                    continue
                }
                else
                {
                    return false
                }
            }
        }
        return false
    }

    ParseUtils.prototype["checkPostfix"] = function (e, nxt)
    {
        if (e.type !== 'var' && !(e.prop || e.index))
        {
            this.onError(`${nxt.text} is missing a variable to increment`,{tok:nxt})
        }
        return true
    }

    ParseUtils.prototype["assertError"] = function (tok, tokens)
    {
        var nxt, top

        nxt = tokens[0]
        if ((nxt != null ? nxt.type : undefined) === 'op' && _k_.in(nxt.text,needsLeft) && nxt.line === tok.line)
        {
            return this.onError(`${nxt.text} is missing a left operand`,{tok:nxt})
        }
        top = this.stack.slice(-1)[0]
        if (this.stmtTok !== tok || _k_.in(top,['▸args','▸return','args(','(','[','{',':','call']) || (_k_.isStr(top) && top.startsWith('op')))
        {
            return this.onError('▴ must start a statement',{tok:tok})
        }
    }

    ParseUtils.prototype["assertArgsError"] = function (tok, args)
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

    ParseUtils.prototype["boolArgError"] = function (tok, args)
    {
        var a, kind, _366_45_, _366_51_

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
            if ((a != null ? (_366_45_=a.parens) != null ? (_366_51_=_366_45_.exps) != null ? _366_51_.length : undefined : undefined : undefined) === 1)
            {
                a = a.parens.exps[0]
            }
            if ((a != null ? a.assert : undefined))
            {
                return this.onError(`${tok.text} needs ${kind}, not a boolean`,{tok:a.assert.qmrk})
            }
        }
    }

    ParseUtils.prototype["bothSidesGlued"] = function (op, nxt)
    {
        if (nxt && _k_.in(nxt.type,['var','num']) && nxt.line === op.line && nxt.col === op.col + op.text.length)
        {
            return this.onError(`${op.text} can't be glued to both sides`,{tok:op})
        }
    }

    ParseUtils.prototype["sheapPush"] = function (type, text)
    {
        this.sheap.push({type:type,text:text})
        if (this.debug)
        {
            return print.sheap(this.sheap)
        }
    }

    ParseUtils.prototype["sheapPop"] = function (m, t)
    {
        var popped

        popped = this.sheap.pop()
        if (popped.text !== t && popped.text !== _k_.trim(t,"'"))
        {
            console.error('wrong pop?',popped.text,t)
        }
        if (this.debug)
        {
            return print.sheap(this.sheap,popped)
        }
    }

    ParseUtils.prototype["push"] = function (node)
    {
        if (this.debug)
        {
            print.stack(this.stack,node)
        }
        this.stack.push(node)
        return this.sheapPush('stack',node)
    }

    ParseUtils.prototype["pop"] = function (n)
    {
        var p

        p = this.stack.pop()
        this.sheapPop('stack',p)
        if (p !== n)
        {
            console.error("unexpected pop!",p,n)
        }
        if (this.debug)
        {
            return print.stack(this.stack,p,function (s)
            {
                return _k_.W1(_k_.w1(s))
            })
        }
    }

    ParseUtils.prototype["verb"] = function (...args)
    {
        if (this.debug)
        {
            return console.log(...args)
        }
    }

    return ParseUtils
})()

export default ParseUtils;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicGFyc2V1dGlscy5qcyIsInNvdXJjZXMiOlsiLi4vLi4va29kZS9rb2RlL3BhcnNldXRpbHMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNNLFlBQUE7O0FBRU4sVUFBVSxNQUFNLE1BQU0sTUFBTSxNQUFNLE1BQU0sTUFBTSxNQUFNLE1BQU0sT0FBTyxPQUFPLE9BQU8sUUFBUSxNQUFNLE1BQU0sT0FBTyxPQUFPLE9BQU87QUFFeEgsYUFBYSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxLQUFLLE1BQU0sS0FBSyxLQUFLLEtBQUssS0FBSyxNQUFNLEtBQUssS0FBSyxLQUFLLEtBQUssYUFBYSxNQUFNLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSztBQUVySyxlQUFlLFFBQVEsT0FBTyxRQUFRLE1BQU0sU0FBUyxNQUFNLFFBQVEsTUFBTSxNQUFNO0FBRS9FLGFBQWEsUUFBUTs7QUFFcEIsY0FBRDs7Ozs7MEJBRUksZ0NBQW1COzthQUVaLGNBQUEsSUFBSzs7WUFDSixPQUNJLE1BQ0ksUUFDSSxRQUNJLE9BQ1ksTUFDSSxPQUNJLEtBQU0sTUFDVixNQUNJLFFBQ0EsTUFBTzs7YUFHNUMsY0FBQSxJQUFLOztnQkFDRCxLQUFDLG9CQUFvQjs7Z0JBQ3BCLElBQUksR0FBRyxTQUFTOzs7O2dCQUVoQixPQUNJLE1BQ0ksUUFDSSxRQUNJLE9BQ1ksTUFDSSxPQUNJLEtBQU0sTUFDVixNQUNJLFFBQ0EsTUFBTzs7O2VBRW5EOzs7MEJBTUoseUJBQVksTUFBSyxNQUFLLFFBQU87O2FBRXRCLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVE7O21CQUNYLE9BQU87O2FBRWYsT0FBTyxhQUFQLE9BQU8sR0FBSSxzQkFBUSxTQUFTLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVE7O1lBQzlDLEtBQUMsYUFBYSxLQUFNO21CQUNiLE9BQU87O1lBRWY7O1lBQ0MsS0FBQyxXQUFXLDJCQUEyQixRQUFPLElBQUk7Ozs7WUFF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
