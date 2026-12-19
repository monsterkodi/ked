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
        var awt, f, inof, list, step, thn, vals

        this.push('for')
        if ((tokens[0] != null ? tokens[0].text : undefined) === '◯')
        {
            awt = tokens.shift()
        }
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
        if (awt && inof.text !== 'in')
        {
            this.onError("for ◯ iterates with 'in'",{tok:inof})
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
        if (awt)
        {
            f.await = awt
        }
        return {for:f}
    }

    Parser.prototype["forStep"] = function (list, tokens)
    {
        var by, step, _175_40_

        if ((tokens[0] != null ? tokens[0].text : undefined) !== 'by')
        {
            return
        }
        by = tokens.shift()
        if (!(list.slice || ((_175_40_=list.array) != null ? _175_40_.items[0] != null ? _175_40_.items[0].slice : undefined : undefined)))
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

        this.push('?:')
        colon = tokens.shift()
        rhs = this.exp(tokens)
        if (!rhs)
        {
            this.onError(`${colon.text} is missing a right operand`,{tok:colon})
        }
        this.pop('?:')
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicGFyc2VyLmpzIiwic291cmNlcyI6WyIuLi8uLi9rb2RlL2tvZGUvcGFyc2VyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7T0FDYyxZQUFBO09BQU0sWUFBQTs7T0FDZCxZQUFBO0lBQVE7SUFBYTs7O0FBQzFCLFVBQUQ7O3VCQUFROzs7Ozs7c0JBZUosb0JBQU87O2dCQUVILFFBQ0EsS0FBTTs7O3NCQVFWLGlCQUFJLEtBQUk7Ozs7YUFFRCxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROzttQkFDaEIsS0FBQyxRQUFRLElBQUk7O1FBRW5CLEtBQUMsS0FBSztRQUNOLEtBQUMsWUFBWTtRQUNiLE9BQU8sS0FBQyxJQUFJO1FBQ1osS0FBQyxZQUFZO2FBRU47O1lBQ0gsS0FBQyxRQUFRLDZCQUE0QixJQUFJOztRQUU3QyxNQUFNLEtBQUMsS0FBSyxLQUFLO1FBRWpCLEtBQUksSUFDSSxLQUFRLEtBQ1IsS0FBUTtRQUVoQixLQUFDLGlCQUFpQixnQkFBZ0IsT0FBTztRQUN6QyxLQUFDLFdBQVc7YUFFVCxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROztZQUNsQixLQUFDLEtBQUs7WUFDTixLQUFDLElBQUk7bUJBQ0gsS0FBQyxRQUFRLElBQUksT0FBTzs7Z0JBRXBCLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVEsV0FBVyxPQUFPLGFBQVAsT0FBTyxHQUFJLHNCQUFROztZQUVuRCxPQUFPO1lBQ1AsT0FBTztZQUVQLEVBQUUsR0FBRyxrQkFBTCxFQUFFLEdBQUc7WUFFTCxPQUFPLEtBQUMsSUFBSTtZQUVaLE1BQU0sS0FBQyxLQUFLLE9BQU87WUFFbkIsS0FBQyxpQkFBaUIscUJBQXFCLE9BQU87WUFDOUMsS0FBQyxXQUFXO1lBRVosRUFBRSxHQUFHLE1BQU0sTUFDUCxNQUNJLEtBQU0sS0FDTixLQUFNOzthQUVmLE9BQU8sYUFBUCxPQUFPLEdBQUksc0JBQVE7O1lBRWxCLEVBQUUsR0FBRyxPQUFPLEtBQUMsVUFBVTs7UUFFM0IsS0FBQyxJQUFJO2VBQ0w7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
