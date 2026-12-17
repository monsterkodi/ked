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
        var cond, e, thn, _62_23_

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
        this.thenAsElse(tokens)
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
            e.if.elifs = ((_62_23_=e.if.elifs) != null ? _62_23_ : [])
            cond = this.exp(tokens)
            thn = this.then('elif',tokens)
            this.shiftNewlineElse('if after elif then',tokens,tok)
            this.thenAsElse(tokens)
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
        var cond, subbs, thn, _106_23_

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
            e.if.elifs = ((_106_23_=e.if.elifs) != null ? _106_23_ : [])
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
        var by, step, _169_40_

        if ((tokens[0] != null ? tokens[0].text : undefined) !== 'by')
        {
            return
        }
        by = tokens.shift()
        if (!(list.slice || ((_169_40_=list.array) != null ? _169_40_.items[0] != null ? _169_40_.items[0].slice : undefined : undefined)))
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
        var close, key, keys, rhs, target

        keys = []
        while ((tokens[0] != null ? tokens[0].text : undefined) !== '}')
        {
            key = tokens.shift()
            if (key.text === ',')
            {
                continue
            }
            target = key
            if ((tokens[0] != null ? tokens[0].text : undefined) === ':')
            {
                tokens.shift()
                target = tokens.shift()
            }
            this.kode.errors.destructKey(key,target)
            keys.push({key:key,target:target})
        }
        close = tokens.shift()
        if (_k_.empty(keys))
        {
            this.kode.errors.destructName(close)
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
        if (start.text === '▪')
        {
            return this.exportNames(start,tokens)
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

    Parser.prototype["exportNames"] = function (start, tokens)
    {
        var names, tok

        names = []
        while (tokens.length && tokens[0].type !== 'nl')
        {
            tok = tokens.shift()
            if (!(tok.type === 'var' || _k_.in(tok.text,['first','last'])))
            {
                this.onError("export ▪ takes only names",{tok:tok})
            }
            names.push(tok.text)
        }
        if (_k_.empty(names))
        {
            this.onError("export is missing what to export",{tok:start})
        }
        return {export:{names:names}}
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
        this.kode.errors.reservedName(name)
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
                this.onError('unreachable code after return',{tok:tok,tokens:tokens})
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

    Parser.prototype["yield"] = function (tok, tokens)
    {
        var e, nxt

        e = {yield:{tok:tok}}
        nxt = tokens[0]
        if ((nxt != null ? nxt.text : undefined) === '*' && nxt.line === tok.line && nxt.col === tok.col + 5)
        {
            tokens.shift()
            e.yield.delegate = true
        }
        nxt = tokens[0]
        if (nxt && nxt.type !== 'nl' && !(_k_.in(nxt.text,[')',']','}',';',','])))
        {
            e.yield.exp = this.exp(tokens)
        }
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
            this.onError("call is missing closing )",{tok:tok,tokens:tokens})
        }
        this.pop('call')
        if (!open && !_k_.empty(args))
        {
            this.kode.errors.glued(tok,args[0])
        }
        this.kode.errors.boolArg(tok,args)
        this.kode.errors.assertArgs(tok,args)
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
        var arg, blockTokens, e, rhs, t, wasPrefix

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
                blockTokens = tokens
            }
        }
        this.push(`op${op.text}`)
        wasPrefix = this.prefixOperand
        this.prefixOperand = !lhs
        rhs = this.exp(tokens)
        this.prefixOperand = wasPrefix
        if (blockTokens)
        {
            t = blockTokens[0]
            if ((t != null ? t.type : undefined) === 'nl')
            {
                t = blockTokens[1]
            }
            if (t)
            {
                if ((rhs != null ? rhs.object : undefined))
                {
                    this.kode.errors.chain(t)
                }
                else
                {
                    this.onError(`unexpected ${t.text} after the value`,{tok:t})
                }
            }
        }
        if (!lhs && _k_.in(op.text,['first','last']))
        {
            this.kode.errors.boolArg(op,[rhs])
        }
        if (_k_.in(op.text,['++','--']) && !lhs && rhs && rhs.type !== 'op')
        {
            arg = rhs
            while ((arg.operation != null ? arg.operation.lhs : undefined))
            {
                arg = arg.operation.lhs
            }
            this.kode.errors.increment(arg,op)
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
            this.onError("… only spreads arrays and strings",{tok:dots})
        }
        if (!(_k_.in(this.stack.slice(-1)[0],['▸args','args(','[','◯rgs','('])))
        {
            this.onError("… only spreads into calls and arrays",{tok:dots})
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
                this.kode.errors.rangeEnd(from,dots)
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
                    this.kode.errors.rangeEnd(from,dots)
                }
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
        close = this.shiftClose('index',']',tokens,open)
        this.pop('idx')
        return {index:{idxee:tok,open:open,slidx:slice,close:close}}
    }

    Parser.prototype["parens"] = function (open, tokens)
    {
        var close, comp, exps, p, params

        if ((tokens[0] != null ? tokens[0].text : undefined) === ')')
        {
            return {parens:{open:open,exps:[],close:tokens.shift()}}
        }
        params = this.paramsAhead(tokens)
        if (params)
        {
            this.push('◯rgs')
        }
        this.push('(')
        exps = this.exps('(',tokens,')')
        close = this.shiftClose('parens',')',tokens,open)
        this.pop('(')
        if (params)
        {
            this.pop('◯rgs')
        }
        if (comp = this.lcomp(exps))
        {
            return comp
        }
        p = {parens:{open:open,exps:exps,close:close}}
        if ((tokens[0] != null ? tokens[0].type : undefined) !== 'func')
        {
            this.kode.errors.group(p)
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
                this.kode.errors.param(e)
            }
        }
        else
        {
            this.kode.errors.parens(p.parens)
        }
        return p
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
        if (exps.length)
        {
            this.kode.errors.objectValue(tokens)
        }
        close = this.shiftClose('curly','}',tokens,open)
        this.pop('{')
        this.kode.errors.key(exps)
        return {object:{open:open,keyvals:exps,close:close}}
    }

    Parser.prototype["object"] = function (key, tokens)
    {
        var block, depth, exps, flc, line, literals, rest

        this.push('{')
        flc = firstLineCol(key)
        line = flc.line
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
                    line = tokens[1].line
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
            else if ((tokens[0] != null ? tokens[0].line : undefined) === line && !(_k_.in(tokens[0].text,'])};')))
            {
                if (tokens[0].type === 'keyword' && _k_.in(tokens[0].text,['if','for','while','then','else']) && (tokens[1] != null ? tokens[1].text : undefined) !== ':')
                {
                    break
                }
                if (this.endsObject(tokens,exps))
                {
                    break
                }
                rest = tokens.length
                depth = this.implicitDepth
                this.implicitDepth = this.stack.length
                exps = exps.concat(this.exps('object',tokens,';'))
                this.implicitDepth = depth
                if (tokens.length === rest)
                {
                    this.kode.errors.objectValue(tokens)
                    break
                }
                if (this.stack.slice(-2,-1)[0] === '[')
                {
                    break
                }
                continue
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
        if (this.endsObject(tokens,exps) && tokens[0].line === line && (this.stack.slice(-2,-1)[0] != null ? this.stack.slice(-2,-1)[0].startsWith('op') : undefined))
        {
            this.kode.errors.chain(tokens[0])
        }
        this.pop('{')
        this.kode.errors.key(exps)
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
            this.onError("missing property name",{tok:dot})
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicGFyc2VyLmpzIiwic291cmNlcyI6WyIuLi8uLi9rb2RlL2tvZGUvcGFyc2VyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7T0FDYyxZQUFBO09BQU0sWUFBQTs7T0FDZCxZQUFBO0lBQVE7SUFBYTs7O0FBQzFCLFVBQUQ7O3VCQUFROzs7Ozs7c0JBZUosb0JBQU87O2dCQUVILFFBQ0EsS0FBTTs7O3NCQVFWLGlCQUFJLEtBQUk7Ozs7YUFFRCxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROzttQkFDaEIsS0FBQyxRQUFRLElBQUk7O1FBRW5CLEtBQUMsS0FBSztRQUNOLEtBQUMsWUFBWTtRQUNiLE9BQU8sS0FBQyxJQUFJO1FBQ1osS0FBQyxZQUFZO2FBRU47O1lBQ0gsS0FBQyxRQUFRLDZCQUE0QixJQUFJOztRQUU3QyxNQUFNLEtBQUMsS0FBSyxLQUFLO1FBRWpCLEtBQUksSUFDSSxLQUFRLEtBQ1IsS0FBUTtRQUVoQixLQUFDLGlCQUFpQixnQkFBZ0IsT0FBTztRQUN6QyxLQUFDLFdBQVc7YUFFVCxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROztZQUNsQixLQUFDLEtBQUs7WUFDTixLQUFDLElBQUk7bUJBQ0gsS0FBQyxRQUFRLElBQUksT0FBTzs7Z0JBRXBCLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVEsV0FBVyxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROztZQUVuRCxPQUFPO1lBQ1AsT0FBTztZQUVQLEVBQUUsR0FBRyxrQkFBTCxFQUFFLEdBQUc7WUFFTCxPQUFPLEtBQUMsSUFBSTtZQUVaLE1BQU0sS0FBQyxLQUFLLE9BQU87WUFFbkIsS0FBQyxpQkFBaUIscUJBQXFCLE9BQU87WUFDOUMsS0FBQyxXQUFXO1lBRVosRUFBRSxHQUFHLE1BQU0sTUFDUCxNQUNJLEtBQU0sS0FDTixLQUFNOzthQUVmLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVE7O1lBRWxCLEVBQUUsR0FBRyxPQUFPLEtBQUMsVUFBVTs7UUFFM0IsS0FBQyxJQUFJO2VBQ0w7OztzQkFJSixzQkFBUyxLQUFJLFFBQU87Ozs7UUFFaEIsS0FBQyxLQUFLO1FBRU4sUUFBUSxLQUFDLFVBQVUsT0FBTyxRQUFRO2FBRTNCOztZQUNILFNBQVMsTUFBTTtZQUNmLEtBQUksSUFDSSxLQUFNLEtBQUMsSUFBSSxRQUNYLEtBQU0sS0FBQyxLQUFLLEtBQUs7O2VBRXZCLE1BQU07O1lBQ1IsU0FBUyxNQUFNO2lCQUNaLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVE7O2dCQUNsQixFQUFFLEdBQUcsT0FBTyxLQUFDLFVBQVU7Z0JBQ3ZCOztZQUVKLE9BQU8sS0FBQyxJQUFJO1lBQ1osTUFBTyxLQUFDLEtBQUssT0FBTztZQUVwQixFQUFFLEdBQUcsbUJBQUwsRUFBRSxHQUFHO1lBQ0wsRUFBRSxHQUFHLE1BQU0sTUFDUCxNQUNJLEtBQU0sS0FDTixLQUFNOztRQUVsQixLQUFDLElBQUk7ZUFDTDs7O3NCQUlKLHFCQUFRLEdBQUUsS0FBSTs7OztRQUVWLE9BQU8sS0FBQyxJQUFJO2FBRUw7O1lBQ0gsS0FBQyxRQUFRLDZCQUE0QixJQUFJOztnQkFFN0MsSUFDSSxLQUFNLEtBQ04sTUFBTzs7O3NCQUlmLGtCQUFLLEtBQUk7Ozs7UUFFTCxLQUFDLEtBQUs7UUFFTixPQUFPLEtBQUMsS0FBSyxXQUFXO2NBRWpCLGVBQUEsS0FBTTs7WUFDVCxLQUFDLFFBQVEsMENBQXlDLElBQUk7O1lBRXhDLEtBQUssV0FBVTs7WUFBakMsT0FBTyxLQUFLOztRQUVaLE9BQU8sT0FBTztzQkFFWCxlQUFBLEtBQU0sbUJBQWEsS0FBSzs7WUFDdkIsS0FBQyxRQUFRLCtCQUE4QixJQUFJOztRQUUvQyxPQUFPLEtBQUMsSUFBSTthQUVMOztZQUNILEtBQUMsUUFBUSxzQ0FBcUMsSUFBSTs7UUFFdEQsT0FBTyxLQUFDLFFBQVEsS0FBSztRQUVyQixNQUFPLEtBQUMsS0FBSyxNQUFNO1FBRW5CLEtBQUMsSUFBSTtRQUVMLEtBQ0ksS0FBUSxLQUNSLEtBQVEsS0FDUixLQUFRLEtBQ1IsS0FBUTtZQUNLOztZQUFqQixFQUFFLE9BQU87O2dCQUNULElBQUk7OztzQkFFUixzQkFBUyxNQUFLOzs7O2FBRUwsT0FBTyxhQUFQLE9BQU8sR0FBSSxzQkFBUTs7OztRQUN4QixLQUFLLE9BQU87Y0FDSixLQUFLLG9CQUFTLEtBQUssMEJBQU8sTUFBTSxzQkFBTixNQUFNLEdBQUk7O1lBQ3hDLEtBQUMsUUFBUSw0Q0FBMkMsSUFBSTs7UUFDNUQsT0FBTyxLQUFDLElBQUk7YUFDTDs7WUFDSCxLQUFDLFFBQVEsNEJBQTJCLElBQUk7O1FBQzVDLEtBQUMsS0FBSyxPQUFPLEtBQUs7ZUFDbEI7OztzQkFJSixtQkFBTSxHQUFFOzs7O1FBRUosTUFBTSxPQUFPO2dCQUViLE1BQ0ksSUFBUSxFQUNSLEtBQVEsSUFDUixJQUFRLEtBQUMsSUFBSTs7O3NCQUlyQixzQkFBUyxHQUFFLEtBQUk7Ozs7UUFFWCxLQUFDLEtBQUs7UUFFTixPQUFPLEtBQUMsS0FBSyxXQUFXO2NBRWpCLGVBQUEsS0FBTTs7WUFDVCxLQUFDLFFBQVEsMENBQXlDLElBQUk7O1lBRXhDLEtBQUssV0FBVTs7WUFBakMsT0FBTyxLQUFLOztRQUVaLE9BQU8sT0FBTztzQkFFWCxlQUFBLEtBQU0sbUJBQWEsS0FBSzs7WUFDdkIsS0FBQyxRQUFRLCtCQUE4QixJQUFJOztRQUUvQyxPQUFPLEtBQUMsSUFBSTthQUVMOztZQUNILEtBQUMsUUFBUSxzQ0FBcUMsSUFBSTs7UUFFdEQsT0FBTyxLQUFDLFFBQVEsS0FBSztRQUVyQixLQUFDLElBQUk7UUFFTCxLQUNJLEtBQU8sS0FDUCxLQUFPLEtBQ1AsS0FBTyxLQUNQLE1BQU87WUFDTTs7WUFBakIsRUFBRSxPQUFPOztnQkFDVCxJQUFJOzs7c0JBSVIsb0JBQU8sS0FBSTs7OztRQUVQLEtBQUMsS0FBSztRQUVOLE9BQU8sS0FBQyxJQUFJO2FBRUw7O1lBQ0gsS0FBQyxRQUFRLGdDQUErQixJQUFJOztRQUVoRCxNQUFNLEtBQUMsS0FBSyxRQUFRO1FBRXBCLEtBQUMsSUFBSTtnQkFFTCxPQUNJLEtBQU0sS0FDTixLQUFNOzs7c0JBSWQsd0JBQVcsR0FBRSxLQUFJOzs7O1FBRWIsT0FBTyxLQUFDLElBQUk7YUFFTDs7WUFDSCxLQUFDLFFBQVEsZ0NBQStCLElBQUk7O2dCQUVoRCxPQUNJLEtBQU0sS0FDTixNQUFPOzs7c0JBSWYscUJBQVEsS0FBSTs7OztRQUVSLEtBQUMsS0FBSztRQUVOLFFBQVEsS0FBQyxJQUFJO2FBRVYsT0FBTyxhQUFQLE9BQU8sR0FBSSxzQkFBUTs7WUFDbEIsU0FBUyxPQUFPLFFBQVE7Ozs7bUJBRWpCLEtBQUMsT0FBTSxJQUFJLFNBQVMsSUFBSSw4QkFBOEIsT0FBQTs7UUFFakU7UUFDQSxLQUFJLFFBQ0ksTUFBUSxNQUNSLE1BQVE7YUFFYixPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROztZQUVsQixRQUFRLEtBQUMsVUFBVTttQkFFYixNQUFNOztnQkFFUixTQUFTLE1BQU07cUJBRVosT0FBTyxhQUFQLE9BQU8sR0FBSSxzQkFBUTs7b0JBQ2xCLEVBQUUsT0FBTyxPQUFPLEtBQUMsVUFBVTtvQkFDM0I7O2dCQUVKLE1BQU0sS0FBSyxLQUFDLEtBQUssS0FBTTtxQkFFcEIsNENBQXFCLHNCQUFVLEtBQUs7O29CQUNuQyxtQkFBVSxLQUFLLE9BQU8sc0JBQVUsS0FBSyxLQUFLLE9BQU8sbUJBQVUsS0FBSztvQkFDaEUsTUFBTSxPQUFPLEdBQUc7Ozs7OztvQkFHbEIsT0FBTyxhQUFQLE9BQU8sR0FBSSxzQkFBUTs7Z0JBRXJCLFdBQVcsT0FBTztnQkFDbEIsTUFBTSxLQUFLLEtBQUMsSUFBSTtnQkFDaEIsS0FBQyxnQkFBZ0Isb0JBQW9CLE9BQVEsaUJBQVUsT0FBTyxhQUFQLE9BQU8sR0FBSSxtQkFBUyxPQUFPOztpQkFFbkYsT0FBTyxhQUFQLE9BQU8sR0FBSSxzQkFBUTs7Z0JBRWxCLEVBQUUsT0FBTyxPQUFPLEtBQUMsVUFBVTs7O1FBRW5DLEtBQUMsSUFBSTtlQUVMOzs7c0JBSUosbUJBQU0sS0FBSTs7OztRQUVOLEtBQUMsS0FBSztRQUVOO2lCQUVPLE9BQU8seUJBQVMsT0FBTyxHQUFHLE1BQWEsUUFBTyxZQUFXLE9BQU8sR0FBRyxTQUFROztZQUU5RSxLQUFLLEtBQUssS0FBQyxJQUFJOztRQUVuQixNQUFNLEtBQUMsS0FBSyxPQUFPO1FBRW5CLEtBQUMsZ0JBQWdCLHVCQUF1QixPQUFRLGNBQVc7UUFFM0QsS0FBQyxJQUFJO2dCQUVMLE1BQ0ksS0FBTSxLQUNOLEtBQU07OztzQkFJZCxrQkFBSyxLQUFJOzs7O1FBRUwsS0FBQyxLQUFLO1FBRU4sT0FBTyxLQUFDLE1BQU0sT0FBTztRQUVyQixLQUFDLGdCQUFnQixlQUFlLE9BQU8sWUFBSSxPQUFPLGFBQVAsT0FBTyxHQUFJLG1CQUFTLFFBQVE7YUFFcEUsT0FBTyxhQUFQLE9BQU8sR0FBSSxzQkFBUTs7WUFFbEIsS0FBQyxLQUFLO1lBRU4sT0FBTztpQkFFSixPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROztnQkFDbEIsT0FBTyxLQUFDLElBQUk7O1lBRWhCLFFBQ0ksS0FBTSxLQUNOLEtBQU0sS0FBQyxNQUFNLE9BQU87WUFFeEIsS0FBQyxJQUFLO1lBRU4sS0FBQyxnQkFBZ0IsZ0JBQWdCLE9BQU8sS0FBSSxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROzthQUVoRSxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROztZQUNsQixPQUFPO1lBQ1AsUUFBUSxLQUFDLE1BQU0sT0FBTzs7YUFFbkIsU0FBYTs7WUFDaEIsS0FBQyxRQUFRLG1DQUFrQyxJQUFJOztRQUVuRCxLQUFDLElBQUk7Z0JBRUwsS0FDSSxLQUFTLEtBQ1QsTUFBUyxLQUNULFFBQVM7OztzQkFJakIscUJBQVEsS0FBSTs7OztRQUVSO2VBRU0sUUFBUSxPQUFPOztnQkFFZCxNQUFNLFNBQVE7O2dCQUNiOztZQUNKLFNBQVMsS0FBSzs7YUFFWCxTQUFTOztZQUNaLEtBQUMsUUFBUSxvQ0FBbUMsSUFBSTs7Z0JBRXBELFFBQ0ksS0FBTTs7O3NCQU1kLDRCQUFlOzs7O1FBRVgsUUFBUTs0QkFDRzthQUFMOztZQUFGO3VCQUNXLEVBQUUsTUFBUyxLQUFLOzt1QkFBekI7O2dCQUNDLEVBQUUsU0FBUTs7Z0JBQ1Q7O3FCQUNJLEVBQUUsU0FBUTs7b0JBQ1gsVUFBUzs7NEJBQ04sT0FBTyxJQUFFLGFBQVQsT0FBTyxJQUFFLEdBQUksc0JBQVEsT0FBUSxPQUFPLElBQUUsR0FBRyxTQUFROztnQkFDdkQ7OztlQUNSOzs7c0JBRUosdUJBQVUsTUFBSzs7OztRQUVYO2dCQUVNLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVE7O1lBRXJCLE1BQU0sT0FBTztnQkFDRCxJQUFJLFNBQVE7O2dCQUF4Qjs7WUFFQSxTQUFTO2lCQUNOLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVE7O2dCQUNsQixPQUFPO2dCQUNQLFNBQVMsT0FBTzs7WUFFcEIsS0FBQyxLQUFLLE9BQU8sWUFBWSxJQUFJO1lBRTdCLEtBQUssTUFBSyxJQUFJLElBQUksT0FBTzs7UUFFN0IsUUFBUSxPQUFPO3NCQUMwQjs7WUFBekMsS0FBQyxLQUFLLE9BQU8sYUFBYTs7UUFDMUIsT0FBTztRQUVQLE1BQU0sS0FBQyxJQUFJO2FBQ0o7O1lBQ0gsS0FBQyxRQUFRLG1DQUFrQyxJQUFJOztnQkFFbkQsVUFDSSxLQUFNLEtBQ04sSUFBTTs7O3NCQUlkLGtCQUFLLEtBQUk7Ozs7UUFFTDtRQUVBLFFBQVEsT0FBTzthQUVSLFNBQVMsTUFBTSxTQUFROztZQUMxQixLQUFDLFFBQVEsOEJBQTZCLElBQUk7O1FBTTlDO2VBRU07O1lBRUYsU0FBUyxNQUFNO1lBQ2Y7Z0JBQ3lCLE1BQU0sU0FBUTs7Z0JBQXZDLFdBQVcsS0FBSzs7Z0JBRWIsV0FBVTs7Z0JBQ1QsU0FBUztnQkFDVCxPQUFPLFFBQVE7Z0JBQ2Y7O21CQUVFLE9BQU8sVUFBVyxPQUFPLEdBQUcsU0FBUSxRQUFTLE9BQU8sR0FBRyxRQUFPLE1BQU0sTUFBTSxNQUFNLEtBQUs7O2dCQUN2RixRQUFRLE9BQU87Z0JBQ2YsVUFBVSxNQUFNO29CQUNTLE1BQU0sU0FBUTs7b0JBQXZDLFdBQVcsS0FBSzs7O1lBRXBCLE1BQU0sTUFDRixLQUFNLE1BQ04sS0FBTyxPQUNQLE1BQU8sa0NBQUEsd0JBQWdCLGtCQUN2QixLQUFPLGtDQUFBLHdCQUFnQixpQkFDdkIsS0FBTyxXQUFXO2dCQUViLE9BQU8sV0FBWSxPQUFPLEdBQUcsU0FBUSxlQUFRLE9BQU8sR0FBRyxLQUFROztnQkFBeEU7O1lBRUEsUUFBUSxPQUFPOztRQUVuQjtZQUVHLE9BQU8sVUFBVyxPQUFPLEdBQUcsU0FBUTs7WUFFbkMsT0FBTztZQUNQLFFBQVEsT0FBTzttQkFFVCxTQUFVLE1BQU0sU0FBUSxlQUFTLE1BQU0sTUFBUyxNQUFNLFVBQVUsT0FBTzs7Z0JBRXpFLFVBQVU7Z0JBQ1YsT0FBTyxNQUFNO3VCQUVQLE9BQU8sVUFBVyxPQUFPLEdBQUcsU0FBUSxRQUFTLE9BQU8sR0FBRyxRQUFPLE1BQU0sTUFBTSxNQUFNLEtBQUs7O29CQUN2RixRQUFRLE9BQU87b0JBQ2YsUUFBUSxNQUFNOztnQkFFbEIsTUFBTSxNQUNGLEtBQU0sTUFDTixLQUFNLEtBQ04sTUFBTSxrQkFBQSxRQUFTLGtCQUNmLEtBQU0sa0JBQUEsUUFBUztvQkFFVixPQUFPLFdBQVksT0FBTyxHQUFHLFNBQVEsZUFBUSxPQUFPLEdBQUcsS0FBUTs7b0JBQXhFOzs4QkFFRyxPQUFPLGFBQVAsT0FBTyxHQUFJLG1CQUFhLE1BQU0sVUFBVSxPQUFPOztvQkFDOUM7O2dCQUVKLFFBQVEsT0FBTzs7O1lBRXBCLE9BQU8sVUFBVyxPQUFPLEdBQUcsU0FBUSxRQUFZLE1BQU07O1lBRXJEO1lBRUEsT0FBTztZQUNQLFFBQVEsT0FBTzttQkFFVCxTQUFVLE1BQU0sU0FBUTs7Z0JBRTFCLFVBQVU7Z0JBQ1YsT0FBTyxTQUFTLE1BQU0sTUFBTTt1QkFFdEIsT0FBTyxVQUFXLE9BQU8sR0FBRyxTQUFRLFFBQVMsT0FBTyxHQUFHLFFBQU8sTUFBTSxNQUFNLE1BQU0sS0FBSzs7b0JBQ3ZGLFFBQVEsT0FBTztvQkFDZixRQUFRLE1BQU07O2dCQUVsQixNQUFNLE1BQ0YsS0FBTSxNQUNOLEtBQU0sS0FDTixNQUFNLGtCQUFBLFFBQVMsa0JBQ2YsS0FBTSxrQkFBQSxRQUFTLGlCQUNmLEtBQU0sV0FBVztvQkFFWixPQUFPLFdBQVksT0FBTyxHQUFHLFNBQVEsZUFBUSxPQUFPLEdBQUcsS0FBUTs7b0JBQXhFOztnQkFFQSxRQUFRLE9BQU87OztZQUVwQixPQUFPLFVBQVcsT0FBTyxHQUFHLFNBQVE7O1lBRW5DLE9BQU87WUFDUCxRQUFRLE9BQU87WUFFZixVQUFVO1lBQ1YsUUFBTyxnQkFBQSxNQUFPO21CQUVSLE9BQU8sVUFBVyxPQUFPLEdBQUcsU0FBUSxRQUFTLE9BQU8sR0FBRyxRQUFPLE1BQU0sTUFBTSxNQUFNLEtBQUs7O2dCQUN2RixRQUFRLE9BQU87Z0JBQ2YsUUFBUSxNQUFNOztZQUVsQixRQUFPLEtBQUssTUFBTyxLQUFLLEtBQU0sTUFBSyxrQkFBQSxRQUFTLGtCQUFNLEtBQUksa0JBQUEsUUFBUzs7WUFFaEUsT0FBTyxVQUFXLE9BQU8sR0FBRyxTQUFROztZQUNuQyxLQUFDLFFBQVEsNEJBQTJCLElBQUksT0FBTzs7Z0JBRW5ELEtBQ0ksTUFBTSxNQUNOLE1BQU0sTUFDTixLQUFNOzs7c0JBSWQscUJBQVEsS0FBSTs7OztRQUVSO1FBQ0EsUUFBUSxPQUFPO2FBRVI7O1lBQ0gsS0FBQyxRQUFRLG9DQUFtQyxJQUFJOztZQUVqRCxNQUFNLFNBQVE7O21CQUNYLEtBQUMsWUFBWSxNQUFNOztZQUV0QixNQUFNLFNBQVE7O1lBQ2IsV0FBVyxLQUFDLE9BQU8sU0FBUyxNQUFNOztpQkFNOUIsTUFBTSxTQUFROztZQUNsQixXQUFXLEtBQUMsTUFBTSxTQUFTLE1BQU07Ozs7WUFFakMsT0FBTyxRQUFRO1lBQ2YsV0FBVyxLQUFDLElBQUk7O2dCQUVwQixRQUNJLEtBQU07OztzQkFFZCwwQkFBYSxPQUFNOzs7O1FBRWY7ZUFFTSxPQUFPLFVBQVcsT0FBTyxHQUFHLFNBQVE7O1lBQ3RDLE1BQU0sT0FBTztrQkFDTCxJQUFJLFNBQVEsZ0JBQVMsSUFBSSxNQUFTLFFBQVE7O2dCQUM5QyxLQUFDLFFBQVEsNkJBQTRCLElBQUk7O1lBQzdDLE1BQU0sS0FBSyxJQUFJOztzQkFFVjs7WUFDTCxLQUFDLFFBQVEsb0NBQW1DLElBQUk7O2dCQUVwRCxRQUNJLE1BQU87OztzQkFJZixzQkFBUyxLQUFJOzs7O1FBRVQsUUFBUSxPQUFPO2dCQUVmLFNBQ0ksS0FBTSxNQUNOLE1BQU0sZ0JBQUEsTUFBTyxrQkFDYixNQUFNLGdCQUFBLE1BQU8sa0JBQ2IsS0FBTSxnQkFBQSxNQUFPOzs7c0JBSXJCLG1CQUFNLEtBQUk7Ozs7UUFFTixPQUFPLE9BQU87Z0JBRWQsTUFDSSxLQUFPLEtBQUMsTUFBTSxPQUFPLFFBQ3JCLE1BQU87OztzQkFJZixvQkFBTyxLQUFJLFFBQU8sT0FBSzs7OztRQUVuQixLQUFDLEtBQUs7UUFFTixPQUFPLE9BQU87YUFFUCxpQkFBUSxLQUFLLE1BQWEsTUFBTSxVQUFVOztZQUM3QyxLQUFDLFFBQVEsMkJBQTBCLElBQUk7O1FBRTNDLEtBQUMsS0FBSyxPQUFPLGFBQWE7UUFFMUI7UUFDQSxFQUFFLFNBQVEsS0FBSztZQUNVOztZQUF6QixFQUFFLE1BQU0sVUFBVTs7YUFFZixPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROztZQUNsQixPQUFPO1lBQ1AsRUFBRSxNQUFNLFVBQVUsS0FBQyxLQUFLLGdCQUFnQixPQUFROzthQUVqRCxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROztZQUNsQixTQUFTLE9BQU8sUUFBUTtZQUV4QixFQUFFLE1BQU0sT0FBTyxLQUFDLEtBQUssYUFBYTtZQUNsQyxLQUFDLFlBQVksRUFBRSxNQUFNOztRQUV6QixLQUFDLElBQUk7ZUFFTDs7O21DQUVKLFVBQVUsS0FBSTs7ZUFFVixLQUFDLE1BQU0sSUFBSSxPQUFPOzs7K0JBSXRCLFVBQU0sTUFBSyxPQUFNOzs7O2FBRTJCLGVBQUEsS0FBTTs7WUFBOUMsS0FBQyxLQUFLLE9BQU8sT0FBTyxLQUFLLE9BQU87O1FBRWhDLEtBQUMsS0FBSztRQUVOLE9BQU8sS0FBQyxNQUFNLEtBQUMsTUFBTSxPQUFPO1FBRTVCLEtBQUMsSUFBSTtRQUVMLEtBQUk7WUFDbUI7O1lBQXZCLEVBQUUsS0FBSyxPQUFROztRQUNmLEVBQUUsS0FBSyxRQUFRO1FBQ2YsRUFBRSxLQUFLLE9BQVE7ZUFDZjs7O3NCQUlKLHFCQUFRLEtBQUk7Ozs7YUFFTCxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROztZQUNsQixNQUFNLEtBQUMsTUFBTSxTQUFTO2lCQUNuQixjQUFBLElBQUssc0JBQVM7O2dCQUViLEtBQUMsUUFBUSxpQ0FBZ0MsSUFBSSxJQUFJLE9BQU87O1lBQzVELE9BQU0sY0FBQSxJQUFLOztRQUVmLEtBQUksUUFBUSxJQUFLO1lBQ0s7O1lBQXRCLEVBQUUsT0FBTyxNQUFNOztlQUNmOzs7c0JBSUosb0JBQU8sS0FBSTs7OzthQUVKLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVE7O1lBQ2xCLEtBQUMsUUFBUSw0QkFBMkIsSUFBSSxPQUFPOztRQUVuRCxLQUFJLE9BQU8sSUFBSyxLQUFDLElBQUk7ZUFDckI7OztzQkFJSixvQkFBTyxLQUFJOzs7O1FBRVAsS0FBSSxPQUFPLElBQUk7UUFDZixNQUFNLE9BQU87YUFDVixjQUFBLElBQUssc0JBQVEsT0FBUSxJQUFJLFNBQVEsSUFBSSxRQUFTLElBQUksUUFBTyxJQUFJLE1BQU07O1lBQ2xFLE9BQU87WUFDUCxFQUFFLE1BQU0sV0FBVzs7UUFDdkIsTUFBTSxPQUFPO1lBQ1YsT0FBUSxJQUFJLFNBQVEsaUJBQVMsSUFBSSxNQUFhLElBQUksSUFBSSxJQUFJLElBQUk7O1lBQzdELEVBQUUsTUFBTSxNQUFNLEtBQUMsSUFBSTs7ZUFDdkI7OztzQkFJSixtQkFBTSxLQUFJLFFBQU87Ozs7UUFFYixLQUFDLEtBQUs7WUFFYSxJQUFJOztZQUF2QixNQUFNLElBQUk7O1FBRVYsTUFBTSxZQUFZO1lBQ2YsT0FBTyxHQUFHLFNBQVEsT0FBUSxPQUFPLEdBQUcsU0FBUSxJQUFJLFFBQVMsT0FBTyxHQUFHLFFBQU8sSUFBSTs7WUFDN0UsT0FBTyxPQUFPO2lCQUNYLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVE7O2dCQUNsQjs7OztnQkFFQSxLQUFDLEtBQUs7Z0JBQ04sT0FBTyxLQUFDLEtBQUssSUFBSSxPQUFPO2dCQUN4QixLQUFDLElBQUk7Ozs7O3VCQUVOLElBQUksTUFBUyxTQUFTOztnQkFDckIsS0FBQyxLQUFLO2dCQUNOLFFBQVEsS0FBQyxJQUFJO2dCQUNiLEtBQUMsSUFBSzs7OztnQkFFTixPQUFPLEtBQUMsTUFBTSxPQUFPOzs7WUFFMUI7O2lCQUNJLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVE7O2dCQUNsQixRQUFRLE9BQU87O3NCQUNYLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVEsUUFBUyxPQUFPLEdBQUcsU0FBUTs7Z0JBQ2xELEtBQUMsYUFBYSxxQkFBcUI7Z0JBQ25DLFFBQVEsT0FBTzs7O1lBRXBCLFNBQWE7O1lBQ1osS0FBQyxRQUFRLDZCQUE0QixJQUFJLElBQUksT0FBTzs7UUFFeEQsS0FBQyxJQUFJO2FBRWtDLG1CQUFlOztZQUF0RCxLQUFDLEtBQUssT0FBTyxNQUFNLElBQUssS0FBSzs7UUFFN0IsS0FBQyxLQUFLLE9BQU8sUUFBUSxJQUFLO1FBQzFCLEtBQUMsS0FBSyxPQUFPLFdBQVcsSUFBSzt1QkFFa0I7O1lBQS9DLEtBQUssS0FBSyxLQUFDLGtCQUFrQixLQUFLOztRQUVsQyxLQUFJLE1BQU0sT0FBUTtZQUNNOztZQUF4QixFQUFFLEtBQUssT0FBUTs7WUFDUzs7WUFBeEIsRUFBRSxLQUFLLE9BQVE7O1FBQ2YsRUFBRSxLQUFLLE9BQVE7WUFDUzs7WUFBeEIsRUFBRSxLQUFLLFFBQVE7O2VBQ2Y7OztzQkFJSix3QkFBVyxLQUFJLElBQUc7Ozs7WUFFWCxHQUFHLFNBQVE7OzBCQUVEOztnQkFDTCxLQUFDLFFBQVEsOEJBQTZCLElBQUk7d0JBQ3hDLFdBQVcsSUFBSSxJQUFJLFNBQVM7O2dCQUUvQixPQUFPLEdBQUcsU0FBUTs7Z0JBQ2pCLEtBQUMsY0FBYztnQkFDZixTQUFTLE9BQU8sUUFBUTtnQkFDeEIsY0FBYzs7O1FBRXRCLEtBQUMsVUFBVSxHQUFHO1FBRWQsWUFBWSxLQUFDO1FBQ2IsS0FBQyxpQkFBb0I7UUFFckIsTUFBTSxLQUFDLElBQUk7UUFFWCxLQUFDLGdCQUFnQjtZQUVkOztZQUNDLElBQUksWUFBWTtpQkFDTSxZQUFBLEVBQUcsc0JBQVE7O2dCQUFqQyxJQUFJLFlBQVk7O2dCQUNiOztxQkFDSSxjQUFBLElBQUs7O29CQUFTLEtBQUMsS0FBSyxPQUFPLE1BQU07Ozs7b0JBQ25CLEtBQUMsc0JBQXNCLEVBQUUsd0JBQXVCLElBQUk7Ozs7YUFFdkMsY0FBUSxHQUFHLE1BQVMsUUFBUTs7WUFBbEUsS0FBQyxLQUFLLE9BQU8sUUFBUSxJQUFLOzttQkFFdkIsR0FBRyxNQUFTLEtBQUssV0FBYyxPQUFRLE9BQVEsSUFBSSxTQUFROztZQUMxRCxNQUFNO29CQUN3QixJQUFJLG9CQUFKLElBQUksVUFBVzs7Z0JBQTdDLE1BQU0sSUFBSSxVQUFVOztZQUNwQixLQUFDLEtBQUssT0FBTyxVQUFVLElBQUs7O3FCQUV4QixHQUFHLE1BQVMsS0FBSyxVQUFVOzt5QkFFNUIsSUFBVyxLQUFDLG9CQUFVLFFBQWUsS0FBQzs7cUJBQ2xDLGNBQUEsSUFBSyxzQkFBUSxrQkFBWSxJQUFJLE1BQVMsSUFBSSxJQUFJOztvQkFDN0MsS0FBQyxRQUFRLDZCQUE0QixJQUFJOzs7aUJBRTFDLFNBQVksT0FBUSxJQUFJLFNBQVE7O29CQUNoQyxHQUFHLFNBQVE7O29CQUNWLEtBQUMsUUFBUSx3Q0FBdUMsSUFBSTs7OztvQkFFcEQsS0FBQyxXQUFXLEdBQUcsbUNBQWtDLElBQUk7Ozs7YUFFOUQsY0FBQSxJQUFLOztZQUFRLEtBQUMsUUFBUSwwQ0FBeUMsSUFBSTs7YUFDbkUsY0FBQSxJQUFLOztZQUFRLEtBQUMsUUFBUSxtQ0FBa0MsSUFBSTs7WUFFNUQsR0FBRyxTQUFRLE9BQVEsU0FBYSxJQUFJLFNBQVEsUUFBUyxJQUFJLFNBQVE7O1lBQ2hFLEtBQUMsUUFBUSw4QkFBNkIsSUFBSTs7ZUFFdkMsS0FBQztRQUVSLEtBQUMsU0FBUyxHQUFHO1FBRWIsTUFBTSxLQUFDLGtCQUFrQjtZQUV0QixHQUFHLFNBQVE7O1lBRVYsR0FBRyxPQUFPO1lBRVYsT0FDSSxRQUNJLElBQUssSUFDTCxNQUNJLEtBQUssS0FDTCxLQUFLLElBQ0wsS0FBTSxHQUFHLEtBQ1QsSUFBTSxHQUFHLEtBQ2IsSUFBSzs7UUFFakIsS0FBSTtZQUMwQjs7WUFBOUIsRUFBRSxVQUFVLE1BQVc7O1FBQ3ZCLEVBQUUsVUFBVSxXQUFXO1lBQ087O1lBQTlCLEVBQUUsVUFBVSxNQUFXOztRQUN2QixLQUFDLEtBQUssT0FBTyxPQUFPLEVBQUU7ZUFDdEI7OztzQkFJSixxQkFBUSxLQUFJOzs7O1FBRVIsUUFBUSxPQUFPO1FBRWYsS0FBQyxLQUFLO1FBQ04sTUFBTSxLQUFDLElBQUk7UUFDWCxLQUFDLElBQUs7YUFFQzs7WUFDSCxLQUFDLFFBQVEsaUNBQWdDLElBQUk7O2dCQUVqRCxRQUNJLElBQUssSUFDTCxHQUFLLE1BQ0wsSUFBSzs7O3NCQUliLG9CQUFPLE1BQUs7Ozs7YUFFTCxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROztvQkFDWCxPQUNILEtBQU8sS0FDUCxTQUNBLE1BQU8sT0FBTzs7UUFFdEIsS0FBQyxLQUFLO1FBRU4sUUFBUSxLQUFDLEtBQUssSUFBSSxPQUFPO1FBRXpCLFFBQVEsS0FBQyxXQUFXLFFBQVEsSUFBSSxPQUFPO1FBRXZDLEtBQUMsSUFBSTtZQUVGLE9BQU8sS0FBQyxNQUFNOzttQkFDTjs7Z0JBRVgsT0FDSSxLQUFPLEtBQ1AsTUFBTyxNQUNQLE1BQU87OztzQkFNZixxQkFBUSxHQUFFOzs7O1FBRU4sT0FBTyxPQUFPO21CQUNYLEVBQUUsTUFBUyxNQUFNLFFBQVEsbUJBQVcsRUFBRSxNQUFTLE9BQU8sWUFBWSxXQUFXOztZQUM1RSxLQUFDLFFBQVEscUNBQW9DLElBQUk7O3FCQUVsRCxLQUFDLG9CQUFrQixRQUFRLFFBQVEsSUFBSSxPQUFPOztZQUM3QyxLQUFDLFFBQVEsd0NBQXVDLElBQUk7O2dCQUV4RCxRQUNJLElBQU0sRUFDTixLQUFNOzs7c0JBSWQsb0JBQU8sTUFBSzs7OztRQUVSLE9BQU8sT0FBTztRQUNkLE1BQU8sT0FBTzthQUVQLGNBQU8sSUFBSSxNQUFTLEtBQUssb0JBQVksSUFBSSxNQUFTLElBQUksSUFBSSxJQUFJLElBQUk7O2dCQUNsRSxLQUFDLHVCQUFhOztnQkFDYixLQUFDLEtBQUssT0FBTyxTQUFTLEtBQUs7O3NCQUN2QixjQUFBLElBQUssc0JBQVE7O2dCQUNqQixLQUFDLFFBQVEsNEJBQTJCLElBQUk7O1lBQzVDLE9BQU87Ozs7WUFFUCxRQUFRLEtBQUMsdUJBQWE7Z0JBQ1A7O2dCQUFmLEtBQUMsS0FBSzs7WUFDTixPQUFPLEtBQUMsSUFBSTtnQkFDRTs7Z0JBQWQsS0FBQyxJQUFJOztpQkFDRTs7b0JBQ0EsS0FBQyx1QkFBYTs7b0JBQ2IsS0FBQyxRQUFRLDRCQUEyQixJQUFJOzs7O29CQUV4QyxLQUFDLEtBQUssT0FBTyxTQUFTLEtBQUs7Ozs7Z0JBRXZDLE9BQ0ksS0FBTSxLQUNOLEtBQU0sS0FDTixLQUFNOzs7c0JBSWQsb0JBQU8sS0FBSTs7OztRQUVQLEtBQUMsS0FBSztRQUVOLE9BQU8sT0FBTzthQUVYLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVE7O1lBQ2xCLFFBQVEsS0FBQyxNQUFNLEtBQUs7Ozs7WUFFcEIsUUFBUSxLQUFDLElBQUk7O1FBRWpCLFFBQVEsS0FBQyxXQUFXLFFBQVEsSUFBSSxPQUFPO1FBRXZDLEtBQUMsSUFBSTtnQkFFTCxPQUNJLE1BQU8sSUFDUCxLQUFPLEtBQ1AsTUFBTyxNQUNQLE1BQU87OztzQkFJZixxQkFBUSxNQUFLOzs7O2FBRU4sT0FBTyxhQUFQLE9BQU8sR0FBSSxzQkFBUTs7b0JBQ2hCLFFBQ0UsS0FBTyxLQUNQLFFBQ0EsTUFBTyxPQUFPOztRQUV0QixTQUFTLEtBQUMsWUFBWTtZQUNOOztZQUFoQixLQUFDLEtBQUs7O1FBQ04sS0FBQyxLQUFLO1FBRU4sT0FBTyxLQUFDLEtBQUssSUFBSSxPQUFPO1FBRXhCLFFBQVEsS0FBQyxXQUFXLFNBQVMsSUFBSSxPQUFPO1FBRXhDLEtBQUMsSUFBSTtZQUNVOztZQUFmLEtBQUMsSUFBSTs7WUFFRixPQUFPLEtBQUMsTUFBTTs7bUJBQ1g7O1FBRU4sS0FBSSxRQUNJLEtBQU8sS0FDUCxLQUFPLEtBQ1AsTUFBTzthQUVaLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVE7O1lBQ2xCLEtBQUMsS0FBSyxPQUFPLE1BQU07WUFDbkIsS0FBQyxLQUFLLE9BQU8sT0FBTyxFQUFFOztlQUMxQjs7O3NCQUlKLGdDQUFtQixVQUFTOzs7O1FBRXhCLEtBQUMsS0FBSztRQUNOLE9BQU8sUUFBUTtRQUNmLE9BQU8sS0FBQyxLQUFLLE9BQU87UUFDcEIsS0FBQyxJQUFJO1FBRUwsS0FBSSxRQUNJLE1BQU8sS0FBTSxRQUFRLEtBQUssS0FDMUIsS0FBTyxLQUNQLE9BQU8sS0FBTSxRQUFRLEtBQUs7YUFFL0IsT0FBTyxhQUFQLE9BQU8sR0FBSSxzQkFBUTs7Z0NBQ1k7OztnQkFBTDtnQkFBekIsS0FBQyxLQUFLLE9BQU8sTUFBTTs7Ozs7WUFFbkIsS0FBQyxLQUFLLE9BQU8sT0FBTyxFQUFFOztlQUMxQjs7O3NCQUlKLG9CQUFPOztzQkFFUTs7OzthQUNGLEtBQUssR0FBRzs7OztnQkFFakIsTUFBTyxLQUFLOzs7c0JBSWhCLG9CQUFPLE1BQUs7Ozs7YUFFTCxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROztvQkFDaEIsUUFDRSxLQUFTLEtBQ1QsV0FDQSxNQUFTLE9BQU87O1FBRXhCLEtBQUMsS0FBSztRQUVOLE9BQU8sS0FBQyxLQUFLLElBQUksT0FBTztZQUVXLEtBQUs7O1lBQXhDLEtBQUMsS0FBSyxPQUFPLFlBQVk7O1FBRXpCLFFBQVEsS0FBQyxXQUFXLFFBQVEsSUFBSSxPQUFPO1FBRXZDLEtBQUMsSUFBSTtRQUVMLEtBQUMsS0FBSyxPQUFPLElBQUk7Z0JBRWpCLFFBQ0ksS0FBUyxLQUNULFFBQVMsS0FDVCxNQUFTOzs7c0JBSWpCLHFCQUFRLEtBQUk7Ozs7UUFFUixLQUFDLEtBQUs7UUFFTixNQUFPLGFBQWE7UUFDcEIsT0FBTyxJQUFJO1FBRVgsUUFBUSxLQUFDLE9BQU8sSUFBSTtRQUVwQixXQUFXLEtBQUMsS0FBSyxNQUFNLFFBQVEsVUFBUztlQUVsQyxPQUFPOztpQkFFTixPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROzs4QkFDVCxPQUFPLGFBQVAsT0FBTyxHQUFJLGtCQUFZOztvQkFBaEM7OzhCQUNTLE9BQU8sYUFBUCxPQUFPLEdBQUksa0JBQVk7O29CQUFoQzs7cUJBRUcsT0FBTyxhQUFQLE9BQU8sR0FBSSxvQkFBTyxJQUFJLGdCQUFRLE9BQU8sR0FBRyxLQUFZOztvQkFDbkQsT0FBTyxPQUFPLEdBQUc7b0JBQ2pCLEtBQUMsYUFBYSxvQ0FBb0M7b0JBQ2xELEtBQUssS0FBSyxLQUFDLElBQUk7b0JBQ2Y7O2dCQUNKOztzQkFDSSxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROztvQkFDcEIsT0FBTyxHQUFHLE9BQU8sSUFBSSxPQUFPLEtBQUMsdUJBQWEsY0FBUSxVQUFhLEtBQUM7O29CQUMvRCxRQUFRLE9BQU87b0JBQ2YsU0FBUyxNQUFNO29CQUNmLE9BQU8sS0FBSyxPQUFPLEtBQUMsS0FBSyxTQUFTLE1BQU07O2dCQUM1Qzs7c0JBQ0ksT0FBTyxhQUFQLE9BQU8sR0FBSSxzQkFBUSxpQkFBUyxPQUFPLEdBQUcsS0FBWTs7b0JBRTdDLE9BQU8sR0FBRyxTQUFRLG9CQUFjLE9BQU8sR0FBRyxNQUFTLEtBQUssTUFBTSxRQUFRLE9BQU8sYUFBWSxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROztvQkFBckg7O29CQUVTLEtBQUMsV0FBVyxPQUFROztvQkFBN0I7O2dCQUVBLE9BQU8sT0FBTztnQkFDZCxRQUFRLEtBQUM7Z0JBQ1QsS0FBQyxnQkFBZ0IsS0FBQyxNQUFNO2dCQUN4QixPQUFPLEtBQUssT0FBTyxLQUFDLEtBQUssU0FBUyxPQUFRO2dCQUMxQyxLQUFDLGdCQUFnQjtvQkFFZCxPQUFPLFdBQVU7O29CQUNoQixLQUFDLEtBQUssT0FBTyxZQUFZO29CQUN6Qjs7b0JBQ0ssS0FBQywwQkFBYTs7b0JBQXZCOztnQkFDQTs7OzsyQkFFUyxPQUFPLEdBQUcsS0FBUTs7b0JBQTNCOzs2QkFDUyxPQUFPLEdBQUcsS0FBWTs7b0JBQS9COztvQkFFcUMsS0FBQzs7b0JBQXRDLFlBQUksbUJBQW1CLElBQUk7O2dCQUMzQjs7O1lBRUwsS0FBQyxXQUFXLE9BQVEsU0FBVSxPQUFPLEdBQUcsU0FBUSxTQUFTLEtBQUMsZ0NBQUQsS0FBQyxzQkFBVyxXQUFXOztZQUMvRSxLQUFDLEtBQUssT0FBTyxNQUFNLE9BQU87O1FBRTlCLEtBQUMsSUFBSTtRQUVMLEtBQUMsS0FBSyxPQUFPLElBQUk7Z0JBRWpCLFFBQ0ksUUFBUzs7O3NCQUlqQixxQkFBUSxLQUFJOzs7O3NCQUVDOztZQUNMLEtBQUMsa0RBQThDOzs7UUFHbkQsUUFBUSxPQUFPO1FBRWYsS0FBQyxLQUFLO2FBRUgsT0FBTyxhQUFQLE9BQU8sR0FBSSxzQkFBUTs7WUFDbEIsUUFBUSxPQUFPO1lBQ2YsUUFBUSxLQUFDLElBQUksTUFBTTs7OztZQUVuQixRQUFRLEtBQUMsSUFBSTs7UUFFakIsS0FBQyxJQUFJO2FBRUU7O1lBQ0gsS0FBQyxRQUFRLDBCQUF5QixJQUFJOztRQUUxQyxLQUFJLEtBQUs7WUFFTixJQUFJOztZQUVILEVBQUUsT0FBTyxJQUFJO1lBQ2IsRUFBRSxPQUFPLElBQUk7WUFDYixFQUFFLE1BQU8sSUFBSTs7aUJBRVQsSUFBSTs7ZUFFUCxNQUFNLE9BQU8sYUFBYTtZQUUzQixPQUFPLEtBQUMsS0FBSyxTQUFTLE1BQU0sS0FBQyxLQUFLLFNBQVMsS0FBSztpQkFDN0MsZUFBQSxLQUFNLFdBQVc7O29CQUNiLFNBQVE7O29CQUFZLE9BQU87O3lCQUN0QixLQUFLLFdBQVc7O29CQUFjLE9BQU8sTUFBTSxXQUFLOzs7WUFFNUQsRUFBRSxPQUFPO1lBQ1QsRUFBRSxPQUFPO1lBQ1QsRUFBRSxNQUFPOzs7O1lBR1QsS0FBQyx3REFBb0QsUUFBTSxPQUFPOztnQkFFdEUsUUFDSSxJQUFPLEVBQ1AsTUFBTyxNQUNQLElBQU87OztzQkFJZixtQkFBTSxLQUFJOztnQkFFTixNQUNJLElBQU0sSUFDTixLQUFNLEtBQUssUUFBUSxLQUFLLElBQUksS0FBSyxJQUFJLEtBQU0sSUFBSSxJQUFJLEtBQ25ELEtBQU0sT0FBTzs7O3NCQUlyQixtQkFBTSxLQUFJOzs7O1FBRU4sTUFBTyxPQUFPO1FBQ2QsT0FBTyxPQUFPO2FBRVAsaUJBQVEsS0FBSyxNQUFhLE1BQU0sVUFBVSxPQUFPOztZQUNwRCxLQUFDLFFBQVEseUJBQXdCLElBQUk7O1FBRXpDLEtBQUssT0FBTztnQkFFWixNQUNJLElBQU0sSUFDTixJQUFNLElBQ04sS0FBTTs7O3NCQUlkLHFCQUFRLEtBQUk7O2dCQUVSLFFBQ0ksSUFBUSxJQUNSLEtBQVEsT0FBTzs7O3NCQUl2QixxQkFBUSxLQUFJOzs7O1FBRVIsS0FBQyxLQUFLO1FBRU4sT0FBTyxPQUFPO2FBRVgsT0FBTyxhQUFQLE9BQU8sR0FBSSxzQkFBUTs7WUFDbEIsS0FBQyxXQUFXLEtBQUssbUNBQWtDLElBQUk7O1FBRTNELE1BQU8sS0FBQyxJQUFJO2FBRUw7O1lBQ0gsS0FBQyxXQUFXLEtBQUssbUNBQWtDLElBQUk7O1FBRTNELEtBQUMsSUFBSztnQkFFTixRQUNJLElBQVEsSUFDUixLQUFRLEtBQ1IsSUFBUTs7O3NCQUloQix3QkFBVyxRQUFPOzs7O1FBRWQsS0FBQyxLQUFLO1FBRU4sUUFBUSxPQUFPO1FBQ2YsTUFBTSxLQUFDLElBQUk7YUFFSjs7WUFDSCxLQUFDLFdBQVcsTUFBTSxtQ0FBa0MsSUFBSTs7UUFFNUQsS0FBQyxJQUFLO2dCQUVOLFdBQ0ksSUFBUSxPQUFPLElBQ2YsS0FBUSxPQUFPLEtBQ2YsSUFBUSxPQUFPLElBQ2YsTUFBUSxNQUNSLElBQVE7OztzQkFLaEIsc0JBQVMsS0FBSTs7OztRQUVULFNBQVEsS0FBSyxTQUFTLEtBQUssTUFBSSxJQUFJLE9BQUssSUFBSSxLQUFLLElBQUksS0FBTSxJQUFJLElBQUk7bUJBRWhFLFVBQWEsS0FBQzs7WUFDYixLQUFDLEtBQUs7WUFDTixPQUFPLEtBQUMsTUFBTSxVQUFVO1lBQ3hCLEtBQUMsSUFBSTtvQkFDTCxTQUNJLE1BQVEsTUFDUixLQUFRLElBQUksS0FDWixLQUFROzs7O1lBRVosS0FBQyxLQUFLO1lBQ04sT0FBTyxLQUFDLE1BQU0sVUFBVTtZQUN4QixLQUFDLElBQUk7b0JBQ0wsU0FDSSxNQUFRLE1BQ1IsS0FBUSxJQUFJLEtBQ1osS0FBUTs7OztzQkFJcEIsc0JBQVMsS0FBSTs7OztRQUVULE1BQU0sT0FBTztnQkFFYixTQUNJLElBQUssSUFDTCxJQUFLLEtBQUMsSUFBSSxRQUNWLE1BQU8sSUFBSSxNQUNYLE1BQU87OztzQkFFZixvQkFBTyxHQUFFOztZQUVTLEVBQUU7O1lBQWhCLEtBQUMsSUFBSSxFQUFFOztlQUNQLEtBQUMsUUFBUSxFQUFFLEtBQUksT0FBTzs7O1dBbHdDN0I7OztlQW93Q00ifQ==
