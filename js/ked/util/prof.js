var _k_ = {k: {RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,48),g:(i)=>_k_.k.d(0,1,0,i,32),b:(i)=>_k_.k.d(0,0,1,i,72),y:(i)=>_k_.k.d(1,1,0,i,38),m:(i)=>_k_.k.d(1,0,1,i,48),c:(i)=>_k_.k.d(0,1,1,i,32),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, lpad: function (l,s='',c=' ') {s=String(s); while(s.length<l){s=c+s} return s}, empty: function (l) {if (l==='' || l===null || l===undefined || l!==l) {return true}; if (typeof(l) !== 'object') {return false}; if (Array.isArray(l) && l.length && 0 in l) {return false}; return Object.keys(l).length === 0}};_k_.r5=_k_.k.F256(_k_.k.r(5));_k_.g5=_k_.k.F256(_k_.k.g(5));_k_.b8=_k_.k.F256(_k_.k.b(8))

var prof

import kxk from "../../kxk.js"
let kstr = kxk.kstr


prof = (function ()
{
    function prof ()
    {}

    prof["tils"] = {}
    prof["til"] = function (args)
    {
        var key

        key = ''
        while (args.length)
        {
            key += args.shift()
            if (prof.tils[key])
            {
                return [key,prof.tils[key],args.join(' ')]
            }
            key += ' '
        }
        console.log(_k_.r5(`prof! ${_k_.g5(key)} doesn't match ${_k_.b8(Object.keys(prof.tils).join(' '))}`))
        return ['',[],'']
    }

    prof["tstr"] = function (til, idx)
    {
        return _k_.lpad(6,kstr.time(BigInt(process.hrtime(til[(idx < 0 ? til.length + idx : idx)])[1])))
    }

    prof["start"] = function (...args)
    {
        return prof.tils[args.join(' ')] = [process.hrtime()]
    }

    prof["time"] = function (...args)
    {
        var key, rst, til

        ;[key,til,rst] = prof.til(args)
        if (!_k_.empty(til))
        {
            til.push(process.hrtime())
            console.log(key,_k_.lpad(5,rst),prof.tstr(til,-2))
        }
    }

    prof["end"] = function (...args)
    {
        var key, rst, til

        ;[key,til,rst] = prof.til(args)
        if (!_k_.empty(til))
        {
            prof.time(key,rst)
            console.log(key,_k_.lpad(5),prof.tstr(til,0))
        }
    }

    return prof
})()

export default prof;

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicHJvZi5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4va29kZS9rZWQvdXRpbC9wcm9mLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FDVSxVQUFBO0lBQU07OztBQUNmLFFBQUQ7Ozs7O0lBRUksTUFBQztJQUNELE1BQUMsa0JBQUs7Ozs7UUFFRixNQUFNO2VBQ0EsS0FBSzs7WUFDUCxPQUFPLEtBQUs7Z0JBQ1QsS0FBSyxLQUFLOzt3QkFDTixJQUFJLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSzs7WUFDcEMsT0FBTzs7UUFDWCxZQUFJLGdCQUFZLE9BQUcsc0JBQXNCLE9BQUcsT0FBTyxLQUFLLEtBQUssTUFBTSxLQUFLO2dCQUN2RSxNQUFNOzs7SUFFWCxNQUFDLG1CQUFNLEtBQUk7O3dCQUFZLEVBQUUsS0FBSyxLQUFLLE9BQU8sUUFBUSxPQUFPLEtBQUksTUFBTSxJQUFJLElBQUksU0FBTyxNQUFNLE9BQU07OztJQUU5RixNQUFDLG9CQUFPOztlQUFXLEtBQUssS0FBSyxLQUFLLEtBQUssU0FBUyxRQUFROzs7SUFFeEQsTUFBQyxtQkFBTzs7OztVQUVILElBQUksSUFBSSxPQUFPLEtBQUssSUFBSTt1QkFDaEI7O1lBQ0wsSUFBSSxLQUFLLFFBQVE7WUFDakIsWUFBSSxhQUFTLEVBQUUsS0FBSyxLQUFLLEtBQUssSUFBSTs7OztJQUUxQyxNQUFDLGtCQUFPOzs7O1VBRUgsSUFBSSxJQUFJLE9BQU8sS0FBSyxJQUFJO3VCQUNoQjs7WUFDTCxLQUFLLEtBQUssSUFBSTtZQUNkLFlBQUksYUFBUyxHQUFHLEtBQUssS0FBSyxJQUFJOzs7O1dBOUJ6Qzs7O2VBZ0NNIn0=
//# sourceURL=../../../kode/ked/util/prof.kode
