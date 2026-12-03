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
        return this.scope(tl)
    }

    Returner.prototype["scope"] = function (body)
    {
        var e, _31_21_

        if ((body != null ? (_31_21_=body.exps) != null ? _31_21_.length : undefined : undefined))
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
        var e, lst, _39_17_, _39_23_, _41_21_

        if (f.args)
        {
            this.exp(f.args)
        }
        if (((_39_17_=f.body) != null ? (_39_23_=_39_17_.exps) != null ? _39_23_.length : undefined : undefined))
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
        var _71_23_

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
        var lst, _97_28_, _97_36_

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
            if (!(_k_.in(((_97_28_=lst.call) != null ? (_97_36_=_97_28_.callee) != null ? _97_36_.text : undefined : undefined),['log','warn','error','throw'])))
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
        var ei, k, key, v, val, w, _142_43_, _148_70_, _151_72_, _155_47_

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
                this.func(e.func)
                return this.statements((e.func.body != null ? e.func.body.exps : undefined))
            }
            else
            {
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
                    this.statements(e.if.then)
                    var list1 = ((_148_70_=e.if.elifs) != null ? _148_70_ : [])
                    for (var _b_ = 0; _b_ < list1.length; _b_++)
                    {
                        ei = list1[_b_]
                        this.statements(ei.elif.then)
                    }
                    this.statements(e.if.else)
                }
                if (e.switch)
                {
                    var list2 = ((_151_72_=e.switch.whens) != null ? _151_72_ : [])
                    for (var _c_ = 0; _c_ < list2.length; _c_++)
                    {
                        w = list2[_c_]
                        this.statements(w.when.then)
                    }
                    this.statements(e.switch.else)
                }
                if (e.try)
                {
                    this.statements(e.try.exps)
                    this.statements((e.try.catch != null ? e.try.catch.exps : undefined))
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmV0dXJuZXIuanMiLCJzb3VyY2VzIjpbIi4uLy4uL2tvZGUva29kZS9yZXR1cm5lci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ00sWUFBQTs7T0FDQSxZQUFBO0lBQVE7O0FBRWQsZUFBZSxJQUFJLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxTQUFTOztBQUVuRix3QkFBYzs7U0FFSTs7ZUFBWjs7UUFDcUUsRUFBRTs7c0JBQXZFLEVBQUUsTUFBUyxNQUFNLE1BQU0sU0FBUyxTQUFTLFNBQVMsUUFBUTs7UUFDbEQsRUFBRSxVQUFVLEVBQUUsU0FBUyxFQUFFLFFBQVEsRUFBRTs7ZUFBM0M7O1FBQ0MsRUFBRTs7bUJBQ1UsRUFBRSxVQUFVLFNBQVMsS0FBUTs7bUJBQXRDOztlQUNBLFlBQVksRUFBRSxVQUFVLFFBQVMsWUFBWSxFQUFFLFVBQVU7O1dBQy9EOzs7QUFFSCxZQUFEOzthQUtJLFVBQUk7O1FBQUQ7O1FBRUMsS0FBQyxVQUFVLEtBQUMsS0FBSyxLQUFLO1FBQ3RCLEtBQUMsUUFBVSxLQUFDLEtBQUssS0FBSzs7O3dCQUUxQixzQkFBUzs7ZUFBTSxLQUFDLE1BQU07Ozt3QkFFdEIsb0JBQU87Ozs7YUFFQSx3QkFBQSxLQUFNLHdCQUFNOztnQ0FDSyxLQUFLOzs7Z0JBQVY7Z0JBQVgsS0FBQyxJQUFJOzs7ZUFDVDs7O2lDQUVKLFVBQU07Ozs7WUFFYSxFQUFFOztZQUFqQixLQUFDLElBQUksRUFBRTs7c0JBRUosRUFBRSxpQ0FBTSx3QkFBTTs7MEJBRVYsRUFBRSxlQUFGLEVBQUUsS0FBTSxtQkFBYSxJQUFJOztnQkFFeEIsTUFBTSxFQUFFLEtBQUs7b0NBRUosRUFBRSxLQUFLOzs7b0JBQVo7d0JBQ0csRUFBRSxTQUFROzt3QkFDVCxLQUFDLFVBQVU7d0JBQ1g7OztnQkFFUixLQUFDLE9BQU8sRUFBRSxLQUFLO3VCQUVSLEtBQUM7O21CQUVaLEtBQUMsTUFBTSxFQUFFOzs7O3dCQUVqQixpQkFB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
//# sourceURL=../../kode/kode/returner.kode
