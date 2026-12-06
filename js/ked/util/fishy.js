var _k_ = {isArr: function (o) {return Array.isArray(o)}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var commaFloss, commaSmell, fishy, rules

import kode from "../../kode/kode.js"

import nfs from "../../kxk/nfs.js"
import kseg from "../../kxk/kseg.js"

import state from "../edit/state.js"

import belt from "../edit/tool/belt.js"


commaSmell = function (items, parsed)
{
    var c, commas, endOf, hi, hits, i, leaves, lo, p, span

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
            if (fishy.isToken(node))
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
        var rl, rows

        rows = t.text.split('\n')
        rl = rows.length
        if (rl > 1)
        {
            return [t.line + rl - 1,rows.slice(-1)[0].length]
        }
        else
        {
            return [t.line,t.col + t.text.length]
        }
    }
    span = function (node)
    {
        var e, end, p, start, t

        var list = _k_.list(leaves(node))
        for (var _b_ = 0; _b_ < list.length; _b_++)
        {
            t = list[_b_]
            p = [t.line,t.col]
            e = endOf(t)
            if (!start || belt.isPosBeforePos(p,start))
            {
                start = p
            }
            if (!end || belt.isPosBeforePos(end,e))
            {
                end = e
            }
        }
        return {start:start,end:end}
    }
    commas = parsed.tokens.filter(function (t)
    {
        return t.type === 'punct' && t.text === ','
    })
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
            if (!belt.isPosBeforePos(p,lo) && belt.isPosBeforePos(p,hi))
            {
                hits.push(c)
            }
        }
    }
    return hits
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
rules = {comma:{weight:1,msg:'separator comma',lists:['args','params','items','keyvals'],smell:commaSmell,floss:commaFloss}}

fishy = (function ()
{
    function fishy ()
    {}

    fishy["smell"] = function (text, opt = {})
    {
        var h, names, parsed, seen, smelled, _93_26_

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
        names = ((_93_26_=opt.rules) != null ? _93_26_ : Object.keys(rules))
        seen = {}
        this.lists(parsed.ast,(function (kind, items)
        {
            var hit, key, name, rule, t

            var list = _k_.list(names)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                name = list[_a_]
                rule = rules[name]
                if (!(_k_.in(kind,rule.lists)))
                {
                    continue
                }
                var list1 = _k_.list(rule.smell(items,parsed))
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
        }).bind(this))
        smelled.hits.sort(function (a, b)
        {
            return a.line - b.line || a.col - b.col
        })
        var list = _k_.list(smelled.hits)
        for (var _c_ = 0; _c_ < list.length; _c_++)
        {
            h = list[_c_]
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
            var _158_64_

            return `${((_158_64_=smelled.file) != null ? _158_64_ : '')}:${h.line}:${h.col + 1} ${h.rule} ${h.msg}`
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
        var k, n, v, _205_64_, _205_70_, _205_78_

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
        if (((_205_64_=node.func) != null ? (_205_70_=_205_64_.args) != null ? (_205_78_=_205_70_.parens) != null ? _205_78_.exps : undefined : undefined : undefined))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlzaHkuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3V0aWwvZmlzaHkua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFtQixXQUFUOztPQUNTLFVBQVQ7T0FBYSxXQUFiOztPQUNTLFlBQVo7O09BQ1ksV0FBUDs7O0FBa0JaLHVCQUFhLE9BQU07Ozs7SUFFZixtQkFBUyxNQUFLOzs7O1lBRUMsVUFBUjs7Z0NBQ1U7OztnQkFBTDtnQkFBWSxPQUFPLEVBQUU7OztpQkFDckIsUUFBaUIsVUFBUjs7Z0JBQ1YsTUFBTSxRQUFROztnQkFDYixJQUFJLEtBQUs7Ozs7cUJBRUwsS0FBTzs7b0JBQUwsSUFBSzt3QkFBdUIsTUFBSzs7d0JBQXJCLE9BQU8sRUFBRTs7Ozs7ZUFDbkM7O0lBRUosa0JBQVE7Ozs7UUFFSixPQUFPLEVBQUUsS0FBSyxNQUFNO1FBQ3BCLEtBQUssS0FBSztZQUNQLEtBQUs7O29CQUFNLEVBQUUsT0FBSyxLQUFHLEVBQUUsa0JBQVM7Ozs7b0JBQ3JCLEVBQUUsS0FBSyxFQUFFLE1BQUksRUFBRSxLQUFLOzs7SUFFdEMsaUJBQU87Ozs7NEJBRU0sT0FBTzs7O1lBQVo7WUFDQSxLQUFLLEVBQUUsS0FBSyxFQUFFO1lBQ2QsSUFBSSxNQUFNO2lCQUNPLFNBQVMsS0FBSyxlQUFlLEVBQUU7O2dCQUFoRCxRQUFROztpQkFDUyxPQUFPLEtBQUssZUFBZSxJQUFJOztnQkFBaEQsTUFBUTs7O2dCQUNaLE1BQU0sTUFBTSxJQUFJOztJQUVwQixTQUFTLE9BQU8sT0FBTyxpQkFBUTs7ZUFBTSxFQUFFLFNBQVEsV0FBWSxFQUFFLFNBQVE7O0lBRXJFO1NBQ0ksSUFBSyxPQUFJLE1BQU07O1FBQ2YsS0FBSyxLQUFLLE1BQU0sSUFBRSxJQUFJO1FBQ3RCLEtBQUssS0FBSyxNQUFNLElBQUk7Y0FDSCxNQUFPOztZQUF4Qjs7NEJBQ1M7OztZQUFMO1lBQ0EsS0FBSyxFQUFFLEtBQUssRUFBRTtpQkFDSyxLQUFLLGVBQWUsRUFBRSxPQUFRLEtBQUssZUFBZSxFQUFFOztnQkFBdkUsS0FBSyxLQUFLOzs7O1dBQ2xCOzs7QUFFSix1QkFBYSxLQUFJOzs7O0lBRWIsSUFBSSxJQUFJLE9BQUs7SUFDYixJQUFJLEtBQUssS0FBSyxJQUFJLE1BQU0sRUFBRSxNQUFNLElBQUksTUFBTSxFQUFFLElBQUksTUFBTTtJQUV0RCxNQUFNLGFBQWEsRUFBRTtJQUNyQixNQUFNLGVBQWUsRUFBRSxFQUFFLElBQUUsRUFBRTtRQUNULEtBQUssSUFBSSxNQUFNLEVBQUUsTUFBTSxJQUFJLElBQUksU0FBUTs7ZUFBM0QsTUFBTSxPQUFPOzs7QUFFakIsU0FFSSxPQUNJLE9BQVEsRUFDUixJQUFRLGtCQUNSLE9BQVMsT0FBTyxTQUFTLFFBQVEsV0FDakMsTUFBUSxXQUNSLE1BQVE7O0FBRWYsU0FBRDs7Ozs7SUFFSSxPQUFDLG9CQUFPLE1BQUs7Ozs7UUFFVCxXQUFVLEtBQUssSUFBSSxLQUFLLE1BQU0sRUFBRTs7O1lBRzVCLFNBQVMsS0FBQyxNQUFNLEtBQUssSUFBSTs7ZUFDdkI7O1lBQ0YsUUFBUSxRQUFRO21CQUNkOztRQUVOLGtCQUFRLElBQUksMkJBQVEsT0FBTyxLQUFLO1FBQ2hDO1FBRUEsS0FBQyxNQUFNLE9BQU8sZUFBSyxNQUFLOzs7O2dDQUNSOzs7Z0JBQVI7Z0JBQ0EsT0FBTyxNQUFNOzZCQUNELEtBQVksS0FBSzs7b0JBQTdCOztxQ0FDUyxLQUFLLE1BQU0sTUFBTTs7O29CQUF0QjtvQkFDQSxTQUFTLFFBQVEsRUFBRSxRQUFRLEVBQUU7d0JBQ2pCLEtBQUs7O3dCQUFqQjs7b0JBQ0EsS0FBSyxPQUFPO29CQUNaLE9BQU0sS0FBSyxLQUFLLEtBQUssRUFBRSxLQUFLLElBQUksRUFBRSxJQUFJLElBQUksRUFBRSxLQUFLLE9BQU8sSUFBSSxLQUFLLElBQUksT0FBTyxLQUFLO3dCQUN4RCxLQUFDLFFBQVEsSUFBSSxJQUFJOzt3QkFBMUMsUUFBUSxLQUFLLEtBQUs7Ozs7O1FBRTlCLFFBQVEsS0FBSyxlQUFNLEdBQUU7O21CQUFNLEVBQUUsT0FBTyxFQUFFLFFBQVEsRUFBRSxNQUFNLEVBQUU7OzRCQUMvQyxRQUFROzs7WUFBYjtZQUFvQixRQUFRLFNBQVMsRUFBRTs7ZUFDM0M7OztJQUVKLE9BQUMsb0JBQU8sTUFBSzs7OztRQUVULFVBQVUsS0FBQyxNQUFNLEtBQUs7UUFDdEIsV0FBVSxLQUFLLElBQUksS0FBSyxLQUFLLEtBQUssUUFBUSxNQUFNLEtBQUssUUFBUSxLQUFLLFdBQVcsV0FBVzthQUN2RCxRQUFROztZQUF6QyxRQUFRLFFBQVEsUUFBUTs7c0JBQ0wsUUFBUTs7bUJBQXpCOztRQUVGLE9BQU8sS0FBQyxHQUFHLEtBQUssSUFBSTtjQUViOztZQUNILFFBQVEsVUFBVSxRQUFRO21CQUN4Qjs7UUFFTixTQUFVLEtBQUMsTUFBTSxLQUFLLElBQUk7UUFDMUIsVUFBVSxRQUFRLEtBQUssUUFBUTtRQUMvQixTQUFVLEtBQUssR0FBRyxLQUFLO1FBQ3ZCLGNBQWMsTUFBTSxNQUFNO1FBQzFCLFFBQVEsVUFBVSxLQUFLLE1BQU07UUFFN0Isb0JBQVU7Ozs7WUFDTixRQUFRLFFBQVEsRUFBRTtZQUNsQixRQUFRO2dDQUNHOzs7Z0JBQVA7Z0JBQWMsTUFBTSxJQUFJLE1BQU0sTUFBTSxJQUFJLFFBQVE7O1lBQ3BELFFBQVE7OztvQkFDYSxRQUFRLEVBQUUsU0FBUzs7MkJBQXJDLFFBQVE7Ozs7UUFFZixTQUFTLFFBQVE7WUFFZCxLQUFDLEdBQUcsUUFBUSxVQUFVLElBQUksVUFBUzs7WUFDbEMsUUFBUSxVQUFVLFFBQVE7Ozs7WUFFMUI7Z0NBQ1c7OztnQkFBUDtnQkFDQSxTQUFTLFNBQVM7b0JBQ2YsS0FBQyxHQUFHLFFBQVEsVUFBVSxJQUFJLFVBQVM7O29CQUNsQyxRQUFRLFFBQVEsUUFBUTs7OztvQkFFeEI7b0JBQ0EsUUFBUSxRQUFRLFFBQVE7Ozs7UUFFcEMsVUFBVSxRQUFRO1FBRWxCLFFBQVEsT0FBVTtRQUNsQixRQUFRLFVBQVUsWUFBVztRQUM3QixRQUFRLE9BQVUsS0FBQyxLQUFLLEtBQUs7ZUFDN0I7OztJQUVKLE9BQUMscUJBQVE7O2VBQVcsUUFBUSxLQUFLLGNBQUs7Ozs7aUNBQVMsUUFBUSwyQkFBTyxPQUFNLEVBQUUsUUFBUSxFQUFFLE1BQUksS0FBSyxFQUFFLFFBQVEsRUFBRTtXQUFPLEtBQUs7OztJQUVqSCxPQUFDLDhCQUFXLE1BQUs7Ozs7UUFFYixhQUFRLElBQUksS0FBSztlQUNqQixLQUFDLE1BQU0sS0FBSyxPQUFPLFVBQVUsS0FBSSxLQUFLOzs7SUFFMUMsT0FBQyw4QkFBVyxNQUFLOzs7O1FBRWIsYUFBUSxJQUFJLEtBQUs7UUFDakIsVUFBVSxLQUFDLE1BQU0sS0FBSyxPQUFPLFVBQVUsS0FBSSxLQUFLO1lBQ2YsUUFBUSxZQUFnQixJQUFJOztrQkFBM0QsSUFBSSxNQUFNLEtBQUssUUFBUTs7ZUFDekI7OztJQUVKLE9BQUMsb0JBQU8sTUFBSzs7OztRQUVULFFBQVEsTUFBSyxPQUFPO1FBQ3BCLEVBQUUsT0FBTztRQUNULEVBQUUsUUFBTyxlQUFBLE9BQU87Z0JBQ2hCLEtBQVEsS0FDUixPQUFRLEVBQUUsTUFBTSxTQUFTLE1BQ3pCLElBQVEsRUFBRSxPQUFPLE1BQU0sRUFBRSxNQUFNLFNBQVMsRUFBRSxNQUFNLFNBQVM7OztJQUU3RCxPQUFDLGlCQUFJLE1BQUs7Ozs7d0JBR0csTUFBSyxPQUFPLFNBQU8sUUFBUSxLQUFLOztlQUNuQzs7bUJBQ0Y7Ozs7SUFFUixPQUFDLG1CQUFNLEdBQUU7Ozs7UUFFTCxLQUFLLEVBQUUsTUFBTTtRQUNiLEtBQUssRUFBRSxNQUFNO1FBQ2I7YUFDSSxJQUFLLGVBQVEsR0FBRyxPQUFPLEdBQUc7O2dCQUNvQixHQUFHLE9BQU0sR0FBRzs7Z0JBQTFELElBQUksTUFBSyxLQUFLLElBQUUsRUFBRSxPQUFPLEdBQUcsR0FBRyxNQUFNLEdBQUc7OztlQUM1Qzs7O0lBRUosT0FBQyxvQkFBTyxNQUFLOzs7O1lBRUUsVUFBUjs7Z0NBQ1U7OztnQkFBTDtnQkFBWSxLQUFDLE1BQU0sRUFBRTs7OztjQUVuQixRQUFpQixVQUFSLFVBQWdCLEtBQUMsUUFBUTs7OzthQUVHLEtBQUssZUFBTCxLQUFLLEtBQU07O1lBQTFELE1BQU0sT0FBVSxLQUFLLEtBQUs7O3VCQUNxQixLQUFLLG1DQUFNLG1DQUFNLDJCQUFROztZQUF4RSxNQUFNLFNBQVUsS0FBSyxLQUFLLEtBQUssT0FBTzs7YUFDUyxLQUFLLGdCQUFMLEtBQUssTUFBTzs7WUFBM0QsTUFBTSxRQUFVLEtBQUssTUFBTTs7YUFDb0IsS0FBSyxpQkFBTCxLQUFLLE9BQVE7O1lBQTVELE1BQU0sVUFBVSxLQUFLLE9BQU87O2FBQ21CLEtBQUssY0FBTCxLQUFLLElBQUs7O1lBQXpELE1BQU0sT0FBVSxLQUFLLElBQUk7O2FBRXJCLEtBQU87O1lBQUwsSUFBSztnQkFBeUIsTUFBSzs7Z0JBQXZCLEtBQUMsTUFBTSxFQUFFOzs7OztJQUUvQixPQUFDLHNCQUFTLEtBQUk7O2dCQUFhLFVBQVUsSUFBSSxRQUFRLE1BQU0sTUFBTyxJQUFJLFFBQVEsTUFBTTs7O0lBQ2hGLE9BQUMsc0JBQVM7O2dCQUFLLGNBQVksVUFBTCxNQUF1QixVQUFWLEVBQUUsU0FBeUIsVUFBVCxFQUFFLFFBQXlCLFVBQVYsRUFBRTs7O1dBcEkzRTs7O2VBc0lNIn0=
