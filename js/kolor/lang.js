var _k_ = {dir: function () { let url = import.meta.url.substring(7); let si = url.lastIndexOf('/'); return url.substring(0, si); }, k: {f:(r,g,b)=>'\x1b[38;5;'+(16+36*r+6*g+b)+'m',F:(r,g,b)=>'\x1b[48;5;'+(16+36*r+6*g+b)+'m',RGB:(r,g,b)=>'\x1b[48;2;'+r+';'+g+';'+b+'m',rgb:(r,g,b)=>'\x1b[38;2;'+r+';'+g+';'+b+'m',on:(z,m)=>Math.round(m+(255-m)*(Math.min(z,5)-1)/4),off:(z)=>Math.round(51*Math.max(0,z-5)),d:(r,g,b,z,m)=>_k_.k.rgb(r?_k_.k.on(z,m):_k_.k.off(z),g?_k_.k.on(z,m):_k_.k.off(z),b?_k_.k.on(z,m):_k_.k.off(z)),r:(i)=>_k_.k.d(1,0,0,i,64),g:(i)=>_k_.k.d(0,1,0,i,64),b:(i)=>_k_.k.d(0,0,1,i,64),y:(i)=>_k_.k.d(1,1,0,i,64),m:(i)=>_k_.k.d(1,0,1,i,64),c:(i)=>_k_.k.d(0,1,1,i,64),D:(r,g,b)=>_k_.k.RGB(12+15*r,10+10*g,16+19*b),R:(i)=>_k_.k.D(i,0,0),G:(i)=>_k_.k.D(0,i,0),B:(i)=>_k_.k.D(0,0,i),Y:(i)=>_k_.k.D(i,i,0),M:(i)=>_k_.k.D(i,0,i),C:(i)=>_k_.k.D(0,i,i),w:(i)=>_k_.k.rgb(i*31,i*31,i*31),W:(i)=>_k_.k.RGB(i*7,i*7,i*7),wrap:(open,close,reg)=>(s)=>open+(~(s+='').indexOf(close,4)&&s.replace(reg,open)||s)+close,F256:(open)=>_k_.k.wrap(open,'\x1b[39m',new RegExp('\\x1b\\[39m','g')),B256:(open)=>_k_.k.wrap(open,'\x1b[49m',new RegExp('\\x1b\\[49m','g'))}, list: function (l) {return l != null ? typeof l.length === 'number' ? l : [] : []}, in: function (a,l) {return (typeof l === 'string' && typeof a === 'string' && a.length ? '' : []).indexOf.call(l,a) >= 0}};_k_.R1=_k_.k.B256(_k_.k.R(1));_k_.Rr1=s=>_k_.R1(_k_.r8(s));_k_.r8=_k_.k.F256(_k_.k.r(8));_k_.G1=_k_.k.B256(_k_.k.G(1));_k_.Gg1=s=>_k_.G1(_k_.g8(s));_k_.g2=_k_.k.F256(_k_.k.g(2));_k_.G2=_k_.k.B256(_k_.k.G(2));_k_.Gg2=s=>_k_.G2(_k_.g7(s));_k_.g3=_k_.k.F256(_k_.k.g(3));_k_.G3=_k_.k.B256(_k_.k.G(3));_k_.Gg3=s=>_k_.G3(_k_.g6(s));_k_.g6=_k_.k.F256(_k_.k.g(6));_k_.g7=_k_.k.F256(_k_.k.g(7));_k_.g8=_k_.k.F256(_k_.k.g(8))

var ext, extlang, extlangFile, exts, json, keywords, lang, langNoon, names, noonFile, value, word, words, _25_18_

import kxk from "../kxk.js"
let noon = kxk.noon
let slash = kxk.slash
let nfs = kxk.nfs

noonFile = slash.path(_k_.dir(),'..','..','kode','kolor','lang.noon')
extlangFile = slash.path(_k_.dir(),'extlang.js')
console.log(_k_.Gg3(' input:  '),_k_.g3(noonFile))
console.log(_k_.Gg2(' output: '),_k_.g2(extlangFile))
lang = {}
exts = ['txt','log']
langNoon = await noon.load(noonFile)
for (names in langNoon)
{
    keywords = langNoon[names]
    var list = _k_.list(names.split(/\s/))
    for (var _a_ = 0; _a_ < list.length; _a_++)
    {
        ext = list[_a_]
        if (!(_k_.in(ext,exts)))
        {
            exts.push(ext)
        }
        lang[ext] = ((_25_18_=lang[ext]) != null ? _25_18_ : {})
        for (value in keywords)
        {
            words = keywords[value]
            var list1 = _k_.list(words)
            for (var _b_ = 0; _b_ < list1.length; _b_++)
            {
                word = list1[_b_]
                lang[ext][word] = value
            }
        }
    }
}
json = JSON.stringify({exts:exts,lang:lang},null,4)
extlang = `export default ${json}`
if (await nfs.write(extlangFile,extlang))
{
    console.log(_k_.Gg1(' ok '))
}
else
{
    console.log(_k_.Rr1(' fail '))
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGFuZy5qcyIsInNvdXJjZXMiOlsiLi4vLi4va29kZS9rb2xvci9sYW5nLmtvZGUiXSwibWFwcGluZ3MiOiI7Ozs7T0FTTyxVQUFBO0lBQU07SUFBSztJQUFNOztBQUV4QixXQUFjLE1BQU0sS0FBTSxVQUFJLEtBQUssS0FBSyxPQUFPLFFBQVE7QUFDdkQsY0FBYyxNQUFNLEtBQU0sVUFBSTtBQUU5QixZQUFJLFFBQUksYUFBYSxPQUFHO0FBQ3hCLFlBQUksUUFBSSxhQUFhLE9BQUc7QUFFeEI7QUFDQSxRQUFRLE1BQUs7QUFDYixpQkFBYSxLQUFLLEtBQUs7S0FDbkIsU0FBbUI7O0lBQVosV0FBWTt3QkFFUixNQUFNLE1BQU07OztRQUFuQjtxQkFDa0IsSUFBVzs7WUFBN0IsS0FBSyxLQUFLOztRQUNWLEtBQUssaUJBQUwsS0FBSzthQUNELFNBQWdCOztZQUFULFFBQVM7aUNBQ0o7OztnQkFBUjtnQkFDQSxLQUFLLEtBQUssUUFBUTs7Ozs7QUFFbEMsT0FBTyxLQUFLLFdBQVcsS0FBSyxLQUFLLEtBQUssTUFBTSxLQUFLO0FBRWpELDRCQUE0QjtVQUV2QixJQUFJLE1BQU0sWUFBWTs7SUFDdkIsWUFBSSxRQUFJOzs7O0lBRVIsWUFBSSxRQUFJIn0=
//# sourceURL=../../kode/kolor/lang.kode
