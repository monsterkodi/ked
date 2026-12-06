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
                if (this.inRange(hit,opt.lines))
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
        post.emit('goto.line',smell.hits[0].y,'eol','force')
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
