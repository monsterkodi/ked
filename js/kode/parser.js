var _k_ = {extend: function (c,p) {for (var k in p) { if (Object.hasOwn(p, k)) c[k] = p[k] } function ctor() { this.constructor = c; } ctor.prototype = p.prototype; c.prototype = new ctor(); c.__super__ = p.prototype; return c;}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, noon: function (obj) { 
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
            e.if.else = this.elseBlock(tokens)
        }
        this.pop('if')
        return e
    }

    Parser.prototype["ifBlock"] = function (tok, tokens, e)
    {
        var cond, subbs, thn, _104_23_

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
                e.if.else = this.elseBlock(tokens)
                break
            }
            cond = this.exp(tokens)
            thn = this.then('elif',tokens)
            e.if.elifs = ((_104_23_=e.if.elifs) != null ? _104_23_ : [])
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
        if (!(_k_.in((inof != null ? inof.text : undefined),['in','of'])))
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
        var by, step, _167_40_

        if ((tokens[0] != null ? tokens[0].text : undefined) !== 'by')
        {
            return
        }
        by = tokens.shift()
        if (!(list.slice || ((_167_40_=list.array) != null ? _167_40_.items[0] != null ? _167_40_.items[0].slice : undefined : undefined)))
        {
            this.onError("'by' needs a range (for i in a..b by -1)",{tok:by})
        }
        step = this.exp(tokens)
        if (!step)
        {
            this.onError("'by' is missing the step",{tok:by})
        }
        this.kode.errors.step(step)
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
        if (!(_k_.in((inof != null ? inof.text : undefined),['in','of'])))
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
            return this.error({pop:'switch',msg:'switch is missing its cases',tokens:tokens})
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
                    e.switch.else = this.elseBlock(tokens)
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
                e.switch.else = this.elseBlock(tokens)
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
        if (!name || !(_k_.in(name.type,['var','keyword','op'])))
        {
            this.onError('class is missing a name',{tok:tok})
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

        if ((args != null ? args.parens : undefined))
        {
            this.kode.errors.params(args.parens.exps)
        }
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
        this.boolArgError(tok,args)
        this.assertArgsError(tok,args)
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
        var arg, e, rhs, wasPrefix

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
        if (!lhs && _k_.in(op.text,['first','last']))
        {
            this.boolArgError(op,[rhs])
        }
        if (_k_.in(op.text,['++','--']) && !lhs && rhs && rhs.type !== 'op')
        {
            arg = rhs
            while ((arg.operation != null ? arg.operation.lhs : undefined))
            {
                arg = arg.operation.lhs
            }
            this.checkPostfix(arg,op)
        }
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
        this.kode.errors.assign(e.operation)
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
        close = this.shiftClose('array',']',tokens,open)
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
        var dots, inFor, nxt, upto

        dots = tokens.shift()
        nxt = tokens[0]
        if (!nxt || _k_.in(nxt.type,['nl','block']) || _k_.in(nxt.text,[']',')','}',';',',']))
        {
            if (this.stack.slice(-1)[0] !== 'idx')
            {
                this.rangeEndError(from,dots)
            }
            else if ((nxt != null ? nxt.text : undefined) !== ']')
            {
                this.onError("slice is missing the end",{tok:dots})
            }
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
                if (this.stack.slice(-1)[0] === 'idx')
                {
                    this.onError("slice is missing the end",{tok:dots})
                }
                else
                {
                    this.rangeEndError(from,dots)
                }
            }
        }
        return {slice:{from:from,dots:dots,upto:upto}}
    }

    Parser.prototype["rangeEndError"] = function (from, dots)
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
        close = this.shiftClose('index',']',tokens,open)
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
        close = this.shiftClose('parens',')',tokens,open)
        this.pop('(')
        if (comp = this.lcomp(exps))
        {
            return comp
        }
        p = {parens:{open:open,exps:exps,close:close}}
        if ((tokens[0] != null ? tokens[0].type : undefined) !== 'func')
        {
            if (this.juxtaposed(exps))
            {
                this.juxta.push(p)
            }
            this.kode.errors.parens(p.parens)
        }
        return p
    }

    Parser.prototype["argsWithoutParens"] = function (firstArg, tokens)
    {
        var e, exps, p

        this.push('◯rgs')
        tokens.unshift(firstArg)
        exps = this.exps('◯rgs',tokens)
        this.pop('◯rgs')
        p = {parens:{open:{type:'paren',text:'('},exps:exps,close:{type:'paren',text:')'}}}
        if ((tokens[0] != null ? tokens[0].type : undefined) === 'func')
        {
            var list = _k_.list(exps)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                e = list[_a_]
                this.paramError(e)
            }
        }
        else
        {
            this.kode.errors.parens(p.parens)
        }
        return p
    }

    Parser.prototype["thisProp"] = function (e)
    {
        var _987_26_, _987_31_

        return (e != null ? (_987_26_=e.prop) != null ? (_987_31_=_987_26_.obj) != null ? _987_31_.type : undefined : undefined : undefined) === 'this'
    }

    Parser.prototype["paramError"] = function (e)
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

    Parser.prototype["defaultCallError"] = function (tok, tokens)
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

    Parser.prototype["bracketParamError"] = function (open, tokens)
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
        close = this.shiftClose('curly','}',tokens,open)
        this.pop('{')
        this.keyError(exps)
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

    Parser.prototype["keyError"] = function (exps)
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
        this.keyError(exps)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicGFyc2VyLmpzIiwic291cmNlcyI6WyIuLi8uLi9rb2RlL2tvZGUvcGFyc2VyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7T0FDYyxZQUFBO09BQU0sWUFBQTs7T0FDZCxZQUFBO0lBQVE7SUFBYTs7O0FBQzFCLFVBQUQ7O3VCQUFROzs7Ozs7c0JBZUosb0JBQU87O2dCQUVILFFBQ0EsS0FBTTs7O3NCQVFWLGlCQUFJLEtBQUk7Ozs7YUFFRCxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROzttQkFDaEIsS0FBQyxRQUFRLElBQUk7O1FBRW5CLEtBQUMsS0FBSztRQUNOLEtBQUMsWUFBWTtRQUNiLE9BQU8sS0FBQyxJQUFJO1FBQ1osS0FBQyxZQUFZO2FBRU47O1lBQ0gsS0FBQyxRQUFRLDZCQUE0QixJQUFJOztRQUU3QyxNQUFNLEtBQUMsS0FBSyxLQUFLO1FBRWpCLEtBQUksSUFDSSxLQUFRLEtBQ1IsS0FBUTtRQUVoQixLQUFDLGlCQUFpQixnQkFBZ0IsT0FBTzthQUV0QyxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROztZQUNsQixLQUFDLEtBQUs7WUFDTixLQUFDLElBQUk7bUJBQ0gsS0FBQyxRQUFRLElBQUksT0FBTzs7Z0JBRXBCLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVEsV0FBVyxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROztZQUVuRCxPQUFPO1lBQ1AsT0FBTztZQUVQLEVBQUUsR0FBRyxrQkFBTCxFQUFFLEdBQUc7WUFFTCxPQUFPLEtBQUMsSUFBSTtZQUVaLE1BQU0sS0FBQyxLQUFLLE9BQU87WUFFbkIsS0FBQyxpQkFBaUIscUJBQXFCLE9BQU87WUFFOUMsRUFBRSxHQUFHLE1BQU0sTUFDUCxNQUNJLEtBQU0sS0FDTixLQUFNOzthQUVmLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVE7O1lBRWxCLEVBQUUsR0FBRyxPQUFPLEtBQUMsVUFBVTs7UUFFM0IsS0FBQyxJQUFJO2VBQ0w7OztzQkFJSixzQkFBUyxLQUFJLFFBQU87Ozs7UUFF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
