var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var isBareValue, Returner, sideEffects

import print from "./print.js"

import utils from "./utils.js"
let firstLineCol = utils.firstLineCol

sideEffects = ['=','+=','-=','*=','/=','%=','^=','&=','|=','?=','++','--','delete','new']

isBareValue = function (v)
{
    if (!v)
    {
        return true
    }
    if (v.type)
    {
        return _k_.in(v.type,['var','num','single','double','triple','regex','bool'])
    }
    if (v.object || v.array || v.prop || v.index)
    {
        return true
    }
    if (v.operation)
    {
        if (_k_.in(v.operation.operator.text,sideEffects))
        {
            return false
        }
        return isBareValue(v.operation.lhs) && isBareValue(v.operation.rhs)
    }
    return false
}

Returner = (function ()
{
    function Returner (kode)
    {
        this.kode = kode
    
        this.verbose = this.kode.args.verbose
        this.debug = this.kode.args.debug
    }

    Returner.prototype["collect"] = function (tl)
    {
        this.stmts = new Set
        this.mark((tl != null ? tl.exps : undefined))
        return this.scope(tl)
    }

    Returner.prototype["mark"] = function (exps)
    {
        var s

        var list = (exps != null ? exps : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            s = list[_a_]
            if (s)
            {
                this.stmts.add(s)
            }
        }
    }

    Returner.prototype["branch"] = function (exps, stmt)
    {
        if (!(exps instanceof Array))
        {
            return
        }
        return this.statements(stmt ? exps : exps.slice(0, -1))
    }

    Returner.prototype["scope"] = function (body)
    {
        var e, _45_21_

        if ((body != null ? (_45_21_=body.exps) != null ? _45_21_.length : undefined : undefined))
        {
            var list = _k_.list(body.exps)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                e = list[_a_]
                this.exp(e)
            }
        }
        return body
    }

    Returner.prototype["func"] = function (f)
    {
        var e, lst, _53_17_, _53_23_

        if (f.args)
        {
            this.exp(f.args)
        }
        if (((_53_17_=f.body) != null ? (_53_23_=_53_17_.exps) != null ? _53_23_.length : undefined : undefined))
        {
            if (!(_k_.in((f.name != null ? f.name.text : undefined),['@','constructor'])))
            {
                lst = f.body.exps.slice(-1)[0]
                var list = _k_.list(f.body.exps)
                for (var _a_ = 0; _a_ < list.length; _a_++)
                {
                    e = list[_a_]
                    if (e.text === '●')
                    {
                        this.profile = e
                        break
                    }
                }
                this.insert(f.body.exps)
                delete this.profile
            }
            return this.scope(f.body)
        }
    }

    Returner.prototype["if"] = function (e)
    {
        var ei

        e.returns = true
        this.insert(e.then)
        var list = _k_.list(e.elifs)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            ei = list[_a_]
            if (ei.elif.then)
            {
                this.insert(ei.elif.then)
            }
        }
        if (e.else)
        {
            return this.insert(e.else)
        }
    }

    Returner.prototype["try"] = function (e)
    {
        if (!_k_.empty(e.exps))
        {
            this.insert(e.exps)
        }
        this.insert((e.catch != null ? e.catch.exps : undefined))
        if (!_k_.empty(e.finally))
        {
            return this.insert(e.finally)
        }
    }

    Returner.prototype["switch"] = function (e)
    {
        var w

        var list = _k_.list(e.whens)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            w = list[_a_]
            if (!_k_.empty(w.when.then))
            {
                this.insert(w.when.then)
            }
        }
        if (!_k_.empty(e.else))
        {
            return this.insert(e.else)
        }
    }

    Returner.prototype["insert"] = function (e)
    {
        var lst, _111_28_, _111_36_

        if (e instanceof Array)
        {
            if (_k_.empty(e))
            {
                return
            }
            lst = e.slice(-1)[0]
            if (lst.return)
            {
                return this.profilend(e,-1)
            }
            else if (lst.while)
            {
                this.loopValue(lst.while.then,"while loops don't return values")
                return this.profilend(e)
            }
            else if (lst.for)
            {
                this.loopValue(lst.for.then,"for loops don't return values, use map")
                return this.profilend(e)
            }
            else if (lst.if)
            {
                return this.if(lst.if)
            }
            else if (lst.try)
            {
                return this.try(lst.try)
            }
            else if (lst.switch)
            {
                return this.switch(lst.switch)
            }
            if (!(_k_.in(((_111_28_=lst.call) != null ? (_111_36_=_111_28_.callee) != null ? _111_36_.text : undefined : undefined),['log','warn','error','throw'])))
            {
                e.push({return:{ret:{type:'keyword',text:'return'},val:e.pop()}})
                return this.profilend(e,-1)
            }
            else
            {
                return this.profilend(e)
            }
        }
    }

    Returner.prototype["loopValue"] = function (body, msg)
    {
        var v

        v = (body != null ? body.slice(-1)[0] : undefined)
        if (v && isBareValue(v))
        {
            return this.kode.onError(msg,{tok:firstLineCol(v)})
        }
    }

    Returner.prototype["statements"] = function (exps)
    {
        var s

        this.mark(exps)
        var list = (exps != null ? exps : [])
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            s = list[_a_]
            if ((s != null ? s.object : undefined))
            {
                this.kode.onError('object literal does nothing here',{tok:firstLineCol(s)})
            }
        }
    }

    Returner.prototype["profilend"] = function (e, offset = 0)
    {
        var c

        if (this.profile)
        {
            c = {type:'profilend',text:'●▪',id:this.profile.id}
            if (offset)
            {
                return e.splice(offset,0,c)
            }
            else
            {
                return e.push(c)
            }
        }
    }

    Returner.prototype["exp"] = function (e)
    {
        var ei, k, key, stmt, v, val, w, _165_72_, _168_74_

        if (!e)
        {
            return
        }
        if (e.type)
        {
            return
        }
        else if (e instanceof Array)
        {
            if (e.length)
            {
                var list = _k_.list(e)
                for (var _a_ = 0; _a_ < list.length; _a_++)
                {
                    v = list[_a_]
                    this.exp(v)
                }
            }
        }
        else if (e instanceof Object)
        {
            if (e.func)
            {
                this.mark((e.func.body != null ? e.func.body.exps : undefined))
                this.func(e.func)
                return this.statements((e.func.body != null ? e.func.body.exps : undefined))
            }
            else
            {
                stmt = this.stmts.has(e)
                if (e.for)
                {
                    this.statements(e.for.then)
                }
                if (e.while)
                {
                    this.statements(e.while.then)
                }
                if (e.if)
                {
                    this.branch(e.if.then,stmt)
                    var list1 = ((_165_72_=e.if.elifs) != null ? _165_72_ : [])
                    for (var _b_ = 0; _b_ < list1.length; _b_++)
                    {
                        ei = list1[_b_]
                        this.branch(ei.elif.then,stmt)
                    }
                    this.branch(e.if.else,stmt)
                }
                if (e.switch)
                {
                    var list2 = ((_168_74_=e.switch.whens) != null ? _168_74_ : [])
                    for (var _c_ = 0; _c_ < list2.length; _c_++)
                    {
                        w = list2[_c_]
                        this.branch(w.when.then,stmt)
                    }
                    this.branch(e.switch.else,stmt)
                }
                if (e.try)
                {
                    this.branch(e.try.exps,stmt)
                    this.branch((e.try.catch != null ? e.try.catch.exps : undefined),stmt)
                    this.statements(e.try.finally)
                }
                for (key in e)
                {
                    val = e[key]
                    if (val)
                    {
                        if (val.type)
                        {
                            this.exp(val)
                        }
                        else
                        {
                            for (k in val)
                            {
                                v = val[k]
                                this.exp(v)
                            }
                        }
                    }
                }
            }
        }
    }

    Returner.prototype["verb"] = function (...args)
    {
        if (this.debug)
        {
            return console.log(...args)
        }
    }

    return Returner
})()

export default Returner;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmV0dXJuZXIuanMiLCJzb3VyY2VzIjpbIi4uLy4uL2tvZGUva29kZS9yZXR1cm5lci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ00sWUFBQTs7T0FDQSxZQUFBO0lBQVE7O0FBRWQsZUFBZSxJQUFJLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxTQUFTOztBQUVuRix3QkFBYzs7U0FFSTs7ZUFBWjs7UUFDcUUsRUFBRTs7c0JBQXZFLEVBQUUsTUFBUyxNQUFNLE1BQU0sU0FBUyxTQUFTLFNBQVMsUUFBUTs7UUFDbEQsRUFBRSxVQUFVLEVBQUUsU0FBUyxFQUFFLFFBQVEsRUFBRTs7ZUFBM0M7O1FBQ0MsRUFBRTs7bUJBQ1UsRUFBRSxVQUFVLFNBQVMsS0FBUTs7bUJBQXRDOztlQUNBLFlBQVksRUFBRSxVQUFVLFFBQVMsWUFBWSxFQUFFLFVBQVU7O1dBQy9EOzs7QUFFSCxZQUFEOzthQUtJLFVBQUk7O1FBQUQ7O1FBRUMsS0FBQyxVQUFVLEtBQUMsS0FBSyxLQUFLO1FBQ3RCLEtBQUMsUUFBVSxLQUFDLEtBQUssS0FBSzs7O3dCQUUxQixzQkFBUzs7UUFFTCxLQUFDLFlBQVk7UUFDYixLQUFDLE1BQUssYUFBQSxHQUFJO2VBQ1YsS0FBQyxNQUFNOzs7d0JBRVgsbUJBQU07Ozs7b0JBRU8sZUFBQTs7O1lBQUw7Z0JBQ2dCOztnQkFBaEIsS0FBQyxNQUFNLElBQUk7Ozs7O3dCQUVuQixxQkFBUSxNQUFLOztjQUVBLGdCQUFROzs7O2VBQ2pCLEtBQUMsV0FBYyxPQUFVLE9BQVUsV0FBSzs7O3dCQUU1QyxvQkFBTzs7OzthQUVBLHdCQUFBLEtBQU0sd0JBQU07O2dDQUNLLEtBQUs7OztnQkFBVjtnQkFBWCxLQUFDLElBQUk7OztlQUNUOzs7aUNBRUosVUFBTTs7OztZQUVhLEVBQUU7O1lBQWpCLEtBQUMsSUFBSSxFQUFFOztzQkFFSixFQUFFLGlDQUFNLHdCQUFNOzswQkFFVixFQUFFLGVBQUYsRUFBRSxLQUFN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
