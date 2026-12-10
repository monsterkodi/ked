var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}};_k_.g3=_k_.k.F256(_k_.k.g(3));_k_.b6=_k_.k.F256(_k_.k.b(6));_k_.w2=_k_.k.F256(_k_.k.w(2));_k_.w3=_k_.k.F256(_k_.k.w(3));_k_.w4=_k_.k.F256(_k_.k.w(4))

var assign, Operator, precedence

import print from "./print.js"


precedence = function (o)
{
    var t, _10_20_

    if ((o != null ? o.qmrkcolon : undefined))
    {
        return 12
    }
    t = (o != null ? (_10_20_=o.operation) != null ? _10_20_.operator.text : undefined : undefined)
    if (_k_.in(t,['+','-']) && !o.operation.lhs)
    {
        return 1
    }
    switch (t)
    {
        case 'new':
            return -1

        case 'last':
        case 'first':
        case 'is':
        case 'equals':
        case 'noon':
            return 0

        case 'copy':
        case 'clone':
        case 'not':
        case 'delete':
        case 'empty':
        case 'valid':
        case '~':
            return 1

        case '*':
        case '/':
        case '%':
            return 2

        case '+':
        case '-':
            return 3

        case '<<':
        case '>>':
        case '>>>':
            return 4

        case '<':
        case '<=':
        case '>':
        case '>=':
        case '==':
        case '!=':
        case 'eql':
            return 5

        case '&':
            return 7

        case '^':
            return 8

        case '|':
            return 9

        case 'and':
            return 10

        case 'or':
            return 11

        case '?':
        case '?:':
            return 12

        case '=':
            return 13

        case '+=':
        case '-=':
        case '*=':
        case '/=':
        case '%=':
        case '&=':
        case '^=':
        case '|=':
            return 14

        case '<<=':
        case '>>=':
        case '>>>=':
        case '&&=':
        case '||=':
        case '?=':
            return 15

        default:
            return Infinity
    }

}
assign = ['=','+=','-=','*=','/=','%=','^=','&=','|=','&&=','||=']

Operator = (function ()
{
    function Operator (kode)
    {
        this.kode = kode
    
        this.verbose = this.kode.args.verbose
        this.debug = this.kode.args.debug
    }

    Operator.prototype["collect"] = function (tl)
    {
        var e, _51_19_

        if ((tl != null ? (_51_19_=tl.exps) != null ? _51_19_.length : undefined : undefined))
        {
            var list = _k_.list(tl.exps)
            for (var _a_ = 0; _a_ < list.length; _a_++)
            {
                e = list[_a_]
                this.exp(e)
            }
        }
        return tl
    }

    Operator.prototype["exp"] = function (e)
    {
        var key, v, val

        if (!e)
        {
            return
        }
        else if (e.type)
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
        else if (e.operation)
        {
            this.op(e)
            if (e.operation)
            {
                this.kode.errors.isType(e.operation)
                this.exp(e.operation.lhs)
                return this.exp(e.operation.rhs)
            }
            else if (e.qmrkcolon)
            {
                this.exp(e.qmrkcolon.lhs)
                this.exp(e.qmrkcolon.mid)
                return this.exp(e.qmrkcolon.rhs)
            }
        }
        else if (e instanceof Object)
        {
            for (key in e)
            {
                val = e[key]
                if (val)
                {
                    this.exp(val)
                }
            }
        }
    }

    Operator.prototype["op"] = function (e)
    {
        var c, chain, i, p

        chain = [e]
        c = e.operation || e.qmrkcolon
        while ((c.rhs != null ? c.rhs.operation : undefined) || (c.rhs != null ? c.rhs.qmrkcolon : undefined))
        {
            chain.push(c.rhs)
            c = c.rhs.operation || (c.rhs != null ? c.rhs.qmrkcolon : undefined)
        }
        if (chain.length > 1)
        {
            p = chain.map(function (i)
            {
                return precedence(i)
            })
            if (this.debug)
            {
                this.logChain(chain,p)
            }
            for (i = 1; i < p.length; i++)
            {
                if (p[i] > p[i - 1])
                {
                    this.fixPrec(e)
                    break
                }
            }
        }
    }

    Operator.prototype["fixPrec"] = function (e)
    {
        var newlhs, newop, op, rhs, _102_41_, _102_52_, _102_62_, _108_32_, _108_43_

        op = e.operation || e.qmrkcolon
        if (precedence(e) < precedence(op.rhs))
        {
            if (op.operator.text === 'not' && _k_.in(((op.rhs != null ? op.rhs.incond : undefined) || ((_102_41_=op.rhs) != null ? (_102_52_=_102_41_.operation) != null ? (_102_62_=_102_52_.operator) != null ? _102_62_.text : undefined : undefined : undefined)),assign))
            {
                return
            }
            if (_k_.in(op.operator.text,assign))
            {
                return
            }
            if (op.rhs.operation && !op.rhs.operation.lhs)
            {
                return
            }
            if (_k_.in(((_108_32_=e.operation.rhs) != null ? (_108_43_=_108_32_.operation) != null ? _108_43_.operator.text : undefined : undefined),assign))
            {
                return
            }
            this.verb('swap',precedence(e),precedence(op.rhs))
            if (this.debug)
            {
                print.ast('before swap',e)
            }
            if (op.rhs.qmrkcolon)
            {
                newlhs = {operation:{lhs:op.lhs,operator:op.operator,rhs:op.rhs.qmrkcolon.lhs}}
                newop = {lhs:newlhs,qmrk:op.rhs.qmrkcolon.qmrk,mid:op.rhs.qmrkcolon.mid,colon:op.rhs.qmrkcolon.colon,rhs:op.rhs.qmrkcolon.rhs}
                delete e.operation
                e.qmrkcolon = newop
            }
            else
            {
                newlhs = {operation:{lhs:op.lhs,operator:op.operator,rhs:op.rhs.operation.lhs}}
                newop = {lhs:newlhs,operator:op.rhs.operation.operator,rhs:op.rhs.operation.rhs}
                e.operation = newop
                if ((e.operation.rhs != null ? e.operation.rhs.operation : undefined) || (e.operation.rhs != null ? e.operation.rhs.qmrkcolon : undefined))
                {
                    this.op(e.operation.rhs)
                }
                rhs = e.operation.rhs
                if (((rhs != null ? rhs.operation : undefined) || (rhs != null ? rhs.qmrkcolon : undefined)) && precedence(e) < precedence(rhs))
                {
                    this.fixPrec(e)
                }
            }
            if (this.debug)
            {
                return print.ast('after swap2',e)
            }
        }
        else
        {
            if ((op.rhs != null ? op.rhs.operation : undefined) || (op.rhs != null ? op.rhs.qmrkcolon : undefined))
            {
                this.op(op.rhs)
            }
            if (precedence(e) < precedence(op.rhs))
            {
                return this.fixPrec(e)
            }
        }
    }

    Operator.prototype["logChain"] = function (chain, p)
    {
        var rndr, s, _171_50_

        s = ''
        rndr = (function (n)
        {
            try
            {
                return _k_.w2(this.kode.renderer.plain,this.kode.renderer.node(n))
            }
            catch (e)
            {
                return print.noon(e,n)
            }
        }).bind(this)
        s += chain.map((function (i)
        {
            if (i.operation)
            {
                return rndr(i.operation.lhs) + ' ' + _k_.w3(i.operation.operator.text) + ' ' + _k_.b6(precedence(i))
            }
            else
            {
                return rndr(i.qmrkcolon.lhs) + ' ? ' + rndr(i.qmrkcolon.mid) + ' '
            }
        }).bind(this)).join(' ')
        s += ' ' + ((_171_50_=rndr((chain.slice(-1)[0].operation != null ? chain.slice(-1)[0].operation.rhs : undefined))) != null ? _171_50_ : '...')
        if (this.debug)
        {
            console.log(_k_.w4('▪'),s,_k_.g3(p))
        }
    }

    Operator.prototype["verb"] = function (...args)
    {
        if (this.debug)
        {
            return console.log(...args)
        }
    }

    return Operator
})()

export default Operator;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoib3BlcmF0b3IuanMiLCJzb3VyY2VzIjpbIi4uLy4uL2tvZGUva29kZS9vcGVyYXRvci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ00sWUFBQTs7O0FBSU4sdUJBQWE7Ozs7U0FFSSxZQUFBLEVBQUc7O2VBQVQ7O0lBRVAsS0FBSSxxQkFBQSxFQUFHLDZCQUFXLFNBQVM7ZUFFZixHQUFNLElBQUksVUFBYSxFQUFFLFVBQVU7O2VBQXhDOztZQUVBOzthQUVIO21CQUE0Qzs7YUFDNUM7YUFBTzthQUNQO2FBQUs7YUFBUzttQkFBK0I7O2FBQzdDO2FBQU87YUFDUDthQUFNO2FBQVM7YUFBUTthQUFRO21CQUFjOzthQUM3QzthQUFJO2FBQUk7bUJBQXFDOzthQUM3QzthQUFJO21CQUF5Qzs7YUFDN0M7YUFBSzthQUFLO21CQUFtQzs7YUFDN0M7YUFBSTthQUFLO2FBQUk7YUFDYjthQUFLO2FBQUs7bUJBQW1DOzthQUM3QzttQkFBNkM7O2FBQzdDO21CQUE2Qzs7YUFDN0M7bUJBQTZDOzthQUM3QzttQkFBNEM7O2FBQzVDO21CQUE0Qzs7YUFDNUM7YUFBSTttQkFBd0M7O2FBQzVDO21CQUE0Qzs7YUFDNUM7YUFBSzthQUFLO2FBQUs7YUFBSzthQUFLO2FBQUs7YUFBSzttQkFBUzs7YUFDNUM7YUFBTTthQUFNO2FBQU87YUFBTTthQUFNO21CQUFhOzs7bUJBQ0E7Ozs7QUFFcEQsVUFBVSxJQUFHLEtBQUksS0FBSSxLQUFJLEtBQUksS0FBSSxLQUFJLEtBQUksS0FBSSxNQUFLOztBQUVqRCxZQUFEOzthQUtJLFVBQUk7O1FBQUQ7O1FBRUMsS0FBQyxVQUFVLEtBQUMsS0FBSyxLQUFLO1FBQ3RCLEtBQUMsUUFBVSxLQUFDLEtBQUssS0FBSzs7O3dCQUUxQixzQkFBUzs7OzthQUVGLHNCQUFBLEdBQUksd0JBQU07O2dDQUNPLEdBQUc7OztnQkFBUjtnQkFBWCxLQUFDLElBQUk7OztlQUNUOzs7d0JBRUosa0JBQUs7Ozs7YUFHTzs7OztpQkFDSixFQUFFOzs7O2lCQUNGLGFBQUs7O2dCQUE4QixFQUFFOztvQ0FBUDs7O29CQUFMO29CQUFYLEtBQUMsSUFBSTs7OztpQkFDbkIsRUFBRTs7WUFDRSxLQUFDLEdBQUc7Z0JBQ0QsRUFBRTs7Z0JBQ0QsS0FBQyxLQUFLLE9BQU8sT0FBTyxFQUFFO2dCQUN0QixLQUFDLElBQUksRUFBRSxVQUFVO3VCQUNqQixLQUFDLElBQUksRUFBRSxVQUFVOztxQkFDYixFQUFFOztnQkFDTixLQUFDLElBQUksRUFBRSxVQUFVO2dCQUNqQixLQUFDLElBQUksRUFBRSxVQUFVO3VCQUNqQixLQUFDLElBQUksRUFBRSxVQUFVOzs7aUJBQ3pCLGFBQUs7O2lCQUNHLE9BQVc7O2dCQUFQLE1BQU87b0JBQ0M7O29CQUFaLEtBQUMsSUFBSTs7Ozs7O3dCQUVyQixpQkFBSTs7OztRQUVBLFNBQVM7UUFFVCxJQUFJLEVBQUUsYUFBYSxFQUFFO2dCQUNmLEVBQUUsY0FBRixFQUFFLElBQUssMkJBQWEsRUFBRSxjQUFGLEVBQUUsSUFBSzs7WUFDN0IsTUFBTSxLQUFLLEVBQUU7WUFDYixJQUFJLEVBQUUsSUFBSSxjQUFhLEVBQUUsY0FBRixFQUFFLElBQUs7O1lBRS9CLE1BQU0sU0FBUzs7WUFFZCxJQUFJLE1BQU0sY0FBSzs7dUJBQU0sV0FBVzs7Z0JBRVYsS0FBQzs7Z0JBQXZCLEtBQUMsU0FBUyxNQUFNOztpQkFFWixJQUFLLE9BQUksRUFBRTs7b0JBQ1IsRUFBRSxLQUFLLEVBQUUsSUFBRTs7b0JBQ1YsS0FBQyxRQUFRO29CQUNUOzs7Ozs7d0JBRWhCLHNCQUFTOzs7O1FBRUwsS0FBSyxFQUFFLGFBQWEsRUFBRTtZQUVuQixXQUFXLEtBQUssV0FBVyxHQUFHOztnQkFFeEIsR0FBRyxTQUFTLFNBQVEsa0JBQ3BCLEdBQUcsY0FBSCxHQUFHLElBQUssa0NBQVUsR0FBRyxrQ0FBSyx3Q0FBVyw2QkFBVSwyQ0FBUzs7Ozt1QkFFeEQsR0FBRyxTQUFTLEtBQVE7Ozs7Z0JBRXBCLEdBQUcsSUFBSSxjQUFrQixHQUFHLElBQUksVUFBVTs7OztrQ0FFMUMsRUFBRSxVQUFVLGtDQUFLLDhCQUFXLFNBQVMsOEJBQVE7Ozs7WUFFbEQsS0FBQyxLQUFLLE9BQU8sV0FBVyxHQUFJLFdBQVcsR0FBRztnQkFDYixLQUFDOztnQkFBOUIsTUFBTSxJQUFJLGNBQWM7O2dCQUVyQixHQUFHLElBQUk7O2dCQUVOLFVBQ0ksV0FDSSxJQUFZLEdBQUcsSUFDZixTQUFZLEdBQUcsU0FDZixJQUFZLEdBQUcsSUFBSSxVQUFVO2dCQUVyQyxTQUNJLElBQVksT0FDWixLQUFZLEdBQUcsSUFBSSxVQUFVLEtBQzdCLElBQVksR0FBRyxJQUFJLFVBQVUsSUFDN0IsTUFBWSxHQUFHLElBQUksVUFBVSxNQUM3QixJQUFZLEdBQUcsSUFBSSxVQUFVO3VCQUUxQixFQUFFO2dCQUNULEVBQUUsWUFBWTs7OztnQkFFZCxVQUNJLFdBQ0ksSUFBWSxHQUFHLElBQ2YsU0FBWSxHQUFHLFNBQ2YsSUFBWSxHQUFHLElBQUksVUFBVTtnQkFFckMsU0FDSSxJQUFLLE9BQ0wsU0FBVSxHQUFHLElBQUksVUFBVSxTQUMzQixJQUFVLEdBQUcsSUFBSSxVQUFVO2dCQUUvQixFQUFFLFlBQVk7cUJBRVMsRUFBRSxVQUFVLGNBQVosRUFBRSxVQUFVLElBQUssMkJBQWEsRUFBRSxVQUFVLGNBQVosRUFBRSxVQUFVLElBQUs7O29CQUF0RSxLQUFDLEdBQUcsRUFBRSxVQUFVOztnQkFFaEIsTUFBTSxFQUFFLFVBQVU7c0JBQ2QsY0FBQSxJQUFLLDJCQUFhLGNBQUEsSUFBSywyQkFBZSxXQUFXLEtBQUssV0FBVzs7b0JBQ2pFLEtBQUMsUUFBUTs7O2dCQUVZLEtBQUM7O3VCQUE5QixNQUFNLElBQUksY0FBYzs7Ozs7aUJBR1YsR0FBRyxjQUFILEdBQUcsSUFBSywyQkFBYSxHQUFHLGNBQUgsR0FBRyxJQUFLOztnQkFBM0MsS0FBQyxHQUFHLEdBQUc7O2dCQUNKLFdBQVcsS0FBSyxXQUFXLEdBQUc7O3VCQUM3QixLQUFDLFFBQVE7Ozs7O3dCQUVyQix1QkFBVSxPQUFNOzs7O1FBRVosSUFBSTtRQUNKLGtCQUFROzs7O3VCQUVBLE9BQUcsS0FBQyxLQUFLLFNBQVMsTUFBTSxLQUFDLEtBQUssU0FBUyxLQUFLOzttQkFDMUM7O3VCQUNGLE1BQU0sS0FBSyxFQUFHOzs7UUFDdEIsS0FBSyxNQUFNLGVBQUs7O2dCQUNMLEVBQUU7O3VCQUNELEtBQUssRUFBRSxVQUFVLE9BQU8sTUFBTSxPQUFHLEVBQUUsVUFBVSxTQUFTLFFBQVEsTUFBTSxPQUFHLFdBQVc7Ozs7dUJBRWxGLEtBQUssRUFBRSxVQUFVLE9BQU8sUUFBUSxLQUFLLEVBQUUsVUFBVSxPQUFPOzt1QkFDOUQsS0FBSztRQUNYLEtBQUssaUJBQU0sTUFBSyxtQkFBVSxvQkFBVixtQkFBVSxVQUFXLHdDQUFPO1lBQ3JCLEtBQUM7O1lBQXhCLFlBQUksT0FBRyxLQUFLLEVBQUUsT0FBRzs7Ozt3QkFFckIsc0JBQU07O1lBQThCLEtBQUM7O21CQUF0QixRQUFRLE9BQUk7Ozs7V0F2STlCOzs7ZUF5SU0ifQ==
