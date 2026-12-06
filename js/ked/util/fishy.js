var _k_ = {isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isArr: function (o) {return Array.isArray(o)}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var apply, before, between, diff, endOf, floss, flossFile, inRange, isToken, js, leaves, lists, parse, punct, report, rules, smell, smellFile, span

import kode from "../../kode/kode.js"

import nfs from "../../kxk/nfs.js"

rules = {comma:{weight:1,msg:'separator comma',lists:['args','params','items','keyvals'],smell:function (items, parsed)
{
    return between(items,punct(parsed,','))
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

punct = function (parsed, text)
{
    return parsed.tokens.filter(function (t)
    {
        return t.type === 'punct' && t.text === text
    })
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
    var k, n, v, _82_60_, _82_66_, _82_74_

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
    if (((_82_60_=node.func) != null ? (_82_66_=_82_60_.args) != null ? (_82_74_=_82_66_.parens) != null ? _82_74_.exps : undefined : undefined : undefined))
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
    return {text:text,tokens:k.lexer.tokenize(text),ast:k.parser.parse(k.lexer.blockify(k.lexer.tokenize(text)))}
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
    var h, names, parsed, seen, smelled, _134_22_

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
    names = ((_134_22_=opt.rules) != null ? _134_22_ : Object.keys(rules))
    seen = {}
    lists(parsed.ast,function (kind, items)
    {
        var hit, key, name, rule, t

        var list = _k_.list(names)
        for (var _f_ = 0; _f_ < list.length; _f_++)
        {
            name = list[_f_]
            rule = rules[name]
            if (!(_k_.in(kind,rule.lists)))
            {
                continue
            }
            var list1 = _k_.list(rule.smell(items,parsed))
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
        var _187_60_

        return `${((_187_60_=smelled.file) != null ? _187_60_ : '')}:${h.line}:${h.col + 1} ${h.rule} ${h.msg}`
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlzaHkuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3V0aWwvZmlzaHkua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFpQixXQUFQOztPQUNPLFVBQVA7O0FBa0JWLFNBRUksT0FDSSxPQUFRLEVBQ1IsSUFBUSxrQkFDUixPQUFTLE9BQU8sU0FBUyxRQUFRLFdBQ2pDLGdCQUFRLE9BQU07O1dBQVUsUUFBUSxNQUFNLE1BQU0sT0FBTztFQUNuRCxnQkFBUSxLQUFJOztZQUFRLEtBQUssSUFBSSxLQUFLLElBQUksSUFBSSxJQUFJLElBQUksRUFBRSxPQUFNLEtBQUssSUFBSSxNQUFJLE9BQU0sTUFBTSxLQUFLOzs7QUFFaEcsb0JBQVU7O1lBQUssY0FBWSxVQUFMLE1BQXVCLFVBQVYsRUFBRSxTQUF5QixVQUFULEVBQUUsUUFBeUIsVUFBVixFQUFFOzs7QUFFeEUsbUJBQVMsTUFBSzs7OztRQUVDLFVBQVI7OzRCQUNVOzs7WUFBTDtZQUFZLE9BQU8sRUFBRTs7O2FBQ3JCLFFBQWlCLFVBQVI7O1lBQ1YsUUFBUTs7WUFDUCxJQUFJLEtBQUs7Ozs7aUJBRUwsS0FBTzs7Z0JBQUwsSUFBSztvQkFBdUIsTUFBSzs7b0JBQXJCLE9BQU8sRUFBRTs7Ozs7V0FDbkM7OztBQUVKLGtCQUFROzs7O0lBRUosT0FBTyxFQUFFLEtBQUssTUFBTTtRQUNqQixLQUFLLFNBQVM7O2dCQUFRLEVBQUUsT0FBSyxLQUFLLFNBQU8sRUFBRSxrQkFBUzs7OztnQkFBYyxFQUFFLEtBQUssRUFBRSxNQUFJLEVBQUUsS0FBSzs7OztBQUU3RixtQkFBUyxHQUFFOztXQUFLLEVBQUUsS0FBSyxFQUFFLE9BQU8sRUFBRSxPQUFNLEVBQUUsTUFBTyxFQUFFLEtBQUssRUFBRTs7O0FBRTFELGlCQUFPOzs7O0lBRUgsUUFBUTtJQUNSLE1BQVE7d0JBQ0MsT0FBTzs7O1FBQVo7UUFDQSxLQUFLLEVBQUUsS0FBSyxFQUFFO1FBQ2QsSUFBSSxNQUFNO2FBQ08sU0FBUyxPQUFPLEVBQUU7O1lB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
