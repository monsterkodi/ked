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
    var k, n, v, _72_60_, _72_66_, _72_74_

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
    if (((_72_60_=node.func) != null ? (_72_66_=_72_60_.args) != null ? (_72_74_=_72_66_.parens) != null ? _72_74_.exps : undefined : undefined : undefined))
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
    var commas, h, names, parsed, seen, smelled, _124_23_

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
    names = ((_124_23_=opt.rules) != null ? _124_23_ : Object.keys(rules))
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
        var _178_60_

        return `${((_178_60_=smelled.file) != null ? _178_60_ : '')}:${h.line}:${h.col + 1} ${h.rule} ${h.msg}`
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlzaHkuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3V0aWwvZmlzaHkua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFpQixXQUFQOztPQUNPLFVBQVA7O0FBVVYsU0FFSSxPQUNJLE9BQVEsRUFDUixJQUFRLGtCQUNSLE9BQVMsT0FBTyxTQUFTLFFBQVEsV0FDakMsZ0JBQVEsT0FBTTs7V0FBVSxRQUFRLE1BQU07RUFDdEMsZ0JBQVEsS0FBSTs7WUFBUSxLQUFLLElBQUksS0FBSyxJQUFJLElBQUksSUFBSSxJQUFJLEVBQUUsT0FBTSxLQUFLLElBQUksTUFBSSxPQUFNLE1BQU0sS0FBSzs7O0FBRWhHLG9CQUFVOztZQUFLLGNBQVksVUFBTCxNQUF1QixVQUFWLEVBQUUsU0FBeUIsVUFBVCxFQUFFLFFBQXlCLFVBQVYsRUFBRTs7O0FBRXhFLG1CQUFTLE1BQUs7Ozs7UUFFQyxVQUFSOzs0QkFDVTs7O1lBQUw7WUFBWSxPQUFPLEVBQUU7OzthQUNyQixRQUFpQixVQUFSOztZQUNWLFFBQVE7O1lBQ1AsSUFBSSxLQUFLOzs7O2lCQUVMLEtBQU87O2dCQUFMLElBQUs7b0JBQXVCLE1BQUs7O29CQUFyQixPQUFPLEVBQUU7Ozs7O1dBQ25DOzs7QUFFSixrQkFBUTs7OztJQUVKLE9BQU8sRUFBRSxLQUFLLE1BQU07UUFDakIsS0FBSyxTQUFTOztnQkFBUSxFQUFFLE9BQUssS0FBSyxTQUFPLEVBQUUsa0JBQVM7Ozs7Z0JBQWMsRUFBRSxLQUFLLEVBQUUsTUFBSSxFQUFFLEtBQUs7Ozs7QUFFN0YsbUJBQVMsR0FBRTs7V0FBSyxFQUFFLEtBQUssRUFBRSxPQUFPLEVBQUUsT0FBTSxFQUFFLE1BQU8sRUFBRSxLQUFLLEVBQUU7OztBQUUxRCxpQkFBTzs7OztJQUVILFFBQVE7SUFDUixNQUFRO3dCQUNDLE9BQU87OztRQUFaO1FBQ0EsS0FBSyxFQUFFLEtBQUssRUFBRTtRQUNkLElBQUksTUFBTTthQUNPLFNBQVMsT0FBTyxFQUFFOztZQUFuQyxRQUFROzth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
