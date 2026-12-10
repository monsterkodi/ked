var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

var codemsg, errmsg, kc, kcx, kdd, kde

import kode from "../kode.js"


kde = function ()
{
    return new kode({header:false})
}

kdd = function ()
{
    return new kode({header:false,debug:true,verbose:true})
}

kcx = function (c, f)
{
    var i, k

    k = kde().compile(c,f)
    if (k.startsWith('var _k_'))
    {
        k = k.slice(k.indexOf('\n') + 2)
    }
    if (k.startsWith('var '))
    {
        k = k.slice(k.indexOf('\n') + 2)
    }
    i = k.indexOf('\n//# source')
    if (i >= 0)
    {
        k = k.slice(0,i)
    }
    return k
}

kc = function (c, f)
{
    try
    {
        return kcx(c,f)
    }
    catch (err)
    {
        return String(err)
    }
}

errmsg = function (c)
{
    try
    {
        kcx(c,'err.kode')
        return ''
    }
    catch (err)
    {
        return String(err)
    }
}

codemsg = function (code, msg)
{
    var m

    m = errmsg(code)
    if (_k_.in(msg,m))
    {
        return compare(true,true)
    }
    else
    {
        return compare(msg,m)
    }
}
export default {
    ast:function (c, p)
    {
        return kde().astr(c,false)
    },
    errmsg:errmsg,
    codemsg:codemsg,
    ke:function (c)
    {
        try
        {
            return kde().eval(c)
        }
        catch (err)
        {
            console.log(c)
            console.log(err)
        }
    },
    kc:kc,
    kcx:kcx,
    kd:function (c, f)
    {
        var k
    
        k = kdd().compile(c,f)
        if (k.startsWith('// monsterkodi/kode'))
        {
            k = k.slice(k.indexOf('\n') + 2)
        }
        if (k.startsWith('var _k_'))
        {
            k = k.slice(k.indexOf('\n') + 2)
        }
        if (k.startsWith('var '))
        {
            k = k.slice(k.indexOf('\n') + 2)
        }
        return k
    },
    kf:function (c, f)
    {
        try
        {
            kde().compile(c,f)
            return false
        }
        catch (err)
        {
            return true
        }
    }
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidXRpbHMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva29kZS90ZXN0L3V0aWxzLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDTyxXQUFBOzs7QUFFUDs7ZUFBYSxNQUFLLE9BQU87OztBQUN6Qjs7ZUFBYSxNQUFLLE9BQU8sTUFBTSxNQUFNLEtBQUssUUFBUTs7O0FBQ2xELGdCQUFNLEdBQUU7Ozs7SUFFSixJQUFJLE1BQU0sUUFBUSxFQUFFO1FBQ2pCLEVBQUUsV0FBVzs7UUFBWSxJQUFJLFFBQUUsRUFBRSxRQUFRLFFBQU07O1FBQy9DLEVBQUUsV0FBVzs7UUFBWSxJQUFJLFFBQUUsRUFBRSxRQUFRLFFBQU07O0lBRWxELElBQUksRUFBRSxRQUFRO1FBQ1gsS0FBSzs7UUFBTyxJQUFJLEVBQUUsTUFBTSxFQUFHOztXQUU5Qjs7O0FBRUosZUFBSyxHQUFFOzs7O2VBR0MsSUFBSSxFQUFFOztXQUNKOztlQUNGLE9BQU87Ozs7QUFFZixtQkFBUzs7OztRQUdELElBQUksRUFBRTtlQUNOOztXQUNFOztlQUNGLE9BQU87Ozs7QUFFZixvQkFBVSxNQUFLOzs7O0lBRVgsSUFBSSxPQUFPO2VBQ1IsSUFBTzs7ZUFDRCxRQUFMLEtBQU87Ozs7ZUFFSCxRQUFKLElBQU07Ozs7SUFJVixjQUFLLEdBQUU7O2VBQUssTUFBTSxLQUFLLEVBQUU7O0lBRXpCLE9BQVM7SUFDVCxRQUFTO0lBRVQsYUFBSTs7OzttQkFFSSxNQUFNLEtBQUs7O2VBQ1Q7O1lBQ0YsWUFBSTtZQUNKLFlBQUk7OztJQUVaLEdBQUs7SUFDTCxJQUFLO0lBRUwsYUFBSSxHQUFFOzs7O1FBQ0YsSUFBSSxNQUFNLFFBQVEsRUFBRTtZQUNqQixFQUFFLFdBQVc7O1lBQXdCLElBQUksUUFBRSxFQUFFLFFBQVEsUUFBTTs7WUFDM0QsRUFBRSxXQUFXOztZQUF3QixJQUFJLFFBQUUsRUFBRSxRQUFRLFFBQU07O1lBQzNELEVBQUUsV0FBVzs7WUFBd0IsSUFBSSxRQUFFLEVBQUUsUUFBUSxRQUFNOztlQUM5RDs7SUFFSixhQUFJLEdBQUU7Ozs7WUFHRSxNQUFNLFFBQVEsRUFBRTttQkFDZDs7ZUFDQTs7bUJBQ0EifQ==
