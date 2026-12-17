var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}}

var Returner, sideEffects

import print from "./print.js"

import utils from "./utils.js"
let firstLineCol = utils.firstLineCol

sideEffects = ['=','+=','-=','*=','/=','%=','^=','&=','|=','?=','++','--','delete','new']

function isBareValue (v)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmV0dXJuZXIuanMiLCJzb3VyY2VzIjpbIi4uLy4uL2tvZGUva29kZS9yZXR1cm5lci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ00sWUFBQTs7T0FDQSxZQUFBO0lBQVE7O0FBRWQsZUFBZSxJQUFJLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxTQUFTOztTQUVuRixhQUFjOztTQUVJOztlQUFaOztRQUNxRSxFQUFFOztzQkFBdkUsRUFBRSxNQUFTLE1BQU0sTUFBTSxTQUFTLFNBQVMsU0FBUyxRQUFROztRQUNsRCxFQUFFLFVBQVUsRUFBRSxTQUFTLEVBQUUsUUFBUSxFQUFFOztlQUEzQzs7UUFDQyxFQUFFOzttQkFDVSxFQUFFLFVBQVUsU0FBUyxLQUFROzttQkFBdEM7O2VBQ0EsWUFBWSxFQUFFLFVBQVUsUUFBUyxZQUFZLEVBQUUsVUFBVTs7V0FDL0Q7OztBQUVILFlBQUQ7O2FBS0ksVUFBSTs7UUFBRDs7UUFFQyxLQUFDLFVBQVUsS0FBQyxLQUFLLEtBQUs7UUFDdEIsS0FBQyxRQUFVLEtBQUMsS0FBSyxLQUFLOzs7d0JBRTFCLHNCQUFTOztRQUVMLEtBQUMsWUFBWTtRQUNiLEtBQUMsTUFBSyxhQUFBLEdBQUk7ZUFDVixLQUFDLE1BQU07Ozt3QkFFWCxtQkFBTTs7OztvQkFFTyxlQUFBOzs7WUFBTDtnQkFDZ0I7O2dCQUFoQixLQUFDLE1BQU0sSUFBSTs7Ozs7d0JBRW5CLHFCQUFRLE1BQUs7O2NBRUEsZ0JBQVE7Ozs7ZUFDakIsS0FBQyxXQUFjLE9BQVUsT0FBVSxXQUFLOzs7d0JBRTVDLG9CQUFPOzs7O2FBRUEsd0JBQUEsS0FBTSx3QkFBTTs7Z0NBQ0ssS0FBSzs7O2dCQUFWO2dCQUFYLEtBQUMsSUFBSTs7O2VBQ1Q7OztpQ0FFSixVQUFNOzs7O1lBRWEsRUFBRTs7WUFBakIsS0FBQyxJQUFJLEVBQUU7O3NCQUVKLEVBQUUsaUNBQU0sd0JBQU07OzBCQUVWLEVBQUUsZUFBRixFQUFFLEtBQU0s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
