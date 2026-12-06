var _k_ = {isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isArr: function (o) {return Array.isArray(o)}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var before, between, cursor, diff, endOf, flossFile, flossWalk, inRange, isToken, js, leaves, lists, parse, punct, report, rules, smellFile, smellWalk, span

import kode from "../../kode/kode.js"

import nfs from "../../kxk/nfs.js"
import kseg from "../../kxk/kseg.js"

import state from "../edit/state.js"

rules = {comma:{weight:1,msg:'separator comma',lists:['args','params','items','keyvals'],smell:function (items, parsed)
{
    return between(items,punct(parsed,','))
},floss:function (hit, state)
{
    var x, y

    ;[x,y] = cursor(state,hit)
    state.setCursors([[x,y]])
    state.deleteRanges([[x,y,x + 1,y]])
    if (kseg.str(state.s.lines[y])[hit.col] !== ' ')
    {
        return state.insert(' ')
    }
}}}

cursor = function (state, hit)
{
    var y

    y = hit.line - 1
    return [kseg(kseg.str(state.s.lines[y]).slice(0,hit.col)).length,y]
}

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
    var k, n, v, _92_60_, _92_66_, _92_74_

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
    if (((_92_60_=node.func) != null ? (_92_66_=_92_60_.args) != null ? (_92_74_=_92_66_.parens) != null ? _92_74_.exps : undefined : undefined : undefined))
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

smellWalk = function (text, opt = {})
{
    var h, names, parsed, seen, smelled, _136_22_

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
    names = ((_136_22_=opt.rules) != null ? _136_22_ : Object.keys(rules))
    seen = {}
    lists(parsed.ast,function (kind, items)
    {
        var hit, key, name, rule, t

        var list = _k_.list(names)
        for (var _e_ = 0; _e_ < list.length; _e_++)
        {
            name = list[_e_]
            rule = rules[name]
            if (!(_k_.in(kind,rule.lists)))
            {
                continue
            }
            var list1 = _k_.list(rule.smell(items,parsed))
            for (var _f_ = 0; _f_ < list1.length; _f_++)
            {
                t = list1[_f_]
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
    for (var _10_ = 0; _10_ < list.length; _10_++)
    {
        h = list[_10_]
        smelled.score += h.weight
    }
    return smelled
}

flossWalk = function (text, opt = {})
{
    var attempt, cells, current, flossed, goal, hit, parsed, revert, scratch, smelled, upwards

    smelled = smellWalk(text,opt)
    flossed = {file:opt.file,text:text,changed:false,hits:smelled.hits,applied:[],refused:[],diff:[]}
    if ((smelled.error != null))
    {
        flossed.error = smelled.error
    }
    if (_k_.empty(smelled.hits))
    {
        return flossed
    }
    goal = js(text,opt.file)
    if (!(goal != null))
    {
        flossed.refused = smelled.hits
        return flossed
    }
    parsed = parse(text,opt.file)
    upwards = smelled.hits.slice().reverse()
    cells = {cols:80,rows:20}
    scratch = new state(cells,'fishy')
    scratch.loadLines(text.split('\n'))
    attempt = function (hits)
    {
        var hit, steps

        steps = scratch.h.length
        scratch.begin()
        var list = _k_.list(hits)
        for (var _11_ = 0; _11_ < list.length; _11_++)
        {
            hit = list[_11_]
            rules[hit.rule].floss(hit,scratch,parsed)
        }
        scratch.end()
        return function ()
        {
            if (scratch.h.length > steps)
            {
                return scratch.undo()
            }
        }
    }
    revert = attempt(upwards)
    if (js(scratch.getText(),opt.file) === goal)
    {
        flossed.applied = smelled.hits
    }
    else
    {
        revert()
        var list = _k_.list(upwards)
        for (var _12_ = 0; _12_ < list.length; _12_++)
        {
            hit = list[_12_]
            revert = attempt([hit])
            if (js(scratch.getText(),opt.file) === goal)
            {
                flossed.applied.unshift(hit)
            }
            else
            {
                revert()
                flossed.refused.unshift(hit)
            }
        }
    }
    current = scratch.getText()
    flossed.text = current
    flossed.changed = current !== text
    flossed.diff = diff(text,current)
    return flossed
}

report = function (smelled)
{
    return smelled.hits.map(function (h)
    {
        var _201_60_

        return `${((_201_60_=smelled.file) != null ? _201_60_ : '')}:${h.line}:${h.col + 1} ${h.rule} ${h.msg}`
    }).join('\n')
}

smellFile = async function (file, opt = {})
{
    var text

    text = await nfs.read(file)
    return smellWalk(text,Object.assign({},opt,{file:file}))
}

flossFile = async function (file, opt = {})
{
    var flossed, text

    text = await nfs.read(file)
    flossed = flossWalk(text,Object.assign({},opt,{file:file}))
    if (flossed.changed && !opt.dry)
    {
        await nfs.write(file,flossed.text)
    }
    return flossed
}
export default {
    rules:rules,
    smellWalk:smellWalk,
    flossWalk:flossWalk,
    report:report,
    diff:diff,
    smellFile:smellFile,
    flossFile:flossFile
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlzaHkuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3V0aWwvZmlzaHkua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFpQixXQUFQOztPQUNPLFVBQVA7T0FBVyxXQUFYOztPQUNPLFlBQVY7O0FBa0JQLFNBRUksT0FDSSxPQUFRLEVBQ1IsSUFBUSxrQkFDUixPQUFTLE9BQU8sU0FBUyxRQUFRLFdBQ2pDLGdCQUFRLE9BQU07O1dBQVUsUUFBUSxNQUFNLE1BQU0sT0FBTztFQUNuRCxnQkFBUSxLQUFJOzs7O01BQ0MsRUFBRSxLQUFLLE9BQU8sTUFBTTtJQUNyQixNQUFNLGFBQWEsRUFBRTtJQUNyQixNQUFNLGVBQWUsRUFBRSxFQUFFLElBQUUsRUFBRTtRQUNULEtBQUssSUFBSSxNQUFNLEVBQUUsTUFBTSxJQUFJLElBQUksU0FBUTs7ZUFBM0QsTUFBTSxPQUFPOzs7O0FBRWpDLG1CQUFTLE9BQU07Ozs7SUFFWCxJQUFJLElBQUksT0FBSztZQUNaLEtBQUssS0FBSyxJQUFJLE1BQU0sRUFBRSxNQUFNLElBQUksTUFBTSxFQUFFLElBQUksTUFBTSxPQUFPOzs7QUFFOUQsb0JBQVU7O1lBQUssY0FBWSxVQUFMLE1BQXVCLFVBQVYsRUFBRSxTQUF5QixVQUFULEVBQUUsUUFBeUIsVUFBVixFQUFFOzs7QUFFeEUsbUJBQVMsTUFBSzs7OztRQUVDLFVBQVI7OzRCQUNVOzs7WUFBTDtZQUFZLE9BQU8sRUFBRTs7O2FBQ3JCLFFBQWlCLFVBQVI7O1lBQ1YsUUFBUTs7WUFDUCxJQUFJLEtBQUs7Ozs7aUJBRUwsS0FBTzs7Z0JBQUwsSUFBSztvQkFBdUIsTUFBSzs7b0JBQXJCLE9BQU8sRUFBRTs7Ozs7V0FDbkM7OztBQUVKLGtCQUFROzs7O0lBRUosT0FBTyxFQUFFLEtBQUssTUFBTTtRQUNqQixLQUFLLFNBQVM7O2dCQUFRLEVBQUUsT0FBSyxLQUFLLFNBQU8sRUFBRSxrQkFBUzs7OztnQkFBYyxFQUFFLEtBQUssRUFBRSxNQUFJLEVBQUUsS0FBSzs7OztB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
