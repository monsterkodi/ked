var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isArr: function (o) {return Array.isArray(o)}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var commaFloss, commaSmell, fishy, rules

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
        var _27_26_

        if (fishy.isToken(item))
        {
            return item
        }
        return ((_27_26_=(item.array != null ? item.array[side] : undefined)) != null ? _27_26_ : (item.object != null ? item.object[side] : undefined))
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

commaFloss = function (hit, state)
{
    var x, y

    ;({x, y} = hit)
    state.setCursors([[x,y]])
    state.deleteRanges([[x,y,x + hit.w,y]])
    if (state.s.lines[y][x] !== ' ')
    {
        return state.insert(' ')
    }
}
rules = {comma:{weight:1,msg:'separator comma',keep:['vals'],smell:commaSmell,floss:commaFloss}}

fishy = (function ()
{
    function fishy ()
    {}

    fishy["smell"] = function (text, opt = {})
    {
        var h, hit, key, lines, name, names, parsed, rule, seen, smelled, t, x, y, _71_26_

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
        names = ((_71_26_=opt.rules) != null ? _71_26_ : Object.keys(rules))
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
                t = list1[_b_]
                key = `${name} ${t.line} ${t.col}`
                if (seen[key])
                {
                    continue
                }
                seen[key] = true
                y = t.line - 1
                x = kseg(lines[y].slice(0,t.col)).length
                hit = {rule:name,x:x,y:y,w:kseg(t.text).length,msg:rule.msg,weight:rule.weight}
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
        var attempt, cells, current, flossed, goal, hit, parsed, revert, scratch, smelled, upwards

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
        parsed = this.parse(text,opt.file)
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
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                hit = list[_a_]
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
        if (this.js(scratch.getText(),opt.file) === goal)
        {
            flossed.applied = smelled.hits
        }
        else
        {
            revert()
            var list = _k_.list(upwards)
            for (var _b_ = 0; _b_ < list.length; _b_++)
            {
                hit = list[_b_]
                revert = attempt([hit])
                if (this.js(scratch.getText(),opt.file) === goal)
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
        try
        {
            return (new kode({header:false})).compile(text,file)
        }
        catch (err)
        {
            return null
        }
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

    fishy["lists"] = function (node, visit)
    {
        var k, n, v, _182_64_, _182_70_, _182_78_

        if (_k_.isArr(node))
        {
            var list = _k_.list(node)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                n = list[_a_]
                this.lists(n,visit)
            }
            return
        }
        if (!(node && _k_.isObj(node)) || this.isToken(node))
        {
            return
        }
        if ((node.call != null ? node.call.args : undefined))
        {
            visit('args',node.call.args)
        }
        if (((_182_64_=node.func) != null ? (_182_70_=_182_64_.args) != null ? (_182_78_=_182_70_.parens) != null ? _182_78_.exps : undefined : undefined : undefined))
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
        if (_k_.isArr((node.for != null ? node.for.vals : undefined)))
        {
            visit('vals',node.for.vals)
        }
        for (k in node)
        {
            v = node[k]
            if (k !== 'parent')
            {
                this.lists(v,visit)
            }
        }
    }

    fishy["inRange"] = function (hit, range)
    {
        return !range || (hit.y >= range[0] && hit.y <= range[1])
    }

    fishy["isAt"] = function (hit, pos)
    {
        return !pos || (hit.y === pos[1] && (hit.x <= pos[0] && pos[0] <= hit.x + hit.w))
    }

    fishy["isToken"] = function (n)
    {
        return (n != null) && _k_.isObj(n) && _k_.isNum(n.line) && _k_.isNum(n.col) && _k_.isStr(n.text)
    }

    fishy["sul"] = function (hits)
    {
        return hits.map(function (h)
        {
            return {x:h.x,y:h.y,value:[sue.STYLE,h.w,1,theme.fishy.sul,'~']}
        })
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
        var flossed, hit, text

        text = state.getText()
        flossed = this.floss(text,{at:pos})
        if (!_k_.empty(flossed.applied))
        {
            state.begin()
            var list = _k_.list(flossed.applied.slice().reverse())
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                hit = list[_a_]
                rules[hit.rule].floss(hit,state)
            }
            state.end()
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlzaHkuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3V0aWwvZmlzaHkua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFtQixXQUFUOztPQUNTLFVBQVQ7T0FBYSxXQUFiO09BQWtCLFlBQWxCO09BQXdCLFdBQXhCOztPQUNTLFlBQVo7O09BQ1ksV0FBUDtPQUFZLFVBQVo7O09BQ08sWUFBWjs7O0FBa0JQLHVCQUFhLFFBQU87Ozs7SUFFaEIsaUJBQU8sTUFBSzs7OztZQUNFLE1BQU0sUUFBUTs7bUJBQXRCOzswQkFDRixLQUFLLGdCQUFMLEtBQUssTUFBTyx5Q0FBUSxLQUFLLGlCQUFMLEtBQUssT0FBUTs7SUFFckM7SUFDQSxNQUFNLE1BQU0sT0FBTyxjQUFLLE1BQUs7Ozs7cUJBQ3BCLEtBQVksS0FBSzs7OzthQUNsQixJQUFLLE9BQUksTUFBTTs7WUFDZixLQUFLLEtBQUssTUFBTSxJQUFFLEdBQUc7WUFDckIsS0FBSyxLQUFLLE1BQU0sR0FBRztnQkFDRSxNQUFPOztnQkFBNUIsS0FBSyxNQUFNLEdBQUc7Ozs7SUFFdEIsbUJBQVUsS0FBSTs7ZUFBTyxLQUFLLGVBQWUsS0FBSyxJQUFJLEtBQUssSUFBSTs7SUFDM0Qsb0JBQVU7O2VBQU8sS0FBSyxnQkFBTzs7bUJBQU0sT0FBTyxJQUFJLEVBQUUsUUFBVyxPQUFPLElBQUksRUFBRTs7O1dBRXhFLE9BQU8sT0FBTyxpQkFBUTs7ZUFBTSxFQUFFLFNBQVEsV0FBWSxFQUFFLFNBQVEsT0FBUSxTQUFTLEVBQUUsS0FBSyxFQUFFOzs7O0FBRTFGLHVCQUFhLEtBQUk7Ozs7T0FFWixHQUFFLEtBQUs7SUFFUixNQUFNLGFBQWEsRUFBRTtJQUNyQixNQUFNLGVBQWUsRUFBRSxFQUFFLElBQUUsSUFBSSxFQUFFO1FBQ2IsTUFBTSxFQUFFLE1BQU0sR0FBRyxPQUFNOztlQUEzQyxNQUFNLE9BQU87OztBQUVqQixTQUVJLE9BQ0ksT0FBUSxFQUNSLElBQVEsa0JBQ1IsTUFBUyxRQUNULE1BQVEsV0FDUixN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
