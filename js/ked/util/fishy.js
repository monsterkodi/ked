var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isArr: function (o) {return Array.isArray(o)}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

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
    var before, found, nested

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
    found = []
    fishy.walk(parsed.ast,function (node)
    {
        var parens, _58_40_, _58_46_, _58_72_, _58_82_, _59_37_, _59_43_

        if (((_58_72_=node.operation) != null ? (_58_82_=_58_72_.operator) != null ? _58_82_.text : undefined : undefined) === '=')
        {
            parens = ((_58_40_=node.operation.rhs.func) != null ? (_58_46_=_58_40_.args) != null ? _58_46_.parens : undefined : undefined)
        }
        if (((node.keyval != null ? node.keyval.val : undefined) != null))
        {
            parens = ((_59_37_=node.keyval.val.func) != null ? (_59_43_=_59_37_.args) != null ? _59_43_.parens : undefined : undefined)
        }
        if (!fishy.isToken((parens != null ? parens.open : undefined)) || _k_.empty((parens.exps)) || nested(parens))
        {
            return
        }
        return found.push([parens.open,parens.close])
    })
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
        var found, h, hit, key, lines, name, names, parsed, rule, seen, smelled, spans, toks, _98_26_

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
        names = ((_98_26_=opt.rules) != null ? _98_26_ : Object.keys(rules))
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
            var _210_62_, _210_68_, _210_76_

            if ((n.call != null ? n.call.args : undefined))
            {
                visit('args',n.call.args)
            }
            if (((_210_62_=n.func) != null ? (_210_68_=_210_62_.args) != null ? (_210_76_=_210_68_.parens) != null ? _210_76_.exps : undefined : undefined : undefined))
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
