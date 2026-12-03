var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, clone: function (o,v) { v ??= new Map(); if (Array.isArray(o)) { if (!v.has(o)) {var r = []; v.set(o,r); for (var i=0; i < o.length; i++) {if (!v.has(o[i])) { v.set(o[i],_k_.clone(o[i],v)) }; r.push(v.get(o[i]))}}; return v.get(o) } else if (typeof o == 'string') { if (!v.has(o)) {v.set(o,''+o)}; return v.get(o) } else if (o != null && typeof o == 'object' && o.constructor.name == 'Object') { if (!v.has(o)) { var k, r = {}; v.set(o,r); for (k in o) { if (!v.has(o[k])) { v.set(o[k],_k_.clone(o[k],v)) }; r[k] = v.get(o[k]) }; }; return v.get(o) } else {return o} }, last: function (o) {return o != null ? o.length ? o[o.length-1] : undefined : o}, isArr: function (o) {return Array.isArray(o)}, k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}};_k_.r5=_k_.k.F256(_k_.k.r(5))

var addMatch, collect, hasStrongMatch, kermit, lineMatch, pattern, splitWords, traverse, wrapIndex

import kstr from "./kstr.js"
import gonzo from "./gonzo.js"


wrapIndex = function (ctx, offset)
{
    return (ctx.pind + offset) % ctx.ptn.length
}

hasStrongMatch = function (splt, ctx, d)
{
    return splt[0] === ctx.ptn[wrapIndex(ctx,d)][0][0]
}

splitWords = function (words, splitBy)
{
    var index, newWords, sw, sws, word

    newWords = []
    var list = _k_.list(words)
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        word = list[_a_]
        sws = word.split(splitBy)
        var list1 = _k_.list(sws)
        for (index = 0; index < list1.length; index++)
        {
            sw = list1[index]
            newWords.push(sw)
            if (index < sws.length - 1)
            {
                newWords.push(splitBy)
            }
        }
    }
    return newWords
}

lineMatch = function (line, pt, splitlist)
{
    var ci, cp, cpt, rslt, si, sl, splt, strongMatch, tln, varName, weakMatch

    tln = _k_.trim(line)
    if (_k_.empty(tln))
    {
        return
    }
    splt = tln.split(/\s+/)
    cpt = _k_.trim(pt).split(/\s+/)
    var list = _k_.list(splitlist)
    for (var _c_ = 0; _c_ < list.length; _c_++)
    {
        sl = list[_c_]
        splt = splitWords(splt,sl)
        cpt = splitWords(cpt,sl)
    }
    if (_k_.empty(splt))
    {
        return
    }
    strongMatch = false
    weakMatch = false
    varName = null
    ci = 0
    si = 0
    rslt = {}
    while (ci < cpt.length)
    {
        cp = cpt[ci]
        if (cp === splt[si])
        {
            strongMatch = true
            varName = null
            si++
            ci++
            continue
        }
        if (_k_.in((cp != null ? cp[0] : undefined),'●◯'))
        {
            weakMatch = true
            varName = cp.slice(1)
            switch (cp[0])
            {
                case '●':
                    rslt[varName] = splt[si]
                    si++
                    ci++
                    continue
                    break
                case '◯':
                    if (ci === cpt.length - 1)
                    {
                        rslt[varName] = splt.slice(si).join(' ')
                        return rslt
                    }
                    else
                    {
                        if (cpt[ci + 1] === splt[si])
                        {
                            weakMatch = false
                            ci += 1
                            continue
                        }
                    }
                    break
            }

        }
        if (weakMatch && varName)
        {
            if (!_k_.empty(rslt[varName]))
            {
                rslt[varName] += ' ' + splt[si]
            }
            else
            {
                rslt[varName] = splt[si]
            }
            if (si < splt.length - 1)
            {
                si++
                continue
            }
            else
            {
                break
            }
        }
        return
    }
    if (ci < cpt.length)
    {
        return
    }
    if (ci === cpt.length && varName && si < splt.length)
    {
        rslt[varName] += ' ' + splt.slice(si).join(' ')
    }
    if (strongMatch || weakMatch)
    {
        return rslt
    }
}

addMatch = function (line, ctx)
{
    var ci, cp, cpt, d, rslt, si, splt, strongMatch, type, varName, weakMatch

    splt = _k_.trim(line).split(/\s+/)
    cpt = ctx.ptn[ctx.pind][0]
    strongMatch = false
    weakMatch = false
    varName = null
    ci = 0
    si = 0
    rslt = {}
    while (ci < cpt.length)
    {
        cp = cpt[ci]
        if (cp === splt[si])
        {
            strongMatch = true
            varName = null
            si++
            ci++
            continue
        }
        if (_k_.in((cp != null ? cp[0] : undefined),'●◯'))
        {
            weakMatch = true
            varName = cp.slice(1)
            if (cp[0] === '●')
            {
                rslt[varName] = splt[si]
            }
            else
            {
                rslt[varName] = line.slice((splt.slice(0, typeof si === 'number' ? si : -1).join(' ').length))
                varName = null
                break
            }
            si++
            ci++
            continue
        }
        else if (weakMatch && varName && !_k_.empty(splt[si + 1]))
        {
            rslt[varName] += ' ' + splt[si]
            si++
            continue
        }
        else
        {
            throw new Error(`kermit failed to parse ▸${line}◂ ▪${kstr(ctx.lines)}▪`)
            ci++
            continue
        }
    }
    if (ci === cpt.length && varName && si < splt.length)
    {
        rslt[varName] += ' ' + splt.slice(si).join(' ')
    }
    if (!strongMatch)
    {
        var list = [1,-1]
        for (var _d_ = 0; _d_ < list.length; _d_++)
        {
            d = list[_d_]
            if (hasStrongMatch(splt,ctx,d))
            {
                ctx.pind = wrapIndex(ctx,d)
                return addMatch(line,ctx)
            }
        }
    }
    if (strongMatch || weakMatch)
    {
        type = (strongMatch ? 'strong' : 'weak')
        ctx.matches.push({type:type,rslt:rslt,pind:ctx.pind,arr:_k_.clone(ctx.ptn[ctx.pind][1])})
        if (strongMatch || _k_.empty(ctx.ptn[ctx.pind][1]))
        {
            return ctx.pind = wrapIndex(ctx,1)
        }
    }
}

traverse = function (ctx)
{
    var line

    ctx.matches = []
    var list = _k_.list(ctx.lines)
    for (var _e_ = 0; _e_ < list.length; _e_++)
    {
        line = list[_e_]
        addMatch(line,ctx)
    }
    return collect(ctx)
}

collect = function (ctx)
{
    var i, k, la, lm, lo, ma, match, po, stack, v

    ctx.result = []
    lm = {pind:Infinity}
    la = []
    stack = [_k_.last(ctx.result)]
    var list = _k_.list(ctx.matches)
    for (var _f_ = 0; _f_ < list.length; _f_++)
    {
        match = list[_f_]
        ma = ctx.ptn[match.pind][1]
        lo = _k_.last(stack)
        if (ma.length > la.length)
        {
            lo = (lo != null ? lo : {})
            lo[_k_.last(ma)] = [{}]
            stack.push(_k_.last(lo[_k_.last(ma)]))
        }
        else if (ma.length < la.length)
        {
            for (i = 0; i < la.length - ma.length; i++)
            {
                stack.pop()
            }
        }
        else
        {
            if (ma.length)
            {
                po = stack.slice(-2,-1)[0]
                if (po && _k_.isArr(po[_k_.last(ma)]))
                {
                    lo = po
                    stack.pop()
                    lo[_k_.last(ma)].push({})
                    stack.push(_k_.last(lo[_k_.last(ma)]))
                }
                else
                {
                    console.log(_k_.r5('cant push into lo array?'),ma,po)
                }
            }
        }
        if (match.pind <= lm.pind)
        {
            if (_k_.empty(ma))
            {
                ctx.result.push({})
                stack = [_k_.last(ctx.result)]
            }
            else if (ma.length < la.length)
            {
                po = stack.slice(-2,-1)[0]
                if (po && _k_.isArr(po[_k_.last(ma)]))
                {
                    lo = po
                    stack.pop()
                    lo[_k_.last(ma)].push({})
                    stack.push(_k_.last(lo[_k_.last(ma)]))
                }
            }
        }
        lo = _k_.last(stack)
        for (k in match.rslt)
        {
            v = match.rslt[k]
            lo[k] = v
        }
        lm = match
        la = ma
    }
    ctx.result = ctx.result.filter(function (o)
    {
        return !_k_.empty(o)
    })
    return ctx
}

pattern = function (kmt)
{
    var ars, gzo, p, parseGonzo

    p = []
    ars = []
    parseGonzo = function (gzo)
    {
        var gz, lpt

        var list = _k_.list(gzo)
        for (var _10_ = 0; _10_ < list.length; _10_++)
        {
            gz = list[_10_]
            lpt = _k_.trim(gz.line).split(/\s+/)
            if (lpt[0][0] === '■')
            {
                ars.push(lpt[0].slice(1))
                parseGonzo(gz.blck,ars)
                ars.pop()
            }
            else
            {
                p.push([lpt,_k_.clone(ars)])
            }
        }
    }
    gzo = gonzo(kmt)
    if (_k_.empty(gzo))
    {
        return p
    }
    parseGonzo(gzo)
    return p
}

kermit = function (kmt, str)
{
    var ctx, lines

    lines = str.split('\n')
    lines = lines.filter(function (l)
    {
        return !_k_.empty(_k_.trim(l))
    })
    ctx = traverse({lines:lines,pind:0,ptn:pattern(kmt)})
    return ctx.result
}
kermit.pattern = pattern
kermit.lineMatch = lineMatch
export default kermit;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoia2VybWl0LmpzIiwic291cmNlcyI6WyIuLi8uLi9rb2RlL2t4ay9rZXJtaXQua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUVNLFdBQUE7T0FBSyxZQUFBOzs7QUFFWCxzQkFBYSxLQUFJOztZQUFZLElBQUksT0FBSyxVQUFVLElBQUksSUFBSTs7O0FBRXhELDJCQUFrQixNQUFNLEtBQUs7O1dBQU0sS0FBSyxPQUFNLElBQUksSUFBSSxVQUFVLElBQUksSUFBSSxHQUFHOzs7QUFFM0UsdUJBQWMsT0FBTzs7OztJQUVqQjt3QkFFWTs7O1FBQVI7UUFDQSxNQUFNLEtBQUssTUFBTTs2QkFDRDthQUFUOztZQUFIO1lBQ0EsU0FBUyxLQUFLO2dCQUNXLFFBQVEsSUFBSSxTQUFPOztnQkFBNUMsU0FBUyxLQUFLOzs7O1dBRXRCOzs7QUFFSixzQkFBYSxNQUFNLElBQUk7Ozs7SUFFbkIsZUFBVztrQkFDQTs7OztJQUVYLE9BQU8sSUFBSSxNQUFNO0lBQ2pCLGVBQVksSUFBSSxNQUFNO3dCQUVaOzs7UUFBTjtRQUNBLE9BQU8sV0FBVyxLQUFNO1FBQ3hCLE1BQU8sV0FBVyxJQUFLOztrQkFJaEI7Ozs7SUFFWCxjQUFjO0lBQ2QsWUFBWTtJQUNaLFVBQVU7SUFFVixLQUFLO0lBQ0wsS0FBSztJQUNMO1dBRU0sS0FBSyxJQUFJOztRQUVYLEtBQUssSUFBSTtZQUVOLE9BQU0sS0FBSzs7WUFFVixjQUFjO1lBQ2QsVUFBVTtZQUNWO1lBQ0E7WUFDQTs7b0JBRUQsYUFBQSxHQUFJLGdCQUFNOztZQUNULFlBQVk7WUFFWixVQUFVLFNBQUc7b0JBQ04sR0FBRzs7cUJBQ047b0JBQ0ksS0FBSyxXQUFXLEtBQUs7b0JBQ3JCO29CQUNBO29CQUNBOztxQkFDSjt3QkFDTyxPQUFNLElBQUksU0FBTzs7d0JBQ2hCLEtBQUssV0FBVyxXQUFLLElBQU0sS0FBSzsrQkFDOUI7Ozs7NEJBRUMsSUFBSSxLQUFHLE9BQU0sS0FBSzs7NEJBQ2pCLFlBQVk7NEJBQ1osTUFBTTs0QkFDTjs7Ozs7OztZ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
//# sourceURL=../../kode/kxk/kermit.kode
