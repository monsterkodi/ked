var _k_ = {list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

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

    Errors.prototype["step"] = function (step)
    {
        if (this.zero(step))
        {
            return this.onError("'by' step can't be 0",firstLineCol(step))
        }
    }

    Errors.prototype["zero"] = function (e)
    {
        var _24_43_

        if ((e != null ? (_24_43_=e.operation) != null ? _24_43_.operator.text : undefined : undefined) === '-' && !e.operation.lhs)
        {
            e = e.operation.rhs
        }
        return (e != null ? e.type : undefined) === 'num' && Number(e.text) === 0
    }

    Errors.prototype["params"] = function (args)
    {
        var a, atEnd, i, _33_96_

        var list = _k_.list(args)
        for (i = 0; i < list.length; i++)
        {
            a = list[i]
            atEnd = i === args.length - 1
            if (a.spread && !atEnd || a.text === '...' && (!atEnd || i === 0 || args[i - 1].type !== 'var'))
            {
                this.onError("rest parameters are written (a b…) -> and go last",((_33_96_=(a.spread != null ? a.spread.dots : undefined)) != null ? _33_96_ : a))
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

    Errors.prototype["isType"] = function (op)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZXJyb3JzLmpzIiwic291cmNlcyI6WyIuLi8uLi9rb2RlL2tvZGUvZXJyb3JzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDTSxZQUFBO0lBQVE7SUFBYTtJQUFjOzs7QUFFeEMsVUFBRDs7YUFNSSxRQUFJOztRQUFEOztRQUVDLEtBQUMsVUFBVSxLQUFDLEtBQUssS0FBSztRQUN0QixLQUFDLFFBQVUsS0FBQyxLQUFLLEtBQUs7OztzQkFFMUIsc0JBQVMsS0FBSTs7ZUFBUSxLQUFDLEtBQUssUUFBUSxJQUFJOzs7c0JBRXZDLG1CQUFNOztZQUVDLEtBQUMsS0FBSzs7bUJBQ0wsS0FBQyxRQUFRLHVCQUF1QixhQUFhOzs7O3NCQUVyRCxtQkFBTTs7OzthQUVxQixxQkFBQSxFQUFHLDZCQUFXLFNBQVMsa0NBQVEsUUFBWSxFQUFFLFVBQVU7O1lBQTlFLElBQUksRUFBRSxVQUFVOztnQkFDaEIsWUFBQSxFQUFHLHNCQUFRLFNBQVUsT0FBTyxFQUFFLFVBQVM7OztzQkFFM0MscUJBQVE7Ozs7NEJBRU87YUFBTDs7WUFBRjtZQUNBLFFBQVEsTUFBSyxLQUFLLFNBQU87Z0JBQ3JCLEVBQUUsV0FBZSxTQUNqQixFQUFFLFNBQVEsV0FBZSxTQUFTLE1BQUssS0FBSyxLQUFLLElBQUUsR0FBRyxTQUFROztnQkFDMUQsS0FBQyxRQUFRLCtEQUFvRCxFQUFFLGlCQUFGLEVBQUUsT0FBUSx1Q0FBTzs7Ozs7c0JBRTlGLHFCQUFROzs7OzRCQUVLLEVBQUU7OztZQUFQO2dCQUNHLEVBQUU7O2dCQUFTLEtBQUMsUUFBUSxnREFBZ0QsRUFBRSxPQUFPOzs7OztzQkFFeEYscUJBQVE7O1lBRUQsR0FBRyxTQUFTLFNBQVEsVUFBVSxHQUFHLGNBQUgsR0FBRyxJQUFLLDJCQUFhLEdBQUcsY0FBSCxHQUFHLElBQUs7O21CQUMxRCxLQUFDLFFBQVEsNERBQTJELElBQUksR0FBRzs7OztzQkFFbkYscUJBQVE7Ozs7UUFFSixJQUFJLEdBQUcsU0FBUztZQUViLE1BQUssUUFBUSxHQUFHLGNBQUgsR0FBRyxJQUFLOztnQ0FDVyxHQUFHLElBQUksTUFBTTs7O2dCQUFwQjtnQkFBeEIsS0FBQyxlQUFlOzs7O2FBR1gsRUFBRSxTQUFTLGVBQVEsR0FBTSxLQUFLLEtBQUssS0FBSzs7OztZQUM1QyxNQUFLLE9BQVEsZUFBZSxHQUFHOzs7O1lBRWpDLGNBQWMsR0FBRyxTQUFhLEtBQUMsV0FBVyxHQUFHLElBQUksTUFBTTs7bUJBQ3RELEtBQUMsUUFBUSxnRkFBZ0YsYUFBYSxHQUFHOzs7O3NCQUVqSCw2QkFBZ0I7Ozs7bUJBRVAsSUFBSSxNQUFTLE1BQU07Ozs7WUFFckIsSUFBSTs7Z0NBQ3dCLElBQUksTUFBTTs7O2dCQUFmO2dCQUF0QixLQUFDLGVBQWU7Ozs7WUFHakIsY0FBYzs7WUFDYixLQUFDLFFBQVEsOENBQThDLGFBQWE7O2NBRWhFLElBQUksUUFBUSxJQUFJLFVBQVUsZUFBZTs7bUJBQzdDLEtBQUMsUUFBUSx3RkFBd0YsYUFBYTs7OztzQkFFdEgseUJBQVk7O2FBRU87O21CQUFiOzttQkFDUyxFQUFFLE1BQVMsTUFBTSxVQUFVLE9BQU8sTUFBTSxTQUFTOzttQkFBMUQ7O1lBQzBCLEVBQUU7O21CQUE1QixLQUFDLFdBQVcsRUFBRSxLQUFLOztZQUMwQyxFQUFFOzttQkFBL0QsS0FBQyxXQUFXLEVBQUUsTUFBTSxVQUFXLEtBQUMsV0FBVyxFQUFFLE1BQU07O2VBQ3JEOzs7V0EzRVA7OztlQTZFTSJ9
