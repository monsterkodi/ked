var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isArr: function (o) {return Array.isArray(o)}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var commaFloss, commaSmell, fishy, rules

import kode from "../../kode/kode.js"

import nfs from "../../kxk/nfs.js"
import kseg from "../../kxk/kseg.js"

import state from "../edit/state.js"

import belt from "../edit/tool/belt.js"


commaSmell = function (parsed, rule)
{
    var before, edge, kept, outside

    edge = function (item, side)
    {
        var _26_26_

        if (fishy.isToken(item))
        {
            return item
        }
        return ((_26_26_=(item.array != null ? item.array[side] : undefined)) != null ? _26_26_ : (item.object != null ? item.object[side] : undefined))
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

    y = hit.line - 1
    x = kseg(kseg.str(state.s.lines[y]).slice(0,hit.col)).length
    state.setCursors([[x,y]])
    state.deleteRanges([[x,y,x + 1,y]])
    if (kseg.str(state.s.lines[y])[hit.col] !== ' ')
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
        var h, hit, key, name, names, parsed, rule, seen, smelled, t, _71_26_

        smelled = {file:opt.file,score:0,hits:[]}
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
                hit = {rule:name,line:t.line,col:t.col,len:t.text.length,msg:rule.msg,weight:rule.weight}
                if (this.inRange(hit,opt.lines))
                {
                    smelled.hits.push(hit)
                }
            }
        }
        smelled.hits.sort(function (a, b)
        {
            return a.line - b.line || a.col - b.col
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

    fishy["report"] = function (smelled)
    {
        return smelled.hits.map(function (h)
        {
            var _134_64_

            return `${((_134_64_=smelled.file) != null ? _134_64_ : '')}:${h.line}:${h.col + 1} ${h.rule} ${h.msg}`
        }).join('\n')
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
        var k, n, v, _181_64_, _181_70_, _181_78_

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
        if (((_181_64_=node.func) != null ? (_181_70_=_181_64_.args) != null ? (_181_78_=_181_70_.parens) != null ? _181_78_.exps : undefined : undefined : undefined))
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
        return !range || (hit.line >= range[0] && hit.line <= range[1])
    }

    fishy["isToken"] = function (n)
    {
        return (n != null) && _k_.isObj(n) && _k_.isNum(n.line) && _k_.isNum(n.col) && _k_.isStr(n.text)
    }

    return fishy
})()

export default fishy;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlzaHkuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3V0aWwvZmlzaHkua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFtQixXQUFUOztPQUNTLFVBQVQ7T0FBYSxXQUFiOztPQUNTLFlBQVo7O09BQ1ksV0FBUDs7O0FBa0JaLHVCQUFhLFFBQU87Ozs7SUFFaEIsaUJBQU8sTUFBSzs7OztZQUNFLE1BQU0sUUFBUTs7bUJBQXRCOzswQkFDRixLQUFLLGdCQUFMLEtBQUssTUFBTyx5Q0FBUSxLQUFLLGlCQUFMLEtBQUssT0FBUTs7SUFFckM7SUFDQSxNQUFNLE1BQU0sT0FBTyxjQUFLLE1BQUs7Ozs7cUJBQ3BCLEtBQVksS0FBSzs7OzthQUNsQixJQUFLLE9BQUksTUFBTTs7WUFDZixLQUFLLEtBQUssTUFBTSxJQUFFLEdBQUc7WUFDckIsS0FBSyxLQUFLLE1BQU0sR0FBRztnQkFDRSxNQUFPOztnQkFBNUIsS0FBSyxNQUFNLEdBQUc7Ozs7SUFFdEIsbUJBQVUsS0FBSTs7ZUFBTyxLQUFLLGVBQWUsS0FBSyxJQUFJLEtBQUssSUFBSTs7SUFDM0Qsb0JBQVU7O2VBQU8sS0FBSyxnQkFBTzs7bUJBQU0sT0FBTyxJQUFJLEVBQUUsUUFBVyxPQUFPLElBQUksRUFBRTs7O1dBRXhFLE9BQU8sT0FBTyxpQkFBUTs7ZUFBTSxFQUFFLFNBQVEsV0FBWSxFQUFFLFNBQVEsT0FBUSxTQUFTLEVBQUUsS0FBSyxFQUFFOzs7O0FBRTFGLHVCQUFhLEtBQUk7Ozs7SUFFYixJQUFJLElBQUksT0FBSztJQUNiLElBQUksS0FBSyxLQUFLLElBQUksTUFBTSxFQUFFLE1BQU0sSUFBSSxNQUFNLEVBQUUsSUFBSSxNQUFNO0lBRXRELE1BQU0sYUFBYSxFQUFFO0lBQ3JCLE1BQU0sZUFBZSxFQUFFLEVBQUUsSUFBRSxFQUFFO1FBQ1QsS0FBSyxJQUFJLE1BQU0sRUFBRSxNQUFNLElBQUksSUFBSSxTQUFROztlQUEzRCxNQUFNLE9BQU87OztBQUVqQixTQUVJLE9BQ0ksT0FBUSxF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
