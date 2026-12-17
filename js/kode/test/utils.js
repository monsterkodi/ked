var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}}

import kode from "../kode.js"


function kde ()
{
    return new kode({header:false})
}

function kdd ()
{
    return new kode({header:false,debug:true,verbose:true})
}

function kcx (c, f)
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

function kc (c, f)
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

function errmsg (c)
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

function codemsg (code, msg)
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

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidXRpbHMuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL2tvZGUva29kZS90ZXN0L3V0aWxzLmtvZGUiXSwibWFwcGluZ3MiOiI7O09BQ08sV0FBQTs7O1NBRVA7O2VBQWEsTUFBSyxPQUFPOzs7U0FDekI7O2VBQWEsTUFBSyxPQUFPLE1BQU0sTUFBTSxLQUFLLFFBQVE7OztTQUNsRCxLQUFNLEdBQUU7Ozs7SUFFSixJQUFJLE1BQU0sUUFBUSxFQUFFO1FBQ2pCLEVBQUUsV0FBVzs7UUFBWSxJQUFJLFFBQUUsRUFBRSxRQUFRLFFBQU07O1FBQy9DLEVBQUUsV0FBVzs7UUFBWSxJQUFJLFFBQUUsRUFBRSxRQUFRLFFBQU07O0lBRWxELElBQUksRUFBRSxRQUFRO1FBQ1gsS0FBSzs7UUFBTyxJQUFJLEVBQUUsTUFBTSxFQUFHOztXQUU5Qjs7O1NBRUosSUFBSyxHQUFFOzs7O2VBR0MsSUFBSSxFQUFFOztXQUNKOztlQUNGLE9BQU87Ozs7U0FFZixRQUFTOzs7O1FBR0QsSUFBSSxFQUFFO2VBQ047O1dBQ0U7O2VBQ0YsT0FBTzs7OztTQUVmLFNBQVUsTUFBSzs7OztJQUVYLElBQUksT0FBTztlQUNSLElBQU87O2VBQ0QsUUFBTCxLQUFPOzs7O2VBRUgsUUFBSixJQUFNOzs7O0lBSVYsY0FBSyxHQUFFOztlQUFLLE1BQU0sS0FBSyxFQUFFOztJQUV6QixPQUFTO0lBQ1QsUUFBUztJQUVULGFBQUk7Ozs7bUJBRUksTUFBTSxLQUFLOztlQUNUOztZQUNGLFlBQUk7WUFDSixZQUFJOzs7SUFFWixHQUFLO0lBQ0wsSUFBSztJQUVMLGFBQUksR0FBRTs7OztRQUNGLElBQUksTUFBTSxRQUFRLEVBQUU7WUFDakIsRUFBRSxXQUFXOztZQUF3QixJQUFJLFFBQUUsRUFBRSxRQUFRLFFBQU07O1lBQzNELEVBQUUsV0FBVzs7WUFBd0IsSUFBSSxRQUFFLEVBQUUsUUFBUSxRQUFNOztZQUMzRCxFQUFFLFdBQVc7O1lBQXdCLElBQUksUUFBRSxFQUFFLFFBQVEsUUFBTTs7ZUFDOUQ7O0lBRUosYUFBSSxHQUFFOzs7O1lBR0UsTUFBTSxRQUFRLEVBQUU7bUJBQ2Q7O2VBQ0E7O21CQUNBIn0=
