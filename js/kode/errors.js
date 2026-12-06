var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, isArr: function (o) {return Array.isArray(o)}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var Errors

import utils from "./utils.js"
let firstLineCol = utils.firstLineCol
let negativeIndex = utils.negativeIndex
let containsAssert = utils.containsAssert


Errors = (function ()
{
    function Errors (kode)
    {
        this.kode = kode
    
        this.verbose = this.kode.args.verbose
        this.debug = this.kode.args.debug
    }

    Errors.prototype["onError"] = function (msg, info)
    {
        return this.kode.onError(msg,info)
    }

    Errors.prototype["collect"] = function (tl)
    {
        this.exp(tl)
        return tl
    }

    Errors.prototype["exp"] = function (e)
    {
        var v, x

        if (!(e instanceof Object) || (e.type != null))
        {
            return
        }
        if (e instanceof Array)
        {
            var list = _k_.list(e)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                x = list[_a_]
                this.exp(x)
            }
            return
        }
        if (e.export)
        {
            this.export(e.export)
        }
        if (e.for)
        {
            this.for(e.for)
        }
        if (e.operation)
        {
            this.operation(e.operation)
        }
        var list1 = _k_.list(Object.values(e))
        for (var _b_ = 0; _b_ < list1.length; _b_++)
        {
            v = list1[_b_]
            this.exp(v)
        }
    }

    Errors.prototype["export"] = function (n)
    {
        if (_k_.isArr(n.args) && _k_.empty(n.args))
        {
            return this.onError("export is missing what to export",n)
        }
    }

    Errors.prototype["for"] = function (n)
    {
        if (!(_k_.in((n.inof != null ? n.inof.text : undefined),['in','of'])))
        {
            this.onError(`for expected either 'in' or 'of' but got '${(n.inof != null ? n.inof.text : undefined)}'`,n.inof)
        }
        if (this.zero(n.step))
        {
            return this.onError("'by' step can't be 0",firstLineCol(n.step))
        }
    }

    Errors.prototype["zero"] = function (e)
    {
        var _51_43_

        if ((e != null ? (_51_43_=e.operation) != null ? _51_43_.operator.text : undefined : undefined) === '-' && !e.operation.lhs)
        {
            e = e.operation.rhs
        }
        return (e != null ? e.type : undefined) === 'num' && Number(e.text) === 0
    }

    Errors.prototype["params"] = function (args)
    {
        var a, atEnd, i, _60_96_

        var list = _k_.list(args)
        for (i = 0; i < list.length; i++)
        {
            a = list[i]
            atEnd = i === args.length - 1
            if (a.spread && !atEnd || a.text === '...' && (!atEnd || i === 0 || args[i - 1].type !== 'var'))
            {
                this.onError("rest parameters are written (a b…) -> and go last",((_60_96_=(a.spread != null ? a.spread.dots : undefined)) != null ? _60_96_ : a))
            }
        }
    }

    Errors.prototype["parens"] = function (p)
    {
        var e

        var list = _k_.list(p.exps)
        for (var _a_ = 0; _a_ < list.length; _a_++)
        {
            e = list[_a_]
            if (e.spread)
            {
                this.onError("… only spreads into call arguments and arrays",e.spread.dots)
            }
        }
    }

    Errors.prototype["operation"] = function (op)
    {
        if (op.operator.text === 'is' && ((op.rhs != null ? op.rhs.operation : undefined) || (op.rhs != null ? op.rhs.qmrkcolon : undefined)))
        {
            return this.onError("'is' expects a type on its right side, not an expression",{tok:op.operator})
        }
    }

    Errors.prototype["assign"] = function (op)
    {
        var o, val

        o = op.operator.text
        if (o === '=' && (op.lhs != null ? op.lhs.array : undefined))
        {
            var list = _k_.list(op.lhs.array.items)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                val = list[_a_]
                this.destructTarget(val)
            }
            return
        }
        if (!o.endsWith('=') || _k_.in(o,['==','!=','<=','>=']))
        {
            return
        }
        if (o === '=' && containsAssert(op.lhs))
        {
            return
        }
        if (negativeIndex(op.lhs) && !this.plainChain(op.lhs.index.idxee))
        {
            return this.onError("negative index assignment needs a plain receiver (names, members and indices)",firstLineCol(op.lhs))
        }
    }

    Errors.prototype["destructTarget"] = function (val)
    {
        var v

        if (_k_.in(val.type,['var','keyword']))
        {
            return
        }
        if (val.array)
        {
            var list = _k_.list(val.array.items)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                v = list[_a_]
                this.destructTarget(v)
            }
            return
        }
        if (negativeIndex(val))
        {
            this.onError("negative indices can't be destructured into",firstLineCol(val))
        }
        if (!(val.prop || val.index) || containsAssert(val))
        {
            return this.onError("invalid destructuring target: only names, members, indices and arrays can be assigned",firstLineCol(val))
        }
    }

    Errors.prototype["plainChain"] = function (e)
    {
        if (!e)
        {
            return false
        }
        if (_k_.in(e.type,['var','keyword','this','num','single','double']))
        {
            return true
        }
        if (e.prop)
        {
            return this.plainChain(e.prop.obj)
        }
        if (e.index)
        {
            return this.plainChain(e.index.idxee) && this.plainChain(e.index.slidx)
        }
        return false
    }

    return Errors
})()

export default Errors;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZXJyb3JzLmpzIiwic291cmNlcyI6WyIuLi8uLi9rb2RlL2tvZGUvZXJyb3JzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDTSxZQUFBO0lBQVE7SUFBYTtJQUFjOzs7QUFFeEMsVUFBRDs7YUFNSSxRQUFJOztRQUFEOztRQUVDLEtBQUMsVUFBVSxLQUFDLEtBQUssS0FBSztRQUN0QixLQUFDLFFBQVUsS0FBQyxLQUFLLEtBQUs7OztzQkFFMUIsc0JBQVMsS0FBSTs7ZUFBUSxLQUFDLEtBQUssUUFBUSxJQUFJOzs7c0JBRXZDLHNCQUFTOztRQUVMLEtBQUMsSUFBSTtlQUNMOzs7c0JBRUosa0JBQUs7Ozs7Y0FFUyxhQUFLLFlBQVcsRUFBRTs7OztZQUV6QixhQUFLOztnQ0FDWTs7O2dCQUFMO2dCQUFYLEtBQUMsSUFBSTs7OztZQUdpQixFQUFFOztZQUE1QixLQUFDLE9BQVUsRUFBRTs7WUFDYSxFQUFFOztZQUE1QixLQUFDLElBQVUsRUFBRTs7WUFDYSxFQUFFOztZQUE1QixLQUFDLFVBQVUsRUFBRTs7NkJBRUcsT0FBTyxPQUFPOzs7WUFBbkI7WUFBWCxLQUFDLElBQUk7Ozs7c0JBRVQscUJBQVE7O1lBRVMsVUFBVixFQUFFLG1CQUFzQixFQUFFOzttQkFDekIsS0FBQyxRQUFRLG1DQUFtQzs7OztzQkFFcEQsa0JBQUs7O3NCQUVFLEVBQUUsZUFBRixFQUFFLEtBQU0sbUJBQWEsS0FBSzs7WUFDekIsS0FBQyxzREFBcUQsRUFBRSxlQUFGLEVBQUUsS0FBTSxxQkFBUSxFQUFFOztZQUV6RSxLQUFDLEtBQUssRUFBRTs7bUJBQ1AsS0FBQyxRQUFRLHVCQUF1QixhQUFhLEVBQUU7Ozs7c0JBRXZELG1CQUFNOzs7O2FBRXFCLHFCQUFBLEVBQUcsNkJBQVcsU0FBUyxrQ0FBUSxRQUFZLEVBQUUsVUFBVTs7WUFBOUUsSUFBSSxFQUFFLFVBQVU7O2dCQUNoQixZQUFBLEVBQUcsc0JBQVEsU0FBVSxPQUFPLEVBQUUsVUFBUzs7O3NCQUUzQyxxQkFBUTs7Ozs0QkFFTzthQUFMOztZQUFGO1lBQ0EsUUFBUSxNQUFLLEtBQUssU0FBTztnQkFDckIsRUFBRSxXQUFlLFNBQ2pCLEVBQUUsU0FBUSxXQUFlLFNBQVMsTUFBSyxLQUFLLEtBQUssSUFBRSxHQUFHLFNBQVE7O2dCQUMxRCxLQUFDLFFBQVEsK0RBQW9ELEVBQUUsaUJBQUYsRUFBRSxPQUFRLHVDQUFPOzs7OztzQkFFOUYscUJBQVE7Ozs7NEJBRUssRUFBRTs7O1lBQVA7Z0JBQ0csRUFBRTs7Z0JBQVMsS0FBQyxRQUFRLGdEQUFnRCxFQUFFLE9BQU87Ozs7O3NCQUV4Rix3QkFBVzs7WUFFSixHQUFHLFNBQVMsU0FBUSxVQUFVLEdBQUcsY0FBSCxHQUFHLElBQUssMkJBQWEsR0FBRyxjQUFILEdBQUcsSUFBSzs7bUJBQzFELEtBQUMsUUFBUSw0REFBMkQsSUFBSSxHQUFHOzs7O3NCQUVuRixxQkFBUTs7OztRQUVKLElBQUksR0FBRyxTQUFTO1lBRWIsTUFBSyxRQUFRLEdBQUcsY0FBSCxHQUFHLElBQUs7O2dDQUNXLEdBQUcsSUFBSSxNQUFNOzs7Z0JBQXBCO2dCQUF4QixLQUFDLGVBQWU7Ozs7YUFHWCxFQUFFLFNBQVMsZUFBUSxHQUFNLEtBQUssS0FBSyxLQUFLOzs7O1lBQzVDLE1BQUssT0FBUSxlQUFlLEdBQUc7Ozs7WUFFakMsY0FBYyxHQUFHLFNBQWEsS0FBQyxXQUFXLEdBQUcsSUFBSSxNQUFNOzttQkFDdEQsS0FBQyxRQUFRLGdGQUFnRixhQUFhLEdBQUc7Ozs7c0JBRWpILDZCQUFnQjs7OzttQkFFUCxJQUFJLE1BQVMsTUFBTTs7OztZQUVyQixJQUFJOztnQ0FDd0IsSUFBSSxNQUFNOzs7Z0JBQWY7Z0JBQXRCLEtBQUMsZUFBZTs7OztZQUdqQixjQUFjOztZQUNiLEtBQUMsUUFBUSw4Q0FBOEMsYUFBYTs7Y0FFaEUsSUFBSSxRQUFRLElBQUksVUFBVSxlQUFlOzttQkFDN0MsS0FBQyxRQUFRLHdGQUF3RixhQUFhOzs7O3NCQUV0SCx5QkFBWTs7YUFFTzs7bUJBQWI7O21CQUNTLEVBQUUsTUFBUyxNQUFNLFVBQVUsT0FBTyxNQUFNLFNBQVM7O21CQUExRDs7WUFDMEIsRUFBRTs7bUJBQTVCLEtBQUMsV0FBVyxFQUFFLEtBQUs7O1lBQzBDLEVBQUU7O21CQUEvRCxLQUFDLFdBQVcsRUFBRSxNQUFNLFVBQVcsS0FBQyxXQUFXLEVBQUUsTUFBTTs7ZUFDckQ7OztXQXRHUDs7O2VBd0dNIn0=
