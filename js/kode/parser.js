var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, noon: function (obj) { 
    var pad = function (s, l) { while (s.length < l) { s += ' ' }; return s }; 
    var esc = function (k, arry) { var es, sp; if (0 <= k.indexOf('\n')) { sp = k.split('\n'); es = sp.map(function (s) { return esc(s,arry) }); es.unshift('...'); es.push('...'); return es.join('\n') } if (k === '' || k === '...' || _k_.in(k[0],[' ','#','|']) || _k_.in(k[k.length - 1],[' ','#','|'])) { k = '|' + k + '|' } else if (arry && /  /.test(k)) { k = '|' + k + '|' }; return k }; 
    var pretty = function (o, ind, seen) { var k, kl, l, v, mk = 4; if (Object.keys(o).length > 1) { for (k in o) { if (Object.hasOwn(o,k)) { kl = parseInt(Math.ceil((k.length + 2) / 4) * 4); mk = Math.max(mk,kl); if (mk > 32) { mk = 32; break } } } }; l = []; var keyValue = function (k, v) { var i, ks, s, vs; s = ind; k = esc(k,true); if (k.indexOf('  ') > 0 && k[0] !== '|') { k = '|'+k+'|' } else if (k[0] !== '|' && k[k.length - 1] === '|') { k = '|' + k } else if (k[0] === '|' && k[k.length - 1] !== '|') { k += '|' }; ks = pad(k,Math.max(mk,k.length + 2)); i = pad(ind + '    ',mk); s += ks; vs = toStr(v,i,false,seen); if (vs[0] === '\n') { while (s[s.length - 1] === ' ') { s = s.substr(0,s.length - 1) } }; s += vs; while (s[s.length - 1] === ' ') { s = s.substr(0,s.length - 1) }; return s }; for (k in o) { if (Object.hasOwn(o,k)) { l.push(keyValue(k,o[k])) } }; return l.join('\n') }; 
    var toStr = function (o, ind = '', arry = false, seen = []) { var s, t, v; if (!(o != null)) { if (o === null) { return 'null' }; if (o === undefined) { return 'undefined' }; return '<?>' }; switch (t = typeof(o)) { case 'string': {return esc(o,arry)}; case 'object': { if (_k_.in(o,seen)) { return '<v>' }; seen.push(o); if ((o.constructor != null ? o.constructor.name : undefined) === 'Array') { s = ind !== '' && arry && '.' || ''; if (o.length && ind !== '') { s += '\n' }; s += (function () { var result = []; var list = _k_.list(o); for (var li = 0; li < list.length; li++)  { v = list[li];result.push(ind + toStr(v,ind + '    ',true,seen))  } return result }).bind(this)().join('\n') } else if ((o.constructor != null ? o.constructor.name : undefined) === 'RegExp') { return o.source } else { s = (arry && '.\n') || ((ind !== '') && '\n' || ''); s += pretty(o,ind,seen) }; return s } default: return String(o) }; return '<???>' }; 
    return toStr(obj);
}}

var Parser

import print from "./print.js"
import parse from "./parse.js"

import utils from "./utils.js"
let firstLineCol = utils.firstLineCol
let lastLineCol = utils.lastLineCol


Parser = (function ()
{
    _k_.extend(Parser, parse)
    function Parser ()
    {
        return Parser.__super__.constructor.apply(this, arguments)
    }

    Parser.prototype["scope"] = function (exps)
    {
        return {vars:[],exps:exps}
    }

    Parser.prototype["if"] = function (tok, tokens)
    {
        var cond, e, thn, _61_23_

        if ((tokens[0] != null ? tokens[0].type : undefined) === 'block')
        {
            return this.ifBlock(tok,tokens)
        }
        this.push('if')
        this.lockBlock = true
        cond = this.exp(tokens)
        this.lockBlock = false
        if (!cond)
        {
            this.onError("if is missing a condition",{tok:tok})
        }
        thn = this.then('if',tokens)
        e = {if:{cond:cond,then:thn}}
        this.shiftNewlineElse('if after then',tokens,tok)
        if ((tokens[0] != null ? tokens[0].type : undefined) === 'block')
        {
            this.verb('block after if then -> switch to block mode')
            this.pop('if')
            return this.ifBlock(tok,tokens,e)
        }
        while ((tokens[0] != null ? tokens[0].text : undefined) === 'else' && (tokens[1] != null ? tokens[1].text : undefined) === 'if')
        {
            tokens.shift()
            tokens.shift()
            e.if.elifs = ((_61_23_=e.if.elifs) != null ? _61_23_ : [])
            cond = this.exp(tokens)
            thn = this.then('elif',tokens)
            this.shiftNewlineElse('if after elif then',tokens,tok)
            e.if.elifs.push({elif:{cond:cond,then:thn}})
        }
        if ((tokens[0] != null ? tokens[0].text : undefined) === 'else')
        {
            tokens.shift()
            e.if.else = this.block('else',tokens)
        }
        this.pop('if')
        return e
    }

    Parser.prototype["ifBlock"] = function (tok, tokens, e)
    {
        var cond, subbs, thn, _107_23_

        this.push('if')
        subbs = this.subBlocks(tokens.shift().tokens)
        if (!e)
        {
            tokens = subbs.shift()
            e = {if:{cond:this.exp(tokens),then:this.then('if',tokens)}}
        }
        while (subbs.length)
        {
            tokens = subbs.shift()
            if ((tokens[0] != null ? tokens[0].text : undefined) === 'else')
            {
                tokens.shift()
                e.if.else = this.block('else',tokens)
                break
            }
            cond = this.exp(tokens)
            thn = this.then('elif',tokens)
            e.if.elifs = ((_107_23_=e.if.elifs) != null ? _107_23_ : [])
            e.if.elifs.push({elif:{cond:cond,then:thn}})
        }
        this.pop('if')
        return e
    }

    Parser.prototype["ifTail"] = function (e, tok, tokens)
    {
        var cond

        cond = this.exp(tokens)
        if (!cond)
        {
            this.onError('if is missing a condition',{tok:tok})
        }
        return {if:{cond:cond,then:[e]}}
    }

    Parser.prototype["for"] = function (tok, tokens)
    {
        var f, inof, list, step, thn, vals

        this.push('for')
        vals = this.exps('for vals',tokens)
        if (!(vals != null ? vals.length : undefined))
        {
            this.onError("for is missing the variable to iterate",{tok:tok})
        }
        if (vals.length === 1)
        {
            vals = vals[0]
        }
        inof = tokens.shift()
        if (!inof)
        {
            this.onError("for is missing 'in' or 'of'",{tok:tok})
        }
        list = this.exp(tokens)
        if (!list)
        {
            this.onError("for is missing the list to iterate",{tok:tok})
        }
        step = this.forStep(list,tokens)
        thn = this.then('for',tokens)
        this.pop('for')
        f = {vals:vals,inof:inof,list:list,then:thn}
        if (step)
        {
            f.step = step
        }
        return {for:f}
    }

    Parser.prototype["forStep"] = function (list, tokens)
    {
        var by, step, _170_40_

        if ((tokens[0] != null ? tokens[0].text : undefined) !== 'by')
        {
            return
        }
        by = tokens.shift()
        if (!(list.slice || ((_170_40_=list.array) != null ? _170_40_.items[0] != null ? _170_40_.items[0].slice : undefined : undefined)))
        {
            this.onError("'by' needs a range (for i in a..b by -1)",{tok:by})
        }
        step = this.exp(tokens)
        if (!step)
        {
            this.onError("'by' is missing the step",{tok:by})
        }
        return step
    }

    Parser.prototype["each"] = function (e, tokens)
    {
        var ech

        ech = tokens.shift()
        return {each:{lhs:e,each:ech,fnc:this.exp(tokens)}}
    }

    Parser.prototype["forTail"] = function (e, tok, tokens)
    {
        var f, inof, list, step, vals

        this.push('for')
        vals = this.exps('for vals',tokens)
        if (!(vals != null ? vals.length : undefined))
        {
            this.onError("for is missing the variable to iterate",{tok:tok})
        }
        if (vals.length === 1)
        {
            vals = vals[0]
        }
        inof = tokens.shift()
        if (!inof)
        {
            this.onError("for is missing 'in' or 'of'",{tok:tok})
        }
        list = this.exp(tokens)
        if (!list)
        {
            this.onError("for is missing the list to iterate",{tok:tok})
        }
        step = this.forStep(list,tokens)
        this.pop('for')
        f = {vals:vals,inof:inof,list:list,then:[e]}
        if (step)
        {
            f.step = step
        }
        return {for:f}
    }

    Parser.prototype["while"] = function (tok, tokens)
    {
        var cond, thn

        this.push('while')
        cond = this.exp(tokens)
        if (!cond)
        {
            this.onError('while is missing a condition',{tok:tok})
        }
        thn = this.then('while',tokens)
        this.pop('while')
        return {while:{cond:cond,then:thn}}
    }

    Parser.prototype["whileTail"] = function (e, tok, tokens)
    {
        var cond

        cond = this.exp(tokens)
        if (!cond)
        {
            this.onError('while is missing a condition',{tok:tok})
        }
        return {while:{cond:cond,then:[e]}}
    }

    Parser.prototype["switch"] = function (tok, tokens)
    {
        var e, lastWhen, match, subbs, whens

        this.push('switch')
        match = this.exp(tokens)
        if ((tokens[0] != null ? tokens[0].type : undefined) === 'block')
        {
            tokens = tokens.shift().tokens
        }
        else
        {
            return this.error({pop:'switch',msg:'block expected!',tokens:tokens})
        }
        whens = []
        e = {switch:{match:match,whens:whens}}
        if ((tokens[0] != null ? tokens[0].text : undefined) !== 'when')
        {
            subbs = this.subBlocks(tokens)
            while (subbs.length)
            {
                tokens = subbs.shift()
                if ((tokens[0] != null ? tokens[0].text : undefined) === 'else')
                {
                    tokens.shift()
                    e.switch.else = this.block('else',tokens)
                    break
                }
                whens.push(this.when(null,tokens))
                if ((whens.slice(-2,-1)[0] != null) && _k_.empty(whens.slice(-2,-1)[0].when.then))
                {
                    whens.slice(-1)[0].when.vals = whens.slice(-2,-1)[0].when.vals.concat(whens.slice(-1)[0].when.vals)
                    whens.splice(-2,1)
                }
            }
        }
        else
        {
            while ((tokens[0] != null ? tokens[0].text : undefined) === 'when')
            {
                lastWhen = tokens[0]
                whens.push(this.exp(tokens))
                this.shiftNewlineTok('switch after when',tokens,lastWhen,_k_.in((tokens[1] != null ? tokens[1].text : undefined),['when','else']))
            }
            if ((tokens[0] != null ? tokens[0].text : undefined) === 'else')
            {
                tokens.shift()
                e.switch.else = this.block('else',tokens)
            }
        }
        this.pop('switch')
        return e
    }

    Parser.prototype["when"] = function (tok, tokens)
    {
        var thn, vals

        this.push('when')
        vals = []
        while (((tokens[0] != null) && (!(_k_.in(tokens[0].type,['block','nl']))) && tokens[0].text !== 'then'))
        {
            vals.push(this.exp(tokens))
        }
        thn = this.then('when',tokens)
        this.shiftNewlineTok('when with empty then',tokens,tok,_k_.empty(thn))
        this.pop('when')
        return {when:{vals:vals,then:thn}}
    }

    Parser.prototype["try"] = function (tok, tokens)
    {
        var ctch, errr, exps, fnlly

        this.push('try')
        exps = this.block('body',tokens)
        this.shiftNewlineTok('try body end',tokens,tok,_k_.in((tokens[1] != null ? tokens[1].text : undefined),['catch','finally']))
        if ((tokens[0] != null ? tokens[0].text : undefined) === 'catch')
        {
            this.push('catch')
            tokens.shift()
            if ((tokens[0] != null ? tokens[0].type : undefined) !== 'block')
            {
                errr = this.exp(tokens)
            }
            ctch = {errr:errr,exps:this.block('body',tokens)}
            this.pop('catch')
            this.shiftNewlineTok('try catch end',tokens,tok,(tokens[1] != null ? tokens[1].text : undefined) === 'finally')
        }
        if ((tokens[0] != null ? tokens[0].text : undefined) === 'finally')
        {
            tokens.shift()
            fnlly = this.block('body',tokens)
        }
        if (!ctch && !fnlly)
        {
            this.onError("try is missing catch or finally",{tok:tok})
        }
        this.pop('try')
        return {try:{exps:exps,catch:ctch,finally:fnlly}}
    }

    Parser.prototype["import"] = function (obj, tokens)
    {
        var toImport, token

        toImport = []
        while (token = tokens.shift())
        {
            if (token.type === 'nl')
            {
                break
            }
            toImport.push(token)
        }
        if (!toImport.length)
        {
            this.onError("import is missing what to import",{tok:obj})
        }
        return {import:{args:toImport}}
    }

    Parser.prototype["destructAhead"] = function (tokens)
    {
        var depth, i, t

        depth = 0
        var list = _k_.list(tokens)
        for (i = 0; i < list.length; i++)
        {
            t = list[i]
            if (_k_.in(t.type,['nl','block']))
            {
                return false
            }
            if (t.text === '{')
            {
                depth++
            }
            else if (t.text === '}')
            {
                if (depth === 0)
                {
                    return (tokens[i + 1] != null ? tokens[i + 1].text : undefined) === '=' && tokens[i + 1].type === 'op'
                }
                depth--
            }
        }
        return false
    }

    Parser.prototype["destruct"] = function (open, tokens)
    {
        var close, isName, key, keys, nameError, rhs, target

        keys = []
        nameError = (function (tok)
        {
            return this.onError("only names and renames can be destructured from an object",{tok:tok})
        }).bind(this)
        isName = function (tok)
        {
            return _k_.in((tok != null ? tok.type : undefined),['var','keyword','op']) && /^[A-Za-z_$][\w$]*$/.test(tok.text)
        }
        while ((tokens[0] != null ? tokens[0].text : undefined) !== '}')
        {
            key = tokens.shift()
            if (key.text === ',')
            {
                continue
            }
            if (!isName(key))
            {
                nameError(key)
            }
            target = key
            if ((tokens[0] != null ? tokens[0].text : undefined) === ':')
            {
                tokens.shift()
                target = tokens.shift()
                if (!isName(target))
                {
                    nameError(target || key)
                }
            }
            if (_k_.in(target.text,['first','last']) && target.type === 'keyword')
            {
                this.firstLastError(target)
            }
            this.nameIsReserved(target)
            keys.push({key:key,target:target})
        }
        close = tokens.shift()
        if (_k_.empty(keys))
        {
            nameError(close)
        }
        tokens.shift()
        rhs = this.exp(tokens)
        if (!rhs)
        {
            this.onError("missing expression on the right",{tok:close})
        }
        return {destruct:{keys:keys,rhs:rhs}}
    }

    Parser.prototype["use"] = function (obj, tokens)
    {
        var item, items, itemTok, module, moduleToks, name, nameTok, token, toUse

        toUse = []
        token = tokens.shift()
        if (!token || token.type === 'nl')
        {
            this.onError('use is missing what to use',{tok:obj})
        }
        moduleToks = []
        while (token)
        {
            module = token.text
            moduleToks = []
            if (token.type === 'var')
            {
                moduleToks.push(token)
            }
            if (module === '◆')
            {
                module = '.'
                tokens.unshift(token)
                break
            }
            while (tokens.length && tokens[0].type !== 'nl' && tokens[0].col === token.col + token.text.length)
            {
                token = tokens.shift()
                module += token.text
                if (token.type === 'var')
                {
                    moduleToks.push(token)
                }
            }
            toUse.push({type:'var',text:module,line:(moduleToks.slice(-1)[0] != null ? moduleToks.slice(-1)[0].line : undefined),col:(moduleToks.slice(-1)[0] != null ? moduleToks.slice(-1)[0].col : undefined),base:moduleToks[0]})
            if (tokens.length && (tokens[0].type === 'nl' || _k_.in(tokens[0].text,'▪●◆')))
            {
                break
            }
            token = tokens.shift()
        }
        items = []
        if (tokens.length && tokens[0].text === '▪')
        {
            tokens.shift()
            token = tokens.shift()
            while (token && token.type !== 'nl' && _k_.in(token.type,['var','keyword','bool','op']))
            {
                itemTok = token
                item = token.text
                while (tokens.length && tokens[0].type !== 'nl' && tokens[0].col === token.col + token.text.length)
                {
                    token = tokens.shift()
                    item += token.text
                }
                if (_k_.in(item,['first','last']))
                {
                    this.firstLastError(itemTok)
                }
                items.push({type:'var',text:item,line:(itemTok != null ? itemTok.line : undefined),col:(itemTok != null ? itemTok.col : undefined)})
                if (tokens.length && (tokens[0].type === 'nl' || _k_.in(tokens[0].text,'▪●◆')))
                {
                    break
                }
                if (!(_k_.in((tokens[0] != null ? tokens[0].type : undefined),['var','keyword','bool','op'])))
                {
                    break
                }
                token = tokens.shift()
            }
        }
        if (tokens.length && tokens[0].text === '◆' && !items.length)
        {
            toUse = []
            tokens.shift()
            token = tokens.shift()
            while (token && token.type !== 'nl')
            {
                itemTok = token
                item = module + '/' + token.text
                while (tokens.length && tokens[0].type !== 'nl' && tokens[0].col === token.col + token.text.length)
                {
                    token = tokens.shift()
                    item += token.text
                }
                toUse.push({type:'var',text:item,line:(itemTok != null ? itemTok.line : undefined),col:(itemTok != null ? itemTok.col : undefined),base:moduleToks[0]})
                if (tokens.length && (tokens[0].type === 'nl' || _k_.in(tokens[0].text,'▪●◆')))
                {
                    break
                }
                token = tokens.shift()
            }
        }
        if (tokens.length && tokens[0].text === '●')
        {
            tokens.shift()
            token = tokens.shift()
            nameTok = token
            name = (token != null ? token.text : undefined)
            while (tokens.length && tokens[0].type !== 'nl' && tokens[0].col === token.col + token.text.length)
            {
                token = tokens.shift()
                name += token.text
            }
            name = {type:'var',text:name,line:(nameTok != null ? nameTok.line : undefined),col:(nameTok != null ? nameTok.col : undefined)}
        }
        if (tokens.length && tokens[0].type !== 'nl')
        {
            this.onError('use has a dangling token',{tok:tokens[0]})
        }
        return {use:{toUse:toUse,items:items,name:name}}
    }

    Parser.prototype["export"] = function (obj, tokens)
    {
        var start, toExport

        toExport = []
        start = tokens.shift()
        if (!start)
        {
            this.onError("export is missing what to export",{tok:obj})
        }
        if (start.text === '{')
        {
            toExport = this.object('export',start.tokens)
        }
        else if (start.type === 'block')
        {
            toExport = this.block('export',start.tokens)
        }
        else
        {
            tokens.unshift(start)
            toExport = this.exp(tokens)
        }
        return {export:{args:toExport}}
    }

    Parser.prototype["dirFile"] = function (tok, tokens)
    {
        var token

        token = tokens.shift()
        return {dirFile:{type:'var',text:(token != null ? token.text : undefined),line:(token != null ? token.line : undefined),col:(token != null ? token.col : undefined)}}
    }

    Parser.prototype["main"] = function (tok, tokens)
    {
        var name

        name = tokens.shift()
        return {main:{exps:this.block('main',tokens),token:name}}
    }

    Parser.prototype["class"] = function (tok, tokens, type = 'class')
    {
        var e, name

        this.push('class')
        name = tokens.shift()
        if (!name || name.type === 'nl')
        {
            this.onError(`${type} is missing a name`,{tok:tok})
        }
        this.nameIsReserved(name)
        e = {}
        e[type] = {name:name}
        if (tok)
        {
            e[type].keyword = tok
        }
        if ((tokens[0] != null ? tokens[0].text : undefined) === 'extends')
        {
            tokens.shift()
            e[type].extends = this.exps('class extends',tokens,'nl')
        }
        if ((tokens[0] != null ? tokens[0].type : undefined) === 'block')
        {
            tokens = tokens.shift().tokens
            e[type].body = this.exps('class body',tokens)
            this.nameMethods(e[type].body)
        }
        this.pop('class')
        return e
    }

    Parser.prototype["function"] = function (tok, tokens)
    {
        return this.class(tok,tokens,'function')
    }

    Parser.prototype["func"] = function (args, arrow, tokens)
    {
        var body, e

        this.push('func')
        body = this.scope(this.block('body',tokens))
        this.pop('func')
        e = {func:{}}
        if (args)
        {
            e.func.args = args
        }
        e.func.arrow = arrow
        e.func.body = body
        return e
    }

    Parser.prototype["return"] = function (tok, tokens)
    {
        var e, val

        if ((tokens[0] != null ? tokens[0].type : undefined) !== 'nl')
        {
            val = this.block('return',tokens)
            if ((val != null ? val.length : undefined) > 1)
            {
                this.onError('unreachable code after return statement?',{tok:tok,tokens:tokens})
            }
            val = (val != null ? val[0] : undefined)
        }
        e = {return:{ret:tok}}
        if (val)
        {
            e.return.val = val
        }
        return e
    }

    Parser.prototype["await"] = function (tok, tokens)
    {
        var e

        if ((tokens[0] != null ? tokens[0].text : undefined) === 'return')
        {
            this.onError('⮐ must start a statement',{tok:tokens[0]})
        }
        e = {await:{exp:this.exp(tokens)}}
        return e
    }

    Parser.prototype["call"] = function (tok, tokens, qmrk)
    {
        var args, close, e, llc, open

        this.push('call')
        if (tok.token)
        {
            tok = tok.token
        }
        llc = lastLineCol(tok)
        if (tokens[0].text === '(' && tokens[0].line === llc.line && tokens[0].col === llc.col)
        {
            open = tokens.shift()
            if ((tokens[0] != null ? tokens[0].text : undefined) === ')')
            {
                args = []
            }
            else
            {
                this.push('args(')
                args = this.exps('(',tokens,')')
                this.pop('args(')
            }
        }
        else
        {
            if (_k_.in(tok.text,['typeof','new']))
            {
                this.push('▸arg')
                args = [this.exp(tokens)]
                this.pop('▸arg')
            }
            else
            {
                args = this.block('args',tokens)
            }
        }
        if (open)
        {
            if ((tokens[0] != null ? tokens[0].text : undefined) === ')')
            {
                close = tokens.shift()
            }
            else if ((tokens[0] != null ? tokens[0].type : undefined) === 'nl' && tokens[1].text === ')')
            {
                this.shiftNewline('implicit call ends',tokens)
                close = tokens.shift()
            }
        }
        if (open && !close)
        {
            this.onError("explicit call is missing closing bracket )",{tok:tok,tokens:tokens})
        }
        this.pop('call')
        if (!open && !_k_.empty(args))
        {
            this.checkGlued(tok,args[0])
        }
        if (!_k_.empty(args))
        {
            args[0] = this.prepareCallAssign(args[0])
        }
        e = {call:{callee:tok}}
        if (open)
        {
            e.call.open = open
        }
        if (qmrk)
        {
            e.call.qmrk = qmrk
        }
        e.call.args = args
        if (close)
        {
            e.call.close = close
        }
        return e
    }

    Parser.prototype["operation"] = function (lhs, op, tokens)
    {
        var e, rhs, wasPrefix

        if (op.text === '=')
        {
            if (_k_.empty(tokens))
            {
                this.onError("assignment without operand",{tok:lhs})
                return {operation:{lhs:lhs,operator:op}}
            }
            if (tokens[0].type === 'block')
            {
                this.blockAssign = true
                tokens = tokens.shift().tokens
            }
        }
        this.push(`op${op.text}`)
        wasPrefix = this.prefixOperand
        this.prefixOperand = !lhs
        rhs = this.exp(tokens)
        this.prefixOperand = wasPrefix
        if (!(_k_.in(op.text,['++','--']) && lhs))
        {
            if (!(_k_.in('(',this.stack)) && !(_k_.in('args(',this.stack)))
            {
                if ((rhs != null ? rhs.type : undefined) === 'paren' && _k_.in(rhs.text,[')',']','}']))
                {
                    this.onError('unmatched closing bracket',{tok:rhs})
                }
            }
            if (!rhs || (!lhs && rhs.type === 'op'))
            {
                if (op.text === 'is')
                {
                    this.onError("'is' is missing what to test against",{tok:op})
                }
                else
                {
                    this.onError(`${op.text} is missing a right operand`,{tok:op})
                }
            }
        }
        if ((rhs != null ? rhs.for : undefined))
        {
            this.onError("for loops don't return values, use map",{tok:op})
        }
        if ((rhs != null ? rhs.while : undefined))
        {
            this.onError("while loops don't return values",{tok:op})
        }
        if (op.text === '~' && lhs && !(lhs.type === 'op' && lhs.text === '~'))
        {
            this.onError('~ is not a binary operator',{tok:op})
        }
        delete this.blockAssign
        this.pop(`op${op.text}`)
        rhs = this.prepareCallAssign(rhs)
        if (op.text === '?=')
        {
            op.text = '='
            rhs = {qmrkop:{lhs:lhs,qmrk:{type:'op',text:'?',line:op.line,col:op.col},rhs:rhs}}
        }
        e = {operation:{}}
        if (lhs)
        {
            e.operation.lhs = lhs
        }
        e.operation.operator = op
        if (rhs)
        {
            e.operation.rhs = rhs
        }
        return e
    }

    Parser.prototype["incond"] = function (lhs, tokens)
    {
        var intok, rhs

        intok = tokens.shift()
        this.push('in?')
        rhs = this.exp(tokens)
        this.pop('in?')
        if (!rhs)
        {
            this.onError('in is missing a right operand',{tok:intok})
        }
        return {incond:{lhs:lhs,in:intok,rhs:rhs}}
    }

    Parser.prototype["array"] = function (open, tokens)
    {
        var close, comp, items

        if ((tokens[0] != null ? tokens[0].text : undefined) === ']')
        {
            return {array:{open:open,items:[],close:tokens.shift()}}
        }
        this.push('[')
        items = this.exps('[',tokens,']')
        close = this.shiftClose('array',']',tokens)
        this.pop('[')
        if (comp = this.lcomp(items))
        {
            return comp
        }
        return {array:{open:open,items:items,close:close}}
    }

    Parser.prototype["spread"] = function (e, tokens)
    {
        var dots

        dots = tokens.shift()
        if (_k_.in(e.type,['num','regex','bool']) || _k_.in(e.text,['null','undefined','Infinity','NaN']))
        {
            this.onError("… spreads arrays and strings (ranges are written 1..5)",{tok:dots})
        }
        if (!(_k_.in(this.stack.slice(-1)[0],['▸args','args(','[','◯rgs','('])))
        {
            this.onError("… only spreads into call arguments and arrays",{tok:dots})
        }
        return {spread:{exp:e,dots:dots}}
    }

    Parser.prototype["slice"] = function (from, tokens)
    {
        var dots, inFor, upto

        dots = tokens.shift()
        if ((tokens[0] != null ? tokens[0].text : undefined) === ']')
        {
            upto = null
        }
        else
        {
            inFor = this.stack.slice(-1)[0] === 'for'
            if (inFor)
            {
                this.push('▸by')
            }
            upto = this.exp(tokens)
            if (inFor)
            {
                this.pop('▸by')
            }
            if (!upto)
            {
                this.onError("slice is missing the end",{tok:dots})
            }
        }
        return {slice:{from:from,dots:dots,upto:upto}}
    }

    Parser.prototype["index"] = function (tok, tokens)
    {
        var close, open, slice

        this.push('idx')
        open = tokens.shift()
        if ((tokens[0] != null ? tokens[0].type : undefined) === 'dots')
        {
            slice = this.slice(null,tokens)
        }
        else
        {
            slice = this.exp(tokens)
        }
        close = this.shiftClose('index',']',tokens)
        this.pop('idx')
        return {index:{idxee:tok,open:open,slidx:slice,close:close}}
    }

    Parser.prototype["parens"] = function (open, tokens)
    {
        var close, comp, exps, p

        if ((tokens[0] != null ? tokens[0].text : undefined) === ')')
        {
            return {parens:{open:open,exps:[],close:tokens.shift()}}
        }
        this.push('(')
        exps = this.exps('(',tokens,')')
        close = this.shiftClose('parens',')',tokens)
        this.pop('(')
        if (comp = this.lcomp(exps))
        {
            return comp
        }
        p = {parens:{open:open,exps:exps,close:close}}
        if ((tokens[0] != null ? tokens[0].type : undefined) !== 'func' && this.juxtaposed(exps))
        {
            this.juxta.push(p)
        }
        return p
    }

    Parser.prototype["argsWithoutParens"] = function (firstArg, tokens)
    {
        var exps

        this.push('◯rgs')
        tokens.unshift(firstArg)
        exps = this.exps('◯rgs',tokens)
        this.pop('◯rgs')
        return {parens:{open:{type:'paren',text:'('},exps:exps,close:{type:'paren',text:')'}}}
    }

    Parser.prototype["lcomp"] = function (exps)
    {
        if (_k_.empty(exps))
        {
            return
        }
        if (!exps[0]['for'])
        {
            return
        }
        return {lcomp:exps[0]}
    }

    Parser.prototype["curly"] = function (open, tokens)
    {
        var close, exps

        if ((tokens[0] != null ? tokens[0].text : undefined) === '}')
        {
            return {object:{open:open,keyvals:[],close:tokens.shift()}}
        }
        this.push('{')
        exps = this.exps('{',tokens,'}')
        if (exps.length && this.unusableKey(tokens))
        {
            this.onError("malformed object value",{tokens:tokens})
        }
        close = this.shiftClose('curly','}',tokens)
        this.pop('{')
        return {object:{open:open,keyvals:exps,close:close}}
    }

    Parser.prototype["arrowAhead"] = function (tokens)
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

    Parser.prototype["unusableKey"] = function (tokens)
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

    Parser.prototype["object"] = function (key, tokens)
    {
        var block, exps, flc, literals, rest

        this.push('{')
        flc = firstLineCol(key)
        exps = [this.keyval(key,tokens)]
        literals = this.kode.atoms.concat(['keyword','op'])
        while (tokens.length)
        {
            if ((tokens[0] != null ? tokens[0].type : undefined) === 'nl')
            {
                if (!(_k_.in((tokens[1] != null ? tokens[1].type : undefined),literals)))
                {
                    break
                }
                if (!(_k_.in((tokens[2] != null ? tokens[2].text : undefined),': ')))
                {
                    break
                }
                if ((tokens[1] != null ? tokens[1].col : undefined) >= flc.col && !(_k_.in(tokens[1].text,'])')))
                {
                    this.shiftNewline('continue implicit object on nl...',tokens)
                    exps.push(this.exp(tokens))
                    continue
                }
                break
            }
            else if ((tokens[0] != null ? tokens[0].type : undefined) === 'block')
            {
                if (tokens[0].col >= flc.col || this.stack.slice(-1)[0] === '{' && _k_.in('section',this.stack))
                {
                    block = tokens.shift()
                    tokens = block.tokens
                    exps = exps.concat(this.exps('object',block.tokens))
                }
                break
            }
            else if ((tokens[0] != null ? tokens[0].line : undefined) === flc.line && !(_k_.in(tokens[0].text,'])};')))
            {
                if (tokens[0].type === 'keyword' && _k_.in(tokens[0].text,['if','for','while']) && (tokens[1] != null ? tokens[1].text : undefined) !== ':')
                {
                    break
                }
                rest = tokens.length
                exps = exps.concat(this.exps('object',tokens,';'))
                if (tokens.length === rest && this.unusableKey(tokens))
                {
                    this.onError("malformed object value",{tokens:tokens})
                }
                break
            }
            else
            {
                if (_k_.in(tokens[0].text,'])};'))
                {
                    break
                }
                if (!(_k_.in(tokens[0].type,literals)))
                {
                    break
                }
                if (this.debug)
                {
                    console.log('object ... exps?',key,tokens)
                }
                break
            }
        }
        this.pop('{')
        return {object:{keyvals:exps}}
    }

    Parser.prototype["keyval"] = function (key, tokens)
    {
        var block, col, colon, k, line, text, value

        if (_k_.empty(tokens))
        {
            this.onError(`keyval is missing tokens in:\n${_k_.noon(key)}`)
            return
        }
        colon = tokens.shift()
        this.push(':')
        if ((tokens[0] != null ? tokens[0].type : undefined) === 'block')
        {
            block = tokens.shift()
            value = this.exp(block.tokens)
        }
        else
        {
            value = this.exp(tokens)
        }
        this.pop(':')
        if (!value)
        {
            this.onError("key is missing a value",{tok:key})
        }
        k = {type:'key'}
        if (key.type)
        {
            k.text = key.text
            k.line = key.line
            k.col = key.col
        }
        else if (key.prop)
        {
            ;({line, col} = firstLineCol(key))
            text = this.kode.renderer.plain(this.kode.renderer.node(key))
            if ((text != null ? text.startsWith('this') : undefined))
            {
                if (text === 'this')
                {
                    text = '@'
                }
                else if (text.startsWith('this.'))
                {
                    text = '@' + text.slice(5)
                }
            }
            k.text = text
            k.line = line
            k.col = col
        }
        else
        {
            this.onError(`keyval is missing type or prop in:\n${_k_.noon(key)}`,{tokens:tokens})
        }
        return {keyval:{key:k,colon:colon,val:value}}
    }

    Parser.prototype["this"] = function (obj, tokens)
    {
        return {prop:{obj:obj,dot:{type:'punct',text:'.',line:obj.line,col:obj.col},prop:tokens.shift()}}
    }

    Parser.prototype["prop"] = function (obj, tokens)
    {
        var dot, prop

        dot = tokens.shift()
        prop = tokens.shift()
        if (!prop || !(_k_.in(prop.type,['var','keyword','bool','op'])))
        {
            this.onError("property access is missing property name",{tok:dot})
        }
        prop.type = 'var'
        return {prop:{obj:obj,dot:dot,prop:prop}}
    }

    Parser.prototype["assert"] = function (obj, tokens)
    {
        return {assert:{obj:obj,qmrk:tokens.shift()}}
    }

    Parser.prototype["qmrkop"] = function (lhs, tokens)
    {
        var qmrk, rhs

        this.push('?')
        qmrk = tokens.shift()
        if ((tokens[0] != null ? tokens[0].text : undefined) === ':')
        {
            this.onError(`${qmrk.text} is missing a right operand`,{tok:qmrk})
        }
        rhs = this.exp(tokens)
        if (!rhs)
        {
            this.onError(`${qmrk.text} is missing a right operand`,{tok:qmrk})
        }
        this.pop('?')
        return {qmrkop:{lhs:lhs,qmrk:qmrk,rhs:rhs}}
    }

    Parser.prototype["qmrkcolon"] = function (qmrkop, tokens)
    {
        var colon, rhs

        this.push(':')
        colon = tokens.shift()
        rhs = this.exp(tokens)
        if (!rhs)
        {
            this.onError(`${colon.text} is missing a right operand`,{tok:colon})
        }
        this.pop(':')
        return {qmrkcolon:{lhs:qmrkop.lhs,qmrk:qmrkop.qmrk,mid:qmrkop.rhs,colon:colon,rhs:rhs}}
    }

    Parser.prototype["section"] = function (tok, tokens)
    {
        var exps, title

        title = {type:'double',text:'"' + tok.text + '"',line:tok.line,col:tok.col}
        if (_k_.in('section',this.stack))
        {
            this.push('subsect')
            exps = this.block('subsect',tokens)
            this.pop('subsect')
            return {subsect:{title:title,slow:tok.slow,exps:exps}}
        }
        else
        {
            this.push('section')
            exps = this.block('section',tokens)
            this.pop('section')
            return {section:{title:title,slow:tok.slow,exps:exps}}
        }
    }

    Parser.prototype["compare"] = function (lhs, tokens)
    {
        var tok

        tok = tokens.shift()
        return {compare:{lhs:lhs,rhs:this.exp(tokens),async:tok.async,arrow:tok}}
    }

    Parser.prototype["error"] = function (o, tokens)
    {
        if (o.pop)
        {
            this.pop(o.pop)
        }
        return this.onError(o.msg,{tokens:tokens})
    }

    return Parser
})()

export default Parser;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicGFyc2VyLmpzIiwic291cmNlcyI6WyIuLi8uLi9rb2RlL2tvZGUvcGFyc2VyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7T0FDYyxZQUFBO09BQU0sWUFBQTs7T0FDZCxZQUFBO0lBQVE7SUFBYTs7O0FBQzFCLFVBQUQ7O3VCQUFROzs7Ozs7c0JBZUosb0JBQU87O2dCQUVILFFBQ0EsS0FBTTs7O3NCQVFWLGlCQUFJLEtBQUk7Ozs7YUFFRCxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROzttQkFDaEIsS0FBQyxRQUFRLElBQUk7O1FBRW5CLEtBQUMsS0FBSztRQUNOLEtBQUMsWUFBWTtRQUNiLE9BQU8sS0FBQyxJQUFJO1FBQ1osS0FBQyxZQUFZO2FBRU47O1lBQ0gsS0FBQyxRQUFRLDZCQUE0QixJQUFJOztRQUU3QyxNQUFNLEtBQUMsS0FBSyxLQUFLO1FBRWpCLEtBQUksSUFDSSxLQUFRLEtBQ1IsS0FBUTtRQUVoQixLQUFDLGlCQUFpQixnQkFBZ0IsT0FBTzthQUV0QyxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROztZQUNsQixLQUFDLEtBQUs7WUFDTixLQUFDLElBQUk7bUJBQ0gsS0FBQyxRQUFRLElBQUksT0FBTzs7Z0JBRXBCLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVEsV0FBVyxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROztZQUVuRCxPQUFPO1lBQ1AsT0FBTztZQUVQLEVBQUUsR0FBRyxrQkFBTCxFQUFFLEdBQUc7WUFFTCxPQUFPLEtBQUMsSUFBSTtZQUVaLE1BQU0sS0FBQyxLQUFLLE9BQU87WUFFbkIsS0FBQyxpQkFBaUIscUJBQXFCLE9BQU87WUFFOUMsRUFBRSxHQUFHLE1BQU0sTUFDUCxNQUNJLEtBQU0sS0FDTixLQUFNOzthQUVmLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVE7O1lBRWxCLE9BQU87WUFFUCxFQUFFLEdBQUcsT0FBTyxLQUFDLE1BQU0sT0FBTzs7UUFFOUIsS0FBQyxJQUFJO2VBQ0w7OztzQkFJSixzQkFBUyxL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
//# sourceURL=../../kode/kode/parser.kode
