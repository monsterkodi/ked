var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isArr: function (o) {return Array.isArray(o)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var bracketFloss, bracketSmell, commaFloss, commaSmell, fishy, rules, ternaryFloss, ternarySmell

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

ternarySmell = function (parsed, rule)
{
    var found, lines

    lines = parsed.text.split('\n')
    found = []
    fishy.walk(parsed.ast,function (node)
    {
        var end, hi, kv, lo, text, toks, val, _86_39_

        var list = ((_86_39_=(node.object != null ? node.object.keyvals : undefined)) != null ? _86_39_ : [])
        for (var _e_ = 0; _e_ < list.length; _e_++)
        {
            kv = list[_e_]
            val = (kv.keyval != null ? kv.keyval.val : undefined)
            if (!((val != null ? val.qmrkcolon : undefined) != null))
            {
                continue
            }
            toks = fishy.tokensOf(val).sort(function (a, b)
            {
                return a.line - b.line || a.col - b.col
            })
            lo = toks[0]
            hi = toks.slice(-1)[0]
            if (lo.line !== hi.line)
            {
                continue
            }
            end = hi.col + hi.text.length
            text = lines[lo.line - 1].slice(lo.col,end)
            found.push({spans:[{line:lo.line,col:lo.col,text:'',insert:'('},{line:hi.line,col:end,text:'',insert:')'}],marks:[{line:lo.line,col:lo.col,text:text}]})
        }
    })
    return found
}

ternaryFloss = function (span, state)
{
    state.setCursors([[span.x,span.y]])
    return state.insert(span.insert)
}
rules = {comma:{weight:1,msg:'separator comma',keep:['vals'],smell:commaSmell,floss:commaFloss},bracket:{weight:1,msg:'brackets around parameters',smell:bracketSmell,floss:bracketFloss},ternary:{weight:1,msg:'ternary without brackets in a dictionary value',smell:ternarySmell,floss:ternaryFloss}}

fishy = (function ()
{
    function fishy ()
    {}

    fishy["smell"] = function (text, opt = {})
    {
        var found, h, hit, key, lines, marks, name, names, parsed, rule, seen, smelled, span, spans, _138_26_, _152_37_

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
        names = ((_138_26_=opt.rules) != null ? _138_26_ : Object.keys(rules))
        lines = text.split('\n')
        seen = {}
        span = function (t)
        {
            var s

            s = {x:kseg(lines[t.line - 1].slice(0,t.col)).length,y:t.line - 1,w:kseg(t.text).length}
            if ((t.insert != null))
            {
                s.insert = t.insert
            }
            return s
        }
        var list = _k_.list(names)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            name = list[_a_]
            rule = rules[name]
            var list1 = _k_.list(rule.smell(parsed,rule))
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                found = list1[_b_]
                if (!(found.spans != null))
                {
                    found = {spans:[].concat(found)}
                }
                spans = found.spans.map(span)
                marks = (((_152_37_=found.marks) != null ? _152_37_ : found.spans)).map(span)
                key = `${name} ${marks[0].y} ${marks[0].x}`
                if (seen[key])
                {
                    continue
                }
                seen[key] = true
                hit = {rule:name,x:marks[0].x,y:marks[0].y,w:marks[0].w,spans:spans,marks:marks,msg:rule.msg,weight:rule.weight}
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
        js = js.replace(/\b_\d+_\d+_\b/g,function (name)
        {
            if (!temps.has(name))
            {
                temps.set(name,`_t${temps.size}_`)
            }
            return temps.get(name)
        })
        return this.undouble(js)
    }

    fishy["undouble"] = function (js)
    {
        var c, close, drop, i, o, stack

        close = []
        stack = []
        i = 0
        while (i < js.length)
        {
            c = js[i]
            if (_k_.in(c,['"',"'",'`']))
            {
                i += 1
                while (i < js.length && js[i] !== c)
                {
                    if (js[i] === '\\')
                    {
                        i += 1
                    }
                    i += 1
                }
            }
            else if (c === '(')
            {
                stack.push(i)
            }
            else if (c === ')' && stack.length)
            {
                close[stack.pop()] = i
            }
            i += 1
        }
        drop = new Set
        for (o = 0; o < js.length; o++)
        {
            if ((close[o] != null) && (close[o + 1] != null) && close[o + 1] === close[o] - 1)
            {
                drop.add(o)
                drop.add(close[o])
            }
        }
        return js.split('').filter(function (c, i)
        {
            return !drop.has(i)
        }).join('')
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
            var _283_62_, _283_68_, _283_76_

            if ((n.call != null ? n.call.args : undefined))
            {
                visit('args',n.call.args)
            }
            if (((_283_62_=n.func) != null ? (_283_68_=_283_62_.args) != null ? (_283_76_=_283_68_.parens) != null ? _283_76_.exps : undefined : undefined : undefined))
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
        return !pos || hit.marks.some(function (s)
        {
            return s.y === pos[1] && (s.x <= pos[0] && pos[0] <= s.x + s.w)
        })
    }

    fishy["isToken"] = function (n)
    {
        return (n != null) && _k_.isObj(n) && _k_.isNum(n.line) && _k_.isNum(n.col) && _k_.isStr(n.text)
    }

    fishy["tokensOf"] = function (node, out = [])
    {
        var k, n, v

        if (_k_.isArr(node))
        {
            var list = _k_.list(node)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                n = list[_a_]
                this.tokensOf(n,out)
            }
        }
        else if (this.isToken(node))
        {
            out.push(node)
        }
        else if (node && _k_.isObj(node))
        {
            for (k in node)
            {
                v = node[k]
                if (k !== 'parent')
                {
                    this.tokensOf(v,out)
                }
            }
        }
        return out
    }

    fishy["sul"] = function (hits)
    {
        var areas, h, s

        areas = []
        var list = _k_.list(hits)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            h = list[_a_]
            var list1 = _k_.list(h.marks)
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

    fishy["gotoEnd"] = function (hit)
    {
        var m

        m = hit.marks.slice(-1)[0]
        return post.emit('goto.line',m.y,m.x + m.w,'force')
    }

    fishy["nextHit"] = function (hits, pos)
    {
        var h

        var list = _k_.list(hits)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            h = list[_a_]
            if (h.y > pos[1] || (h.y === pos[1] && h.x >= pos[0]))
            {
                return h
            }
        }
        return hits[0]
    }

    fishy["flossAt"] = function (state, pos)
    {
        var flossed, hit, kept, marks, text

        text = state.getText()
        flossed = this.floss(text,{at:pos})
        if (!_k_.empty(flossed.applied))
        {
            marks = []
            var list = _k_.list(flossed.applied)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                hit = list[_a_]
                marks = marks.concat(hit.marks)
            }
            kept = state.s.sul.filter(function (a)
            {
                return !marks.some(function (m)
                {
                    return a.x === m.x && a.y === m.y && a.value[1] === m.w
                })
            })
            state.setSul(kept)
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
        fishy.gotoEnd(fishy.nextHit(smell.hits,state.mainCursor()))
    }
    return post.emit('redraw')
})
post.on('fishy.floss',function ()
{
    var next, state

    state = ked.editor.state
    if (next = fishy.flossAt(state,state.mainCursor()))
    {
        fishy.gotoEnd(next)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlzaHkuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3V0aWwvZmlzaHkua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFtQixXQUFUOztPQUNTLFVBQVQ7T0FBYSxXQUFiO09BQWtCLFlBQWxCO09BQXdCLFdBQXhCOztPQUNTLFlBQVo7O09BQ1ksV0FBUDtPQUFZLFVBQVo7O09BQ08sWUFBWjs7O0FBbUJQLHVCQUFhLFFBQU87Ozs7SUFFaEIsaUJBQU8sTUFBSzs7OztZQUNFLE1BQU0sUUFBUTs7bUJBQXRCOzswQkFDRixLQUFLLGdCQUFMLEtBQUssTUFBTyx5Q0FBUSxLQUFLLGlCQUFMLEtBQUssT0FBUTs7SUFFckM7SUFDQSxNQUFNLE1BQU0sT0FBTyxjQUFLLE1BQUs7Ozs7cUJBQ3BCLEtBQVksS0FBSzs7OzthQUNsQixJQUFLLE9BQUksTUFBTTs7WUFDZixLQUFLLEtBQUssTUFBTSxJQUFFLEdBQUc7WUFDckIsS0FBSyxLQUFLLE1BQU0sR0FBRztnQkFDRSxNQUFPOztnQkFBNUIsS0FBSyxNQUFNLEdBQUc7Ozs7SUFFdEIsbUJBQVUsS0FBSTs7ZUFBTyxLQUFLLGVBQWUsS0FBSyxJQUFJLEtBQUssSUFBSTs7SUFDM0Qsb0JBQVU7O2VBQU8sS0FBSyxnQkFBTzs7bUJBQU0sT0FBTyxJQUFJLEVBQUUsUUFBVyxPQUFPLElBQUksRUFBRTs7O1dBRXhFLE9BQU8sT0FBTyxpQkFBUTs7ZUFBTSxFQUFFLFNBQVEsV0FBWSxFQUFFLFNBQVEsT0FBUSxTQUFTLEVBQUUsS0FBSyxFQUFFOzs7O0FBRTFGLHVCQUFhLE1BQUs7Ozs7T0FFYixHQUFFLEdBQUUsS0FBSztJQUVWLE1BQU0sYUFBYSxFQUFFO0lBQ3JCLE1BQU0sZUFBZSxFQUFFLEVBQUUsSUFBRSxFQUFFO1FBQ1QsTUFBTSxFQUFFLE1BQU0sR0FBRyxPQUFNOztlQUEzQyxNQUFNLE9BQU87Ozs7QUFFakIseUJBQWUsUUFBTzs7OztJQUVsQixtQkFBUyxHQUFFOztlQUFLLEtBQUssZ0JBQWdCLEVBQUUsS0FBSyxFQUFFLE1BQU0sRUFBRSxLQUFLLEVBQUU7O0lBQzdELG1CQUFTOztlQUFVLE9BQU8sT0FBTyxlQUFNOzttQkFBTSxFQUFFLFNBQVEsV0FBWSxPQUFPLE9BQU8sS0FBSyxNQUFPLE9BQU8sRUFBRSxPQUFPOzs7SUFFN0c7SUFDQSxNQUFNLEtBQUssT0FBTyxjQUFLOzs7O3NCQUNhLEtBQUssc0NBQVcsNEJBQVUsa0NBQVE7O1lBQWxFLEtBQUssS0FBSyxLQUFLLFVBQVU7O1FBQ3pCLG1CQUFRLEtBQUssMkJBQVEsS0FBSyxnQ0FBbEIsS0FBSywyQkFBUSxLQUFLLFdBQVc7OEJBQ2pCLFVBQVIsUUFBYzs7O1lBQXRCO2tCQUM0QixJQUFJLGlCQUFKLElBQUksT0FBUTs7Z0JBQXhDLEtBQUssS0FBSyxJQUFJLE9BQU87Ozt3Q0FDZCxLQUFLLG1DQUFRLGlDQUFNLGlDQUFNLHdCQUFNOzs7WUFBdEM7bUNBQ1UsSUFBSSxpQkFBSixJQUFJLE9BQVE7OztnQkFBbEI7c0JBQzJCLEdBQUcsaUJBQUgsR0FBRyxPQUFROztvQkFBdEMsS0FBSyxLQUFLLEdBQUcsT0FBTzs7Ozs7SUFFaEM7d0JBQ1c7OztRQUFQO1FBQ0EsbUJBQVMsSUFBSSxpQ0FBTSx3QkFBTTthQUNULE1BQU0sU0FBUSxpQkFBQSxPQUFRLGlDQUFlLE9BQU8sVUFBUyxPQUFPOztZQUE1RTs7UUFDQSxNQUFNLE1BQU0sT0FBTyxLQUFLLE9BQU87O1dBQ25DOzs7QUFFSix5QkFBZSxNQUFLOzs7O09BRWYsR0FBRSxHQUFFLEtBQUs7SUFFVixNQUFNLGFBQWEsRUFBRTtXQUNyQixNQUFNLGVBQWUsRUFBRSxFQUFFLElBQUUsRUFBRTs7O0FBRWpDLHlCQUFlLFFBQU87Ozs7SUFFbEIsUUFBUSxPQUFPLEtBQUssTUFBTTtJQUMxQjtJQUVBLE1BQU0sS0FBSyxPQUFPLGNBQUs7Ozs7OEJBQ1QsS0FBSyxpQkFBTCxLQUFLLE9BQVE7OztZQUFuQjtZQUNBLE9BQU0sR0FBRyxpQkFBSCxHQUFHLE9BQVE7bUJBQ0QsY0FBQSxJQUFLOztnQkFBckI7O1lBQ0EsT0FBUSxNQUFNLFNBQVMsS0FBSyxlQUFNLEdBQUU7O3VCQUFNLEVBQUUsT0FBTyxFQUFFLFFBQVEsRUFBRSxNQUFNLEVBQUU7O1lBQ3ZFLEtBQVEsS0FBSztZQUNiLEtBQVE7Z0JBQ0ksR0FBRyxTQUFRLEdBQUc7O2dCQUExQjs7WUFDQSxNQUFPLEdBQUcsTUFBTSxHQUFHLEtBQUs7WUFDeEIsT0FBTyxNQUFNLEdBQUcsT0FBSyxHQUFHLE1BQU0sR0FBRyxJQUFJO1lBQ3JDLE1BQU0sTUFDRixRQUFTLEtBQUssR0FBRyxLQUFLLElBQUksR0FBRyxJQUFJLEtBQUssR0FBRyxPQUFPLE1BQU0sS0FBSyxHQUFHLEtBQUssSUFBSSxJQUFJLEtBQUssR0FBRyxPQUFPLE1BQzFGLFFBQVMsS0FBSyxHQUFHLEtBQUssSUFBSSxHQUFHLElBQUksS0FBSzs7O1dBQ2xEOzs7QUFFSix5QkFBZSxNQUFLOztJQUVoQixNQUFNLGFBQWEsS0FBSyxFQUFFLEtBQUs7V0FDL0IsTUFBTSxPQUFPLEtBQUs7O0FBRXRCLFNBRUksT0FDSSxPQUFRLEVBQ1IsSUFBUSxrQkFDUixNQUFTLFFBQ1QsTUFBUSxXQUNSLE1BQVEsWUFFWixTQUNJLE9BQVEsRUFDUixJQUFRLDZCQUNSLE1BQVEsYUFDUixNQUFRLGNBRVosU0FDSSxPQUFRLEVBQ1IsSUFBUSxpREFDUixNQUFRLGFBQ1IsTUFBUTs7QUFFZixTQUFEOzs7OztJQUVJLE9BQUMsb0JBQU8sTUFBSzs7OztRQUVULFdBQVUsTUFBTSxFQUFFOzs7WUFHZCxTQUFTLEtBQUMsTUFBTSxLQUFLLElBQUk7O2VBQ3ZCOztZQUNGLFFBQVEsUUFBUTttQkFDZDs7UUFFTixtQkFBUSxJQUFJLDRCQUFRLE9BQU8sS0FBSztRQUNoQyxRQUFRLEtBQUssTUFBTTtRQUNuQjtRQUVBLGlCQUFPOzs7O1lBQ0gsS0FBSSxFQUFFLEtBQUssTUFBTSxFQUFFLE9BQUssR0FBRyxNQUFNLEVBQUUsRUFBRSxNQUFNLE9BQU8sRUFBRSxFQUFFLE9BQUssRUFBRSxFQUFFLEtBQUssRUFBRSxNQUFNO2lCQUNyRCxFQUFFOztnQkFBekIsRUFBRSxTQUFTLEVBQUU7O21CQUNiOzs0QkFFUTs7O1lBQVI7WUFDQSxPQUFPLE1BQU07aUNBQ0EsS0FBSyxNQUFNLE9BQU87OztnQkFBM0I7c0JBQ3NDLE1BQU07O29CQUE1QyxTQUFRLFNBQVMsT0FBTzs7Z0JBQ3hCLFFBQVEsTUFBTSxNQUFNLElBQUk7Z0JBQ3hCLG9CQUFTLE1BQU0sNEJBQVEsTUFBTSxRQUFPLElBQUk7Z0JBQ3hDLFNBQVcsUUFBUSxNQUFNLEdBQUcsS0FBSyxNQUFNLEdBQUc7b0JBQzlCLEtBQUs7O29CQUFqQjs7Z0JBQ0EsS0FBSyxPQUFPO2dCQUNaLE9BQU0sS0FBSyxLQUFLLEVBQUUsTUFBTSxHQUFHLEVBQUUsRUFBRSxNQUFNLEdBQUcsRUFBRSxFQUFFLE1BQU0sR0FBRyxFQUFFLE1BQU0sTUFBTSxNQUFNLE1BQU0sSUFBSSxLQUFLLElBQUksT0FBTyxLQUFLO29CQUMvRSxLQUFDLFFBQVEsSUFBSSxJQUFJLFVBQVcsS0FBQyxLQUFLLElBQUksSUFBSTs7b0JBQW5FLFFBQVEsS0FBSyxLQUFLOzs7O1FBRTFCLFFBQVEsS0FBSyxlQUFNLEdBQUU7O21CQUFNLEVBQUUsSUFBSSxFQUFFLEtBQUssRUFBRSxJQUFJLEVBQUU7OzZCQUN2QyxRQUFROzs7WUFBYjtZQUFvQixRQUFRLFNBQVMsRUFBRTs7ZUFDM0M7OztJQUVKLE9BQUMsb0JBQU8sTUFBSzs7OztRQUVULFVBQVUsS0FBQyxNQUFNLEtBQUs7UUFDdEIsV0FBVSxLQUFLLElBQUksS0FBSyxLQUFLLEtBQUssUUFBUSxNQUFNLEtBQUssUUFBUSxLQUFLLFdBQVcsV0FBVzthQUN2RCxRQUFROztZQUF6QyxRQUFRLFFBQVEsUUFBUTs7c0JBQ0wsUUFBUTs7bUJBQXpCOztRQUVGLE9BQU8sS0FBQyxHQUFHLEtBQUssSUFBSTtjQUViOztZQUNILFFBQVEsVUFBVSxRQUFRO21CQUN4Qjs7UUFFTixRQUFVLEtBQUssTUFBTTtRQUNyQixjQUFjLE9BQU8sS0FBSyxHQUFHLEtBQUssSUFBSTtRQUV0QyxxQkFBVTs7WUFDTixRQUFRLFVBQVU7WUFDbEIsS0FBQyxNQUFNLEtBQUs7bUJBQ1osS0FBQyxHQUFHLFFBQVEsVUFBVSxJQUFJLFVBQVM7O1lBRXBDLFFBQVEsUUFBUTs7WUFDZixRQUFRLFVBQVUsUUFBUTs7OztnQ0FFZixRQUFROzs7Z0JBQWY7b0JBQ0csUUFBUSxRQUFRLFFBQVEsUUFBUTs7b0JBQy9CLFFBQVEsUUFBUSxLQUFLOzs7O29CQUVyQixRQUFRLFFBQVEsS0FBSzs7O1lBQzdCLFFBQVEsUUFBUTs7UUFFcEIsVUFBVSxRQUFRO1FBRWxCLFFBQVEsT0FBVTtRQUNsQixRQUFRLFVBQVUsWUFBVztRQUM3QixRQUFRLE9BQVUsS0FBQyxLQUFLLEtBQUs7ZUFDN0I7OztJQUVKLE9BQUMsOEJBQVcsTUFBSzs7OztRQUViLGFBQVEsSUFBSSxLQUFLO2VBQ2pCLEtBQUMsTUFBTSxLQUFLLE9BQU8sVUFBVSxLQUFJLEtBQUs7OztJQUUxQyxPQUFDLDhCQUFXLE1BQUs7Ozs7UUFFYixhQUFRLElBQUksS0FBSztRQUNqQixVQUFVLEtBQUMsTUFBTSxLQUFLLE9BQU8sVUFBVSxLQUFJLEtBQUs7WUFDZixRQUFRLFlBQWdCLElBQUk7O2tCQUEzRCxJQUFJLE1BQU0sS0FBSyxRQUFROztlQUN6Qjs7O0lBRUosT0FBQyxvQkFBTyxNQUFLOzs7O1FBRVQsUUFBUSxNQUFLLE9BQU87UUFDcEIsRUFBRSxPQUFPO1FBQ1QsRUFBRSxRQUFPLGVBQUEsT0FBTztnQkFDaEIsS0FBUSxLQUNSLE9BQVEsRUFBRSxNQUFNLFNBQVMsTUFDekIsSUFBUSxFQUFFLE9BQU8sTUFBTSxFQUFFLE1BQU0sU0FBUyxFQUFFLE1BQU0sU0FBUzs7O0lBRTdELE9BQUMsaUJBQUksTUFBSzs7Ozs7O1lBR0YsVUFBVSxNQUFLLE9BQU8sU0FBTyxRQUFRLEtBQUs7O2VBQ3hDOzttQkFDQTs7UUFFTixZQUFZO1FBQ1osS0FBSyxHQUFHLFFBQVEsMkJBQWtCOztpQkFDVyxNQUFNLElBQUk7O2dCQUFuRCxNQUFNLElBQUksVUFBVSxNQUFNOzttQkFDMUIsTUFBTSxJQUFJOztlQUNkLEtBQUMsU0FBUzs7O0lBRWQsT0FBQyx1QkFBVTs7OztRQUVQO1FBQ0E7UUFDQSxJQUFJO2VBQ0UsSUFBSSxHQUFHOztZQUNULElBQUksR0FBRzt1QkFDSixHQUFNLElBQUksSUFBSTs7Z0JBQ2IsS0FBSzt1QkFDQyxJQUFJLEdBQUcsVUFBVyxHQUFHLE9BQU07O3dCQUNuQixHQUFHLE9BQU07O3dCQUFuQixLQUFLOztvQkFDTCxLQUFLOzs7cUJBQ0wsTUFBSzs7Z0JBQ1QsTUFBTSxLQUFLOztxQkFDUCxNQUFLLE9BQVEsTUFBTTs7Z0JBQ3ZCLE1BQU0sTUFBTSxTQUFTOztZQUN6QixLQUFLOztRQUVULFdBQVc7YUFDUCxJQUFLLE9BQUksR0FBRzs7aUJBQ1QsTUFBTSxnQkFBUSxNQUFNLElBQUUsZUFBUSxNQUFNLElBQUUsT0FBTSxNQUFNLEtBQUc7O2dCQUNwRCxLQUFLLElBQUk7Z0JBQ1QsS0FBSyxJQUFJLE1BQU07OztlQUV2QixHQUFHLE1BQU0sSUFBSSxpQkFBUSxHQUFFOztvQkFBVSxLQUFLLElBQUk7V0FBRyxLQUFLOzs7SUFFdEQsT0FBQyxtQkFBTSxHQUFFOzs7O1FBRUwsS0FBSyxFQUFFLE1BQU07UUFDYixLQUFLLEVBQUUsTUFBTTtRQUNiO2FBQ0ksSUFBSyxlQUFRLEdBQUcsT0FBTyxHQUFHOztnQkFDb0IsR0FBRyxPQUFNLEdBQUc7O2dCQUExRCxJQUFJLE1BQUssS0FBSyxJQUFFLEVBQUUsT0FBTyxHQUFHLEdBQUcsTUFBTSxHQUFHOzs7ZUFDNUM7OztJQUVKLE9BQUMsbUJBQU0sTUFBSzs7OztZQUVHLFVBQVI7O2dDQUNVOzs7Z0JBQUw7Z0JBQVksS0FBQyxLQUFLLEVBQUU7Ozs7Y0FFbEIsUUFBaUIsVUFBUixVQUFnQixLQUFDLFFBQVE7Ozs7UUFDNUMsR0FBRzthQUNDLEtBQU87O1lBQUwsSUFBSztnQkFBcUIsTUFBSzs7Z0JBQW5CLEtBQUMsS0FBSyxFQUFFOzs7OztJQUU5QixPQUFDLG9CQUFPLE1BQUs7O2VBRVQsS0FBQyxLQUFLLGVBQU07Ozs7aUJBQ29DLEVBQUUsZUFBRixFQUFFLEtBQU07O2dCQUFwRCxNQUFNLE9BQVUsRUFBRSxLQUFLOzsyQkFDcUIsRUFBRSxtQ0FBTSxtQ0FBTSwyQkFBUTs7Z0JBQWxFLE1BQU0sU0FBVSxFQUFFLEtBQUssS0FBSyxPQUFPOztpQkFDUyxFQUFFLGdCQUFGLEVBQUUsTUFBTzs7Z0JBQXJELE1BQU0sUUFBVSxFQUFFLE1BQU07O2lCQUNvQixFQUFFLGlCQUFGLEVBQUUsT0FBUTs7Z0JBQXRELE1BQU0sVUFBVSxFQUFFLE9BQU87O2dCQUNrQyxXQUFmLEVBQUUsY0FBRixFQUFFLElBQUs7O3VCQUFuRCxNQUFNLE9BQVUsRUFBRSxJQUFJOzs7OztJQUU5QixPQUFDLHNCQUFTLEtBQUk7O2dCQUFhLFVBQVUsSUFBSSxLQUFLLE1BQU0sTUFBTyxJQUFJLEtBQUssTUFBTTs7O0lBQzFFLE9BQUMsbUJBQVMsS0FBSTs7Z0JBQWEsT0FBTyxJQUFJLE1BQU0sZUFBTTs7bUJBQU0sRUFBRSxNQUFLLElBQUksT0FBTyxFQUFFLEtBQUssSUFBSSxNQUFKLElBQUksTUFBTSxFQUFFLElBQUUsRUFBRTs7OztJQUNqRyxPQUFDLHNCQUFTOztnQkFBSyxjQUFZLFVBQUwsTUFBdUIsVUFBVixFQUFFLFNBQXlCLFVBQVQsRUFBRSxRQUF5QixVQUFWLEVBQUU7OztJQUV4RSxPQUFDLHVCQUFVLE1BQUs7Ozs7WUFFRCxVQUFSOztnQ0FDVTs7O2dCQUFMO2dCQUFZLEtBQUMsU0FBUyxFQUFFOzs7aUJBQ3hCLEtBQUMsUUFBUTs7WUFDYixJQUFJLEtBQUs7O2lCQUNMLFFBQWlCLFVBQVI7O2lCQUNULEtBQU87O2dCQUFMLElBQUs7b0JBQTBCLE1BQUs7O29CQUF4QixLQUFDLFNBQVMsRUFBRTs7OztlQUNsQzs7O0lBRUosT0FBQyxrQkFBSzs7OztRQUVGOzRCQUNTOzs7WUFBTDtpQ0FDUyxFQUFFOzs7Z0JBQVA7Z0JBQWUsTUFBTSxNQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLE9BQU8sSUFBSSxNQUFNLEVBQUUsRUFBRSxFQUFFLE1BQU0sTUFBTSxJQUFJOzs7ZUFDckY7OztJQUVKLE9BQUMsb0JBQU8sTUFBSzs7OztRQUVUOzRCQUNXOzs7WUFBUDtpQ0FDWSxJQUFJOzs7Z0JBQVo7Z0JBQW9CLE1BQU0sTUFBSyxNQUFNLE1BQU0sSUFBSSxNQUFNLE1BQU0sS0FBSzs7O1FBQ3hFLE1BQU0sZUFBTSxHQUFFOzttQkFBTSxFQUFFLEtBQUssSUFBSSxFQUFFLEtBQUssS0FBSyxFQUFFLEtBQUssSUFBSSxFQUFFLEtBQUs7O1FBRTdELE1BQU07NkJBQ0c7OztZQUFMO1lBQWEsRUFBRSxNQUFNLEVBQUUsS0FBSzs7ZUFDaEMsTUFBTTs7O0lBRVYsT0FBQyxzQkFBUzs7OztRQUVOLElBQUksSUFBSTtlQUNSLEtBQUssS0FBSyxZQUFZLEVBQUUsRUFBRSxFQUFFLElBQUUsRUFBRSxFQUFFOzs7SUFFdEMsT0FBQyxzQkFBUyxNQUFLOzs7OzRCQUVGOzs7WUFBTDtnQkFDTyxFQUFFLElBQUksSUFBSSxPQUFPLEVBQUUsTUFBSyxJQUFJLE1BQU8sRUFBRSxLQUFLLElBQUk7O3VCQUFuRDs7O2VBQ04sS0FBSzs7O0lBRVQsT0FBQyxzQkFBUyxPQUFNOzs7O1FBRVosT0FBVSxNQUFNO1FBQ2hCLFVBQVUsS0FBQyxNQUFNLE1BQUssR0FBRzt1QkFFaEIsUUFBUTs7WUFDYjtnQ0FDVyxRQUFROzs7Z0JBQWY7Z0JBQXlCLFFBQVEsTUFBTSxPQUFPLElBQUk7O1lBQ3RELE9BQU8sTUFBTSxFQUFFLElBQUksaUJBQVE7O3dCQUFVLE1BQU0sZUFBTTs7MkJBQU0sRUFBRSxNQUFLLEVBQUUsS0FBTSxFQUFFLE1BQUssRUFBRSxLQUFNLEVBQUUsTUFBTSxPQUFNLEVBQUU7OztZQUNyRyxNQUFNLE9BQU87WUFDYixLQUFDLE1BQU0sUUFBUSxRQUFROzs7ZUFHM0IsS0FBQyxRQUFRLEtBQUMsTUFBTSxNQUFNLEtBQUs7OztXQTFObEM7OztBQTRORCxLQUFLLEdBQUc7Ozs7SUFFSixRQUFRLElBQUksT0FBTztJQUNuQixRQUFRLE1BQU0sTUFBTSxNQUFNO1NBQ3JCLE1BQU07Ozs7SUFDWCxNQUFNLE9BQU8sTUFBTSxJQUFJLE1BQU07bUJBQ3VDLE1BQU07O1FBQTFFLE1BQU0sUUFBUSxNQUFNLFFBQVEsTUFBTSxLQUFLLE1BQU07O1dBQzdDLEtBQUssS0FBSzs7QUFFZCxLQUFLLEdBQUc7Ozs7SUFFSixRQUFRLElBQUksT0FBTztRQUNoQixPQUFPLE1BQU0sUUFBUSxNQUFNLE1BQU07O1FBQ2hDLE1BQU0sUUFBUTs7V0FDbEIsS0FBSyxLQUFLOztBQUVkLEtBQUssR0FBRzs7OztJQUVKLFFBQVEsTUFBTSxNQUFNLElBQUksT0FBTyxNQUFNO1NBQzVCLE1BQU07Ozs7SUFDZixPQUFRLE1BQU0sS0FBSyxjQUFLOztnQkFBTyxFQUFFLEVBQUUsRUFBRTs7SUFDckMsUUFBUSxLQUFLLHdCQUF3QjtJQUNyQyxzQkFBYyxNQUFNLGdCQUFnQixNQUFNLFVBQVUsTUFBTSxLQUFLLElBQUk7O2VBRWhFIn0=
