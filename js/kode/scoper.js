var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var Scoper


Scoper = (function ()
{
    function Scoper (kode)
    {
        this.kode = kode
    
        this.verbose = this.kode.args.verbose
        this.debug = this.kode.args.debug
        this.raw = this.kode.args.raw
    }

    Scoper.prototype["collect"] = function (tl)
    {
        var tok

        this.maps = []
        this.args = []
        this.vars = []
        this.funcs = []
        this.declared = {}
        this.bare = []
        this.scope(tl)
        var list = _k_.list(this.bare)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            tok = list[_a_]
            if (!this.declared[tok.text])
            {
                this.kode.errors.firstLast(tok)
            }
        }
        return tl
    }

    Scoper.prototype["scope"] = function (body)
    {
        var e

        this.maps.push({})
        this.args.push({})
        this.vars.push(body.vars)
        var list = _k_.list(body.exps)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            e = list[_a_]
            this.exp(e)
        }
        this.maps.pop()
        this.args.pop()
        this.vars.pop()
        return body
    }

    Scoper.prototype["func"] = function (f)
    {
        var arg, e, t, _46_37_, _46_42_, _53_72_, _53_77_

        this.maps.push({})
        this.args.push({})
        this.vars.push(f.body.vars)
        var list = _k_.list((f.args != null ? f.args.parens.exps : undefined))
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            arg = list[_a_]
            if (t = arg.text)
            {
                this.args.slice(-1)[0][t] = t
                this.declared[t] = true
            }
            else if (t = ((_46_37_=arg.operation) != null ? (_46_42_=_46_37_.lhs) != null ? _46_42_.text : undefined : undefined))
            {
                this.args.slice(-1)[0][t] = t
                this.declared[t] = true
            }
            else if (t = (arg.spread != null ? arg.spread.exp.text : undefined))
            {
                this.args.slice(-1)[0][t] = t
                this.declared[t] = true
            }
            else
            {
                if (((_53_72_=arg.prop) != null ? (_53_77_=_53_72_.obj) != null ? _53_77_.text : undefined : undefined) !== '@')
                {
                    this.verb('todo: scoper handle complex arg?',arg)
                }
            }
        }
        this.funcs.push(f)
        var list1 = _k_.list((f.body != null ? f.body.exps : undefined))
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            e = list1[_b_]
            this.exp(e)
        }
        this.funcs.pop()
        this.maps.pop()
        this.args.pop()
        this.vars.pop()
        return f
    }

    Scoper.prototype["exp"] = function (e)
    {
        var fv, insert, insertArray, k, key, op, u, v, val, _118_45_, _87_43_, _87_60_, _87_76_

        if (!e)
        {
            return
        }
        insert = (function (v, t)
        {
            var arg, map

            this.declared[v] = true
            var list = _k_.list(this.maps)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                map = list[_a_]
                if (map[v])
                {
                    return
                }
            }
            var list1 = _k_.list(this.args)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                arg = list1[_b_]
                if (arg[v])
                {
                    return
                }
            }
            this.verb(yellow(v),red(t))
            this.vars.slice(-1)[0].push({text:v,type:t})
            return this.maps.slice(-1)[0][v] = t
        }).bind(this)
        insertArray = (function (items)
        {
            var val

            var list = _k_.list(items)
            for (var _c_ = 0; _c_ < list.length; _c_++)
            {
                val = list[_c_]
                if (_k_.in(val.type,['var','keyword']))
                {
                    insert(val.text,'array')
                }
                else if (val.array)
                {
                    insertArray(val.array.items)
                }
            }
        }).bind(this)
        if (e.use)
        {
            var list = _k_.list([].concat(((_87_43_=e.use.items) != null ? _87_43_ : []),((_87_60_=e.use.toUse) != null ? _87_60_ : []),((_87_76_=e.use.name) != null ? _87_76_ : [])))
            for (var _d_ = 0; _d_ < list.length; _d_++)
            {
                u = list[_d_]
                this.declared[u.text] = true
                this.declared[u.text.split('/').slice(-1)[0]] = true
            }
        }
        if (e.bare)
        {
            this.bare.push(e)
            return
        }
        if (e.type)
        {
            if (e.type === 'code')
            {
                this.exp(e.exps)
            }
            return
        }
        else if (e instanceof Array)
        {
            if (e.length)
            {
                var list1 = _k_.list(e)
                for (var _e_ = 0; _e_ < list1.length; _e_++)
                {
                    v = list1[_e_]
                    this.exp(v)
                }
            }
        }
        else if (e instanceof Object)
        {
            if (op = e.operation)
            {
                if (op.operator.text === '=')
                {
                    if ((op.lhs != null ? op.lhs.text : undefined))
                    {
                        insert(op.lhs.text,op.operator.text)
                    }
                    else if (op.lhs.array)
                    {
                        insertArray(op.lhs.array.items)
                    }
                }
            }
            if (e.destruct)
            {
                var list2 = _k_.list(e.destruct.keys)
                for (var _f_ = 0; _f_ < list2.length; _f_++)
                {
                    k = list2[_f_]
                    insert(k.target.text,'curly')
                }
            }
            if (fv = (e.for != null ? e.for.vals : undefined))
            {
                if (fv.text)
                {
                    insert(fv.text,'for')
                }
                else
                {
                    var list3 = ((_118_45_=(fv.array != null ? fv.array.items : undefined)) != null ? _118_45_ : e.for.vals)
                    for (var _10_ = 0; _10_ < list3.length; _10_++)
                    {
                        v = list3[_10_]
                        if (v.text)
                        {
                            insert(v.text,'for')
                        }
                    }
                }
            }
            if (e.assert)
            {
                this.verb('assert',e)
                if (e.assert.obj.type !== 'var' && !e.assert.obj.index)
                {
                    insert(`_${e.assert.qmrk.line}_${e.assert.qmrk.col}_`,'?.')
                }
            }
            if (e.qmrkop)
            {
                this.verb('qmrkop',e)
                if (e.qmrkop.lhs.type !== 'var')
                {
                    insert(`_${e.qmrkop.qmrk.line}_${e.qmrkop.qmrk.col}_`,' ? ')
                }
            }
            if (e.yield)
            {
                if (this.funcs.length)
                {
                    this.funcs.slice(-1)[0].generator = true
                }
                else
                {
                    this.kode.errors.onError('yield is only allowed inside a function',{tok:e.yield.tok})
                }
            }
            if (e.function)
            {
                insert(e.function.name.text)
            }
            if (e.func)
            {
                this.func(e.func)
            }
            else
            {
                for (key in e)
                {
                    val = e[key]
                    if (key === 'operator')
                    {
                        continue
                    }
                    this.exp(val)
                }
            }
        }
        return
    }

    Scoper.prototype["verb"] = function (...args)
    {
        if (this.debug)
        {
            return console.log(...args)
        }
    }

    return Scoper
})()

export default Scoper;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NvcGVyLmpzIiwic291cmNlcyI6WyIuLi8uLi9rb2RlL2tvZGUvc2NvcGVyLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7O0FBQUMsVUFBRDs7YUFLSSxRQUFJOztRQUFEOztRQUVDLEtBQUMsVUFBVSxLQUFDLEtBQUssS0FBSztRQUN0QixLQUFDLFFBQVUsS0FBQyxLQUFLLEtBQUs7UUFDdEIsS0FBQyxNQUFVLEtBQUMsS0FBSyxLQUFLOzs7c0JBRTFCLHNCQUFTOzs7O1FBRUwsS0FBQztRQUNELEtBQUM7UUFDRCxLQUFDO1FBQ0QsS0FBQztRQUNELEtBQUM7UUFDRCxLQUFDO1FBQ0QsS0FBQyxNQUFNOzRCQUNJLEtBQUM7OztZQUFSO2lCQUNrQyxLQUFDLFNBQVMsSUFBSTs7Z0JBQWhELEtBQUMsS0FBSyxPQUFPLFVBQVU7OztlQUMzQjs7O3NCQUVKLG9CQUFPOzs7O1FBRUgsS0FBQyxLQUFLO1FBQ04sS0FBQyxLQUFLO1FBQ04sS0FBQyxLQUFLLEtBQUssS0FBSzs0QkFDQSxLQUFLOzs7WUFBVjtZQUFYLEtBQUMsSUFBSTs7UUFDTCxLQUFDLEtBQUs7UUFDTixLQUFDLEtBQUs7UUFDTixLQUFDLEtBQUs7ZUFDTjs7OytCQUVKLFVBQU07Ozs7UUFFRixLQUFDLEtBQUs7UUFDTixLQUFDLEtBQUs7UUFDTixLQUFDLEtBQUssS0FBSyxFQUFFLEtBQUs7NkJBRVAsRUFBRSxlQUFGLEVBQUUsS0FBTSxPQUFPOzs7WUFBdEI7Z0JBQ0csSUFBSSxJQUFJOztnQkFDUCxLQUFDLGtCQUFTLEtBQUs7Z0JBQ2YsS0FBQyxTQUFTLEtBQUs7O3FCQUNYLGNBQUksSUFBSSxzQ0FBVyx1QkFBSzs7Z0JBQzVCLEtBQUMsa0JBQVMsS0FBSztnQkFDZixLQUFDLFNBQVMsS0FBSzs7cUJBQ1gsS0FBSSxJQUFJLGlCQUFKLElBQUksT0FBUSxJQUFJOztnQkFDeEIsS0FBQyxrQkFBUyxLQUFLO2dCQUNmLEtBQUMsU0FBUyxLQUFLOzs7OzhCQUVpQyxJQUFJLGlDQUFNLHVCQUFLLGtDQUFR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
