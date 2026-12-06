var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isArr: function (o) {return Array.isArray(o)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var bracketFloss, bracketSmell, commaFloss, commaSmell, fishy, rules

import kode from "../../kode/kode.js"

import nfs from "../../kxk/nfs.js"
import kseg from "../../kxk/kseg.js"
import slash from "../../kxk/slash.js"
import post from "../../kxk/post.js"

import state from "../edit/state.js"

import belt from "../edit/tool/belt.js"
import sue from "../edit/tool/sue.js"

import theme from "../theme/theme.js"


commaSmell = function (parsed, rule)
{
    var before, edge, kept, outside

    edge = function (item, side)
    {
        var _28_26_

        if (fishy.isToken(item))
        {
            return item
        }
        return ((_28_26_=(item.array != null ? item.array[side] : undefined)) != null ? _28_26_ : (item.object != null ? item.object[side] : undefined))
    }
    kept = []
    fishy.lists(parsed.ast,function (kind, nodes)
    {
        var i, te, ts

        if (!(_k_.in(kind,rule.keep)))
        {
            return
        }
        for (i = 1; i < nodes.length; i++)
        {
            ts = edge(nodes[i - 1],'close')
            te = edge(nodes[i],'open')
            if (ts && te)
            {
                kept.push([ts,te])
            }
        }
    })
    before = function (pos, tok)
    {
        return belt.isPosBeforePos(pos,[tok.line,tok.col])
    }
    outside = function (pos)
    {
        return kept.every(function (k)
        {
            return before(pos,k[0]) || !before(pos,k[1])
        })
    }
    return parsed.tokens.filter(function (t)
    {
        return t.type === 'punct' && t.text === ',' && outside([t.line,t.col])
    })
}

commaFloss = function (span, state)
{
    var w, x, y

    ;({x, y, w} = span)
    state.setCursors([[x,y]])
    state.deleteRanges([[x,y,x + w,y]])
    if (state.s.lines[y][x] !== ' ')
    {
        return state.insert(' ')
    }
}

bracketSmell = function (parsed, rule)
{
    var before, def, defs, found, nested, parens, _68_25_, _68_31_

    before = function (a, b)
    {
        return belt.isPosBeforePos([a.line,a.col],[b.line,b.col])
    }
    nested = function (parens)
    {
        return parsed.tokens.some(function (t)
        {
            return t.type === 'paren' && before(parens.open,t) && before(t,parens.close)
        })
    }
    defs = []
    fishy.walk(parsed.ast,function (node)
    {
        var body, exp, kv, _58_54_, _58_64_, _59_27_, _62_30_, _62_36_, _62_42_, _62_48_, _62_55_, _63_42_

        if (((_58_54_=node.operation) != null ? (_58_64_=_58_54_.operator) != null ? _58_64_.text : undefined : undefined) === '=')
        {
            defs.push(node.operation.rhs)
        }
        body = ((((_59_27_=node.class) != null ? _59_27_ : node.function)) != null ? (((_59_27_=node.class) != null ? _59_27_ : node.function)).body : undefined)
        var list = _k_.list(((_k_.isArr(body) ? body : [])))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            exp = list[_a_]
            if (((exp.keyval != null ? exp.keyval.val : undefined) != null))
            {
                defs.push(exp.keyval.val)
            }
        }
        var list1 = ((_62_55_=((_62_30_=node.export) != null ? (_62_36_=_62_30_.args) != null ? (_62_42_=_62_36_.func) != null ? (_62_48_=_62_42_.body) != null ? _62_48_.exps : undefined : undefined : undefined : undefined)) != null ? _62_55_ : [])
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            exp = list1[_b_]
            var list2 = ((_63_42_=(exp.object != null ? exp.object.keyvals : undefined)) != null ? _63_42_ : [])
            for (var _c_ = 0; _c_ < list2.length; _c_++)
            {
                kv = list2[_c_]
                if (((kv.keyval != null ? kv.keyval.val : undefined) != null))
                {
                    defs.push(kv.keyval.val)
                }
            }
        }
    })
    found = []
    var list = _k_.list(defs)
    for (var _d_ = 0; _d_ < list.length; _d_++)
    {
        def = list[_d_]
        parens = ((_68_25_=def.func) != null ? (_68_31_=_68_25_.args) != null ? _68_31_.parens : undefined : undefined)
        if (!fishy.isToken((parens != null ? parens.open : undefined)) || _k_.empty((parens.exps)) || nested(parens))
        {
            continue
        }
        found.push([parens.open,parens.close])
    }
    return found
}

bracketFloss = function (span, state)
{
    var w, x, y

    ;({x, y, w} = span)
    state.setCursors([[x,y]])
    return state.deleteRanges([[x,y,x + w,y]])
}
rules = {comma:{weight:1,msg:'separator comma',keep:['vals'],smell:commaSmell,floss:commaFloss},bracket:{weight:1,msg:'brackets around parameters',smell:bracketSmell,floss:bracketFloss}}

fishy = (function ()
{
    function fishy ()
    {}

    fishy["smell"] = function (text, opt = {})
    {
        var found, h, hit, key, lines, name, names, parsed, rule, seen, smelled, spans, toks, _107_26_

        smelled = {score:0,hits:[]}
        try
        {
            parsed = this.parse(text,opt.file)
        }
        catch (err)
        {
            smelled.error = err
            return smelled
        }
        names = ((_107_26_=opt.rules) != null ? _107_26_ : Object.keys(rules))
        lines = text.split('\n')
        seen = {}
        var list = _k_.list(names)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            name = list[_a_]
            rule = rules[name]
            var list1 = _k_.list(rule.smell(parsed,rule))
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                found = list1[_b_]
                toks = (_k_.isArr(found) ? found : [found])
                key = `${name} ${toks[0].line} ${toks[0].col}`
                if (seen[key])
                {
                    continue
                }
                seen[key] = true
                spans = toks.map(function (t)
                {
                    return {x:kseg(lines[t.line - 1].slice(0,t.col)).length,y:t.line - 1,w:kseg(t.text).length}
                })
                hit = {rule:name,x:spans[0].x,y:spans[0].y,w:spans[0].w,spans:spans,msg:rule.msg,weight:rule.weight}
                if (this.inRange(hit,opt.lines) && this.isAt(hit,opt.at))
                {
                    smelled.hits.push(hit)
                }
            }
        }
        smelled.hits.sort(function (a, b)
        {
            return a.y - b.y || a.x - b.x
        })
        var list2 = _k_.list(smelled.hits)
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            h = list2[_c_]
            smelled.score += h.weight
        }
        return smelled
    }

    fishy["floss"] = function (text, opt = {})
    {
        var attempt, current, flossed, goal, hit, lines, scratch, smelled

        smelled = this.smell(text,opt)
        flossed = {file:opt.file,text:text,changed:false,hits:smelled.hits,applied:[],refused:[],diff:[]}
        if ((smelled.error != null))
        {
            flossed.error = smelled.error
        }
        if (_k_.empty(smelled.hits))
        {
            return flossed
        }
        goal = this.js(text,opt.file)
        if (!(goal != null))
        {
            flossed.refused = smelled.hits
            return flossed
        }
        lines = text.split('\n')
        scratch = new state({cols:80,rows:20},'fishy')
        attempt = (function (hits)
        {
            scratch.loadLines(lines)
            this.apply(hits,scratch)
            return this.js(scratch.getText(),opt.file) === goal
        }).bind(this)
        if (attempt(smelled.hits))
        {
            flossed.applied = smelled.hits
        }
        else
        {
            var list = _k_.list(smelled.hits)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                hit = list[_a_]
                if (attempt(flossed.applied.concat([hit])))
                {
                    flossed.applied.push(hit)
                }
                else
                {
                    flossed.refused.push(hit)
                }
            }
            attempt(flossed.applied)
        }
        current = scratch.getText()
        flossed.text = current
        flossed.changed = current !== text
        flossed.diff = this.diff(text,current)
        return flossed
    }

    fishy["smellFile"] = async function (file, opt = {})
    {
        var text

        text = await nfs.read(file)
        return this.smell(text,Object.assign({},opt,{file:file}))
    }

    fishy["flossFile"] = async function (file, opt = {})
    {
        var flossed, text

        text = await nfs.read(file)
        flossed = this.floss(text,Object.assign({},opt,{file:file}))
        if (flossed.changed && !opt.dry)
        {
            await nfs.write(file,flossed.text)
        }
        return flossed
    }

    fishy["parse"] = function (text, file)
    {
        var k

        k = new kode({header:false})
        k.text = text
        k.file = (file != null ? file : '')
        return {text:text,tokens:k.lexer.tokenize(text),ast:k.parser.parse(k.lexer.blockify(k.lexer.tokenize(text)))}
    }

    fishy["js"] = function (text, file)
    {
        var js, temps

        try
        {
            js = (new kode({header:false})).compile(text,file)
        }
        catch (err)
        {
            return null
        }
        temps = new Map
        return js.replace(/\b_\d+_\d+_\b/g,function (name)
        {
            if (!temps.has(name))
            {
                temps.set(name,`_t${temps.size}_`)
            }
            return temps.get(name)
        })
    }

    fishy["diff"] = function (a, b)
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

    fishy["walk"] = function (node, fn)
    {
        var k, n, v

        if (_k_.isArr(node))
        {
            var list = _k_.list(node)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                n = list[_a_]
                this.walk(n,fn)
            }
            return
        }
        if (!(node && _k_.isObj(node)) || this.isToken(node))
        {
            return
        }
        fn(node)
        for (k in node)
        {
            v = node[k]
            if (k !== 'parent')
            {
                this.walk(v,fn)
            }
        }
    }

    fishy["lists"] = function (node, visit)
    {
        return this.walk(node,function (n)
        {
            var _219_62_, _219_68_, _219_76_

            if ((n.call != null ? n.call.args : undefined))
            {
                visit('args',n.call.args)
            }
            if (((_219_62_=n.func) != null ? (_219_68_=_219_62_.args) != null ? (_219_76_=_219_68_.parens) != null ? _219_76_.exps : undefined : undefined : undefined))
            {
                visit('params',n.func.args.parens.exps)
            }
            if ((n.array != null ? n.array.items : undefined))
            {
                visit('items',n.array.items)
            }
            if ((n.object != null ? n.object.keyvals : undefined))
            {
                visit('keyvals',n.object.keyvals)
            }
            if (_k_.isArr((n.for != null ? n.for.vals : undefined)))
            {
                return visit('vals',n.for.vals)
            }
        })
    }

    fishy["inRange"] = function (hit, range)
    {
        return !range || (hit.y >= range[0] && hit.y <= range[1])
    }

    fishy["isAt"] = function (hit, pos)
    {
        return !pos || hit.spans.some(function (s)
        {
            return s.y === pos[1] && (s.x <= pos[0] && pos[0] <= s.x + s.w)
        })
    }

    fishy["isToken"] = function (n)
    {
        return (n != null) && _k_.isObj(n) && _k_.isNum(n.line) && _k_.isNum(n.col) && _k_.isStr(n.text)
    }

    fishy["sul"] = function (hits)
    {
        var areas, h, s

        areas = []
        var list = _k_.list(hits)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            h = list[_a_]
            var list1 = _k_.list(h.spans)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                s = list1[_b_]
                areas.push({x:s.x,y:s.y,value:[sue.STYLE,s.w,1,theme.fishy.sul,'~']})
            }
        }
        return areas
    }

    fishy["apply"] = function (hits, state)
    {
        var e, edits, hit, span

        edits = []
        var list = _k_.list(hits)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            hit = list[_a_]
            var list1 = _k_.list(hit.spans)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                span = list1[_b_]
                edits.push({floss:rules[hit.rule].floss,span:span})
            }
        }
        edits.sort(function (a, b)
        {
            return b.span.y - a.span.y || b.span.x - a.span.x
        })
        state.begin()
        var list2 = _k_.list(edits)
        for (var _c_ = 0; _c_ < list2.length; _c_++)
        {
            e = list2[_c_]
            e.floss(e.span,state)
        }
        return state.end()
    }

    fishy["nextHit"] = function (hits, pos)
    {
        var h

        var list = _k_.list(hits)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            h = list[_a_]
            if (h.y > pos[1] || (h.y === pos[1] && h.x > pos[0]))
            {
                return h
            }
        }
        return hits[0]
    }

    fishy["flossAt"] = function (state, pos)
    {
        var flossed, text

        text = state.getText()
        flossed = this.floss(text,{at:pos})
        if (!_k_.empty(flossed.applied))
        {
            this.apply(flossed.applied,state)
            return
        }
        return this.nextHit(this.smell(text).hits,pos)
    }

    return fishy
})()

post.on('fishy.sul',function ()
{
    var smell, state

    state = ked.editor.state
    smell = fishy.smell(state.getText())
    if ((smell.error != null))
    {
        return
    }
    state.setSul(fishy.sul(smell.hits))
    if (!_k_.empty(smell.hits))
    {
        post.emit('goto.line',smell.hits[0].y,smell.hits[0].x + 1,'force')
    }
    return post.emit('redraw')
})
post.on('fishy.floss',function ()
{
    var next, state

    state = ked.editor.state
    if (next = fishy.flossAt(state,state.mainCursor()))
    {
        post.emit('goto.line',next.y,next.x + 1,'force')
    }
    return post.emit('redraw')
})
post.on('fishy.log',function ()
{
    var lindx, posl, smell

    smell = fishy.smell(ked.editor.state.getText())
    if (!smell.score)
    {
        return
    }
    posl = smell.hits.map(function (h)
    {
        return [h.x,h.y]
    })
    lindx = belt.lineIndicesForPositions(posl)
    console.log(`smell: ${smell.score} lines: ${lindx.length} ${slash.file(ked.currentFile)}`)
})
export default fishy;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlzaHkuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3V0aWwvZmlzaHkua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFtQixXQUFUOztPQUNTLFVBQVQ7T0FBYSxXQUFiO09BQWtCLFlBQWxCO09BQXdCLFdBQXhCOztPQUNTLFlBQVo7O09BQ1ksV0FBUDtPQUFZLFVBQVo7O09BQ08sWUFBWjs7O0FBbUJQLHVCQUFhLFFBQU87Ozs7SUFFaEIsaUJBQU8sTUFBSzs7OztZQUNFLE1BQU0sUUFBUTs7bUJBQXRCOzswQkFDRixLQUFLLGdCQUFMLEtBQUssTUFBTyx5Q0FBUSxLQUFLLGlCQUFMLEtBQUssT0FBUTs7SUFFckM7SUFDQSxNQUFNLE1BQU0sT0FBTyxjQUFLLE1BQUs7Ozs7cUJBQ3BCLEtBQVksS0FBSzs7OzthQUNsQixJQUFLLE9BQUksTUFBTTs7WUFDZixLQUFLLEtBQUssTUFBTSxJQUFFLEdBQUc7WUFDckIsS0FBSyxLQUFLLE1BQU0sR0FBRztnQkFDRSxNQUFPOztnQkFBNUIsS0FBSyxNQUFNLEdBQUc7Ozs7SUFFdEIsbUJBQVUsS0FBSTs7ZUFBTyxLQUFLLGVBQWUsS0FBSyxJQUFJLEtBQUssSUFBSTs7SUFDM0Qsb0JBQVU7O2VBQU8sS0FBSyxnQkFBTzs7bUJBQU0sT0FBTyxJQUFJLEVBQUUsUUFBVyxPQUFPLElBQUksRUFBRTs7O1dBRXhFLE9BQU8sT0FBTyxpQkFBUTs7ZUFBTSxFQUFFLFNBQVEsV0FBWSxFQUFFLFNBQVEsT0FBUSxTQUFTLEVBQUUsS0FBSyxFQUFFOzs7O0FBRTFGLHVCQUFhLE1BQUs7Ozs7T0FFYixHQUFFLEdBQUUsS0FBSztJQUVWLE1BQU0sYUFBYSxFQUFFO0lBQ3JCLE1BQU0sZUFBZSxFQUFFLEVBQUUsSUFBRSxFQUFFO1FBQ1QsTUFBTSxFQUFFLE1BQU0sR0FBRyxPQUFNOztlQUEzQyxNQUFNLE9BQU87Ozs7QUFFakIseUJBQWUsUUFBTzs7OztJQUVsQixtQkFBUyxHQUFFOztlQUFLLEtBQUssZ0JBQWdCLEVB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
