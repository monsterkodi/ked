var _k_ = {k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}};_k_.M3=_k_.k.B256(_k_.k.M(3));_k_.y5=_k_.k.F256(_k_.k.y(5));_k_.w1=_k_.k.F256(_k_.k.w(1));_k_.W1=_k_.k.B256(_k_.k.W(1))

var argOps, ParseUtils

import print from "./print.js"

argOps = ['op|','op&','op^','op+','op-','op*','op/','op%','op**','op<<','op>>','op>>>','op<','op>','op<=','op>=','op==','op!=']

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

    ParseUtils.prototype["paramsAhead"] = function (tokens)
    {
        var depth, i, t

        depth = 1
        var list = _k_.list(tokens)
        for (i = 0; i < list.length; i++)
        {
            t = list[i]
            if (_k_.in(t.type,['nl','block']))
            {
                return false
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
                    return (tokens[i + 1] != null ? tokens[i + 1].type : undefined) === 'func'
                }
            }
        }
        return false
    }

    ParseUtils.prototype["endsObject"] = function (tokens, exps)
    {
        var t, _101_101_

        if (this.loneLiteral(tokens))
        {
            return true
        }
        t = tokens[0]
        return (t != null ? t.type : undefined) === 'paren' && _k_.in(t.text,['[','(','{']) && !this.kode.errors.callable((exps.slice(-1)[0] != null ? (_101_101_=exps.slice(-1)[0].keyval) != null ? _101_101_.val : undefined : undefined))
    }

    ParseUtils.prototype["loneLiteral"] = function (tokens)
    {
        return _k_.in((tokens[0] != null ? tokens[0].type : undefined),['single','double','triple','num']) && (tokens[1] != null ? tokens[1].text : undefined) !== ':'
    }

    ParseUtils.prototype["thenAsElse"] = function (tokens)
    {
        if ((tokens[0] != null ? tokens[0].text : undefined) === 'then' && tokens[0].type === 'keyword')
        {
            return tokens[0].text = 'else'
        }
    }

    ParseUtils.prototype["nameMethods"] = function (mthds)
    {
        var m, name, _120_34_, _120_39_

        if ((mthds != null ? mthds.length : undefined))
        {
            var list = _k_.list(mthds)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                m = list[_a_]
                if (name = ((_120_34_=m.keyval) != null ? (_120_39_=_120_34_.key) != null ? _120_39_.text : undefined : undefined))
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
            if (t.text === ';' && t.type === 'punct' && depth === 0)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicGFyc2V1dGlscy5qcyIsInNvdXJjZXMiOlsiLi4vLi4va29kZS9rb2RlL3BhcnNldXRpbHMua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUNNLFlBQUE7O0FBRU4sVUFBVSxNQUFNLE1BQU0sTUFBTSxNQUFNLE1BQU0sTUFBTSxNQUFNLE1BQU0sT0FBTyxPQUFPLE9BQU8sUUFBUSxNQUFNLE1BQU0sT0FBTyxPQUFPLE9BQU87O0FBRXZILGNBQUQ7Ozs7OzBCQUVJLGdDQUFtQjs7YUFFWixjQUFBLElBQUs7O1lBQ0osT0FDSSxNQUNJLFFBQ0ksUUFDSSxPQUNZLE1BQ0ksT0FDSSxLQUFNLE1BQ1YsTUFDSSxRQUNBLE1BQU87O2FBRzVDLGNBQUEsSUFBSzs7Z0JBQ0QsS0FBQyxvQkFBb0I7O2dCQUNwQixJQUFJLEdBQUcsU0FBUzs7OztnQkFFaEIsT0FDSSxNQUNJLFFBQ0ksUUFDSSxPQUNZLE1BQ0ksT0FDSSxLQUFNLE1BQ1YsTUFDSSxRQUNBLE1BQU87OztlQUVuRDs7OzBCQU1KLHlCQUFZLE1BQUssTUFBSyxRQUFPOzthQUV0QixPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROzttQkFDWCxPQUFPOzthQUVmLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVEsU0FBUyxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROztZQUM5QyxLQUFDLGFBQWEsS0FBTTttQkFDYixPQUFPOztZQUVmOztZQUNDLEtBQUMsV0FBVywyQkFBMkIsUUFBTyxJQUFJOzs7O1lBRWxELEtBQUMsV0FBVywyQkFBMkIsUUFBTyxPQUFPOztlQUN6RDs7OzBCQVFKLDJCQUFjLE1BQUs7O1lBRVosS0FBQzs7WUFBVyxZQUFJLE9BQUcsYUFBUyxPQUFHOztlQUNsQyxPQUFPOzs7MEJBRVgsOEJBQWlCLE1BQUssUUFBTyxLQUFJOzthQUUxQixPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFRLFFBQVM7O2lCQUN6QixPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFPLGNBQUEsSUFBSzs7dUJBQ3RCLEtBQUMsYUFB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
