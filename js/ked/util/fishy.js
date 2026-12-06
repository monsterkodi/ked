var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, max: function (x,y) { if (arguments.length === 2 && typeof x === 'number' && typeof y === 'number' && x === x && y === y) {return (y > x ? y : x) + 0}; var m = -Infinity; for (var a of arguments) { if (Array.isArray(a)) {m = _k_.max.apply(_k_.max,[m].concat(a))} else {var n = parseFloat(a); if(!isNaN(n)){m = n > m ? n : m}}}; return m }, isArr: function (o) {return Array.isArray(o)}, isObj: function (o) {return !(o == null || typeof o != 'object' || o.constructor.name !== 'Object')}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, isStr: function (o) {return typeof o === 'string' || o instanceof String}}

var commaFloss, commaSmell, fishy, rules

import kode from "../../kode/kode.js"

import nfs from "../../kxk/nfs.js"
import kseg from "../../kxk/kseg.js"

import state from "../edit/state.js"

import belt from "../edit/tool/belt.js"


commaSmell = function (parsed, rule)
{
    var edge, kept, outside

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
    outside = function (pos)
    {
        return kept.every(function (k)
        {
            return belt.isPosBeforePos(pos,k[0]) || !belt.isPosBeforePos(pos,k[1])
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZmlzaHkuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva2VkL3V0aWwvZmlzaHkua29kZSJdLCJtYXBwaW5ncyI6Ijs7OztPQUFtQixXQUFUOztPQUNTLFVBQVQ7T0FBYSxXQUFiOztPQUNTLFlBQVo7O09BQ1ksV0FBUDs7O0FBa0JaLHVCQUFhLFFBQU87Ozs7SUFFaEIsaUJBQU8sTUFBSzs7OztZQUNFLE1BQU0sUUFBUTs7bUJBQXRCOzswQkFDRixLQUFLLGdCQUFMLEtBQUssTUFBTyx5Q0FBUSxLQUFLLGlCQUFMLEtBQUssT0FBUTs7SUFFckM7SUFDQSxNQUFNLE1BQU0sT0FBTyxjQUFLLE1BQUs7Ozs7cUJBQ3BCLEtBQVksS0FBSzs7OzthQUNsQixJQUFLLE9BQUksTUFBTTs7WUFDZixPQUFPLEtBQUssTUFBTSxJQUFFLEdBQUc7WUFDdkIsT0FBTyxLQUFLLE1BQU0sR0FBRztnQkFDb0MsUUFBUzs7Z0JBQWxFLEtBQUssT0FBTyxLQUFLLEtBQUssS0FBSyxNQUFNLEtBQUssS0FBSyxLQUFLOzs7O0lBRXhELG9CQUFVOztlQUFPLEtBQUssZ0JBQU87O21CQUFNLEtBQUssZUFBZSxJQUFJLEVBQUUsUUFBVyxLQUFLLGVBQWUsSUFBSSxFQUFFOzs7V0FFbEcsT0FBTyxPQUFPLGlCQUFROztlQUFNLEVBQUUsU0FBUSxXQUFZLEVBQUUsU0FBUSxPQUFRLFNBQVMsRUFBRSxLQUFLLEVBQUU7Ozs7QUFFMUYsdUJBQWEsS0FBSTs7OztJQUViLElBQUksSUFBSSxPQUFLO0lBQ2IsSUFBSSxLQUFLLEtBQUssSUFBSSxNQUFNLEVBQUUsTUFBTSxJQUFJLE1BQU0sRUFBRSxJQUFJLE1BQU07SUFFdEQsTUFBTSxhQUFhLEVBQUU7SUFDckIsTUFBTSxlQUFlLEVBQUUsRUFBRSxJQUFFLEVBQUU7UUFDVCxLQUFLLElBQUksTUFBTSxFQUFFLE1BQU0sSUFBSSxJQUFJLFNBQVE7O2VBQTNELE1BQU0sT0FBTzs7O0FBRWpCLFNBRUksT0FDSSxPQUFRLEVBQ1IsSUFBUSxrQkFDUixNQUFTLFFBQ1QsTUFBUSxXQUNSLE1BQVE7O0FBRWYsU0FBRDs7Ozs7SUFFSSxPQUFDLG9CQUFPLE1BQUs7Ozs7UUFFVCxXQUFVLEtBQUssSUFBSSxLQUFLLE1BQU0sRUFBRTs7O1lBRzVCLFNBQVMsS0FBQyxNQUFNLEtBQUssSUFBSTs7ZUFDdkI7O1lBQ0YsUUFBUSxRQUFRO21CQUNkOztRQUVOLGtCQUFRLElBQUksMkJBQVEsT0FBTyxLQUFLO1FBQ2hDOzRCQUVZOzs7WUFBUjtZQUNBLE9BQU8sTUFBTTtpQ0FDSixLQUFLLE1BQU0sT0FBTzs7O2dCQUF2QjtnQkFDQSxTQUFTLFFBQVEsRUFBRSxRQUFRLEVBQUU7b0JBQ2pCLEtBQUs7O29CQUFqQjs7Z0JBQ0EsS0FBSyxPQUFPO2dCQUNaLE9BQU0sS0FBSyxLQUFLLEtBQUssRUFBRSxLQUFLLElBQUksRUFBRSxJQUFJLElBQUksRUFBRSxLQUFLLE9BQU8sSUFBSSxLQUFLLElBQUksT0FBTyxLQUFLO29CQUN4RCxLQUFDLFFBQVEsSUFBSSxJQUFJOztvQkFBMUMsUUFBUSxLQUFLLEtBQUs7Ozs7UUFFMUIsUUFBUSxLQUFLLGVBQU0sR0FBRTs7bUJBQU0sRUFBRSxPQUFPLEVBQUUsUUFBUSxFQUFFLE1BQU0sRUFBRTs7NkJBQy9DLFFBQVE7OztZQUFiO1lBQW9CLFFBQVEsU0FBUyxFQUFFOztlQUMzQzs7O0lBRUosT0FBQyxvQkFBTyxNQUFLOzs7O1FBRVQsVUFBVSxLQUFDLE1BQU0sS0FBSztRQUN0QixXQUFVLEtBQUssSUFBSSxLQUFLLEtBQUssS0FBSyxRQUFRLE1BQU0sS0FBSyxRQUFRLEtBQUssV0FBVyxXQUFXO2FBQ3ZELFFBQVE7O1lBQXpDLFFBQVEsUUFBUSxRQUFROztzQkFDTCxRQUFROzttQkFBekI7O1FBRUYsT0FBTyxLQUFDLEdBQUcsS0FBSyxJQUFJO2NBRWI7O1lBQ0gsUUFBUSxVQUFVLFFBQVE7bUJBQ3hCOztRQUVOLFNBQVUsS0FBQyxNQUFNLEtBQUssSUFBSTtRQUMxQixVQUFVLFFBQVEsS0FBSyxRQUFRO1FBQy9CLFNBQVUsS0FBSyxHQUFHLEtBQUs7UUFDdkIsY0FBYyxNQUFNLE1BQU07UUFDMUIsUUFBUSxVQUFVLEtBQUssTUFBTTtRQUU3QixvQkFBVTs7OztZQUNOLFFBQVEsUUFBUSxFQUFFO1lBQ2xCLFFBQVE7Z0NBQ0c7OztnQkFBUDtnQkFBYyxNQUFNLElBQUksTUFBTSxNQUFNLElBQUksUUFBUTs7WUFDcEQsUUFBUTs7O29CQUNhLFFBQVEsRUFBRSxTQUFTOzsyQkFBckMsUUFBUTs7OztRQUVmLFNBQVMsUUFBUTtZQUVkLEtBQUMsR0FBRyxRQUFRLFVBQVUsSUFBSSxVQUFTOztZQUNsQyxRQUFRLFVBQVUsUUFBUTs7OztZQUUxQjtnQ0FDVzs7O2dCQUFQO2dCQUNBLFNBQVMsU0FBUztvQkFDZixLQUFDLEdBQUcsUUFBUSxVQUFVLElBQUksVUFBUzs7b0JBQ2xDLFFBQVEsUUFBUSxRQUFROzs7O29CQUV4QjtvQkFDQSxRQUFRLFFBQVEsUUFBUTs7OztRQUVwQyxVQUFVLFFBQVE7UUFFbEIsUUFBUSxPQUFVO1FBQ2xCLFFBQVEsVUFBVSxZQUFXO1FBQzdCLFFBQVEsT0FBVSxLQUFDLEtBQUssS0FBSztlQUM3Qjs7O0lBRUosT0FBQyxxQkFBUTs7ZUFBVyxRQUFRLEtBQUssY0FBSzs7OztpQ0FBUyxRQUFRLDJCQUFPLE9BQU0sRUFBRSxRQUFRLEVBQUUsTUFBSSxLQUFLLEVBQUUsUUFBUSxFQUFFO1dBQU8sS0FBSzs7O0lBRWpILE9BQUMsOEJBQVcsTUFBSzs7OztRQUViLGFBQVEsSUFBSSxLQUFLO2VBQ2pCLEtBQUMsTUFBTSxLQUFLLE9BQU8sVUFBVSxLQUFJLEtBQUs7OztJQUUxQyxPQUFDLDhCQUFXLE1BQUs7Ozs7UUFFYixhQUFRLElBQUksS0FBSztRQUNqQixVQUFVLEtBQUMsTUFBTSxLQUFLLE9BQU8sVUFBVSxLQUFJLEtBQUs7WUFDZixRQUFRLFlBQWdCLElBQUk7O2tCQUEzRCxJQUFJLE1BQU0sS0FBSyxRQUFROztlQUN6Qjs7O0lBRUosT0FBQyxvQkFBTyxNQUFLOzs7O1FBRVQsUUFBUSxNQUFLLE9BQU87UUFDcEIsRUFBRSxPQUFPO1FBQ1QsRUFBRSxRQUFPLGVBQUEsT0FBTztnQkFDaEIsS0FBUSxLQUNSLE9BQVEsRUFBRSxNQUFNLFNBQVMsTUFDekIsSUFBUSxFQUFFLE9BQU8sTUFBTSxFQUFFLE1BQU0sU0FBUyxFQUFFLE1BQU0sU0FBUzs7O0lBRTdELE9BQUMsaUJBQUksTUFBSzs7Ozt3QkFHRyxNQUFLLE9BQU8sU0FBTyxRQUFRLEtBQUs7O2VBQ25DOzttQkFDRjs7OztJQUVSLE9BQUMsbUJBQU0sR0FBRTs7OztRQUVMLEtBQUssRUFBRSxNQUFNO1FBQ2IsS0FBSyxFQUFFLE1BQU07UUFDYjthQUNJLElBQUssZUFBUSxHQUFHLE9BQU8sR0FBRzs7Z0JBQ29CLEdBQUcsT0FBTSxHQUFHOztnQkFBMUQsSUFBSSxNQUFLLEtBQUssSUFBRSxFQUFFLE9BQU8sR0FBRyxHQUFHLE1BQU0sR0FBRzs7O2VBQzVDOzs7SUFFSixPQUFDLG9CQUFPLE1BQUs7Ozs7WUFFRSxVQUFSOztnQ0FDVTs7O2dCQUFMO2dCQUFZLEtBQUMsTUFBTSxFQUFFOzs7O2NBRW5CLFFBQWlCLFVBQVIsVUFBZ0IsS0FBQyxRQUFROzs7O2FBRUcsS0FBSyxlQUFMLEtBQUssS0FBTTs7WUFBMUQsTUFBTSxPQUFVLEtBQUssS0FBSzs7dUJBQ3FCLEtBQUssbUNBQU0sbUNBQU0sMkJBQVE7O1lBQXhFLE1BQU0sU0FBVSxLQUFLLEtBQUssS0FBSyxPQUFPOzthQUNTLEtBQUssZ0JBQUwsS0FBSyxNQUFPOztZQUEzRCxNQUFNLFFBQVUsS0FBSyxNQUFNOzthQUNvQixLQUFLLGlCQUFMLEtBQUssT0FBUTs7WUFBNUQsTUFBTSxVQUFVLEtBQUssT0FBTzs7WUFDcUMsV0FBbEIsS0FBSyxjQUFMLEtBQUssSUFBSzs7WUFBekQsTUFBTSxPQUFVLEtBQUssSUFBSTs7YUFFckIsS0FBTzs7WUFBTCxJQUFLO2dCQUF5QixNQUFLOztnQkFBdkIsS0FBQyxNQUFNLEVBQUU7Ozs7O0lBRS9CLE9BQUMsc0JBQVMsS0FBSTs7Z0JBQWEsVUFBVSxJQUFJLFFBQVEsTUFBTSxNQUFPLElBQUksUUFBUSxNQUFNOzs7SUFDaEYsT0FBQyxzQkFBUzs7Z0JBQUssY0FBWSxVQUFMLE1BQXVCLFVBQVYsRUFBRSxTQUF5QixVQUFULEVBQUUsUUFBeUIsVUFBVixFQUFFOzs7V0FsSTNFOzs7ZUFvSU0ifQ==
