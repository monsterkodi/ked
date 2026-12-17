var toExport = {}
var _k_ = {in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, file: function () { return import.meta.url.substring(7); }, k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}};_k_.r5=_k_.k.F256(_k_.k.r(5));_k_.b5=_k_.k.F256(_k_.k.b(5))

var c, COUNT, crashed, FRAGMENTS, i, msg, r, rand, REGRESSIONS, SEED, src, _5_41_, _6_40_

import utils from "./utils.js"
let kcx = utils.kcx

import lexer from "../lexer.js"

SEED = +((_5_41_=(await process.env.KODE_FUZZ_SEED)) != null ? _5_41_ : 1)
COUNT = +((_6_40_=(await process.env.KODE_FUZZ_N)) != null ? _6_40_ : 3000)

rand = (function (st)
{
    var t

    st.s = st.s + 0x6D2B79F5 | 0
    t = Math.imul(st.s ^ st.s >>> 15,1 | st.s)
    t = t + Math.imul(t ^ t >>> 7,61 | t) ^ t
    return (t ^ t >>> 14) >>> 0
}).bind(this)

function rng (seed)
{
    var st

    st = {s:seed}
    return function ()
    {
        return rand(st) / 0x80000000
    }
}

function pick (r, list)
{
    return list[Math.floor(r() * list.length)]
}
FRAGMENTS = lexer.Patterns.keyword.concat(['@','@a','@.','this','▸','▴','⮐','◆','▪','●','●▸','■','->','=>','◯->','◯=>','+','-','*','/','%','!','~','^','&&','||','<<','>>','++','--','??','===','(',')','[',']','{','}',',',';',':','.','?','?.','\\','"str"',"'s'",'`t`','"""triple"""','/re/g','/re/i','1','0','1.5','1e3','0x1f','0b101','0o17','42n','-Infinity','true','false','yes','no','null','undefined','NaN','a','b','foo','bar','_x','$y','list','item','\n','  ','\n    ','\t','# c','#','a = 1','log x','f a b','[1, 2]','{a: 1}','(x)','x.y','a?[0]'])

function program (r)
{
    var i, n, parts

    n = 1 + Math.floor(r() * 12)
    parts = []
    for (i = 0; i < n; i++)
    {
        parts.push(pick(r,FRAGMENTS))
        if (r() < 0.6)
        {
            parts.push(' ')
        }
        else
        {
            parts.push('\n')
        }
    }
    return parts.join('')
}

function internal (err)
{
    return _k_.in('internal kode compiler error',String(err))
}
REGRESSIONS = ['@.','a.','a..','a.b.','a +','a = 1 +','if','class','function','for','for x in','try','try a','import','export','a each','a each (k,v)','1 is']
toExport["fuzz"] = async function ()
{
    crashed = []
    var list = _k_.list(REGRESSIONS)
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        src = list[_a_]
        try
        {
            kcx(src,_k_.file())
        }
        catch (err)
        {
            if (internal(err))
            {
                msg = String(err)
                crashed.push({seed:0,index:src,src:src,err:msg})
            }
        }
    }
    r = rng(SEED)
    for (i = 0; i < COUNT; i++)
    {
        src = program(r)
        try
        {
            kcx(src,_k_.file())
        }
        catch (err)
        {
            if (internal(err))
            {
                msg = String(err)
                crashed.push({seed:SEED,index:i,src:src,err:msg})
            }
        }
    }
    var list1 = _k_.list(crashed)
    for (var _b_ = 0; _b_ < list1.length; _b_++)
    {
        c = list1[_b_]
        console.log(_k_.r5('fuzz case'),_k_.b5((c.seed ? c.index : 'regression')))
        console.log((c.seed ? `seed ${c.seed}` : 'regression'))
        console.log(JSON.stringify(c.src))
        console.log(c.err)
        console.log('')
    }
    compare(crashed.length,0)
}
toExport["fuzz"]._section_ = true
toExport["fuzz"]._slow_ = true
toExport._test_ = true
export default toExport


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZnV6ei5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rb2RlL3Rlc3QvZnV6ei5rb2RlIl0sIm1hcHBpbmdzIjoiOzs7OztPQUNNLFlBQUE7SUFBUTs7T0FDRCxZQUFBOztBQUViLHdCQUFZLFFBQVEsSUFBSSxvQ0FBbUI7QUFDM0MseUJBQVksUUFBUSxJQUFJLGlDQUFrQjs7QUFFMUMsa0JBQU87Ozs7SUFFSCxHQUFHLElBQUksR0FBRyxJQUFJLGFBQWE7SUFDM0IsSUFBSSxLQUFLLEtBQUssR0FBRyxJQUFJLEdBQUcsTUFBTSxHQUFJLElBQUksR0FBRztJQUN6QyxJQUFJLElBQUksS0FBSyxLQUFLLElBQUksTUFBTSxFQUFHLEtBQUssS0FBSztZQUN4QyxJQUFJLE1BQU0sUUFBUTs7O1NBRXZCLEtBQU07Ozs7SUFFRixNQUFLLEVBQUU7OztlQUVKLEtBQUssTUFBTTs7OztTQUVsQixNQUFPLEdBQUU7O1dBQVEsS0FBSyxLQUFLLE1BQU0sTUFBTSxLQUFLOztBQUU1QyxZQUFZLE1BQU0sU0FBUyxRQUFRLFFBQy9CLElBQUssS0FBTSxLQUFNLE9BQVEsSUFBSyxJQUFLLElBQUssSUFBSyxJQUFLLElBQUssS0FBTSxJQUM3RCxLQUFNLEtBQU0sTUFBTyxNQUFPLElBQUssSUFBSyxJQUFLLElBQUssSUFBSyxJQUFLLElBQUssSUFDN0QsS0FBTSxLQUFNLEtBQU0sS0FBTSxLQUFNLEtBQU0sS0FBTSxNQUMxQyxJQUFLLElBQUssSUFBSyxJQUFLLElBQUssSUFBSyxJQUFLLElBQUssSUFBSyxJQUFLLElBQUssS0FBTSxLQUM3RCxRQUFTLE1BQU8sTUFBTyxlQUFnQixRQUFTLFFBQ2hELElBQUssSUFBSyxNQUFPLE1BQU8sT0FBUSxRQUFTLE9BQVEsTUFBTyxZQUN4RCxPQUFRLFFBQVMsTUFBTyxLQUFNLE9BQVEsWUFBYSxNQUNuRCxJQUFLLElBQUssTUFBTyxNQUFPLEtBQU0sS0FBTSxPQUFRLE9BQzVDLEtBQU0sS0FBTSxTQUFVLEtBQU0sTUFBTyxJQUNuQyxRQUFTLFFBQVMsUUFBUyxTQUFVLFNBQVUsTUFBTyxNQUFPOztTQUdqRSxTQUFVOzs7O0lBRU4sSUFBSSxJQUFJLEtBQUssTUFBTSxNQUFNO0lBRXpCO1NBQ0ksSUFBSyxPQUFJOztRQUNULE1BQU0sS0FBSyxLQUFLLEVBQUc7WUFFaEIsTUFBTTs7WUFDTCxNQUFNLEtBQUs7Ozs7WUFFWCxNQUFNLEtBQUs7OztXQUVuQixNQUFNLEtBQUs7OztTQUVmLFVBQVc7O2tCQUFPLCtCQUFrQyxPQUFPOztBQUUzRCxlQUNJLEtBQU0sS0FBTSxNQUFPLE9BQ25CLE1BQU8sVUFDUCxLQUFNLFFBQVMsV0FBWSxNQUFPLFdBQVksTUFBTyxRQUNyRCxTQUFVLFNBQ1YsU0FBVSxlQUNWOzs7SUFLQTt3QkFFVzs7O1FBQVA7OztZQUdJLElBQUksSUFBSzs7ZUFDUDs7Z0JBQ0MsU0FBUzs7Z0JBQ1IsTUFBTSxPQUFPO2dCQUNiLFFBQVEsTUFDSixLQUFNLEVBQ04sTUFBTyxJQUNQLElBQU8sSUFDUCxJQUFPOzs7O0lBRXZCLElBQUksSUFBSTtTQUVKLElBQUssT0FBSTs7UUFFVCxNQUFNLFFBQVE7OztZQUdWLElBQUksSUFBSzs7ZUFDUDs7Z0JBQ0MsU0FBUzs7Z0JBQ1IsTUFBTSxPQUFPO2dCQUNiLFFBQVEsTUFDSixLQUFPLEtBQ1AsTUFBTyxFQUNQLElBQU8sSUFDUCxJQUFPOzs7O3lCQUVkOzs7UUFBTDtRQUVBLFlBQUksT0FBRyxhQUFhLFFBQUcsRUFBRSxPQUFPLEVBQUUsUUFBUTtRQUMxQyxhQUFJLEVBQUUsZUFBZSxFQUFFLFNBQVM7UUFDaEMsWUFBSSxLQUFLLFVBQVUsRUFBRTtRQUNyQixZQUFJLEVBQUU7UUFDTixZQUFJOztJQUVPLFFBQWYsUUFBUSxPQUFTIn0=
