var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, isStr: function (o) {return typeof o === 'string' || o instanceof String}, isNum: function (o) {return !isNaN(o) && !isNaN(parseFloat(o)) && (isFinite(o) || o === Infinity || o === -Infinity)}, trim: function (s,c=' ') {return _k_.ltrim(_k_.rtrim(s,c),c)}, ltrim: function (s,c=' ') { while (_k_.in(s[0],c)) { s = s.slice(1) } return s}, rtrim: function (s,c=' ') {while (_k_.in(s.slice(-1)[0],c)) { s = s.slice(0, s.length - 1) } return s}}

import pepe from "./pepe.js"
import kstr from "./kstr.js"

import kode from "../kode/kode.js"


function noTrailingZeros (str)
{
    while (str.slice(-1)[0] === '0')
    {
        str = str.slice(0, -1)
    }
    if (str.slice(-1)[0] === '.')
    {
        str = str.slice(0, -1)
    }
    return str
}

function precise (str, precision)
{
    var val

    if (Math.abs(str) < precise)
    {
        return '0'
    }
    val = parseFloat(str)
    if (val < 1)
    {
        str = val.toFixed(precision)
        str = noTrailingZeros(str)
    }
    return str
}

function descience (str)
{
    var em

    if (_k_.in('e+',str))
    {
        str = BigInt(Number.parseFloat(str)).toString()
    }
    else if (_k_.in('e-',str))
    {
        em = parseInt(str.split('e-')[1])
        str = Number.parseFloat(str).toFixed(em + 2)
        str = noTrailingZeros(str)
    }
    return str
}

function pow (str)
{
    str = str.replace(/\^/g,'**')
    return str
}

function deg (str)
{
    var i, pre, splt, val

    splt = str.split('°')
    if (splt.length > 1)
    {
        val = splt[0]
        if (val[0] === '(' && val.slice(-1)[0] === ')')
        {
            str = `rad${val}` + deg(splt.slice(1).join('°'))
        }
        else
        {
            for (i = val.length - 1; i >= 0; i--)
            {
                if (!(_k_.in(val[i],'0.123456789')))
                {
                    pre = val.slice(0, typeof i === 'number' ? i+1 : Infinity)
                    val = val.slice(i + 1)
                    break
                }
            }
            pre = (pre != null ? pre : '')
            str = pre + `rad(${val})` + deg(splt.slice(1).join('°'))
        }
    }
    return str
}

function build (str)
{
    var dep, pep

    pep = pepe(str)
    if (pep.length > 1 || !(_k_.isStr(pep[0])))
    {
        dep = pepe.depepe(pep,build)
        str = dep
    }
    str = pow(str)
    str = deg(str)
    return str
}

function scooter (str, opt)
{
    var b, k, ost, precision, r, val

    if (_k_.isNum(opt))
    {
        opt = {precision:opt}
    }
    else
    {
        opt = (opt != null ? opt : {})
    }
    precision = opt.precision || 0
    ost = str
    str = str.replace(/log\(/g,'Math.log(')
    str = str.replace(/\//g,' / ')
    str = str.replace(/∡/g,'deg')
    str = str.replace(/√/g,'sqrt')
    str = str.replace(/π/g,'PI')
    str = str.replace(/ϕ/g,'PHI')
    str = str.replace(/𝒆/g,'E')
    str = str.replace(/∞/g,'Infinity')
    b = `{PI, E, sqrt, pow, exp, cos, sin, tan, acos, asin, atan} = Math
rad = d -> PI*d/180.0
deg = r -> r*180.0/PI
hex = v -> i = parseInt v; ((i<0) ? '-' : '')+'0x'+Math.abs(i).toString(16)
oct = v -> i = parseInt v; ((i<0) ? '-' : '')+'0o'+Math.abs(i).toString(8)
bin = v -> i = parseInt v; ((i<0) ? '-' : '')+'0b'+Math.abs(i).toString(2)
PHI = (1+sqrt(5))/2
`
    b += '(' + build(str) + ')'
    k = new kode
    r = k.eval(b)
    val = kstr(r)
    val = _k_.trim(val,' \n')
    val = val.replace(/Infinity/g,'∞')
    val = descience(val)
    if (precision)
    {
        val = precise(val,precision)
    }
    return val
}

scooter.near = function (a, b)
{
    return Math.abs(a - b) < 0.000000000000001
}
export default scooter;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2Nvb3Rlci5qcyIsInNvdXJjZXMiOlsiLi4vLi4va29kZS9reGsvc2Nvb3Rlci5rb2RlIl0sIm1hcHBpbmdzIjoiOztPQVFNLFdBQUE7T0FBSyxXQUFBOztPQUNDLFdBQUE7OztTQUVaLGlCQUFrQjs7V0FFSixxQkFBVzs7UUFBTSxNQUFNLFVBQUk7O1FBQzNCLHFCQUFXOztRQUFNLE1BQU0sVUFBSTs7V0FDakM7OztTQUVSLFNBQVUsS0FBSTs7OztRQUVELEtBQUssSUFBSSxPQUFPOztlQUF2Qjs7SUFDRixNQUFNLFdBQVc7UUFDZCxNQUFNOztRQUVMLE1BQU0sSUFBSSxRQUFRO1FBQ2xCLE1BQU0sZ0JBQWdCOztXQUMxQjs7O1NBRUosV0FBWTs7OztlQUVMLEtBQVE7O1FBQ1AsTUFBTSxPQUFPLE9BQU8sV0FBVyxNQUFNOztvQkFDakMsS0FBUTs7UUFDWixLQUFLLFNBQVMsSUFBSSxNQUFNLE1BQU07UUFDOUIsTUFBTSxPQUFPLFdBQVcsS0FBSyxRQUFRLEtBQUc7UUFDeEMsTUFBTSxnQkFBZ0I7O1dBQzFCOzs7U0FFSixLQUFNOztJQUtGLE1BQU0sSUFBSSxRQUFRLE1BQU87V0FDekI7OztTQUVKLEtBQU07Ozs7SUFFRixPQUFPLElBQUksTUFBTTtRQUNkLEtBQUssU0FBUzs7UUFDYixNQUFNLEtBQUs7WUFDUixJQUFJLE9BQU0sT0FBUSxxQkFBVzs7WUFDNUIsWUFBWSxRQUFRLElBQUksV0FBSyxHQUFLLEtBQUs7Ozs7aUJBRW5DLElBQUssSUFBSSxTQUFPLFFBQUc7OzZCQUNoQixJQUFJLEdBQVU7O29CQUNiLE1BQU8sVUFBSSxVQUFHLGlCQUFBO29CQUNkLE1BQU0sVUFBSSxJQUFFO29CQUNaOzs7WUFDUixPQUFBLGNBQUEsTUFBTztZQUNQLE1BQU0sYUFBYSxTQUFTLElBQUksV0FBSyxHQUFLLEtBQUs7OztXQUN2RDs7O1NBRUosT0FBUTs7OztJQUVKLE1BQU0sS0FBSztRQUVSLElBQUksU0FBUyxPQUFtQixVQUFWLElBQUk7O1FBQ3pCLE1BQU0sS0FBSyxPQUFPLElBQUs7UUFDdkIsTUFBTTs7SUFFVixNQUFNLElBQUk7SUFDVixNQUFNLElBQUk7V0FDVjs7O1NBRUosU0FBVSxLQUFJOzs7O1FBRUEsVUFBUDs7UUFDQyxPQUFNLFVBQVU7Ozs7UUFFaEIsT0FBQSxjQUFBOztJQUVKLFlBQVksSUFBSSxhQUFhO0lBRTdCLE1BQU07SUFDTixNQUFNLElBQUksUUFBUSxTQUFVO0lBRTVCLE1BQU0sSUFBSSxRQUFRLE1BQVE7SUFDMUIsTUFBTSxJQUFJLFFBQVEsS0FBTztJQUN6QixNQUFNLElBQUksUUFBUSxLQUFNO0lBQ3hCLE1BQU0sSUFBSSxRQUFRLEtBQU07SUFDeEIsTUFBTSxJQUFJLFFBQVEsS0FBTTtJQUN4QixNQUFNLElBQUksUUFBUSxNQUFPO0lBQ3pCLE1BQU0sSUFBSSxRQUFRLEtBQU07SUFFeEIsSUFBSTs7Ozs7Ozs7SUFVSixLQUFLLE1BQU0sTUFBTSxPQUFPO0lBRXhCLFFBQVE7SUFDUixJQUFJLEVBQUUsS0FBSztJQUlYLE1BQU0sS0FBSztJQUNYLGVBQVcsSUFBSztJQUNoQixNQUFNLElBQUksUUFBUyxZQUFhO0lBRWhDLE1BQU0sVUFBVTtRQUNnQjs7UUFBaEMsTUFBTSxRQUFRLElBQUs7O1dBQ25COzs7QUFFSixRQUFRLGlCQUFPLEdBQUU7O1dBQUssS0FBSyxJQUFJLElBQUUsS0FBSzs7ZUFFL0IifQ==
