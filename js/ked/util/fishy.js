var _k_ = {isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isArr: function (o) {return Array.isArray(o)}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var apply, before, between, diff, endOf, floss, flossFile, inRange, isToken, js, leaves, lists, parse, report, rules, smell, smellFile, span

import kode from "../../kode/kode.js"

import nfs from "../../kxk/nfs.js"

rules = {comma:{weight:1,msg:'separator comma',lists:['args','params','items','keyvals'],smell:function (items, commas)
{
    return between(items,commas)
},floss:function (hit, line)
{
    return {line:hit.line,col:hit.col,len:1,text:((line[hit.col + 1] === ' ' ? '' : ' '))}
}}}

isToken = function (n)
{
    return (n != null) && _k_.isObj(n) && _k_.isNum(n.line) && _k_.isNum(n.col) && _k_.isStr(n.text)
}

leaves = function (node, out = [])
{
    var k, n, v

    if (_k_.isArr(node))
    {
        var list = _k_.list(node)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            n = list[_a_]
            leaves(n,out)
        }
    }
    else if (node && _k_.isObj(node))
    {
        if (isToken(node))
        {
            out.push(node)
        }
        else
        {
            for (k in node)
            {
                v = node[k]
                if (k !== 'parent')
                {
                    leaves(v,out)
                }
            }
        }
    }
    return out
}

endOf = function (t)
{
    var rows

    rows = t.text.split('\n')
    if (rows.length > 1)
    {
        return [t.line + rows.length - 1,rows.slice(-1)[0].length]
    }
    else
    {
        return [t.line,t.col + t.text.length]
    }
}

before = function (a, b)
{
    return a[0] < b[0] || (a[0] === b[0] && a[1] < b[1])
}

span = function (node)
{
    var e, end, p, start, t

    start = null
    end = null
    var list = _k_.list(leaves(node))
    for (var _b_ = 0; _b_ < list.length; _b_++)
    {
        t = list[_b_]
        p = [t.line,t.col]
        e = endOf(t)
        if (!start || before(p,start))
        {
            start = p
        }
        if (!end || before(end,e))
        {
            end = e
        }
    }
    return {start:start,end:end}
}

between = function (items, commas)
{
    var c, hi, hits, i, lo, p

    hits = []
    for (i = 1; i < items.length; i++)
    {
        lo = span(items[i - 1]).end
        hi = span(items[i]).start
        if (!(lo && hi))
        {
            continue
        }
        var list = _k_.list(commas)
        for (var _c_ = 0; _c_ < list.length; _c_++)
        {
            c = list[_c_]
            p = [c.line,c.col]
            if (!before(p,lo) && before(p,hi))
            {
                hits.push(c)
            }
        }
    }
    return hits
}

lists = function (node, visit)
{
    var k, n, v, _79_60_, _79_66_, _79_74_

    if (_k_.isArr(node))
    {
        var list = _k_.list(node)
        for (var _d_ = 0; _d_ < list.length; _d_++)
        {
            n = list[_d_]
            lists(n,visit)
        }
        return
    }
    if (!(node && _k_.isObj(node)) || isToken(node))
    {
        return
    }
    if ((node.call != null ? node.call.args : undefined))
    {
        visit('args',node.call.args)
    }
    if (((_79_60_=node.func) != null ? (_79_66_=_79_60_.args) != null ? (_79_74_=_79_66_.parens) != null ? _79_74_.exps : undefined : undefined : undefined))
    {
        visit('params',node.func.args.parens.exps)
    }
    if ((node.array != null ? node.array.items : undefined))
    {
        visit('items',node.array.items)
    }
    if ((node.object != null ? node.object.keyvals : undefined))
    {
        visit('keyvals',node.object.keyvals)
    }
    if ((node.for != null ? node.for.vals : undefined))
    {
        visit('vals',node.for.vals)
    }
    for (k in node)
    {
        v = node[k]
        if (k !== 'parent')
        {
            lists(v,visit)
        }
    }
}

inRange = function (hit, range)
{
    return !range || (hit.line >= range[0] && hit.line <= range[1])
}

parse = function (text, file)
{
    var k

    k = new kode({header:false})
    k.text = text
    k.file = (file != null ? file : '')
    return {tokens:k.lexer.tokenize(text),ast:k.parser.parse(k.lexer.blockify(k.lexer.tokenize(text)))}
}

js = function (text, file)
{
    try
    {
        return (new kode({header:false})).compile(text,file)
    }
    catch (err)
    {
        return null
    }
}

apply = function (text, edits)
{
    var e, l, lines

    lines = text.split('\n')
    var list = _k_.list(edits.slice().sort(function (a, b)
    {
        return b.line - a.line || b.col - a.col
    }))
    for (var _e_ = 0; _e_ < list.length; _e_++)
    {
        e = list[_e_]
        l = lines[e.line - 1]
        lines[e.line - 1] = l.slice(0,e.col) + e.text + l.slice(e.col + e.len)
    }
    return lines.join('\n')
}

diff = function (a, b)
{
    var i, la, lb, out

    la = a.split('\n')
    lb = b.split('\n')
    out = []
    for (i = 0; i < _k_.max(la.length,lb.length); i++)
    {
        if (la[i] !== lb[i])
        {
            out.push({line:i + 1,before:la[i],after:lb[i]})
        }
    }
    return out
}

smell = function (text, opt = {})
{
    var commas, h, names, parsed, seen, smelled, _131_23_

    smelled = {file:opt.file,score:0,hits:[]}
    try
    {
        parsed = parse(text,opt.file)
    }
    catch (err)
    {
        smelled.error = err
        return smelled
    }
    commas = parsed.tokens.filter(function (t)
    {
        return t.type === 'punct' && t.text === ','
    })
    names = ((_131_23_=opt.rules) != null ? _131_23_ : Object.keys(rules))
    seen = {}
    lists(parsed.ast,function (kind, items)
    {
        var hit, key, name, rule, t

        if (items.length < 2)
        {
            return
        }
        var list = _k_.list(names)
        for (var _f_ = 0; _f_ < list.length; _f_++)
        {
            name = list[_f_]
            rule = rules[name]
            if (!(_k_.in(kind,rule.lists)))
            {
                continue
            }
            var list1 = _k_.list(rule.smell(items,commas))
            for (var _10_ = 0; _10_ < list1.length; _10_++)
            {
                t = list1[_10_]
                key = `${name} ${t.line} ${t.col}`
                if (seen[key])
                {
                    continue
                }
                seen[key] = true
                hit = {rule:name,line:t.line,col:t.col,len:t.text.length,msg:rule.msg,weight:rule.weight}
                if (inRange(hit,opt.lines))
                {
                    smelled.hits.push(hit)
                }
            }
        }
    })
    smelled.hits.sort(function (a, b)
    {
        return a.line - b.line || a.col - b.col
    })
    var list = _k_.list(smelled.hits)
    for (var _11_ = 0; _11_ < list.length; _11_++)
    {
        h = list[_11_]
        smelled.score += h.weight
    }
    return smelled
}

floss = function (text, opt = {})
{
    var all, candidate, current, edit, flossed, goal, hit, lines, smelled

    smelled = smell(text,opt)
    flossed = {file:opt.file,text:text,changed:false,hits:smelled.hits,applied:[],refused:[],diff:[]}
    if ((smelled.error != null))
    {
        flossed.error = smelled.error
    }
    if (_k_.empty(smelled.hits))
    {
        return flossed
    }
    lines = text.split('\n')
    edit = function (hit)
    {
        return rules[hit.rule].floss(hit,lines[hit.line - 1])
    }
    goal = js(text,opt.file)
    if (!(goal != null))
    {
        flossed.refused = smelled.hits
        return flossed
    }
    all = apply(text,smelled.hits.map(edit))
    if (js(all,opt.file) === goal)
    {
        current = all
        flossed.applied = smelled.hits
    }
    else
    {
        current = text
        var list = _k_.list(smelled.hits.slice().reverse())
        for (var _12_ = 0; _12_ < list.length; _12_++)
        {
            hit = list[_12_]
            candidate = apply(current,[edit(hit)])
            if (js(candidate,opt.file) === goal)
            {
                current = candidate
                flossed.applied.unshift(hit)
            }
            else
            {
                flossed.refused.unshift(hit)
            }
        }
    }
    flossed.text = current
    flossed.changed = current !== text
    flossed.diff = diff(text,current)
    return flossed
}

report = function (smelled)
{
    return smelled.hits.map(function (h)
    {
        var _185_60_

        return `${((_185_60_=smelled.file) != null ? _185_60_ : '')}:${h.line}:${h.col + 1} ${h.rule} ${h.msg}`
    }).join('\n')
}

smellFile = async function (file, opt = {})
{
    var text

    text = await nfs.read(file)
    return smell(text,Object.assign({},opt,{file:file}))
}

flossFile = async function (file, opt = {})
{
    var flossed, text

    text = await nfs.read(file)
    flossed = floss(text,Object.assign({},opt,{file:file}))
    if (flossed.changed && !opt.dry)
    {
        await nfs.write(file,flossed.text)
    }
    return flossed
}
export default {
    rules:rules,
    smell:smell,
    floss:floss,
    report:report,
    diff:diff,
    smellFile:smellFile,
    flossFile:flossFile
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlzaHkuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3V0aWwvZmlzaHkua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFpQixXQUFQOztPQUNPLFVBQVA7O0FBaUJWLFNBRUksT0FDSSxPQUFRLEVBQ1IsSUFBUSxrQkFDUixPQUFTLE9BQU8sU0FBUyxRQUFRLFdBQ2pDLGdCQUFRLE9BQU07O1dBQVUsUUFBUSxNQUFNO0VBQ3RDLGdCQUFRLEtBQUk7O1lBQVEsS0FBSyxJQUFJLEtBQUssSUFBSSxJQUFJLElBQUksSUFBSSxFQUFFLE9BQU0sS0FBSyxJQUFJLE1BQUksT0FBTSxNQUFNLEtBQUs7OztBQUVoRyxvQkFBVTs7WUFBSyxjQUFZLFVBQUwsTUFBdUIsVUFBVixFQUFFLFNBQXlCLFVBQVQsRUFBRSxRQUF5QixVQUFWLEVBQUU7OztBQUV4RSxtQkFBUyxNQUFLOzs7O1FBRUMsVUFBUjs7NEJBQ1U7OztZQUFMO1lBQVksT0FBTyxFQUFFOzs7YUFDckIsUUFBaUIsVUFBUjs7WUFDVixRQUFROztZQUNQLElBQUksS0FBSzs7OztpQkFFTCxLQUFPOztnQkFBTCxJQUFLO29CQUF1QixNQUFLOztvQkFBckIsT0FBTyxFQUFFOzs7OztXQUNuQzs7O0FBRUosa0JBQVE7Ozs7SUFFSixPQUFPLEVBQUUsS0FBSyxNQUFNO1FBQ2pCLEtBQUssU0FBUzs7Z0JBQVEsRUFBRSxPQUFLLEtBQUssU0FBTyxFQUFFLGtCQUFTOzs7O2dCQUFjLEVBQUUsS0FBSyxFQUFFLE1BQUksRUFBRSxLQUFLOzs7O0FBRTdGLG1CQUFTLEdBQUU7O1dBQUssRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLE9BQU0sRUFBRSxNQUFPLEVBQUUsS0FBSyxFQUFFOzs7QUFFMUQsaUJBQU87Ozs7SUFFSCxRQUFRO0lBQ1IsTUFBUTt3QkFDQyxPQUFPOzs7UUFBWjtRQUNBLEtBQUssRUFBRSxLQUFLLEVBQUU7UUFDZCxJQUFJLE1BQU07YUFDTyxTQUFTLE9BQU8sRUFBRTs7WUFBbkMsUUFBUTs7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
