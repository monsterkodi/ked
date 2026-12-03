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
        this.shiftNewlineTok('if after then',tokens,tok,(tokens[1] != null ? tokens[1].text : undefined) === 'else')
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
            this.shiftNewlineTok('if after elif then',tokens,tok,(tokens[1] != null ? tokens[1].text : undefined) === 'else')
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicGFyc2VyLmpzIiwic291cmNlcyI6WyIuLi8uLi9rb2RlL2tvZGUvcGFyc2VyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7T0FDYyxZQUFBO09BQU0sWUFBQTs7T0FDZCxZQUFBO0lBQVE7SUFBYTs7O0FBQzFCLFVBQUQ7O3VCQUFROzs7Ozs7c0JBZUosb0JBQU87O2dCQUVILFFBQ0EsS0FBTTs7O3NCQVFWLGlCQUFJLEtBQUk7Ozs7YUFFRCxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROzttQkFDaEIsS0FBQyxRQUFRLElBQUk7O1FBRW5CLEtBQUMsS0FBSztRQUNOLEtBQUMsWUFBWTtRQUNiLE9BQU8sS0FBQyxJQUFJO1FBQ1osS0FBQyxZQUFZO2FBRU47O1lBQ0gsS0FBQyxRQUFRLDZCQUE0QixJQUFJOztRQUU3QyxNQUFNLEtBQUMsS0FBSyxLQUFLO1FBRWpCLEtBQUksSUFDSSxLQUFRLEtBQ1IsS0FBUTtRQUVoQixLQUFDLGdCQUFnQixnQkFBZ0IsT0FBTyxLQUFJLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVE7YUFFNUQsT0FBTyxhQUFQLE9BQU8sR0FBSSxzQkFBUTs7WUFDbEIsS0FBQyxLQUFLO1lBQ04sS0FBQyxJQUFJO21CQUNILEtBQUMsUUFBUSxJQUFJLE9BQU87O2dCQUVwQixPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFRLFdBQVcsT0FBTyxhQUFQLE9BQU8sR0FBSSxzQkFBUTs7WUFFbkQsT0FBTztZQUNQLE9BQU87WUFFUCxFQUFFLEdBQUcsa0JBQUwsRUFBRSxHQUFHO1lBRUwsT0FBTyxLQUFDLElBQUk7WUFFWixNQUFNLEtBQUMsS0FBSyxPQUFPO1lBRW5CLEtBQUMsZ0JBQWdCLHFCQUFxQixPQUFPLEtBQUksT0FBTyxhQUFQLE9BQU8sR0FBSSxzQkFBUTtZQUVwRSxFQUFFLEdBQUcsTUFBTSxNQUNQLE1BQ0ksS0FBTSxLQUNOLEtBQU07O2FBRWYsT0FBTyxhQUFQLE9BQU8sR0FBSSxzQkFBUTs7WUFFbEIsT0FBTztZQUVQLEVBQUUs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
//# sourceURL=../../kode/kode/parser.kode
