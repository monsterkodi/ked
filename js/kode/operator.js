var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}};_k_.g3=_k_.k.F256(_k_.k.g(3));_k_.b6=_k_.k.F256(_k_.k.b(6));_k_.w2=_k_.k.F256(_k_.k.w(2));_k_.w3=_k_.k.F256(_k_.k.w(3));_k_.w4=_k_.k.F256(_k_.k.w(4))

var assign, Operator

import print from "./print.js"


function precedence (o)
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
        case '◯':
        case 'await':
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
        var e, _52_19_

        if ((tl != null ? (_52_19_=tl.exps) != null ? _52_19_.length : undefined : undefined))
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
        var newlhs, newop, op, rhs, _103_41_, _103_52_, _103_62_, _109_32_, _109_43_

        op = e.operation || e.qmrkcolon
        if (precedence(e) < precedence(op.rhs))
        {
            if (op.operator.text === 'not' && _k_.in(((op.rhs != null ? op.rhs.incond : undefined) || ((_103_41_=op.rhs) != null ? (_103_52_=_103_41_.operation) != null ? (_103_62_=_103_52_.operator) != null ? _103_62_.text : undefined : undefined : undefined)),assign))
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
            if (_k_.in(((_109_32_=e.operation.rhs) != null ? (_109_43_=_109_32_.operation) != null ? _109_43_.operator.text : undefined : undefined),assign))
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
        var rndr, s, _172_50_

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
        s += ' ' + ((_172_50_=rndr((chain.slice(-1)[0].operation != null ? chain.slice(-1)[0].operation.rhs : undefined))) != null ? _172_50_ : '...')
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoib3BlcmF0b3IuanMiLCJzb3VyY2VzIjpbIi4uLy4uL2tvZGUva29kZS9vcGVyYXRvci5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7O09BQ00sWUFBQTs7O1NBSU4sWUFBYTs7OztTQUVJLFlBQUEsRUFBRzs7ZUFBVDs7SUFFUCxLQUFJLHFCQUFBLEVBQUcsNkJBQVcsU0FBUztlQUVmLEdBQU0sSUFBSSxVQUFhLEVBQUUsVUFBVTs7ZUFBeEM7O1lBRUE7O2FBRUg7bUJBQTRDOzthQUM1QzthQUFPO2FBQ1A7YUFBSzthQUFTO21CQUErQjs7YUFDN0M7YUFBTzthQUNQO2FBQU07YUFBUzthQUFRO2FBQVE7YUFDL0I7YUFBSTttQkFBeUM7O2FBQzdDO2FBQUk7YUFBSTttQkFBcUM7O2FBQzdDO2FBQUk7bUJBQXlDOzthQUM3QzthQUFLO2FBQUs7bUJBQW1DOzthQUM3QzthQUFJO2FBQUs7YUFBSTthQUNiO2FBQUs7YUFBSzttQkFBbUM7O2FBQzdDO21CQUE2Qzs7YUFDN0M7bUJBQTZDOzthQUM3QzttQkFBNkM7O2FBQzdDO21CQUE0Qzs7YUFDNUM7bUJBQTRDOzthQUM1QzthQUFJO21CQUF3Qzs7YUFDNUM7bUJBQTRDOzthQUM1QzthQUFLO2FBQUs7YUFBSzthQUFLO2FBQUs7YUFBSzthQUFLO21CQUFTOzthQUM1QzthQUFNO2FBQU07YUFBTzthQUFNO2FBQU07bUJBQWE7OzttQkFDQTs7OztBQUVwRCxVQUFVLElBQUcsS0FBSSxLQUFJLEtBQUksS0FBSSxLQUFJLEtBQUksS0FBSSxLQUFJLE1BQUs7O0FBRWpELFlBQUQ7O2FBS0ksVUFBSTs7UUFBRDs7UUFFQyxLQUFDLFVBQVUsS0FBQyxLQUFLLEtBQUs7UUFDdEIsS0FBQyxRQUFVLEtBQUMsS0FBSyxLQUFLOzs7d0JBRTFCLHNCQUFTOzs7O2FBRUYsc0JBQUEsR0FBSSx3QkFBTTs7Z0NBQ08sR0FBRzs7O2dCQUFSO2dCQUFYLEtBQUMsSUFBSTs7O2VBQ1Q7Ozt3QkFFSixrQkFBSzs7OzthQUdPOzs7O2lCQUNKLEVBQUU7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
