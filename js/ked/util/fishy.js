var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isArr: function (o) {return Array.isArray(o)}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var commaFloss, commaSmell, fishy, rules

import kode from "../../kode/kode.js"

import nfs from "../../kxk/nfs.js"
import kseg from "../../kxk/kseg.js"

import state from "../edit/state.js"

import belt from "../edit/tool/belt.js"


commaSmell = function (parsed, rule)
{
    var edge, inside, kept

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
    fishy.lists(parsed.ast,function (kind, items)
    {
        var from, i, till

        if (!(_k_.in(kind,rule.keep)))
        {
            return
        }
        for (i = 1; i < items.length; i++)
        {
            from = edge(items[i - 1],'close')
            till = edge(items[i],'open')
            if (from && till)
            {
                kept.push([[from.line,from.col],[till.line,till.col]])
            }
        }
    })
    inside = function (pos)
    {
        return kept.some(function (k)
        {
            return !belt.isPosBeforePos(pos,k[0]) && belt.isPosBeforePos(pos,k[1])
        })
    }
    return parsed.tokens.filter(function (t)
    {
        return t.type === 'punct' && t.text === ',' && !inside([t.line,t.col])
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
        var h, hit, key, name, names, parsed, rule, seen, smelled, t, _70_26_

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
        names = ((_70_26_=opt.rules) != null ? _70_26_ : Object.keys(rules))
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
            var _133_64_

            return `${((_133_64_=smelled.file) != null ? _133_64_ : '')}:${h.line}:${h.col + 1} ${h.rule} ${h.msg}`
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
        var k, n, v, _180_64_, _180_70_, _180_78_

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
        if (((_180_64_=node.func) != null ? (_180_70_=_180_64_.args) != null ? (_180_78_=_180_70_.parens) != null ? _180_78_.exps : undefined : undefined : undefined))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlzaHkuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3V0aWwvZmlzaHkua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFtQixXQUFUOztPQUNTLFVBQVQ7T0FBYSxXQUFiOztPQUNTLFlBQVo7O09BQ1ksV0FBUDs7O0FBa0JaLHVCQUFhLFFBQU87Ozs7SUFFaEIsaUJBQU8sTUFBSzs7OztZQUNFLE1BQU0sUUFBUTs7bUJBQXRCOzswQkFDRixLQUFLLGdCQUFMLEtBQUssTUFBTyx5Q0FBUSxLQUFLLGlCQUFMLEtBQUssT0FBUTs7SUFFckM7SUFDQSxNQUFNLE1BQU0sT0FBTyxjQUFLLE1BQUs7Ozs7cUJBQ3BCLEtBQVksS0FBSzs7OzthQUNsQixJQUFLLE9BQUksTUFBTTs7WUFDZixPQUFPLEtBQUssTUFBTSxJQUFFLEdBQUc7WUFDdkIsT0FBTyxLQUFLLE1BQU0sR0FBRztnQkFDb0MsUUFBUzs7Z0JBQWxFLEtBQUssT0FBTyxLQUFLLEtBQUssS0FBSyxNQUFNLEtBQUssS0FBSyxLQUFLOzs7O0lBRXhELG1CQUFTOztlQUFPLEtBQUssZUFBTTs7b0JBQVUsS0FBSyxlQUFlLElBQUksRUFBRSxPQUFRLEtBQUssZUFBZSxJQUFJLEVBQUU7OztXQUVqRyxPQUFPLE9BQU8saUJBQVE7O2VBQU0sRUFBRSxTQUFRLFdBQVksRUFBRSxTQUFRLFFBQVksUUFBUSxFQUFFLEtBQUssRUFBRTs7OztBQUU3Rix1QkFBYSxLQUFJOzs7O0lBRWIsSUFBSSxJQUFJLE9BQUs7SUFDYixJQUFJLEtBQUssS0FBSyxJQUFJLE1BQU0sRUFBRSxNQUFNLElBQUksTUFBTSxFQUFFLElBQUksTUFBTTtJQUV0RCxNQUFNLGFBQWEsRUFBRTtJQUNyQixNQUFNLGVBQWUsRUFBRSxFQUFFLElBQUUsRUFBRTtRQUNULEtBQUssSUFBSSxNQUFNLEVBQUUsTUFBTSxJQUFJLElBQUksU0FBUTs7ZUFBM0QsTUFBTSxPQUFPOzs7QUFFakIsU0FFSSxPQUNJLE9BQVEsRUFDUixJQUFRLGtCQUNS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
